__d(
  "WAWebPathfinderComposerEventsEmitter",
  [
    "WAWebPathfinderCustomEvent",
    "WAWebPathfinderTrackingId",
    "WAWebUnifiedSession",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = "emitter-session";
      try {
        if (e.capturedAt.unifiedSessionId !== s()) return;
        ((n = "emitter-record"),
          o("WAWebPathfinderCustomEvent").recordPathfinderCustomEvent({
            eventName: "CONTENT_CHANGED",
            targetType: "WAWebChatComposer",
            targetTrackingId: o("WAWebPathfinderTrackingId")
              .PATHFINDER_TRACKING_ID.CHAT_COMPOSER_INPUT,
            customEventType: e.customEventType,
            capturedAt: e.capturedAt,
          }));
      } catch (e) {
        t(n, e);
      }
    }
    function s() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    l.emitPathfinderComposerEvent = e;
  },
  98,
);
