// HisabDesk BD — Shared Pricing, FAQ, Login & Contact Interactions

(function () {
  function initPricingWidget() {
    var mount = document.getElementById("pricing-grid");
    if (!mount || !window.HISAB_DATA) return;

    var cycle = "monthly";
    var monthlyBtn = document.getElementById("bill-monthly");
    var yearlyBtn = document.getElementById("bill-yearly");

    function render() {
      mount.innerHTML = window.HISAB_DATA.pricingPlans
        .map(function (plan) {
          var price = cycle === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
          var periodLabel =
            price === 0
              ? "Free forever"
              : cycle === "yearly"
              ? "per month, billed yearly"
              : "per month";
          var cardCls = plan.featured ? "card pricing-card featured" : "card pricing-card";
          var badge = plan.featured ? '<span class="popular-badge">Most Popular</span>' : "";
          var btnCls = plan.featured ? "btn btn-primary" : "btn btn-secondary";

          var listHtml = plan.features
            .map(function (feat) {
              return (
                '<li><svg class="feature-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span>' +
                feat +
                "</span></li>"
              );
            })
            .join("");

          return (
            '<div class="' + cardCls + '">' +
            badge +
            "<div>" +
            '  <h3 style="font-size:1.3rem;">' + plan.name + "</h3>" +
            '  <p style="font-size:0.9rem; margin-top:4px;">' + plan.tagline + "</p>" +
            '  <div class="price-amount">' + window.HD.formatMoney(price, "৳") + "</div>" +
            '  <div class="price-period">' + periodLabel + "</div>" +
            '  <ul class="feature-list">' + listHtml + "</ul>" +
            "</div>" +
            '<a class="' + btnCls + '" style="width:100%;" href="' +
            window.HD.linkTo("/register") + "?plan=" + encodeURIComponent(plan.id) + '">' +
            plan.cta + "</a>" +
            "</div>"
          );
        })
        .join("");
    }

    if (monthlyBtn && yearlyBtn) {
      monthlyBtn.addEventListener("click", function () {
        cycle = "monthly";
        monthlyBtn.classList.add("active");
        yearlyBtn.classList.remove("active");
        render();
      });
      yearlyBtn.addEventListener("click", function () {
        cycle = "yearly";
        yearlyBtn.classList.add("active");
        monthlyBtn.classList.remove("active");
        render();
      });
    }

    render();
  }

  function initFaqAccordion() {
    var mount = document.getElementById("faq-list");
    if (!mount || !window.HISAB_DATA) return;

    var limitAttr = mount.getAttribute("data-limit");
    var items = window.HISAB_DATA.faqs.slice();
    if (limitAttr) items = items.slice(0, parseInt(limitAttr, 10));

    mount.innerHTML = items
      .map(function (item, idx) {
        return (
          '<div class="faq-item' + (idx === 0 ? " open" : "") + '">' +
          '  <button class="faq-trigger" type="button" aria-expanded="' + (idx === 0 ? "true" : "false") + '">' +
          "    <span>" + item.q + "</span>" +
          '    <svg class="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
          "  </button>" +
          '  <div class="faq-answer">' + item.a + "</div>" +
          "</div>"
        );
      })
      .join("");

    mount.querySelectorAll(".faq-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.parentElement;
        var isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });
  }

  function initLoginForm() {
    var form = document.getElementById("login-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var idVal = document.getElementById("login-identifier").value.trim();
      var passVal = document.getElementById("login-password").value;
      var feedback = document.getElementById("login-feedback");

      if (!idVal || passVal.length < 6) {
        feedback.innerHTML =
          '<div class="alert alert-error">Please enter your mobile number/email and a password (min 6 characters).</div>';
        return;
      }

      var savedBiz = "Dhaka Craft & Retail";
      try {
        savedBiz = localStorage.getItem("hisabdesk_biz_name") || savedBiz;
      } catch (err) {}

      feedback.innerHTML =
        '<div class="alert alert-success"><strong>Signed in!</strong> Welcome back to <strong>' +
        window.HD.escapeHtml(savedBiz) +
        '</strong>. <a href="' + window.HD.linkTo("/dashboard") +
        '" style="text-decoration:underline; font-weight:700;">Open Business Dashboard →</a></div>';
      window.HD.showToast("Signed in as " + idVal);
    });
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("contact-name").value.trim();
      var email = document.getElementById("contact-email").value.trim();
      var msg = document.getElementById("contact-message").value.trim();
      var feedback = document.getElementById("contact-feedback");

      if (!name || !email || !msg) {
        feedback.innerHTML = '<div class="alert alert-error">Please complete all required fields.</div>';
        return;
      }

      feedback.innerHTML =
        '<div class="alert alert-success"><strong>Support ticket received!</strong> Thank you, ' +
        window.HD.escapeHtml(name) +
        ". Our Dhaka support team will reply within 1 business day.</div>";
      form.reset();
      window.HD.showToast("Support message sent");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPricingWidget();
    initFaqAccordion();
    initLoginForm();
    initContactForm();
  });
})();
