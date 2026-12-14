__d(
  "WAWebFetchHatchApprovalEditor",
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
      u,
      c = 3e4;
    async function d(t) {
      var n = await o("WAWebSendHatchMetadataRequest")
        .sendHatchMetadataRequest(
          { method: "hitl.approval.editor.get", approvalId: t },
          c,
        )
        .catch(function (t) {
          return (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval: editor read threw",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("hatch-approval-editor-read-threw"),
            { outcome: "send_failed" }
          );
        });
      if (n.outcome !== "response" || n.response.status !== "ok") {
        var a;
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: editor read failed outcome=",
                  " errorCode=",
                  "",
                ])),
              n.outcome,
              (a = m(n)) != null ? a : "none",
            )
            .sendLogs("hatch-approval-editor-read-failed"),
          { kind: "failed" }
        );
      }
      var i = o("WAWebHatchEditableMessage").decodeHatchApprovalEditor(
        n.response.body,
        t,
      );
      return i == null
        ? (o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval: editor read undecodable",
                ])),
            )
            .sendLogs("hatch-approval-editor-undecodable"),
          { kind: "failed" })
        : { kind: "ok", editor: i };
    }
    function m(e) {
      return e.outcome === "response" && e.response.status === "error"
        ? e.response.errorCode
        : null;
    }
    l.fetchHatchApprovalEditor = d;
  },
  98,
);
