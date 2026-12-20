__d(
  "WAWebHatchLoggingOrigin",
  ["WAWebBotLoggingUtils", "WAWebBotUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e === void 0 ? {} : e,
        n = t.botEntryPointOverride,
        r = t.chat;
      return o("WAWebBotLoggingUtils").getRawBotEntryPointForChat({
        botEntryPointOverride: n,
        chat: r != null ? r : { chatId: o("WAWebBotUtils").HATCH_BOT_FBID_WID },
      });
    }
    l.getRawBotEntryPoint = e;
  },
  98,
);
