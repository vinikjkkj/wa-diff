__d(
  "BillingPreauthPermissionGrantedState",
  ["fbt", "BillingWizardDecisionState", "Promise"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = (function (t) {
        function r() {
          for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.name = "preauth_permission_granted_state_decision"),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(r, t);
        var o = r.prototype;
        return (
          (o.onDecide = function (r) {
            return (e || (e = n("Promise"))).resolve({
              event: "onNext",
              newProps: babelHelpers.extends({}, r, {
                status: {
                  body: s._(/*BTDS*/ ""),
                  headline: s._(/*BTDS*/ ""),
                  type: "SUCCESS",
                },
              }),
            });
          }),
          r
        );
      })(o("BillingWizardDecisionState").DecisionState);
    l.default = u;
  },
  226,
);
