__d(
  "WAWebBizBroadcastProCampaignIssuePayment",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set(["EDIT_PRIMARY_PM", "WABA_EDIT_PM"]);
    function l(e, t) {
      var n,
        r = t.paymentMethodAction,
        o = t.requiredAction,
        a = (r == null ? void 0 : r.label) != null ? r : null;
      return (n = [o, a].find(function (t) {
        return (
          (t == null ? void 0 : t.wizardName) != null &&
          s(e, String(t.wizardName))
        );
      })) != null
        ? n
        : null;
    }
    function s(t, n) {
      return t === "add" ? n.includes("ADD_PM") : e.has(n);
    }
    i.getMatchingPaymentWizardAction = l;
  },
  66,
);
