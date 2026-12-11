__d(
  "WAWebHandleHatchApproval",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebHatchApprovalManager",
    "WAWebHatchBookingCheckoutDecoderLoader",
    "WAWebHatchJsonReaders",
    "WAWebHatchShoppingAttribution",
    "WAWebLazyLoadedRetriable",
    "getErrorSafe",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["cardPayload"],
      s = ["bookingPayload"],
      u = ["bookingPayload"],
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S = 5e3,
      R = new Set(["deny", "deny_always"]),
      L = (v = r("WAWebLazyLoadedRetriable"))(function () {
        return r("JSResourceForInteraction")(
          "WAWebHatchDeliveryCheckoutDecoder",
        )
          .__setRef("WAWebHandleHatchApproval")
          .load();
      }, "HatchDeliveryCheckoutDecoder"),
      E = v(function () {
        return r("JSResourceForInteraction")("WAWebHatchConnectorOrderDecoder")
          .__setRef("WAWebHandleHatchApproval")
          .load();
      }, "HatchConnectorOrderDecoder"),
      k = v(function () {
        return r("JSResourceForInteraction")(
          "WAWebHatchReservationCheckoutDecoder",
        )
          .__setRef("WAWebHandleHatchApproval")
          .load();
      }, "HatchReservationCheckoutDecoder"),
      I = v(function () {
        return r("JSResourceForInteraction")("WAWebHatchFlightCheckoutDecoder")
          .__setRef("WAWebHandleHatchApproval")
          .load();
      }, "HatchFlightCheckoutDecoder"),
      T = new Map(),
      D = new Map(),
      x = new Map();
    function $(e, t) {
      var n,
        a,
        i = e.approvalId;
      U(e);
      var l = (n = e.record) == null ? void 0 : n.cardPayload;
      if (l != null) {
        P(e, N(e, l), function (e) {
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: card record failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-approval-card-record-failed");
        });
        return;
      }
      if (
        ((a = e.record) == null || (a = a.shopifyCheckout) == null
          ? void 0
          : a.bookingPayload) == null
      ) {
        (T.delete(i), V(e));
        return;
      }
      if (!t()) {
        (T.delete(i), V(q(e)));
        return;
      }
      P(
        e,
        F(e).catch(function (t) {
          return (
            o("WALogger")
              .ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: booking record did not decode",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("hatch-approval-booking-record-not-decoded"),
            w(e)
          );
        }),
        function (e) {
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: booking record failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-approval-booking-record-failed");
        },
      );
    }
    function P(e, t, n) {
      var o = e.approvalId;
      T.set(o, e);
      var a = r("WAWebHatchApprovalManager").isDeciding(o);
      (r("WAWebHatchApprovalManager").holdForRefresh(o),
        t
          .then(function (t) {
            T.get(o) === e &&
              (T.delete(o),
              !(a && r("WAWebHatchApprovalManager").isDecisionTaken(o)) &&
                V(t));
          })
          .catch(n));
    }
    async function N(t, n) {
      var a = t.record;
      if (a == null) return t;
      var i = await W(t.approvalId, n.card),
        l = null;
      try {
        ((l = i == null ? void 0 : i(n.raw)),
          i != null &&
            l == null &&
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: card payload not read card=",
                    "",
                  ])),
                n.card,
              )
              .sendLogs("hatch-approval-card-payload-not-read", {
                sampling: 0,
                sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
                skipFBLoggerReporting: !0,
              }));
      } catch (e) {
        o("WALogger")
          .WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: card decoder threw card=",
                "",
              ])),
            n.card,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-approval-card-decoder-threw");
      }
      var s = a.cardPayload,
        u = babelHelpers.objectWithoutPropertiesLoose(a, e);
      return babelHelpers.extends({}, t, {
        record:
          l != null
            ? babelHelpers.extends({}, u, l)
            : babelHelpers.extends({}, u, M(u)),
      });
    }
    function M(e) {
      var t,
        n = e.decisionOptions.filter(function (e) {
          return R.has(e.kind);
        });
      return n.length < e.decisionOptions.length
        ? {
            decisionOptions: n,
            denyOnlyReason:
              (t = e.denyOnlyReason) != null ? t : "decode_failed",
          }
        : { decisionOptions: n };
    }
    function w(e) {
      var t = e.record,
        n = t == null ? void 0 : t.shopifyCheckout;
      if (t == null || n == null) return e;
      var r = n.bookingPayload,
        o = babelHelpers.objectWithoutPropertiesLoose(n, s);
      return babelHelpers.extends({}, e, {
        record: babelHelpers.extends({}, t, {
          shopifyCheckout: babelHelpers.extends({}, o, {
            hasUnknownBookingCardKeys: !0,
          }),
        }),
      });
    }
    function A(e) {
      (T.delete(e.approvalId),
        o("WALogger")
          .LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: record removed approvalId=",
                "",
              ])),
            e.approvalId,
          )
          .sendLogs("hatch-approval-record-removed"),
        r("WAWebHatchApprovalManager").settleApproval(e.approvalId));
    }
    async function F(e) {
      var t = await O(e.approvalId),
        n = e.record,
        r = n == null ? void 0 : n.shopifyCheckout;
      return n == null || r == null
        ? e
        : t == null
          ? w(e)
          : babelHelpers.extends({}, e, {
              record: babelHelpers.extends({}, n, {
                shopifyCheckout: t.decodeHatchBookingCheckout(r),
              }),
            });
    }
    function O(e) {
      var t = D.get(e);
      if (t != null) return t;
      var n = o("WAPromiseTimeout")
        .promiseTimeout(
          o(
            "WAWebHatchBookingCheckoutDecoderLoader",
          ).loadHatchBookingCheckoutDecoder(),
          S,
          "hatch booking decoder deadline",
        )
        .then(
          function (t) {
            return (D.delete(e), t);
          },
          function (t) {
            o("WALogger")
              .WARN(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: booking decoder did not load",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("hatch-approval-booking-decoder-not-loaded");
            var a = function () {
              D.get(e) === n && D.delete(e);
            };
            return (
              r("promiseDone")(
                o(
                  "WAWebHatchBookingCheckoutDecoderLoader",
                ).loadHatchBookingCheckoutDecoder(),
                a,
                a,
              ),
              null
            );
          },
        );
      return (D.set(e, n), n);
    }
    function B(e) {
      return e === "delivery"
        ? L().then(function (e) {
            return function (t) {
              var n = e.decodeHatchDeliveryCheckout(t);
              return n != null ? { deliveryCheckout: n } : null;
            };
          })
        : e === "flight"
          ? I().then(function (e) {
              return function (t) {
                var n = e.decodeHatchFlightCheckout(t);
                return n != null ? { flightCheckout: n } : null;
              };
            })
          : e === "order"
            ? E().then(function (e) {
                return function (t) {
                  var n = e.decodeHatchConnectorOrder(
                    o("WAWebHatchJsonReaders").readField(t, "payload"),
                    o("WAWebHatchJsonReaders").readField(t, "display"),
                  );
                  return n != null ? { connectorOrder: n } : null;
                };
              })
            : e === "reservation"
              ? k().then(function (e) {
                  return function (t) {
                    return e.decodeHatchReservationCard(
                      o("WAWebHatchJsonReaders").readField(t, "payload"),
                      o("WAWebHatchJsonReaders").readField(t, "display"),
                    );
                  };
                })
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function W(e, t) {
      var n = x.get(e);
      if (n != null) return n;
      var a = o("WAPromiseTimeout")
        .promiseTimeout(B(t), S, "hatch card decoder deadline")
        .then(
          function (t) {
            return (x.delete(e), t);
          },
          function (n) {
            o("WALogger")
              .WARN(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: card decoder did not load card=",
                    "",
                  ])),
                t,
              )
              .catching(r("getErrorSafe")(n))
              .sendLogs("hatch-approval-card-decoder-not-loaded");
            var i = function () {
              x.get(e) === a && x.delete(e);
            };
            return (r("promiseDone")(B(t), i, i), null);
          },
        );
      return (x.set(e, a), a);
    }
    function q(e) {
      var t = e.record,
        n = t == null ? void 0 : t.shopifyCheckout;
      if (t == null || n == null) return e;
      var r = n.bookingPayload,
        o = babelHelpers.objectWithoutPropertiesLoose(n, u);
      return babelHelpers.extends({}, e, {
        record: babelHelpers.extends({}, t, {
          shopifyCheckout: babelHelpers.extends({}, o, {
            bookingNotDecoded: !0,
          }),
        }),
      });
    }
    function U(e) {
      var t = e.approvalId,
        n = e.record,
        a = e.resolvedDecision;
      a == null &&
        n != null &&
        o("WAWebHatchShoppingAttribution").isShoppingCheckoutPayloadType(
          n.payloadType,
        ) &&
        !r("WAWebHatchApprovalManager").isSettled(t) &&
        o("WAWebHatchShoppingAttribution").bindShoppingCheckoutPresentation({
          approvalId: t,
          requestedAtMs: n.requestedAtMs,
          museConversationId: n.threadId,
        });
    }
    function V(e) {
      var t = e.approvalId,
        n = e.outcomeLabel,
        a = e.record,
        i = e.resolvedDecision;
      if (i != null) {
        (o("WALogger").LOG(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: received terminal record approvalId=",
              " decision=",
              "",
            ])),
          t,
          i,
        ),
          r("WAWebHatchApprovalManager").settleApproval(t, n));
        return;
      }
      if (a == null) {
        (o("WALogger").LOG(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: dropping undecidable pending request approvalId=",
              "",
            ])),
          t,
        ),
          r("WAWebHatchApprovalManager").resolveApproval(t));
        return;
      }
      (o("WALogger").LOG(
        b ||
          (b = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-approval: received pending request approvalId=",
            "",
          ])),
        t,
      ),
        r("WAWebHatchApprovalManager").upsertApproval(a));
    }
    ((l.handleHatchApprovalRecord = $),
      (l.handleRemovedHatchApprovalRecord = A));
  },
  98,
);
