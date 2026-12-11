__d(
  "MAIBAFabAYMTLogging",
  [
    "AYMTClientSideLogging",
    "FBLogger",
    "MAIBAFABNotificationToastStore",
    "MAIBAFabIssueTypes",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "support_intent_dora:",
      s = new Set(),
      u = new Map();
    function c(e) {
      if (e == null || e === "") return null;
      try {
        return JSON.parse(e);
      } catch (e) {
        return null;
      }
    }
    function d(t) {
      var n = t.toastType;
      if (
        (n === "Conversation" ||
          n ===
            o("MAIBAFABNotificationToastStore").PROACTIVE_PROMO_TOAST_TYPE ||
          n ===
            o("MAIBAFABNotificationToastStore").RECOMMENDATION_TOAST_TYPE) &&
        t.externalConversationId != null &&
        t.externalConversationId !== ""
      ) {
        var r;
        return (
          "maiba_async_insight:" +
          JSON.stringify({
            conversation_id: t.externalConversationId,
            toast_type: n,
            trigger: (r = t.trigger) != null ? r : null,
          })
        );
      }
      return n == null ||
        !o("MAIBAFABNotificationToastStore").isSupportIntentDoRAToastType(n)
        ? null
        : e +
            JSON.stringify({
              conversation_id: t.externalConversationId,
              notification_type: n,
              source: "support_intent_dora",
            });
    }
    function m(e) {
      return (
        e.isIssue === !0 &&
        o("MAIBAFabIssueTypes").isMAIBAFabAccountWideIssueType(e.toastType)
      );
    }
    function p(e, t) {
      try {
        r("FBLogger")("MAIBA", "fab_issue_aymt_logging_failed")
          .catching(r("getErrorSafe")(t))
          .warn("Could not log the AYMT %s for an issue notification", e);
      } catch (e) {}
    }
    function _(e) {
      try {
        var t = e.toastId;
        if (!m(e) || t == null || s.has(t)) return;
        var n = e.aymtTrackingData,
          r = c(n);
        if (n == null || r == null) return;
        u.set(t, n);
        var a = d(e);
        (a == null
          ? o("AYMTClientSideLogging").logImpressionNew(r)
          : o("AYMTClientSideLogging").logImpressionNew(r, a),
          s.add(t));
      } catch (e) {
        p("impression", e);
      }
    }
    function f(e) {
      try {
        if (!m(e)) return;
        var t = c(e.aymtTrackingData);
        if (t == null) return;
        var n = d(e);
        n == null
          ? o("AYMTClientSideLogging").logClickNew(t)
          : o("AYMTClientSideLogging").logClickNew(t, n);
      } catch (e) {
        p("click", e);
      }
    }
    function g(e) {
      try {
        var t = c(u.get(e));
        t != null && o("AYMTClientSideLogging").logClickNew(t);
      } catch (e) {
        p("click", e);
      }
    }
    function h(e) {
      try {
        if (!m(e)) return;
        var t = c(e.aymtTrackingData);
        if (t == null) return;
        o("AYMTClientSideLogging").logXoutNew(t);
      } catch (e) {
        p("xout", e);
      }
    }
    ((l.parseMAIBAFabAYMTData = c),
      (l.getMAIBAFabNotificationLoggingContext = d),
      (l.logMAIBAFabIssueAYMTImpression = _),
      (l.logMAIBAFabIssueAYMTClick = f),
      (l.logMAIBAFabIssueAYMTClickForToastID = g),
      (l.logMAIBAFabIssueAYMTXout = h));
  },
  98,
);
