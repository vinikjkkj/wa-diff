__d(
  "MAIBAR23CreativeP0LoggingUtils",
  [],
  function (t, n, r, o, a, i) {
    var e = {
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
      l = {
        phase: "maiba:creative_p0_phase",
        operationId: "maiba:execution_operation_id",
        assignmentKey: "maiba:creative_p0_assignment_key",
        assignmentVersion: "maiba:creative_p0_assignment_version",
        draftId: "maiba:draft_id",
        producer: "maiba:creative_p0_producer",
        outcome: "maiba:creative_p0_outcome",
        reason: "maiba:creative_p0_reason",
        source: "maiba:creative_p0_source",
        path: "maiba:creative_p0_path",
        mediaType: "maiba:creative_p0_media_type",
        inventoryBasis: "maiba:creative_p0_inventory_basis",
        sourceOrigin: "maiba:creative_p0_source_origin",
        observedVideoCount: "maiba:creative_p0_observed_video_count",
        observedOwnAdMediaCount:
          "maiba:creative_p0_observed_own_ad_media_count",
        deliveredOwnAdMediaCount:
          "maiba:creative_p0_delivered_own_ad_media_count",
        recencyBucket: "maiba:creative_p0_recency_bucket",
        assignmentReason: "maiba:creative_p0_assignment_reason",
        failureType: "maiba:creative_p0_failure_type",
        intent: "maiba:creative_p0_intent",
        actor: "maiba:creative_p0_actor",
        sacState: "maiba:creative_p0_sac_state",
        headlineOrigin: "maiba:creative_p0_headline_origin",
        primaryOrigin: "maiba:creative_p0_primary_origin",
        eligibilityReason: "maiba:creative_p0_eligibility_reason",
        inventoryKnown: "maiba:creative_p0_inventory_known",
        needsMedia: "maiba:creative_p0_needs_media",
        disclosureRequired: "maiba:creative_p0_disclosure_required",
        disclosureEmitted: "maiba:creative_p0_disclosure_emitted",
        disclosureRendered: "maiba:creative_p0_disclosure_rendered",
        noticeEmitted: "maiba:creative_p0_notice_emitted",
        supported: "maiba:creative_p0_supported",
        visible: "maiba:creative_p0_visible",
        requiredMask: "maiba:creative_p0_required_mask",
        queriedMask: "maiba:creative_p0_queried_mask",
        completedMask: "maiba:creative_p0_completed_mask",
        availableFormatMask: "maiba:creative_p0_available_format_mask",
        deliveredFormatMask: "maiba:creative_p0_delivered_format_mask",
        requiredCopyMask: "maiba:creative_p0_required_copy_mask",
        targetAdCount: "maiba:creative_p0_target_ad_count",
        mediaLessAdCount: "maiba:creative_p0_media_less_ad_count",
        needsCopyAdCount: "maiba:creative_p0_needs_copy_ad_count",
        copyAttemptedAdCount: "maiba:creative_p0_copy_attempted_ad_count",
        copyReusedAdCount: "maiba:creative_p0_copy_reused_ad_count",
        unexpectedNotAttemptedCount:
          "maiba:creative_p0_unexpected_not_attempted_count",
        blankHeadlineCount: "maiba:creative_p0_blank_headline_count",
        blankPrimaryCount: "maiba:creative_p0_blank_primary_count",
        forbiddenAiCopyCount: "maiba:creative_p0_forbidden_ai_copy_count",
        eligibilityRejectedCount:
          "maiba:creative_p0_eligibility_rejected_count",
        eligibleImageCount: "maiba:creative_p0_eligible_image_count",
        eligibleVideoCount: "maiba:creative_p0_eligible_video_count",
        eligibleOwnRecentCount: "maiba:creative_p0_eligible_own_recent_count",
        recommendedImageCount: "maiba:creative_p0_recommended_image_count",
        recommendedVideoCount: "maiba:creative_p0_recommended_video_count",
        recommendedOwnRecentCount:
          "maiba:creative_p0_recommended_own_recent_count",
        authoredCount: "maiba:creative_p0_authored_count",
        keptCount: "maiba:creative_p0_kept_count",
        droppedCount: "maiba:creative_p0_dropped_count",
        uniqueAssetCount: "maiba:creative_p0_unique_asset_count",
        duplicateAssignmentCount:
          "maiba:creative_p0_duplicate_assignment_count",
        requestedCount: "maiba:creative_p0_requested_count",
        verifiedCount: "maiba:creative_p0_verified_count",
        expectedCount: "maiba:creative_p0_expected_count",
        loadedCount: "maiba:creative_p0_loaded_count",
        adIndex: "maiba:creative_p0_ad_index",
        round: "maiba:creative_p0_round",
      },
      s = {
        phase: ["started", "settled", "rendered"],
        producer: ["www_client", "www_server", "omnibot"],
        outcome: [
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
        reason: [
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
        ],
        source: [
          "recommended_media",
          "website_media",
          "upload",
          "media_library",
          "generated",
          "standalone",
          "unknown",
        ],
        path: [
          "variant_from_recommended",
          "variant_from_web",
          "standalone",
          "edit",
          "unknown",
        ],
        mediaType: ["image", "video", "text", "mixed", "unknown"],
        inventoryBasis: ["grounded_candidates", "observed_reads", "unknown"],
        sourceOrigin: ["own_ads", "account_library", "mixed", "unknown"],
        recencyBucket: ["last_180_days", "unknown"],
        assignmentReason: [
          "model_shortlist",
          "user_selection",
          "required_reuse",
          "unknown",
        ],
        failureType: [
          "none",
          "empty",
          "unresolved",
          "http",
          "decode",
          "render",
          "unknown",
        ],
        intent: [
          "replace",
          "remove",
          "reselect",
          "upload",
          "edit_variant",
          "unknown",
        ],
        actor: ["user", "agent", "unknown"],
        sacState: ["true", "false", "unknown"],
        headlineOrigin: ["user", "cag", "model_ai", "mixed", "unknown", "none"],
        primaryOrigin: ["user", "cag", "model_ai", "mixed", "unknown", "none"],
        eligibilityReason: [
          "none",
          "advertiser_not_eligible",
          "special_ad_category",
          "special_ad_category_unknown",
          "unknown",
        ],
      };
    function u(e, t) {
      var n,
        r =
          ((n = {}),
          (n["maiba:creative_p0_contract_version"] = "1"),
          (n["maiba:creative_p0_producer"] = "www_client"),
          n),
        o = {},
        a = {},
        i = [
          ["maiba:ad_account_id", e.adAccountID],
          ["maiba:bot_response_id", e.botResponseID],
          ["maiba:conversation_id", e.conversationID],
        ];
      for (var u of i) {
        var c = u[0],
          d = u[1];
        d != null && d !== "" && (r[c] = d);
      }
      for (var m of Object.entries(t)) {
        var p = m[0],
          _ = m[1],
          f = l[p];
        if (!(f == null || _ == null)) {
          if (typeof _ == "boolean") a[f] = _;
          else if (typeof _ == "number")
            Number.isSafeInteger(_) && _ >= 0 && _ <= 1e6 && (o[f] = String(_));
          else if (typeof _ == "string") {
            var g;
            p === "operationId" || p === "assignmentKey" || p === "draftId"
              ? _ !== "" && _.length <= 128 && (r[f] = _)
              : ((g = s[p]) == null ? void 0 : g.includes(_)) === !0 &&
                (r[f] = _);
          }
        }
      }
      return { string: r, int: o, bool: a };
    }
    function c(t, n, r, o) {
      try {
        t(e[n], u(r, o));
      } catch (e) {
        return;
      }
    }
    ((i.CREATIVE_P0_EVENT_NAMES = e),
      (i.getCreativeP0Payload = u),
      (i.logCreativeP0EventFailOpen = c));
  },
  66,
);
