__d(
  "WAWebSelectHatchCheckoutPayment",
  [
    "WALogger",
    "WAWebHatchApprovalManager",
    "WAWebHatchCheckoutLogging",
    "WAWebHatchCheckoutWalletGroups",
    "WAWebHatchJsonReaders",
    "WAWebHatchLogging",
    "WAWebSendHatchMetadataRequest",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = new Map(),
      g = 0,
      h = 3e4;
    async function y(t, n, a) {
      var i;
      if (!r("WAWebHatchApprovalManager").hasCheckoutPaymentOption(t, n))
        return (R(t, n), p("failed"), "unavailable");
      var l = o("WAWebHatchCheckoutWalletGroups").fundingOptionId(
        r("WAWebHatchApprovalManager").getFundedCheckout(t),
      );
      if (l === n) return "applied";
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-approval: selecting payment approvalId=",
            " paymentId=",
            "",
          ])),
        t,
        n,
      ),
        (g += 1));
      var d = g;
      f.set(t, d);
      var m = new Set(
        (i = r("WAWebHatchApprovalManager").getFundedCheckout(t)) == null
          ? void 0
          : i.paymentOptions.map(function (e) {
              return e.paymentId;
            }),
      );
      function p(e) {
        var n = r("WAWebHatchApprovalManager").getApproval(t);
        o("WAWebHatchLogging").logHatchHitlWalletCardSelected.apply(
          void 0,
          [a, e].concat(
            n != null
              ? [
                  babelHelpers.extends(
                    {},
                    o(
                      "WAWebHatchCheckoutLogging",
                    ).getHatchApprovalLoggingContext(n),
                  ),
                ]
              : [],
          ),
        );
      }
      var _ = "failed",
        y = r("WAWebHatchApprovalManager").getApproval(t),
        v =
          y != null
            ? [
                babelHelpers.extends(
                  {},
                  o("WAWebHatchCheckoutLogging").getHatchApprovalLoggingContext(
                    y,
                  ),
                ),
              ]
            : [];
      try {
        return await k();
      } finally {
        var S =
            _ === "applied"
              ? r("WAWebHatchApprovalManager").getApproval(t)
              : null,
          L =
            S != null
              ? [
                  babelHelpers.extends(
                    {},
                    o(
                      "WAWebHatchCheckoutLogging",
                    ).getHatchApprovalLoggingContext(S),
                  ),
                ]
              : [],
          E = L;
        (E.length === 0 && (E = v.length > 0 ? v : C(t)),
          o("WAWebHatchLogging").logHatchHitlWalletCardSelected.apply(
            void 0,
            [a, _].concat(E),
          ));
      }
      async function k() {
        var e = await o("WAWebSendHatchMetadataRequest")
            .sendHatchMetadataRequest(
              { method: "hitl.payment.select", approvalId: t, paymentId: n },
              h,
            )
            .catch(function (e) {
              return (
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "hatch-approval: payment select threw approvalId=",
                        "",
                      ])),
                    t,
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("hatch-payment-select-threw"),
                { outcome: "send_failed" }
              );
            }),
          a = f.get(t) === d;
        if (
          (a && f.delete(t),
          e.outcome !== "response" || e.response.status !== "ok")
        )
          return (
            e.outcome === "timeout"
              ? (_ = "timeout")
              : e.outcome === "response" && (_ = "rejected"),
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: payment select refused approvalId=",
                    " outcome=",
                    "",
                  ])),
                t,
                e.outcome,
              )
              .sendLogs("hatch-payment-select-failed"),
            "refused"
          );
        if (!a)
          return (
            o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: payment select superseded approvalId=",
                    "",
                  ])),
                t,
              )
              .sendLogs("hatch-payment-select-superseded"),
            "superseded"
          );
        var i = b(e.response.body, t, n, m);
        if (i == null) return "refused";
        var l = r("WAWebHatchApprovalManager").applyCheckoutPaymentOption(t, i);
        return l ? ((_ = "applied"), "applied") : "unavailable";
      }
    }
    function C(e) {
      var t = r("WAWebHatchApprovalManager").getApproval(e);
      return t != null
        ? [
            babelHelpers.extends(
              {},
              o("WAWebHatchCheckoutLogging").getHatchApprovalLoggingContext(t),
            ),
          ]
        : [];
    }
    function b(e, t, n, a) {
      var i = v({ approvalId: t, body: e, requestedPaymentId: n });
      return i.kind === "mismatch"
        ? (o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: payment select ack named approvalId=",
                  " for approvalId=",
                  "",
                ])),
              i.ackApprovalId,
              t,
            )
            .sendLogs("hatch-payment-select-ack-mismatch"),
          null)
        : i.paymentId !== n &&
            !a.has(i.paymentId) &&
            !r("WAWebHatchApprovalManager").hasCheckoutPaymentOption(
              t,
              i.paymentId,
            )
          ? (o("WALogger")
              .ERROR(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: payment select ack named an unoffered card approvalId=",
                    "",
                  ])),
                t,
              )
              .sendLogs("hatch-payment-select-ack-unoffered"),
            null)
          : i.paymentId;
    }
    function v(e) {
      var t,
        n = e.approvalId,
        r = e.body,
        a = e.requestedPaymentId,
        i = S(r, "approval_id");
      if (i != null && i !== n) return { kind: "mismatch", ackApprovalId: i };
      var l =
        (t = S(
          o("WAWebHatchJsonReaders").readField(r, "payment_selection"),
          "payment_id",
        )) != null
          ? t
          : S(r, "payment_id");
      return { kind: "confirmed", paymentId: l != null ? l : a };
    }
    function S(e, t) {
      var n = o("WAWebHatchJsonReaders").readString(e, t);
      return n == null || o("WAWebHatchJsonReaders").isBlankText(n) ? null : n;
    }
    function R(e, t) {
      if (r("WAWebHatchApprovalManager").getApproval(e) == null) {
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: payment select dropped, approval gone approvalId=",
              "",
            ])),
          e,
        );
        return;
      }
      o("WALogger")
        .ERROR(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: cannot fund approvalId=",
              " with paymentId=",
              "",
            ])),
          e,
          t,
        )
        .sendLogs("hatch-payment-select-unknown-option");
    }
    l.selectHatchCheckoutPayment = y;
  },
  98,
);
