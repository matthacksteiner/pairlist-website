// Runs before the app. The demo keeps its data in this tab only, so the app gets the storage of the tab
// instead of the one all tabs share, and every load starts with the same example household.
Object.defineProperty(window, "localStorage", { value: sessionStorage });
localStorage.clear();
localStorage.setItem("language", new URLSearchParams(location.search).get("lang") || "en");
localStorage.setItem("releaseSeen", "1000000");
// Without a service worker there is no push, and nothing to install.
delete Navigator.prototype.serviceWorker;
