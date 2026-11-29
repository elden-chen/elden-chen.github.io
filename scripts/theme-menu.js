hexo.extend.filter.register('before_generate', function () {
  // Replace the default menu instead of adding entries to it.
  this.theme.config.menu = this.config.theme_config.menu;
});
