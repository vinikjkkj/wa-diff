__d(
  "AdsHelpTrayIPChatUILogger",
  [
    "$InternalEnum",
    "AdsHelpTrayUILoggerStoreUtils",
    "AdsInterfacesLogger",
    "BusinessUnifiedNavigationLoggingConfig",
    "PaidSupportFalcoEvent",
    "adsHelpTrayBizSitePageTypeFromButtonSelector",
    "gkx",
    "performanceNow",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = n("$InternalEnum")({ LIGHTSPEED: "lightspeed", MWA: "mwa" });
    function u(e) {
      return e != null ? { r21_analyze_visibility_receipt_id: e } : {};
    }
    function c(e) {
      return e.brp_business_id != null
        ? { brp_business_id: e.brp_business_id }
        : {};
    }
    function d(e) {
      var t = {};
      return (
        e.enterprise_id != null && (t.enterprise_id = e.enterprise_id),
        e.launch_origin != null && (t.launch_origin = e.launch_origin),
        e.position != null && (t.position = String(e.position)),
        t
      );
    }
    function m(e) {
      return e === "ADGROUP"
        ? "AD"
        : e === "CAMPAIGN"
          ? "AD_SET"
          : e === "CAMPAIGN_GROUP"
            ? "CAMPAIGN"
            : null;
    }
    function p(e, t) {
      o("AdsHelpTrayUILoggerStoreUtils").logHelpTrayEvents(
        e,
        t,
        r("adsHelpTrayBizSitePageTypeFromButtonSelector")(),
      );
    }
    var _ = null,
      f = null;
    function g(t) {
      return ((_ = t), (f = (e || (e = r("performanceNow")))()), t);
    }
    function h(t, n) {
      var o = f;
      return {
        act: t != null ? t : "",
        entrypoint: n != null ? String(n) : "UNKNOWN",
        entrypoint_click_id: G != null ? G : "",
        ms_since_request:
          o == null
            ? ""
            : String(Math.round((e || (e = r("performanceNow")))() - o)),
        request_id: _ != null ? _ : "",
        source: "Ads Manager (Campaigns)",
      };
    }
    function y(e) {
      var t,
        n = e.adAccountID,
        o = e.entrypoint,
        a = e.insights,
        i = "maiba_null_state_personalization_insights_section_impression",
        l = JSON.stringify(
          a.map(function (e) {
            return {
              description: e.description,
              id: e.id,
              prompt: e.prompt,
              title: e.title,
            };
          }),
        );
      (r("AdsInterfacesLogger").log({
        data:
          ((t = {}),
          (t.action_type = i),
          (t.ad_account_id = n),
          (t.sub_event = o != null ? String(o) : "UNKNOWN"),
          (t.item_count = a.length),
          (t.metadata = { insights: l }),
          (t.source = "Ads Manager (Campaigns)"),
          t),
        eventName: "maiba_null_state_personalization",
      }),
        p(
          "maiba_null_state_personalization_insights_section_impression",
          babelHelpers.extends({}, h(n, o), {
            insights: l,
            item_count: String(a.length),
            signal_types: a
              .map(function (e) {
                return e.signalType;
              })
              .join(","),
          }),
        ));
    }
    function C(e) {
      var t = e.actionType,
        n = e.adAccountID,
        r = e.description,
        o = e.entrypoint,
        a = e.id,
        i = e.position,
        l = e.prompt,
        s = e.recommendationID,
        u = e.signalType,
        c = e.title;
      p(
        "maiba_null_state_personalization_insight_impression",
        babelHelpers.extends({}, h(n, o), {
          action_type: t,
          description: r,
          insight_id: a,
          position: String(i),
          prompt: l,
          recommendation_id: s != null ? s : "",
          signal_type: u,
          title: c,
        }),
      );
    }
    function b(e) {
      var t = e.adAccountID,
        n = e.diagnostics,
        r = e.entrypoint,
        o = e.error,
        a = e.errorSource;
      p(
        "maiba_null_state_personalization_client_error",
        babelHelpers.extends({}, h(t, r), n, {
          error_message: o.message,
          error_name: o.name,
          error_source: a,
        }),
      );
    }
    function v(e) {
      var t = e.actionType,
        n = e.adAccountID,
        r = e.conversationID,
        o = e.entrypoint,
        a = e.id,
        i = e.position,
        l = e.recommendationID,
        s = e.signalType;
      p(
        "maiba_null_state_personalization_insight_click",
        babelHelpers.extends({}, h(n, o), {
          action_type: t,
          conversation_id: r != null ? r : "",
          insight_id: a,
          position: String(i),
          recommendation_id: l != null ? l : "",
          signal_type: s,
        }),
      );
    }
    function S(e) {
      var t = e.adAccountID,
        n = e.entrypoint;
      p("maiba_null_state_personalization_loading_impression", h(t, n));
    }
    function R(e) {
      var t = e.adAccountID,
        n = e.entrypoint,
        r = e.insightCount;
      p(
        "maiba_null_state_personalization_suggestions_section_impression",
        babelHelpers.extends({}, h(t, n), { insight_count: String(r) }),
      );
    }
    function L(e) {
      var t = e.action,
        n = e.adAccountID,
        r = e.entrypoint,
        o = e.itemType,
        a = e.suggestionID,
        i = e.taskID;
      p(
        t === "click"
          ? "maiba_null_state_personalization_task_click"
          : "maiba_null_state_personalization_task_impression",
        babelHelpers.extends({}, h(n, r), {
          item_type: o,
          suggestion_id: a != null ? a : "",
          task_id: i != null ? i : "",
        }),
      );
    }
    function E(e) {
      var t = e.adAccountID,
        n = e.entrypoint;
      p("maiba_null_state_personalization_task_section_impression", h(t, n));
    }
    function k(e) {
      var t = e.action,
        n = e.adAccountID,
        r = e.entrypoint;
      p(
        t === "click"
          ? "maiba_null_state_personalization_task_section_create_task_cta_click"
          : "maiba_null_state_personalization_task_section_create_task_cta_impression",
        h(n, r),
      );
    }
    function I(e) {
      p("help_tray_ip_chat_availability", {
        IPMWAChatAvailability: "true",
        surfaceAppID: e != null ? e : "",
      });
    }
    function T(e) {
      p("help_tray_ip_compact_inbox_impression", { numThreads: e.toString() });
    }
    function D(e) {
      W(e, "help_tray_ip_compact_inbox_render_error");
    }
    function x() {
      p("help_tray_ip_compact_inbox_view_all_click");
    }
    function $(e, t) {
      p("help_tray_ip_full_inbox_impression", {
        numActiveThreads: e.toString(),
        numInactiveThreads: t.toString(),
      });
    }
    function P(e) {
      W(e, "help_tray_ip_full_inbox_render_error");
    }
    function N(e, t) {
      p("help_tray_ip_chat_impression", { threadKey: t, type: String(e) });
    }
    function M(e, t) {
      p("new_chat_message_help_tray_opened", { threadKey: t, type: String(e) });
    }
    function w(e, t) {
      p("new_chat_message_help_tray_already_open", {
        threadKey: t,
        type: String(e),
      });
    }
    function A(e, t) {
      p("new_chat_message_notification_toast_rendered", {
        threadKey: t,
        type: String(e),
      });
    }
    function F(e, t) {
      p("new_chat_message_notification_sound_played", {
        threadKey: t,
        type: String(e),
      });
    }
    function O(e) {
      W(e, "new_chat_message_notification_sound_played");
    }
    function B(e, t) {
      W(e, "help_tray_ip_chat_render_error", t);
    }
    function W(e, t, n) {
      var r,
        o,
        a = {
          errorMessage: (r = e.message) != null ? r : "",
          errorName: e.name,
          errorStack: (o = e.stack) != null ? o : "",
        };
      (n != null &&
        (a = babelHelpers.extends({}, a, { isAdsAIChat: n.toString() })),
        p(t, a));
    }
    function q() {
      p("help_tray_ip_support_help_button_impression");
    }
    function U() {
      p("help_tray_ip_support_help_button_click");
    }
    function V() {
      p("help_tray_ip_support_chat_button_impression");
    }
    function H() {
      return r("gkx")("25557");
    }
    var G = null;
    function z(e, t) {
      var n, r, o, a, i, l, s, d, m, _, f, g, h, y, C, b, v;
      G = (n = e.entrypoint_click_id) != null ? n : null;
      var S =
        e.marketing_prompt_id != null
          ? { marketing_prompt_id: e.marketing_prompt_id }
          : {};
      p(
        "help_tray_ip_ads_ai_entrypoint_click",
        babelHelpers.extends(
          {},
          c(e),
          {
            act: (r = e.act) != null ? r : "",
            campaignGroupIDs:
              (o = (a = e.campaignGroupIDs) == null ? void 0 : a.join(",")) !=
              null
                ? o
                : "",
            channel: (i = e.channel) != null ? i : "",
            conversationId: t != null ? t : "",
            entrypoint: String(e.entrypoint),
          },
          u(t != null && t !== "" ? e.r21AnalyzeVisibilityReceiptID : null),
          {
            entrypoint_click_id: (l = e.entrypoint_click_id) != null ? l : "",
            experiment_config: (s = e.experiment_config) != null ? s : "",
            is_cmo_enabled: H().toString(),
            isInSitu: e.isInSitu === !0 ? "true" : "false",
          },
          e.launch_origin != null ? { launch_origin: e.launch_origin } : {},
          S,
          {
            objectIds:
              (d = (m = e.adObjectIDs) == null ? void 0 : m.join(",")) != null
                ? d
                : "",
            objectLevel: (_ = e.adObjectLevel) != null ? _ : "",
            prompt: (f = e.prompt) != null ? f : "",
            prompt_id: (g = e.prompt_id) != null ? g : "",
            promptCategory: (h = e.promptCategory) != null ? h : "",
            promptHighRetentionTopic:
              (y = e.promptHighRetentionTopic) != null ? y : "",
            recommendationHashString:
              (C = e.recommendationHashString) != null ? C : "",
            recommendationType: (b = e.recommendationType) != null ? b : "",
            surface: e.surface != null ? e.surface : "",
            tip_name: (v = e.tip_name) != null ? v : "",
          },
        ),
      );
    }
    function j(e) {
      var t, n, r, o, a, i, l, s, u, m, _, f;
      p(
        "help_tray_ip_ads_ai_entrypoint_impression",
        babelHelpers.extends(
          {},
          c(e),
          d(e),
          {
            act: (t = e.act) != null ? t : "",
            entrypoint: String(e.entrypoint),
            experiment_config: (n = e.experiment_config) != null ? n : "",
            is_cmo_enabled: H().toString(),
            objectIds:
              (r = (o = e.adObjectIDs) == null ? void 0 : o.join(",")) != null
                ? r
                : "",
            objectLevel: (a = e.adObjectLevel) != null ? a : "",
            prompt: (i = e.prompt) != null ? i : "",
          },
          e.prompt_id != null ? { prompt_id: e.prompt_id } : {},
          {
            prompt_ids: (l = e.prompt_ids) != null ? l : "",
            promptCategory: (s = e.promptCategory) != null ? s : "",
            promptHighRetentionTopic:
              (u = e.promptHighRetentionTopic) != null ? u : "",
            prompts: (m = e.prompts) != null ? m : "",
            recommendationHashString:
              (_ = e.recommendationHashString) != null ? _ : "",
            recommendationType: (f = e.recommendationType) != null ? f : "",
            surface: e.surface != null ? e.surface : "",
          },
        ),
      );
    }
    function K(e, t) {
      var n,
        r,
        o = d(e);
      (e.act != null && (o.act = e.act),
        e.adObjectIDs != null && (o.objectIds = e.adObjectIDs.join(",")),
        e.adObjectLevel != null && (o.objectLevel = e.adObjectLevel),
        p(
          "help_tray_ip_ads_ai_entrypoint_launch_failed",
          babelHelpers.extends({}, o, {
            entrypoint: String(e.entrypoint),
            outcome: t,
            prompt_id: (n = e.prompt_id) != null ? n : "",
            promptCategory: (r = e.promptCategory) != null ? r : "",
            surface: e.surface != null ? e.surface : "",
          }),
        ));
    }
    function Q(e) {
      try {
        var t = {
          arm: e.arm,
          decision:
            e.path === "superseded"
              ? "none"
              : e.reopenSelected
                ? "reopen_selected"
                : "new_selected",
          entrypoint: String(e.entrypoint),
          path: e.path,
          surface: e.surface,
        };
        (e.clickID != null && (t.click_id = e.clickID),
          e.lookupLatencyMs != null &&
            (t.lookup_latency_ms = String(Math.round(e.lookupLatencyMs))),
          e.lookupStatus != null && (t.lookup_status = e.lookupStatus),
          e.reuseWindowHours != null &&
            (t.reuse_window_hours = String(e.reuseWindowHours)));
        var n = e.act;
        r("setTimeout")(function () {
          try {
            r("PaidSupportFalcoEvent").log(function () {
              return {
                ad_account_id: n,
                event: "maiba_bsh_case_reuse_decision",
                event_data: t,
                session_id: r("BusinessUnifiedNavigationLoggingConfig")
                  .sessionID,
                surface: e.surface,
              };
            });
          } catch (e) {}
        }, 0);
      } catch (e) {}
    }
    function X(e, t, n) {
      var r,
        o,
        a,
        i,
        l,
        s = 3,
        u = t.affectedErrorObjects,
        c = u == null ? null : u.slice(0, s);
      p(
        e,
        babelHelpers.extends(
          { act: t.act },
          n != null
            ? {
                action_type: n.actionType,
                experiment_condition: n.experimentCondition,
              }
            : {},
          {
            affectedErrorObjectCount: u == null ? "null" : String(u.length),
            affectedErrorObjectLoggedCount:
              c == null ? "null" : String(c.length),
            affectedErrorObjects: c == null ? "null" : JSON.stringify(c),
            entrypoint: String(t.entrypoint),
            hovercardSubstatusLevel:
              (r = t.hovercardSubstatusLevel) != null ? r : "null",
            loggedAllAffectedErrorObjects:
              u == null ? "null" : String(u.length <= s),
            prompt_id: t.prompt_id,
            recommendationHash: (o = t.recommendationHash) != null ? o : "null",
            selectedAdObjectDeliveryStatus:
              (a = t.selectedAdObjectDeliveryStatus) != null ? a : "null",
            selectedAdObjectErrorCode:
              t.selectedAdObjectErrorCode == null
                ? "null"
                : String(t.selectedAdObjectErrorCode),
            selectedAdObjectErrorLevel:
              (i = t.selectedAdObjectErrorLevel) != null ? i : "null",
            selectedAdObjectErrorSubstatuses:
              t.selectedAdObjectErrorSubstatuses == null
                ? "null"
                : JSON.stringify(t.selectedAdObjectErrorSubstatuses),
            selectedAdObjectID: String(t.selectedAdObjectID),
            selectedAdObjectLevel: t.selectedAdObjectLevel,
            surface:
              (l = n == null ? void 0 : n.surface) != null ? l : t.surface,
          },
        ),
      );
    }
    function Y(e) {
      p(
        "maiba_amd_ad_error_entrypoint_cta_click",
        babelHelpers.extends(
          {
            act: e.act,
            action_type: e.actionType,
            experiment_condition: e.experimentCondition,
          },
          e.experimentVersion != null
            ? { experiment_version: e.experimentVersion }
            : {},
          { surface: e.surface },
        ),
      );
    }
    function J(e) {
      p(
        "maiba_amd_ad_error_entrypoint_cta_impression",
        babelHelpers.extends(
          {
            act: e.act,
            action_type: e.actionType,
            experiment_condition: e.experimentCondition,
          },
          e.experimentVersion != null
            ? { experiment_version: e.experimentVersion }
            : {},
          { surface: e.surface },
        ),
      );
    }
    function Z(e, t) {
      X("maiba_amd_ad_error_entrypoint_cta_impression", e, t);
    }
    function ee(e, t) {
      X("maiba_amd_ad_error_entrypoint_cta_click", e, t);
    }
    function te(e, t, n, r, o) {
      p(
        "help_tray_ip_ads_ai_markdown_rendering_error",
        babelHelpers.extends(
          { actionType: r, entityKey: t, entityValue: n, requestId: e },
          o != null ? { is_from_history: o.toString() } : {},
        ),
      );
    }
    function ne(e, t) {
      p("help_tray_ip_ads_ai_marketing_pro_entrypoint_conversations", {
        conversationId: t,
        entrypoint: String(e),
        entrypoint_click_id: G != null ? G : "",
        is_cmo_enabled: H().toString(),
      });
    }
    function re(e) {
      p("help_tray_ip_ads_ai_marketing_pro_modal_request_call_click", {
        entrypoint: String(e),
      });
    }
    function oe(e) {
      var t, n, r, o, a, i;
      p(
        "entry_point_ads_ai_visible",
        babelHelpers.extends(
          {},
          c(e),
          u(e.r21AnalyzeVisibilityReceiptID),
          {
            act: (t = e.act) != null ? t : "",
            entrypoint: String(e.entrypoint),
            objectIds:
              (n = (r = e.adObjectIDs) == null ? void 0 : r.join(",")) != null
                ? n
                : "",
            objectLevel: (o = e.adObjectLevel) != null ? o : "",
          },
          e.prompt_id != null ? { prompt_id: e.prompt_id } : {},
          {
            recommendationHashString:
              (a = e.recommendationHashString) != null ? a : "",
            recommendationType: (i = e.recommendationType) != null ? i : "",
            surface: e.surface != null ? e.surface : "",
          },
        ),
      );
    }
    function ae() {
      p("help_tray_ip_support_chat_button_click");
    }
    function ie() {
      p("help_tray_lite_button_click");
    }
    function le(e, t) {
      p("help_tray_article_link_click", { help_center_id: e, reason: t });
    }
    function se(e) {
      o("AdsHelpTrayUILoggerStoreUtils").logHelpTrayEvents(
        "help_tray_lite_button_impression",
        void 0,
        void 0,
        e,
      );
    }
    function ue(e) {
      p("help_tray_lite_popover_impression", { open_method: e });
    }
    function ce(e) {
      p("help_tray_lite_row_click", { row: e });
    }
    function de(e, t, n) {
      p("help_tray_lite_support_chats_row_impression", {
        has_active_chat: t.toString(),
        has_archived_chat: n.toString(),
        shown: e.toString(),
      });
    }
    function me(e) {
      W(e, "help_tray_lite_has_chats_query_error");
    }
    function pe() {
      p("help_tray_ip_chat_xma_impression");
    }
    function _e(e, t) {
      var n =
        t != null
          ? { entrypoint: String(e), originatingEntrypoint: String(t) }
          : { entrypoint: String(e) };
      p("help_tray_ads_ai_start_chat_impression", n);
    }
    function fe(e, t) {
      var n =
        t != null
          ? { entrypoint: String(e), originatingEntrypoint: String(t) }
          : { entrypoint: String(e) };
      p("help_tray_ads_ai_start_chat_click", n);
    }
    function ge() {}
    function he() {}
    function ye(e) {
      var t,
        n = {
          entrypoint: e.entrypoint != null ? String(e.entrypoint) : "",
          entrypoint_click_id: G != null ? G : "",
          origin_component: (t = e.originComponent) != null ? t : "",
          placement: e.placement,
          prompt_ids: e.promptIds,
          prompt_texts: e.promptTexts,
          session_id: e.sessionId,
          source: e.source,
        };
      (e.enterpriseID != null && (n.enterprise_id = e.enterpriseID),
        e.promptIssueTypes != null &&
          (n.prompt_issue_types = e.promptIssueTypes),
        e.promptPositions != null && (n.prompt_positions = e.promptPositions),
        p("maiba_suggested_prompt_displayed", n));
    }
    function Ce(e) {
      var t,
        n = {
          entrypoint: e.entrypoint != null ? String(e.entrypoint) : "",
          entrypoint_click_id: G != null ? G : "",
          origin_component: (t = e.originComponent) != null ? t : "",
          placement: e.placement,
          prompt_id: e.promptId,
          prompt_index: e.promptIndex.toString(),
          prompt_text: e.promptText,
          session_id: e.sessionId,
          source: e.source,
        };
      (e.enterpriseID != null && (n.enterprise_id = e.enterpriseID),
        e.issueType != null && (n.issue_type = e.issueType),
        e.position != null && (n.position = String(e.position)),
        p("maiba_suggested_prompt_clicked", n));
    }
    function be(e, t) {
      p("maiba_scheduled_tasks_list_impression", {
        count: e.toString(),
        is_empty: t.toString(),
      });
    }
    function ve(e) {
      p("maiba_scheduled_task_detail_open", {
        is_recurring: e.isRecurring.toString(),
        status: e.status,
        task_id: e.taskId,
      });
    }
    function Se(e) {
      p("maiba_scheduled_task_past_runs_view", { task_id: e });
    }
    function Re(e) {
      p("maiba_scheduled_task_run_conversation_open", { task_id: e });
    }
    function Le(e) {
      p("maiba_unread_task_results_null_state_impression", {
        count: e.count.toString(),
        task_ids: e.taskIds.join(","),
        total_unread_count: e.totalUnreadCount.toString(),
      });
    }
    function Ee(e) {
      p("maiba_unread_task_results_null_state_click", {
        count: e.count.toString(),
        position: e.position.toString(),
        task_id: e.taskId,
        unread_count: e.unreadCount.toString(),
      });
    }
    function ke(e) {
      p("maiba_scheduled_task_action", {
        action: e.action,
        outcome: e.outcome,
        task_id: e.taskId,
      });
    }
    function Ie(e) {
      var t, n;
      p("maiba_scheduled_task_create_attempt", {
        source: e.source,
        suggestion_id: (t = e.suggestionId) != null ? t : "",
        surface: e.surface,
        task_type: (n = e.taskType) != null ? n : "",
      });
    }
    function Te(e, t) {
      return {
        count: e.length.toString(),
        suggestion_ids: e
          .map(function (e) {
            return e.id;
          })
          .join(","),
        surface: t,
        task_types: e
          .map(function (e) {
            return e.taskType;
          })
          .join(","),
      };
    }
    function De(e, t) {
      p("maiba_scheduled_task_suggestions_impression", Te(e, t));
    }
    function xe(e, t, n) {
      p(
        "maiba_scheduled_task_suggestions_visible",
        babelHelpers.extends({}, Te(e, t), { visible_ratio: n.toFixed(2) }),
      );
    }
    ((l.IPChatType = s),
      (l.getMAIBAAMDAdRejectSurface = m),
      (l.trackMAIBANullStateRequest = g),
      (l.logMAIBANullStatePersonalizationInsightsSectionImpression = y),
      (l.logMAIBANullStatePersonalizationInsightImpression = C),
      (l.logMAIBANullStatePersonalizationClientError = b),
      (l.logMAIBANullStatePersonalizationInsightClick = v),
      (l.logMAIBANullStatePersonalizationLoadingImpression = S),
      (l.logMAIBANullStatePersonalizationSuggestionsSectionImpression = R),
      (l.logMAIBANullStatePersonalizationTaskEvent = L),
      (l.logMAIBANullStatePersonalizationTaskSectionImpression = E),
      (l.logMAIBANullStatePersonalizationCreateTaskCTAEvent = k),
      (l.logIPMWAChatAvailable = I),
      (l.logIPChatCompactInboxRendered = T),
      (l.logIPChatCompactInboxRenderError = D),
      (l.logIPChatCompactInboxViewAllButtonClick = x),
      (l.logIPChatFullInboxRendered = $),
      (l.logIPChatFullInboxRenderError = P),
      (l.logIPChatRendered = N),
      (l.logHelpTrayOpenedFromChatNotification = M),
      (l.logHelpTrayAlreadyOpenOnNewMessageArrival = w),
      (l.logHelpTrayChatNotificationToastRendered = A),
      (l.logNotificationSoundPlayedOnChatNotification = F),
      (l.logIPChatCanNotPlayNotificationSoundError = O),
      (l.logIPChatRenderError = B),
      (l.logIPChatSupportHelpButtonImpression = q),
      (l.logIPChatSupportHelpButtonClick = U),
      (l.logIPChatSupportChatButtonImpression = V),
      (l.logAdsAIEntrypointClick = z),
      (l.logAdsAIEntrypointImpression = j),
      (l.logAdsAIEntrypointLaunchFailure = K),
      (l.logMAIBABSHCaseReuseDecision = Q),
      (l.logMAIBAAMDAdRejectCTAClick = Y),
      (l.logMAIBAAMDAdRejectCTAImpression = J),
      (l.logMAIBAAMDAdErrorEntrypointCTAImpression = Z),
      (l.logMAIBAAMDAdErrorEntrypointCTAClick = ee),
      (l.logAdsAIMarkdownRenderingError = te),
      (l.logAdsAIMarketingProEntrypointConversations = ne),
      (l.logAdsAIMarketingProModalRequestCallClick = re),
      (l.logAdsAIEntrypointVisible = oe),
      (l.logIPChatSupportChatButtonClick = ae),
      (l.logHelpTrayLiteButtonClick = ie),
      (l.logHelpTrayArticleLinkClick = le),
      (l.logHelpTrayLiteButtonImpression = se),
      (l.logHelpTrayLitePopoverImpression = ue),
      (l.logHelpTrayLiteRowClick = ce),
      (l.logHelpTrayLiteSupportChatsRowImpression = de),
      (l.logHelpTrayLiteHasChatsQueryError = me),
      (l.logIPChatXMAImpression = pe),
      (l.logAdsAIStartChatImpression = _e),
      (l.logAdsAIStartChatClick = fe),
      (l.logAdsAIThreadRowClick = ge),
      (l.logAdsAIThreadRowImpression = he),
      (l.logMAIBASuggestedPromptDisplayed = ye),
      (l.logMAIBASuggestedPromptClicked = Ce),
      (l.logMAIBATasksListImpression = be),
      (l.logMAIBATaskDetailOpen = ve),
      (l.logMAIBATaskPastRunsView = Se),
      (l.logMAIBATaskRunConversationOpen = Re),
      (l.logMAIBAUnreadTaskResultsNullStateImpression = Le),
      (l.logMAIBAUnreadTaskResultsNullStateClick = Ee),
      (l.logMAIBATaskAction = ke),
      (l.logMAIBATaskCreateAttempt = Ie),
      (l.logMAIBATaskSuggestionsImpression = De),
      (l.logMAIBATaskSuggestionsVisible = xe));
  },
  98,
);
