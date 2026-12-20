__d(
  "BillingPreauthNoRestrictionState",
  ["fbt", "BillingWizardStatusState"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function (e) {
      function t() {
        for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
          r[o] = arguments[o];
        return (
          (t = e.call.apply(e, [this].concat(r)) || this),
          (t.name = "preauth_no_restriction_status_state_display"),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.generateStatus = function (t, n) {
          return {
            body: s._(/*BTDS*/ ""),
            headline: s._(/*BTDS*/ ""),
            title: s._(/*BTDS*/ ""),
            type: "SUCCESS",
          };
        }),
        t
      );
    })(o("BillingWizardStatusState").StatusState);
    l.default = e;
  },
  226,
);
