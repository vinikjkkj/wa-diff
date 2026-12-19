__d(
  "WAWebGroupMuseChatLookup",
  [
    "WACryptoSha256",
    "WAHex",
    "WAWebHatchFrontendGating",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchPeerConnectionsActions",
    "WAWebHatchPeerConnectionsDecoder",
    "WAWebHatchVmRun",
    "WAWebHatchVmTransport",
    "WAWebMuseAgentChatActions",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 100,
      s = 10,
      u = "pending",
      c = { kind: "pending" },
      d = { kind: "unavailable" },
      m = new Set();
    async function p(e, t) {
      var n = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isMuseAgentChatEnabled,
        ),
        a = function () {
          return n() && (t == null ? void 0 : t.aborted) !== !0;
        };
      if (!a()) return { kind: "failed" };
      var i = await b(a, function () {
        return r(
          "WAWebHatchLinkedStatusManager",
        ).fetchConfirmedLinkedStatusStateIfUnknown();
      });
      if (!a()) return { kind: "failed" };
      if (i === "unlinked") return { kind: "ok", value: d };
      var l = await _(e),
        s = await b(a, function () {
          return o("WAWebMuseAgentChatActions").withApi(
            "find-group-muse-chat",
            function (e) {
              return f(e, a, null, 0, []);
            },
          );
        });
      if ((s == null ? void 0 : s.kind) !== "ok") return { kind: "failed" };
      var u = s.value.filter(function (e) {
        return e.ownerGroupId === l;
      });
      return u.length > 0 ? { kind: "ok", value: g(u) } : h(l, a);
    }
    async function _(e) {
      var t = await o("WACryptoSha256").sha256(
        new TextEncoder().encode("whatsapp:" + e.toString()),
      );
      return o("WAHex").toLowerCaseHex(new Uint8Array(t));
    }
    async function f(t, n, r, a, i) {
      if (!n()) return { kind: "failed" };
      var l = await t.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTIONS(e, r),
        { responseShape: "flat-or-envelope" },
      );
      if (l.kind !== "Ok")
        return o("WAWebMuseAgentChatActions").failed(
          "find-group-muse-chat",
          l.kind.toLowerCase(),
        );
      var u = o("WAWebHatchPeerConnectionsDecoder").decodeGroupMuseDirectory(
        l.value,
      );
      if (u == null)
        return o("WAWebMuseAgentChatActions").failed(
          "find-group-muse-chat",
          "malformed",
        );
      var c = [].concat(i, u),
        d = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionsCursor(l.value);
      return d == null
        ? { kind: "ok", value: c }
        : d === r || a + 1 >= s
          ? o("WAWebMuseAgentChatActions").failed(
              "find-group-muse-chat",
              d === r ? "cursor_repeat" : "page_cap",
            )
          : f(t, n, d, a + 1, c);
    }
    function g(e) {
      var t = e[0];
      if (e.length !== 1) return d;
      if (t.status === u) return c;
      var n = t.chatSessionId,
        r = t.museId;
      return t.isActive && n != null && r != null
        ? { chatSessionId: n, kind: "history", museId: r }
        : d;
    }
    async function h(e, t) {
      var n = await b(t, function () {
        return o("WAWebHatchPeerConnectionsActions").readHatchPeerStatus(t);
      });
      if (n == null) return { kind: "failed" };
      if (n.kind !== "ok")
        return o("WAWebMuseAgentChatActions").failed(
          "find-group-muse-invite",
          "status",
        );
      if (!n.value.canAccept) return { kind: "ok", value: d };
      var r = await b(t, function () {
        return y(e, t);
      });
      return (r == null ? void 0 : r.kind) !== "ok"
        ? { kind: "failed" }
        : r.value.size > 0
          ? C(r.value, t)
          : { kind: "ok", value: d };
    }
    function y(e, t) {
      return o("WAWebMuseAgentChatActions").withApi(
        "find-group-muse-invite",
        async function (n) {
          if (!t()) return { kind: "failed" };
          var r = await n.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
            { responseShape: "flat-or-envelope" },
          );
          if (r.kind !== "Ok")
            return o("WAWebHatchPeerConnectionsActions").isUnavailableRefusal(r)
              ? { kind: "ok", value: m }
              : o("WAWebMuseAgentChatActions").failed(
                  "find-group-muse-invite",
                  r.kind.toLowerCase(),
                );
          var a = o(
            "WAWebHatchPeerConnectionsDecoder",
          ).decodeGroupMuseOpenedInviteIds(r.value, e);
          return a != null
            ? { kind: "ok", value: a }
            : o("WAWebMuseAgentChatActions").failed(
                "find-group-muse-invite",
                "malformed",
              );
        },
      );
    }
    async function C(e, t) {
      var n = await b(t, function () {
        return o("WAWebHatchPeerConnectionsActions").readHatchPeerPending(
          !0,
          t,
        );
      });
      if (n == null) return { kind: "failed" };
      var r = n.confirmations,
        a = n.requests,
        i = r.kind === "ok";
      return a.kind !== "ok" || !i
        ? o("WAWebMuseAgentChatActions").failed(
            "find-group-muse-invite",
            "pending",
          )
        : {
            kind: "ok",
            value: a.value.items.some(function (t) {
              return t.kind === "opened" && e.has(t.id);
            })
              ? c
              : d,
          };
    }
    async function b(e, t) {
      if (!e()) return null;
      var n = await t();
      return e() ? n : null;
    }
    l.findGroupMuseChat = p;
  },
  98,
);
