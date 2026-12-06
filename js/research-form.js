'use strict';

const researchForm = document.getElementById('research-form');

if (researchForm) {
  researchForm.hidden = false;
  researchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = Array.from(researchForm.querySelectorAll('label'));
    const lines = fields.flatMap((label) => {
      const value = label.control.value.trim();
      return value ? [label.textContent.trim() + ':\r\n' + value] : [];
    });
    const body = encodeURIComponent(lines.join('\r\n\r\n'));
    window.location.href = 'mailto:contact@vertexishere.com?subject=Vertex%20Research&body=' + body;
  });
}
