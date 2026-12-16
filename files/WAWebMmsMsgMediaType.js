__d(
  "WAWebMmsMsgMediaType",
  ["WAWebMmsMediaTypes", "WAWebMsgGetters", "WAWebMsgType"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("WAWebMmsMediaTypes").msgToMediaType({
        type: e.type,
        interactiveHeader: e.interactiveHeader,
        isGif: e.type === o("WAWebMsgType").MSG_TYPE.VIDEO ? e.isGif : !1,
        isNewsletter: o("WAWebMsgGetters").getIsNewsletterMsg(e.unsafe()),
        isAdsMedia: e.isAdsMedia,
      });
    }
    l.getMsgMediaType = e;
  },
  98,
);
