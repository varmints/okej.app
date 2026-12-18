# Activates a release of okej.app on the small.pl server (FreeBSD). scripts/deploy.ps1 uploads the
# release as .deploy-<release>.tgz and this script as .deploy-<release>.sh, then runs it over SSH:
#   sh <site folder>/.deploy-<release>.sh <site folder> <release> <SHA-256 of the upload> <domain>
#
# The site folder (public_nodejs) holds:
#   releases/<release>/   app.js, package.json and build/ of one release, never changed once there
#   current-release       the name of the release app.js starts
#   app.js, package.json  the loader Passenger starts (scripts/passenger-app.cjs)
#   public/               what nginx serves without Node: the hashed client files of the kept
#                         releases that no longer run
#   .deploy-<release>.*   an upload, this script, and what its activation needs to undo itself
#   .deploy.lock          locked while an activation runs
#   .deploy.active        the last release whose restart went through
#
# A process reads current-release once and serves its own release folder for as long as it runs,
# so it never sees the files of another release: only the restart moves the site. After a lost
# connection the same activation can run again: it finishes what the first run left undone, or
# finds the release already active.
set -eu
if [ $# -ne 4 ]; then
  echo "Usage: sh .deploy-<release>.sh <site folder> <release> <sha256> <domain>" >&2
  exit 64
fi
dir=$1 release=$2 hash=$3 domain=$4
name='[0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9][0-9][0-9]-[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]'
case $release in
  $name) ;;
  *)
    echo "Not a release name: $release" >&2
    exit 64
    ;;
esac
keep=3
upload=.deploy-$release.tgz
undo=.deploy-$release.before
cd "$dir"
mkdir -p releases public

# With the connection gone, output has nowhere to go: a failed write must not stop a rollback.
trap '' PIPE

# One activation at a time. The lock belongs to descriptor 9, which this shell and the commands it
# starts hold: it ends with the last of them, however they end, so it never goes stale and the
# file is never removed.
exec 9>>.deploy.lock
if ! lockf -s -t "${DEPLOY_LOCK_WAIT:-300}" 9; then
  echo "Another deployment kept $dir/.deploy.lock locked for ${DEPLOY_LOCK_WAIT:-300} seconds." >&2
  exit 75
fi

live=$(cat current-release 2>/dev/null || true)
active=$(cat .deploy.active 2>/dev/null || true)
if [ "$live" = "$release" ] && [ "$active" = "$release" ]; then
  rm -f ".deploy-$release".*
  echo "Release $release is already active."
  exit 0
fi

# Puts back what the activation changed, the name in current-release and the loader files, then
# restarts: a restart that failed half-way may have started the new release.
roll_back() {
  was=$(cat "$undo")
  for file in app.js package.json; do
    if [ -e ".deploy-$release.$file" ]; then mv -f ".deploy-$release.$file" "$file"; fi
  done
  if [ -n "$was" ]; then
    printf '%s\n' "$was" >current-release.new
    mv -f current-release.new current-release
  else
    rm -f current-release
  fi
  rm -f "$undo"
  echo "The activation failed; the site is back on ${was:-the layout without releases/}." >&2
  devil www restart "$domain" </dev/null >&2 ||
    echo "The restart after the rollback failed too: run devil www restart $domain." >&2
}
switched=
trap 'status=$?; set +e; rm -rf "releases/.$release.part"; if [ "$status" -ne 0 ] && [ -n "$switched" ]; then roll_back; fi; exit "$status"' EXIT
trap 'exit 1' HUP INT TERM

# Left by deployments that stopped half-way: uploads with their undo files, unpacked folders.
# (.deploy.lock and .deploy.active do not match.)
find . -maxdepth 1 -name '.deploy-*' ! -name ".deploy-$release.*" -mmin +60 -exec rm -rf {} +
find releases -maxdepth 1 -name '.*.part' ! -name ".$release.part" -mmin +60 -exec rm -rf {} +

if [ -n "$active" ]; then
  # The layout before releases/: no process has used it since a release from releases/ started.
  rm -rf build .previous
fi

# The newest $keep releases stay, and so do the one current-release names and the last one
# started, which a rollback by hand can make older ones.
count=0
ls releases | sort -r | while IFS= read -r old; do
  case $old in
    $name) count=$((count + 1)) ;;
    *) continue ;;
  esac
  if [ "$count" -gt "$keep" ] && [ "$old" != "$live" ] && [ "$old" != "$active" ]; then
    rm -rf "releases/$old"
  fi
