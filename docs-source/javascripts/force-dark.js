localStorage.removeItem('__palette');
document.body.setAttribute('data-md-color-scheme', 'slate');

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    document.querySelector('[data-md-toggle="search"]')?.click();
    window.setTimeout(() => document.querySelector('.md-search__input')?.focus(), 0);
  }
});
