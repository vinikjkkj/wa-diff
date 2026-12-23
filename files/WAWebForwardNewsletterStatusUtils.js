__d(
  "WAWebForwardNewsletterStatusUtils",
  [
    "WAWebABProps",
    "WAWebForwardedBotMessageUtils",
    "WAWebMsgActionCapability",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterStatusPostingUtils",
    "WAWebSpoilerGating",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      o("WAWebMsgType").MSG_TYPE.CHAT,
      o("WAWebMsgType").MSG_TYPE.IMAGE,
      o("WAWebMsgType").MSG_TYPE.VIDEO,
    ]);
    function s(e) {
      if (e.length === 0 || !e.every(u)) return [];
      var t = o(
        "WAWebNewsletterStatusPostingUtils",
      ).getStatusPostableNewsletters();
      return t.length === 0 ||
        !o("WAWebABProps").getABPropConfigValue(
          "channel_status_forwarding_enabled",
        )
        ? []
        : t;
    }
    function u(e) {
      return (
        d(e) &&
        p(e) &&
        o("WAWebMsgActionCapability").canForwardMsg(e) &&
        (o("WAWebMsgCollection").MsgCollection.get(e.id) != null ||
          o("WAWebMsgGetters").getIsEphemeral(e)) &&
        _(e)
      );
    }
    function c(e) {
      var t = e.appendedText,
        n = e.includeCaption,
        r = e.msgs,
        o = g(t) ? null : t;
      return f(r, n)
        ? {
            appendedTextAsCaption: o,
            appendedTextStatus: null,
            statusCount: r.length,
          }
        : {
            appendedTextAsCaption: null,
            appendedTextStatus: o,
            statusCount: r.length + (o != null ? 1 : 0),
          };
    }
    function d(e) {
      return (
        m(e) &&
        !o("WAWebMsgGetters").isStatusWithMusic(e) &&
        !o("WAWebForwardedBotMessageUtils").isMaskedForwardedBotCopy(e) &&
        (!o("WAWebMsgGetters").getIsSpoiler(e) ||
          o("WAWebSpoilerGating").isStatusSpoilerSenderEnabled())
      );
    }
    function m(t) {
      return e.has(t.type) && !o("WAWebMsgGetters").getIsViewOncePlaceholder(t);
    }
    function p(e) {
      var t = e.id.remote;
      return (
        !r("WAWebWid").isPSA(t) &&
        !t.isStatus() &&
        !o("WAWebMsgGetters").getHasOriginatedFromNewsletter(e)
      );
    }
    function _(e) {
      var t;
      return (
        e.mentionedJidList.length === 0 &&
        e.groupMentions.length === 0 &&
        ((t = e.nonJidMentions) != null ? t : 0) === 0
      );
    }
    function f(e, t) {
      var n = e[0];
      return (
        e.length === 1 &&
        (n == null ? void 0 : n.type) !== o("WAWebMsgType").MSG_TYPE.CHAT &&
        (!t || (n == null ? void 0 : n.caption) == null)
      );
    }
    function g(e) {
      var t;
      return ((t = e == null ? void 0 : e.trim().length) != null ? t : 0) === 0;
    }
    ((l.getForwardNewsletterStatusDestinations = s),
      (l.canForwardMsgToNewsletterStatus = u),
      (l.planChannelStatusPosts = c));
  },
  98,
);
