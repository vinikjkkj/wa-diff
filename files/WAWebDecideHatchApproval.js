__d(
  "WAWebDecideHatchApproval",
  [
    "WALogger",
    "WAWebHatchApprovalManager",
    "WAWebHatchDecisionKinds",
    "WAWebOpenHatchApprovalOutcomeToast",
    "WAWebOpenHatchDecisionNotSentToast",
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
      p = 4e4;
    function _(t, n, a, i) {
      var l = n.alwaysScope,
        u = n.kind,
        c = l === "" ? "none" : l,
        d =
          a != null &&
          a !== "" &&
          o("WAWebHatchDecisionKinds").isHatchAllowKind(u)
            ? a
            : null;
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-approval: deciding approvalId=",
            " decision=",
            " scope=",
            " credential=",
            "",
          ])),
        t,
        u,
        c,
        d != null ? "yes" : "no",
      ),
        r("WAWebHatchApprovalManager").beginDecision(t),
        r("WAWebHatchApprovalManager").watchOutcome(t, g),
        o("WAWebSendHatchMetadataRequest")
          .sendHatchMetadataRequest(
            babelHelpers.extends(
              { method: "hitl.approval.decide", approvalId: t, decision: u },
              l !== "" ? { alwaysScope: l } : null,
              d != null ? { credentialId: d } : {},
            ),
            p,
          )
          .then(function (e) {
            if (e.outcome === "response" && e.response.status === "ok") {
              (r("WAWebHatchApprovalManager").endDecision(t), f(i, "accepted"));
              return;
            }
            (r("WAWebHatchApprovalManager").isSettled(t)
              ? y(t, e)
              : (C(t, e), f(i, "failed")),
              h(t));
          })
          .catch(function (e) {
            (o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: decide dispatch threw approvalId=",
                    "",
                  ])),
                t,
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-approval-decide-threw"),
              r("WAWebHatchApprovalManager").isSettled(t) || f(i, "failed"),
              h(t));
          }));
    }
    function f(e, t) {
      try {
        e == null || e(t);
      } catch (e) {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: decide outcome report threw outcome=",
                "",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-approval-outcome-report-threw");
      }
    }
    function g(e) {
      e != null &&
        o("WAWebOpenHatchApprovalOutcomeToast").openHatchApprovalOutcomeToast(
          e,
        );
    }
    function h(e) {
      if (r("WAWebHatchApprovalManager").restoreDecision(e)) {
        o("WAWebOpenHatchDecisionNotSentToast").openHatchDecisionNotSentToast();
        return;
      }
      var t = r("WAWebHatchApprovalManager").takeOutcomeSettledWhileDeciding(e);
      t != null &&
        o(
          "WAWebOpenHatchApprovalOutcomeToast",
        ).openHatchApprovalAlreadyResolvedToast(t.outcomeLabel);
    }
    function y(e, t) {
      var n;
      o("WALogger")
        .WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide failed after settle approvalId=",
              " outcome=",
              " errorCode=",
              "",
            ])),
          e,
          t.outcome,
          (n = b(t)) != null ? n : "none",
        )
        .sendLogs("hatch-approval-decide-after-settle");
    }
    function C(e, t) {
      var n;
      if (t.outcome === "send_failed") {
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: decide never sent approvalId=",
                "",
              ])),
            e,
          )
          .sendLogs("hatch-approval-decide-send-failed");
        return;
      }
      o("WALogger")
        .WARN(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide not taken approvalId=",
              " outcome=",
              " errorCode=",
              "",
            ])),
          e,
          t.outcome,
          (n = b(t)) != null ? n : "none",
        )
        .sendLogs("hatch-approval-decide-not-taken");
    }
    function b(e) {
      return e.outcome === "response" && e.response.status === "error"
        ? e.response.errorCode
        : null;
    }
    l.decideHatchApproval = _;
  },
  98,
);
