__d(
  "WAWebSaveHatchApprovalMessage",
  [
    "WALogger",
    "WAWebHatchEditableMessage",
    "WAWebSendHatchMetadataRequest",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "message_revision_conflict",
      c = 3e4,
      d = new Set();
    async function m(e, t) {
      var n = o("WAWebHatchEditableMessage").isHatchEmailSend(e.host);
      if (
        o("WAWebHatchEditableMessage").validateHatchEditableMessage(
          babelHelpers.extends({ isEmail: n }, t),
        ) !== "ok"
      )
        return "invalid";
      if (d.has(e.approvalId)) return "busy";
      d.add(e.approvalId);
      try {
        return await p(e, t);
      } finally {
        d.delete(e.approvalId);
      }
    }
    async function p(t, n) {
      var a = await o("WAWebSendHatchMetadataRequest")
        .sendHatchMetadataRequest(
          babelHelpers.extends(
            { method: "hitl.approval.edit_message" },
            o("WAWebHatchEditableMessage").buildHatchEditMessageParams(
              t,
              babelHelpers.extends({}, n),
            ),
          ),
          c,
        )
        .catch(function (t) {
          return (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: message save threw",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("hatch-approval-message-save-threw"),
            { outcome: "send_failed" }
          );
        });
      return _(a);
    }
    function _(e) {
      if (e.outcome === "response" && e.response.status === "ok")
        return "saved";
      var t = f(e);
      return t === u
        ? "conflict"
        : (o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: message save failed outcome=",
                  " errorCode=",
                  "",
                ])),
              e.outcome,
              t != null ? t : "none",
            )
            .sendLogs("hatch-approval-message-save-failed"),
          "failed");
    }
    function f(e) {
      return e.outcome === "response" && e.response.status === "error"
        ? e.response.errorCode
        : null;
    }
    ((l.HATCH_MESSAGE_REVISION_CONFLICT = u), (l.saveHatchApprovalMessage = m));
  },
  98,
);
