__d(
  "WAWebBizBroadcastForYouMessage",
  ["WAWebBizBroadcastsHomeStrings"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.text;
      return t != null && t.trim() !== ""
        ? t
        : String(o("WAWebBizBroadcastsHomeStrings").getForYouGenericMessage());
    }
    function s(e) {
      var t = e.button;
      return t == null
        ? {
            displayText: String(
              o("WAWebBizBroadcastsHomeStrings").getForYouLearnMoreLabel(),
            ),
            type: "quick_reply",
          }
        : {
            displayText: t.displayText,
            linkTrackingEnabled: !1,
            type: "cta_url",
            url: t.url,
          };
    }
    ((l.getForYouMessageText = e), (l.getForYouButtonData = s));
  },
  98,
);
