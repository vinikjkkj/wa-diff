__d(
  "BusinessSettingsUserflowEvents",
  ["$InternalEnum", "BAIUptimeErrorClassifier", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = n("$InternalEnum")({
        SHOW_BUSINESS_ACCOUNT_CREATION_MODAL:
          "show_business_account_creation_modal",
        BUSINESS_ACCOUNT_NAME_VALID: "business_account_name_valid",
        BUSINESS_ACCOUNT_NAME_INVALID: "business_account_name_invalid",
        START_BUSINESS_ACCOUNT_CREATION_MUTATION:
          "start_business_account_creation_mutation",
        END_BUSINESS_ACCOUNT_CREATION_MUTATION:
          "end_business_account_creation_mutation",
        ADD_ASSET_NEXT: "add_asset_next",
        ADD_ASSET_SKIP: "add_asset_skip",
        INVITE_USER_NEXT: "invite_user_next",
        INVITE_USER_BACK: "invite_user_back",
        INVITE_USER_SKIP: "invite_user_skip",
        REVIEW_BACK: "review_back",
        START_BUSINESS_SETUP_MUTATION: "start_business_setup_mutation",
        END_BUSINESS_SETUP_MUTATION: "end_business_setup_mutation",
        CLICK_BUSINESS_ACCCOUNT_PROFILE_PIC:
          "click_business_account_profile_pic",
        CLICK_SAVE_BUSINESS_ACCCOUNT_INFO: "click_save_business_account_info",
        CLOSE_BUSINESS_ACCOUNT_PROFILE_PIC_MODAL:
          "close_business_account_profile_pic_modal",
        START_BUSINESS_ACCOUNT_PROFILE_UPLOAD:
          "start_business_account_profile_upload",
        MODIFY_BUSINESS_NAME: "modify_business_name",
        ENTER_EMAIL_PERMISSION_NEXT: "enter_email_permission_next",
        ASSIGN_ASSETS_NEXT: "assign_assets_next",
        PAGE_INFO_NEXT: "page_info_next",
        PAGE_NAME_INVALID: "page_name_invalid",
        CONFIRM_PAGE_BACK: "confirm_page_back",
        VERIFY_FB_ACCOUNT_ACCESS_BACK: "verify_fb_account_access_back",
        GO_TO_CONFIRM_PAGE: "go_to_confirm_page",
        START_NEW_PAGE_CREATE_MUTATION: "start_new_page_create_mutation",
        END_NEW_PAGE_CREATE_MUTATION: "end_new_page_create_mutation",
        SELECT_PAGE: "select_page",
        START_PAGE_CLAIM_MUTATION: "start_page_claim_mutation",
        END_PAGE_CLAIM_MUTATION: "end_page_claim_mutation",
        START_REMOVE_USER_ACCESS_MUTATION: "start_remove_user_access_mutation",
        END_REMOVE_USER_ACCESS_MUTATION: "end_remove_user_access_mutation",
        EMAIL_ADDED: "email_added",
        ENTER_EMAIL_NEXT: "enter_email_next",
        ASSIGN_TASKS_NEXT: "assign_tasks_next",
        BUSINESS_ROLE_NEXT: "business_role_next",
        BUSINESS_ROLE_BACK: "business_role_back",
        BUSINESS_ACCOUNT_TASKS_NEXT: "business_account_tasks_next",
        BUSINESS_ACCOUNT_TASKS_BACK: "business_account_tasks_back",
        ASSIGN_ASSETS_BACK: "assign_assets_back",
        INVITE_PEOPLE_MUTATION_START: "invite_people_mutation_start",
        INVITE_PEOPLE_MUTATION_END: "invite_people_mutation_end",
        INVITE_PEOPLE_PARTIAL_FAILURE: "invite_people_partial_failure",
        REAUTH_SHOWN: "reauth_shown",
        REAUTH_DONE: "reauth_done",
        START_BULK_REMOVE_USERS_MUTATION: "start_bulk_remove_users_mutation",
        END_BULK_REMOVE_USERS_MUTATION: "end_bulk_remove_users_mutation",
      }),
      u = n("$InternalEnum")({
        BUSINESS_NAME_SAVE_ERROR: "business_name_save_error",
        BUSINESS_ACCOUNT_PROFILE_PIC_UPDATE_ERROR:
          "business_account_profile_pic_update_error",
        BUSINESS_ACCOUNT_CREATION_ERROR: "business_account_creation_error",
        BUSINESS_ACCOUNT_SETUP_ERROR: "business_account_setup_error",
        BUSINESS_ACCOUNT_INVITE_PEOPLE_ERROR:
          "business_account_invite_people_error",
        INVITE_PEOPLE_ERROR_USER: "invite_people_error_user",
        INVITE_PEOPLE_ERROR_SYSTEM: "invite_people_error_system",
        INVITE_PEOPLE_ERROR_INTEGRITY: "invite_people_error_integrity",
        INVITE_PEOPLE_ASSET_GRANT_FAILURE: "invite_people_asset_grant_failure",
        BUSINESS_ACCOUNT_REMOVE_USER_ERROR:
          "business_account_remove_user_error",
        NEW_PAGE_CREATION_MUTATION_ERROR: "new_page_creation_mutation_error",
        INVALID_PAGE_NAME: "invalid_page_name",
        PAGE_CLAIM_MUTATION_ERROR: "page_claim_mutation_error",
        REMOVE_USER_ACCESS_MUTATION_ERROR: "remove_user_access_mutation_error",
        IG_ACCOUNT_CONNECT_ERROR: "ig_account_connect_error",
        IG_ACCOUNT_PCP_CONVERSION_ERROR: "ig_pcpc_conversion_error",
        APPROVE_REQUEST_FAILED: "approve_request_failed",
        CONNECT_ASSET_FAILED: "connect_asset_failed",
        LINK_ASSET_FAILED: "link_asset_failed",
        NONCE_MINT_FAILED: "nonce_mint_failed",
        PAGE_TYPEAHEAD_SEARCH_FAILED: "page_typeahead_search_failed",
        PAGE_TYPEAHEAD_NO_RESULTS: "page_typeahead_no_results",
        REQUEST_PAGE_ACCESS_FAILED: "request_page_access_failed",
        REQUEST_PAGE_ACCESS_UNEXPECTED_STATUS:
          "request_page_access_unexpected_status",
      }),
      c = (e = r("qpl"))._(558503532, "926"),
      d = e._(558504925, "958"),
      m = e._(558500776, "1028"),
      p = e._(558501509, "1057"),
      _ = e._(558508505, "1070"),
      f = e._(558507519, "978"),
      g = e._(558507355, "1109"),
      h = e._(558502290, "1123"),
      y = e._(558499583, "1131"),
      C = e._(558513458, "1145"),
      b = e._(558513994, "1146"),
      v = e._(558506759, "706"),
      S = e._(558511712, "3647"),
      R = e._(558506530, "3649");
    function L(e) {
      var t = o("BAIUptimeErrorClassifier").classifyError(e);
      return t === "user"
        ? u.INVITE_PEOPLE_ERROR_USER
        : t === "integrity"
          ? u.INVITE_PEOPLE_ERROR_INTEGRITY
          : t === "system"
            ? u.INVITE_PEOPLE_ERROR_SYSTEM
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function E(e, t) {
      return o("BAIUptimeErrorClassifier").getUptimeErrorAnnotations(e, t);
    }
    ((l.PointName = s),
      (l.ErrorName = u),
      (l.BUSINESS_ACCOUNT_CREATION = c),
      (l.BUSINESS_ACCOUNT_INFO_UPDATE = d),
      (l.BUSINESS_ACCOUNT_SETUP = m),
      (l.BUSINESS_ACCOUNT_INVITE_PEOPLE = p),
      (l.BUSINESS_ACCOUNT_REMOVE_PEOPLE = _),
      (l.BUSINESS_ACCOUNT_NEW_PAGE_CREATION_FLOW = f),
      (l.BUSINESS_ACCOUNT_EXISTING_PAGE_CLAIM = g),
      (l.BUSINESS_ACCOUNT_REMOVE_USER_ACCESS = h),
      (l.BUSINESS_ACCOUNT_INVITE_PEOPLE_REVAMPED = y),
      (l.BUSINESS_ACCOUNT_IG_ACCOUNT_CLAIM = C),
      (l.IG_PCP_CONVERSION = b),
      (l.BUSINESS_APPROVE_REQUEST = v),
      (l.CONNECT_ASSET_TO_ASSET = S),
      (l.SELECT_PAGE_IN_TYPEAHEAD = R),
      (l.getSettingsQPLErrorName = L),
      (l.getSettingsQPLErrorAnnotations = E));
  },
  98,
);
