__d(
  "MAIBAR23CreativeP0LoggingUtils",
  ["FBLogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e = "1",
      s = [
        "e2e_copy_disclosure_terminal",
        "e2e_draft_creative_contract",
        "e2e_media_assignment_feedback",
        "e2e_media_assignment_quality",
        "e2e_media_attach_settled",
        "e2e_media_card_render",
        "e2e_media_change_intent",
        "e2e_media_change_terminal",
        "e2e_media_picker_repair",
        "e2e_recommend_media_inventory",
        "e2e_recommend_media_terminal",
        "e2e_variant_view_terminal",
      ],
      u = {
        e2e_copy_disclosure_terminal: "e2e_copy_disclosure_terminal",
        e2e_draft_creative_contract: "e2e_draft_creative_contract",
        e2e_media_assignment_feedback: "e2e_media_assignment_feedback",
        e2e_media_assignment_quality: "e2e_media_assignment_quality",
        e2e_media_attach_settled: "e2e_media_attach_settled",
        e2e_media_card_render: "e2e_media_card_render",
        e2e_media_change_intent: "e2e_media_change_intent",
        e2e_media_change_terminal: "e2e_media_change_terminal",
        e2e_media_picker_repair: "e2e_media_picker_repair",
        e2e_recommend_media_inventory: "e2e_recommend_media_inventory",
        e2e_recommend_media_terminal: "e2e_recommend_media_terminal",
        e2e_variant_view_terminal: "e2e_variant_view_terminal",
      },
      c = ["started", "settled", "rendered"],
      d = [
        "success",
        "partial",
        "failed",
        "unknown",
        "timeout",
        "no_candidates",
        "source_error",
        "grounding_rejected",
        "text_fallback",
        "widget",
        "rejected",
        "unsupported",
        "cancelled",
        "removed",
        "replaced",
        "missing",
      ],
      m = [
        "none",
        "unknown",
        "options_undecodable",
        "unclosed_tag",
        "not_an_object",
        "bad_target_ad_id",
        "hash_unverified",
        "video_unverified",
        "mixed",
        "no_usable_images",
        "authorization",
        "generation_failed",
        "eligibility_rejected",
        "invalid_input",
        "unavailable",
        "request_context_missing",
        "source_unread",
        "unsupported_format",
        "readback_failed",
        "no_copy_target",
        "user_provided_copy",
        "existing_draft_edit",
        "special_ad_category",
        "invalid_seeds",
        "no_notice",
        "policy_blocked",
        "write_outcome_unknown",
      ],
      p = [
        "recommended_media",
        "website_media",
        "upload",
        "media_library",
        "generated",
        "standalone",
        "unknown",
      ],
      _ = [
        "variant_from_recommended",
        "variant_from_web",
        "standalone",
        "edit",
        "unknown",
      ],
      f = ["image", "video", "text", "mixed", "unknown"],
      g = ["grounded_candidates", "observed_reads", "unknown"],
      h = ["own_ads", "account_library", "account_videos", "mixed", "unknown"],
      y = ["last_180_days", "unknown"],
      C = ["model_shortlist", "user_selection", "required_reuse", "unknown"],
      b = [
        "none",
        "empty",
        "unresolved",
        "http",
        "decode",
        "render",
        "unknown",
      ],
      v = [
        "replace",
        "remove",
        "reselect",
        "upload",
        "edit_variant",
        "unknown",
      ],
      S = ["user", "agent", "unknown"],
      R = ["true", "false", "unknown"],
      L = ["user", "cag", "model_ai", "mixed", "unknown", "none"],
      E = [
        "none",
        "advertiser_not_eligible",
        "special_ad_category",
        "special_ad_category_unknown",
        "unknown",
      ],
      k = 128,
      I = 1e6,
      T = {
        actor: { key: "maiba:creative_p0_actor", kind: "string", values: S },
        adIndex: { key: "maiba:creative_p0_ad_index", kind: "int" },
        assignmentKey: {
          isId: !0,
          key: "maiba:creative_p0_assignment_key",
          kind: "string",
        },
        assignmentReason: {
          key: "maiba:creative_p0_assignment_reason",
          kind: "string",
          values: C,
        },
        assignmentVersion: {
          key: "maiba:creative_p0_assignment_version",
          kind: "int",
        },
        authoredCount: { key: "maiba:creative_p0_authored_count", kind: "int" },
        availableFormatMask: {
          key: "maiba:creative_p0_available_format_mask",
          kind: "int",
        },
        blankHeadlineCount: {
          key: "maiba:creative_p0_blank_headline_count",
          kind: "int",
        },
        blankPrimaryCount: {
          key: "maiba:creative_p0_blank_primary_count",
          kind: "int",
        },
        completedMask: { key: "maiba:creative_p0_completed_mask", kind: "int" },
        copyAttemptedAdCount: {
          key: "maiba:creative_p0_copy_attempted_ad_count",
          kind: "int",
        },
        copyReusedAdCount: {
          key: "maiba:creative_p0_copy_reused_ad_count",
          kind: "int",
        },
        deliveredFormatMask: {
          key: "maiba:creative_p0_delivered_format_mask",
          kind: "int",
        },
        deliveredOwnAdMediaCount: {
          key: "maiba:creative_p0_delivered_own_ad_media_count",
          kind: "int",
        },
        disclosureEmitted: {
          key: "maiba:creative_p0_disclosure_emitted",
          kind: "bool",
        },
        disclosureRendered: {
          key: "maiba:creative_p0_disclosure_rendered",
          kind: "bool",
        },
        disclosureRequired: {
          key: "maiba:creative_p0_disclosure_required",
          kind: "bool",
        },
        draftId: { isId: !0, key: "maiba:draft_id", kind: "string" },
        droppedCount: { key: "maiba:creative_p0_dropped_count", kind: "int" },
        duplicateAssignmentCount: {
          key: "maiba:creative_p0_duplicate_assignment_count",
          kind: "int",
        },
        eligibilityReason: {
          key: "maiba:creative_p0_eligibility_reason",
          kind: "string",
          values: E,
        },
        eligibilityRejectedCount: {
          key: "maiba:creative_p0_eligibility_rejected_count",
          kind: "int",
        },
        eligibleImageCount: {
          key: "maiba:creative_p0_eligible_image_count",
          kind: "int",
        },
        eligibleOwnRecentCount: {
          key: "maiba:creative_p0_eligible_own_recent_count",
          kind: "int",
        },
        eligibleVideoCount: {
          key: "maiba:creative_p0_eligible_video_count",
          kind: "int",
        },
        expectedCount: { key: "maiba:creative_p0_expected_count", kind: "int" },
        failureType: {
          key: "maiba:creative_p0_failure_type",
          kind: "string",
          values: b,
        },
        forbiddenAiCopyCount: {
          key: "maiba:creative_p0_forbidden_ai_copy_count",
          kind: "int",
        },
        headlineOrigin: {
          key: "maiba:creative_p0_headline_origin",
          kind: "string",
          values: L,
        },
        intent: { key: "maiba:creative_p0_intent", kind: "string", values: v },
        inventoryBasis: {
          key: "maiba:creative_p0_inventory_basis",
          kind: "string",
          values: g,
        },
        inventoryKnown: {
          key: "maiba:creative_p0_inventory_known",
          kind: "bool",
        },
        keptCount: { key: "maiba:creative_p0_kept_count", kind: "int" },
        loadedCount: { key: "maiba:creative_p0_loaded_count", kind: "int" },
        mediaLessAdCount: {
          key: "maiba:creative_p0_media_less_ad_count",
          kind: "int",
        },
        mediaType: {
          key: "maiba:creative_p0_media_type",
          kind: "string",
          values: f,
        },
        needsCopyAdCount: {
          key: "maiba:creative_p0_needs_copy_ad_count",
          kind: "int",
        },
        needsMedia: { key: "maiba:creative_p0_needs_media", kind: "bool" },
        noticeEmitted: {
          key: "maiba:creative_p0_notice_emitted",
          kind: "bool",
        },
        observedOwnAdMediaCount: {
          key: "maiba:creative_p0_observed_own_ad_media_count",
          kind: "int",
        },
        observedVideoCount: {
          key: "maiba:creative_p0_observed_video_count",
          kind: "int",
        },
        operationId: {
          isId: !0,
          key: "maiba:execution_operation_id",
          kind: "string",
        },
        outcome: {
          key: "maiba:creative_p0_outcome",
          kind: "string",
          values: d,
        },
        path: { key: "maiba:creative_p0_path", kind: "string", values: _ },
        phase: { key: "maiba:creative_p0_phase", kind: "string", values: c },
        primaryOrigin: {
          key: "maiba:creative_p0_primary_origin",
          kind: "string",
          values: L,
        },
        queriedMask: { key: "maiba:creative_p0_queried_mask", kind: "int" },
        reason: { key: "maiba:creative_p0_reason", kind: "string", values: m },
        recencyBucket: {
          key: "maiba:creative_p0_recency_bucket",
          kind: "string",
          values: y,
        },
        recommendedImageCount: {
          key: "maiba:creative_p0_recommended_image_count",
          kind: "int",
        },
        recommendedOwnRecentCount: {
          key: "maiba:creative_p0_recommended_own_recent_count",
          kind: "int",
        },
        recommendedVideoCount: {
          key: "maiba:creative_p0_recommended_video_count",
          kind: "int",
        },
        renderedAdCount: {
          key: "maiba:creative_p0_rendered_ad_count",
          kind: "int",
        },
        requestedCount: {
          key: "maiba:creative_p0_requested_count",
          kind: "int",
        },
        requiredCopyMask: {
          key: "maiba:creative_p0_required_copy_mask",
          kind: "int",
        },
        requiredMask: { key: "maiba:creative_p0_required_mask", kind: "int" },
        round: { key: "maiba:creative_p0_round", kind: "int" },
        sacState: {
          key: "maiba:creative_p0_sac_state",
          kind: "string",
          values: R,
        },
        singletonRepeat: {
          key: "maiba:creative_p0_singleton_repeat",
          kind: "bool",
        },
        source: { key: "maiba:creative_p0_source", kind: "string", values: p },
        sourceOrigin: {
          key: "maiba:creative_p0_source_origin",
          kind: "string",
          values: h,
        },
        supported: { key: "maiba:creative_p0_supported", kind: "bool" },
        targetAdCount: {
          key: "maiba:creative_p0_target_ad_count",
          kind: "int",
        },
        unexpectedNotAttemptedCount: {
          key: "maiba:creative_p0_unexpected_not_attempted_count",
          kind: "int",
        },
        uniqueAssetCount: {
          key: "maiba:creative_p0_unique_asset_count",
          kind: "int",
        },
        verifiedAdCount: {
          key: "maiba:creative_p0_verified_ad_count",
          kind: "int",
        },
        verifiedCount: { key: "maiba:creative_p0_verified_count", kind: "int" },
        visible: { key: "maiba:creative_p0_visible", kind: "bool" },
      },
      D = Object.keys(T);
    function x() {
      var e = {};
      for (var t of D) {
        var n = T[t];
        n.values != null && (e[n.key] = n.values);
      }
      return e;
    }
    var $ = x();
    function P(t, n) {
      var r,
        o = ((r = {}), (r["maiba:creative_p0_contract_version"] = e), r),
        a = {},
        i = {},
        l = [
          ["maiba:ad_account_id", t.adAccountID],
          ["maiba:bot_response_id", t.botResponseID],
          ["maiba:conversation_id", t.conversationID],
        ];
      for (var s of l) {
        var u = s[0],
          c = s[1];
        c != null && c !== "" && (o[u] = c);
      }
      for (var d of D) {
        var m = n[d],
          p = T[d];
        if (p.kind === "bool") typeof m == "boolean" && (i[p.key] = m);
        else if (p.kind === "int")
          typeof m == "number" &&
            Number.isSafeInteger(m) &&
            m >= 0 &&
            m <= I &&
            (a[p.key] = String(m));
        else if (typeof m == "string") {
          var _,
            f =
              p.isId === !0
                ? m !== "" && m.length <= k
                : ((_ = p.values) == null ? void 0 : _.includes(m)) === !0;
          f && (o[p.key] = m);
        }
      }
      return (
        (o["maiba:creative_p0_producer"] = "www_client"),
        { string: o, int: a, bool: i }
      );
    }
    function N(e, t, n, o) {
      try {
        e(u[t], P(n, o));
      } catch (e) {
        r("FBLogger")("maiba")
          .catching(r("getErrorSafe")(e))
          .warn("Creative P0 log failed for %s", t);
      }
    }
    ((l.CREATIVE_P0_CONTRACT_VERSION = e),
      (l.CREATIVE_P0_EVENTS = s),
      (l.CREATIVE_P0_EVENT_NAMES = u),
      (l.CREATIVE_P0_PARAM_SPECS = T),
      (l.CREATIVE_P0_STRING_VALUES = $),
      (l.getCreativeP0Payload = P),
      (l.logCreativeP0EventFailOpen = N));
  },
  98,
);
