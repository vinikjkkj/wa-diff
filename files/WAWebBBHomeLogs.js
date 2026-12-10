__d(
  "WAWebBBHomeLogs",
  ["WAWebBBBroadcastCreationLogs", "WAWebBBLoggerTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: o("WAWebBBLoggerTypes").UserActionTarget.PAGE,
      });
    }
    function s(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        extraAttributes: { audience_id: t },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.EXISTING_AUDIENCE_LIST_ITEM,
      });
    }
    function u(e, t) {
      var n;
      e({
        action: (n = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n.ENTRY_POINT.CHAT_HOME,
        extraAttributes: { audience_id: t },
        surface: n.SURFACE_TYPE.CHATLIST,
        userActionTarget: n.UserActionTarget.EXISTING_AUDIENCE_LIST_ITEM,
      });
    }
    function c(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.LEARN_MORE_LINK,
      });
    }
    function d(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.NEW_AUDIENCE_DROPDOWN,
      });
    }
    function m(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.OVERFLOW_MENU_BUTTON,
      });
    }
    function p(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: o("WAWebBBLoggerTypes").UserActionTarget.DATA_SHARING,
      });
    }
    function _(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .DOWNLOAD_SUBSCRIBED_RECIPIENTS,
      });
    }
    function f(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .REMOVE_RECIPIENTS_FROM_DATA_SHARING,
      });
    }
    function g(e, t, n, r, a) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        bbTier: a,
        entryPoint: t,
        extraAttributes: {
          direction: n === "TURN_OFF" ? "turn_off" : "turn_on",
          launch_point: r,
        },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ADVANCED_TOOLS_TOGGLE,
      });
    }
    function h(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        bbTier: n,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CONNECT_BANNER,
      });
    }
    function y(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.AUDIENCES_TAB_BUTTON,
      });
    }
    function C(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.BROADCASTS_TAB_BUTTON,
      });
    }
    function b(e, t, n, r) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n,
        extraAttributes: { card_count: t },
        surface: r,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .SUGGESTED_AUDIENCE_CARDS_IMPRESSION,
      });
    }
    function v(e, t) {
      var n;
      e({
        action: (n = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n.ENTRY_POINT.CHAT_HOME,
        extraAttributes: { audience_id: t },
        surface: n.SURFACE_TYPE.CHATLIST,
        userActionTarget: n.UserActionTarget.CHAT_LIST_CONTEXT_MENU,
      });
    }
    function S(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.MESSAGE_CONTEXT_MENU,
      });
    }
    function R(e, t) {
      var n;
      e({
        action: (n = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n.ENTRY_POINT.BB_THREAD,
        extraAttributes: { audience_id: t },
        surface: n.SURFACE_TYPE.BB_THREAD,
        userActionTarget: n.UserActionTarget.CONVERSATION_HEADER_MENU,
      });
    }
    function L(e) {
      var t,
        n = e.broadcastChatCount,
        r = e.hasBroadcastWithNonZeroRecipients,
        a = e.hasBroadcastWithZeroRecipients,
        i = e.isBroadcastInChatList,
        l = e.log,
        s = e.primarySupportsBusinessBroadcast;
      l({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t.ENTRY_POINT.CHAT_HOME,
        extraAttributes: {
          broadcast_chat_count: n,
          has_broadcast_with_non_zero_recipients: r,
          has_broadcast_with_zero_recipients: a,
          is_broadcast_in_chat_list: i,
          primary_supports_business_broadcast: s,
        },
        surface: t.SURFACE_TYPE.CHATLIST,
        userActionTarget: t.UserActionTarget.BROADCAST_CHAT_LIST_STATE,
      });
    }
    function E(e, t) {
      var n;
      e({
        action: (n = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n.ENTRY_POINT.BB_THREAD,
        extraAttributes: { audience_id: t },
        surface: n.SURFACE_TYPE.BB_THREAD,
        userActionTarget: n.UserActionTarget.PAGE,
      });
    }
    function k(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.TOS_REVIEW_BANNER,
      });
    }
    function I(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.TOS_REVIEW_BANNER,
      });
    }
    function T(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.PRO_CHAT_BANNER,
      });
    }
    function D(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.DISMISS,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.PRO_CHAT_BANNER,
      });
    }
    function x(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.PRO_CHAT_BANNER_LEARN_MORE_LINK,
      });
    }
    function $(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .BROADCAST_ITEM_OVERFLOW_BUTTON,
      });
    }
    function P(e, t, n, r) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        entryPoint: n,
        extraAttributes: { eligibility: t },
        surface: r,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ELIGIBILITY_GATE,
      });
    }
    function N(e, t, n, r, a) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: a,
        extraAttributes: {
          predicate_type: n,
          resolved_count: r,
          suggested_audience_card_id: t,
        },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .SUGGESTED_AUDIENCE_CARD_CLICK,
      });
    }
    function M(e, t, n, r, a) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        entryPoint: r,
        extraAttributes: {
          predicate_type: n != null ? n : "",
          suggested_audience_card_id: t,
        },
        surface: a,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .SUGGESTED_AUDIENCE_CARD_ERROR,
      });
    }
    function w(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n,
        extraAttributes: o(
          "WAWebBBBroadcastCreationLogs",
        ).getCreationAttributes(t),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "for_you_suggestion",
      });
    }
    function A(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        extraAttributes: { for_you_segment: t != null ? t : void 0 },
        stickyEntryPoint: !1,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "for_you_cron_executed",
      });
    }
    function F(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        extraAttributes: o(
          "WAWebBBBroadcastCreationLogs",
        ).getCreationAttributes(t),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "reuse_broadcast_button",
      });
    }
    function O(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        extraAttributes: o(
          "WAWebBBBroadcastCreationLogs",
        ).getCreationAttributes(t),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "audience_send_broadcast_button",
      });
    }
    function B(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        extraAttributes: o(
          "WAWebBBBroadcastCreationLogs",
        ).getCreationAttributes(t),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "for_you_dismiss",
      });
    }
    function W(e, t, n, r) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: n,
        entryPointDetails: r,
        extraAttributes: o(
          "WAWebBBBroadcastCreationLogs",
        ).getCreationAttributes(t),
        stickyEntryPoint: !1,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "for_you_customize",
      });
    }
    ((l.bbHomePageViewed = e),
      (l.newBusinessBroadcastAudienceListItemClicked = s),
      (l.newChatFlowAudienceListItemClicked = u),
      (l.homeLearnMoreClicked = c),
      (l.homeNewAudienceDropdownClicked = d),
      (l.homeOverflowMenuClicked = m),
      (l.dataSharingClicked = p),
      (l.downloadSubscribedRecipientsClicked = _),
      (l.removeRecipientsFromDataSharingClicked = f),
      (l.advancedToolsToggleClicked = g),
      (l.connectBannerViewed = h),
      (l.homeAudiencesTabClicked = y),
      (l.homeBroadcastsTabClicked = C),
      (l.suggestedAudienceCardsViewed = b),
      (l.chatListContextMenuOpened = v),
      (l.messageContextMenuOpened = S),
      (l.conversationHeaderMenuOpened = R),
      (l.broadcastChatListItemViewed = L),
      (l.broadcastThreadViewed = E),
      (l.tosReviewBannerViewed = k),
      (l.tosReviewBannerClicked = I),
      (l.proChatBannerViewed = T),
      (l.proChatBannerDismissed = D),
      (l.proChatBannerLearnMoreClicked = x),
      (l.broadcastItemOverflowClicked = $),
      (l.eligibilityCheckResult = P),
      (l.suggestedAudienceCardClicked = N),
      (l.suggestedAudienceCardError = M),
      (l.forYouSuggestionViewed = w),
      (l.forYouCronExecuted = A),
      (l.reuseBroadcastClicked = F),
      (l.audienceSendBroadcastClicked = O),
      (l.forYouSuggestionDismissed = B),
      (l.forYouCustomizeClicked = W));
  },
  98,
);
