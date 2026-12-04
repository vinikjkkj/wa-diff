__d(
  "WAWebHandleHatchApproval",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebHatchApprovalManager",
    "WAWebHatchBookingCheckoutDecoderLoader",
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
      v = 5e3,
      S = new Set(["deny", "deny_always"]),
      R = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebHatchFlightCheckoutDecoder")
          .__setRef("WAWebHandleHatchApproval")
          .load();
      }, "HatchFlightCheckoutDecoder"),
      L = new Map(),
      E = new Map(),
      k = new Map();
    function I(e, t) {
      var n,
        a,
        i = e.approvalId;
      F(e);
      var l = (n = e.record) == null ? void 0 : n.cardPayload;
      if (l != null) {
        T(e, D(e, l), function (e) {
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
        (L.delete(i), O(e));
        return;
      }
      if (!t()) {
        (L.delete(i), O(A(e)));
        return;
      }
      T(
        e,
        P(e).catch(function (t) {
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
            x(e)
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
    function T(e, t, n) {
      var o = e.approvalId;
      L.set(o, e);
      var a = r("WAWebHatchApprovalManager").isDeciding(o);
      (r("WAWebHatchApprovalManager").holdForRefresh(o),
        t
          .then(function (t) {
            L.get(o) === e &&
              (L.delete(o),
              !(a && r("WAWebHatchApprovalManager").isDecisionTaken(o)) &&
                O(t));
          })
          .catch(n));
    }
    async function D(t, n) {
      var a = t.record;
      if (a == null) return t;
      var i = await w(t.approvalId, n.card),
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
            : babelHelpers.extends({}, u, {
                decisionOptions: u.decisionOptions.filter(function (e) {
                  return S.has(e.kind);
                }),
              }),
      });
    }
    function x(e) {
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
    function $(e) {
      (L.delete(e.approvalId),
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
    async function P(e) {
      var t = await N(e.approvalId),
        n = e.record,
        r = n == null ? void 0 : n.shopifyCheckout;
      return n == null || r == null
        ? e
        : t == null
          ? x(e)
          : babelHelpers.extends({}, e, {
              record: babelHelpers.extends({}, n, {
                shopifyCheckout: t.decodeHatchBookingCheckout(r),
              }),
            });
    }
    function N(e) {
      var t = E.get(e);
      if (t != null) return t;
      var n = o("WAPromiseTimeout")
        .promiseTimeout(
          o(
            "WAWebHatchBookingCheckoutDecoderLoader",
          ).loadHatchBookingCheckoutDecoder(),
          v,
          "hatch booking decoder deadline",
        )
        .then(
          function (t) {
            return (E.delete(e), t);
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
              E.get(e) === n && E.delete(e);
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
      return (E.set(e, n), n);
    }
    function M(e) {
      return e === "flight"
        ? R().then(function (e) {
            return function (t) {
              var n = e.decodeHatchFlightCheckout(t);
              return n != null ? { flightCheckout: n } : null;
            };
          })
        : (function () {
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })();
    }
    function w(e, t) {
      var n = k.get(e);
      if (n != null) return n;
      var a = o("WAPromiseTimeout")
        .promiseTimeout(M(t), v, "hatch card decoder deadline")
        .then(
          function (t) {
            return (k.delete(e), t);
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
              k.get(e) === a && k.delete(e);
            };
            return (r("promiseDone")(M(t), i, i), null);
          },
        );
      return (k.set(e, a), a);
    }
    function A(e) {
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
    function F(e) {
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
          threadId: n.threadId,
        });
    }
    function O(e) {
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
    ((l.handleHatchApprovalRecord = I),
      (l.handleRemovedHatchApprovalRecord = $));
  },
  98,
);
