__d(
  "AdsAIHeroTracingUtils",
  ["ALToolTab", "AdsPerfInteractionsController", "MAIBAObservabilityUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("ALToolTab").getCurrentToolTab(),
        n = t.tab,
        a = t.tool;
      (r("AdsPerfInteractionsController").startInteraction(
        "maiba.chat.open",
        e.callsite,
        { tracePolicy: "maiba.chat.open" },
      ),
        u("maiba.chat.open", e, a, n),
        e.isSendingMessage &&
          o("MAIBAObservabilityUtils").holdMAIBAOpenChatLogging());
    }
    function s(e) {
      var t = r("AdsPerfInteractionsController").addEventListener(
        "maiba.send_message.client",
        "end",
        function () {
          (t.remove(), e());
        },
      );
    }
    function u(e, t, n, o) {
      var a, i, l;
      r("AdsPerfInteractionsController").addCustomInteractionAnnotation(e, {
        app_surface: n,
        conversation_id: t.conversationID,
        is_sending_message: t.isSendingMessage,
        verification_journey: (a = t.isVerificationJourney) != null ? a : !1,
        is_web_platform_chat: t.isWebPlatformChat,
        referrer_tab: o != null ? o : "",
        referrer_tool: n != null ? n : "",
        preload_source: (i = t.preloadSource) != null ? i : "cold",
        sidebar_prerendered: (l = t.sidebarPrerendered) != null ? l : !1,
        verification_click_timestamp_ms: t.verificationClickTimestampMs,
      });
    }
    ((l.startAdsAIOpenChatThreadInteraction = e),
      (l.onAdsAISendMessageTurnComplete = s));
  },
  98,
);
