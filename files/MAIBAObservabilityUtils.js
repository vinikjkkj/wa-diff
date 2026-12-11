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
      return O(p());
    }
    function y() {
      return O("maiba.workspace.load");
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
        (t = O("maiba.chat.open")) != null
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
    function w(e, t) {
      var n = N();
      n != null && r("InteractionTracingMetrics").addAnnotationBoolean(n, e, t);
    }
    function A(e) {
      var t,
        n = N();
      (n != null &&
        ((t = r("InteractionTracingMetrics").get(n)) == null
          ? void 0
          : t.markerPoints[e]) == null &&
        r("InteractionTracingMetrics").addMarkerPoint(n, e, "AppTiming"),
        e === "first_token_displayed" && d());
    }
    function F(e) {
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
    function O(e) {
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
      (l.addMAIBAOpenChatBooleanAnnotation = w),
      (l.addMAIBAOpenChatMarkerPoint = A),
      (l.addMAIBANullStatePrimaryContentVisible = F));
  },
  98,
);
