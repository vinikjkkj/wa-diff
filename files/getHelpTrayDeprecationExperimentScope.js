__d(
  "getHelpTrayDeprecationExperimentScope",
  ["ALToolTab", "MAIBASurfacesUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
      "MBS Billing Accounts",
      "MBS Billing Credit Lines",
      "MBS Billing",
      "MBS Billing Invoices",
      "MBS Billing Legal Entities",
      "MBS Billing Payment Activity",
      "MBS Billing Payment Methods",
      "MBS Billing Payment Settings",
      "MBS Billing Prepaid Funds",
    ]);
    function s(t) {
      if (t === "Billing & Payments") {
        var n = o("ALToolTab").getCurrentToolTab().tab;
        if (n != null && e.has(n)) return "MBS";
      }
      return t != null && o("MAIBASurfacesUtils").ADS_MANAGER_SURFACES.has(t)
        ? "AMD"
        : t === "MBS"
          ? "MBS"
          : t === "Business Support"
            ? "BSH"
            : null;
    }
    l.default = s;
  },
  98,
);
