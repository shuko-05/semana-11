function cargarPagina(pagina) {
  const cont = document.getElementById("contenido");
  if (!cont) {
    console.error("No existe #contenido en el DOM");
    return;
  }

  cont.innerHTML = '<p>Cargando…</p>';
  console.log('Intentando cargar:', pagina);

  fetch(pagina)
    .then(resp => {
      console.log('Fetch', pagina, 'status', resp.status);
      if (!resp.ok) throw new Error('HTTP ' + resp.status + ' - ' + pagina);
      return resp.text();
    })
    .then(html => {
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      const body = tmp.querySelector('body');
      cont.innerHTML = body ? body.innerHTML : html;

      const h1 = cont.querySelector('h1');
      if (h1) {
        console.log('H1 cargado:', h1.textContent.trim());
      } else {
        console.warn('No se encontró <h1> en el contenido cargado.');
      }

      window.scrollTo(0, 0);
    })
    .catch(err => {
      console.error('Error al cargar la página:', err);
      cont.innerHTML = `<p style="color:crimson">Error al cargar ${pagina}: ${err.message}</p>`;
    });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const pagina = a.getAttribute('data-page');
      if (!pagina) return console.warn('No data-page en el enlace', a);
      cargarPagina(pagina);
    });
  });
});
