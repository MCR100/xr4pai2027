/* Show the PDF link only when the real CFP has been uploaded.
   Works on GitHub Pages, including project repositories in a subdirectory. */
(() => {
  const link = document.getElementById('cfp-pdf');
  const status = document.getElementById('cfp-status');
  if (!link || !status || location.protocol === 'file:') return;
  fetch(link.getAttribute('href'), { method: 'HEAD', cache: 'no-store' })
    .then(response => {
      if (response.ok && (response.headers.get('content-type') || '').includes('application/pdf')) {
        link.hidden = false;
        status.hidden = true;
      }
    }).catch(() => { /* Keep the honest "available shortly" message. */ });
})();
