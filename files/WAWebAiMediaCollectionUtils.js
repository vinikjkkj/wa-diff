__d(
  "WAWebAiMediaCollectionUtils",
  ["WAWebBotUtils", "WAWebMediaGatingUtils", "WAWebMsgType"],
  function (t, n, r, o, a, i, l) {
    var e = 2;
    function s(t, n) {
      if (
        n.length < e ||
        (!o("WAWebBotUtils").isMetaAiBot(t.id) &&
          !o("WAWebBotUtils").isHatchBot(t.id)) ||
        !u(n)
      )
        return !1;
      var r = o("WAWebMediaGatingUtils").getMaxNumberSelectableMedia(
        n.length,
        t.id,
        "document",
      );
      return n.length <= r;
    }
    function u(e) {
      return e.every(function (e) {
        return e.media.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT;
      });
    }
    l.shouldSendAsAiMediaCollection = s;
  },
  98,
);
