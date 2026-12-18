__d(
  "WAWebForwardActionUserJourneyFalcoPayloadFactory",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      return {
        app_session_id: e.appSessionId,
        unified_session_id: e.unifiedSessionId,
        user_journey_funnel_id: e.funnelId,
        forward_user_journey_funnel_id: e.sharedFunnelId,
        forward_action_user_journey_action: e.action,
        ui_surface: e.uiSurface,
        user_journey_chat_type: e.chatType,
        message_is_from_me: e.messageIsFromMe,
        message_media_type: e.messageMediaType,
        message_type: e.messageType,
        channel_context: l(e),
      };
    }
    function l(e) {
      var t = e.channelContext;
      return t == null || e.selectedPostIds == null
        ? t
        : babelHelpers.extends({}, t, { selected_post_ids: e.selectedPostIds });
    }
    i.createForwardActionUserJourneyFalcoPayload = e;
  },
  66,
);
