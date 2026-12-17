__d(
  "WAWebBotLoggingUtils",
  [
    "WALogger",
    "WAWebBotJourneyLogger",
    "WAWebBotUtils",
    "WAWebChatEntryPoint",
    "WAWebProtobufsAICommon.pb",
    "WAWebWamEnumBotEntryPointType",
    "WAWebWamEnumChatFilterActionTypes",
    "WAWebWamEnumMetaAiActionEntryPoint",
    "WAWebWamEnumThreadActionTypes",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d;
    function m(t) {
      e: {
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.CHAT_LIST
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.CHATLIST;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .AI_CHAT_SHORTCUT
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.FAVICON;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .AI_WEB_INTRO_PANEL
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .WEB_INTRO_PANEL;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.AI_NULL_STATE
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .AISEARCH_NULL_STATE_SUGGESTION;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .AI_SEARCH_CHATS_LIST
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .AISEARCH_TYPE_AHEAD_SUGGESTION;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .AI_WEB_NAVIGATION_BAR
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .WEB_NAVIGATION_BAR;
        if (
          t === o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.FORWARD
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .META_AI_FORWARD;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .ASK_META_AI_CONTEXT_MENU
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .ASK_META_AI_CONTEXT_MENU;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .DEEPLINK_USER_SHARED
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.DEEPLINK;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.NOTIFICATION
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .NOTIFICATION;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.CHAT_INFO_PAGE
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .PROFILE_MESSAGE_BUTTON;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .INVOKE_META_AI_1ON1
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .INVOKE_META_AI_1ON1;
        if (
          t ===
          o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .INVOKE_META_AI_GROUP
        )
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
            .INVOKE_META_AI_GROUP;
        if (t === o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.FAB)
          return o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.FAVICON;
        {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Encountered unexpected bot entry point: ",
                  "",
                ])),
              t,
            )
            .tags("bot-logging")
            .sendLogs("Unexpected bot entry point in bot metrics logging");
          return;
        }
      }
    }
    function p(e) {
      e: return e === o("WAWebChatEntryPoint").ChatEntryPoint.Chatlist ||
        e === o("WAWebChatEntryPoint").ChatEntryPoint.ChatlistAiHandoffFilter ||
        e ===
          o("WAWebChatEntryPoint").ChatEntryPoint.ChatlistAiRespondingFilter ||
        e === o("WAWebChatEntryPoint").ChatEntryPoint.ListDetails ||
        e === o("WAWebChatEntryPoint").ChatEntryPoint.ChatsTab
        ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.CHATLIST
        : e === o("WAWebChatEntryPoint").ChatEntryPoint.BotChatListShortcut
          ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.FAVICON
          : e === o("WAWebChatEntryPoint").ChatEntryPoint.MetaAIIntroPanel
            ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                .WEB_INTRO_PANEL
            : e ===
                o("WAWebChatEntryPoint").ChatEntryPoint.MetaAISearchAskButton
              ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                  .AISEARCH_TYPE_AHEAD_PAPER_PLANE
              : e ===
                  o("WAWebChatEntryPoint").ChatEntryPoint.MetaAINavigationBar
                ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                    .WEB_NAVIGATION_BAR
                : e === o("WAWebChatEntryPoint").ChatEntryPoint.MetaAIForward ||
                    e ===
                      o("WAWebChatEntryPoint").ChatEntryPoint
                        .ForwardedAiBotMessage ||
                    e === o("WAWebChatEntryPoint").ChatEntryPoint.Forward
                  ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                      .META_AI_FORWARD
                  : e === o("WAWebChatEntryPoint").ChatEntryPoint.AskMetaAI
                    ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                        .ASK_META_AI_CONTEXT_MENU
                    : e ===
                        o("WAWebChatEntryPoint").ChatEntryPoint.AskMetaAI1on1
                      ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                          .ASK_META_AI_CONTEXT_MENU_1ON1
                      : e ===
                          o("WAWebChatEntryPoint").ChatEntryPoint.AskMetaAIGroup
                        ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                            .ASK_META_AI_CONTEXT_MENU_GROUP
                        : e ===
                            o("WAWebChatEntryPoint").ChatEntryPoint
                              .DirectMessage
                          ? o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                              .FAVICON
                          : e ===
                              o("WAWebChatEntryPoint").ChatEntryPoint.Mention
                            ? o("WAWebProtobufsAICommon.pb")
                                .BotMetricsEntryPoint.INVOKE_META_AI_1ON1
                            : e ===
                                o("WAWebChatEntryPoint").ChatEntryPoint
                                  .ContactInfo
                              ? o("WAWebProtobufsAICommon.pb")
                                  .BotMetricsEntryPoint.PROFILE_MESSAGE_BUTTON
                              : e ===
                                  o("WAWebChatEntryPoint").ChatEntryPoint
                                    .PrivateReply
                                ? o("WAWebProtobufsAICommon.pb")
                                    .BotMetricsEntryPoint.INVOKE_META_AI_GROUP
                                : e ===
                                    o("WAWebChatEntryPoint").ChatEntryPoint
                                      .Deeplink
                                  ? o("WAWebProtobufsAICommon.pb")
                                      .BotMetricsEntryPoint.DEEPLINK
                                  : e ===
                                      o("WAWebChatEntryPoint").ChatEntryPoint
                                        .Notification
                                    ? o("WAWebProtobufsAICommon.pb")
                                        .BotMetricsEntryPoint.NOTIFICATION
                                    : void 0;
    }
    function _(e) {
      return e === o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.FAVICON
        ? "favicon"
        : e === o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.CHATLIST
          ? "chat_list"
          : e ===
              o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                .AISEARCH_NULL_STATE_SUGGESTION
            ? "nullstate_suggestion"
            : e ===
                o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                  .AISEARCH_TYPE_AHEAD_SUGGESTION
              ? "typeahead_suggestion"
              : e ===
                  o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                    .AISEARCH_TYPE_AHEAD_PAPER_PLANE
                ? "typeahead_paper_plane"
                : e ===
                    o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.DEEPLINK
                  ? "deeplink"
                  : e ===
                      o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                        .NOTIFICATION
                    ? "notification"
                    : e ===
                        o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                          .AI_TAB
                      ? "ai_tab"
                      : e ===
                          o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                            .ASK_META_AI_CONTEXT_MENU
                        ? "ask_meta_ai_context_menu"
                        : e ===
                            o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint
                              .ASK_META_AI_CONTEXT_MENU_1ON1
                          ? "ask_meta_ai_context_menu_1on1"
                          : e ===
                              o("WAWebProtobufsAICommon.pb")
                                .BotMetricsEntryPoint
                                .ASK_META_AI_CONTEXT_MENU_GROUP
                            ? "ask_meta_ai_context_menu_group"
                            : e ===
                                o("WAWebProtobufsAICommon.pb")
                                  .BotMetricsEntryPoint.INVOKE_META_AI_1ON1
                              ? "invoke_meta_ai_1on1"
                              : e ===
                                  o("WAWebProtobufsAICommon.pb")
                                    .BotMetricsEntryPoint.INVOKE_META_AI_GROUP
                                ? "invoke_meta_ai_group"
                                : e ===
                                    o("WAWebProtobufsAICommon.pb")
                                      .BotMetricsEntryPoint.META_AI_FORWARD
                                  ? "meta_ai_forward"
                                  : e ===
                                      o("WAWebProtobufsAICommon.pb")
                                        .BotMetricsEntryPoint.WEB_INTRO_PANEL
                                    ? "web_intro_panel"
                                    : e ===
                                        o("WAWebProtobufsAICommon.pb")
                                          .BotMetricsEntryPoint
                                          .WEB_NAVIGATION_BAR
                                      ? "web_navigation_bar"
                                      : e ===
                                          o("WAWebProtobufsAICommon.pb")
                                            .BotMetricsEntryPoint
                                            .PROFILE_MESSAGE_BUTTON
                                        ? "profile_message_button"
                                        : e ===
                                            o("WAWebProtobufsAICommon.pb")
                                              .BotMetricsEntryPoint.GROUP_MEMBER
                                          ? "group_member"
                                          : e ===
                                              o("WAWebProtobufsAICommon.pb")
                                                .BotMetricsEntryPoint
                                                .MESSAGE_QUICK_ACTION_1_ON_1_CHAT
                                            ? "message_quick_action_1_on_1_chat"
                                            : e ===
                                                o("WAWebProtobufsAICommon.pb")
                                                  .BotMetricsEntryPoint
                                                  .ASK_META_AI_MEDIA_VIEWER_1ON1
                                              ? "ask_meta_ai_media_viewer_1on1"
                                              : e ===
                                                  o("WAWebProtobufsAICommon.pb")
                                                    .BotMetricsEntryPoint
                                                    .ATTACHMENT_TRAY_1_ON_1_CHAT
                                                ? "attachment_tray_1_on_1_chat"
                                                : e ===
                                                    o(
                                                      "WAWebProtobufsAICommon.pb",
                                                    ).BotMetricsEntryPoint
                                                      .MEDIA_PICKER_1_ON_1_CHAT
                                                  ? "media_picker_1_on_1_chat"
                                                  : null;
    }
    function f(e) {
      var t = g(e);
      return t === "not_a_new_entry" ? void 0 : t;
    }
    function g(e) {
      e: {
        if (
          e === o("WAWebChatEntryPoint").ChatEntryPoint.Chatlist ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.ChatlistAiHandoffFilter ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint
              .ChatlistAiRespondingFilter ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.ListDetails
        )
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .CHAT_LIST;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.BotChatListShortcut)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .AI_CHAT_SHORTCUT;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.MetaAIIntroPanel)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .AI_WEB_INTRO_PANEL;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.MetaAISearchAskButton)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .AI_SEARCH_CHATS_LIST;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.MetaAINavigationBar)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .AI_WEB_NAVIGATION_BAR;
        if (
          e === o("WAWebChatEntryPoint").ChatEntryPoint.MetaAIForward ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.ForwardedAiBotMessage ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.Forward
        )
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .FORWARD;
        if (
          e === o("WAWebChatEntryPoint").ChatEntryPoint.AskMetaAI ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.AskMetaAI1on1 ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.AskMetaAIGroup
        )
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .ASK_META_AI_CONTEXT_MENU;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.Mention)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.INVOKE;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.ContactInfo)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .CHAT_INFO_PAGE;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.DirectMessage)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.FAB;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.PrivateReply)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .INVOKE_META_AI_GROUP;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.Deeplink)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .DEEPLINK_USER_SHARED;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.Notification)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .NOTIFICATION;
        if (e === o("WAWebChatEntryPoint").ChatEntryPoint.ChatsTab)
          return o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE
            .CHAT_LIST;
        if (
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.MetaAINewThreadCreation ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.MetaAIThreadList
        ) {
          return (
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[threading] ",
                    " - use original entry point",
                  ])),
                e,
              )
              .tags("bot-logging")
              .sendLogs("Unexpected entry point in bot chat logging"),
            "not_a_new_entry"
          );
          break e;
        }
        if (
          e === o("WAWebChatEntryPoint").ChatEntryPoint.InChatJumpToBottom ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.InChatLoadAroundFallback ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.InChatJumpBackToContext ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.InChatJumpToMention ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.InChatDatePicker ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.InChatQuestionReply ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.InChatMessageEditComplete ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.InChatPollNotification ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.InChatScrollBoundary ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.InChatReactionMediaThumb
        )
          return "not_a_new_entry";
        if (
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterIntegrity ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterChatlist ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterDirectory ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterDirectorySearch ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint
              .NewsletterDirectoryCategory ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint
              .NewsletterDirectoryCategorySearch ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.NewsLetterRecommendation ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterUpdatesTab ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint
              .NewsletterUpdatesTabSearch ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterCreationFlow ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint
              .NewsletterAdminInviteAcceptModal ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterPostLinkCard ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterLinkCard ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterLinkCardButton ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint
              .ForwardedNewsletterMessage ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewsletterCTAOnStatus ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.SimilarNewsletters ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.Link ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.GroupInvite ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.SubgroupJoin ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.Vcard ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.AgentsSettingsList ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.SupportAgent ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewslettersTab ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.CommunitiesTab ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.CommunitySubgroupSwitcher ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.CommunityNewGroupCreation ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewGroupCreation ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.BizOrder ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.BizPayment ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint.DeprecatedLidChatBanner ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.AddContactToGroup ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.DialerPad ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewChat ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.NewBroadcastCreation ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.InfoDrawer ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.ExistingGroupRedirect ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.InChatMsgDrawer ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.QuotedMessage ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.MediaViewer ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.MediaHub ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.ChatSearch ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.EventInfo ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.MessageHistoryBundle ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.PinnedMessage ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.PttOocPlayer ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.MessageGallery ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.BizProduct ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.EventCreation ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.IntroPanel ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.SendMessage ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.Debug ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.DragAndDrop ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.MessageReply ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.Status ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.SystemMessage ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.MessageAdmin ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.GroupParticipant ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.SubgroupJoinRequest ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.CommunityMember ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.ContactsTab ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.ContactEdit ||
          e ===
            o("WAWebChatEntryPoint").ChatEntryPoint
              .NumberChangeNotificationBanner ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.VoipWindow ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.RefreshRestore ||
          e === o("WAWebChatEntryPoint").ChatEntryPoint.Initialization
        ) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "Encountered unexpected entry point: ",
                  "",
                ])),
              e,
            )
            .tags("bot-logging")
            .sendLogs("Unexpected entry point in bot chat logging");
          return;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function h(e) {
      var t,
        n = e.to;
      if (n != null) {
        if (!o("WAWebBotUtils").isMetaAiBot(n)) {
          var r;
          return (r = o(
            "WAWebBotJourneyLogger",
          ).BotJourneyLogger.getThreadBotMetricsMetadata(n)) != null
            ? r
            : y(e, { chatId: n });
        }
        var a = o("WAWebBotJourneyLogger").BotJourneyLogger.getDestinationId(),
          i =
            (t = o(
              "WAWebBotJourneyLogger",
            ).BotJourneyLogger.getBotMetricsEntryPoint(n)) != null
              ? t
              : void 0;
        return a != null && i != null
          ? { destinationId: a, destinationEntryPoint: i }
          : y(e, { chatId: n, chatOpenEntryPoint: i, destinationId: a });
      }
    }
    function y(e, t) {
      var n = t.chatId,
        a = t.chatOpenEntryPoint,
        i = t.destinationId;
      if (
        !(!r("isStringNullOrEmpty")(e.quotedStanzaID) || e.isForwarded === !0)
      ) {
        var l =
          a != null
            ? a
            : o(
                "WAWebBotJourneyLogger",
              ).BotJourneyLogger.getLastBotMetricsEntryPoint(n);
        if (l != null)
          return {
            destinationId:
              i != null
                ? i
                : o(
                    "WAWebBotJourneyLogger",
                  ).BotJourneyLogger.getOrCreateChatDestinationId(n),
            destinationEntryPoint: l,
          };
      }
    }
    function C(e) {
      return e == null
        ? "undefined"
        : e ===
            o("WAWebWamEnumMetaAiActionEntryPoint").META_AI_ACTION_ENTRY_POINT
              .THREE_DOT_MENU
          ? "THREE_DOT_MENU"
          : e ===
              o("WAWebWamEnumMetaAiActionEntryPoint").META_AI_ACTION_ENTRY_POINT
                .THREAD_LIST_VIEW
            ? "THREAD_LIST_VIEW"
            : e ===
                o("WAWebWamEnumMetaAiActionEntryPoint")
                  .META_AI_ACTION_ENTRY_POINT.TOP_NAV
              ? "TOP_NAV"
              : e ===
                  o("WAWebWamEnumMetaAiActionEntryPoint")
                    .META_AI_ACTION_ENTRY_POINT.CHAT_LIST
                ? "CHAT_LIST"
                : e ===
                    o("WAWebWamEnumMetaAiActionEntryPoint")
                      .META_AI_ACTION_ENTRY_POINT.NAVIGATION_BAR_BUTTON
                  ? "NAVIGATION_BAR_BUTTON"
                  : e ===
                      o("WAWebWamEnumMetaAiActionEntryPoint")
                        .META_AI_ACTION_ENTRY_POINT.CONTINUE_CHAT_MODULE
                    ? "CONTINUE_CHAT_MODULE"
                    : e ===
                        o("WAWebWamEnumMetaAiActionEntryPoint")
                          .META_AI_ACTION_ENTRY_POINT.THREAD_INFO_PAGE
                      ? "THREAD_INFO_PAGE"
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              e,
                          );
                        })();
    }
    var b =
      ((c = {}),
      (c[
        (d = o("WAWebWamEnumBotEntryPointType")).BOT_ENTRY_POINT_TYPE.WA_CHAT
      ] = "WA_CHAT"),
      (c[d.BOT_ENTRY_POINT_TYPE.STATUS] = "STATUS"),
      (c[d.BOT_ENTRY_POINT_TYPE.NEW_CHAT] = "NEW_CHAT"),
      (c[d.BOT_ENTRY_POINT_TYPE.INVOKE] = "INVOKE"),
      (c[d.BOT_ENTRY_POINT_TYPE.SHARED_AI] = "SHARED_AI"),
      (c[d.BOT_ENTRY_POINT_TYPE.NOTIFICATION] = "NOTIFICATION"),
      (c[d.BOT_ENTRY_POINT_TYPE.BANNER] = "BANNER"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_CHATS_LIST_BUTTON] = "AI_CHATS_LIST_BUTTON"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_CONTACT_ON_WA] = "AI_CONTACT_ON_WA"),
      (c[d.BOT_ENTRY_POINT_TYPE.DEEPLINK_USER_SHARED] = "DEEPLINK_USER_SHARED"),
      (c[d.BOT_ENTRY_POINT_TYPE.DEEPLINK_QP] = "DEEPLINK_QP"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_SEARCH_CHATS_LIST] = "AI_SEARCH_CHATS_LIST"),
      (c[d.BOT_ENTRY_POINT_TYPE.CHAT_INFO_PAGE] = "CHAT_INFO_PAGE"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_VOICE] = "AI_VOICE"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_CHAT_SHORTCUT] = "AI_CHAT_SHORTCUT"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_IMAGINE_BOTTOM_SHEET] =
        "AI_IMAGINE_BOTTOM_SHEET"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_HOME_PREVIEW] = "AI_HOME_PREVIEW"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_SEARCH_CHATS_LIST_VOICE] =
        "AI_SEARCH_CHATS_LIST_VOICE"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_CHAT_THREAD_VOICE] = "AI_CHAT_THREAD_VOICE"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_FAB_VOICE] = "AI_FAB_VOICE"),
      (c[d.BOT_ENTRY_POINT_TYPE.CHAT_INFO_SETTINGS] = "CHAT_INFO_SETTINGS"),
      (c[d.BOT_ENTRY_POINT_TYPE.CHAT_THREAD] = "CHAT_THREAD"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_MEMORY_BOTTOM_SHEET] =
        "AI_MEMORY_BOTTOM_SHEET"),
      (c[d.BOT_ENTRY_POINT_TYPE.FORWARD] = "FORWARD"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_MEMORY_SYSTEM_MESSAGE] =
        "AI_MEMORY_SYSTEM_MESSAGE"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_WIDGET] = "AI_WIDGET"),
      (c[d.BOT_ENTRY_POINT_TYPE.SHARE] = "SHARE"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_NEW_FAB_VOICE] = "AI_NEW_FAB_VOICE"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_TAB_DISCOVERY] = "AI_TAB_DISCOVERY"),
      (c[d.BOT_ENTRY_POINT_TYPE.CHAT_LIST] = "CHAT_LIST"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_TAB] = "AI_TAB"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_HOME_IN_TAB] = "AI_HOME_IN_TAB"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_NULL_STATE] = "AI_NULL_STATE"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_STUDIO_CREATION] = "AI_STUDIO_CREATION"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_STUDIO_PROFILE_EDIT] =
        "AI_STUDIO_PROFILE_EDIT"),
      (c[d.BOT_ENTRY_POINT_TYPE.BOT_SETTINGS] = "BOT_SETTINGS"),
      (c[d.BOT_ENTRY_POINT_TYPE.META_AI_LONG_PRESS_CONTEXT_MENU] =
        "META_AI_LONG_PRESS_CONTEXT_MENU"),
      (c[d.BOT_ENTRY_POINT_TYPE.FAB] = "FAB"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_NEW_FAB_VOICE_CALL_HISTORY] =
        "AI_NEW_FAB_VOICE_CALL_HISTORY"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_STUDIO_CREATION_FAB] =
        "AI_STUDIO_CREATION_FAB"),
      (c[d.BOT_ENTRY_POINT_TYPE.INVOKE_META_AI_1ON1] = "INVOKE_META_AI_1ON1"),
      (c[d.BOT_ENTRY_POINT_TYPE.INVOKE_META_AI_GROUP] = "INVOKE_META_AI_GROUP"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_STUDIO_YOUR_AI] = "AI_STUDIO_YOUR_AI"),
      (c[d.BOT_ENTRY_POINT_TYPE.ASK_META_AI_CONTEXT_MENU] =
        "ASK_META_AI_CONTEXT_MENU"),
      (c[d.BOT_ENTRY_POINT_TYPE.META_AI_SETTINGS] = "META_AI_SETTINGS"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_STICKERS_BOTTOM_SHEET] =
        "AI_STICKERS_BOTTOM_SHEET"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_WEB_NAVIGATION_BAR] =
        "AI_WEB_NAVIGATION_BAR"),
      (c[d.BOT_ENTRY_POINT_TYPE.AI_WEB_INTRO_PANEL] = "AI_WEB_INTRO_PANEL"),
      c);
    function v(e) {
      var t;
      return e == null ? "undefined" : (t = b[e]) != null ? t : "undefined";
    }
    function S(e) {
      return e === o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES.PIN
        ? "PIN"
        : e === o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES.UNPIN
          ? "UNPIN"
          : e === o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES.DELETE
            ? "DELETE"
            : e ===
                o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES.RENAME
              ? "RENAME"
              : e ===
                  o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES
                    .CLICK_NEW_CHAT
                ? "CLICK_NEW_CHAT"
                : e ===
                    o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES
                      .CLICK_CHAT_HISTORY
                  ? "CLICK_CHAT_HISTORY"
                  : e ===
                      o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES
                        .CLICK_CONVERSATION_THREAD
                    ? "CLICK_CONVERSATION_THREAD"
                    : e ===
                        o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES
                          .THREAD_ENTER
                      ? "THREAD_ENTER"
                      : e ===
                          o("WAWebWamEnumThreadActionTypes").THREAD_ACTION_TYPES
                            .THREAD_EXIT
                        ? "THREAD_EXIT"
                        : e ===
                            o("WAWebWamEnumThreadActionTypes")
                              .THREAD_ACTION_TYPES.THREAD_LIST_IMPRESSION
                          ? "THREAD_LIST_IMPRESSION"
                          : e ===
                              o("WAWebWamEnumThreadActionTypes")
                                .THREAD_ACTION_TYPES.THREE_DOT_MENU
                            ? "THREE_DOT_MENU"
                            : e ===
                                o("WAWebWamEnumThreadActionTypes")
                                  .THREAD_ACTION_TYPES.FIRST_PROMPT_SENT
                              ? "FIRST_PROMPT_SENT"
                              : e ===
                                  o("WAWebWamEnumThreadActionTypes")
                                    .THREAD_ACTION_TYPES.SEARCH_RESULT_CLICK
                                ? "SEARCH_RESULT_CLICK"
                                : e ===
                                    o("WAWebWamEnumThreadActionTypes")
                                      .THREAD_ACTION_TYPES.SEARCH_RESULT_SHOWN
                                  ? "SEARCH_RESULT_SHOWN"
                                  : e ===
                                      o("WAWebWamEnumThreadActionTypes")
                                        .THREAD_ACTION_TYPES.AI_HOME_IMPRESSION
                                    ? "AI_HOME_IMPRESSION"
                                    : e ===
                                        o("WAWebWamEnumThreadActionTypes")
                                          .THREAD_ACTION_TYPES
                                          .CLICK_CONTINUE_CHAT_MODULE
                                      ? "CLICK_CONTINUE_CHAT_MODULE"
                                      : e ===
                                          o("WAWebWamEnumThreadActionTypes")
                                            .THREAD_ACTION_TYPES
                                            .CREATION_SHEET_SHOWN
                                        ? "CREATION_SHEET_SHOWN"
                                        : e ===
                                            o("WAWebWamEnumThreadActionTypes")
                                              .THREAD_ACTION_TYPES
                                              .THREAD_PHOTO_CHANGED
                                          ? "THREAD_PHOTO_CHANGED"
                                          : e ===
                                              o("WAWebWamEnumThreadActionTypes")
                                                .THREAD_ACTION_TYPES
                                                .THREAD_CREATE_REQUEST
                                            ? "THREAD_CREATE_REQUEST"
                                            : e ===
                                                o(
                                                  "WAWebWamEnumThreadActionTypes",
                                                ).THREAD_ACTION_TYPES
                                                  .THREAD_CREATE_RESPONSE
                                              ? "THREAD_CREATE_RESPONSE"
                                              : e ===
                                                  o(
                                                    "WAWebWamEnumThreadActionTypes",
                                                  ).THREAD_ACTION_TYPES
                                                    .GREETING_RECEIVED
                                                ? "GREETING_RECEIVED"
                                                : e ===
                                                    o(
                                                      "WAWebWamEnumThreadActionTypes",
                                                    ).THREAD_ACTION_TYPES
                                                      .CLICK_CHAT_INFO
                                                  ? "CLICK_CHAT_INFO"
                                                  : e ===
                                                      o(
                                                        "WAWebWamEnumThreadActionTypes",
                                                      ).THREAD_ACTION_TYPES
                                                        .CREATION_SHEET_DISMISSED
                                                    ? "CREATION_SHEET_DISMISSED"
                                                    : e ===
                                                        o(
                                                          "WAWebWamEnumThreadActionTypes",
                                                        ).THREAD_ACTION_TYPES
                                                          .TOP_NAV
                                                      ? "TOP_NAV"
                                                      : e ===
                                                          o(
                                                            "WAWebWamEnumThreadActionTypes",
                                                          ).THREAD_ACTION_TYPES
                                                            .MUTE
                                                        ? "MUTE"
                                                        : e ===
                                                            o(
                                                              "WAWebWamEnumThreadActionTypes",
                                                            )
                                                              .THREAD_ACTION_TYPES
                                                              .UNMUTE
                                                          ? "UNMUTE"
                                                          : e ===
                                                              o(
                                                                "WAWebWamEnumThreadActionTypes",
                                                              )
                                                                .THREAD_ACTION_TYPES
                                                                .CLEAR
                                                            ? "CLEAR"
                                                            : e ===
                                                                o(
                                                                  "WAWebWamEnumThreadActionTypes",
                                                                )
                                                                  .THREAD_ACTION_TYPES
                                                                  .SHARE
                                                              ? "SHARE"
                                                              : e ===
                                                                  o(
                                                                    "WAWebWamEnumThreadActionTypes",
                                                                  )
                                                                    .THREAD_ACTION_TYPES
                                                                    .ARCHIVE
                                                                ? "ARCHIVE"
                                                                : e ===
                                                                    o(
                                                                      "WAWebWamEnumThreadActionTypes",
                                                                    )
                                                                      .THREAD_ACTION_TYPES
                                                                      .UNARCHIVE
                                                                  ? "UNARCHIVE"
                                                                  : (function () {
                                                                      throw Error(
                                                                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                                                          e,
                                                                      );
                                                                    })();
    }
    var R = null;
    function L(e) {
      var t;
      if (e == null) return "undefined";
      if (R == null) {
        var n = new Map();
        for (var r of Object.entries(
          o("WAWebWamEnumChatFilterActionTypes").CHAT_FILTER_ACTION_TYPES,
        )) {
          var a = r[0],
            i = r[1];
          typeof i == "number" && n.set(i, a);
        }
        R = n;
      }
      return (t = R.get(e)) != null ? t : String(e);
    }
    ((l.getBotMetricsEntryPointFromBotEntryPoint = m),
      (l.getBotMetricsEntryPointFromChatEntryPoint = p),
      (l.getBotOriginFromBotMetricsEntryPoint = _),
      (l.getBotEntryPoint = f),
      (l.resolveBotEntryPoint = g),
      (l.maybeGetBotMetricsMetadata = h),
      (l.getMetaAiActionEntryPointName = C),
      (l.getBotEntryPointTypeName = v),
      (l.getThreadActionTypeName = S),
      (l.getChatFilterActionTypeName = L));
  },
  98,
);
