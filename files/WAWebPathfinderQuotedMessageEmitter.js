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
      c =
        ((e = {}),
        (e[
          (u = o(
            "WAWebWamEnumQuotedMessageUserJourneyEntryPoint",
          )).QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.CONTEXT_MENU_REPLY_BUTTON
        ] = "context_menu_reply_button"),
        (e[u.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.SWIPED_TO_REPLY] =
          "swiped_to_reply"),
        (e[u.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.AUTO] = "auto"),
        (e[u.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.MESSAGE_DOUBLE_TAP] =
          "message_double_tap"),
        (e[u.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.KEYBOARD_SHORTCUT] =
          "keyboard_shortcut"),
        (e[u.QUOTED_MESSAGE_USER_JOURNEY_ENTRY_POINT.INTENT_BASED] =
          "intent_based"),
        e),
      d = "unknown";
    function m(e) {
      try {
        var t;
        if (e.capturedAt.unifiedSessionId !== p()) return;
        var n = (t = c[e.entryPoint]) != null ? t : d,
          r = o("WAWebPathfinderQuotedMessageType").getQuotedMessageTypeStr(
            e.quotedMessage,
          );
        o("WAWebPathfinderCustomEvent").recordPathfinderCustomEvent({
          eventName: "CONTENT_CHANGED",
          targetType: "ChatBar",
          targetTrackingId: o("WAWebPathfinderTrackingId")
            .PATHFINDER_TRACKING_ID.CHAT_BAR_QUOTED_PREVIEW,
          customEventType: e.customEventType,
          customMetadata:
            r != null
              ? { entry_point: n, quoted_message_type_str: r }
              : { entry_point: n },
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
            _(e),
          )
          .sendLogs("pathfinder-quoted-message-record-failed");
      }
    }
    function p() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function _(e) {
      return e instanceof Error ? e.name : typeof e;
    }
    l.emitPathfinderQuotedMessage = m;
  },
  98,
);
