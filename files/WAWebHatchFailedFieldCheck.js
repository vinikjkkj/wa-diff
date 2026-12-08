__d(
  "WAWebHatchFailedFieldCheck",
  [
    "WAWebHatchApprovalManager",
    "WAWebHatchFrontendGating",
    "WAWebHatchJsonReaders",
    "WAWebHatchTypedReservationDrawing",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["credentialSelection", "shopifyCheckout"],
      s = ["flightCheckout"],
      u = ["deliveryCheckout"],
      c = ["connectorOrder"],
      d = ["reservationCheckout", "shopifyCheckout"],
      m = ["purchasePreapproval"],
      p = new Set(["deny", "deny_always"]),
      _ = null,
      f = !1,
      g = !1,
      h = !1,
      y = !1,
      C = !1,
      b = !1,
      v = [];
    function S() {
      var e = r("WAWebHatchApprovalManager").getPendingApprovals(),
        t = e.some(x) && $(),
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
          e.some(D) &&
          !o(
            "WAWebHatchFrontendGating",
          ).isHatchPurchasePreapprovalCardEnabled(),
        s =
          e.some(function (e) {
            return e.reservationCheckout != null;
          }) && !o("WAWebHatchFrontendGating").isHatchReservationCardEnabled();
      return (
        (e !== _ ||
          t !== f ||
          n !== g ||
          a !== h ||
          i !== y ||
          l !== C ||
          s !== b) &&
          ((_ = e),
          (f = t),
          (g = n),
          (h = a),
          (y = i),
          (C = l),
          (b = s),
          (v = R(e))),
        v
      );
    }
    function R(t) {
      var n = t.some(function (e) {
          return e.flightCheckout != null;
        })
          ? t.map(L)
          : t,
        r = n.some(function (e) {
          return e.deliveryCheckout != null;
        })
          ? n.map(E)
          : n,
        a = r.some(function (e) {
          return e.connectorOrder != null;
        })
          ? r.map(k)
          : r,
        i = a.some(function (e) {
          return e.reservationCheckout != null;
        })
          ? a.flatMap(I)
          : a;
      return !i.some(x) && !i.some(D)
        ? i
        : i.flatMap(function (t) {
            var n, r;
            if (
              D(t) &&
              !o(
                "WAWebHatchFrontendGating",
              ).isHatchPurchasePreapprovalCardEnabled()
            )
              return T(t);
            if (!x(t) || !$()) return [t];
            var a = t.decisionOptions.filter(function (e) {
              return p.has(e.kind);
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
    function L(e) {
      if (e.flightCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchFlightCardEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.flightCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return p.has(e.kind);
        }),
      });
    }
    function E(e) {
      if (e.deliveryCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.deliveryCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, u);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return p.has(e.kind);
        }),
      });
    }
    function k(e) {
      if (e.connectorOrder == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.connectorOrder,
        n = babelHelpers.objectWithoutPropertiesLoose(e, c);
      return babelHelpers.extends({}, n, {
        decisionOptions: e.decisionOptions.filter(function (e) {
          return p.has(e.kind);
        }),
      });
    }
    function I(e) {
      if (e.reservationCheckout == null) return [e];
      if (
        o("WAWebHatchTypedReservationDrawing").canDrawHatchTypedReservation(e)
      )
        return [
          e.isExclusive ? e : babelHelpers.extends({}, e, { isExclusive: !0 }),
        ];
      var t = e.decisionOptions.filter(function (e) {
        return p.has(e.kind);
      });
      if (t.length === 0) return [];
      var n = e.reservationCheckout,
        r = e.shopifyCheckout,
        a = babelHelpers.objectWithoutPropertiesLoose(e, d);
      return [babelHelpers.extends({}, a, { decisionOptions: t })];
    }
    function T(e) {
      var t = e.decisionOptions.filter(function (e) {
        return e.kind === "deny";
      });
      if (t.length === 0) return [];
      var n = e.purchasePreapproval,
        r = babelHelpers.objectWithoutPropertiesLoose(e, m);
      return [babelHelpers.extends({}, r, { decisionOptions: t })];
    }
    function D(e) {
      return e.purchasePreapproval != null;
    }
    function x(e) {
      var t = e.shopifyCheckout;
      return (
        (t == null ? void 0 : t.hasUnknownBookingCardKeys) === !0 ||
        (t == null ? void 0 : t.bookingNotDecoded) === !0
      );
    }
    function $() {
      return (
        o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled() &&
        o("WAWebHatchFrontendGating").isHatchCardFieldCheckEnabled()
      );
    }
    ((l.getHatchApprovalsAsShown = S), (l.hatchApprovalsAsShown = R));
  },
  98,
);
