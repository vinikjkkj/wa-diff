__d(
  "WAWebHatchMetadataOperationEncoder",
  ["WALogger", "WAWebHatchBodyEncoding"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set(["credential_id", "subject", "body"]);
    function u(t) {
      var n = (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.method === "channel.bootstrap"
          )
            return {
              method: "channel.bootstrap",
              params:
                t.sections != null && t.sections.length > 0
                  ? { sections: t.sections }
                  : {},
            };
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.method === "hitl.approval.decide" &&
            "approvalId" in e &&
            "decision" in e
          ) {
            var n = e.approvalId,
              r = e.decision;
            return {
              method: "hitl.approval.decide",
              params: babelHelpers.extends(
                { approval_id: n, decision: r },
                t.alwaysScope != null && t.alwaysScope !== ""
                  ? { always_scope: t.alwaysScope }
                  : null,
                t.credentialId != null && t.credentialId !== ""
                  ? { credential_id: t.credentialId }
                  : {},
                c(t.expectedMessageRevision),
              ),
            };
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.method === "hitl.payment.select" &&
            "approvalId" in e &&
            "paymentId" in e
          ) {
            var o = e.approvalId,
              a = e.paymentId;
            return {
              method: "hitl.payment.select",
              params: { approval_id: o, payment_id: a },
            };
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.method === "hitl.approval.editor.get" &&
            "approvalId" in e
          ) {
            var i = e.approvalId;
            return {
              method: "hitl.approval.editor.get",
              params: { approval_id: i },
            };
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.method === "hitl.approval.edit_message"
          )
            return {
              method: "hitl.approval.edit_message",
              params: {
                approval_id: t.approvalId,
                subject: t.subject,
                body: t.body,
                attachment_ids: t.attachmentIds,
                expected_message_revision: t.expectedMessageRevision,
              },
            };
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.method === "ideas.execute" &&
            "ideaCardId" in e &&
            e.mode === "full"
          ) {
            var l = e.ideaCardId;
            return {
              method: "ideas.execute",
              params: babelHelpers.extends(
                { ideaCardId: l, mode: "full" },
                t.locale != null ? { locale: t.locale } : null,
              ),
            };
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.method === "ideas.execute" &&
            "ideaCardId" in e &&
            e.mode === "selectedItems" &&
            "itemIds" in e
          ) {
            var s = e.ideaCardId,
              u = e.itemIds;
            return {
              method: "ideas.execute",
              params: babelHelpers.extends(
                { ideaCardId: s, mode: "selectedItems", itemIds: u },
                t.locale != null ? { locale: t.locale } : null,
              ),
            };
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(t),
        r = o("WAWebHatchBodyEncoding").acceptedHatchResponseEncodings(),
        a = r.length > 0,
        i = {
          version: 1,
          type: "req",
          payload: a ? babelHelpers.extends({}, n, { accepts_encoding: r }) : n,
        },
        l = new TextEncoder().encode(JSON.stringify(i)).buffer;
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-metadata: encoding req method=",
              " bytes_bucket=",
              " accepts=",
              "",
            ])),
          t.method,
          o("WAWebHatchBodyEncoding").hatchSizeBucket(l.byteLength),
          a ? r.join(",") : "none",
        ),
        l
      );
    }
    function c(e) {
      return e != null ? { expected_message_revision: e } : {};
    }
    function d(e) {
      return JSON.parse(
        JSON.stringify(e, function (e, t) {
          return s.has(e) ? "[redacted]" : t;
        }),
      );
    }
    l.encodeHatchRequest = u;
  },
  98,
);
