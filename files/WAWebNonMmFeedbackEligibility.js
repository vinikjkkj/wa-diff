__d(
  "WAWebNonMmFeedbackEligibility",
  [
    "WAWebBusinessHSMTypes",
    "WAWebInteractiveMessageType",
    "WAWebMsgGetters",
    "WAWebMsgType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set([
        o("WAWebBusinessHSMTypes").HSM_TAG_TYPE.UTILITY,
        o("WAWebBusinessHSMTypes").HSM_TAG_TYPE.AUTHENTICATION,
      ]),
      u = new Set([
        (e = o("WAWebMsgType")).MSG_TYPE.CHAT,
        e.MSG_TYPE.DOCUMENT,
        e.MSG_TYPE.IMAGE,
        e.MSG_TYPE.INTERACTIVE,
        e.MSG_TYPE.LOCATION,
        e.MSG_TYPE.VIDEO,
      ]);
    function c(e) {
      return (
        !o("WAWebMsgGetters").getId(e).fromMe &&
        o("WAWebMsgGetters").getIs1to1Msg(e) &&
        s.has(o("WAWebMsgGetters").getHsmTag(e)) &&
        !o("WAWebMsgGetters").getIsMarketingMessage(e) &&
        !o("WAWebMsgGetters").getIsCarouselCard(e) &&
        d(e)
      );
    }
    function d(e) {
      var t = o("WAWebMsgGetters").getType(e),
        n = o("WAWebMsgGetters").getInteractiveType(e);
      return n === r("WAWebInteractiveMessageType").CAROUSEL
        ? !1
        : o("WAWebMsgGetters").getIsFromTemplate(e)
          ? u.has(t)
          : t === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
            n === r("WAWebInteractiveMessageType").NATIVE_FLOW;
    }
    l.isEligibleNonMmFeedback = c;
  },
  98,
);
