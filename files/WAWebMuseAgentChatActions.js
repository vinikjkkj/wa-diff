__d(
  "WAWebMuseAgentChatActions",
  [
    "WALogger",
    "WAWebHatchFrontendGating",
    "WAWebHatchPeerConnectionsActions",
    "WAWebHatchPeerConnectionsDecoder",
    "WAWebHatchVmRun",
    "WAWebHatchVmTransport",
    "WAWebMuseAgentChatDecoder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [255, 216, 255],
      u = 403,
      c = 404;
    function d(e) {
      var t = e.anchoredCircle;
      if (t == null) return Promise.resolve({ kind: "ok", value: null });
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(
        t.connectionId,
      );
      return n == null
        ? Promise.resolve(b("read-muse-agent-chat", "invalid_id"))
        : C("read-muse-agent-chat", async function (r) {
            var a = await r.request("GET", n, {
              responseShape: "flat-or-envelope",
            });
            if (a.kind === "Rejected" && a.statusCode === c)
              return { kind: "ok", value: null };
            if (a.kind !== "Ok")
              return b("read-muse-agent-chat", a.kind.toLowerCase());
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
    async function m(e) {
      if (!o("WAWebHatchFrontendGating").isMuseAgentChatEnabled())
        return { kind: "failed" };
      var t = await o(
        "WAWebHatchPeerConnectionsActions",
      ).readHatchPeerConnections();
      if (t.kind !== "ok") return b("find-group-muse-agent-chat", t.kind);
      var n = g(t.value, e);
      if (n == null) return { kind: "ok", value: null };
      var r = await d(n);
      return r.kind !== "ok"
        ? r
        : {
            kind: "ok",
            value:
              r.value == null
                ? null
                : { museAgentChat: r.value, connections: t.value },
          };
    }
    function p(e) {
      return C("read-muse-agent-chat-members", async function (t) {
        var n,
          r,
          a = await t.circles();
        if (a.kind !== "Ok")
          return b("read-muse-agent-chat-members", a.kind.toLowerCase());
        var i = o("WAWebMuseAgentChatDecoder").decodeMuseAgentChats(a.value);
        return i == null
          ? b("read-muse-agent-chat-members", "malformed")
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
    function _() {
      return C("read-muse-agent-chat-own-muse-id", async function (e) {
        var t,
          n = await e.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
            { responseShape: "flat-or-envelope" },
          );
        return n.kind === "Ok"
          ? {
              kind: "ok",
              value:
                (t = o(
                  "WAWebHatchPeerConnectionsDecoder",
                ).decodeHatchPeerStatus(n.value).ownMuseId) != null
                  ? t
                  : null,
            }
          : b("read-muse-agent-chat-own-muse-id", n.kind.toLowerCase());
      });
    }
    async function f(e, t) {
      var n = await C("read-muse-agent-chat-member-avatar", async function (n) {
        var r = await n.circleMemberAvatar(e, t);
        return r.kind === "Rejected" &&
          (r.statusCode === c || r.statusCode === u)
          ? { kind: "failed" }
          : r.kind !== "Ok"
            ? b("read-muse-agent-chat-member-avatar", r.kind.toLowerCase())
            : y(r.value)
              ? { kind: "ok", value: r.value }
              : b("read-muse-agent-chat-member-avatar", "not_jpeg");
      });
      return n.kind === "ok"
        ? o("WAWebHatchPeerConnectionsActions").createHatchPeerJpegObjectUrl(
            n.value,
          )
        : null;
    }
    function g(e, t) {
      var n = e.filter(function (e) {
          var n;
          return ((n = e.groupWid) == null ? void 0 : n.equals(t)) === !0;
        }),
        r = n[0];
      return h(n) ? null : r;
    }
    function h(e) {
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
    function y(e) {
      return s.every(function (t, n) {
        return e[n] === t;
      });
    }
    async function C(e, t) {
      if (!o("WAWebHatchFrontendGating").isMuseAgentChatEnabled())
        return { kind: "failed" };
      var n = await o("WAWebHatchVmRun").runWithHatchVmApi(
        o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isMuseAgentChatEnabled,
        ),
        t,
      );
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "ran" &&
          "value" in t
        ) {
          var n = t.value;
          return n;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "no_vm"
        )
          return b(e, "no_vm");
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "stale"
        )
          return { kind: "failed" };
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(n);
    }
    function b(t, n) {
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
    ((l.readMuseAgentChat = d),
      (l.findGroupMuseAgentChat = m),
      (l.readMuseAgentChatMembers = p),
      (l.readMuseAgentChatOwnMuseId = _),
      (l.readMuseAgentChatMemberAvatarUrl = f));
  },
  98,
);
