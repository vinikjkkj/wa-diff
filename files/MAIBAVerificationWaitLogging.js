__d(
  "MAIBAVerificationWaitLogging",
  [
    "MAIBASendMessageObservers",
    "MAIBAVerificationSendMessageV3Enabled",
    "MaibaFrontendRenderEventsFalcoEvent",
    "clearTimeout",
    "justknobx",
    "relay-runtime",
    "requireWeak",
    "setTimeout",
    "useMAIBAChatWithConsent",
    "useMAIBAConsentStatusRelay_data.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [3e4, 6e4, 12e4, 18e4, 3e5],
      s = 100,
      u = new Map(),
      c = new Map(),
      d = null,
      m = !1,
      p = null,
      _ = null;
    r("requireWeak")("MAIBARelayEnvironment", function (e) {
      d = e.MAIBARelayEnvironment;
    });
    function f() {
      try {
        return !r("justknobx")._("4784");
      } catch (e) {
        return !1;
      }
    }
    function g() {
      var e,
        t =
          (e = d) == null
            ? void 0
            : e.getStore().getSource().get(o("relay-runtime").ROOT_ID);
      return t != null
        ? o("relay-runtime").Record.getLinkedRecordID(t, "maiba_viewer")
        : null;
    }
    function h() {
      try {
        var e,
          t = g(),
          n =
            t != null
              ? (e = d) == null
                ? void 0
                : e.getStore().getSource().get(t)
              : null,
          r =
            n != null
              ? o("relay-runtime").Record.getValue(
                  n,
                  "is_user_consented_to_maiba",
                )
              : null;
        return typeof r == "boolean" ? r : m;
      } catch (e) {
        return m;
      }
    }
    function y(e) {
      try {
        var t,
          n,
          r = (t = d) == null ? void 0 : t.getStore().getSource(),
          a =
            r == null
              ? void 0
              : r.get(e.conversationId + "_" + e.replyOTID + "_assistant"),
          i =
            a != null
              ? o("relay-runtime").Record.getLinkedRecordID(a, "content")
              : null,
          l = i != null ? (r == null ? void 0 : r.get(i)) : null,
          s =
            a != null
              ? (n = o("relay-runtime").Record.getValue(a, "snippet")) != null
                ? n
                : l != null
                  ? o("relay-runtime").Record.getValue(l, "snippet")
                  : null
              : null,
          u =
            a != null
              ? o("relay-runtime").Record.getValue(a, "streaming_state")
              : null;
        return {
          present: a != null && typeof s == "string" && s !== "",
          terminal: u === "LLM_DONE" || u === "OVERALL_DONE",
          verificationWidget:
            typeof s == "string" &&
            (s.includes("<ixt-a2ui") ||
              s.includes("<verification-challenge-choices") ||
              (s.includes("<verification-callout") && !s.includes("```a2ui"))),
        };
      } catch (e) {
        return { present: null, terminal: null, verificationWidget: null };
      }
    }
    function C(e, t, n, o) {
      if (f()) {
        var a = y(e),
          i = e.startedAt;
        try {
          r("MaibaFrontendRenderEventsFalcoEvent").log(function () {
            var r, l, s, u;
            return {
              event_type: t,
              external_conversation_id: e.conversationId,
              metadata: {
                conversation_ack_transport: e.acknowledgementTransport,
                elapsed_ms:
                  i != null ? String(Math.max(0, Date.now() - i)) : null,
                last_submitted_challenge_id:
                  e.phase === "initial_start"
                    ? "none"
                    : (r =
                          (l = e.submitted) == null ? void 0 : l.challengeId) !=
                        null
                      ? r
                      : "unknown",
                online: String(navigator.onLine),
                outcome: n,
                phase: e.phase,
                reply_in_store: String(a.present),
                reply_terminal_in_store: String(a.terminal),
                request_offline_threading_id: e.requestOTID,
                schema_version: "2",
                threshold_ms: o != null ? String(o) : null,
                verification_session_id:
                  (s = (u = e.submitted) == null ? void 0 : u.sessionId) != null
                    ? s
                    : null,
                visibility: document.visibilityState,
                widget_error_observed: String(e.widgetError),
              },
              offline_threading_id: e.replyOTID,
            };
          });
        } catch (e) {}
      }
    }
    function b(e, t) {
      (u.delete(e.conversationId),
        e.timers.forEach(function (e) {
          return r("clearTimeout")(e);
        }),
        (e.startedAt != null || t === "consent_unobserved") &&
          C(e, "verification_wait_ended", t));
    }
    function v(t) {
      if (!f()) {
        b(t, "logging_disabled");
        return;
      }
      (t.timers.forEach(function (e) {
        return r("clearTimeout")(e);
      }),
        (t.startedAt = Date.now()),
        C(t, "verification_wait_started", "pending"),
        (t.timers = e.map(function (e) {
          return r("setTimeout")(function () {
            if (!f()) {
              b(t, "logging_disabled");
              return;
            }
            var n = y(t);
            n.present === !0 && n.terminal === !0 && n.verificationWidget === !1
              ? b(t, "reply_received_render_unobserved")
              : C(t, "verification_wait_threshold", "pending", e);
          }, e);
        })),
        t.timers.push(
          r("setTimeout")(function () {
            return b(t, "tracking_expired");
          }, 6e5),
        ));
    }
    function S() {
      var e = g(),
        t = d;
      if (!(_ != null || t == null || e == null)) {
        var n = o("relay-runtime").createOperationDescriptor(
            o("useMAIBAChatWithConsent").MAIBAChatWithConsentQuery,
            {},
          ),
          a = o("relay-runtime").createReaderSelector(
            o("relay-runtime").getFragment(
              r("useMAIBAConsentStatusRelay_data.graphql"),
            ),
            e,
            {},
            n.request,
          );
        _ = t.subscribe(t.lookup(a), function () {
          try {
            h() &&
              u.forEach(function (e) {
                e.startedAt == null && v(e);
              });
          } catch (e) {}
        });
      }
    }
    function R(e) {
      if (
        (Array.from(u.values()).forEach(function (e) {
          return b(e, "page_hide");
        }),
        !e.persisted)
      ) {
        var t = _;
        _ = null;
        var n = p;
        p = null;
        try {
          t == null || t.dispose();
        } catch (e) {}
        try {
          n == null || n();
        } catch (e) {}
      }
    }
    function L(e, t) {
      try {
        if (!f() || (e != null && (m = e), t != null && (d = t), p != null))
          return;
        (window.addEventListener("pagehide", R),
          (p = o("MAIBASendMessageObservers").addMAIBASendMessageObserver({
            onAcknowledged: function (t, n) {
              var e,
                r = u.get(t);
              if (r != null) {
                r.acknowledgementTransport =
                  (e = n == null ? void 0 : n.transport) != null ? e : null;
                var o = y(r);
                o.present === !0 &&
                  o.terminal === !0 &&
                  o.verificationWidget === !1 &&
                  b(r, "reply_received_render_unobserved");
              }
            },
            onFailed: function (t) {
              var e = u.get(t.externalConversationId);
              e != null &&
                e.replyOTID === t.botMessageOTID &&
                b(e, "send_failed");
            },
            onSent: function (t, n) {
              if (f()) {
                var e = d;
                if (
                  !(
                    e == null ||
                    !o(
                      "MAIBAVerificationSendMessageV3Enabled",
                    ).isMAIBAVerificationConversation(
                      e,
                      t.externalConversationId,
                    )
                  )
                ) {
                  var a = u.get(t.externalConversationId);
                  if ((a == null ? void 0 : a.replyOTID) !== t.botMessageOTID) {
                    if ((a != null && b(a, "superseded"), u.size >= s)) {
                      var i = u.values().next().value;
                      i != null && b(i, "tracking_evicted");
                    }
                    var l = t.text.startsWith(
                        "[System: A2UI] Challenge completed",
                      ),
                      m =
                        l ||
                        t.text.startsWith("[System: A2UI] Form submitted") ||
                        t.text.startsWith(
                          "[System: VerificationCameraCapture]",
                        ),
                      p = {
                        acknowledgementTransport: null,
                        conversationId: t.externalConversationId,
                        phase: n
                          ? "initial_start"
                          : m
                            ? "after_challenge"
                            : "followup",
                        replyOTID: t.botMessageOTID,
                        requestOTID: t.userMessageOTID,
                        startedAt: null,
                        submitted: l ? c.get(t.externalConversationId) : null,
                        timers: [],
                        widgetError: !1,
                      };
                    (c.delete(t.externalConversationId),
                      u.set(p.conversationId, p),
                      n && !h()
                        ? (S(),
                          p.timers.push(
                            r("setTimeout")(function () {
                              return b(p, "consent_unobserved");
                            }, 6e5),
                          ))
                        : v(p));
                  }
                }
              }
            },
          })));
      } catch (e) {}
    }
    function E(e, t, n) {
      if (
        f() &&
        (L(),
        e != null &&
          (c.delete(e), c.set(e, { challengeId: t, sessionId: n }), c.size > s))
      ) {
        var r = c.keys().next().value;
        r != null && c.delete(r);
      }
    }
    function k(e) {
      if (!(e.externalConversationId == null || e.offlineThreadingId == null)) {
        var t = u.get(e.externalConversationId);
        t == null ||
          t.replyOTID !== e.offlineThreadingId ||
          (e.phase === "widget_error" && (t.widgetError = !0),
          e.phase === "widget_rendered" && b(t, "widget_rendered"));
      }
    }
    ((l.initializeMAIBAVerificationWaitLogging = L),
      (l.recordMAIBAVerificationSubmission = E),
      (l.observeMAIBAVerificationWait = k));
  },
  98,
);
