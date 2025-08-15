// ui_dom.js - DOM references and small UI helpers
export const DOM = {};

export function initDOMRefs(refs) {
  Object.assign(DOM, refs);
}

export function showToast(message) {
  if (!DOM.toast) return;
  DOM.toast.textContent = message;
  DOM.toast.classList.add("show");
  setTimeout(() => DOM.toast.classList.remove("show"), 3000);
}
