__d(
  "WAWebDecideHatchApproval",
  [
    "WALogger",
    "WAWebHatchApprovalManager",
    "WAWebHatchDecisionKinds",
    "WAWebHatchFailedFieldCheck",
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
      p,
      _ = 4e4;
    function f(t, n, a, i) {
      var l = n.alwaysScope,
        c = n.kind;
      if (!g(t, n)) {
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: refused a decision not offered approvalId=",
                " decision=",
                "",
              ])),
            t,
            c,
          )
          .sendLogs("hatch-approval-decision-not-offered"),
          h(i, "failed"));
        return;
      }
      var d = l === "" ? "none" : l,
        m =
          a != null &&
          a !== "" &&
          o("WAWebHatchDecisionKinds").isHatchAllowKind(c)
            ? a
            : null;
      (o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-approval: deciding approvalId=",
            " decision=",
            " scope=",
            " credential=",
            "",
          ])),
        t,
        c,
        d,
        m != null ? "yes" : "no",
      ),
        r("WAWebHatchApprovalManager").beginDecision(t),
        r("WAWebHatchApprovalManager").watchOutcome(t, y),
        o("WAWebSendHatchMetadataRequest")
          .sendHatchMetadataRequest(
            babelHelpers.extends(
              { method: "hitl.approval.decide", approvalId: t, decision: c },
              l !== "" ? { alwaysScope: l } : null,
              m != null ? { credentialId: m } : {},
            ),
            _,
          )
          .then(function (e) {
            if (e.outcome === "response" && e.response.status === "ok") {
              (r("WAWebHatchApprovalManager").endDecision(t), h(i, "accepted"));
              return;
            }
            (r("WAWebHatchApprovalManager").isSettled(t)
              ? b(t, e)
              : (v(t, e), h(i, "failed")),
              C(t));
          })
          .catch(function (e) {
            (o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: decide dispatch threw approvalId=",
                    "",
                  ])),
                t,
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-approval-decide-threw"),
              r("WAWebHatchApprovalManager").isSettled(t) || h(i, "failed"),
              C(t));
          }));
    }
    function g(e, t) {
      var n,
        r,
        a,
        i = t.alwaysScope,
        l = t.kind,
        s = o("WAWebHatchFailedFieldCheck")
          .getHatchApprovalsAsShown()
          .find(function (t) {
            return t.approvalId === e;
          });
      return []
        .concat(
          (n = s == null ? void 0 : s.decisionOptions) != null ? n : [],
          (r =
            s == null || (a = s.credentialSelection) == null
              ? void 0
              : a.decisionOptions) != null
            ? r
            : [],
        )
        .some(function (e) {
          return e.kind === l && e.alwaysScope === i;
        });
    }
    function h(e, t) {
      try {
        e == null || e(t);
      } catch (e) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: decide outcome report threw outcome=",
                "",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-approval-outcome-report-threw");
      }
    }
    function y(e) {
      e != null &&
        o("WAWebOpenHatchApprovalOutcomeToast").openHatchApprovalOutcomeToast(
          e,
        );
    }
    function C(e) {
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
    function b(e, t) {
      var n;
      o("WALogger")
        .WARN(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide failed after settle approvalId=",
              " outcome=",
              " errorCode=",
              "",
            ])),
          e,
          t.outcome,
          (n = S(t)) != null ? n : "none",
        )
        .sendLogs("hatch-approval-decide-after-settle");
    }
    function v(e, t) {
      var n;
      if (t.outcome === "send_failed") {
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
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
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide not taken approvalId=",
              " outcome=",
              " errorCode=",
              "",
            ])),
          e,
          t.outcome,
          (n = S(t)) != null ? n : "none",
        )
        .sendLogs("hatch-approval-decide-not-taken");
    }
    function S(e) {
      return e.outcome === "response" && e.response.status === "error"
        ? e.response.errorCode
        : null;
    }
    l.decideHatchApproval = f;
  },
  98,
);
