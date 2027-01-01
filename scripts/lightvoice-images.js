// Keep source-relative paths in Markdown previews and site URLs in Hexo.
hexo.extend.filter.register('before_post_render', function (data) {
  if (data.source === '_posts/Light.md') {
    data.content = data.content.replace(/\]\(\.\.\/images\/weekly-19\//g, '](/images/weekly-19/');
  }
  return data;
});
