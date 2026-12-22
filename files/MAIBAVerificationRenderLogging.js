__d(
  "MAIBAVerificationRenderLogging",
  [
    "A2UILoggingContext",
    "AuthenticityLoggerHelper",
    "MAIBAMessageContext",
    "MAIBAV2IXTA2UIAdapterNav",
    "MAIBAVerificationWaitLogging",
    "performanceAbsoluteNow",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = s,
      d = c.useCallback,
      m = c.useEffect,
      p = c.useMemo,
      _ = c.useRef;
    function f(t) {
      var n = o("MAIBAMessageContext").useMAIBAMessageContext(),
        a = n.botRequestId,
        l = n.botResponseId,
        s = n.externalConversationId,
        u = n.isFromHistory,
        c = n.offlineThreadingId;
      return d(
        function (n, d) {
          try {
            if (u) return;
            ((n === "maiba_a2ui_render_rendered" ||
              n === "maiba_a2ui_render_error") &&
              o("MAIBAVerificationWaitLogging").observeMAIBAVerificationWait({
                externalConversationId: s,
                offlineThreadingId: c,
                phase:
                  n === "maiba_a2ui_render_rendered"
                    ? "widget_rendered"
                    : "widget_error",
              }),
              r("AuthenticityLoggerHelper")
                .get()
                .log({
                  clientSubmissionIdentifier: t,
                  event: n,
                  extraData: babelHelpers.extends({}, d, {
                    bot_request_id: a,
                    bot_response_id: l,
                    client_timestamp_ms: (
                      e || (e = r("performanceAbsoluteNow"))
                    )(),
                    offline_threading_id: c,
                  }),
                  source: i.id,
                }));
          } catch (e) {}
        },
        [a, l, s, u, c, t],
      );
    }
    function g(e) {
      var t = e.a2uiJson,
        n = e.children,
        r = e.data,
        a = e.interactive,
        i = e.observeReadOnly,
        l = i === void 0 ? !1 : i,
        s = e.screenInteractionID,
        c = e.sessionStoreID,
        d = f(c),
        m = o("MAIBAMessageContext").useMAIBAMessageContext(),
        g = m.externalConversationId,
        h = m.isFromHistory,
        y = m.offlineThreadingId,
        C = o("A2UILoggingContext").useA2UILogger(),
        b = _(new Set()),
        v = p(
          function () {
            return babelHelpers.extends({}, C, {
              logRenderOutcome: function (n, i, u) {
                try {
                  C.logRenderOutcome(n, i, u);
                } catch (e) {}
                if (
                  !(
                    h ||
                    (!a && !l) ||
                    n !== o("MAIBAV2IXTA2UIAdapterNav").asString(r.type)
                  )
                ) {
                  var e = JSON.stringify([t, i]);
                  if (!b.current.has(e)) {
                    if ((b.current.add(e), a))
                      d("maiba_a2ui_render_" + i, {
                        interaction_id: s,
                        screen_id: o("MAIBAV2IXTA2UIAdapterNav").asString(
                          r.screen_id,
                        ),
                        screen_type: n,
                      });
                    else if (i === "rendered" || i === "error")
                      try {
                        o(
                          "MAIBAVerificationWaitLogging",
                        ).observeMAIBAVerificationWait({
                          externalConversationId: g,
                          offlineThreadingId: y,
                          phase:
                            i === "rendered"
                              ? "widget_rendered"
                              : "widget_error",
                        });
                      } catch (e) {}
                  }
                }
              },
            });
          },
          [t, r, g, a, h, d, l, y, C, s],
        );
      return u.jsx(o("A2UILoggingContext").A2UILoggingContext.Provider, {
        value: v,
        children: n,
      });
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e) {
      var t = e.screenID,
        n = e.screenType,
        r = e.sessionStoreID,
        o = f(r),
        a = _(!1);
      return (
        m(
          function () {
            return (
              a.current ||
                ((a.current = !0),
                o("maiba_a2ui_render_error", { screen_id: t, screen_type: n })),
              function () {}
            );
          },
          [o, t, n],
        ),
        null
      );
    }
    ((h.displayName = h.name + " [from " + i.id + "]"),
      (l.useMAIBAVerificationRenderLogger = f),
      (l.MAIBAVerificationWidgetLogging = g),
      (l.MAIBAVerificationRenderFailure = h));
  },
  98,
);
