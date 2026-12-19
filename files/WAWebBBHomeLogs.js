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
    function b(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ACCOUNT_PERFORMANCE_SECTION,
      });
    }
    function v(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        extraAttributes: { window_days: n },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .ACCOUNT_PERFORMANCE_WINDOW_BUTTON,
      });
    }
    function S(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          n === "view_report"
            ? o("WAWebBBLoggerTypes").UserActionTarget
                .TOP_BROADCAST_VIEW_REPORT_BUTTON
            : o("WAWebBBLoggerTypes").UserActionTarget
                .TOP_BROADCAST_DUPLICATE_BUTTON,
      });
    }
    function R(e, t, n, r, a) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n,
        extraAttributes: babelHelpers.extends({}, a, { card_count: t }),
        surface: r,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .SUGGESTED_AUDIENCE_CARDS_IMPRESSION,
      });
    }
    function L(e, t) {
      var n;
      e({
        action: (n = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n.ENTRY_POINT.CHAT_HOME,
        extraAttributes: { audience_id: t },
        surface: n.SURFACE_TYPE.CHATLIST,
        userActionTarget: n.UserActionTarget.CHAT_LIST_CONTEXT_MENU,
      });
    }
    function E(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.MESSAGE_CONTEXT_MENU,
      });
    }
    function k(e, t) {
      var n;
      e({
        action: (n = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n.ENTRY_POINT.BB_THREAD,
        extraAttributes: { audience_id: t },
        surface: n.SURFACE_TYPE.BB_THREAD,
        userActionTarget: n.UserActionTarget.CONVERSATION_HEADER_MENU,
      });
    }
    function I(e) {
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
    function T(e, t) {
      var n;
      e({
        action: (n = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: n.ENTRY_POINT.BB_THREAD,
        extraAttributes: { audience_id: t },
        surface: n.SURFACE_TYPE.BB_THREAD,
        userActionTarget: n.UserActionTarget.PAGE,
      });
    }
    function D(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.TOS_REVIEW_BANNER,
      });
    }
    function x(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.TOS_REVIEW_BANNER,
      });
    }
    function $(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.PRO_CHAT_BANNER,
      });
    }
    function P(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.DISMISS,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.PRO_CHAT_BANNER,
      });
    }
    function N(e) {
      var t;
      e({
        action: (t = o("WAWebBBLoggerTypes")).SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t.ENTRY_POINT.BB_THREAD,
        surface: t.SURFACE_TYPE.BB_THREAD,
        userActionTarget: t.UserActionTarget.PRO_CHAT_BANNER_LEARN_MORE_LINK,
      });
    }
    function M(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: t,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .BROADCAST_ITEM_OVERFLOW_BUTTON,
      });
    }
    function w(e, t, n, r) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        entryPoint: n,
        extraAttributes: { eligibility: t },
        surface: r,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.ELIGIBILITY_GATE,
      });
    }
    function A(e, t, n, r, a, i) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: a,
        extraAttributes: babelHelpers.extends({}, i, {
          predicate_type: n != null ? n : void 0,
          resolved_count: r,
          suggested_audience_card_id: t,
        }),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget
            .SUGGESTED_AUDIENCE_CARD_CLICK,
      });
    }
    function F(e, t, n, r, a) {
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
    function O(e, t, n) {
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
    function B(e, t) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        extraAttributes: { for_you_segment: t != null ? t : void 0 },
        stickyEntryPoint: !1,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget: "for_you_cron_executed",
      });
    }
    function W(e, t, n) {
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
    function q(e, t, n) {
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
    function U(e, t, n) {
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
    function V(e, t, n, r) {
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
      (l.accountPerformanceViewed = b),
      (l.accountPerformanceWindowChanged = v),
      (l.topBroadcastCardClicked = S),
      (l.suggestedAudienceCardsViewed = R),
      (l.chatListContextMenuOpened = L),
      (l.messageContextMenuOpened = E),
      (l.conversationHeaderMenuOpened = k),
      (l.broadcastChatListItemViewed = I),
      (l.broadcastThreadViewed = T),
      (l.tosReviewBannerViewed = D),
      (l.tosReviewBannerClicked = x),
      (l.proChatBannerViewed = $),
      (l.proChatBannerDismissed = P),
      (l.proChatBannerLearnMoreClicked = N),
      (l.broadcastItemOverflowClicked = M),
      (l.eligibilityCheckResult = w),
      (l.suggestedAudienceCardClicked = A),
      (l.suggestedAudienceCardError = F),
      (l.forYouSuggestionViewed = O),
      (l.forYouCronExecuted = B),
      (l.reuseBroadcastClicked = W),
      (l.audienceSendBroadcastClicked = q),
      (l.forYouSuggestionDismissed = U),
      (l.forYouCustomizeClicked = V));
  },
  98,
);
