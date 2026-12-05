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
      u = ["deliveryCheckout"],
      c = ["connectorOrder"],
      d = new Set(["deny", "deny_always"]),
      m = null,
      p = !1,
      _ = !1,
      f = !1,
      g = !1,
      h = [];
    function y() {
      var e = r("WAWebHatchApprovalManager").getPendingApprovals(),
        t = e.some(R) && L(),
        n =
          e.some(function (e) {
            return e.flightCheckout != null;
          }) && !o("WAWebHatchFrontendGating").isHatchFlightCardEnabled(),
        a =
          e.some(function (e) {
            return e.deliveryCheckout != null;
          }) && !o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled(),
        i =
          e.some(function (e) {
            return e.connectorOrder != null;
          }) && !o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled();
      return (
        (e !== m || t !== p || n !== _ || a !== f || i !== g) &&
          ((m = e), (p = t), (_ = n), (f = a), (g = i), (h = C(e))),
        h
      );
    }
    function C(t) {
      var n = t.some(function (e) {
          return e.flightCheckout != null;
        })
          ? t.map(b)
          : t,
        r = n.some(function (e) {
          return e.deliveryCheckout != null;
        })
          ? n.map(v)
          : n,
        a = r.some(function (e) {
          return e.connectorOrder != null;
        })
          ? r.map(S)
          : r;
      return a.some(R)
        ? a.flatMap(function (t) {
            var n, r;
            if (!R(t) || !L()) return [t];
            var a = t.decisionOptions.filter(function (e) {
              return d.has(e.kind);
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
        : a;
    }
    function b(e) {
      if (e.flightCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchFlightCardEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.flightCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return d.has(e.kind);
        }),
      });
    }
    function v(e) {
      if (e.deliveryCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.deliveryCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, u);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return d.has(e.kind);
        }),
      });
    }
    function S(e) {
      if (e.connectorOrder == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.connectorOrder,
        n = babelHelpers.objectWithoutPropertiesLoose(e, c);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return d.has(e.kind);
        }),
      });
    }
    function R(e) {
      var t = e.shopifyCheckout;
      return (
        (t == null ? void 0 : t.hasUnknownBookingCardKeys) === !0 ||
        (t == null ? void 0 : t.bookingNotDecoded) === !0
      );
    }
    function L() {
      return (
        o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled() &&
        o("WAWebHatchFrontendGating").isHatchCardFieldCheckEnabled()
      );
    }
    ((l.getHatchApprovalsAsShown = y), (l.hatchApprovalsAsShown = C));
  },
  98,
);
