(() => {
  const posts = [
    {slug:'first-stitches', title:'First stitches', category:'Crochet', date:'2026-12-21', icon:'yarn',
      description:'A sample look at the first stitches of a crochet design.',
      body:'This sample post shows where a short clip of your first stitches, yarn choices, and early design notes could go.'},
    {slug:'finished-make', title:'A finished make', category:'Crochet', date:'2026-12-16', icon:'heart',
      description:'A sample close-up of a finished crochet piece.',
      body:'This sample post can hold a video of the finished piece, with a link to its Etsy pattern when available.'},
    {slug:'tech-notes', title:'Tech project notes', category:'Tech', date:'2026-12-12', icon:'laptop',
      description:'A sample update from a personal tech experiment.',
      body:'This sample post leaves room for a short demonstration and a few notes about what you tried.'},
    {slug:'creative-routine', title:'Creative routine', category:'Creative life', date:'2026-12-08', icon:'cup',
      description:'A sample moment from your creative workspace.',
      body:'This sample post could feature a brief workspace or creative-routine video.'},
    {slug:'design-inspiration', title:'Design inspiration', category:'Inspiration', date:'2026-12-03', icon:'star',
      description:'A sample collection of colours and textures that inspire a design.',
      body:'This sample post could feature a short video of your inspiration and the details you noticed.'}
  ];
  const collections = [
    {title:'Crochet patterns', category:'Crochet patterns', url:'crochet.html#patterns',
      description:'My original crochet pattern designs, available through my Etsy shop.'},
    {title:'Personal tech projects', category:'Tech projects', url:'tech.html#website',
      description:'Personal tech projects and upcoming work.'}
  ];
  window.PopContent = { posts, collections };
})();
