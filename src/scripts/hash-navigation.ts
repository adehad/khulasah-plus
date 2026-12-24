/**
 * Handles hash navigation for static pages:
 * - Scrolls to the target element on page load and hash change
 * - Auto-expands the target if it is a <details>, and any <details> that contain it
 */

function extractElementId(hash: string): string {
  if (!hash || hash.length <= 1) return "";
  const fragment = hash.substring(1);
  // Strip text fragment directive (:~:text=...)
  const delimiterIndex = fragment.indexOf(":~:");
  const raw =
    delimiterIndex !== -1 ? fragment.substring(0, delimiterIndex) : fragment;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function navigateToHash() {
  const elementId = extractElementId(window.location.hash);
  if (!elementId) return;

  const target = document.getElementById(elementId);
  if (!target) return;

  // Auto-expand a collapsed <details> target and ancestors
  let element: HTMLElement | null = target;
  while (element) {
    if (element instanceof HTMLDetailsElement) element.open = true;
    element = element.parentElement;
  }

  // Scroll with a small delay to allow layout to settle after expanding
  requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: "smooth" });
  });
}

// On page load
navigateToHash();

// On hash change
window.addEventListener("hashchange", navigateToHash);
