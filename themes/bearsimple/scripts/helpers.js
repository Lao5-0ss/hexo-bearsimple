'use strict';

function stripHtmlAndCount(str) {
  if (!str) return 0;
  const text = str
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, '');
  return text.length;
}

hexo.extend.helper.register('bs_excerpt', function (post, maxLen = 140) {
  let raw = post.description || post.excerpt || post.content || '';
  raw = raw
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (raw.length > maxLen) {
    return raw.slice(0, maxLen) + '...';
  }
  return raw;
});

hexo.extend.helper.register('bs_cover', function (post) {
  if (post.cover) return post.cover;
  if (post.thumbnail) return post.thumbnail;
  if (post.photos && post.photos.length) return post.photos[0];
  if (post.content) {
    const match = post.content.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (match && match[1]) return match[1];
  }
  const defaultCover = (this.theme.layout && this.theme.layout.default_cover) || '/assets/images/cover_new.webp';
  return this.url_for(defaultCover);
});

hexo.extend.helper.register('bs_total_words', function () {
  let total = 0;
  this.site.posts.forEach((post) => {
    total += stripHtmlAndCount(post.content);
  });
  if (total >= 10000) {
    return (total / 10000).toFixed(1) + ' 万';
  }
  return String(total);
});

hexo.extend.helper.register('bs_post_words', function (post) {
  return stripHtmlAndCount(post.content);
});

hexo.extend.helper.register('bs_is_active_menu', function (menuUrl) {
  const current = '/' + (this.page.path || '').replace(/^\/+/, '').replace(/index\.html$/, '');
  const target = this.url_for(menuUrl).replace(/index\.html$/, '');
  if (target === '/' || target === this.config.root) {
    return this.is_home();
  }
  return current.startsWith(target);
});
