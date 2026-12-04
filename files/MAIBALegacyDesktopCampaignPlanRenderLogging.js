__d(
  "MAIBALegacyDesktopCampaignPlanRenderLogging",
  [
    "InteractionTracingMetrics",
    "MAIBAFrontendRenderEventsLogger",
    "MAIBAObservabilityUtils",
    "MAIBASendMessageLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map(),
      s = new Map(),
      u = 2e3,
      c = "legacy_desktop_message_row";
    function d(t, n, a) {
      var i,
        l,
        d,
        m = a.botInvocationMessageOTID,
        p = a.botRequestId,
        _ = a.botResponseId,
        f = a.externalConversationId,
        g = a.offlineThreadingId,
        h =
          (i = o("MAIBASendMessageLogger").getMAIBASendInteractionID(m)) != null
            ? i
            : o("MAIBASendMessageLogger").getMAIBASendInteractionID(g),
        y = [];
      if (
        (_ != null && _ !== "" && y.push("response:" + _),
        g != null && g !== "" && y.push("otid:" + g),
        !(y.length === 0 || f == null || f === ""))
      ) {
        var C = (l = e.get(t)) != null ? l : new Set(),
          b = y.some(function (e) {
            return C.has(e);
          });
        for (
          y.forEach(function (e) {
            return C.add(e);
          }),
            e.set(t, C);
          C.size > u;
        ) {
          var v = C.values().next().value;
          if (v == null) break;
          C.delete(v);
        }
        var S = (d = s.get(t)) != null ? d : new Set();
        if (h != null && !S.has(h)) {
          for (S.add(h), s.set(t, S); S.size > u; ) {
            var R = S.values().next().value;
            if (R == null) break;
            S.delete(R);
          }
          (o("MAIBAObservabilityUtils").addMAIBASendMessageMarkerPoint(n, h),
            r("InteractionTracingMetrics").addAnnotation(
              h,
              "campaign_plan_render_surface",
              c,
            ));
        }
        if (!b) {
          var L = {};
          (h != null && (L.interaction_id = h),
            m != null && (L.bot_invocation_message_otid = m),
            o("MAIBAFrontendRenderEventsLogger").logMAIBAFrontendRenderEvent(
              t,
              {
                botRequestId: p,
                botResponseId: _,
                externalConversationId: f,
                metadata: L,
                offlineThreadingId: g,
                renderSurface: c,
              },
            ));
        }
      }
    }
    l.logLegacyDesktopCampaignPlanDraw = d;
  },
  98,
);
