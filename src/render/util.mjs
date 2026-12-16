export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Link externo: abre noutro separador, sem dar acesso à janela de origem.
export const ext = (href, inner, cls = '') =>
  `<a href="${esc(href)}"${cls ? ` class="${cls}"` : ''} target="_blank" rel="noopener noreferrer">${inner}</a>`;

export const chips = (items, cls = 'chip') => items.map((t) => `<li class="${cls}">${esc(t)}</li>`).join('');

export const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
