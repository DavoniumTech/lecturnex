const base = import.meta.env.BASE_URL;

function showUpdateReady(registration: ServiceWorkerRegistration): void {
  if (!registration.waiting || !navigator.serviceWorker.controller) return;
  if (document.querySelector(".lecturenex-update-card")) return;

  const card = document.createElement("section");
  card.className = "lecturenex-update-card";
  card.setAttribute("role", "status");
  card.setAttribute("aria-live", "polite");
  card.innerHTML = `
    <span class="lecturenex-update-mark" aria-hidden="true">✦</span>
    <div class="lecturenex-update-copy"><strong>A better LECTURENEX is ready</strong><p>Your workspace has an update with improvements and refinements. Save any work in progress, then update when you’re ready.</p><small class="lecturenex-update-status">Ready to install</small></div>
    <div class="lecturenex-update-actions"><button type="button" class="lecturenex-update-button">Update</button><button type="button" class="lecturenex-update-later">Dismiss</button></div>`;
  document.body.append(card);

  card.querySelector<HTMLButtonElement>(".lecturenex-update-later")?.addEventListener("click", () => card.remove());
  card.querySelector<HTMLButtonElement>(".lecturenex-update-button")?.addEventListener("click", () => {
    const button = card.querySelector<HTMLButtonElement>(".lecturenex-update-button");
    const status = card.querySelector<HTMLElement>(".lecturenex-update-status");
    if (button) { button.disabled = true; button.textContent = "Updating…"; }
    if (status) status.textContent = "Preparing your updated workspace";
    sessionStorage.setItem("lecturenex:update-in-progress", "1");
    registration.waiting?.postMessage({ type: "LECTURENEX_SKIP_WAITING" });
  });
}

function showUpdateSuccess(): void {
  if (sessionStorage.getItem("lecturenex:update-in-progress") !== "1") return;
  sessionStorage.removeItem("lecturenex:update-in-progress");
  const success = document.createElement("div");
  success.className = "lecturenex-update-success";
  success.setAttribute("role", "status");
  success.innerHTML = `<div class="lecturenex-celebration" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span><span>✺</span><span>✧</span></div><div class="lecturenex-success-check" aria-hidden="true"><svg viewBox="0 0 72 72" focusable="false"><path d="M17 37 29 49 56 22"/></svg></div><strong>Update complete</strong><p>LECTURENEX is ready. Taking you to your workspace…</p>`;
  document.body.append(success);
  window.setTimeout(() => {
    success.classList.add("is-leaving");
    window.setTimeout(() => success.remove(), 420);
  }, 2400);
}

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    showUpdateSuccess();
    navigator.serviceWorker.register(`${base}sw.js`, { scope: base })
      .then((registration) => {
        showUpdateReady(registration);
        registration.addEventListener("updatefound", () => {
          const installing = registration.installing;
          installing?.addEventListener("statechange", () => {
            if (installing.state === "installed") showUpdateReady(registration);
          });
        });
        void registration.update().catch(() => undefined);
        window.setInterval(() => {
          if (document.visibilityState === "visible") void registration.update().catch(() => undefined);
        }, 6 * 60 * 60 * 1000);
      })
      .catch((error) => console.warn("LECTURENEX offline support could not be enabled:", error));

    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    });
  });
}
