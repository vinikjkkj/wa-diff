__d(
  "WAWebRequestHatchPeerConversationHistory",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebHatchFrontendGating",
    "WAWebHatchPeerConversationDecoder",
    "WAWebHatchVmConnection",
    "WAWebHatchVmRun",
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
    function m(e, t, n) {
      return (
        n === void 0 && (n = !1),
        g(
          o("WAWebHatchVmRun").createHatchVmCurrentCheck(
            o("WAWebBoolFunc").returnTrue,
          ),
          function (n) {
            return n.chatHistory(e, u, t, { timeoutMs: c });
          },
          function (t) {
            return o(
              "WAWebHatchPeerConversationDecoder",
            ).decodeHatchPeerConversationHistory(t, e, n);
          },
          v,
        )
      );
    }
    function p(e, t) {
      return o("WAWebHatchFrontendGating").isMuseAgentChatEnabled()
        ? g(
            o("WAWebHatchVmRun").createHatchVmCurrentCheck(
              o("WAWebHatchFrontendGating").isMuseAgentChatEnabled,
            ),
            function (n) {
              return n.chatHistory(e, u, t, { timeoutMs: c });
            },
            function (t) {
              return o(
                "WAWebHatchPeerConversationDecoder",
              ).decodeMuseAgentChatHistory(t, e);
            },
            S,
          )
        : Promise.resolve({ kind: "failed" });
    }
    function _(e, t, n) {
      return h(
        e,
        "peer_conversation",
        function (t) {
          return o(
            "WAWebHatchPeerConversationDecoder",
          ).decodeHatchPeerConversationEvent(t, e);
        },
        t,
        n,
        y,
      );
    }
    function f(e, t, n, a) {
      if (!o("WAWebHatchFrontendGating").isMuseAgentChatEnabled())
        return r("WAWebNoop");
      var i = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isMuseAgentChatEnabled,
        ),
        l = !1,
        s = function () {
          ((l = !0), c());
        },
        u = function () {
          return (s(), a(), null);
        },
        c = h(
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
            if (!i()) return u();
            var e = await y();
            return l ? null : i() ? e : u();
          },
        );
      return s;
    }
    async function g(e, t, n, r) {
      var a = await o("WAWebHatchVmRun").runWithHatchVmApi(
        e,
        async function (n) {
          var r = await t(n);
          return e()
            ? r.kind === "Failure" && r.reason !== "TIMEOUT"
              ? t(n)
              : r
            : null;
        },
      );
      return a.kind === "no_vm"
        ? b(r, "no_vm")
        : a.kind === "ran" && a.value != null
          ? C(a.value, n, r)
          : { kind: "failed" };
    }
    function h(e, t, n, o, a, i) {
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
              onResponse: function (t, n) {
                (r.onResponse(t, n), t >= 200 && t <= 299 && a());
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
    async function y() {
      var e = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
        new AbortController().signal,
      );
      return e.kind === "ready" ? e.api : null;
    }
    function C(e, t, n) {
      if (e.kind === "Rejected" && e.statusCode === d)
        return { kind: "not_found" };
      if (e.kind !== "Ok") return b(n, e.kind.toLowerCase());
      var r = t(e.value);
      return r != null ? { kind: "ok", page: r } : b(n, "malformed");
    }
    function b(e, t) {
      return (e(t), { kind: "failed" });
    }
    function v(t) {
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
    function S(e) {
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
