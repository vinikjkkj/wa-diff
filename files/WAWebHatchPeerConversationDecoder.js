__d(
  "WAWebHatchPeerConversationDecoder",
  [
    "WALogger",
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerConnectionsDecoder",
    "WAWebHatchPeerInvite",
    "WAWebMuseAgentChatDecoder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t) {
      var n = o("WAWebHatchJsonReaders").readArray(e, "chat_events"),
        r = o("WAWebHatchJsonReaders").readString(e, "chat_id");
      return n == null || (r != null && r !== t)
        ? null
        : y(
            e,
            n,
            n.map(function (e) {
              return R(e, !1);
            }),
          );
    }
    function u(e, t) {
      var n = o("WAWebHatchJsonReaders").readArray(e, "chat_events");
      return n == null ||
        S(e, t) ||
        n.some(function (e) {
          return S(e, t);
        })
        ? null
        : {
            memberships: $(
              n
                .map(function (e) {
                  return E(e, null);
                })
                .filter(Boolean),
            ),
            page: y(
              e,
              n,
              n.map(function (e) {
                return R(e, !0);
              }),
            ),
          };
    }
    function c(e, t) {
      var n = C(e, t),
        r = n == null ? null : R(n, !1);
      return (r == null ? void 0 : r.kind) === "textless" ? null : r;
    }
    function d(e, t, n) {
      var r,
        o = b(e, t);
      if (o == null) return null;
      var a = E(o, n);
      if (a != null) return { kind: "membership", row: a };
      var i = R(o, !0);
      return (i == null ? void 0 : i.kind) === "message" &&
        i.message.author === "peer_agent" &&
        ((r = i.message.sender) == null ? void 0 : r.agentName) == null
        ? { kind: "refresh" }
        : (i == null ? void 0 : i.kind) === "textless"
          ? null
          : i;
    }
    function m(e, t) {
      return t.length === 0 ? e : $([].concat(e, t));
    }
    function p(e, t) {
      if (t.length === 0) return e;
      var n = new Set(
        t.map(function (e) {
          return e.seq;
        }),
      );
      return $(
        [].concat(
          e.filter(function (e) {
            return !n.has(e.seq);
          }),
          t,
        ),
      );
    }
    var _ = new Set(["message.user", "message.assistant"]),
      f = "DELETED",
      g = "delta.presentation",
      h = "circle_membership";
    function y(e, t, n) {
      var r = t.flatMap(function (e) {
        var t = o("WAWebHatchJsonReaders").readInteger(e, "seq");
        return t != null && t >= 0 ? [t] : [];
      });
      return {
        hasMore: o("WAWebHatchJsonReaders").readField(e, "has_more") === !0,
        messages: $(
          n.flatMap(function (e) {
            return (e == null ? void 0 : e.kind) === "message"
              ? [e.message]
              : [];
          }),
        ),
        oldestSeq: r.length > 0 ? Math.min.apply(Math, r) : null,
        removedIds: D(n, "removed"),
        textlessIds: D(n, "textless"),
      };
    }
    function C(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readObject(e, "chat_event"),
        a = o("WAWebHatchJsonReaders").isObject(r) ? r : e,
        i =
          (n = o("WAWebHatchJsonReaders").readString(a, "chat_id")) != null
            ? n
            : o("WAWebHatchJsonReaders").readString(e, "chat_id");
      return i != null && i !== t ? null : a;
    }
    function b(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(e, "chat_event"),
        r = o("WAWebHatchJsonReaders").isObject(n) ? n : e;
      return v(r, t) && v(e, t) ? r : null;
    }
    function v(e, t) {
      return (
        o("WAWebHatchJsonReaders").readField(e, "chat_id") === void 0 ||
        o("WAWebHatchJsonReaders").readTrimmedString(e, "chat_id") === t
      );
    }
    function S(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "chat_id");
      return (
        n != null &&
        !(typeof n == "string" && o("WAWebHatchJsonReaders").isBlankText(n)) &&
        n !== t
      );
    }
    function R(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readNonEmptyString(e, "message_id");
      if (
        !_.has(o("WAWebHatchJsonReaders").readString(e, "event_name")) ||
        r == null
      )
        return null;
      if (
        ((n = o("WAWebHatchJsonReaders").readString(e, "state")) == null
          ? void 0
          : n.toUpperCase()) === f
      )
        return { id: r, kind: "removed" };
      if (T(e)) return { id: r, kind: "textless" };
      var a = o("WAWebHatchJsonReaders").readInteger(e, "seq"),
        i = o("WAWebHatchJsonReaders").readString(e, "display_text"),
        l = o("WAWebHatchJsonReaders").readObject(e, "author"),
        s = x(o("WAWebHatchJsonReaders").readString(l, "kind"));
      if (
        a == null ||
        a < 0 ||
        i == null ||
        i.trim() === "" ||
        s == null ||
        (t && s === "peer_human")
      )
        return null;
      var u = {
        author: s,
        id: r,
        occurredAtMs: o("WAWebHatchJsonReaders").readInteger(
          e,
          "occurred_at_ms",
        ),
        seq: a,
        text: i,
      };
      return {
        kind: "message",
        message: t ? babelHelpers.extends({}, u, { sender: L(l) }) : u,
      };
    }
    function L(e) {
      var t = o("WAWebHatchJsonReaders").readNonEmptyString(e, "sender_id");
      return {
        agentName: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "agent_name"),
        ),
        avatar:
          t == null
            ? null
            : o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerMuseAvatar(
                t,
                o("WAWebHatchJsonReaders").readObject(e, "avatar"),
              ),
        label: o("WAWebHatchPeerInvite").boundedHatchPeerName(
          o("WAWebHatchJsonReaders").readString(e, "label"),
        ),
        museId: t,
      };
    }
    function E(e, t) {
      var n,
        r,
        a,
        i = o("WAWebHatchJsonReaders").readTrimmedString(e, "event_name");
      if ((i !== "" ? i : t) !== g) return null;
      var l = k(e),
        s =
          (n = o("WAWebHatchJsonReaders").readInteger(e, "seq")) != null
            ? n
            : o("WAWebHatchJsonReaders").readInteger(l, "chat_event_seq");
      if (
        s == null ||
        s < 0 ||
        o("WAWebHatchJsonReaders").readString(l, "kind") !== h
      )
        return null;
      var u = o(
        "WAWebMuseAgentChatDecoder",
      ).decodeMuseAgentChatMembershipChange(I(l, "data"));
      return u == null
        ? null
        : babelHelpers.extends({}, u, {
            id:
              (r =
                (a = o("WAWebHatchJsonReaders").readNonEmptyString(
                  l,
                  "message_id",
                )) != null
                  ? a
                  : o("WAWebHatchJsonReaders").readNonEmptyString(
                      e,
                      "message_id",
                    )) != null
                ? r
                : "seq-" + s,
            occurredAtMs: o("WAWebHatchJsonReaders").readInteger(
              e,
              "occurred_at_ms",
            ),
            seq: s,
          });
    }
    function k(e) {
      return o("WAWebHatchJsonReaders").readField(e, "payload") == null
        ? e
        : I(e, "payload");
    }
    function I(t, n) {
      var r = o("WAWebHatchJsonReaders").readField(t, n);
      if (typeof r != "string") return r;
      try {
        var a = JSON.parse(r);
        return a;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "muse-agent-chat: presentation ",
                  " is not JSON",
                ])),
              n,
            )
            .sendLogs("muse-agent-chat-presentation-malformed"),
          null
        );
      }
    }
    function T(e) {
      var t;
      return (
        ((t = o("WAWebHatchJsonReaders").readString(e, "display_text")) != null
          ? t
          : ""
        ).trim() === "" &&
        o("WAWebHatchJsonReaders").readBool(e, "display_text_ready") !== !1
      );
    }
    function D(e, t) {
      return e.flatMap(function (e) {
        return e != null && e.kind === t && e.kind !== "message" ? [e.id] : [];
      });
    }
    function x(e) {
      return e === "own_agent"
        ? "own_agent"
        : e === "peer_agent"
          ? "peer_agent"
          : e === "peer_human"
            ? "peer_human"
            : null;
    }
    function $(e) {
      var t = new Map();
      for (var n of e) t.set(n.id, n);
      return Array.from(t.values()).sort(function (e, t) {
        return e.seq - t.seq || e.id.localeCompare(t.id);
      });
    }
    ((l.decodeHatchPeerConversationHistory = s),
      (l.decodeMuseAgentChatHistory = u),
      (l.decodeHatchPeerConversationEvent = c),
      (l.decodeMuseAgentChatEvent = d),
      (l.mergeHatchPeerConversationMessages = m),
      (l.mergeMuseAgentChatMemberships = p));
  },
  98,
);
