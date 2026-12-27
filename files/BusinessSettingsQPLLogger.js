__d(
  "BusinessSettingsQPLLogger",
  ["$InternalEnum", "BAIUptimeErrorClassifier", "MMAQPLUserFlow", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (s = r("qpl"))._(1001920343, "1706"),
      c = s._(1001916885, "2354"),
      d = s._(1001922027, "3662"),
      m = s._(1001926657, "2356"),
      p = "bizkit.create_page",
      _ = s._(1001915855, "2357"),
      f = s._(1001928179, "2486"),
      g = (e = n("$InternalEnum"))({
        SUBMIT_CREATION_REQUEST: "submit_creation_request",
        CREATION_MUTATION_ERROR: "creation_mutation_error",
        CREATION_ERROR_USER: "bp_creation_error_user",
        CREATION_ERROR_SYSTEM: "bp_creation_error_system",
        CREATION_ERROR_INTEGRITY: "bp_creation_error_integrity",
      });
    function h(e) {
      var t,
        n,
        r = o("BAIUptimeErrorClassifier").getUptimeErrorAnnotations(
          e,
          "bp_creation",
        ),
        a =
          (t = (n = r.string) == null ? void 0 : n.error_category) != null
            ? t
            : "system",
        i =
          a === "user"
            ? g.CREATION_ERROR_USER
            : a === "integrity"
              ? g.CREATION_ERROR_INTEGRITY
              : g.CREATION_ERROR_SYSTEM;
      o("MMAQPLUserFlow").endCancelOrFailure(u, e, {
        annotations: r,
        includeCallTrace: !0,
        logMessageIfFailure: i,
      });
    }
    var y = s._(1001927540, "1739"),
      C = e({
        SETUP_MUTATION_START: "setup_mutation_start",
        ADD_ASSET_NEXT: "add_asset_next",
        ADD_ASSET_SKIPPED: "add_asset_skipped",
        INVITE_USERS_NEXT: "invite_users_selected_users",
        INVITE_USERS_SKIPPED: "invite_users_skipped",
        BLOCKING_DISCLOSURE_SCREEN_SHOWN: "blocking_disclosure_screen_shown",
        SETUP_MUTATION_FAILED: "setup_mutation_failed",
      }),
      b = e({
        SELECT_PAGE_TO_CLAIM: "select_page_to_claim",
        PAGE_SELECTION_QUERY_ERROR: "page_selection_query_error",
        PAGE_SELECTION_PERMISSION_REJECTED:
          "page_selection_permission_rejected",
        START_PAGE_CLAIM_MUTATION: "start_page_claim_mutation",
        PAGE_CLAIM_MUTATION_SUCCESS: "page_claim_mutation_success",
        PAGE_CLAIM_MUTATION_ERROR: "page_claim_mutation_error",
        PAGE_CLAIM_MISSING_PAGE_ID: "page_claim_missing_page_id",
        REVIEW_PEOPLE: "review_people",
        REMOVE_PEOPLE: "remove_people",
        MMA_PAGE_TRANSFER_ELIGIBILITY_RESULT:
          "mma_page_transfer_eligibility_result",
        MMA_PAGE_TRANSFER_SKIP_VERIFY_STEP:
          "mma_page_transfer_skip_verify_step",
        MMA_PAGE_TRANSFER_FLOW_SELECTED: "mma_page_transfer_flow_selected",
        MMA_PAGE_TRANSFER_CLAIM_MUTATION_START:
          "mma_page_transfer_claim_mutation_start",
        MMA_CLAIM_REQUEST_MISSING_IDS: "mma_claim_request_missing_ids",
        MMA_CLAIM_REQUEST_START: "mma_claim_request_start",
        MMA_CLAIM_REQUEST_SUCCESS: "mma_claim_request_success",
        MMA_CLAIM_REQUEST_ERROR: "mma_claim_request_error",
      }),
      v = e({
        PAGE_INFO_STEP_COMPLETE: "page_info_step_complete",
        START_CREATE_PAGE_MUTATION: "start_create_page_mutation",
        PAGE_CREATION_MUTATION_ERROR: "page_creation_mutation_error",
        PAGE_CREATION_GENERAL_ERROR: "page_creation_general_error",
        PAGE_CREATION_NAME_ERROR: "page_creation_name_error",
      });
    ((l.BUSINESS_PORTFOLIO_EXPLICIT_CREATION_EVENT = u),
      (l.BUSINESS_PORTFOLIO_CLAIM_EXISTING_PAGE = c),
      (l.BUSINESS_PORTFOLIO_REQUEST_PAGE_ACCESS = d),
      (l.BUSINESS_PORTFOLIO_CREATE_NEW_PAGE = m),
      (l.CREATE_NEW_PAGE_TRACE_POLICY_PREFIX = p),
      (l.BUSINESS_PORTFOLIO_CLAIM_INSTAGRAM = _),
      (l.MIXED_PERMISSIONS_PAGE_ASSET_CLAIMING_SEND_INVITATIONS = f),
      (l.BusinessPortfolioCreationPoint = g),
      (l.endBusinessPortfolioCreationMutationFailure = h),
      (l.BUSINESS_PORTOLIO_SETUP_EVENT = y),
      (l.BusinessPortfolioSetupPoint = C),
      (l.BusinessPortfolioClaimExistingPagePoint = b),
      (l.BusinessPortfolioCreateNewPagePoint = v));
  },
  98,
);
