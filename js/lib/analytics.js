// Vercel Web Analytics: counts visits. Its script exists only on the live site, so previews skip it.
// If the site moves to its own domain, add that domain here.
export const countVisit = () => {
  if (!location.hostname.endsWith('.vercel.app')) return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  const tag = document.createElement('script');
  tag.defer = true;
  tag.src = '/_vercel/insights/script.js';
  document.head.append(tag);
};
