__d(
  "WAWebAgentSmbOffboardingBridgeApi",
  ["WAWebChatCollection", "WAWebChatGetters", "WAWebChatGroupUtils"],
  function (t, n, r, o, a, i, l) {
    var e = {
      agentSmbOffboardingStateCleared: function () {
        o("WAWebChatCollection").ChatCollection.forEach(function (e) {
          if (o("WAWebChatGetters").getIsUser(e)) {
            var t = e.canSend;
            (o("WAWebChatGroupUtils").updateCanSend(e),
              e.canSend === t && e.trigger("change:canSend", e, e.canSend, t));
          }
        });
      },
    };
    l.AgentSmbOffboardingBridgeApi = e;
  },
  98,
);
