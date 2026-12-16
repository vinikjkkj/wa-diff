__d(
  "WAWebChatlistWDSRowGating",
  [
    "WAWebBizAiAgentStatusUtils",
    "WAWebChatAssignmentUtils",
    "WAWebChatlistWDSRowsGate",
    "WAWebFeatureFlagCollection",
    "WAWebFeatureFlagName",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        o("WAWebBizAiAgentStatusUtils").shouldShowTertiaryRowForChat(e) ||
        e.archive === !0 ||
        o("WAWebBizAiAgentStatusUtils").isChatAiEnabled(e) ||
        (o("WAWebChatAssignmentUtils").canAssignChat(e) && t)
      );
    }
    function s(t) {
      var n = [
        e(t.chat, t.chatAssignmentVisibleToUser),
        t.hasTertiary,
        t.showChatAssignmentIcon,
      ];
      return n.some(Boolean)
        ? !1
        : o("WAWebChatlistWDSRowsGate").isChatlistWDSRowsEnabled();
    }
    function u(e, t) {
      return s({
        chat: e,
        chatAssignmentVisibleToUser: t,
        hasTertiary: !1,
        showChatAssignmentIcon: !1,
      });
    }
    function c() {
      var e;
      return (
        ((e = o("WAWebFeatureFlagCollection").FeatureFlagCollection.get(
          o("WAWebFeatureFlagName").FeatureFlagName.CHAT_ASSIGNMENT,
        )) == null
          ? void 0
          : e.enabled) === !0
      );
    }
    ((l.chatFallsBackToLegacyCell = e),
      (l.shouldUseWDSPreviewRow = s),
      (l.chatlistRowUsesWDS = u),
      (l.isChatAssignmentVisibleToUser = c));
  },
  98,
);
