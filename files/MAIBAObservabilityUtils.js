__d(
  "MAIBAObservabilityUtils",
  [
    "AdsPerfInteractionsController",
    "InteractionTracingMetrics",
    "clearTimeout",
    "performanceNow",
    "qpl",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "maiba-open-chat-funnel",
      u = 3e5,
      c = null;
    function d() {
      var e = c;
      e != null &&
        ((c = null),
        r("clearTimeout")(e.timeoutID),
        e.traceAPI.unlockInteractionLogging(s));
    }
    function m() {
      d();
      var e = N();
      if (e != null) {
        var t = r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
          e,
        );
        if (t != null) {
          t.lockInteractionLogging(s);
          var n = r("setTimeout")(function () {
            (r("InteractionTracingMetrics").addAnnotation(
              e,
              "open_chat_funnel_logging_timeout",
              "first_token_displayed",
            ),
              d());
          }, u);
          c = { interactionID: e, timeoutID: n, traceAPI: t };
        }
      }
    }
    function p() {
      return "maiba.send_message.client";
    }
    function _() {
      return "maiba.send_message.client";
    }
    function f() {
      return 324746643;
    }
    function g() {
      return r("qpl")._(324746643, "3506");
    }
    function h() {
      return q(p());
    }
    function y() {
      return q("maiba.workspace.load");
    }
    function C(e) {
      r("AdsPerfInteractionsController").startInteraction(
        "maiba.workspace.load",
        e,
        { tracePolicy: "maiba.workspace.load" },
      );
    }
    function b(e) {
      return y() == null ? (C(e), !0) : !1;
    }
    function v(e) {
      var t,
        n = y();
      n != null &&
        ((t = r("InteractionTracingMetrics").get(n)) == null
          ? void 0
          : t.markerPoints[e]) == null &&
        r("InteractionTracingMetrics").addMarkerPoint(n, e, "AppTiming");
    }
    function S(e, t) {
      var n = y();
      n != null && r("InteractionTracingMetrics").addAnnotation(n, e, t);
    }
    function R(e) {
      var t = r(
        "AdsPerfInteractionsController",
      ).getActiveInteractionTraceAPIByInteractionComponent(
        "maiba.workspace.load",
      );
      t == null || t.cancelTrace(e, !0);
    }
    function L(e) {
      var t = r(
        "AdsPerfInteractionsController",
      ).getActiveInteractionTraceAPIByInteractionComponent(
        "maiba.workspace.load",
      );
      t == null || t.failTrace(e, !0);
    }
    function E(e, t) {
      var n,
        o = t === void 0 ? h() : t;
      o != null &&
        ((n = r("InteractionTracingMetrics").get(o)) == null
          ? void 0
          : n.markerPoints[e]) == null &&
        r("InteractionTracingMetrics").addMarkerPoint(o, e, "AppTiming");
    }
    function k(t) {
      var n = r("InteractionTracingMetrics").get(t);
      n == null ||
        n.completed != null ||
        n.wasCanceled ||
        n.markerPoints.first_token_displayed != null ||
        (r("InteractionTracingMetrics").addAnnotation(
          t,
          "first_token_display_semantics",
          "actual_model_text_v2",
        ),
        r("InteractionTracingMetrics").addFirstMarkerPoint(
          t,
          "first_token_displayed",
          "AppTiming",
          (e || (e = r("performanceNow")))(),
        ));
    }
    function I(t, n) {
      var o = r("InteractionTracingMetrics").get(t);
      o == null ||
        o.qplAction != null ||
        o.wasCanceled ||
        o.markerPoints.r21_preamble_displayed != null ||
        (r("InteractionTracingMetrics").addAnnotation(
          t,
          "r21_preamble_semantics",
          "server_message_update_v1",
        ),
        r("InteractionTracingMetrics").addFirstMarkerPoint(
          t,
          "r21_preamble_displayed",
          "AppTiming",
          n != null ? n : (e || (e = r("performanceNow")))(),
        ));
    }
    var T = 1e3,
      D = new Map();
    function x(e, t) {
      var n = e == null ? null : r("InteractionTracingMetrics").get(e);
      if (e == null || n == null || n.qplAction != null) return !1;
      var o = D.get(e);
      if (o != null && (o === t || o !== "SUCCESS")) return !1;
      if ((D.set(e, t), D.size > T)) {
        var a = D.keys().next().value;
        a != null && D.delete(a);
      }
      return (
        r("InteractionTracingMetrics").addAnnotation(
          e,
          "r21_terminal_outcome",
          t,
        ),
        r("InteractionTracingMetrics").addAnnotation(
          e,
          "r21_outcome_semantics",
          "client_terminal_v1",
        ),
        !0
      );
    }
    function $(e, t) {
      var n = h();
      n != null && r("InteractionTracingMetrics").addAnnotation(n, e, t);
    }
    function P(e, t) {
      var n = h();
      n != null && r("InteractionTracingMetrics").addAnnotationBoolean(n, e, t);
    }
    function N() {
      var e, t, n;
      return (e =
        (t = q("maiba.chat.open")) != null
          ? t
          : (n = c) == null
            ? void 0
            : n.interactionID) != null
        ? e
        : null;
    }
    function M(e, t) {
      var n = N();
      n != null && r("InteractionTracingMetrics").addAnnotation(n, e, t);
    }
    var w = new Set([
      "START_CHAT_FROM_FAB_FOOTER",
      "START_CHAT_FROM_GLOBAL_LEFT_NAV",
    ]);
    function A(e) {
      var t,
        n,
        o,
        a = q("maiba.chat.open");
      if (a != null) {
        var i = r("InteractionTracingMetrics").get(a),
          l =
            i == null || (t = i.annotations.string) == null
              ? void 0
              : t.start_callsite;
        i == null ||
          i.qplAction != null ||
          i.wasCanceled ||
          l == null ||
          !w.has(l) ||
          ((n = i.annotations.bool) == null ? void 0 : n.is_sending_message) ===
            !0 ||
          ((o = i.annotations.string) == null
            ? void 0
            : o.open_chat_close_reason) != null ||
          i.markerPoints.null_state_mounted != null ||
          r("InteractionTracingMetrics").addAnnotation(
            a,
            "open_chat_close_reason",
            e,
          );
      }
    }
    function F(e) {
      var t, n;
      if (q("maiba.chat.open") === e) {
        var o = r("InteractionTracingMetrics").get(e);
        o == null ||
          o.completed != null ||
          o.qplAction != null ||
          ((t = o.annotations.string) == null ? void 0 : t.start_callsite) !==
            "START_CHAT_FROM_FAB_FOOTER" ||
          ((n = o.annotations.bool) == null ? void 0 : n.is_sending_message) !==
            !1 ||
          o.markerPoints.null_state_mounted == null ||
          o.markerPoints.null_state_primary_content_loaded != null ||
          o.markerPoints.null_state_primary_content_visible != null ||
          o.markerPoints.visuallyComplete != null ||
          r("InteractionTracingMetrics").addAnnotation(
            e,
            "open_chat_close_reason",
            "panel_closed_before_content_visible",
          );
      }
    }
    function O(e, t) {
      var n = N();
      n != null && r("InteractionTracingMetrics").addAnnotationBoolean(n, e, t);
    }
    function B(e) {
      var t,
        n = N();
      (n != null &&
        ((t = r("InteractionTracingMetrics").get(n)) == null
          ? void 0
          : t.markerPoints[e]) == null &&
        r("InteractionTracingMetrics").addMarkerPoint(n, e, "AppTiming"),
        e === "first_token_displayed" && d());
    }
    function W(e) {
      var t,
        n = N(),
        o = "null_state_primary_content_visible";
      n == null ||
        ((t = r("InteractionTracingMetrics").get(n)) == null
          ? void 0
          : t.markerPoints[o]) != null ||
        (r("InteractionTracingMetrics").addAnnotation(
          n,
          "null_state_primary_content_type",
          e,
        ),
        r("InteractionTracingMetrics").addMarkerPoint(n, o, "AppTiming"));
    }
    function q(e) {
      var t = r("AdsPerfInteractionsController").getAllOngoingInteraction();
      if (t.size > 0 && t.get(e)) {
        var n;
        return (n = t.get(e)) == null ? void 0 : n.interactionID;
      }
      return null;
    }
    ((l.holdMAIBAOpenChatLogging = m),
      (l.getMAIBASendMessageComponentName = p),
      (l.getMAIBASendMessageInteractionName = _),
      (l.getMAIBASendMessageQPLMarkerId = f),
      (l.getMAIBASendMessageQPLEvent = g),
      (l.getActiveHeroTracingMessageInteractionID = h),
      (l.getActiveHeroTracingWorkspaceLoadInteractionID = y),
      (l.startMAIBAWorkspaceLoadInteraction = C),
      (l.ensureMAIBAWorkspaceLoadInteraction = b),
      (l.addMAIBAWorkspaceLoadMarkerPoint = v),
      (l.addMAIBAWorkspaceLoadAnnotation = S),
      (l.cancelMAIBAWorkspaceLoadInteraction = R),
      (l.failMAIBAWorkspaceLoadInteraction = L),
      (l.addMAIBASendMessageMarkerPoint = E),
      (l.addMAIBAFirstTokenDisplayedForInteraction = k),
      (l.addMAIBAPreambleDisplayedForInteraction = I),
      (l.annotateR21TerminalOutcome = x),
      (l.addMAIBASendMessageAnnotation = $),
      (l.addMAIBASendMessageBooleanAnnotation = P),
      (l.getActiveHeroTracingOpenMaibaChatInteractionID = N),
      (l.addMAIBAOpenChatAnnotation = M),
      (l.annotateMAIBAOpenChatExitBeforeReady = A),
      (l.annotateMAIBAOpenChatEarlyClose = F),
      (l.addMAIBAOpenChatBooleanAnnotation = O),
      (l.addMAIBAOpenChatMarkerPoint = B),
      (l.addMAIBANullStatePrimaryContentVisible = W));
  },
  98,
);
