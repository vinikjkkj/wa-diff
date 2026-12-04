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
      m = 4e4;
    function p(t, n, a) {
      var i = n.alwaysScope,
        l = n.kind,
        u = i === "" ? "none" : i,
        c =
          a != null &&
          a !== "" &&
          o("WAWebHatchDecisionKinds").isHatchAllowKind(l)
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
        l,
        u,
        c != null ? "yes" : "no",
      ),
        r("WAWebHatchApprovalManager").beginDecision(t),
        r("WAWebHatchApprovalManager").watchOutcome(t, _),
        o("WAWebSendHatchMetadataRequest")
          .sendHatchMetadataRequest(
            babelHelpers.extends(
              { method: "hitl.approval.decide", approvalId: t, decision: l },
              i !== "" ? { alwaysScope: i } : null,
              c != null ? { credentialId: c } : {},
            ),
            m,
          )
          .then(function (e) {
            if (e.outcome === "response" && e.response.status === "ok") {
              r("WAWebHatchApprovalManager").endDecision(t);
              return;
            }
            (r("WAWebHatchApprovalManager").isSettled(t) ? g(t, e) : h(t, e),
              f(t));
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
              f(t));
          }));
    }
    function _(e) {
      e != null &&
        o("WAWebOpenHatchApprovalOutcomeToast").openHatchApprovalOutcomeToast(
          e,
        );
    }
    function f(e) {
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
    function g(e, t) {
      var n;
      o("WALogger")
        .WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide failed after settle approvalId=",
              " outcome=",
              " errorCode=",
              "",
            ])),
          e,
          t.outcome,
          (n = y(t)) != null ? n : "none",
        )
        .sendLogs("hatch-approval-decide-after-settle");
    }
    function h(e, t) {
      var n;
      if (t.outcome === "send_failed") {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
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
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide not taken approvalId=",
              " outcome=",
              " errorCode=",
              "",
            ])),
          e,
          t.outcome,
          (n = y(t)) != null ? n : "none",
        )
        .sendLogs("hatch-approval-decide-not-taken");
    }
    function y(e) {
      return e.outcome === "response" && e.response.status === "error"
        ? e.response.errorCode
        : null;
    }
    l.decideHatchApproval = p;
  },
  98,
);
