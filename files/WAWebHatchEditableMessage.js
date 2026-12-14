__d(
  "WAWebHatchEditableMessage",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map([
        ["gmail", "users.messages.send"],
        ["outlook_mail", "messages.send"],
        ["instagram_messages", "messages.send"],
        ["whatsapp", "messages.send"],
        ["whatsapp_business", "messages.send"],
        ["messenger_read", "messages.compose"],
      ]),
      s = new Set(["connector", "outgoing_media"]),
      u = new Set(["gmail", "outlook_mail"]),
      c = 2048,
      d = 65536,
      m = 64,
      p = 20,
      _ = "pending",
      f = new TextEncoder();
    function g(e) {
      return (
        s.has(e.payloadType) &&
        e.editableMessageAvailable === !0 &&
        v(e.connectorHost, e.connectorMethod)
      );
    }
    function h(e) {
      return u.has(e.toLowerCase());
    }
    function y(e, t) {
      return o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return R(o("WAWebHatchJsonReaders").readField(e, "editor"), t);
      });
    }
    function C(e) {
      var t = e.body,
        n = e.isEmail,
        r = e.keptAttachmentIds,
        o = e.subject;
      return n && S(o) > c
        ? "subject_too_long"
        : S(t) > d
          ? "body_too_long"
          : !n && t.trim() === "" && r.length === 0
            ? "empty"
            : "ok";
    }
    function b(e, t) {
      var n = t.body,
        r = t.keptAttachmentIds,
        o = t.subject,
        a = new Set(r);
      return {
        approvalId: e.approvalId,
        subject: h(e.host) ? o : "",
        body: n,
        attachmentIds: e.message.attachments
          .map(function (e) {
            return e.id;
          })
          .filter(function (e) {
            return a.has(e);
          }),
        expectedMessageRevision: e.messageRevision,
      };
    }
    function v(t, n) {
      return e.get(t.toLowerCase()) === n.toLowerCase();
    }
    function S(e) {
      return f.encode(e).length;
    }
    function R(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readField(e, "message_revision"),
        a = o("WAWebHatchJsonReaders").requireString(e, "host"),
        i = o("WAWebHatchJsonReaders").requireString(e, "method");
      if (
        o("WAWebHatchJsonReaders").requireId(e, "approval_id") !== t ||
        o("WAWebHatchJsonReaders").requireString(e, "status") !== _ ||
        !o("WAWebHatchJsonReaders").isIntegerIn(
          r,
          0,
          Number.MAX_SAFE_INTEGER,
        ) ||
        !v(a, i)
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return {
        approvalId: t,
        requestedAtMs:
          (n = o("WAWebHatchJsonReaders").readNumber(e, "requested_at_ms")) !=
          null
            ? n
            : 0,
        host: a,
        method: i,
        messageRevision: Number(r),
        message: L(o("WAWebHatchJsonReaders").readField(e, "editable_message")),
      };
    }
    function L(e) {
      var t;
      return {
        from: (t = o("WAWebHatchJsonReaders")).optString(e, "from"),
        to: t.optList(e, "to", m, k),
        cc: t.optList(e, "cc", m, k),
        bcc: t.optList(e, "bcc", m, k),
        subject: t.requireString(e, "subject"),
        body: t.requireString(e, "body"),
        attachments: E(e),
        userEdited: t.requireBool(e, "user_edited"),
      };
    }
    function E(e) {
      if (
        !Array.isArray(o("WAWebHatchJsonReaders").readField(e, "attachments"))
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return o("WAWebHatchJsonReaders").optList(
        e,
        "attachments",
        p,
        function (e) {
          return {
            id: o("WAWebHatchJsonReaders").requireId(e, "id"),
            name: o("WAWebHatchJsonReaders").requireString(e, "name"),
          };
        },
      );
    }
    function k(e) {
      if (typeof e != "string")
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e;
    }
    ((l.isHatchEditableMessageSend = g),
      (l.isHatchEmailSend = h),
      (l.decodeHatchApprovalEditor = y),
      (l.validateHatchEditableMessage = C),
      (l.buildHatchEditMessageParams = b));
  },
  98,
);
