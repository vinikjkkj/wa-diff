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
      g = new Map();
    function h(e) {
      return p + ":" + e;
    }
    function y(e) {
      var t = r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
        e,
      );
      t != null &&
        (_.set(e, t),
        t.lockInteractionLogging(p),
        o("AdsPerfInteractionVCHolder").startVCHolder(e, h(e), m),
        I(e, "in_flight"));
    }
    function C(e) {
      var t;
      o("AdsPerfInteractionVCHolder").endVCHolder(e, h(e));
      var n =
        (t = _.get(e)) != null
          ? t
          : r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(e);
      (n == null || n.unlockInteractionLogging(p), _.delete(e));
      var a = g.get(e);
      a != null && (r("clearTimeout")(a.timeoutID), g.delete(e));
    }
    var b = !1,
      v = null,
      S = new Map(),
      R = new Set();
    function L(e) {
      if ((f.add(e), f.size > u)) {
        var t = f.values().next().value;
        t != null && f.delete(t);
      }
    }
    function E(e) {
      var t, n, o, a;
      if (!(f.has(e) || R.has(e) || !r("gkx")("14030"))) {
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
          ne(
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
    function k(e) {
      (E(e), f.delete(e), C(e), R.delete(e), e === v && (b = !1));
    }
    function I(e, t) {
      var n = g.get(e);
      if (n != null) {
        if (n.phase === t || t === "in_flight") return;
        r("clearTimeout")(n.timeoutID);
      }
      var o = r("setTimeout")(
        function () {
          (g.delete(e),
            r("InteractionTracingMetrics").addAnnotation(
              e,
              "terminal_hold_timeout",
              t,
            ),
            t === "in_flight" && D(e),
            k(e));
        },
        t === "display" ? d : c,
      );
      g.set(e, { phase: t, timeoutID: o });
    }
    function T(e) {
      _.has(e) && I(e, "display");
    }
    function D(e) {
      var t,
        n =
          (t = r("InteractionTracingMetrics").get(e)) == null
            ? void 0
            : t.markerPoints;
      (n == null ? void 0 : n.final_token_received) == null &&
        ne(
          e,
          "FAIL",
          (n == null ? void 0 : n.request_sent_to_server) == null
            ? "request_not_sent"
            : "no_response",
        );
    }
    var x = null,
      $ = !1,
      P = r("FBLogger")("axp_maiba_foundations_ux");
    function N() {
      var e,
        t = v;
      if (t != null) {
        (((e = r("InteractionTracingMetrics").get(t)) == null ||
        (e = e.markerPoints) == null
          ? void 0
          : e.request_sent_to_server) != null && L(t),
          k(t));
        var n = r("InteractionTracingMetrics").get(t);
        if ((n == null ? void 0 : n.completed) != null) {
          var o = r(
            "AdsPerfInteractionsController",
          ).getActiveInteractionTraceAPI(t);
          r("gkx")("25671") && o != null && o.forceCompleteTrace();
        }
      }
    }
    function M(t, n) {
      t != null &&
        (r("InteractionTracingMetrics").addFirstMarkerPoint(
          t,
          "final_token_received",
          "AppTiming",
          (e || (e = r("performanceNow")))(),
        ),
        T(t));
    }
    function w(e, t) {
      e == null || !R.has(e) || M(e, t);
    }
    function A(e) {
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
    function F(e) {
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
    function O(e) {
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
          F(e),
        );
    }
    function B(t, n) {
      t != null &&
        (r("InteractionTracingMetrics").addFirstMarkerPoint(
          t,
          "final_token_displayed",
          "AppTiming",
          (e || (e = r("performanceNow")))(),
        ),
        C(t));
    }
    function W(e) {
      e != null &&
        r("gkx")("25671") &&
        r("InteractionTracingMetrics").addMetadata(e, "success_on_unload", 1);
    }
    function q(e) {
      var t,
        n = v;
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
    function U(e, t, n) {
      var o,
        a = n != null ? he(n) : v;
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
    function V(e) {
      var t = e.message.toLowerCase();
      return t.includes("network") ||
        t.includes("failed to fetch") ||
        t.includes("disconnect") ||
        t.includes("timeout") ||
        t.includes("socket")
        ? "network"
        : "server";
    }
    function H() {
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
    function G(e) {
      var t, n;
      (P.warn("Error updating ads ai consent status", e.toString()),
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
    var z = r("runOnce")(function () {
      r("AdsPerfInteractionsController").addEventListener(
        o("MAIBAObservabilityUtils").getMAIBASendMessageInteractionName(),
        "end",
        function (e) {
          var t,
            n = e.interactionID;
          ((t = r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
            n,
          )) == null ||
            t.onBeforeLog(function () {
              return O(n);
            }),
            r("InteractionTracingMetrics").addMarkerPoint(
              n,
              o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName() +
                "_end",
              "AppTiming",
            ));
        },
      );
    });
    function j(e) {
      var t = e != null ? e : v;
      t != null &&
        r("InteractionTracingMetrics").addAnnotationBoolean(
          t,
          "is_error_notice_shown",
          !0,
        );
    }
    function K(e, t) {
      P.warn(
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
    function Q(e, t) {
      if (e !== "") {
        if (!S.has(e) && S.size >= u) {
          var n = S.keys().next().value;
          n != null && S.delete(n);
        }
        S.set(e, t);
      }
    }
    function X(e) {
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
    function Y(e) {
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
        (x = null),
        ($ = !1),
        N(),
        (b = s));
      var C = r("AdsPerfInteractionsController").startInteraction(
        o("MAIBAObservabilityUtils").getMAIBASendMessageInteractionName(),
        c === "SHADOW"
          ? r("AdsAIUserInteractionSources").SHADOW_TRAFFIC
          : r("AdsAIUserInteractionSources").USER_SENT_MESSAGE_IN_CHAT,
        { isVeryLongInteraction: !0 },
      );
      ((v = C), y(C), Q(d, C), s && R.add(C));
      var S = o("ALToolTab").getCurrentToolTab(),
        L = S.tab,
        E = S.tool;
      return (
        r("AdsPerfInteractionsController").addCustomInteractionAnnotation(
          o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
          {
            app_surface: E,
            contains_attachment: t,
            contains_quote: g != null,
            conversation_id: a,
            entrypoint: n != null ? n : "",
            is_shadow_traffic: c === "SHADOW",
            is_v3_flow: s,
            is_web_platform_chat: !0,
            message_source: i ? "out_of_chat" : "chat",
            message_type: c != null ? c : "",
            offline_threading_id: d,
            originating_mid_chat_prompt_bot_response_id: m != null ? m : "",
            prompt_id: p != null ? p : "",
            prompt_index: _ != null ? _ : null,
            prompt_source: f != null ? f : "",
            quote_from_out_of_chat:
              g != null && g.source
                ? (g == null ? void 0 : g.source) === "FROM_PAGE"
                : null,
            referrer_tab: L != null ? L : "",
            referrer_tool: E != null ? E : "",
          },
        ),
        h != null &&
          r("InteractionTracingMetrics").addAnnotation(
            C,
            "send_message_version",
            h,
          ),
        X(C),
        z(),
        r("InteractionTracingMetrics").addJoinId(C, d),
        r("gkx")("15770") &&
          r("InteractionTracingMetrics").addAnnotation(C, "user_query", u),
        C
      );
    }
    function J(e) {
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
    function Z(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "collecting_client_context_start",
        "AppTiming",
      );
    }
    function ee(e, t) {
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
    function te(e) {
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
    function ne(e, t, n) {
      if (e != null) {
        if (
          (L(e),
          n != null &&
            r("InteractionTracingMetrics").addAnnotation(
              e,
              "terminal_reason",
              n,
            ),
          t === "FAIL")
        )
          r("InteractionTracingMetrics").addMetadata(e, "isError", 1);
        else if (t === "CANCEL") {
          var o;
          (o = r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
            e,
          )) == null || o.cancelTrace("maiba_client_stop", !0);
        }
      }
    }
    function re(e, t, n, r) {
      (t === void 0 && (t = "SUCCESS"),
        ne(e, t, n),
        e != null && (t === "SUCCESS" && r === !0 ? T(e) : k(e)));
    }
    function oe(e) {
      (L(e), k(e));
    }
    function ae(e, t) {
      (t != null && (L(t), k(t)),
        r("AdsPerfInteractionsController").annotateFailure(
          o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
          i.id,
          { error: e },
        ));
    }
    function ie(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v2_mutation_load_start",
        "AppTiming",
      );
    }
    function le(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v2_mutation_load_end",
        "AppTiming",
      );
    }
    function se(e) {
      var t = v;
      t == null ||
        !b ||
        $ ||
        (($ = !0),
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
    function ue(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v3_mutation_ack_received",
        "AppTiming",
      );
    }
    function ce() {
      v != null &&
        r("InteractionTracingMetrics").addMarkerPoint(
          v,
          "mutation_completed",
          "AppTiming",
        );
    }
    function de(e, t) {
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
          "terminal_reason",
          "mutation_error",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "error_source",
          "mutation",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "error_message",
          e.message,
        ),
        r("InteractionTracingMetrics").addMetadata(n, "errorComponent", i.id),
        r("AdsPerfInteractionsController").annotateFailure(
          o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
          i.id,
          { error: e },
        ),
        k(n));
      var a = r("InteractionTracingMetrics").get(n);
      a != null &&
        a.completed == null &&
        r("InteractionTracingMetrics").complete(n);
    }
    function me(e, t) {
      var n = t != null ? t : v;
      n != null &&
        (r("InteractionTracingMetrics").addAnnotation(
          n,
          "error_source",
          "subscription",
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "subscription_error",
          e.message,
        ),
        r("InteractionTracingMetrics").addAnnotation(
          n,
          "subscription_error_type",
          V(e),
        ),
        t == null && (x = e));
    }
    function pe(e) {
      v != null &&
        r("InteractionTracingMetrics").addAnnotation(v, "recovery_trigger", e);
    }
    function _e(e) {
      if (v != null) {
        if (
          (r("InteractionTracingMetrics").addAnnotation(
            v,
            "recovery_outcome",
            e,
          ),
          e === "fail" && x != null)
        ) {
          var t = x;
          r("AdsPerfInteractionsController").annotateFailure(
            o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
            i.id,
            { error: t },
          );
        }
        x = null;
      }
    }
    function fe(e, t, n) {
      e === void 0 && (e = "SUCCESS");
      var r = t != null ? t : v;
      r == null || !R.has(r) || (ne(r, e, n), k(r));
    }
    function ge(e, t, n) {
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
    function he(e, t) {
      var n;
      return e == null ? null : (n = S.get(e)) != null ? n : null;
    }
    function ye(e, t) {
      return e == null ? b : R.has(e);
    }
    var Ce = {
      logBeforeCommitMutation: J,
      logBotResponseDelivered: W,
      logCompleteResponseDisplayed: B,
      logCompleteResponseReceived: M,
      logConsentUpdateError: G,
      logConsentUpdateSuccess: H,
      logCopilotOrganicInEditor: ge,
      logEmptyStringECIDOrigin: K,
      logErrorNoticeShown: j,
      logFirstAnswerChunkReceived: A,
      logFirstMutationResponse: te,
      logGetClientContextEnd: ee,
      logGetClientContextStart: Z,
      logMutationCancelled: oe,
      logMutationComplete: re,
      logMutationError: ae,
      logR23ConfirmationCardMounted: q,
      logR23PlanCardMounted: U,
      logRecoveryAttempt: pe,
      logRecoveryOutcome: _e,
      logSendMessageStart: Y,
      logSubscriptionError: me,
      logTerminalResponseReceived: w,
      logV2MutationLoadEnd: le,
      logV2MutationLoadStart: ie,
      logV3FlowComplete: fe,
      logV3MutationAck: ue,
      logV3MutationCompleted: ce,
      logV3MutationFailed: de,
      logV3SubscriptionDataReceived: se,
    };
    ((l.getMAIBASendInteractionID = he),
      (l.isV3FlowActive = ye),
      (l.sendMessageLogger = Ce));
  },
  98,
);
