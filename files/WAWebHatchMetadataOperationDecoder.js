__d(
  "WAWebHatchMetadataOperationDecoder",
  [
    "WALongInt",
    "WAWebHatchBodyEncoding",
    "WAWebHatchDecodeError",
    "WAWebHatchJsonReaders",
    "cr:7454",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "ideas.execute.record";
    function s() {
      throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
        o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_VERSION,
      );
    }
    function u(t, r, a, i) {
      var l;
      try {
        l = JSON.parse(new TextDecoder("utf-8").decode(t));
      } catch (e) {
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.PARSE_FAILURE,
        );
      }
      if (!o("WAWebHatchJsonReaders").isObject(l))
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.PARSE_FAILURE,
        );
      var u = o("WAWebHatchJsonReaders").readField(l, "payload");
      if (
        o("WAWebHatchJsonReaders").isObject(u) &&
        o("WAWebHatchJsonReaders").readField(u, "method") === e
      )
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.IGNORED_IDEAS_RECORD,
        );
      var d = (function (e) {
        return e === 1 ? c(l, r, a) : s();
      })(o("WAWebHatchJsonReaders").readNumber(l, "version"));
      return (
        d != null &&
          (n("cr:7454") == null || n("cr:7454").recordInbound(d, t, i)),
        d
      );
    }
    function c(e, t, n) {
      var r = o("WAWebHatchJsonReaders").readField(e, "type");
      if (r === "req") return d(e, n);
      if (r === "res") return h(e, n);
      var a = o("WAWebHatchJsonReaders").readField(e, "payload");
      if (!o("WAWebHatchJsonReaders").isObject(a))
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      var i = o("WAWebHatchJsonReaders").readString(a, "event");
      if (i == null || i.length === 0)
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_OP_KEY,
        );
      var l = o("WAWebHatchJsonReaders").readField(a, "payload"),
        s = o("WAWebHatchJsonReaders").readString(l, "session_id"),
        u = o("WAWebHatchJsonReaders").readNumber(a, "ts_ms"),
        c = u != null ? u : o("WALongInt").maybeNumberOrThrowIfTooLarge(t),
        m = o("WAWebHatchJsonReaders").readNumber(a, "seq"),
        p = "SET";
      return {
        type: "event",
        requestId: n,
        event: {
          seq: m,
          timestamp: c,
          index: i,
          opKey: i,
          operation: p,
          payload: l,
          sessionId: s,
        },
      };
    }
    function d(e, t) {
      if (t == null)
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      var n = o("WAWebHatchJsonReaders").readField(e, "payload");
      e: {
        var r = o("WAWebHatchJsonReaders").readString(n, "method");
        if (r === "channel.bootstrap") {
          var a = o("WAWebHatchJsonReaders").readField(n, "params"),
            i = o("WAWebHatchJsonReaders").readField(a, "sections"),
            l = [];
          if (Array.isArray(i))
            for (var s of i)
              (s === "agent.status" ||
                s === "identity.updated" ||
                s === "hitl.snapshot") &&
                l.push(s);
          return {
            type: "req",
            requestId: t,
            request:
              l.length > 0
                ? { method: "channel.bootstrap", sections: l }
                : { method: "channel.bootstrap" },
          };
        }
        if (r === "hitl.approval.decide") {
          var u = o("WAWebHatchJsonReaders").readField(n, "params"),
            c = o("WAWebHatchJsonReaders").readString(u, "approval_id"),
            d = o("WAWebHatchJsonReaders").readString(u, "decision");
          if (c == null || c === "" || d == null || d === "")
            throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
              o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
            );
          var _ = o("WAWebHatchJsonReaders").readString(u, "always_scope"),
            g = o("WAWebHatchJsonReaders").readString(u, "credential_id");
          return {
            type: "req",
            requestId: t,
            request: babelHelpers.extends(
              { method: "hitl.approval.decide", approvalId: c, decision: d },
              _ != null && _ !== "" ? { alwaysScope: _ } : null,
              g != null && g !== "" ? { credentialId: g } : {},
              m(u),
            ),
          };
        }
        if (r === "hitl.payment.select") {
          var h = o("WAWebHatchJsonReaders").readField(n, "params"),
            y = o("WAWebHatchJsonReaders").readString(h, "approval_id"),
            C = o("WAWebHatchJsonReaders").readString(h, "payment_id");
          if (y == null || y === "" || C == null || C === "")
            throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
              o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
            );
          return {
            type: "req",
            requestId: t,
            request: {
              method: "hitl.payment.select",
              approvalId: y,
              paymentId: C,
            },
          };
        }
        if (
          r === "hitl.approval.editor.get" ||
          r === "hitl.approval.edit_message"
        )
          return { type: "req", requestId: t, request: p(n) };
        if (r === "ideas.execute")
          return {
            type: "req",
            requestId: t,
            request: f(o("WAWebHatchJsonReaders").readField(n, "params")),
          };
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      }
    }
    function m(e) {
      var t = o("WAWebHatchJsonReaders").readField(
        e,
        "expected_message_revision",
      );
      if (t == null) return {};
      if (
        !o("WAWebHatchJsonReaders").isIntegerIn(t, 0, Number.MAX_SAFE_INTEGER)
      )
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      return { expectedMessageRevision: Number(t) };
    }
    function p(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "params"),
        n = o("WAWebHatchJsonReaders").readString(t, "approval_id");
      if (n == null || n === "")
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      if (
        o("WAWebHatchJsonReaders").readString(e, "method") ===
        "hitl.approval.editor.get"
      )
        return { method: "hitl.approval.editor.get", approvalId: n };
      var r = o("WAWebHatchJsonReaders").readString(t, "subject"),
        a = o("WAWebHatchJsonReaders").readString(t, "body"),
        i = o("WAWebHatchJsonReaders").readField(
          t,
          "expected_message_revision",
        );
      if (
        r == null ||
        a == null ||
        !o("WAWebHatchJsonReaders").isIntegerIn(i, 0, Number.MAX_SAFE_INTEGER)
      )
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      return {
        method: "hitl.approval.edit_message",
        approvalId: n,
        subject: r,
        body: a,
        attachmentIds: _(
          o("WAWebHatchJsonReaders").readField(t, "attachment_ids"),
        ),
        expectedMessageRevision: Number(i),
      };
    }
    function _(e) {
      if (!Array.isArray(e))
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      return e.map(function (e) {
        if (typeof e != "string" || e === "")
          throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
            o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
          );
        return e;
      });
    }
    function f(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "ideaCardId");
      if (t == null || t === "")
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      var n = o("WAWebHatchJsonReaders").readString(e, "locale"),
        r = n != null ? { locale: n } : null;
      e: {
        var a = o("WAWebHatchJsonReaders").readString(e, "mode");
        if (a === "full")
          return babelHelpers.extends(
            { method: "ideas.execute", ideaCardId: t, mode: "full" },
            r,
          );
        if (a === "selectedItems")
          return babelHelpers.extends(
            {
              method: "ideas.execute",
              ideaCardId: t,
              mode: "selectedItems",
              itemIds: g(o("WAWebHatchJsonReaders").readField(e, "itemIds")),
            },
            r,
          );
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      }
    }
    function g(e) {
      if (!Array.isArray(e) || e.length === 0)
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      return e.map(function (e) {
        if (typeof e != "string" || e === "")
          throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
            o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
          );
        return e;
      });
    }
    function h(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "payload"),
        r = o("WAWebHatchJsonReaders").readString(n, "method");
      if (r == null || r.length === 0)
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
        );
      e: {
        var a = o("WAWebHatchJsonReaders").readString(e, "status");
        if (a === "ok") {
          var i = o("WAWebHatchJsonReaders").readField(n, "body_encoding"),
            l = o("WAWebHatchJsonReaders").readField(n, "body");
          if (i == null)
            return {
              type: "res",
              requestId: t,
              response: { status: "ok", method: r, body: l },
            };
          if (
            i !== o("WAWebHatchBodyEncoding").HATCH_BODY_ENCODING_GZIP ||
            typeof l != "string"
          )
            throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
              o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_PAYLOAD,
            );
          return {
            type: "res",
            requestId: t,
            response: {
              status: "ok",
              method: r,
              body: l,
              bodyEncoding: o("WAWebHatchBodyEncoding")
                .HATCH_BODY_ENCODING_GZIP,
            },
          };
        }
        if (a === "error")
          return {
            type: "res",
            requestId: t,
            response: {
              status: "error",
              method: r,
              errorCode: y(n, "error_code"),
              errorMessage: y(n, "error_message"),
            },
          };
        throw new (o("WAWebHatchDecodeError").HatchDecodeError)(
          o("WAWebHatchDecodeError").HatchDecodeReason.INVALID_STATUS,
        );
      }
    }
    function y(e, t) {
      var n;
      return (n = o("WAWebHatchJsonReaders").readString(e, t)) != null
        ? n
        : o("WAWebHatchJsonReaders").readString(
            o("WAWebHatchJsonReaders").readField(e, "body"),
            t,
          );
    }
    l.decodeHatchMetadataOperation = u;
  },
  98,
);
