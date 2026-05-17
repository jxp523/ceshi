fetch('posts.json')
  .then(res => res.json())
  .then(posts => {
    const html = posts.map(p => `
      <article>
        <h2><a href="#">${p.title}</a></h2>
        <time>${p.date}</time>
        <p class="excerpt">${p.excerpt}</p>
      </article>
    `).join('');
    document.getElementById('posts').innerHTML = html;
  });
