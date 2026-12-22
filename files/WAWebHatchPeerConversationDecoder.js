__d(
  "WAWebHatchPeerConversationDecoder",
  [
    "WALogger",
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerConnectionsDecoder",
    "WAWebHatchPeerHistoryFiles",
    "WAWebHatchPeerInvite",
    "WAWebMuseAgentChatDecoder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t, n) {
      n === void 0 && (n = !1);
      var r = o("WAWebHatchJsonReaders").readArray(e, "chat_events"),
        a = o("WAWebHatchJsonReaders").readString(e, "chat_id");
      return r == null || (a != null && a !== t)
        ? null
        : C(
            e,
            r,
            r.map(function (e) {
              return E(L(e, !1), e, t, n);
            }),
          );
    }
    function u(e, t) {
      var n = o("WAWebHatchJsonReaders").readArray(e, "chat_events");
      if (
        n == null ||
        R(e, t) ||
        n.some(function (e) {
          return R(e, t);
        })
      )
        return null;
      var r = n
        .map(function (e) {
          return x(e, null);
        })
        .filter(Boolean);
      return {
        hostRowSeqs: r.flatMap(function (e) {
          return e.kind === "host_row" ? [e.seq] : [];
        }),
        memberships: A(
          r.flatMap(function (e) {
            return e.kind === "membership" ? [e.row] : [];
          }),
        ),
        page: C(
          e,
          n,
          n.map(function (e) {
            return L(e, !0);
          }),
        ),
      };
    }
    function c(e, t) {
      var n = b(e, t),
        r = n == null ? null : L(n, !1);
      return (r == null ? void 0 : r.kind) === "textless" ? null : r;
    }
    function d(e, t, n) {
      var r;
      if (n === h) return { kind: "status_changed" };
      var o = v(e, t);
      if (o == null) return null;
      var a = x(o, n);
      if (a != null) return a;
      var i = L(o, !0);
      return (i == null ? void 0 : i.kind) === "message" &&
        i.message.author === "peer_agent" &&
        ((r = i.message.sender) == null ? void 0 : r.agentName) == null
        ? { kind: "unnamed_message", message: T(i.message) }
        : (i == null ? void 0 : i.kind) === "textless"
          ? null
          : i;
    }
    function m(e, t) {
      if (t.length === 0) return e;
      var n = new Map(
        e.map(function (e) {
          return [e.id, e];
        }),
      );
      return A(
        [].concat(
          e,
          t.map(function (e) {
            var t = n.get(e.id);
            return k(D(e, t == null ? void 0 : t.sender), t);
          }),
        ),
      );
    }
    function p(e, t) {
      if (t.length === 0) return e;
      var n = new Set(
        t.map(function (e) {
          return e.seq;
        }),
      );
      return A(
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
      h = "peer.status_changed",
      y = "circle_membership";
    function C(e, t, n) {
      var r = t.flatMap(function (e) {
        var t = o("WAWebHatchJsonReaders").readInteger(e, "seq");
        return t != null && t >= 0 ? [t] : [];
      });
      return {
        hasMore: o("WAWebHatchJsonReaders").readField(e, "has_more") === !0,
        messages: A(
          n.flatMap(function (e) {
            return (e == null ? void 0 : e.kind) === "message"
              ? [e.message]
              : [];
          }),
        ),
        oldestSeq: r.length > 0 ? Math.min.apply(Math, r) : null,
        removedIds: M(n, "removed"),
        textlessIds: M(n, "textless"),
      };
    }
    function b(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readObject(e, "chat_event"),
        a = o("WAWebHatchJsonReaders").isObject(r) ? r : e,
        i =
          (n = o("WAWebHatchJsonReaders").readString(a, "chat_id")) != null
            ? n
            : o("WAWebHatchJsonReaders").readString(e, "chat_id");
      return i != null && i !== t ? null : a;
    }
    function v(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(e, "chat_event"),
        r = o("WAWebHatchJsonReaders").isObject(n) ? n : e;
      return S(r, t) && S(e, t) ? r : null;
    }
    function S(e, t) {
      return (
        o("WAWebHatchJsonReaders").readField(e, "chat_id") === void 0 ||
        o("WAWebHatchJsonReaders").readTrimmedString(e, "chat_id") === t
      );
    }
    function R(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "chat_id");
      return (
        n != null &&
        !(typeof n == "string" && o("WAWebHatchJsonReaders").isBlankText(n)) &&
        n !== t
      );
    }
    function L(e, t) {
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
      if (N(e)) return { id: r, kind: "textless" };
      var a = o("WAWebHatchJsonReaders").readInteger(e, "seq"),
        i = o("WAWebHatchJsonReaders").readString(e, "display_text"),
        l = o("WAWebHatchJsonReaders").readObject(e, "author"),
        s = w(o("WAWebHatchJsonReaders").readString(l, "kind"));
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
        message: t ? babelHelpers.extends({}, u, { sender: I(l) }) : u,
      };
    }
    function E(e, t, n, r) {
      return r && (e == null ? void 0 : e.kind) === "message"
        ? {
            kind: "message",
            message: babelHelpers.extends({}, e.message, {
              files: o(
                "WAWebHatchPeerHistoryFiles",
              ).decodeHatchPeerHistoryFiles(t, n),
            }),
          }
        : e;
    }
    function k(e, t) {
      return e.files == null &&
        (t == null ? void 0 : t.files) != null &&
        t.text === e.text
        ? babelHelpers.extends({}, e, { files: t.files })
        : e;
    }
    function I(e) {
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
    function T(e) {
      var t = e.sender;
      return t == null
        ? e
        : babelHelpers.extends({}, e, {
            sender: babelHelpers.extends({}, t, { label: null }),
          });
    }
    function D(e, t) {
      var n = e.sender;
      return t == null ||
        n == null ||
        e.author !== "peer_agent" ||
        n.agentName != null ||
        n.label != null
        ? e
        : babelHelpers.extends({}, e, {
            sender: babelHelpers.extends({}, n, {
              agentName: t.agentName,
              label: t.label,
            }),
          });
    }
    function x(e, t) {
      var n,
        r,
        a,
        i = o("WAWebHatchJsonReaders").readTrimmedString(e, "event_name");
      if ((i !== "" ? i : t) !== g) return null;
      var l = $(e),
        s =
          (n = o("WAWebHatchJsonReaders").readInteger(e, "seq")) != null
            ? n
            : o("WAWebHatchJsonReaders").readInteger(l, "chat_event_seq");
      if (
        s == null ||
        s < 0 ||
        o("WAWebHatchJsonReaders").readString(l, "kind") !== y
      )
        return null;
      var u = P(l, "data");
      if (o("WAWebMuseAgentChatDecoder").isMuseAgentChatHostChange(u))
        return { kind: "host_row", seq: s };
      var c = o(
        "WAWebMuseAgentChatDecoder",
      ).decodeMuseAgentChatMembershipChange(u);
      return c == null
        ? null
        : {
            kind: "membership",
            row: babelHelpers.extends({}, c, {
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
            }),
          };
    }
    function $(e) {
      return o("WAWebHatchJsonReaders").readField(e, "payload") == null
        ? e
        : P(e, "payload");
    }
    function P(t, n) {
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
    function N(e) {
      var t;
      return (
        ((t = o("WAWebHatchJsonReaders").readString(e, "display_text")) != null
          ? t
          : ""
        ).trim() === "" &&
        o("WAWebHatchJsonReaders").readBool(e, "display_text_ready") !== !1
      );
    }
    function M(e, t) {
      return e.flatMap(function (e) {
        return e != null && e.kind === t && e.kind !== "message" ? [e.id] : [];
      });
    }
    function w(e) {
      return e === "own_agent"
        ? "own_agent"
        : e === "peer_agent"
          ? "peer_agent"
          : e === "peer_human"
            ? "peer_human"
            : null;
    }
    function A(e) {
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
