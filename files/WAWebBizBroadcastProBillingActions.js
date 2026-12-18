__d(
  "WAWebBizBroadcastProBillingActions",
  ["CometRelay", "WAWebBizBroadcastProBillingActions_billingInfo.graphql"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBizBroadcastProBillingActions_billingInfo.graphql"));
    function u(e) {
      var t,
        n,
        r = o("CometRelay").readInlineData(s, e),
        a = r == null ? void 0 : r.payment_section_details,
        i = a == null ? void 0 : a.inline_action,
        l =
          (t = a == null ? void 0 : a.primary_action) != null
            ? t
            : (i == null ? void 0 : i.wizard_name) === "EDIT_PRIMARY_PM"
              ? i
              : null,
        u = r == null || (n = r.required_action) == null ? void 0 : n.action;
      return {
        paymentMethodAction: l == null ? null : c(l),
        requiredAction: u == null ? null : c(u),
      };
    }
    function c(e) {
      return {
        label: e.label,
        wizardName: e.wizard_name,
        wizardPropsJSON: e.wizard_props_json,
      };
    }
    l.readProBillingActions = u;
  },
  98,
);
