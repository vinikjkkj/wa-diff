__d(
  "WAWebHatchFailedFieldCheck",
  [
    "WAWebHatchApprovalManager",
    "WAWebHatchFrontendGating",
    "WAWebHatchJsonReaders",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["credentialSelection", "shopifyCheckout"],
      s = ["flightCheckout"],
      u = new Set(["deny", "deny_always"]),
      c = null,
      d = !1,
      m = !1,
      p = [];
    function _() {
      var e = r("WAWebHatchApprovalManager").getPendingApprovals(),
        t = e.some(h) && y(),
        n =
          e.some(function (e) {
            return e.flightCheckout != null;
          }) && !o("WAWebHatchFrontendGating").isHatchFlightCardEnabled();
      return (
        (e !== c || t !== d || n !== m) &&
          ((c = e), (d = t), (m = n), (p = f(e))),
        p
      );
    }
    function f(t) {
      var n = t.some(function (e) {
        return e.flightCheckout != null;
      })
        ? t.map(g)
        : t;
      return n.some(h)
        ? n.flatMap(function (t) {
            var n, r;
            if (!h(t) || !y()) return [t];
            var a = t.decisionOptions.filter(function (e) {
              return u.has(e.kind);
            });
            if (a.length === 0) return [];
            var i = t.credentialSelection,
              l = t.shopifyCheckout,
              s = babelHelpers.objectWithoutPropertiesLoose(t, e);
            return [
              babelHelpers.extends({}, s, {
                decisionOptions: a,
                failedFieldCheck: !0,
                permissionQuestion:
                  (n =
                    (r = o("WAWebHatchJsonReaders").trimToNull(t.cardTitle)) !=
                    null
                      ? r
                      : o("WAWebHatchJsonReaders").trimToNull(
                          t.summaryTitle,
                        )) != null
                    ? n
                    : t.permissionQuestion,
              }),
            ];
          })
        : n;
    }
    function g(e) {
      if (e.flightCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchFlightCardEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.flightCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return u.has(e.kind);
        }),
      });
    }
    function h(e) {
      var t = e.shopifyCheckout;
      return (
        (t == null ? void 0 : t.hasUnknownBookingCardKeys) === !0 ||
        (t == null ? void 0 : t.bookingNotDecoded) === !0
      );
    }
    function y() {
      return (
        o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled() &&
        o("WAWebHatchFrontendGating").isHatchCardFieldCheckEnabled()
      );
    }
    ((l.getHatchApprovalsAsShown = _), (l.hatchApprovalsAsShown = f));
  },
  98,
);
