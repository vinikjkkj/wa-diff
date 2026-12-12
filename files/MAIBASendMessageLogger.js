__d(
  "MAIBASendMessageLogger",
  [
    "ALToolTab",
    "AdsAIUserInteractionSources",
    "AdsHelpTrayIPChatUILogger",
    "AdsHelpTrayUILoggerStoreUtils",
    "AdsPerfInteractionVCHolder",
    "AdsPerfInteractionsController",
    "FBLogger",
    "InteractionTracingMetrics",
    "MAIBACommerceManagerPageContext",
    "MAIBAObservabilityUtils",
    "MAIBAR23LoggingUtils",
    "QPLInteractionTracingJoinUtils",
    "clearTimeout",
    "gkx",
    "justknobx",
    "one-trace",
    "performanceNow",
    "requireDeferred",
    "runOnce",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("requireDeferred")("MAIBAInlinedContext").__setRef(
        "MAIBASendMessageLogger",
      ),
      u = 1e3,
      c = 3e5,
      d = 1e4,
      m = "MAIBA terminal response",
      p = "maiba-terminal-response",
      _ = new Map(),
      f = new Set(),
      g = new Set();
    function h() {
      try {
        return r("justknobx")._("9028");
      } catch (e) {
        return !1;
      }
    }
    function y() {
      try {
        return r("justknobx")._("9029");
      } catch (e) {
        return !1;
      }
    }
    function C(e) {
      if ((g.add(e), g.size > u)) {
        var t = g.values().next().value;
        t != null && g.delete(t);
      }
    }
    function b(e, t) {
      if (h()) {
        var n = r("InteractionTracingMetrics").get(e);
        if (
          !(
            (n == null ? void 0 : n.completed) != null ||
            (n == null ? void 0 : n.wasCanceled) === !0
          )
        ) {
          var o =
            t != null
              ? t
              : r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
                  e,
                );
          o == null || o.forceCompleteTrace();
        }
      }
    }
    var v = new Map();
    function S(e) {
      return p + ":" + e;
    }
    function R(e) {
      var t = r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
        e,
      );
      t != null &&
        (_.set(e, t),
        t.lockInteractionLogging(p),
        o("AdsPerfInteractionVCHolder").startVCHolder(e, S(e), m),
        N(e, "in_flight"));
    }
    function L(e) {
      var t;
      o("AdsPerfInteractionVCHolder").endVCHolder(e, S(e));
      var n =
        (t = _.get(e)) != null
          ? t
          : r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(e);
      (n == null || n.unlockInteractionLogging(p), _.delete(e));
      var a = v.get(e);
      a != null && (r("clearTimeout")(a.timeoutID), v.delete(e));
    }
    var E = !1,
      k = null,
      I = new Map(),
      T = new Set(),
      D = new Set();
    function x(e) {
      if ((f.add(e), f.size > u)) {
        var t = f.values().next().value;
        t != null && f.delete(t);
      }
    }
    function $(e) {
      var t, n, o, a;
      if (!(f.has(e) || T.has(e) || !r("gkx")("14030"))) {
        var i = r("InteractionTracingMetrics").get(e);
        i == null ||
          i.qplAction != null ||
          i.wasCanceled === !0 ||
          ((t = i.annotations) == null || (t = t.int) == null
            ? void 0
            : t.aborted) === 1 ||
          ((n = i.markerPoints) == null ? void 0 : n.final_token_received) !=
            null ||
          ((o = i.annotations) == null || (o = o.int) == null
            ? void 0
            : o.isError) === 1 ||
          me(
            e,
            "FAIL",
            ((a = i.markerPoints) == null
              ? void 0
              : a.request_sent_to_server) == null
              ? "request_not_sent"
              : "no_declared_outcome",
          );
      }
    }
    function P(e, t) {
      var n;
      (t === void 0 && (t = !1), $(e));
      var o =
        (n = _.get(e)) != null
          ? n
          : r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(e);
      (f.delete(e),
        g.delete(e),
        L(e),
        t && b(e, o),
        T.delete(e),
        D.delete(e),
        e === k && (E = !1));
    }
    function N(e, t) {
      var n = v.get(e);
      if (n != null) {
        if (n.phase === t || t === "in_flight") return;
        r("clearTimeout")(n.timeoutID);
      }
      var o = r("setTimeout")(
        function () {
          (v.delete(e),
            r("InteractionTracingMetrics").addAnnotation(
              e,
              "terminal_hold_timeout",
              t,
            ),
            t === "in_flight" && w(e),
            P(e, !0));
        },
        t === "display" ? d : c,
      );
      v.set(e, { phase: t, timeoutID: o });
    }
    function M(e) {
      _.has(e) && N(e, "display");
    }
    function w(e) {
      var t,
        n =
          (t = r("InteractionTracingMetrics").get(e)) == null
            ? void 0
            : t.markerPoints;
      (n == null ? void 0 : n.final_token_received) == null &&
        me(
          e,
          "FAIL",
          (n == null ? void 0 : n.request_sent_to_server) == null
            ? "request_not_sent"
            : "no_response",
        );
    }
    var A = null,
      F = !1,
      O = r("FBLogger")("axp_maiba_foundations_ux");
    function B() {
      var e,
        t = k;
      if (t != null) {
        var n = r("InteractionTracingMetrics").get(t),
          o = _.get(t);
        if (
          o != null &&
          D.has(t) &&
          !f.has(t) &&
          (n == null ? void 0 : n.qplAction) == null &&
          (n == null ? void 0 : n.wasCanceled) !== !0
        ) {
          (o.cancelTrace("aborted:New Interaction", !0), P(t));
          return;
        }
        ((n == null || (e = n.markerPoints) == null
          ? void 0
          : e.request_sent_to_server) != null && x(t),
          P(t));
        var a = r("InteractionTracingMetrics").get(t);
        if ((a == null ? void 0 : a.completed) != null) {
          var i = r(
            "AdsPerfInteractionsController",
          ).getActiveInteractionTraceAPI(t);
          r("gkx")("25671") && i != null && i.forceCompleteTrace();
        }
      }
    }
    function W(t, n) {
      t != null &&
        (r("InteractionTracingMetrics").addFirstMarkerPoint(
          t,
          "final_token_received",
          "AppTiming",
          (e || (e = r("performanceNow")))(),
        ),
        M(t));
    }
    function q(e, t) {
      e == null || !T.has(e) || W(e, t);
    }
    function U(e) {
      var t;
      ((t = r("InteractionTracingMetrics").get(e)) == null
        ? void 0
        : t.markerPoints.first_answer_chunk_received) == null &&
        r("InteractionTracingMetrics").addMarkerPoint(
          e,
          "first_answer_chunk_received",
          "AppTiming",
        );
    }
    function V(e) {
      var t,
        n =
          (t = r("InteractionTracingMetrics").get(e)) == null
            ? void 0
            : t.annotations.string,
        o = n == null ? void 0 : n.cancelType;
      return o === "aborted:Unmount"
        ? "unmount"
        : o === "unload"
          ? "unload"
          : (o == null ? void 0 : o.startsWith("aborted:New Interaction")) ===
              !0
            ? "new_interaction"
            : o === "timeout" ||
                (n == null ? void 0 : n.terminal_hold_timeout) != null
              ? "timeout"
              : "other";
    }
    function H(e) {
      var t,
        n =
          (t = r("InteractionTracingMetrics").get(e)) == null
            ? void 0
            : t.markerPoints;
      (n == null ? void 0 : n.first_answer_chunk_received) == null ||
        n.first_token_received != null ||
        r("InteractionTracingMetrics").addAnnotation(
          e,
          "response_undisplayed",
          V(e),
        );
    }
    function G(t, n) {
      if (t != null) {
        var o = r("InteractionTracingMetrics").get(t);
        if (
          !(
            (o == null ? void 0 : o.qplAction) != null ||
            (o == null ? void 0 : o.wasCanceled) === !0
          )
        ) {
          if (
            (r("InteractionTracingMetrics").addFirstMarkerPoint(
              t,
              "final_token_displayed",
              "AppTiming",
              (e || (e = r("performanceNow")))(),
            ),
            !f.has(t))
          ) {
            C(t);
            return;
          }
          P(t, !0);
        }
      }
    }
    function z(e) {
      e != null &&
        r("gkx")("25671") &&
        r("InteractionTracingMetrics").addMetadata(e, "success_on_unload", 1);
    }
    function j(e) {
      var t,
        n = k;
      n != null &&
        (r("InteractionTracingMetrics").addAnnotationBoolean(
          n,
          "r23_confirmation_card_present",
          !0,
        ),
        e != null &&
          e !== "" &&
          r("InteractionTracingMetrics").addAnnotation(n, "bot_response_id", e),
        ((t = r("InteractionTracingMetrics").get(n)) == null
          ? void 0
          : t.markerPoints.r23_confirmation_card_mounted) == null &&
          r("InteractionTracingMetrics").addMarkerPoint(
            n,
            "r23_confirmation_card_mounted",
            "AppTiming",
          ));
    }
    function K(e, t, n) {
      var o,
        a = n != null ? Te(n) : k;
      a == null ||
        ((o = r("InteractionTracingMetrics").get(a)) == null
          ? void 0
          : o.markerPoints.r23_plan_card_mounted) != null ||
        (r("InteractionTracingMetrics").addAnnotation(
          a,
          "r23_plan_card_render",
          t,
        ),
        r("InteractionTracingMetrics").addAnnotation(a, "bot_response_id", e),
        r("InteractionTracingMetrics").addMarkerPoint(
          a,
          "r23_plan_card_mounted",
          "AppTiming",
        ));
    }
    function Q(e) {
      var t = e.message.toLowerCase();
      return t.includes("network") ||
        t.includes("failed to fetch") ||
        t.includes("disconnect") ||
        t.includes("timeout") ||
        t.includes("socket")
        ? "network"
        : "server";
    }
    function X() {
      var e, t;
      o("AdsHelpTrayUILoggerStoreUtils").logHelpTrayEvents("general", {
        event_type: "consent_mutation_success",
        source: "maiba_explicit_consent_guidance",
        surface:
          (e =
            (t = s.getModuleIfRequired()) == null ||
            (t = t.getInlinedContext()) == null
              ? void 0
              : t.surface) != null
            ? e
            : "",
      });
    }
    function Y(e) {
      var t, n;
      (O.warn("Error updating ads ai consent status", e.toString()),
        o("AdsHelpTrayUILoggerStoreUtils").logHelpTrayEvents("general", {
          event_type: "consent_mutation_failure",
          source: "maiba_explicit_consent_guidance",
          surface:
            (t =
              (n = s.getModuleIfRequired()) == null ||
              (n = n.getInlinedContext()) == null
                ? void 0
                : n.surface) != null
              ? t
              : "",
        }));
    }
    var J = "commerce_manager.",
      Z = null;
    function ee(e) {
      var t,
        n =
          (t = r("InteractionTracingMetrics").get(e)) == null ||
          (t = t.annotations.string) == null
            ? void 0
            : t.referrer;
      n == null ||
        !n.startsWith(J) ||
        (r("InteractionTracingMetrics").addAnnotation(e, "start_route", n),
        r("InteractionTracingMetrics").addAnnotation(
          e,
          "current_route",
          Z != null ? Z : n,
        ));
    }
    var te = r("runOnce")(function () {
      (r("one-trace").subscribe("trace-policy-set", function (e) {
        (e.traceType === "INITIAL_LOAD" || e.traceType === "NAVIGATION") &&
          (Z = e.tracePolicy);
      }),
        r("AdsPerfInteractionsController").addEventListener(
          o("MAIBAObservabilityUtils").getMAIBASendMessageInteractionName(),
          "end",
          function (e) {
            var t,
              n = e.interactionID;
            ((t = r(
              "AdsPerfInteractionsController",
            ).getActiveInteractionTraceAPI(n)) == null ||
              t.onBeforeLog(function () {
                (H(n), ee(n));
              }),
              r("InteractionTracingMetrics").addMarkerPoint(
                n,
                o(
                  "MAIBAObservabilityUtils",
                ).getMAIBASendMessageComponentName() + "_end",
                "AppTiming",
              ));
          },
        ));
    });
    function ne(e) {
      var t = e != null ? e : k;
      t != null &&
        r("InteractionTracingMetrics").addAnnotationBoolean(
          t,
          "is_error_notice_shown",
          !0,
        );
    }
    function re(e, t) {
      O.warn(
        t != null
          ? "Send message mutation called by '" +
              e +
              "' with empty string ECID from entry point: " +
              t +
              "."
          : "Send message mutation called by '" +
              e +
              "' with empty string ECID with no entry point.",
      );
    }
    function oe(e, t) {
      if (e !== "") {
        if (!I.has(e) && I.size >= u) {
          var n = I.keys().next().value;
          n != null && I.delete(n);
        }
        I.set(e, t);
      }
    }
    function ae(e) {
      var t = o(
        "MAIBACommerceManagerPageContext",
      ).getMAIBACommerceManagerPageContext();
      t != null &&
        (r("InteractionTracingMetrics").addAnnotation(
          e,
          "catalog_id",
          t.catalog_id,
        ),
        t.product_set_id != null &&
          r("InteractionTracingMetrics").addAnnotation(
            e,
            "product_set_id",
            t.product_set_id,
          ));
    }
    function ie(e) {
      var t = o("ALToolTab").getCurrentToolTab(),
        n = t.tab,
        r = t.tool,
        a = r != null ? r : null;
      a != null && a !== "" && ((e.app_surface = a), (e.referrer_tool = a));
      var i = n != null ? n : null;
      i != null && i !== "" && (e.referrer_tab = i);
    }
    function le(e) {
      var t = e.containsAttachment,
        n = e.entrypoint,
        a = e.externalConversationId,
        i = e.isSentFromOutOfChat,
        l = e.isV3Flow,
        s = l === void 0 ? !1 : l,
        u = e.message,
        c = e.messageType,
        d = e.offlineThreadingId,
        m = e.originatingMidChatPromptBotResponseId,
        p = e.promptId,
        _ = e.promptIndex,
        f = e.promptSource,
        g = e.quoteData,
        h = e.sendMessageVersion;
      (n != null &&
        o(
          "AdsHelpTrayIPChatUILogger",
        ).logAdsAIMarketingProEntrypointConversations(n, a),
        (A = null),
        (F = !1),
        B(),
        (E = s));
      var y = r("AdsPerfInteractionsController").startInteraction(
        o("MAIBAObservabilityUtils").getMAIBASendMessageInteractionName(),
        c === "SHADOW"
          ? r("AdsAIUserInteractionSources").SHADOW_TRAFFIC
          : r("AdsAIUserInteractionSources").USER_SENT_MESSAGE_IN_CHAT,
        { isVeryLongInteraction: !0 },
      );
      ((k = y), R(y), oe(d, y), s && T.add(y));
      var C = {
        contains_attachment: t,
        contains_quote: g != null,
        conversation_id: a,
        is_shadow_traffic: c === "SHADOW",
        is_v3_flow: s,
        is_web_platform_chat: !0,
        message_source: i ? "out_of_chat" : "chat",
        offline_threading_id: d,
        prompt_index: _ != null ? _ : null,
        quote_from_out_of_chat:
          g != null && g.source
            ? (g == null ? void 0 : g.source) === "FROM_PAGE"
            : null,
      };
      ie(C);
      var b = n != null ? n : null;
      b != null && b !== "" && (C.entrypoint = b);
      var v = c != null ? c : null;
      (v != null &&
        v !== "" &&
        ((C.message_type = v), (C.client_message_type = v)),
        m != null &&
          m !== "" &&
          (C.originating_mid_chat_prompt_bot_response_id = m),
        p != null && p !== "" && (C.prompt_id = p));
      var S = f != null ? f : null;
      return (
        S != null && S !== "" && (C.prompt_source = S),
        r("AdsPerfInteractionsController").addCustomInteractionAnnotation(
          o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
          C,
        ),
        h != null &&
          r("InteractionTracingMetrics").addAnnotation(
            y,
            "send_message_version",
            h,
          ),
        ae(y),
        te(),
        r("gkx")("30323")
          ? o("QPLInteractionTracingJoinUtils").setJoinIdForInteraction(y, d, {
              actionPriority: 2,
              closeSession: 300,
              sourceIsPrimary: !0,
            })
          : r("InteractionTracingMetrics").addJoinId(y, d),
        r("gkx")("15770") &&
          r("InteractionTracingMetrics").addAnnotation(y, "user_query", u),
        y
      );
    }
    function se(e) {
      (r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "request_sent_to_server",
        "AppTiming",
      ),
        o("QPLInteractionTracingJoinUtils").addAlignmentPointForInteraction(
          e,
          0,
        ));
    }
    function ue(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "collecting_client_context_start",
        "AppTiming",
      );
    }
    function ce(e, t) {
      (r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "collecting_client_context_end",
        "AppTiming",
      ),
        t != null &&
          r("InteractionTracingMetrics").addAnnotation(
            e,
            "client_context_fallback",
            t,
          ));
    }
    function de(e) {
      (o("QPLInteractionTracingJoinUtils").addAlignmentPointForInteraction(
        e,
        3,
      ),
        r("InteractionTracingMetrics").addMarkerPoint(
          e,
          "ack_from_server_received",
          "AppTiming",
        ));
    }
    function me(e, t, n) {
      if (e != null) {
        if (
          (x(e),
          r("InteractionTracingMetrics").addAnnotation(
            e,
            "client_terminal_outcome",
            t,
          ),
          o("MAIBAObservabilityUtils").annotateR21TerminalOutcome(e, t),
          n != null &&
            n !== "" &&
            (r("InteractionTracingMetrics").addAnnotation(
              e,
              "terminal_reason",
              n,
            ),
            r("InteractionTracingMetrics").addAnnotation(
              e,
              "client_terminal_reason",
              n,
            )),
          t === "FAIL")
        )
          r("InteractionTracingMetrics").addMetadata(e, "isError", 1);
        else if (t === "CANCEL") {
          var a;
          (a = r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
            e,
          )) == null || a.cancelTrace("maiba_client_stop", !0);
        }
      }
    }
    function pe(e, t, n, o) {
      if ((t === void 0 && (t = "SUCCESS"), e != null)) {
        var a = r("InteractionTracingMetrics").get(e);
        if (
          (a == null ? void 0 : a.qplAction) != null ||
          (a == null ? void 0 : a.wasCanceled) === !0
        )
          return;
        (me(e, t, n),
          t === "SUCCESS" && o === !0 && !g.has(e)
            ? M(e)
            : P(e, t !== "CANCEL"));
      }
    }
    function _e(e, t) {
      (t === void 0 && (t = !1), t && me(e, "CANCEL"), x(e), P(e));
    }
    function fe(e, t, n) {
      if ((n === void 0 && (n = !0), t == null)) {
        n &&
          r("AdsPerfInteractionsController").annotateFailure(
            o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
            i.id,
            { error: e },
          );
        return;
      }
      var a = r("InteractionTracingMetrics").get(t);
      if (
        !(
          (a == null ? void 0 : a.qplAction) != null ||
          (a == null ? void 0 : a.wasCanceled) === !0
        )
      ) {
        if (!n) {
          (_.has(t) && D.add(t),
            T.delete(t),
            t === k && (E = !1),
            r("InteractionTracingMetrics").addAnnotation(
              t,
              "client_transport_fallback",
              "v4_to_v2",
            ));
          return;
        }
        (me(t, "FAIL"),
          r("InteractionTracingMetrics").addAnnotation(
            t,
            "client_error_source",
            "mutation",
          ),
          e.message !== "" &&
            r("InteractionTracingMetrics").addAnnotation(
              t,
              "client_error_message",
              e.message,
            ),
          ge(t, e),
          P(t));
      }
    }
    function ge(e, t) {
      (r("InteractionTracingMetrics").addMetadata(e, "errorComponent", i.id),
        r("AdsPerfInteractionsController").addErrorMetadataToInteraction(e, {
          error: t,
        }));
    }
    function he(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v2_mutation_load_start",
        "AppTiming",
      );
    }
    function ye(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v2_mutation_load_end",
        "AppTiming",
      );
    }
    function Ce(e) {
      var t = k;
      t == null ||
        !E ||
        F ||
        ((F = !0),
        r("InteractionTracingMetrics").addMarkerPoint(
          t,
          "subscription_data_received",
          "AppTiming",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          t,
          "subscription_data_received_ts",
          String(Date.now()),
        ),
        r("InteractionTracingMetrics").addAnnotation(
          t,
          "subscription_data_streaming_state",
          e,
        ));
    }
    function be(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v3_mutation_ack_received",
        "AppTiming",
      );
    }
    function ve() {
      k != null &&
        r("InteractionTracingMetrics").addMarkerPoint(
          k,
          "mutation_completed",
          "AppTiming",
        );
    }
    function Se(e, t) {
      if (t == null) {
        r("AdsPerfInteractionsController").annotateFailure(
          o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
          i.id,
          { error: e },
        );
        return;
      }
      var n = t;
      (r("InteractionTracingMetrics").addMetadata(n, "isError", 1),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "terminal_outcome",
          "FAIL",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "client_terminal_outcome",
          "FAIL",
        ),
        o("MAIBAObservabilityUtils").annotateR21TerminalOutcome(n, "FAIL"),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "terminal_reason",
          "mutation_error",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "client_terminal_reason",
          "mutation_error",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "error_source",
          "mutation",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "client_error_source",
          "mutation",
        ),
        e.message !== "" &&
          (r("InteractionTracingMetrics").addAnnotation(
            n,
            "error_message",
            e.message,
          ),
          r("InteractionTracingMetrics").addAnnotation(
            n,
            "client_error_message",
            e.message,
          )),
        ge(n, e),
        P(n));
      var a = r("InteractionTracingMetrics").get(n);
      a != null &&
        a.completed == null &&
        r("InteractionTracingMetrics").complete(n);
    }
    function Re(e, t) {
      var n = t != null ? t : k;
      n != null &&
        (r("InteractionTracingMetrics").addAnnotation(
          n,
          "error_source",
          "subscription",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "client_error_source",
          "subscription",
        ),
        e.message !== "" &&
          r("InteractionTracingMetrics").addAnnotation(
            n,
            "client_error_message",
            e.message,
          ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "subscription_error",
          e.message,
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "subscription_error_type",
          Q(e),
        ),
        t == null && (A = e));
    }
    function Le(e) {
      k != null &&
        r("InteractionTracingMetrics").addAnnotation(k, "recovery_trigger", e);
    }
    function Ee(e) {
      if (k != null) {
        if (
          (r("InteractionTracingMetrics").addAnnotation(
            k,
            "recovery_outcome",
            e,
          ),
          e === "fail" && A != null)
        ) {
          var t = A;
          r("AdsPerfInteractionsController").annotateFailure(
            o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
            i.id,
            { error: t },
          );
        }
        A = null;
      }
    }
    function ke(e, t, n) {
      e === void 0 && (e = "SUCCESS");
      var r = t != null ? t : k;
      r == null || !T.has(r) || (me(r, e, n), P(r));
    }
    function Ie(e, t, n) {
      var r = [],
        a = [],
        i = [];
      if (t != null)
        for (var l of t)
          switch (l.type) {
            case "CAMPAIGN_GROUP":
              r.push(l.id);
              break;
            case "CAMPAIGN":
              a.push(l.id);
              break;
            case "ADGROUP":
              i.push(l.id);
              break;
          }
      if (n !== !0) {
        o("MAIBAR23LoggingUtils").logMAIBAR23Event({
          adgroupIDs: i,
          campaignGroupIDs: r,
          campaignIDs: a,
          conversationID: e,
          event: "copilot_organic_in_editor_eligibility_fix",
        });
        return;
      }
      o("MAIBAR23LoggingUtils").logMAIBAR23Event({
        adgroupIDs: i,
        campaignGroupIDs: r,
        campaignIDs: a,
        conversationID: e,
        event: "copilot_organic_in_editor",
      });
    }
    function Te(e, t) {
      var n;
      return e == null ? null : (n = I.get(e)) != null ? n : null;
    }
    function De(e, t) {
      return e == null ? E : T.has(e);
    }
    var xe = {
      isV2ReceivedResponseSuccessEnabled: y,
      logBeforeCommitMutation: se,
      logBotResponseDelivered: z,
      logCompleteResponseDisplayed: G,
      logCompleteResponseReceived: W,
      logConsentUpdateError: Y,
      logConsentUpdateSuccess: X,
      logCopilotOrganicInEditor: Ie,
      logEmptyStringECIDOrigin: re,
      logErrorNoticeShown: ne,
      logFirstAnswerChunkReceived: U,
      logFirstMutationResponse: de,
      logGetClientContextEnd: ce,
      logGetClientContextStart: ue,
      logMutationCancelled: _e,
      logMutationComplete: pe,
      logMutationError: fe,
      logR23ConfirmationCardMounted: j,
      logR23PlanCardMounted: K,
      logRecoveryAttempt: Le,
      logRecoveryOutcome: Ee,
      logSendMessageStart: le,
      logSubscriptionError: Re,
      logTerminalResponseReceived: q,
      logV2MutationLoadEnd: ye,
      logV2MutationLoadStart: he,
      logV3FlowComplete: ke,
      logV3MutationAck: be,
      logV3MutationCompleted: ve,
      logV3MutationFailed: Se,
      logV3SubscriptionDataReceived: Ce,
    };
    ((l.getMAIBASendInteractionID = Te),
      (l.isV3FlowActive = De),
      (l.sendMessageLogger = xe));
  },
  98,
);
