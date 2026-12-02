/* Çerez onayı + Google Analytics (GA4)
   Analytics YALNIZCA ziyaretçi "Kabul et" derse yüklenir (KVKK / çerez rehberi).
   Tercih tarayıcıda "tm_cookie_consent" anahtarıyla saklanır; alt bilgideki
   "Çerez tercihleri" bağlantısıyla her zaman değiştirilebilir. */
(function () {
  var cfg = window.THERMOMIX_CONFIG || {};
  var id = cfg.gaMeasurementId;
  var KEY = "tm_cookie_consent";
  var loaded = false;

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  /* ---------- Google Analytics ---------- */
  function loadAnalytics() {
    if (loaded || !id || /^G-XXX/.test(id)) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", id);

    // Önemli tıklamaları olay olarak gönder
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a");
      if (!a) return;
      var href = (a.getAttribute("href") || "").toLowerCase();
      var event = null, label = a.textContent.trim().slice(0, 60);
      if (href.indexOf("wa.me") > -1 || href.indexOf("whatsapp") > -1) event = "whatsapp_tikla";
      else if (href.indexOf("vorwerk.com.tr") > -1) event = "satin_al_tikla";
      else if (href.indexOf("danisman-ol") > -1) event = "danisman_ol_tikla";
      else if (href.indexOf("siparis-adimlari") > -1) event = "siparis_adimlari_tikla";
      else if (href.indexOf("instagram.com") > -1 || href.indexOf("ig.me") > -1) event = "instagram_tikla";
      else if (href.indexOf("youtube.com") > -1 || href.indexOf("youtu.be") > -1) event = "youtube_tikla";
      if (event) gtag("event", event, { link_url: href, link_text: label });
    }, true);
  }

  /* Onay geri alınırsa Analytics çerezlerini sil */
  function clearAnalyticsCookies() {
    var host = location.hostname;
    var domains = ["", host, "." + host, "." + host.split(".").slice(-2).join(".")];
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^_ga/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  /* ---------- Çerez bandı ---------- */
  var bar = null;
  function closeBar() {
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    bar = null;
    document.body.classList.remove("cookie-open");
  }
  function decide(v) {
    var before = getChoice();
    setChoice(v);
    closeBar();
    if (v === "granted") loadAnalytics();
    else if (before === "granted") { clearAnalyticsCookies(); location.reload(); }
  }
  function showBar() {
    if (bar) return;
    bar = document.createElement("div");
    bar.className = "cookie-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Çerez tercihi");
    bar.innerHTML =
      '<p>Siteyi geliştirmek için, izin verirseniz <strong>Google Analytics</strong> ile ziyaret istatistikleri topluyorum. ' +
      'Reddederseniz site aynı şekilde çalışır. <a href="gizlilik.html#cerezler">Ayrıntılar</a></p>' +
      '<div class="cookie-actions">' +
        '<button type="button" class="btn btn-outline btn-sm" data-c="denied">Reddet</button>' +
        '<button type="button" class="btn btn-primary btn-sm" data-c="granted">Kabul et</button>' +
      "</div>";
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-c]");
      if (b) decide(b.getAttribute("data-c"));
    });
    document.body.appendChild(bar);
    document.body.classList.add("cookie-open");
  }

  function init() {
    var choice = getChoice();
    if (choice === "granted") loadAnalytics();
    else if (choice !== "denied") showBar();
    // Alt bilgideki "Çerez tercihleri" bağlantısı
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest(".js-cookie-settings");
      if (!a) return;
      e.preventDefault();
      showBar();
    });
  }
  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init);
})();
