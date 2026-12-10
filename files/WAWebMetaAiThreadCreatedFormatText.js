__d(
  "WAWebMetaAiThreadCreatedFormatText",
  ["fbt", "WAWebBotGating", "WAWebFormatUnknownMsg"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.msg;
      return o("WAWebBotGating").isMetaAiThreadRenderingEnabled()
        ? s._(/*BTDS*/ "")
        : o("WAWebFormatUnknownMsg").defaultFutureproofMsgText(t);
    }
    l.default = e;
  },
  226,
);
