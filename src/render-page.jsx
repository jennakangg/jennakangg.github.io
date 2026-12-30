import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

export function renderPage(page) {
  const root = createRoot(document.getElementById("root"));

  // Commit the initial page before the browser follows any URL fragment.
  flushSync(() => root.render(page));
}
