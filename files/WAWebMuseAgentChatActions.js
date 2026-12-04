__d(
  "WAWebMuseAgentChatActions",
  [
    "WALogger",
    "WAWebHatchFrontendGating",
    "WAWebHatchPeerConnectionsActions",
    "WAWebHatchPeerConnectionsDecoder",
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
    "WAWebMuseAgentChatDecoder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 131072,
      u = [255, 216, 255],
      c = 403,
      d = 404;
    function m(e) {
      var t = e.anchoredCircle;
      if (t == null) return Promise.resolve({ kind: "ok", value: null });
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(
        t.connectionId,
      );
      return n == null
        ? Promise.resolve(C("read-muse-agent-chat", "invalid_id"))
        : y("read-muse-agent-chat", async function (r) {
            var a = await r.request("GET", n, {
              responseShape: "flat-or-envelope",
            });
            if (a.kind === "Rejected" && a.statusCode === d)
              return { kind: "ok", value: null };
            if (a.kind !== "Ok")
              return C("read-muse-agent-chat", a.kind.toLowerCase());
            var i = o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeMuseAgentChatDetail(a.value),
              l = i == null ? void 0 : i.chatSessionId;
            return {
              kind: "ok",
              value:
                i != null &&
                l != null &&
                i.museAgentChatEntry.circleId === t.circleId &&
                i.museAgentChatEntry.groupConnectionId === e.connectionId
                  ? {
                      chatSessionId: l,
                      circleId: i.museAgentChatEntry.circleId,
                    }
                  : null,
            };
          });
    }
    async function p(e) {
      if (!o("WAWebHatchFrontendGating").isMuseAgentChatEnabled())
        return { kind: "failed" };
      var t = await o(
        "WAWebHatchPeerConnectionsActions",
      ).readHatchPeerConnections();
      if (t.kind !== "ok") return C("find-group-muse-agent-chat", t.kind);
      var n = t.value.filter(function (t) {
          var n;
          return ((n = t.groupWid) == null ? void 0 : n.equals(e)) === !0;
        }),
        r = n[0];
      if (r == null || g(n)) return { kind: "ok", value: null };
      var a = await m(r);
      return a.kind !== "ok"
        ? a
        : {
            kind: "ok",
            value:
              a.value == null
                ? null
                : { museAgentChat: a.value, connections: t.value },
          };
    }
    function _(e) {
      return y("read-muse-agent-chat-members", async function (t) {
        var n,
          r,
          a = await t.circles();
        if (a.kind !== "Ok")
          return C("read-muse-agent-chat-members", a.kind.toLowerCase());
        var i = o("WAWebMuseAgentChatDecoder").decodeMuseAgentChats(a.value);
        return i == null
          ? C("read-muse-agent-chat-members", "malformed")
          : {
              kind: "ok",
              value:
                (n =
                  (r = i.find(function (t) {
                    return t.circleId === e;
                  })) == null
                    ? void 0
                    : r.members) != null
                  ? n
                  : null,
            };
      });
    }
    async function f(e, t) {
      var n = await y("read-muse-agent-chat-member-avatar", async function (n) {
        var r = await n.circleMemberAvatar(e, t);
        return r.kind === "Rejected" &&
          (r.statusCode === d || r.statusCode === c)
          ? { kind: "failed" }
          : r.kind !== "Ok"
            ? C("read-muse-agent-chat-member-avatar", r.kind.toLowerCase())
            : h(r.value)
              ? { kind: "ok", value: r.value }
              : C("read-muse-agent-chat-member-avatar", "not_jpeg");
      });
      return n.kind === "ok"
        ? URL.createObjectURL(new Blob([n.value], { type: "image/jpeg" }))
        : null;
    }
    function g(e) {
      return (
        new Set(
          e.map(function (e) {
            var t, n;
            return (t = (n = e.anchoredCircle) == null ? void 0 : n.circleId) !=
              null
              ? t
              : null;
          }),
        ).size > 1
      );
    }
    function h(e) {
      return (
        e.byteLength <= s &&
        u.every(function (t, n) {
          return e[n] === t;
        })
      );
    }
    async function y(e, t) {
      if (!o("WAWebHatchFrontendGating").isMuseAgentChatEnabled())
        return { kind: "failed" };
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        r = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        ),
        a = function () {
          return (
            o("WAWebHatchFrontendGating").isMuseAgentChatEnabled() &&
            n === o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
          );
        };
      if (!a()) return { kind: "failed" };
      if (r.kind !== "ready") return C(e, "no_vm");
      var i = await t(r.api);
      return a() ? i : { kind: "failed" };
    }
    function C(t, n) {
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "muse-agent-chat: ",
                " failed reason=",
                "",
              ])),
            t,
            n,
          )
          .sendLogs("muse-agent-chat-failed"),
        { kind: "failed" }
      );
    }
    ((l.readMuseAgentChat = m),
      (l.findGroupMuseAgentChat = p),
      (l.readMuseAgentChatMembers = _),
      (l.readMuseAgentChatMemberAvatarUrl = f));
  },
  98,
);
