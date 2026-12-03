__d(
  "WAWebHandleHatchApproval",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebHatchApprovalManager",
    "WAWebHatchBookingCheckoutDecoderLoader",
    "getErrorSafe",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["bookingPayload"],
      s = ["bookingPayload"],
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = 5e3,
      h = new Map(),
      y = new Map();
    function C(e, t) {
      var n,
        a = e.approvalId;
      if (
        ((n = e.record) == null || (n = n.shopifyCheckout) == null
          ? void 0
          : n.bookingPayload) == null
      ) {
        (h.delete(a), E(e));
        return;
      }
      if (!t()) {
        (h.delete(a), E(L(e)));
        return;
      }
      h.set(a, e);
      var i = r("WAWebHatchApprovalManager").isDeciding(a);
      (r("WAWebHatchApprovalManager").holdForRefresh(a),
        S(e)
          .catch(function (t) {
            return (
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-approval: booking record did not decode",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("hatch-approval-booking-record-not-decoded"),
              b(e)
            );
          })
          .then(function (t) {
            h.get(a) === e &&
              (h.delete(a),
              !(i && r("WAWebHatchApprovalManager").isDecisionTaken(a)) &&
                E(t));
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: booking record failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-approval-booking-record-failed");
          }));
    }
    function b(t) {
      var n = t.record,
        r = n == null ? void 0 : n.shopifyCheckout;
      if (n == null || r == null) return t;
      var o = r.bookingPayload,
        a = babelHelpers.objectWithoutPropertiesLoose(r, e);
      return babelHelpers.extends({}, t, {
        record: babelHelpers.extends({}, n, {
          shopifyCheckout: babelHelpers.extends({}, a, {
            hasUnknownBookingCardKeys: !0,
          }),
        }),
      });
    }
    function v(e) {
      (h.delete(e.approvalId),
        o("WALogger")
          .LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: record removed approvalId=",
                "",
              ])),
            e.approvalId,
          )
          .sendLogs("hatch-approval-record-removed"),
        r("WAWebHatchApprovalManager").settleApproval(e.approvalId));
    }
    async function S(e) {
      var t = await R(e.approvalId),
        n = e.record,
        r = n == null ? void 0 : n.shopifyCheckout;
      return n == null || r == null
        ? e
        : t == null
          ? b(e)
          : babelHelpers.extends({}, e, {
              record: babelHelpers.extends({}, n, {
                shopifyCheckout: t.decodeHatchBookingCheckout(r),
              }),
            });
    }
    function R(e) {
      var t = y.get(e);
      if (t != null) return t;
      var n = o("WAPromiseTimeout")
        .promiseTimeout(
          o(
            "WAWebHatchBookingCheckoutDecoderLoader",
          ).loadHatchBookingCheckoutDecoder(),
          g,
          "hatch booking decoder deadline",
        )
        .then(
          function (t) {
            return (y.delete(e), t);
          },
          function (t) {
            o("WALogger")
              .WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: booking decoder did not load",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("hatch-approval-booking-decoder-not-loaded");
            var a = function () {
              y.get(e) === n && y.delete(e);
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
      return (y.set(e, n), n);
    }
    function L(e) {
      var t = e.record,
        n = t == null ? void 0 : t.shopifyCheckout;
      if (t == null || n == null) return e;
      var r = n.bookingPayload,
        o = babelHelpers.objectWithoutPropertiesLoose(n, s);
      return babelHelpers.extends({}, e, {
        record: babelHelpers.extends({}, t, {
          shopifyCheckout: babelHelpers.extends({}, o, {
            bookingNotDecoded: !0,
          }),
        }),
      });
    }
    function E(e) {
      var t = e.approvalId,
        n = e.outcomeLabel,
        a = e.record,
        i = e.resolvedDecision;
      if (i != null) {
        (o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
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
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: dropping undecidable pending request approvalId=",
              "",
            ])),
          t,
        ),
          r("WAWebHatchApprovalManager").resolveApproval(t));
        return;
      }
      (o("WALogger").LOG(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-approval: received pending request approvalId=",
            "",
          ])),
        t,
      ),
        r("WAWebHatchApprovalManager").upsertApproval(a));
    }
    ((l.handleHatchApprovalRecord = C),
      (l.handleRemovedHatchApprovalRecord = v));
  },
  98,
);
