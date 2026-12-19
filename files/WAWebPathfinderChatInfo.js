__d(
  "WAWebPathfinderChatInfo",
  [
    "WAWebBotUtils",
    "WAWebChatCollection",
    "WAWebGroupMemberCount",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
    "WAWebNewsletterCollection",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e === "chat" || e === "channel-thread";
    }
    function s(t, n, r) {
      var a, i;
      if ((r === void 0 && (r = !1), !!e(t))) {
        var l = u(t, n);
        if (l != null) {
          var s = l.groupMetadata;
          return d(
            {
              id: l.id,
              unreadCount: l.unreadCount,
              groupSize: o("WAWebGroupMemberCount").countGroupMembers(
                s == null ? void 0 : s.size,
                (a =
                  s == null || (i = s.participants) == null
                    ? void 0
                    : i.length) != null
                  ? a
                  : 0,
              ),
              groupType: c(s),
              isMetaAiThread: o("WAWebBotUtils").isMetaAiBot(l.id),
            },
            r,
          );
        }
      }
    }
    function u(e, t) {
      return e === "channel-thread"
        ? t == null
          ? null
          : r("WAWebNewsletterCollection").get(t)
        : e === "chat"
          ? o("WAWebChatCollection").ChatCollection.getActive()
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function c(e) {
      return e == null || e.creation == null
        ? null
        : o("WAWebGroupMetadataGetters").getGroupType(e);
    }
    function d(e, t) {
      t === void 0 && (t = !1);
      var n = e.isMetaAiThread ? "true" : "false",
        r = t
          ? { chat_is_meta_ai_thread: n }
          : {
              chat_has_unread_messages: String(e.unreadCount > 0),
              chat_is_meta_ai_thread: n,
            },
        o = m(e.id, e.isMetaAiThread);
      (o != null && (r.chat_type = o),
        o === "group" &&
          e.groupSize > 0 &&
          (r.chat_group_size = String(e.groupSize)),
        o === "group" &&
          e.groupType != null &&
          (r.chat_group_type = p(e.groupType)));
      var a = _(e.id);
      return (a != null && (r.ai_bot_type = a), r);
    }
    function m(e, t) {
      return r("WAWebWid").isGroup(e)
        ? "group"
        : e.isBroadcastList()
          ? "broadcast"
          : r("WAWebWid").isNewsletter(e)
            ? "channel"
            : t
              ? "meta_ai"
              : r("WAWebWid").isStatus(e)
                ? "status"
                : r("WAWebWid").isUser(e)
                  ? "individual"
                  : null;
    }
    function p(e) {
      return e === o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
        ? "default_subgroup"
        : e === o("WAWebGroupType").GroupType.LINKED_SUBGROUP ||
            e === o("WAWebGroupType").GroupType.LINKED_GENERAL_GROUP
          ? "subgroup"
          : e === o("WAWebGroupType").GroupType.DEFAULT ||
              e === o("WAWebGroupType").GroupType.COMMUNITY
            ? "group"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function _(e) {
      return o("WAWebBotUtils").isMetaAiBot(e) ||
        o("WAWebBotUtils").isBusinessAssistantBot(e) ||
        e.isAiHub()
        ? "meta_ai"
        : e.isBot()
          ? "other_bot"
          : null;
    }
    ((l.getActiveChatInfoMetadata = s), (l.buildChatInfoMetadata = d));
  },
  98,
);
