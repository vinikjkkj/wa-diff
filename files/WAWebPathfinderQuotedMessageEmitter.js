__d(
  "WAWebPathfinderQuotedMessageEmitter",
  [
    "WALogger",
    "WAWebPathfinderCustomEvent",
    "WAWebPathfinderQuotedMessageType",
    "WAWebPathfinderTrackingId",
    "WAWebUnifiedSession",
    "WAWebWamEnumQuotedMessageUserJourneyEntryPoint",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d =
        ((e = {}),
        (e[
          (c = o(
            "WAWebWamEnumQuotedMessageUserJourneyEntryPoint",
          )).QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.CONTEXT_MENU_REPLY_BUTTON
        ] = "context_menu_reply_button"),
        (e[c.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.SWIPED_TO_REPLY] =
          "swiped_to_reply"),
        (e[c.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.AUTO] = "auto"),
        (e[c.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.MESSAGE_DOUBLE_TAP] =
          "message_double_tap"),
        (e[c.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.KEYBOARD_SHORTCUT] =
          "keyboard_shortcut"),
        (e[c.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.INTENT_BASED] =
          "intent_based"),
        e),
      m = "unknown";
    function p(e) {
      try {
        if (e.capturedAt.unifiedSessionId !== g()) return;
        var t = f(e.entryPoint),
          n = o("WAWebPathfinderQuotedMessageType").getQuotedMessageTypeStr(
            e.quotedMessage,
          );
        o("WAWebPathfinderCustomEvent").recordPathfinderCustomEvent({
          eventName: "CONTENT_CHANGED",
          targetType: "ChatBar",
          targetTrackingId: o("WAWebPathfinderTrackingId")
            .PATHFINDER_TRACKING_ID.CHAT_BAR_QUOTED_PREVIEW,
          customEventType: e.customEventType,
          customMetadata:
            n != null
              ? { entry_point: t, quoted_message_type_str: n }
              : { entry_point: t },
          capturedAt: e.capturedAt,
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] quoted message event not recorded (",
                ")",
              ])),
            h(e),
          )
          .sendLogs("pathfinder-quoted-message-record-failed");
      }
    }
    function _(e) {
      try {
        if (e.capturedAt.unifiedSessionId !== g()) return;
        o("WAWebPathfinderCustomEvent").recordPathfinderCustomEvent({
          eventName: "CONTENT_CHANGED",
          targetType: "MessageBubble",
          targetTrackingId: o("WAWebPathfinderTrackingId")
            .PATHFINDER_TRACKING_ID.MESSAGE_BUBBLE_QUOTED_PREVIEW,
          customEventType: 50,
          customMetadata: { navigate_result: e.navigateResult },
          capturedAt: e.capturedAt,
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] quoted message navigate result not recorded (",
                ")",
              ])),
            h(e),
          )
          .sendLogs("pathfinder-quoted-message-navigate-record-failed");
      }
    }
    function f(e) {
      var t;
      return typeof e == "string" ? e : (t = d[e]) != null ? t : m;
    }
    function g() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function h(e) {
      return e instanceof Error ? e.name : typeof e;
    }
    ((l.emitPathfinderQuotedMessage = p),
      (l.emitPathfinderQuotedMessageNavigateResult = _));
  },
  98,
);
