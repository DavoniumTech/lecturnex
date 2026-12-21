const base = import.meta.env.BASE_URL;
let updatePromptPending = false;

async function currentReleaseId(): Promise<string> {
  try {
    const response = await fetch(`${base}release.json`, { cache: "no-store" });
    if (!response.ok) return "";
    const manifest = await response.json() as { releaseId?: string; commit?: string };
    return manifest.releaseId || manifest.commit || "";
  } catch {
    return "";
  }
}

async function showUpdateReady(registration?: ServiceWorkerRegistration | null): Promise<void> {
  if (!registration || !registration.waiting || !navigator.serviceWorker?.controller || updatePromptPending) return;
  if (document.querySelector(".lecturenex-update-card")) return;
  updatePromptPending = true;
  const releaseId = await currentReleaseId();
  const dismissedKey = releaseId ? `lecturenex:update-dismissed:${releaseId}` : "lecturenex:update-dismissed:unversioned";
  try {
    const wasDismissed = releaseId
      ? localStorage.getItem(dismissedKey) === "1"
      : sessionStorage.getItem(dismissedKey) === "1";
    if (wasDismissed) { updatePromptPending = false; return; }
  } catch {
    // Keep the update prompt available if browser storage is restricted.
  }

  const card = document.createElement("section");
  card.className = "lecturenex-update-card";
  card.setAttribute("role", "status");
  card.setAttribute("aria-live", "polite");
  card.innerHTML = `
    <span class="lecturenex-update-mark" aria-hidden="true">✦</span>
    <div class="lecturenex-update-copy"><strong>A better LECTURENEX is ready</strong><p>Your workspace has an update with improvements and refinements. Save any work in progress, then update when you’re ready.</p><small class="lecturenex-update-status">Ready to install</small></div>
    <div class="lecturenex-update-actions"><button type="button" class="lecturenex-update-button">Update</button><button type="button" class="lecturenex-update-later">Dismiss</button></div>`;
  document.body.append(card);

  card.querySelector<HTMLButtonElement>(".lecturenex-update-later")?.addEventListener("click", () => {
    try {
      if (releaseId) localStorage.setItem(dismissedKey, "1");
      else sessionStorage.setItem(dismissedKey, "1");
    } catch {
      // Dismiss for this view even when storage is unavailable.
    }
    card.remove();
  });
  card.querySelector<HTMLButtonElement>(".lecturenex-update-button")?.addEventListener("click", () => {
    const button = card.querySelector<HTMLButtonElement>(".lecturenex-update-button");
    const status = card.querySelector<HTMLElement>(".lecturenex-update-status");
    if (button) { button.disabled = true; button.textContent = "Updating…"; }
    if (status) status.textContent = "Preparing your updated workspace";
    sessionStorage.setItem("lecturenex:update-in-progress", "1");
    registration.waiting?.postMessage({ type: "LECTURENEX_SKIP_WAITING" });
  });
  updatePromptPending = false;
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

if (navigator.serviceWorker && import.meta.env.PROD) {
  const serviceWorker = navigator.serviceWorker;
  window.addEventListener("load", () => {
    showUpdateSuccess();
    serviceWorker.register(`${base}sw.js`, { scope: base })
      .then((registration) => {
        if (!registration) return;
        void showUpdateReady(registration);
        registration.addEventListener("updatefound", () => {
          const installing = registration.installing;
          installing?.addEventListener("statechange", () => {
            if (installing.state === "installed") void showUpdateReady(registration);
          });
        });
        const checkForUpdate = () => {
          if (document.visibilityState === "visible") void registration.update().catch(() => undefined);
        };
        // Re-check when a lecturer returns to the app (for example, after opening
        // a release notice) instead of waiting for the long background interval.
        document.addEventListener("visibilitychange", checkForUpdate);
        window.addEventListener("focus", checkForUpdate);
        window.setInterval(checkForUpdate, 60 * 60 * 1000);
      })
      .catch((error) => console.warn("LECTURENEX offline support could not be enabled:", error));

    let reloading = false;
    serviceWorker.addEventListener("controllerchange", () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    });
  });
}
