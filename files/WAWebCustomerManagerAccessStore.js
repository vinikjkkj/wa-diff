__d(
  "WAWebCustomerManagerAccessStore",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebAlarm",
    "WAWebCmd",
    "WAWebCustomerManagerAccessDeniedNotifier",
    "WAWebCustomerManagerAccessState",
    "WAWebCustomerManagerAccessStateQuery",
    "WAWebCustomerManagerSMBUserJourneyLogger",
    "WAWebCustomerManagerSavedBenefitGate",
    "WAWebCustomerManagerStartTrialMutation",
    "WAWebNetworkStatus",
    "WAWebSubscriptionsGatingUtils",
    "cr:18944",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = u.useEffect,
      d = u.useState,
      m = u.useSyncExternalStore,
      p = { state: "PAID_ACCESS", trialEndTime: null },
      _ = null,
      f = 0,
      g = 0,
      h = null,
      y = null,
      C = !1,
      b = 0,
      v = null,
      S = !1,
      R = new Set();
    function L() {
      if (
        !o(
          "WAWebSubscriptionsGatingUtils",
        ).customerManagerSubscriptionGatingEnabled()
      )
        return Promise.resolve(!0);
      if ((B(), h != null))
        return (
          y != null ||
            (y = h.then(function () {
              return ((y = null), L());
            })),
          y
        );
      if (!r("WAWebNetworkStatus").online) return (U(), Promise.resolve(!1));
      var t = g,
        n = o("WAWebCustomerManagerAccessStateQuery")
          .fetchCustomerManagerAccessState()
          .then(
            function (e) {
              return (g === t && V(e), !0);
            },
            function (n) {
              var a = r("getErrorSafe")(n);
              return (
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[CustomerManager] access state refresh failed",
                      ])),
                  )
                  .catching(a),
                o(
                  "WAWebCustomerManagerSMBUserJourneyLogger",
                ).CustomerManagerUserJourneyLogger.accessStateLoadFailed(
                  a.name,
                ),
                g === t && y == null && U(),
                !1
              );
            },
          )
          .finally(function () {
            h = null;
          });
      return ((h = n), n);
    }
    async function E() {
      var e =
        n("cr:18944") == null
          ? void 0
          : n("cr:18944").startCustomerManagerDebugTrial();
      if (e != null) return e;
      B();
      var t = b,
        r = await o(
          "WAWebCustomerManagerStartTrialMutation",
        ).startCustomerManagerTrialOnServer();
      return (b === t && V(r), r);
    }
    function k() {
      var e;
      return o(
        "WAWebSubscriptionsGatingUtils",
      ).customerManagerSubscriptionGatingEnabled()
        ? (e =
            n("cr:18944") == null
              ? void 0
              : n("cr:18944").getCustomerManagerDebugAccessState()) != null
          ? e
          : w()
            ? p
            : _
        : o("WAWebCustomerManagerAccessState").ACCESS_NOT_REQUIRED;
    }
    function I() {
      var e = m(z, k);
      return (
        c(function () {
          P();
        }, []),
        c(function () {
          return o(
            "WAWebCustomerManagerAccessDeniedNotifier",
          ).subscribeToCustomerManagerAccessDenied(function () {
            return P();
          });
        }, []),
        e
      );
    }
    function T() {
      return m(z, k);
    }
    function D() {
      return m(z, W);
    }
    function x() {
      return m(z, q);
    }
    function $(e) {
      var t = d(o("WATimeUtils").unixTime),
        n = t[0],
        a = t[1],
        i =
          (e == null ? void 0 : e.state) === "TRIAL_ACTIVE"
            ? e.trialEndTime
            : null;
      return (
        c(
          function () {
            if (i != null) {
              var e = o(
                "WAWebCustomerManagerAccessState",
              ).getNextTrialDayChangeTime(i, n);
              if (e != null) {
                var t = r("WAWebAlarm").setGlobalTimeout(function () {
                  var e = o("WATimeUtils").unixTime();
                  (a(e), e >= i && P());
                }, o("WATimeUtils").castUnixTimeToMillisTime(e));
                return function () {
                  return r("WAWebAlarm").clearTimeout(t);
                };
              }
            }
          },
          [i, n],
        ),
        n
      );
    }
    function P() {
      (!M() ||
        !o(
          "WAWebSubscriptionsGatingUtils",
        ).customerManagerSubscriptionGatingEnabled()) &&
        N();
    }
    function N() {
      L();
    }
    function M() {
      return (
        o(
          "WAWebCustomerManagerSavedBenefitGate",
        ).grantsCustomerManagerPaidAccess() &&
        !o(
          "WAWebCustomerManagerAccessDeniedNotifier",
        ).hasCustomerManagerAccessBeenDenied() &&
        (_ == null || _.state === "PAID_ACCESS")
      );
    }
    function w() {
      return M() && (R.size === 0 || v != null);
    }
    function A() {
      var e =
        o(
          "WAWebCustomerManagerSavedBenefitGate",
        ).isCustomerManagerSavedBenefitGatingOn() &&
        R.size > 0 &&
        !o(
          "WAWebCustomerManagerAccessDeniedNotifier",
        ).hasCustomerManagerAccessBeenDenied();
      e ? v == null && (F(), H()) : O();
    }
    function F() {
      (B(), (S = M()));
      var e = o(
          "WAWebCustomerManagerSavedBenefitGate",
        ).subscribeToCustomerManagerSavedBenefitInputs(function () {
          var e = S;
          ((S = M()), A(), H(), e && !S && N());
        }),
        t = o(
          "WAWebCustomerManagerAccessDeniedNotifier",
        ).subscribeToCustomerManagerAccessDenied(function () {
          (O(), H());
        });
      v = function () {
        (e(), t());
      };
    }
    function O() {
      var e = v;
      e != null && ((v = null), e());
    }
    function B() {
      C ||
        ((C = !0),
        o("WAWebCmd").Cmd.on("logout_from_bridge", function () {
          (b++,
            o(
              "WAWebCustomerManagerAccessDeniedNotifier",
            ).resetCustomerManagerAccessDenied(),
            A(),
            V(null));
        }));
    }
    function W() {
      return k() == null;
    }
    function q() {
      return f;
    }
    function U() {
      (f++, H());
    }
    function V(e) {
      (g++, (_ = e), v != null && (S = M()), H());
    }
    function H() {
      R.forEach(function (e) {
        return e();
      });
    }
    function G(e) {
      return z(e);
    }
    function z(e) {
      (R.add(e), A());
      var t =
        n("cr:18944") == null
          ? void 0
          : n("cr:18944").subscribeToCustomerManagerDebugAccess(e);
      return function () {
        (R.delete(e), A(), t == null || t());
      };
    }
    ((l.refreshCustomerManagerAccessState = L),
      (l.startCustomerManagerTrial = E),
      (l.getCustomerManagerAccessState = k),
      (l.useWAWebCustomerManagerAccessState = I),
      (l.useWAWebCustomerManagerAccessStateSnapshot = T),
      (l.useWAWebCustomerManagerIsAccessStatePending = D),
      (l.useWAWebCustomerManagerAccessLookupFailureCount = x),
      (l.useWAWebCustomerManagerTrialNow = $),
      (l.subscribeToCustomerManagerAccessState = G));
  },
  98,
);
