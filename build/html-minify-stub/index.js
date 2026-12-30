// Stands in for html-minifier-terser (see "overrides" in package.json): every release has open
// security advisories with no fix. Only index.html is affected, which is served unminified.
export async function minify (html) {
  return html
}