done

if [ -n "$active" ]; then
  # Hashed client files no kept release has. Until a release from releases/ started, those of the
  # layout before were still in use.
  (cd public && find _app/immutable -type f 2>/dev/null) | while IFS= read -r file; do
    for kept in $(ls releases); do
      if [ -e "releases/$kept/build/client/$file" ]; then continue 2; fi
    done
    rm -f "public/$file"
  done
fi

if [ ! -d "releases/$release" ]; then
  if [ ! -f "$upload" ]; then
    echo "$dir/$upload is missing and releases/$release does not exist: upload the release again." >&2
    exit 66
  fi
  if ! printf '%s  %s\n' "$hash" "$upload" | sha256sum -c - >/dev/null 2>&1; then
    echo "$dir/$upload does not match its SHA-256: upload the release again." >&2
    exit 65
  fi
  part=releases/.$release.part
  rm -rf "$part"
  mkdir "$part"
  tar -xzf "$upload" -C "$part"
  for file in app.js package.json build/package.json build/index.js build/prerendered/index.html; do
    if [ ! -s "$part/$file" ]; then
      echo "The release has no $file." >&2
      exit 65
    fi
  done
  if [ ! -d "$part/build/client/_app/immutable" ]; then
    echo "The release has no build/client/_app/immutable." >&2
    exit 65
  fi
  mv "$part" "releases/$release"
fi

# The running release serves its own hashed client files through Node, compressed and with a
# cache lifetime of a year; nginx would send them without either, and small.pl offers no option to
# set those headers on public/. nginx answers from public/ first, so it holds only the files of the
# releases that no longer run: a page sent just before the restart still finds its styles and
# fonts there. The release live until now joins them before the restart; each file is copied under
# another name and renamed, so nginx never sends half of one.
if [ -n "$live" ] && [ "$live" != "$release" ] && [ -d "releases/$live/build/client/_app/immutable" ]; then
  before=releases/$live/build/client
  (cd "$before" && find _app/immutable -type f) | while IFS= read -r file; do
    if [ -f "public/$file" ] && cmp -s "$before/$file" "public/$file"; then continue; fi
    mkdir -p "public/${file%/*}"
    cp "$before/$file" "public/$file.part"
    mv -f "public/$file.part" "public/$file"
  done
fi
# The files of the new release leave public/. Until the restart the release live until now serves
# those of the same name itself: a hashed name stands for the same content in every release.
client=releases/$release/build/client
(cd "$client" && find _app/immutable -type f) | while IFS= read -r file; do
  rm -f "public/$file"
done
if [ -z "$active" ]; then
  # Every other client file (favicon.svg) comes from the running release; the copies the layout
  # before releases/ kept in public/ would hide it.
  (cd "$client" && find . -type f ! -path './_app/immutable/*') | while IFS= read -r file; do
    rm -f "public/${file#./}"
  done
fi

# From here on the site changes, so first a note of how to undo that: the name current-release
# holds and the loader files the release replaces. A second run keeps what the first one noted.
if [ ! -e "$undo" ]; then
  printf '%s\n' "$live" >"$undo.new"
  mv -f "$undo.new" "$undo"
fi
was=$(cat "$undo")
for file in app.js package.json; do
  if [ -e "$file" ] && [ ! -e ".deploy-$release.$file" ] && ! cmp -s "releases/$release/$file" "$file"; then
    cp -p "$file" ".deploy-$release.$file"
  fi
done

switched=yes
printf '%s\n' "$release" >current-release.new
mv -f current-release.new current-release
for file in app.js package.json; do
  if ! cmp -s "releases/$release/$file" "$file"; then
    cp "releases/$release/$file" "$file.new"
    mv -f "$file.new" "$file"
  fi
done

# The restart moves the site to the new release. devil's output waits in a file: with the
# connection gone, writing it could fail and pass for a failed restart.
if ! devil www restart "$domain" </dev/null >".deploy-$release.restart" 2>&1; then
  cat ".deploy-$release.restart" >&2
  exit 1
fi
switched=
printf '%s\n' "$release" >.deploy.active.new
mv -f .deploy.active.new .deploy.active
restarted=$(cat ".deploy-$release.restart")
rm -f ".deploy-$release".*
echo "$restarted"
echo "Release $release is active; before it the site ran ${was:-the layout without releases/}."
