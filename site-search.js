(() => {
  const trigger = document.querySelector('.nav-search');
  if (!trigger || !window.PopContent) return;
  const pages = [
    {title:'Home', category:'Page', url:'index.html', description:'Pop of Patricia creative side quests'},
    {title:'About me', category:'Page', url:'about.html', description:'Meet Patricia'},
    {title:'Video Blog', category:'Page', url:'blog.html', description:'Short creative videos'},
    {title:'Crochet', category:'Page', url:'crochet.html', description:'Crochet patterns and Etsy shop'},
    {title:'Tech', category:'Page', url:'tech.html', description:'Personal tech projects'},
    {title:'Contact', category:'Page', url:'contact.html', description:'Email, shop and social links'}
  ];
  const entries = [
    ...pages,
    ...window.PopContent.collections,
    ...window.PopContent.posts.map(post => ({
      title:post.title, category:'Blog · ' + post.category,
      description:post.description, url:'blog.html?post=' + post.slug
    }))
  ];
  const dialog = document.createElement('dialog');
  dialog.className = 'site-search-dialog';
  dialog.setAttribute('aria-labelledby', 'site-search-title');
  dialog.innerHTML = `<div class="search-dialog-head"><h2 id="site-search-title">Search</h2>
    <button type="button" class="button secondary search-close">Close</button></div>
    <label for="site-search-input">Search the site</label>
    <input id="site-search-input" type="search" placeholder="Posts, patterns, tech and more" autocomplete="off">
    <p class="search-count" aria-live="polite"></p><ul class="search-results-list"></ul>`;
  document.body.appendChild(dialog);
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const count = dialog.querySelector('.search-count');
  function localUrl(path) {
    const url = new URL(path, location.href);
    if (location.protocol === 'file:') url.searchParams.set('theme', document.documentElement.dataset.theme || 'light');
    return url.href;
  }
  function render() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const found = words.length ? entries.filter(entry => {
      const text = [entry.title, entry.category, entry.description].join(' ').toLowerCase();
      return words.every(word => text.includes(word));
    }) : [];
    list.replaceChildren();
    count.textContent = words.length
      ? found.length + (found.length === 1 ? ' result' : ' results')
      : '';
    found.forEach(entry => {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = localUrl(entry.url);
      const title = document.createElement('span');
      title.textContent = entry.title;
      const category = document.createElement('small');
      category.textContent = entry.category;
      link.append(title, category);
      li.appendChild(link);
      list.appendChild(li);
    });
  }
  trigger.addEventListener('click', () => {
    input.value = '';
    render();
    dialog.showModal();
    input.focus();
  });
  input.addEventListener('input', render);
  dialog.querySelector('.search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger.focus());
})();
