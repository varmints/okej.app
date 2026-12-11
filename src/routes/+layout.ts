// Every page is built to static HTML. Pages need no client-side JavaScript: the only scripts
// are the small inline ones in +layout.svelte and the language gateway.
export const prerender = true;
export const csr = false;
export const trailingSlash = 'never';
