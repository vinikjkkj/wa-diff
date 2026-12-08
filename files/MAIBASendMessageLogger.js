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
        P(e, "in_flight"));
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
      T = new Set();
    function D(e) {
      if ((f.add(e), f.size > u)) {
        var t = f.values().next().value;
        t != null && f.delete(t);
      }
    }
    function x(e) {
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
          le(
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
    function $(e, t) {
      var n;
      (t === void 0 && (t = !1), x(e));
      var o =
        (n = _.get(e)) != null
          ? n
          : r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(e);
      (f.delete(e),
        g.delete(e),
        L(e),
        t && b(e, o),
        T.delete(e),
        e === k && (E = !1));
    }
    function P(e, t) {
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
            t === "in_flight" && M(e),
            $(e, !0));
        },
        t === "display" ? d : c,
      );
      v.set(e, { phase: t, timeoutID: o });
    }
    function N(e) {
      _.has(e) && P(e, "display");
    }
    function M(e) {
      var t,
        n =
          (t = r("InteractionTracingMetrics").get(e)) == null
            ? void 0
            : t.markerPoints;
      (n == null ? void 0 : n.final_token_received) == null &&
        le(
          e,
          "FAIL",
          (n == null ? void 0 : n.request_sent_to_server) == null
            ? "request_not_sent"
            : "no_response",
        );
    }
    var w = null,
      A = !1,
      F = r("FBLogger")("axp_maiba_foundations_ux");
    function O() {
      var e,
        t = k;
      if (t != null) {
        (((e = r("InteractionTracingMetrics").get(t)) == null ||
        (e = e.markerPoints) == null
          ? void 0
          : e.request_sent_to_server) != null && D(t),
          $(t));
        var n = r("InteractionTracingMetrics").get(t);
        if ((n == null ? void 0 : n.completed) != null) {
          var o = r(
            "AdsPerfInteractionsController",
          ).getActiveInteractionTraceAPI(t);
          r("gkx")("25671") && o != null && o.forceCompleteTrace();
        }
      }
    }
    function B(t, n) {
      t != null &&
        (r("InteractionTracingMetrics").addFirstMarkerPoint(
          t,
          "final_token_received",
          "AppTiming",
          (e || (e = r("performanceNow")))(),
        ),
        N(t));
    }
    function W(e, t) {
      e == null || !T.has(e) || B(e, t);
    }
    function q(e) {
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
    function U(e) {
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
    function V(e) {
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
          U(e),
        );
    }
    function H(t, n) {
      var o;
      if (t != null) {
        (r("InteractionTracingMetrics").addFirstMarkerPoint(
          t,
          "final_token_displayed",
          "AppTiming",
          (e || (e = r("performanceNow")))(),
        ),
          C(t));
        var a = f.has(t),
          i =
            (o = _.get(t)) != null
              ? o
              : r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
                  t,
                );
        (L(t), a && (f.delete(t), g.delete(t), b(t, i)));
      }
    }
    function G(e) {
      e != null &&
        r("gkx")("25671") &&
        r("InteractionTracingMetrics").addMetadata(e, "success_on_unload", 1);
    }
    function z(e) {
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
    function j(e, t, n) {
      var o,
        a = n != null ? Se(n) : k;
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
    function K(e) {
      var t = e.message.toLowerCase();
      return t.includes("network") ||
        t.includes("failed to fetch") ||
        t.includes("disconnect") ||
        t.includes("timeout") ||
        t.includes("socket")
        ? "network"
        : "server";
    }
    function Q() {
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
    function X(e) {
      var t, n;
      (F.warn("Error updating ads ai consent status", e.toString()),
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
    var Y = r("runOnce")(function () {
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
              return V(n);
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
    function J(e) {
      var t = e != null ? e : k;
      t != null &&
        r("InteractionTracingMetrics").addAnnotationBoolean(
          t,
          "is_error_notice_shown",
          !0,
        );
    }
    function Z(e, t) {
      F.warn(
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
    function ee(e, t) {
      if (e !== "") {
        if (!I.has(e) && I.size >= u) {
          var n = I.keys().next().value;
          n != null && I.delete(n);
        }
        I.set(e, t);
      }
    }
    function te(e) {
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
    function ne(e) {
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
        (w = null),
        (A = !1),
        O(),
        (E = s));
      var y = r("AdsPerfInteractionsController").startInteraction(
        o("MAIBAObservabilityUtils").getMAIBASendMessageInteractionName(),
        c === "SHADOW"
          ? r("AdsAIUserInteractionSources").SHADOW_TRAFFIC
          : r("AdsAIUserInteractionSources").USER_SENT_MESSAGE_IN_CHAT,
        { isVeryLongInteraction: !0 },
      );
      ((k = y), R(y), ee(d, y), s && T.add(y));
      var C = o("ALToolTab").getCurrentToolTab(),
        b = C.tab,
        v = C.tool,
        S = {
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
        },
        L = v != null ? v : null;
      L != null && L !== "" && ((S.app_surface = L), (S.referrer_tool = L));
      var I = b != null ? b : null;
      I != null && I !== "" && (S.referrer_tab = I);
      var D = n != null ? n : null;
      D != null && D !== "" && (S.entrypoint = D);
      var x = c != null ? c : null;
      (x != null &&
        x !== "" &&
        ((S.message_type = x), (S.client_message_type = x)),
        m != null &&
          m !== "" &&
          (S.originating_mid_chat_prompt_bot_response_id = m),
        p != null && p !== "" && (S.prompt_id = p));
      var $ = f != null ? f : null;
      return (
        $ != null && $ !== "" && (S.prompt_source = $),
        r("AdsPerfInteractionsController").addCustomInteractionAnnotation(
          o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
          S,
        ),
        h != null &&
          r("InteractionTracingMetrics").addAnnotation(
            y,
            "send_message_version",
            h,
          ),
        te(y),
        Y(),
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
    function re(e) {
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
    function oe(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "collecting_client_context_start",
        "AppTiming",
      );
    }
    function ae(e, t) {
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
    function ie(e) {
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
    function le(e, t, n) {
      if (e != null) {
        if (
          (D(e),
          r("InteractionTracingMetrics").addAnnotation(
            e,
            "client_terminal_outcome",
            t,
          ),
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
          var o;
          (o = r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
            e,
          )) == null || o.cancelTrace("maiba_client_stop", !0);
        }
      }
    }
    function se(e, t, n, r) {
      (t === void 0 && (t = "SUCCESS"),
        le(e, t, n),
        e != null &&
          (t === "SUCCESS" && r === !0 && !g.has(e)
            ? N(e)
            : $(e, t !== "CANCEL")));
    }
    function ue(e) {
      (D(e), $(e));
    }
    function ce(e, t) {
      (t != null &&
        (r("InteractionTracingMetrics").addAnnotation(
          t,
          "client_terminal_outcome",
          "FAIL",
        ),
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
        D(t),
        $(t)),
        r("AdsPerfInteractionsController").annotateFailure(
          o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
          i.id,
          { error: e },
        ));
    }
    function de(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v2_mutation_load_start",
        "AppTiming",
      );
    }
    function me(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v2_mutation_load_end",
        "AppTiming",
      );
    }
    function pe(e) {
      var t = k;
      t == null ||
        !E ||
        A ||
        ((A = !0),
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
    function _e(e) {
      r("InteractionTracingMetrics").addMarkerPoint(
        e,
        "v3_mutation_ack_received",
        "AppTiming",
      );
    }
    function fe() {
      k != null &&
        r("InteractionTracingMetrics").addMarkerPoint(
          k,
          "mutation_completed",
          "AppTiming",
        );
    }
    function ge(e, t) {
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
        r("InteractionTracingMetrics").addMetadata(n, "errorComponent", i.id),
        r("AdsPerfInteractionsController").annotateFailure(
          o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
          i.id,
          { error: e },
        ),
        $(n));
      var a = r("InteractionTracingMetrics").get(n);
      a != null &&
        a.completed == null &&
        r("InteractionTracingMetrics").complete(n);
    }
    function he(e, t) {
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
          K(e),
        ),
        t == null && (w = e));
    }
    function ye(e) {
      k != null &&
        r("InteractionTracingMetrics").addAnnotation(k, "recovery_trigger", e);
    }
    function Ce(e) {
      if (k != null) {
        if (
          (r("InteractionTracingMetrics").addAnnotation(
            k,
            "recovery_outcome",
            e,
          ),
          e === "fail" && w != null)
        ) {
          var t = w;
          r("AdsPerfInteractionsController").annotateFailure(
            o("MAIBAObservabilityUtils").getMAIBASendMessageComponentName(),
            i.id,
            { error: t },
          );
        }
        w = null;
      }
    }
    function be(e, t, n) {
      e === void 0 && (e = "SUCCESS");
      var r = t != null ? t : k;
      r == null || !T.has(r) || (le(r, e, n), $(r));
    }
    function ve(e, t, n) {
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
    function Se(e, t) {
      var n;
      return e == null ? null : (n = I.get(e)) != null ? n : null;
    }
    function Re(e, t) {
      return e == null ? E : T.has(e);
    }
    var Le = {
      isV2ReceivedResponseSuccessEnabled: y,
      logBeforeCommitMutation: re,
      logBotResponseDelivered: G,
      logCompleteResponseDisplayed: H,
      logCompleteResponseReceived: B,
      logConsentUpdateError: X,
      logConsentUpdateSuccess: Q,
      logCopilotOrganicInEditor: ve,
      logEmptyStringECIDOrigin: Z,
      logErrorNoticeShown: J,
      logFirstAnswerChunkReceived: q,
      logFirstMutationResponse: ie,
      logGetClientContextEnd: ae,
      logGetClientContextStart: oe,
      logMutationCancelled: ue,
      logMutationComplete: se,
      logMutationError: ce,
      logR23ConfirmationCardMounted: z,
      logR23PlanCardMounted: j,
      logRecoveryAttempt: ye,
      logRecoveryOutcome: Ce,
      logSendMessageStart: ne,
      logSubscriptionError: he,
      logTerminalResponseReceived: W,
      logV2MutationLoadEnd: me,
      logV2MutationLoadStart: de,
      logV3FlowComplete: be,
      logV3MutationAck: _e,
      logV3MutationCompleted: fe,
      logV3MutationFailed: ge,
      logV3SubscriptionDataReceived: pe,
    };
    ((l.getMAIBASendInteractionID = Se),
      (l.isV3FlowActive = Re),
      (l.sendMessageLogger = Le));
  },
  98,
);
