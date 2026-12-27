// Hexo builds permalink date tokens in the Node process's local time zone.
process.env.TZ = hexo.config.timezone

// Keep links published by the former UTC builds working on GitHub Pages.
const oldDates = new Map([
  ['a-share-price-limits-t-plus-one-backtests', '2026/12/25'],
  ['purged-cross-validation-honest-backtests', '2026/12/25'],
  ['trading-tracker-2026-12-26', '2026/12/25'],
  ['notes-on-survivorship-bias-in-backtests', '2026/12/26'],
  ['notes-on-volatility-targeting', '2026/12/26']
])

hexo.extend.generator.register('legacy-post-urls', ({ posts }) => {
  const redirects = []
  posts.each(post => {
    const oldDate = oldDates.get(post.slug)
    if (!oldDate) return
    const path = `${oldDate}/${post.slug}/`
    if (path === post.path) return
    redirects.push({
      path: path + 'index.html',
      data: `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<title>Article moved</title>
<link rel="canonical" href="${post.permalink}">
<meta http-equiv="refresh" content="0;url=/${post.path}">
</head><body><a href="/${post.path}">Read the article</a></body></html>`
    })
  })
  return redirects
})
