__d(
  "WAWebNewsletterMessageInsightsLogger",
  [
    "ChannelMessageInsightsFalcoEvent",
    "WALogger",
    "WAWebCommonNewsletterEnums",
    "WAWebFrontendMsgGetters",
    "WAWebGetUserMediaErrors",
    "WAWebMsgGetters",
    "WAWebNewsletterReactionCollection",
    "WAWebNewsletterReactionFrontendUtils",
    "WAWebUnifiedSession",
    "WAWebWamEnumChannelUserType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e) {
      var t = await u(e);
      r("ChannelMessageInsightsFalcoEvent").log(function () {
        return {
          event_type: "screen_open",
          entry_point: "context_menu",
          cid: e.id.remote.user,
          post_id: String(e.serverId),
          channel_user_type: d(e),
          stars_count: m(t.stars),
          reactions_count: m(t.reactions),
          forwards_count: m(t.forwards),
          views_count: m(t.views),
          unified_session_id: o(
            "WAWebUnifiedSession",
          ).UnifiedSessionManager.getSessionId(),
        };
      });
    }
    async function u(e) {
      var t,
        n,
        r,
        a = await c(e);
      return {
        views: (t = o("WAWebMsgGetters").getViewCount(e)) != null ? t : 0,
        reactions: a,
        forwards:
          (n = o("WAWebMsgGetters").getForwardsCount(e)) != null ? n : 0,
        stars: (r = o("WAWebMsgGetters").getStarsCount(e)) != null ? r : 0,
      };
    }
    async function c(t) {
      try {
        var n = await o(
          "WAWebNewsletterReactionCollection",
        ).NewsletterMessageReactionsCollection.find(t.id.toString());
        return o(
          "WAWebNewsletterReactionFrontendUtils",
        ).aggregateAndSortReactions([n]).count;
      } catch (t) {
        return t instanceof o("WAWebGetUserMediaErrors").NotFoundError
          ? 0
          : (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[newsletter-message-insights] omitting the reactions count, which could not be read",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("newsletter-message-insights-reactions-failed"),
            null);
      }
    }
    function d(e) {
      var t;
      return (function (e) {
        return e ===
          o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Owner
          ? o("WAWebWamEnumChannelUserType").CHANNEL_USER_TYPE.OWNER
          : e === o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Admin
            ? o("WAWebWamEnumChannelUserType").CHANNEL_USER_TYPE.ADMIN
            : e ===
                o("WAWebCommonNewsletterEnums").NewsletterMembershipType
                  .Subscriber
              ? o("WAWebWamEnumChannelUserType").CHANNEL_USER_TYPE.FOLLOWER
              : o("WAWebWamEnumChannelUserType").CHANNEL_USER_TYPE.GUEST;
      })(
        (t = o("WAWebFrontendMsgGetters").getChat(e).newsletterMetadata) == null
          ? void 0
          : t.membershipType,
      );
    }
    function m(e) {
      return e != null ? String(e) : void 0;
    }
    l.logNewsletterMessageInsightsOpen = s;
  },
  98,
);
