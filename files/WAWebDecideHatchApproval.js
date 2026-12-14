__d(
  "WAWebDecideHatchApproval",
  [
    "Promise",
    "WALogger",
    "WAWebHatchApprovalManager",
    "WAWebHatchDecisionKinds",
    "WAWebHatchFailedFieldCheck",
    "WAWebOpenHatchApprovalOutcomeToast",
    "WAWebOpenHatchDecisionNotSentToast",
    "WAWebSaveHatchApprovalMessage",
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
      f,
      g,
      h,
      y = 4e4;
    function C(t, n, a, i, l) {
      var d = n.alwaysScope,
        m = n.kind,
        p = o("WAWebHatchFailedFieldCheck")
          .getHatchApprovalsAsShown()
          .find(function (e) {
            return e.approvalId === t;
          });
      if (!b(p, n)) {
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: refused a decision not offered decision=",
                "",
              ])),
            m,
          )
          .sendLogs("hatch-approval-decision-not-offered"),
          L(i, "failed"));
        return;
      }
      var _ = v(p, m, l);
      if (_ == null) {
        (o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: refused an Allow of a message changed since it was drawn",
              ])),
          )
          .sendLogs("hatch-approval-decide-stale-message"),
          o(
            "WAWebOpenHatchDecisionNotSentToast",
          ).openHatchMessageChangedToast(),
          L(i, "failed"));
        return;
      }
      var f = d === "" ? "none" : d,
        g =
          a != null &&
          a !== "" &&
          o("WAWebHatchDecisionKinds").isHatchAllowKind(m)
            ? a
            : null;
      (o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-approval: deciding decision=",
            " scope=",
            " credential=",
            "",
          ])),
        m,
        f,
        g != null ? "yes" : "no",
      ),
        r("WAWebHatchApprovalManager").beginDecision(t),
        r("WAWebHatchApprovalManager").watchOutcome(t, E),
        o("WAWebSendHatchMetadataRequest")
          .sendHatchMetadataRequest(
            babelHelpers.extends(
              { method: "hitl.approval.decide", approvalId: t, decision: m },
              d !== "" ? { alwaysScope: d } : null,
              g != null ? { credentialId: g } : {},
              _,
            ),
            y,
          )
          .then(function (e) {
            if (e.outcome === "response" && e.response.status === "ok") {
              (r("WAWebHatchApprovalManager").endDecision(t), L(i, "accepted"));
              return;
            }
            r("WAWebHatchApprovalManager").isSettled(t)
              ? I(e)
              : (T(e), L(i, "failed"));
            var n =
              D(e) ===
              o("WAWebSaveHatchApprovalMessage")
                .HATCH_MESSAGE_REVISION_CONFLICT;
            (n && R(), k(t, n));
          })
          .catch(function (e) {
            (o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: decide dispatch threw",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-approval-decide-threw"),
              r("WAWebHatchApprovalManager").isSettled(t) || L(i, "failed"),
              k(t));
          }));
    }
    function b(e, t) {
      var n,
        r,
        o,
        a = t.alwaysScope,
        i = t.kind;
      return []
        .concat(
          (n = e == null ? void 0 : e.decisionOptions) != null ? n : [],
          (r =
            e == null || (o = e.credentialSelection) == null
              ? void 0
              : o.decisionOptions) != null
            ? r
            : [],
        )
        .some(function (e) {
          return e.kind === i && e.alwaysScope === a;
        });
    }
    function v(e, t, n) {
      var r = n != null ? n : e;
      if (!o("WAWebHatchDecisionKinds").isHatchAllowKind(t) || !(S(r) || S(e)))
        return {};
      var a = r == null ? void 0 : r.messageRevision,
        i = e == null ? void 0 : e.messageRevision;
      return a == null && i == null
        ? {}
        : a == null || a !== i
          ? null
          : S(e)
            ? { expectedMessageRevision: a }
            : {};
    }
    function S(e) {
      return (e == null ? void 0 : e.editableMessageAvailable) === !0;
    }
    function R() {
      (h || (h = n("Promise")))
        .resolve()
        .then(function () {
          return o("WAWebSendHatchMetadataRequest").sendHatchMetadataRequest({
            method: "channel.bootstrap",
            sections: ["hitl.snapshot"],
          });
        })
        .then(function (e) {
          if (e.outcome !== "response" || e.response.status !== "ok") {
            var t;
            o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: snapshot refresh failed outcome=",
                    " errorCode=",
                    "",
                  ])),
                e.outcome,
                (t = D(e)) != null ? t : "none",
              )
              .sendLogs("hatch-approval-snapshot-refresh-failed");
          }
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: snapshot refresh failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-approval-snapshot-refresh-failed");
        });
    }
    function L(e, t) {
      try {
        e == null || e(t);
      } catch (e) {
        o("WALogger")
          .ERROR(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: decide outcome report threw outcome=",
                "",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-approval-outcome-report-threw");
      }
    }
    function E(e) {
      e != null &&
        o("WAWebOpenHatchApprovalOutcomeToast").openHatchApprovalOutcomeToast(
          e,
        );
    }
    function k(e, t) {
      if (
        (t === void 0 && (t = !1),
        r("WAWebHatchApprovalManager").restoreDecision(e))
      ) {
        t
          ? o(
              "WAWebOpenHatchDecisionNotSentToast",
            ).openHatchMessageChangedToast()
          : o(
              "WAWebOpenHatchDecisionNotSentToast",
            ).openHatchDecisionNotSentToast();
        return;
      }
      var n = r("WAWebHatchApprovalManager").takeOutcomeSettledWhileDeciding(e);
      n != null &&
        o(
          "WAWebOpenHatchApprovalOutcomeToast",
        ).openHatchApprovalAlreadyResolvedToast(n.outcomeLabel);
    }
    function I(e) {
      var t;
      o("WALogger")
        .WARN(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide failed after settle outcome=",
              " errorCode=",
              "",
            ])),
          e.outcome,
          (t = D(e)) != null ? t : "none",
        )
        .sendLogs("hatch-approval-decide-after-settle");
    }
    function T(e) {
      var t;
      if (e.outcome === "send_failed") {
        o("WALogger")
          .ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: decide never sent",
              ])),
          )
          .sendLogs("hatch-approval-decide-send-failed");
        return;
      }
      o("WALogger")
        .WARN(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide not taken outcome=",
              " errorCode=",
              "",
            ])),
          e.outcome,
          (t = D(e)) != null ? t : "none",
        )
        .sendLogs("hatch-approval-decide-not-taken");
    }
    function D(e) {
      return e.outcome === "response" && e.response.status === "error"
        ? e.response.errorCode
        : null;
    }
    l.decideHatchApproval = C;
  },
  98,
);
