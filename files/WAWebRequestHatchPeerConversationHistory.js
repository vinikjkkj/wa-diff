__d(
  "WAWebRequestHatchPeerConversationHistory",
  [
    "WALogger",
    "WAWebHatchFrontendGating",
    "WAWebHatchPeerConversationDecoder",
    "WAWebHatchVmConnection",
    "WAWebHatchVmSubscription",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 50,
      c = 15e3,
      d = 404;
    function m(e, t) {
      return g(
        h(),
        function (n) {
          return n.chatHistory(e, u, t, { timeoutMs: c });
        },
        function (t) {
          return o(
            "WAWebHatchPeerConversationDecoder",
          ).decodeHatchPeerConversationHistory(t, e);
        },
        S,
      );
    }
    function p(e, t) {
      if (!o("WAWebHatchFrontendGating").isMuseAgentChatEnabled())
        return Promise.resolve({ kind: "failed" });
      var n = h();
      return g(
        function () {
          return o("WAWebHatchFrontendGating").isMuseAgentChatEnabled() && n();
        },
        function (n) {
          return n.chatHistory(e, u, t, { timeoutMs: c });
        },
        function (t) {
          return o(
            "WAWebHatchPeerConversationDecoder",
          ).decodeMuseAgentChatHistory(t, e);
        },
        R,
      );
    }
    function _(e, t, n) {
      return y(
        e,
        "peer_conversation",
        function (t) {
          return o(
            "WAWebHatchPeerConversationDecoder",
          ).decodeHatchPeerConversationEvent(t, e);
        },
        t,
        n,
        C,
      );
    }
    function f(e, t, n, a) {
      if (!o("WAWebHatchFrontendGating").isMuseAgentChatEnabled())
        return r("WAWebNoop");
      var i = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        l = !1,
        s = function () {
          ((l = !0), u());
        },
        u = y(
          e,
          "muse_agent_chat",
          function (t, n) {
            return o(
              "WAWebHatchPeerConversationDecoder",
            ).decodeMuseAgentChatEvent(t, e, n);
          },
          t,
          n,
          async function () {
            var e = await C();
            return l
              ? null
              : o("WAWebHatchFrontendGating").isMuseAgentChatEnabled() &&
                  i ===
                    o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
                ? e
                : (s(), a(), null);
          },
        );
      return s;
    }
    async function g(e, t, n, r) {
      var o = await C();
      if (!e()) return { kind: "failed" };
      if (o == null) return v(r, "no_vm");
      var a = await t(o);
      return e()
        ? (a.kind === "Failure" && a.reason !== "TIMEOUT" && (a = await t(o)),
          e() ? b(a, n, r) : { kind: "failed" })
        : { kind: "failed" };
    }
    function h() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      return function () {
        return e === o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      };
    }
    function y(e, t, n, o, a, i) {
      var l = new (r("WAWebHatchVmSubscription"))({
        connect: i,
        kind: t,
        onEvent: function (t) {
          var e = n(t.payload, t.name);
          e != null && o(e);
        },
        onResubscribed: r("WAWebNoop"),
        open: function (n, r) {
          return n.openChatSubscription(
            e,
            babelHelpers.extends({}, r, {
              onResponse: function (t) {
                (r.onResponse(t), t >= 200 && t <= 299 && a());
              },
            }),
          );
        },
      });
      return (
        l.start(),
        function () {
          return l.stop();
        }
      );
    }
    async function C() {
      var e = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
        new AbortController().signal,
      );
      return e.kind === "ready" ? e.api : null;
    }
    function b(e, t, n) {
      if (e.kind === "Rejected" && e.statusCode === d)
        return { kind: "not_found" };
      if (e.kind !== "Ok") return v(n, e.kind.toLowerCase());
      var r = t(e.value);
      return r != null ? { kind: "ok", page: r } : v(n, "malformed");
    }
    function v(e, t) {
      return (e(t), { kind: "failed" });
    }
    function S(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-peer-conversation: history read failed reason=",
              "",
            ])),
          t,
        )
        .sendLogs("hatch-peer-conversation-history-failed");
    }
    function R(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "muse-agent-chat: history read failed reason=",
              "",
            ])),
          e,
        )
        .sendLogs("muse-agent-chat-history-failed");
    }
    ((l.requestHatchPeerConversationHistory = m),
      (l.requestMuseAgentChatHistory = p),
      (l.subscribeToHatchPeerConversation = _),
      (l.subscribeToMuseAgentChat = f));
  },
  98,
);
