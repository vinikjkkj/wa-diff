__d(
  "WAWebHatchComposerNoticeSubscriptions",
  [
    "WAWebBotUtils",
    "WAWebChatGroupUtils",
    "WAWebHatchFirstFeatureListWait",
    "WAWebHatchFrontendGating",
    "WAWebHatchReadOnlyNotice",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.chat,
        n = e.onChange;
      if (o("WAWebBotUtils").isHatchBot(t.id)) {
        var a = o("WAWebHatchReadOnlyNotice").subscribeToHatchReadOnly(n);
        t.contact.on("change:privacyMode", n);
        var i = r("WAWebNoop");
        if (o("WAWebHatchFrontendGating").isConsumerHatchChat(t.id)) {
          var l = function () {
            (o("WAWebChatGroupUtils").updateCanSend(t), n());
          };
          ((i = o(
            "WAWebHatchFirstFeatureListWait",
          ).subscribeToHatchFirstFeatureList(l)),
            o(
              "WAWebHatchFirstFeatureListWait",
            ).getHatchFirstFeatureListPhase() !== "waiting" && l());
        }
        return function () {
          (a(), t.contact.off("change:privacyMode", n), i());
        };
      }
    }
    l.subscribeToHatchComposerNotice = e;
  },
  98,
);
