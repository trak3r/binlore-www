(function () {
  var TAG_ID = "G-B6P064RJ32";
  var STORAGE_KEY = "binlore-consent";
  var REGION =
    /^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$|Asia\/(Nicosia|Famagusta)$)/;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  function storedConsent() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === "granted" || value === "denied" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function consentRequired() {
    try {
      return REGION.test(Intl.DateTimeFormat().resolvedOptions().timeZone || "");
    } catch (e) {
      return false;
    }
  }

  function consentState() {
    var stored = storedConsent();
    if (stored) return stored;
    return consentRequired() ? "denied" : "granted";
  }

  function applyConsent(state) {
    gtag("consent", "update", {
      analytics_storage: state,
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
    });
  }

  gtag("consent", "default", {
    analytics_storage: consentState(),
    ad_storage: consentState(),
    ad_user_data: consentState(),
    ad_personalization: consentState(),
  });

  var script = document.createElement("script");
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + TAG_ID;
  script.async = true;
  script.onload = function () {
    gtag("js", new Date());
    gtag("config", TAG_ID);
  };
  document.head.appendChild(script);

  function privacyHref() {
    return location.pathname.indexOf("/privacy") !== -1 ? "privacy.html" : "privacy.html";
  }

  function banner() {
    var existing = document.querySelector(".consent-banner");
    if (existing) return existing;
    var el = document.createElement("div");
    el.className = "consent-banner";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Cookie consent");
    el.hidden = true;
    el.innerHTML =
      "<p>Binlore would like to use Google Analytics cookies to count visits. You can change your mind any time on the <a href=\"" +
      privacyHref() +
      '">privacy page</a>.</p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="consent-decline" data-consent="denied">Decline</button>' +
      '<button type="button" class="consent-accept" data-consent="granted">Accept</button>' +
      "</div>";
    document.body.appendChild(el);
    el.querySelectorAll("button[data-consent]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var choice = btn.getAttribute("data-consent");
        try {
          localStorage.setItem(STORAGE_KEY, choice);
        } catch (e) {}
        applyConsent(choice);
        el.hidden = true;
      });
    });
    return el;
  }

  function syncBanner() {
    var el = banner();
    el.hidden = !(consentRequired() && storedConsent() === null);
  }

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  ready(function () {
    syncBanner();
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest || !target.closest("[data-consent-reset]")) return;
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      applyConsent("denied");
      syncBanner();
      if (!consentRequired()) {
        var el = banner();
        el.hidden = false;
      }
    });
  });
})();
