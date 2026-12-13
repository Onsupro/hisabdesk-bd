// HisabDesk BD — 5-Step Business Registration Wizard

(function () {
  var STEPS = [
    "Account",
    "Business Type",
    "Business Info",
    "Configure Invoice",
    "Start Using"
  ];

  var INVOICE_DESIGNS = [
    { id: "classic", name: "Classic Clean", desc: "Simple black & emerald header for retail and F-commerce." },
    { id: "modern", name: "Modern Minimal", desc: "Airy layout ideal for freelancers & consultants." },
    { id: "compact", name: "Compact POS", desc: "Tight table summary suited for wholesalers & shops." }
  ];

  function initRegisterWizard() {
    var root = document.getElementById("register-wizard");
    if (!root || !window.HISAB_DATA) return;

    var params = new URLSearchParams(window.location.search);
    var selectedPlan = params.get("plan") || "starter";

    var state = {
      step: 1,
      ownerName: "",
      contactAuth: "",
      password: "",
      businessType: "fb-seller",
      businessName: "",
      address: "",
      phone: "",
      logoDataUrl: "",
      currency: "৳",
      invoicePrefix: "HD-",
      invoiceFooter: "Thank you for your business!",
      invoiceDesign: "classic",
      firstCustomer: "Nadia Boutique",
      firstProduct: "Signature Product / Service",
      firstPrice: "1500",
      error: ""
    };

    function esc(v) {
      return window.HD.escapeHtml(v);
    }

    function escAttr(v) {
      return String(v || "").replace(/"/g, "&quot;");
    }

    function renderStepper() {
      return (
        '<div class="wizard-stepper">' +
        STEPS.map(function (label, idx) {
          var num = idx + 1;
          var cls = "wizard-step-pill";
          if (num === state.step) cls += " active";
          else if (num < state.step) cls += " done";
          return (
            '<div class="' + cls + '">' +
            "<span>" + (num < state.step ? "✓" : num) + "</span>" +
            "<div>" + label + "</div>" +
            "</div>"
          );
        }).join("") +
        "</div>"
      );
    }

    function navButtons(nextLabel) {
      return (
        '<div style="display:flex; justify-content:space-between; margin-top:24px; gap:12px;">' +
        '  <button type="button" class="btn btn-secondary" id="wiz-back">Back</button>' +
        '  <button type="button" class="btn btn-primary btn-lg" id="wiz-next">' + nextLabel + "</button>" +
        "</div>"
      );
    }

    function renderStepBody() {
      var errHtml = state.error ? '<div class="alert alert-error">' + state.error + "</div>" : "";

      if (state.step === 1) {
        return (
          '<h2 style="margin-bottom:6px;">1. Create account</h2>' +
          '<p style="color:var(--ink-muted); margin-bottom:20px;">Get started in minutes with just your name, mobile number/email, and password. Selected plan: <strong style="text-transform:capitalize;">' + esc(selectedPlan) + "</strong>.</p>" +
          errHtml +
          '<div class="form-group"><label class="form-label" for="reg-name">Full Name</label><input class="form-control" id="reg-name" type="text" placeholder="e.g. Farjana Yasmin" value="' + escAttr(state.ownerName) + '" /></div>' +
          '<div class="form-group"><label class="form-label" for="reg-auth">Mobile Number or Email</label><input class="form-control" id="reg-auth" type="text" placeholder="e.g. 017XXXXXXXX or owner@shop.bd" value="' + escAttr(state.contactAuth) + '" /></div>' +
          '<div class="form-group"><label class="form-label" for="reg-pass">Password</label><input class="form-control" id="reg-pass" type="password" placeholder="Minimum 6 characters" value="' + escAttr(state.password) + '" /></div>' +
          '<div style="display:flex; justify-content:flex-end; margin-top:20px;"><button type="button" class="btn btn-primary btn-lg" id="wiz-next">Continue to Business Type</button></div>'
        );
      }

      if (state.step === 2) {
        var cards = window.HISAB_DATA.businessTypes.map(function (bt) {
          var cls = bt.id === state.businessType ? "choice-card selected" : "choice-card";
          return (
            '<button type="button" class="' + cls + '" data-btype="' + bt.id + '">' +
            '  <div style="font-weight:700; margin-bottom:4px;">' + bt.name + "</div>" +
            '  <div style="font-size:0.82rem; color:var(--ink-muted);">' + bt.short + "</div>" +
            "</button>"
          );
        }).join("");

        return (
          '<h2 style="margin-bottom:6px;">2. Select business type</h2>' +
          '<p style="color:var(--ink-muted); margin-bottom:20px;">Choose the category that best matches how you sell and collect payments.</p>' +
          errHtml +
          '<div class="choice-grid">' + cards + "</div>" +
          navButtons("Continue to Business Info")
        );
      }

      if (state.step === 3) {
        var logoPreview = state.logoDataUrl
          ? '<img src="' + state.logoDataUrl + '" alt="Logo" style="width:50px; height:50px; object-fit:cover; border-radius:10px; border:1px solid var(--border);" />'
          : '<div style="width:50px; height:50px; border-radius:10px; background:var(--brand); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800;">' + (state.businessName ? esc(state.businessName.charAt(0).toUpperCase()) : "H") + "</div>";

        return (
          '<h2 style="margin-bottom:6px;">3. Business information</h2>' +
          '<p style="color:var(--ink-muted); margin-bottom:20px;">Shown on your customer invoices and receipts.</p>' +
          errHtml +
          '<div class="form-row">' +
          '  <div class="form-group"><label class="form-label" for="reg-bname">Business Name</label><input class="form-control" id="reg-bname" type="text" placeholder="e.g. Dhaka Craft Corner" value="' + escAttr(state.businessName) + '" /></div>' +
          '  <div class="form-group"><label class="form-label" for="reg-bphone">Contact Number</label><input class="form-control" id="reg-bphone" type="tel" placeholder="+880 17XX-XXXXXX" value="' + escAttr(state.phone) + '" /></div>' +
          "</div>" +
          '<div class="form-group"><label class="form-label" for="reg-baddr">Business Address</label><input class="form-control" id="reg-baddr" type="text" placeholder="e.g. Shop 18, Mirpur-10, Dhaka" value="' + escAttr(state.address) + '" /></div>' +
          '<div class="form-group"><label class="form-label" for="reg-blogo">Business Logo (Optional)</label><div style="display:flex; align-items:center; gap:12px;">' + logoPreview + '<input class="form-control" id="reg-blogo" type="file" accept="image/*" /></div></div>' +
          navButtons("Continue to Configure Invoice")
        );
      }

      if (state.step === 4) {
        var designsHtml = INVOICE_DESIGNS.map(function (d) {
          var cls = d.id === state.invoiceDesign ? "choice-card selected" : "choice-card";
          return (
            '<button type="button" class="' + cls + '" data-design="' + d.id + '">' +
            '  <div style="font-weight:700; margin-bottom:4px;">' + d.name + "</div>" +
            '  <div style="font-size:0.82rem; color:var(--ink-muted);">' + d.desc + "</div>" +
            "</button>"
          );
        }).join("");

        return (
          '<h2 style="margin-bottom:6px;">4. Configure invoice</h2>' +
          '<p style="color:var(--ink-muted); margin-bottom:20px;">Set your currency, invoice numbering prefix, business note, and preferred invoice design.</p>' +
          errHtml +
          '<div class="form-row">' +
          '  <div class="form-group"><label class="form-label" for="reg-cur">Currency</label><select class="form-control" id="reg-cur"><option value="৳"' + (state.currency === "৳" ? " selected" : "") + '>BDT (৳)</option><option value="$"' + (state.currency === "$" ? " selected" : "") + ">USD ($)</option></select></div>" +
          '  <div class="form-group"><label class="form-label" for="reg-prefix">Invoice Prefix</label><input class="form-control" id="reg-prefix" type="text" value="' + escAttr(state.invoicePrefix) + '" placeholder="HD-" /></div>' +
          "</div>" +
          '<div class="form-group"><label class="form-label" for="reg-footer">Invoice Note / Terms</label><input class="form-control" id="reg-footer" type="text" value="' + escAttr(state.invoiceFooter) + '" /></div>' +
          '<div class="form-group"><label class="form-label">Preferred Invoice Design</label><div class="choice-grid">' + designsHtml + "</div></div>" +
          '<div class="invoice-preview-box">' +
          '  <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border); padding-bottom:10px; margin-bottom:10px;">' +
          '    <div><strong>' + esc(state.businessName || "Your Business Name") + '</strong><div style="font-size:0.8rem; color:var(--ink-subtle);">' + esc(state.address || "Dhaka, Bangladesh") + "</div></div>" +
          '    <div style="text-align:right;"><span class="badge badge-paid">' + esc(state.invoicePrefix) + '1001</span><div style="font-size:0.78rem; color:var(--ink-subtle); margin-top:4px;">Design: ' + esc(state.invoiceDesign) + "</div></div>" +
          "  </div>" +
          '  <div style="font-size:0.84rem; color:var(--ink-muted);">Sample Item · ' + esc(state.currency) + '1,500 · <em>' + esc(state.invoiceFooter) + "</em></div>" +
          "</div>" +
          navButtons("Finish & Start Using HisabDesk")
        );
      }

      // Step 5: Start using HisabDesk
      try {
        localStorage.setItem("hisabdesk_biz_name", state.businessName || "Your Business");
        localStorage.setItem("hisabdesk_prefix", state.invoicePrefix || "HD-");
        localStorage.setItem("hisabdesk_currency", state.currency || "৳");
      } catch (err) {}

      return (
        '<div class="alert alert-success"><strong>Workspace ready!</strong> ' + esc(state.businessName) + " is set up on HisabDesk BD.</div>" +
        '<h2 style="margin-bottom:6px;">5. Start using HisabDesk</h2>' +
        '<p style="color:var(--ink-muted); margin-bottom:18px;">Create your very first invoice right here or jump straight into your Business Dashboard.</p>' +
        '<div class="card" style="background:var(--bg); margin-bottom:20px;">' +
        '  <div class="form-row">' +
        '    <div class="form-group"><label class="form-label" for="first-cust">First Customer</label><input class="form-control" id="first-cust" value="' + escAttr(state.firstCustomer) + '" /></div>' +
        '    <div class="form-group"><label class="form-label" for="first-prod">Product or Service</label><input class="form-control" id="first-prod" value="' + escAttr(state.firstProduct) + '" /></div>' +
        "  </div>" +
        '  <div class="form-row" style="align-items:end;">' +
        '    <div class="form-group" style="margin-bottom:0;"><label class="form-label" for="first-price">Amount (' + esc(state.currency) + ')</label><input class="form-control" id="first-price" type="number" value="' + escAttr(state.firstPrice) + '" /></div>' +
        '    <button type="button" class="btn btn-secondary" id="gen-first-inv">Preview First Invoice (' + esc(state.invoicePrefix) + "1001)</button>" +
        "  </div>" +
        '  <div id="first-inv-out" style="margin-top:14px;"></div>' +
        "</div>" +
        '<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">' +
        '  <button type="button" class="btn btn-secondary" id="wiz-back">Back to Invoice Config</button>' +
        '  <a class="btn btn-primary btn-lg" href="' + window.HD.linkTo("/dashboard") + '">Open Business Dashboard →</a>' +
        "</div>"
      );
    }

    function saveInputs() {
      if (state.step === 1) {
        state.ownerName = document.getElementById("reg-name").value.trim();
        state.contactAuth = document.getElementById("reg-auth").value.trim();
        state.password = document.getElementById("reg-pass").value;
      } else if (state.step === 3) {
        state.businessName = document.getElementById("reg-bname").value.trim();
        state.phone = document.getElementById("reg-bphone").value.trim();
        state.address = document.getElementById("reg-baddr").value.trim();
      } else if (state.step === 4) {
        state.currency = document.getElementById("reg-cur").value;
        state.invoicePrefix = document.getElementById("reg-prefix").value.trim() || "HD-";
        state.invoiceFooter = document.getElementById("reg-footer").value.trim();
      }
    }

    function validate() {
      state.error = "";
      if (state.step === 1) {
        if (!state.ownerName || !state.contactAuth || state.password.length < 6) {
          state.error = "Please enter your name, mobile number/email, and a password (at least 6 characters).";
          return false;
        }
      } else if (state.step === 3) {
        if (!state.businessName || !state.phone || !state.address) {
          state.error = "Please enter your business name, contact number, and address.";
          return false;
        }
      }
      return true;
    }

    function render() {
      root.innerHTML =
        '<div class="wizard-shell">' +
        renderStepper() +
        '<div class="wizard-card">' + renderStepBody() + "</div>" +
        "</div>";
      bindEvents();
    }

    function bindEvents() {
      var back = document.getElementById("wiz-back");
      if (back) {
        back.addEventListener("click", function () {
          saveInputs();
          state.error = "";
          state.step = Math.max(1, state.step - 1);
          render();
        });
      }

      var next = document.getElementById("wiz-next");
      if (next) {
        next.addEventListener("click", function () {
          saveInputs();
          if (!validate()) {
            render();
            return;
          }
          state.step = Math.min(5, state.step + 1);
          render();
        });
      }

      root.querySelectorAll("[data-btype]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.businessType = btn.getAttribute("data-btype");
          render();
        });
      });

      root.querySelectorAll("[data-design]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          saveInputs();
          state.invoiceDesign = btn.getAttribute("data-design");
          render();
        });
      });

      var logoInput = document.getElementById("reg-blogo");
      if (logoInput) {
        logoInput.addEventListener("change", function () {
          var file = logoInput.files && logoInput.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function (ev) {
            saveInputs();
            state.logoDataUrl = ev.target.result;
            render();
          };
          reader.readAsDataURL(file);
        });
      }

      var genBtn = document.getElementById("gen-first-inv");
      if (genBtn) {
        genBtn.addEventListener("click", function () {
          var c = document.getElementById("first-cust").value.trim() || "Customer";
          var p = document.getElementById("first-prod").value.trim() || "Item";
          var amt = parseInt(document.getElementById("first-price").value, 10) || 0;
          var out = document.getElementById("first-inv-out");
          out.innerHTML =
            '<div class="alert alert-success" style="margin-bottom:0;">' +
            "  <strong>Invoice " + esc(state.invoicePrefix) + "1001 Created!</strong><br />" +
            "  To: " + esc(c) + " · Item: " + esc(p) + " · Total: <strong>" + window.HD.formatMoney(amt, state.currency) + "</strong>" +
            "</div>";
          window.HD.showToast("First invoice " + state.invoicePrefix + "1001 ready!");
        });
      }
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", initRegisterWizard);
})();
