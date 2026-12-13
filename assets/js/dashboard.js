// HisabDesk BD — Interactive Business Dashboard Preview (10 Modules)

(function () {
  var MODULES = [
    { id: "overview", label: "Dashboard Overview" },
    { id: "sales", label: "1. Sales Management" },
    { id: "invoices", label: "2. Invoice Management" },
    { id: "expenses", label: "3. Expense Management" },
    { id: "customers", label: "4. Customer Management" },
    { id: "products", label: "5. Products & Services" },
    { id: "payments", label: "6. Payment Management" },
    { id: "reports", label: "7. Reports & Profit" },
    { id: "business-settings", label: "8. Business Settings" },
    { id: "subscription", label: "9. Subscription" },
    { id: "account", label: "10. Account Settings" }
  ];

  function initDashboard() {
    var root = document.getElementById("dashboard-preview");
    if (!root || !window.HISAB_DATA) return;

    var ws = JSON.parse(JSON.stringify(window.HISAB_DATA.sampleWorkspace));
    try {
      var savedBiz = localStorage.getItem("hisabdesk_biz_name");
      var savedPrefix = localStorage.getItem("hisabdesk_prefix");
      var savedCur = localStorage.getItem("hisabdesk_currency");
      if (savedBiz) ws.businessName = savedBiz;
      if (savedPrefix) ws.prefix = savedPrefix;
      if (savedCur) ws.currency = savedCur;
    } catch (err) {}

    var state = {
      activeTab: "overview",
      invoiceFilter: "All",
      customerFilter: "All",
      showQuickForm: false
    };

    function m(val) {
      return window.HD.formatMoney(val, ws.currency);
    }

    function esc(val) {
      return window.HD.escapeHtml(val);
    }

    function totals() {
      var totalSales = ws.sales.reduce(function (s, x) { return s + x.total; }, 0);
      var totalExpenses = ws.expenses.reduce(function (s, x) { return s + x.amount; }, 0);
      var totalDue = ws.customers.reduce(function (s, x) { return s + x.due; }, 0);
      var netProfit = totalSales - totalExpenses;
      return { totalSales: totalSales, totalExpenses: totalExpenses, totalDue: totalDue, netProfit: netProfit };
    }

    function badgeClass(status) {
      if (status === "Paid" || status === "Completed") return "badge badge-paid";
      if (status === "Partially Paid") return "badge badge-partial";
      if (status === "Overdue" || status.indexOf("Returned") !== -1) return "badge badge-overdue";
      return "badge badge-unpaid";
    }

    function renderOverview() {
      var t = totals();
      return (
        '<div class="dash-header">' +
        '  <div><h3 style="font-size:1.3rem;">Business Performance at a Glance</h3><p style="font-size:0.88rem; color:var(--ink-subtle);">Live interactive preview for ' + esc(ws.businessName) + "</p></div>" +
        '  <button type="button" class="btn btn-primary btn-sm" data-goto="invoices">+ Create Invoice</button>' +
        "</div>" +
        '<div class="dash-kpi-grid">' +
        '  <div class="dash-kpi"><small>Total Sales</small><strong>' + m(t.totalSales) + "</strong></div>" +
        '  <div class="dash-kpi"><small>Total Expenses</small><strong>' + m(t.totalExpenses) + "</strong></div>" +
        '  <div class="dash-kpi"><small>Net Profit Summary</small><strong style="color:var(--brand-dark);">' + m(t.netProfit) + "</strong></div>" +
        '  <div class="dash-kpi"><small>Customer Dues (বাকি)</small><strong style="color:var(--rose);">' + m(t.totalDue) + "</strong></div>" +
        "</div>" +
        '<div class="grid grid-2">' +
        '  <div class="table-wrap">' +
        '    <div style="padding:14px 16px; font-weight:700; border-bottom:1px solid var(--border);">Recent Invoices</div>' +
        '    <table class="data-table"><thead><tr><th>Invoice</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
        ws.invoices.slice(0, 4).map(function (inv) {
          return "<tr><td><strong>" + esc(inv.id) + "</strong></td><td>" + esc(inv.customer) + "</td><td>" + m(inv.total) + '</td><td><span class="' + badgeClass(inv.status) + '">' + inv.status + "</span></td></tr>";
        }).join("") +
        "    </tbody></table>" +
        "  </div>" +
        '  <div class="table-wrap">' +
        '    <div style="padding:14px 16px; font-weight:700; border-bottom:1px solid var(--border);">Outstanding Customer Dues</div>' +
        '    <table class="data-table"><thead><tr><th>Customer</th><th>Phone</th><th>Due</th></tr></thead><tbody>' +
        ws.customers.filter(function (c) { return c.due > 0; }).map(function (c) {
          return "<tr><td><strong>" + esc(c.name) + "</strong></td><td>" + esc(c.phone) + '</td><td style="color:var(--rose); font-weight:700;">' + m(c.due) + "</td></tr>";
        }).join("") +
        "    </tbody></table>" +
        "  </div>" +
        "</div>"
      );
    }

    function renderSales() {
      var formHtml = state.showQuickForm
        ? '<form id="quick-sale-form" class="card" style="margin-bottom:18px;">' +
          '  <h4 style="margin-bottom:12px;">Add New Sale</h4>' +
          '  <div class="form-row">' +
          '    <div class="form-group"><label class="form-label">Customer</label><input class="form-control" id="qs-cust" required placeholder="e.g. Karim Store" /></div>' +
          '    <div class="form-group"><label class="form-label">Product / Service</label><input class="form-control" id="qs-item" required placeholder="e.g. Cotton Panjabi (x2)" /></div>' +
          "  </div>" +
          '  <div class="form-row" style="align-items:end;">' +
          '    <div class="form-group" style="margin-bottom:0;"><label class="form-label">Amount (' + ws.currency + ')</label><input class="form-control" id="qs-total" type="number" min="1" required placeholder="3200" /></div>' +
          '    <button type="submit" class="btn btn-primary">Save Sale</button>' +
          "  </div>" +
          "</form>"
        : "";

      return (
        '<div class="dash-header">' +
        '  <div><h3>Sales Management</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">All Sales · Add New Sale · Sales History · Sales Returns</p></div>' +
        '  <button type="button" class="btn btn-primary btn-sm" id="toggle-quick-form">' + (state.showQuickForm ? "Close Form" : "+ Add New Sale") + "</button>" +
        "</div>" +
        formHtml +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Sale ID</th><th>Date</th><th>Customer</th><th>Item</th><th>Amount</th><th>Status</th></tr></thead><tbody>' +
        ws.sales.map(function (s) {
          return "<tr><td><strong>" + esc(s.id) + "</strong></td><td>" + esc(s.date) + "</td><td>" + esc(s.customer) + "</td><td>" + esc(s.item) + "</td><td>" + m(s.total) + '</td><td><span class="' + badgeClass(s.status) + '">' + esc(s.status) + "</span></td></tr>";
        }).join("") +
        "</tbody></table></div>"
      );
    }

    function renderInvoices() {
      var statuses = ["All", "Paid", "Unpaid", "Partially Paid", "Overdue"];
      var pills = statuses.map(function (st) {
        return '<button type="button" class="filter-pill' + (state.invoiceFilter === st ? " active" : "") + '" data-inv-filter="' + st + '">' + st + "</button>";
      }).join("");

      var filtered = ws.invoices.filter(function (inv) {
        return state.invoiceFilter === "All" || inv.status === state.invoiceFilter;
      });

      var formHtml = state.showQuickForm
        ? '<form id="quick-inv-form" class="card" style="margin-bottom:18px;">' +
          '  <h4 style="margin-bottom:12px;">Create Invoice (' + esc(ws.prefix) + "series)</h4>" +
          '  <div class="form-row">' +
          '    <div class="form-group"><label class="form-label">Customer Name</label><input class="form-control" id="qi-cust" required placeholder="e.g. Dhaka Fashion Hub" /></div>' +
          '    <div class="form-group"><label class="form-label">Invoice Total (' + ws.currency + ')</label><input class="form-control" id="qi-total" type="number" min="1" required placeholder="5500" /></div>' +
          "  </div>" +
          '  <div class="form-row" style="align-items:end;">' +
          '    <div class="form-group" style="margin-bottom:0;"><label class="form-label">Status</label><select class="form-control" id="qi-status"><option>Paid</option><option>Unpaid</option><option>Partially Paid</option><option>Overdue</option></select></div>' +
          '    <button type="submit" class="btn btn-primary">Generate Invoice</button>' +
          "  </div>" +
          "</form>"
        : "";

      return (
        '<div class="dash-header">' +
        '  <div><h3>Invoice Management</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">All Invoices · Create Invoice · Paid · Unpaid · Partially Paid · Overdue</p></div>' +
        '  <button type="button" class="btn btn-primary btn-sm" id="toggle-quick-form">' + (state.showQuickForm ? "Close Form" : "+ Create Invoice") + "</button>" +
        "</div>" +
        formHtml +
        '<div class="filter-pills">' + pills + "</div>" +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Invoice #</th><th>Customer</th><th>Date</th><th>Total</th><th>Paid</th><th>Due</th><th>Status</th></tr></thead><tbody>' +
        filtered.map(function (inv) {
          var due = Math.max(0, inv.total - inv.paid);
          return "<tr><td><strong>" + esc(inv.id) + "</strong></td><td>" + esc(inv.customer) + "</td><td>" + esc(inv.date) + "</td><td>" + m(inv.total) + "</td><td>" + m(inv.paid) + "</td><td>" + m(due) + '</td><td><span class="' + badgeClass(inv.status) + '">' + inv.status + "</span></td></tr>";
        }).join("") +
        "</tbody></table></div>"
      );
    }

    function renderExpenses() {
      var formHtml = state.showQuickForm
        ? '<form id="quick-exp-form" class="card" style="margin-bottom:18px;">' +
          '  <h4 style="margin-bottom:12px;">Add Expense</h4>' +
          '  <div class="form-row">' +
          '    <div class="form-group"><label class="form-label">Category</label><select class="form-control" id="qe-cat"><option>Courier & Delivery</option><option>Marketing & Ads</option><option>Shop Rent & Utilities</option><option>Stock Purchase</option></select></div>' +
          '    <div class="form-group"><label class="form-label">Amount (' + ws.currency + ')</label><input class="form-control" id="qe-amt" type="number" min="1" required placeholder="1200" /></div>' +
          "  </div>" +
          '  <div class="form-row" style="align-items:end;">' +
          '    <div class="form-group" style="margin-bottom:0;"><label class="form-label">Note</label><input class="form-control" id="qe-note" required placeholder="e.g. Pathao parcel charges" /></div>' +
          '    <button type="submit" class="btn btn-primary">Record Expense</button>' +
          "  </div>" +
          "</form>"
        : "";

      return (
        '<div class="dash-header">' +
        '  <div><h3>Expense Management</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">All Expenses · Add Expense · Expense Categories · Expense History</p></div>' +
        '  <button type="button" class="btn btn-primary btn-sm" id="toggle-quick-form">' + (state.showQuickForm ? "Close Form" : "+ Add Expense") + "</button>" +
        "</div>" +
        formHtml +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Date</th><th>Category</th><th>Note</th><th>Amount</th></tr></thead><tbody>' +
        ws.expenses.map(function (e) {
          return "<tr><td><strong>" + esc(e.id) + "</strong></td><td>" + esc(e.date) + "</td><td>" + esc(e.category) + "</td><td>" + esc(e.note) + "</td><td><strong>" + m(e.amount) + "</strong></td></tr>";
        }).join("") +
        "</tbody></table></div>"
      );
    }

    function renderCustomers() {
      var list = state.customerFilter === "Due"
        ? ws.customers.filter(function (c) { return c.due > 0; })
        : ws.customers;

      return (
        '<div class="dash-header">' +
        '  <div><h3>Customer Management</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">All Customers · Add Customer · Customer Details · Customer Due List · Payment History</p></div>' +
        '  <div class="filter-pills" style="margin:0;">' +
        '    <button type="button" class="filter-pill' + (state.customerFilter === "All" ? " active" : "") + '" data-cust-filter="All">All Customers</button>' +
        '    <button type="button" class="filter-pill' + (state.customerFilter === "Due" ? " active" : "") + '" data-cust-filter="Due">Due List Only</button>' +
        "  </div>" +
        "</div>" +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Customer</th><th>Phone</th><th>Total Purchases</th><th>Remaining Due</th></tr></thead><tbody>' +
        list.map(function (c) {
          return "<tr><td><strong>" + esc(c.name) + "</strong></td><td>" + esc(c.phone) + "</td><td>" + m(c.totalBought) + '</td><td style="font-weight:700; color:' + (c.due > 0 ? "var(--rose)" : "var(--brand-dark)") + ';">' + m(c.due) + "</td></tr>";
        }).join("") +
        "</tbody></table></div>"
      );
    }

    function renderProducts() {
      return (
        '<div class="dash-header">' +
        '  <div><h3>Product & Service Management</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">All Products · Add Product · Categories · Purchase Price · Selling Price · Stock Quantity</p></div>' +
        "</div>" +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Name</th><th>Category</th><th>Purchase Price</th><th>Selling Price</th><th>Stock Qty</th></tr></thead><tbody>' +
        ws.products.map(function (p) {
          return "<tr><td><strong>" + esc(p.name) + "</strong></td><td>" + esc(p.category) + "</td><td>" + m(p.buy) + "</td><td><strong>" + m(p.sell) + "</strong></td><td>" + (p.stock === null ? "Service (N/A)" : p.stock + " pcs") + "</td></tr>";
        }).join("") +
        "</tbody></table></div>"
      );
    }

    function renderPayments() {
      return (
        '<div class="dash-header">' +
        '  <div><h3>Payment Management</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">All Payments · Receive Payment · Payment Methods · Outstanding Payments</p></div>' +
        "</div>" +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Receipt #</th><th>Date</th><th>Invoice</th><th>Customer</th><th>Method</th><th>Amount</th></tr></thead><tbody>' +
        ws.payments.map(function (pm) {
          return "<tr><td><strong>" + esc(pm.id) + "</strong></td><td>" + esc(pm.date) + "</td><td>" + esc(pm.invoice) + "</td><td>" + esc(pm.customer) + "</td><td>" + esc(pm.method) + "</td><td><strong>" + m(pm.amount) + "</strong></td></tr>";
        }).join("") +
        "</tbody></table></div>"
      );
    }

    function renderReports() {
      var t = totals();
      return (
        '<div class="dash-header"><div><h3>Reports & Profit Summary</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">Sales Reports · Expense Reports · Profit Summary · Customer Due Reports · Monthly Reports</p></div></div>' +
        '<div class="grid grid-2">' +
        '  <div class="card"><h4>Monthly Profit Summary</h4><p style="margin:8px 0 14px;">Automatic calculation from recorded sales minus expenses.</p>' +
        '    <div style="display:grid; gap:8px; font-size:0.93rem;">' +
        '      <div style="display:flex; justify-content:space-between;"><span>Gross Sales</span><strong>' + m(t.totalSales) + "</strong></div>" +
        '      <div style="display:flex; justify-content:space-between;"><span>Operating Expenses</span><strong>- ' + m(t.totalExpenses) + "</strong></div>" +
        '      <div style="display:flex; justify-content:space-between; padding-top:8px; border-top:1px solid var(--border); color:var(--brand-dark);"><strong>Net Profit</strong><strong>' + m(t.netProfit) + "</strong></div>" +
        "    </div>" +
        "  </div>" +
        '  <div class="card"><h4>Receivables & Cash Health</h4><p style="margin:8px 0 14px;">Customer balances pending collection across invoices.</p>' +
        '    <div style="display:grid; gap:8px; font-size:0.93rem;">' +
        '      <div style="display:flex; justify-content:space-between;"><span>Total Customer Dues</span><strong style="color:var(--rose);">' + m(t.totalDue) + "</strong></div>" +
        '      <div style="display:flex; justify-content:space-between;"><span>Active Customers</span><strong>' + ws.customers.length + "</strong></div>" +
        '      <div style="display:flex; justify-content:space-between;"><span>Tracked Products/Services</span><strong>' + ws.products.length + "</strong></div>" +
        "    </div>" +
        "  </div>" +
        "</div>"
      );
    }

    function renderSettings() {
      return (
        '<div class="dash-header"><div><h3>Business Settings</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">Business Profile · Invoice Customization · Logo & Branding · Currency & Preferences · User Management</p></div></div>' +
        '<div class="card">' +
        '  <div class="form-row">' +
        '    <div class="form-group"><label class="form-label">Business Name</label><input class="form-control" value="' + esc(ws.businessName) + '" readonly /></div>' +
        '    <div class="form-group"><label class="form-label">Invoice Prefix & Currency</label><input class="form-control" value="' + esc(ws.prefix) + " (" + esc(ws.currency) + ')" readonly /></div>' +
        "  </div>" +
        '  <p style="font-size:0.9rem;">Demo preview settings reflect what you configure during our 5-step registration flow.</p>' +
        "</div>"
      );
    }

    function renderSubscription() {
      return (
        '<div class="dash-header"><div><h3>Subscription</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">Current Plan · Upgrade Plan · Payment History</p></div></div>' +
        '<div class="card">' +
        '  <span class="badge badge-paid" style="margin-bottom:10px;">Active Plan: Business (Trial)</span>' +
        '  <h4>৳690 / month (bKash / Nagad / Card)</h4>' +
        '  <p style="margin:8px 0 16px;">Includes unlimited invoices, customer due tracking, custom invoice branding, and monthly profit reports.</p>' +
        '  <a class="btn btn-primary btn-sm" href="' + window.HD.linkTo("/pricing") + '">Compare & Upgrade Plans</a>' +
        "</div>"
      );
    }

    function renderAccount() {
      return (
        '<div class="dash-header"><div><h3>Account Settings</h3><p style="font-size:0.86rem; color:var(--ink-subtle);">Profile · Password & Security · Notifications · Logout</p></div></div>' +
        '<div class="card">' +
        '  <p style="margin-bottom:14px;">Manage your owner login, password security, overdue invoice notifications, or sign out safely.</p>' +
        '  <a class="btn btn-secondary btn-sm" href="' + window.HD.linkTo("/login") + '">Switch Account / Logout</a>' +
        "</div>"
      );
    }

    function renderBody() {
      switch (state.activeTab) {
        case "sales": return renderSales();
        case "invoices": return renderInvoices();
        case "expenses": return renderExpenses();
        case "customers": return renderCustomers();
        case "products": return renderProducts();
        case "payments": return renderPayments();
        case "reports": return renderReports();
        case "business-settings": return renderSettings();
        case "subscription": return renderSubscription();
        case "account": return renderAccount();
        default: return renderOverview();
      }
    }

    function render() {
      var sidebarHtml = MODULES.map(function (mod) {
        var cls = mod.id === state.activeTab ? "dash-nav-btn active" : "dash-nav-btn";
        return '<button type="button" class="' + cls + '" data-tab="' + mod.id + '">' + mod.label + "</button>";
      }).join("");

      root.innerHTML =
        '<div class="dash-shell">' +
        '  <aside class="dash-sidebar">' +
        '    <div class="dash-brand"><span>' + esc(ws.businessName) + '</span><span class="brand-badge">LIVE</span></div>' +
        sidebarHtml +
        "  </aside>" +
        '  <div class="dash-main">' + renderBody() + "</div>" +
        "</div>";

      bindEvents();
    }

    function bindEvents() {
      root.querySelectorAll("[data-tab]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.activeTab = btn.getAttribute("data-tab");
          state.showQuickForm = false;
          render();
        });
      });

      root.querySelectorAll("[data-goto]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.activeTab = btn.getAttribute("data-goto");
          state.showQuickForm = true;
          render();
        });
      });

      var toggleForm = document.getElementById("toggle-quick-form");
      if (toggleForm) {
        toggleForm.addEventListener("click", function () {
          state.showQuickForm = !state.showQuickForm;
          render();
        });
      }

      root.querySelectorAll("[data-inv-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.invoiceFilter = btn.getAttribute("data-inv-filter");
          render();
        });
      });

      root.querySelectorAll("[data-cust-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.customerFilter = btn.getAttribute("data-cust-filter");
          render();
        });
      });

      var saleForm = document.getElementById("quick-sale-form");
      if (saleForm) {
        saleForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var cust = document.getElementById("qs-cust").value.trim();
          var item = document.getElementById("qs-item").value.trim();
          var total = parseInt(document.getElementById("qs-total").value, 10);
          if (!cust || !item || isNaN(total)) return;
          ws.sales.unshift({
            id: "SL-" + (205 + ws.sales.length),
            date: "2026-12-10",
            customer: cust,
            item: item,
            total: total,
            status: "Completed"
          });
          state.showQuickForm = false;
          window.HD.showToast("New sale added to demo workspace");
          render();
        });
      }

      var invForm = document.getElementById("quick-inv-form");
      if (invForm) {
        invForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var cust = document.getElementById("qi-cust").value.trim();
          var total = parseInt(document.getElementById("qi-total").value, 10);
          var status = document.getElementById("qi-status").value;
          if (!cust || isNaN(total)) return;
          var paid = status === "Paid" ? total : status === "Partially Paid" ? Math.round(total / 2) : 0;
          ws.invoices.unshift({
            id: ws.prefix + (1043 + ws.invoices.length),
            customer: cust,
            date: "2026-12-10",
            total: total,
            paid: paid,
            status: status
          });
          state.showQuickForm = false;
          window.HD.showToast("Invoice created");
          render();
        });
      }

      var expForm = document.getElementById("quick-exp-form");
      if (expForm) {
        expForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var cat = document.getElementById("qe-cat").value;
          var amt = parseInt(document.getElementById("qe-amt").value, 10);
          var note = document.getElementById("qe-note").value.trim();
          if (isNaN(amt) || !note) return;
          ws.expenses.unshift({
            id: "EX-" + (89 + ws.expenses.length),
            date: "2026-12-10",
            category: cat,
            note: note,
            amount: amt
          });
          state.showQuickForm = false;
          window.HD.showToast("Expense recorded");
          render();
        });
      }
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", initDashboard);
})();
