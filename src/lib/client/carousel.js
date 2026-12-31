// Only the home page loads this script. Without it both catalogue views stay in document order.
class ProjectCarousel {
  first = 0;
  count = 0;
  timer = 0;
  visible = false;
  hovering = false;
  motion = matchMedia('(prefers-reduced-motion: reduce)');
  playing = !this.motion.matches;
  /** @type {Animation | undefined} */
  animation;

  /**
   * @param {HTMLElement} root
   * @param {HTMLElement} track
   * @param {HTMLButtonElement} toggle
   */
  constructor(root, track, toggle) {
    this.root = root;
    this.track = track;
    this.toggle = toggle;
    this.indexCards = Array.from(track.querySelectorAll('a'));
    // Pin the opening pair only in the carousel. Keep the catalogue order for the rest.
    const priority = [
      'kosmische',
      'befox-and-sleep',
      ...this.indexCards.map(card => card.dataset.id),
    ];
    this.cards = [...this.indexCards].sort(
      (a, b) => priority.indexOf(a.dataset.id) - priority.indexOf(b.dataset.id)
    );
    this.position = root.querySelector('.position');
    this.status = root.querySelector('.rotation .quiet');

    toggle.addEventListener('click', () => this.play(!this.playing));
    root.querySelector('.previous')?.addEventListener('click', () => this.step(-1));
    root.querySelector('.next')?.addEventListener('click', () => this.step(1));
    root.addEventListener('change', () => this.layout());
    root.addEventListener('focusin', event => {
      if (event.target instanceof Element && event.target.matches(':focus-visible'))
        this.play(false);
    });
    track.addEventListener('pointerenter', () => this.hover(true));
    track.addEventListener('pointerleave', () => this.hover(false));
    track.addEventListener('focusin', () => this.hold());
    track.addEventListener('click', () => this.hold());
    this.watchSwipe();

    this.motion.addEventListener('change', () => this.play(false));
    document.addEventListener('visibilitychange', () => this.schedule());
    new IntersectionObserver(([entry]) => {
      this.visible = Boolean(entry?.isIntersecting);
      this.schedule();
    }).observe(track);
    new ResizeObserver(() => this.layout()).observe(track);
    track.addEventListener('restore', () => this.hold());
    this.layout();
    this.play(this.playing);
  }

  /** Keep the selected link visible even if it got focus partway through a step. */
  hold() {
    const first = this.cards.findIndex(card => card.dataset.id === this.track.dataset.first);
    this.first = Math.max(0, first);
    this.play(false);
    this.layout();
  }

  /** Restore the original order in the index, but keep the cover position for the return. */
  layout() {
    const covers = Number(getComputedStyle(this.root).getPropertyValue('--covers'));
    const active =
      covers > 0 && covers < this.cards.length && !this.root.querySelector('#index:checked');
    this.root.classList.toggle('carousel', active);
    this.count = active ? covers : this.cards.length;
    if (this.animation) {
      this.animation.onfinish = null;
      this.animation.cancel();
      this.animation = undefined;
    }
    const order = active
      ? [...this.cards.slice(this.first), ...this.cards.slice(0, this.first)]
      : this.indexCards;
    if (order.some((card, i) => this.track.children[i] !== card))
      this.track.replaceChildren(...order);
    this.update();
    this.schedule();
  }

  /** Keep only the visible links in the tab order. */
  update() {
    const total = this.cards.length;
    this.cards.forEach((card, i) => {
      const slot = (i - this.first + total) % total;
      card.style.setProperty('--slot', String(slot));
      card.inert = slot >= this.count;
    });
    this.track.dataset.first = this.cards[this.first]?.dataset.id ?? '';
    if (this.position) this.position.textContent = this.first + 1 + ' / ' + total;
  }

  /**
   * Move one real link across the seam. The outgoing link stays in view until the end of
   * a forward step, whereas the incoming one must be in place before a backward step.
   * @param {number} direction
   * @param {boolean} automatic
   */
  step(direction, automatic = false) {
    if (!automatic) this.play(false);
    if (this.count === this.cards.length) return;
    if (this.animation) this.layout();
    const forward = direction > 0;
    const edge = forward ? this.track.firstElementChild : this.track.lastElementChild;
    if (!edge) return;
    const distance =
      edge.getBoundingClientRect().width + parseFloat(getComputedStyle(this.track).columnGap);
    this.first = (this.first + direction + this.cards.length) % this.cards.length;
    if (!forward) {
      this.track.prepend(edge);
      this.update();
    }
    const finish = () => {
      if (forward) {
        this.track.append(edge);
        this.update();
      }
      this.animation = undefined;
      if (!automatic && this.status) {
        this.status.textContent = this.track.querySelector('.name')?.textContent ?? '';
      }
    };
    if (this.motion.matches) {
      finish();
      return;
    }
    const left = 'translateX(-' + distance + 'px)';
    this.animation = this.track.animate(
      { transform: forward ? ['none', left] : [left, 'none'] },
      { duration: 440, easing: 'ease-in-out', fill: 'forwards' }
    );
    this.animation.onfinish = () => {
      this.animation?.cancel();
      finish();
    };
  }

  /** @param {boolean} playing */
  play(playing) {
    this.playing = playing;
    this.toggle.classList.toggle('paused', !playing);
    const label = playing ? this.toggle.dataset.pause : this.toggle.dataset.play;
    this.toggle.setAttribute('aria-label', label ?? '');
    this.toggle.title = label ?? '';
    this.schedule();
  }

  /** @param {boolean} hovering */
  hover(hovering) {
    this.hovering = hovering;
    this.schedule();
  }

  /** Wait a full interval after the visitor returns to the covers. */
  schedule() {
    clearTimeout(this.timer);
    if (
      !this.playing ||
      this.hovering ||
      !this.visible ||
      document.hidden ||
      this.count === this.cards.length
    )
      return;
    this.timer = window.setTimeout(() => {
      if (!document.querySelector('dialog[open]')) this.step(1, true);
      this.schedule();
    }, 6000);
  }

  /** Let the browser handle vertical scrolling and pinch zoom. */
  watchSwipe() {
    /** @type {Touch | undefined} */
    let start;
    this.track.addEventListener(
      'touchstart',
      event => {
        start = event.touches.length === 1 ? event.touches[0] : undefined;
      },
      { passive: true }
    );
    this.track.addEventListener('touchend', event => {
      const end = event.changedTouches[0];
      if (!start || !end || this.count === this.cards.length) return;
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      start = undefined;
      if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
      if (event.cancelable) event.preventDefault();
      this.step(dx < 0 ? 1 : -1);
    });
  }
}

const catalogue = document.querySelector('.catalogue');
const track = catalogue?.querySelector('.projects');
const toggle = catalogue?.querySelector('.autoplay');
if (
  catalogue instanceof HTMLElement &&
  track instanceof HTMLElement &&
  toggle instanceof HTMLButtonElement
) {
  new ProjectCarousel(catalogue, track, toggle);
}
