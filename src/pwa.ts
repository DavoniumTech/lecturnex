const base = import.meta.env.BASE_URL;

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`${base}sw.js`, { scope: base })
      .catch((error) => console.warn("LECTURENEX offline support could not be enabled:", error));
  });
}
