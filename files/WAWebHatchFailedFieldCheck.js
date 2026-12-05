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
      d = ["purchasePreapproval"],
      m = new Set(["deny", "deny_always"]),
      p = null,
      _ = !1,
      f = !1,
      g = !1,
      h = !1,
      y = !1,
      C = [];
    function b() {
      var e = r("WAWebHatchApprovalManager").getPendingApprovals(),
        t = e.some(I) && T(),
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
          }) && !o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled(),
        l =
          e.some(k) &&
          !o(
            "WAWebHatchFrontendGating",
          ).isHatchPurchasePreapprovalCardEnabled();
      return (
        (e !== p || t !== _ || n !== f || a !== g || i !== h || l !== y) &&
          ((p = e), (_ = t), (f = n), (g = a), (h = i), (y = l), (C = v(e))),
        C
      );
    }
    function v(t) {
      var n = t.some(function (e) {
          return e.flightCheckout != null;
        })
          ? t.map(S)
          : t,
        r = n.some(function (e) {
          return e.deliveryCheckout != null;
        })
          ? n.map(R)
          : n,
        a = r.some(function (e) {
          return e.connectorOrder != null;
        })
          ? r.map(L)
          : r;
      return !a.some(I) && !a.some(k)
        ? a
        : a.flatMap(function (t) {
            var n, r;
            if (
              k(t) &&
              !o(
                "WAWebHatchFrontendGating",
              ).isHatchPurchasePreapprovalCardEnabled()
            )
              return E(t);
            if (!I(t) || !T()) return [t];
            var a = t.decisionOptions.filter(function (e) {
              return m.has(e.kind);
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
          });
    }
    function S(e) {
      if (e.flightCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchFlightCardEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.flightCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return m.has(e.kind);
        }),
      });
    }
    function R(e) {
      if (e.deliveryCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.deliveryCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, u);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return m.has(e.kind);
        }),
      });
    }
    function L(e) {
      if (e.connectorOrder == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.connectorOrder,
        n = babelHelpers.objectWithoutPropertiesLoose(e, c);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return m.has(e.kind);
        }),
      });
    }
    function E(e) {
      var t = e.decisionOptions.filter(function (e) {
        return e.kind === "deny";
      });
      if (t.length === 0) return [];
      var n = e.purchasePreapproval,
        r = babelHelpers.objectWithoutPropertiesLoose(e, d);
      return [babelHelpers.extends({}, r, { decisionOptions: t })];
    }
    function k(e) {
      return e.purchasePreapproval != null;
    }
    function I(e) {
      var t = e.shopifyCheckout;
      return (
        (t == null ? void 0 : t.hasUnknownBookingCardKeys) === !0 ||
        (t == null ? void 0 : t.bookingNotDecoded) === !0
      );
    }
    function T() {
      return (
        o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled() &&
        o("WAWebHatchFrontendGating").isHatchCardFieldCheckEnabled()
      );
    }
    ((l.getHatchApprovalsAsShown = b), (l.hatchApprovalsAsShown = v));
  },
  98,
);
