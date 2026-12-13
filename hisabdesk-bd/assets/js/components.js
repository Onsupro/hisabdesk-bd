// HisabDesk BD — Shared Header, Footer & Helpers

(function () {
  function getRootPrefix() {
    return document.body.getAttribute("data-root") || "";
  }

  function linkTo(path) {
    var prefix = getRootPrefix();
    if (!path || path === "/") return prefix + "index.html";
    var clean = path.replace(/^\/+/, "").replace(/\/+$/, "");
    return prefix + clean + "/index.html";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatMoney(amount, symbol) {
    var cur = symbol || "৳";
    if (Number(amount) === 0) return cur + "0";
    return cur + Number(amount).toLocaleString("en-US");
  }

  function showToast(message) {
    var el = document.getElementById("hd-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "hd-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(function () {
      el.classList.remove("show");
    }, 3200);
  }

  var NAV_ITEMS = [
    { id: "home", label: "Home", path: "/" },
    { id: "features", label: "Features", path: "/features" },
    { id: "how-it-works", label: "How It Works", path: "/how-it-works" },
    { id: "business-types", label: "Business Types", path: "/business-types" },
    { id: "pricing", label: "Pricing", path: "/pricing" },
    { id: "demo", label: "Demo", path: "/demo" }
  ];

  function renderHeader() {
    var mount = document.getElementById("site-header");
    if (!mount) return;
    var active = document.body.getAttribute("data-page") || "";

    var desktopLinks = NAV_ITEMS.map(function (item) {
      var cls = item.id === active ? "nav-link active" : "nav-link";
      return '<a class="' + cls + '" href="' + linkTo(item.path) + '">' + item.label + "</a>";
    }).join("");

    mount.innerHTML =
      '<header class="site-header">' +
      '  <div class="container nav-bar">' +
      '    <a class="brand-logo" href="' + linkTo("/") + '">' +
      '      <span class="brand-mark">H</span>' +
      "      <span>HisabDesk</span>" +
      '      <span class="brand-badge">BD</span>' +
      "    </a>" +
      '    <nav class="nav-links" aria-label="Main navigation">' +
      desktopLinks +
      "    </nav>" +
      '    <div class="nav-actions">' +
      '      <a class="btn btn-ghost btn-sm" href="' + linkTo("/login") + '">Login</a>' +
      '      <a class="btn btn-primary btn-sm" href="' + linkTo("/register") + '">Start Free</a>' +
      "    </div>" +
      '    <button class="nav-toggle" id="nav-toggle" type="button" aria-label="Toggle menu" aria-expanded="false">' +
      '      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
      "    </button>" +
      "  </div>" +
      '  <div class="mobile-menu" id="mobile-menu">' +
      '    <div class="container">' +
      '      <div class="mobile-menu-links">' + desktopLinks + "</div>" +
      '      <div class="mobile-menu-actions">' +
      '        <a class="btn btn-secondary" href="' + linkTo("/login") + '">Login</a>' +
      '        <a class="btn btn-primary" href="' + linkTo("/register") + '">Start Free</a>' +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</header>";

    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("mobile-menu");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  function renderFooter() {
    var mount = document.getElementById("site-footer");
    if (!mount) return;

    mount.innerHTML =
      '<footer class="site-footer">' +
      '  <div class="container">' +
      '    <div class="footer-grid">' +
      "      <div>" +
      '        <a class="brand-logo" href="' + linkTo("/") + '" style="color:#fff; margin-bottom:14px;">' +
      '          <span class="brand-mark">H</span>' +
      "          <span>HisabDesk</span>" +
      '          <span class="brand-badge">BD</span>' +
      "        </a>" +
      '        <p style="color:#94a3b8; font-size:0.92rem; max-width:300px;">' +
      "          Sales, invoices, expenses, customer dues, and business reports built for Bangladeshi SMEs, Facebook sellers, shops, and freelancers." +
      "        </p>" +
      "      </div>" +
      "      <div>" +
      '        <div class="footer-title">Product</div>' +
      '        <ul class="footer-links">' +
      '          <li><a href="' + linkTo("/features") + '">Features</a></li>' +
      '          <li><a href="' + linkTo("/how-it-works") + '">How It Works</a></li>' +
      '          <li><a href="' + linkTo("/business-types") + '">Business Types</a></li>' +
      '          <li><a href="' + linkTo("/pricing") + '">Pricing Plans</a></li>' +
      '          <li><a href="' + linkTo("/demo") + '">Dashboard Demo</a></li>' +
      "        </ul>" +
      "      </div>" +
      "      <div>" +
      '        <div class="footer-title">Company & Support</div>' +
      '        <ul class="footer-links">' +
      '          <li><a href="' + linkTo("/about") + '">About Us</a></li>' +
      '          <li><a href="' + linkTo("/contact") + '">Contact Support</a></li>' +
      '          <li><a href="' + linkTo("/faq") + '">FAQ</a></li>' +
      '          <li><a href="' + linkTo("/login") + '">User Login</a></li>' +
      '          <li><a href="' + linkTo("/register") + '">Register Business</a></li>' +
      "        </ul>" +
      "      </div>" +
      "      <div>" +
      '        <div class="footer-title">Legal</div>' +
      '        <ul class="footer-links">' +
      '          <li><a href="' + linkTo("/terms") + '">Terms & Conditions</a></li>' +
      '          <li><a href="' + linkTo("/privacy-policy") + '">Privacy Policy</a></li>' +
      "        </ul>" +
      '        <div style="margin-top:20px; font-size:0.85rem; color:#94a3b8;">' +
      "          support@hisabdesk.bd<br />Dhaka, Bangladesh" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      '    <div class="footer-bottom">' +
      "      <span>&copy; 2026 HisabDesk BD. All rights reserved.</span>" +
      "      <span>Manage Your Business. Simplify Your হিসাব.</span>" +
      "    </div>" +
      "  </div>" +
      "</footer>";
  }

  window.HD = {
    linkTo: linkTo,
    escapeHtml: escapeHtml,
    formatMoney: formatMoney,
    showToast: showToast,
    renderHeader: renderHeader,
    renderFooter: renderFooter
  };

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
  });
})();
