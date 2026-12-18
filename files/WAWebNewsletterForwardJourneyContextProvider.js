__d(
  "WAWebNewsletterForwardJourneyContextProvider",
  [
    "WAWebCommonMsgUtils",
    "WAWebMsgGetters",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterLoggingUtils",
    "WAWebNewsletterMetadataCollection",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      if (!e.isNewsletter() || (t != null && !c(e.user, t))) return null;
      var n = o(
        "WAWebNewsletterLoggingUtils",
      ).getChannelUserTypeFromMembershipType(
        r("WAWebNewsletterMetadataCollection").get(e),
      );
      return n == null
        ? null
        : Object.freeze({ channel_id: e.user, channel_user_type: n });
    }
    function s(e, t) {
      var n = new Set();
      for (var r of t) {
        var o = u(e.channel_id, r);
        o != null && n.add(o);
      }
      return n.size === 0 ? null : Object.freeze(Array.from(n));
    }
    function u(e, t) {
      if (!c(e, t)) return null;
      var n = t.serverId;
      return n == null ||
        n <= 0 ||
        n >= o("WAWebNewsletterDBUtils").TEMPORARY_SERVER_ID_LOWER_BOUND
        ? null
        : n;
    }
    function c(e, t) {
      var n = t.id.remote;
      return (
        n.isNewsletter() &&
        n.user === e &&
        !o("WAWebMsgGetters").getIsStatus(t) &&
        !o("WAWebCommonMsgUtils").isNotificationType(t.type, t.subtype)
      );
    }
    var d = { captureSourceContext: e, captureSelectedPostIds: s };
    l.default = d;
  },
  98,
);
