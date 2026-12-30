(() => {
  const { posts } = window.PopContent;
  const grid = document.getElementById('blog-posts');
  if (!grid) return;
  const category = document.getElementById('blog-category');
  const sort = document.getElementById('blog-sort');
  const count = document.getElementById('blog-count');
  const dialog = document.getElementById('post-dialog');
  const formatDate = date => new Intl.DateTimeFormat('en', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'}).format(new Date(date + 'T12:00:00Z'));
  function card(post) {
    return `<article class="journal-card">
      <a class="journal-post-link" href="?post=${post.slug}" data-post="${post.slug}">
        <div class="journal-poster"><img src="assets/journal-${post.icon}.svg" alt="" width="68" height="64"><span class="journal-status">Sample post</span></div>
        <div class="journal-copy"><div class="post-meta"><span>${post.category}</span><time datetime="${post.date}">${formatDate(post.date)}</time></div>
        <h2>${post.title}</h2><p>${post.description}</p></div>
      </a></article>`;
  }
  function render() {
    const filtered = posts.filter(post => (category.value === 'All' || post.category === category.value));
    filtered.sort((a,b) => sort.value === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
    grid.innerHTML = filtered.map(card).join('');
    count.textContent = filtered.length + (filtered.length === 1 ? ' post' : ' posts');
    if (!filtered.length) grid.innerHTML = '<p class="empty-posts">No posts match these filters.</p>';

  }
  function openPost(slug, updateUrl) {
    const post = posts.find(item => item.slug === slug);
    if (!post) return;
    document.getElementById('dialog-title').textContent = post.title;
    document.getElementById('dialog-meta').textContent = post.category + ' · ' + formatDate(post.date) + ' · Sample post';
    document.getElementById('dialog-body').textContent = post.body;
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set('post', slug);
      history.pushState({post:true}, '', url);
    }
    if (!dialog.open) dialog.showModal();
  }
  grid.addEventListener('click', event => {
    const link = event.target.closest('[data-post]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openPost(link.dataset.post, true);
  });
  document.getElementById('close-post').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    const url = new URL(location.href);
    if (url.searchParams.has('post')) {
      url.searchParams.delete('post');
      history.replaceState(null, '', url);
    }
  });
  function syncFromUrl() {
    const slug = new URL(location.href).searchParams.get('post');
    if (slug) openPost(slug, false);
    else if (dialog.open) dialog.close();
  }
  window.addEventListener('popstate', syncFromUrl);
  category.addEventListener('change', render);
  sort.addEventListener('change', render);
  render();
  syncFromUrl();
})();
