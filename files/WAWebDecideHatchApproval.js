__d(
  "WAWebDecideHatchApproval",
  [
    "Promise",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebHatchApprovalManager",
    "WAWebHatchDecisionHolds",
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
      y,
      C,
      b,
      v,
      S,
      R = 4e4,
      L = 15e3;
    function E(t, n, a, i, l) {
      var c = n.alwaysScope,
        d = n.kind,
        m = o("WAWebHatchFailedFieldCheck")
          .getHatchApprovalsAsShown()
          .find(function (e) {
            return e.approvalId === t;
          });
      if (!T(m, n)) {
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: refused a decision not offered decision=",
                "",
              ])),
            d,
          )
          .sendLogs("hatch-approval-decision-not-offered"),
          P(i, "failed"));
        return;
      }
      var p = D(m, d, l);
      if (p == null) {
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
          P(i, "failed"));
        return;
      }
      var _ = c === "" ? "none" : c,
        f =
          a != null &&
          a !== "" &&
          o("WAWebHatchDecisionKinds").isHatchAllowKind(d)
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
        d,
        _,
        f != null ? "yes" : "no",
      ),
        r("WAWebHatchApprovalManager").beginDecision(t),
        r("WAWebHatchApprovalManager").watchOutcome(t, N));
      var g = function () {
          return I(t, d, c, f, p, i);
        },
        h = o("WAWebHatchDecisionKinds").isHatchAllowKind(d)
          ? o("WAWebHatchDecisionHolds").hatchDecisionHoldsSettled(t)
          : null;
      if (h == null) {
        g();
        return;
      }
      k(t, n, h, g, i);
    }
    function k(e, t, a, i, l) {
      var s = !1,
        u = function (a) {
          if (!s) {
            if (((s = !0), r("WAWebHatchApprovalManager").isSettled(e))) {
              (o("WALogger")
                .WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-approval: approval settled while its allow was held",
                    ])),
                )
                .sendLogs("hatch-approval-decision-settled-while-held"),
                M(e));
              return;
            }
            if (!T(r("WAWebHatchApprovalManager").getDecidingApproval(e), t)) {
              (o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-approval: a held allow is no longer offered",
                    ])),
                )
                .sendLogs("hatch-approval-decision-withdrawn-while-held"),
                P(l, "failed"),
                M(e));
              return;
            }
            a &&
              o("WALogger")
                .WARN(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-approval: sending an allow its hold did not release",
                    ])),
                )
                .sendLogs("hatch-approval-decision-hold-timeout");
            try {
              i();
            } catch (t) {
              (o("WALogger")
                .ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-approval: sending a held allow threw",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("hatch-approval-decide-held-send-threw"),
                P(l, "failed"),
                M(e));
            }
          }
        },
        f = function () {
          var t = o("WAWebHatchDecisionHolds").hatchDecisionHoldsSettled(e);
          return t == null
            ? (u(!1), (S || (S = n("Promise"))).resolve())
            : t.then(f);
        };
      o("WAPromiseTimeout")
        .promiseTimeout(a.then(f), L)
        .catch(function (e) {
          (e instanceof o("WACustomError").TimeoutError ||
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: waiting on a held allow threw",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-approval-decision-hold-threw"),
            u(!0));
        });
    }
    function I(e, t, n, a, i, l) {
      o("WAWebSendHatchMetadataRequest")
        .sendHatchMetadataRequest(
          babelHelpers.extends(
            { method: "hitl.approval.decide", approvalId: e, decision: t },
            n !== "" ? { alwaysScope: n } : null,
            a != null ? { credentialId: a } : {},
            i,
          ),
          R,
        )
        .then(function (t) {
          if (t.outcome === "response" && t.response.status === "ok") {
            (r("WAWebHatchApprovalManager").endDecision(e), P(l, "accepted"));
            return;
          }
          r("WAWebHatchApprovalManager").isSettled(e)
            ? w(t)
            : (A(t), P(l, "failed"));
          var n =
            F(t) ===
            o("WAWebSaveHatchApprovalMessage").HATCH_MESSAGE_REVISION_CONFLICT;
          (n && $(), M(e, n));
        })
        .catch(function (t) {
          (o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: decide dispatch threw",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-approval-decide-threw"),
            r("WAWebHatchApprovalManager").isSettled(e) || P(l, "failed"),
            M(e));
        });
    }
    function T(e, t) {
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
    function D(e, t, n) {
      var r = n != null ? n : e;
      if (!o("WAWebHatchDecisionKinds").isHatchAllowKind(t) || !(x(r) || x(e)))
        return {};
      var a = r == null ? void 0 : r.messageRevision,
        i = e == null ? void 0 : e.messageRevision;
      return a == null && i == null
        ? {}
        : a == null || a !== i
          ? null
          : x(e)
            ? { expectedMessageRevision: a }
            : {};
    }
    function x(e) {
      return (e == null ? void 0 : e.editableMessageAvailable) === !0;
    }
    function $() {
      (S || (S = n("Promise")))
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
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: snapshot refresh failed outcome=",
                    " errorCode=",
                    "",
                  ])),
                e.outcome,
                (t = F(e)) != null ? t : "none",
              )
              .sendLogs("hatch-approval-snapshot-refresh-failed");
          }
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: snapshot refresh failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-approval-snapshot-refresh-failed");
        });
    }
    function P(e, t) {
      try {
        e == null || e(t);
      } catch (e) {
        o("WALogger")
          .ERROR(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: decide outcome report threw outcome=",
                "",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-approval-outcome-report-threw");
      }
    }
    function N(e) {
      e != null &&
        o("WAWebOpenHatchApprovalOutcomeToast").openHatchApprovalOutcomeToast(
          e,
        );
    }
    function M(e, t) {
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
    function w(e) {
      var t;
      o("WALogger")
        .WARN(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide failed after settle outcome=",
              " errorCode=",
              "",
            ])),
          e.outcome,
          (t = F(e)) != null ? t : "none",
        )
        .sendLogs("hatch-approval-decide-after-settle");
    }
    function A(e) {
      var t;
      if (e.outcome === "send_failed") {
        o("WALogger")
          .ERROR(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: decide never sent",
              ])),
          )
          .sendLogs("hatch-approval-decide-send-failed");
        return;
      }
      o("WALogger")
        .WARN(
          v ||
            (v = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-approval: decide not taken outcome=",
              " errorCode=",
              "",
            ])),
          e.outcome,
          (t = F(e)) != null ? t : "none",
        )
        .sendLogs("hatch-approval-decide-not-taken");
    }
    function F(e) {
      return e.outcome === "response" && e.response.status === "error"
        ? e.response.errorCode
        : null;
    }
    l.decideHatchApproval = E;
  },
  98,
);
