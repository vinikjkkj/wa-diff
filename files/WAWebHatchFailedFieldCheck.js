__d(
  "WAWebHatchFailedFieldCheck",
  [
    "WAWebHatchApprovalManager",
    "WAWebHatchDenyOnlyKeys",
    "WAWebHatchFrontendGating",
    "WAWebHatchJsonReaders",
    "WAWebHatchTypedReservationDrawing",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["credentialSelection", "shopifyCheckout"],
      s = [
        "browserCheckout",
        "browserTaskConfirmation",
        "cardPayload",
        "connectorOrder",
        "deliveryCheckout",
        "flightCheckout",
        "footer",
        "purchasePreapproval",
        "reservationCheckout",
        "shopifyCheckout",
      ],
      u = ["credentialSelection"],
      c = ["flightCheckout"],
      d = ["deliveryCheckout"],
      m = ["connectorOrder"],
      p = ["reservationCheckout", "shopifyCheckout"],
      _ = ["credentialSelection", "shopifyCheckout"],
      f = ["purchasePreapproval"],
      g = new Set(["deny", "deny_always"]),
      h = new Set(["expedia", "opentable"]),
      y = null,
      C = !1,
      b = !1,
      v = !1,
      S = !1,
      R = !1,
      L = !1,
      E = !1,
      k = "",
      I = [];
    function T() {
      var e = r("WAWebHatchApprovalManager").getPendingApprovals(),
        t = e.some(X) && Y(),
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
          e.some(Q) &&
          !o(
            "WAWebHatchFrontendGating",
          ).isHatchPurchasePreapprovalCardEnabled(),
        s =
          e.some(function (e) {
            return e.reservationCheckout != null;
          }) && !o("WAWebHatchFrontendGating").isHatchReservationCardEnabled(),
        u =
          e.some(H) &&
          !o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled(),
        c = o("WAWebHatchDenyOnlyKeys").readHatchDenyOnlyKeys().raw;
      return (
        (e !== y ||
          t !== C ||
          n !== b ||
          a !== v ||
          i !== S ||
          l !== R ||
          s !== L ||
          u !== E ||
          c !== k) &&
          ((y = e),
          (C = t),
          (b = n),
          (v = a),
          (S = i),
          (R = l),
          (L = s),
          (E = u),
          (k = c),
          (I = D(e))),
        I
      );
    }
    function D(e) {
      var t = M(e),
        n = x($(t), t);
      return n.some(P) ? n.map(N) : n;
    }
    function x(e, t) {
      var n = new Set(
        t
          .filter(function (e) {
            return e.denyOnlyReason === "forced_by_abprop";
          })
          .map(function (e) {
            return e.approvalId;
          }),
      );
      return n.size === 0
        ? e
        : e.map(function (e) {
            return n.has(e.approvalId)
              ? babelHelpers.extends({}, e, {
                  denyOnlyReason: "forced_by_abprop",
                })
              : e;
          });
    }
    function $(t) {
      var n = t.some(function (e) {
          return e.flightCheckout != null;
        })
          ? t.map(w)
          : t,
        r = n.some(function (e) {
          return e.deliveryCheckout != null;
        })
          ? n.map(A)
          : n,
        a = r.some(function (e) {
          return e.connectorOrder != null;
        })
          ? r.flatMap(F)
          : r,
        i = a.some(function (e) {
          return e.reservationCheckout != null;
        })
          ? a.flatMap(q)
          : a,
        l = i.some(G) ? i.flatMap(U) : i;
      return !l.some(X) && !l.some(Q)
        ? l
        : l.flatMap(function (t) {
            var n, r;
            if (
              Q(t) &&
              !o(
                "WAWebHatchFrontendGating",
              ).isHatchPurchasePreapprovalCardEnabled()
            )
              return K(t);
            if (!X(t) || !Y()) return [t];
            var a = j(t, "variant_unknown");
            if (a.decisionOptions.length === 0) return [];
            var i = t.credentialSelection,
              l = t.shopifyCheckout,
              s = babelHelpers.objectWithoutPropertiesLoose(t, e);
            return [
              babelHelpers.extends({}, s, a, {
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
    function P(e) {
      return e.denyOnlyReason != null || e.failedFieldCheck === !0;
    }
    function N(e) {
      if (!P(e)) return e;
      var t = e.browserCheckout,
        n = e.browserTaskConfirmation,
        r = e.cardPayload,
        o = e.connectorOrder,
        a = e.deliveryCheckout,
        i = e.flightCheckout,
        l = e.footer,
        u = e.purchasePreapproval,
        c = e.reservationCheckout,
        d = e.shopifyCheckout,
        m = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return babelHelpers.extends({}, m, {
        permissionCaption: "",
        requestPreviewText: null,
      });
    }
    function M(e) {
      var t = o("WAWebHatchDenyOnlyKeys").readHatchDenyOnlyKeys();
      return t.isAllOff || t.keys.size === 0
        ? e
        : e.flatMap(function (e) {
            var n = o("WAWebHatchDenyOnlyKeys").matchHatchDenyOnlyKey(e, t);
            if (n == null) return [e];
            var r = e.decisionOptions.filter(function (e) {
                return g.has(e.kind);
              }),
              a = e.credentialSelection,
              i = babelHelpers.objectWithoutPropertiesLoose(e, u);
            return r.length === 0
              ? []
              : [
                  babelHelpers.extends({}, i, {
                    decisionOptions: r,
                    denyOnlyKey: n.split(":")[0],
                    denyOnlyReason: "forced_by_abprop",
                    isExclusive: !0,
                  }),
                ];
          });
    }
    function w(e) {
      if (e.flightCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchFlightCardEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.flightCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, c);
      return babelHelpers.extends({}, n, j(e, "gate_off"));
    }
    function A(e) {
      if (e.deliveryCheckout == null) return e;
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.isExclusive
          ? e
          : babelHelpers.extends({}, e, { isExclusive: !0 });
      var t = e.deliveryCheckout,
        n = babelHelpers.objectWithoutPropertiesLoose(e, d);
      return babelHelpers.extends({}, n, j(e, "gate_off"));
    }
    function F(e) {
      var t = e.connectorOrder;
      if (t == null) return [e];
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled() && O(t))
        return [
          e.isExclusive ? e : babelHelpers.extends({}, e, { isExclusive: !0 }),
        ];
      var n = e.decisionOptions.filter(function (e) {
        return g.has(e.kind);
      });
      if (n.length === 0) return [];
      if (o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return [
          babelHelpers.extends({}, e, { decisionOptions: n, isExclusive: !0 }),
        ];
      var r = e.connectorOrder,
        a = babelHelpers.objectWithoutPropertiesLoose(e, m);
      return [babelHelpers.extends({}, a, j(e, "gate_off"))];
    }
    function O(e) {
      var t,
        n,
        r = e.cardLast4 != null || e.paymentLabel != null,
        o =
          ((t = (n = e.consent) == null ? void 0 : n.length) != null ? t : 0) >
            0 || Object.keys(e.legalUrls).length > 0;
      return (
        r &&
        o &&
        e.fulfillments.every(function (t) {
          return W(e, t);
        })
      );
    }
    var B = 3;
    function W(e, t) {
      if (e.version !== B && t.method !== "pickup") return !0;
      var n = t.arrivals.length > 0 || t.window != null;
      return t.address != null && n;
    }
    function q(e) {
      if (e.reservationCheckout == null) return [e];
      if (
        o("WAWebHatchTypedReservationDrawing").canDrawHatchTypedReservation(e)
      )
        return [
          e.isExclusive ? e : babelHelpers.extends({}, e, { isExclusive: !0 }),
        ];
      var t = e.decisionOptions.filter(function (e) {
        return g.has(e.kind);
      });
      if (t.length === 0) return [];
      var n = e.reservationCheckout,
        r = e.shopifyCheckout,
        a = babelHelpers.objectWithoutPropertiesLoose(e, p);
      return [
        babelHelpers.extends(
          {},
          a,
          j(
            e,
            o("WAWebHatchFrontendGating").isHatchReservationCardEnabled()
              ? "missing_facts"
              : "gate_off",
          ),
        ),
      ];
    }
    function U(e) {
      var t = G(e) ? V(e) : null;
      if (t == null) return [e];
      var n = e.decisionOptions.filter(function (e) {
        return g.has(e.kind);
      });
      if (n.length === 0) return [];
      var r = e.credentialSelection,
        o = e.shopifyCheckout,
        a = babelHelpers.objectWithoutPropertiesLoose(e, _);
      return [
        babelHelpers.extends({}, a, {
          decisionOptions: n,
          isExclusive: !0,
          denyOnlyReason: t,
        }),
      ];
    }
    function V(e) {
      var t = e.shopifyCheckout;
      return (t == null ? void 0 : t.booking) == null &&
        (t == null ? void 0 : t.bookingNotDecoded) !== !0
        ? "variant_unknown"
        : o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled()
          ? null
          : "gate_off";
    }
    function H(e) {
      var t = e.shopifyCheckout;
      return (
        t != null &&
        e.reservationCheckout == null &&
        (t.booking != null || t.bookingNotDecoded === !0)
      );
    }
    function G(e) {
      var t = e.shopifyCheckout;
      return (
        t != null &&
        e.reservationCheckout == null &&
        (t.booking != null || t.bookingNotDecoded === !0 || z(e))
      );
    }
    function z(e) {
      var t;
      return h.has(
        ((t = e.checkoutProvider) != null ? t : "").trim().toLowerCase(),
      );
    }
    function j(e, t) {
      var n,
        r = e.decisionOptions.filter(function (e) {
          return g.has(e.kind);
        });
      return r.length < e.decisionOptions.length
        ? {
            decisionOptions: r,
            denyOnlyReason: (n = e.denyOnlyReason) != null ? n : t,
          }
        : { decisionOptions: r };
    }
    function K(e) {
      var t,
        n = e.decisionOptions.filter(function (e) {
          return e.kind === "deny";
        });
      if (n.length === 0) return [];
      var r = e.purchasePreapproval,
        o = babelHelpers.objectWithoutPropertiesLoose(e, f),
        a = (t = e.denyOnlyReason) != null ? t : "gate_off";
      return [
        n.length < e.decisionOptions.length
          ? babelHelpers.extends({}, o, {
              decisionOptions: n,
              denyOnlyReason: a,
            })
          : babelHelpers.extends({}, o, { decisionOptions: n }),
      ];
    }
    function Q(e) {
      return e.purchasePreapproval != null;
    }
    function X(e) {
      var t = e.shopifyCheckout;
      return (
        (t == null ? void 0 : t.hasUnknownBookingCardKeys) === !0 ||
        (t == null ? void 0 : t.bookingNotDecoded) === !0
      );
    }
    function Y() {
      return (
        o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled() &&
        (!o("WAWebHatchDenyOnlyKeys").readHatchDenyOnlyKeys().isAllOff ||
          o("WAWebHatchFrontendGating").isHatchCardFieldCheckEnabled())
      );
    }
    ((l.getHatchApprovalsAsShown = T), (l.hatchApprovalsAsShown = D));
  },
  98,
);
