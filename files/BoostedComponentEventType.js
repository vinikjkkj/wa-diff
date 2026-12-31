__d(
  "BoostedComponentEventType",
  [],
  function (t, n, r, o, a, i) {
    var e = Object.freeze({
      RENDER_FLOW_ENTRY_POINT: "render_flow_entry_point",
      RENDER_FLOW_ENTRY_POINT_ERROR: "render_flow_entry_point_error",
      BOOST_WITH_AI_IMPRESSION: "boost_with_ai_impression",
      KALEIDO_CREATIVE_SECTION_IMPRESSION:
        "kaleido_creative_section_impression",
      BOOST_CHOICE_MODAL_IMPRESSION: "boost_choice_modal_impression",
      BOOST_SETUP_METHOD_SELECTED: "boost_setup_method_selected",
      ENTER_FLOW_CLICK: "enter_flow_click",
      ENTER_ROUTE: "enter_route",
      ENTER_FLOW_DATA_READY: "enter_flow_data_ready",
      ENTER_FLOW_DATA_NOT_READY: "enter_flow_data_not_ready",
      ENTER_FLOW_HOVER: "enter_flow_hover",
      ENTER_FLOW: "enter_flow",
      ENTER_FLOW_AD_CENTER: "enter_flow_ad_center",
      ENTER_FLOW_ERROR: "enter_flow_error",
      ENTER_FLOW_ERROR_EMPTY_CAMPAIGNS: "enter_flow_error_empty_campaigns",
      ENTER_FLOW_ERROR_DUPLICATION_IG_ID: "enter_flow_error_duplication_ig_id",
      BOOSTED_COMPONENT_WRAPPER_QUERY_ERROR:
        "boosted_component_wrapper_query_error",
      BOOSTED_COMPONENT_WRAPPER_QUERY_ERROR_CLIENT:
        "boosted_component_wrapper_query_error_client",
      ENTER_BUDGET_FLOW_ERROR: "enter_budget_flow_error",
      ENTER_DURATION_FLOW_ERROR: "enter_duration_flow_error",
      ENTER_OBJECTIVE_FLOW_ERROR: "enter_objective_flow_error",
      ENTER_AUDIENCE_FLOW_ERROR: "enter_audience_flow_error",
      ENTER_TARGET_FLOW_ERROR: "enter_target_flow_error",
      ENTER_PREVIEW_FLOW_ERROR: "enter_preview_flow_error",
      ENTER_PLACEMENTS_FLOW_ERROR: "enter_placements_flow_error",
      ENTER_MESSAGING_APPS_FLOW_ERROR: "enter_messaging_apps_flow_error",
      PROMOTION_FLOW_ACTION_ERROR: "promotion_flow_action_error",
      BUDGET_FLOW_ACTION_ERROR: "budget_flow_action_error",
      DURATION_FLOW_ACTION_ERROR: "duration_flow_action_error",
      OBJECTIVE_FLOW_ACTION_ERROR: "objective_flow_action_error",
      AUDIENCE_FLOW_ACTION_ERROR: "audience_flow_action_error",
      TARGET_FLOW_ACTION_ERROR: "target_flow_action_error",
      PREVIEW_FLOW_ACTION_ERROR: "preview_flow_action_error",
      CURRENCY_FLOW_ACTION_ERROR: "currency_flow_action_error",
      CTA_FLOW_ACTION_ERROR: "cta_flow_action_error",
      SUMMARY_FLOW_ACTION_ERROR: "summary_flow_action_error",
      PLACEMENTS_FLOW_ACTION_ERROR: "placements_flow_action_error",
      MESSAGING_APPS_FLOW_ACTION_ERROR: "messaging_apps_flow_action_error",
      GUIDED_START_MOBILE_QE_EXPOSURE_ACTION_ERROR:
        "guided_start_mobile_qe_exposure_action_error",
      EXIT_FLOW: "exit_flow",
      EXIT_FLOW_CLICK: "exit_flow_click",
      UNLOAD_FLOW: "unload_flow",
      SUBMIT_FLOW: "submit_flow",
      SUBMIT_FLOW_CLICK: "submit_flow_click",
      SUBMIT_FLOW_ERROR: "submit_flow_error",
      SUBMIT_FLOW_SUMMARY: "submit_flow_summary",
      CANCEL_FLOW: "cancel_flow",
      PERFORM_CREATE_MUTATION: "perform_create_mutation",
      PERFORM_EDIT_MUTATION: "perform_edit_mutation",
      PERFORM_ADD_BUDGET_AND_DURATION_MUTATION:
        "perform_add_budget_and_duration_mutation",
      PERFORM_RESUME_MUTATION: "perform_resume_mutation",
      PERFORM_PAUSE_MUTATION: "perform_pause_mutation",
      PERFORM_DELETE_MUTATION: "perform_delete_mutation",
      PRESUBMIT_VALIDATION_DONE: "presubmit_validation_done",
      PRESUBMIT_VALIDATION_ERROR: "presubmit_validation_error",
      VALIDATION_V2_PRESUBMIT_IGNORE: "validation_v2_presubmit_ignore",
      VALIDATION_V2_PRESUBMIT_BACK: "validation_v2_presubmit_back",
      START_ABS_CREATE: "start_abs_create",
      ABS_L2_AD_CREATE_AND_MERGE_ERROR: "abs_l2_ad_create_and_merge_error",
      ABS_MIGRATION_ENT_COMPARE: "abs_migration_ent_compare",
      ABS_MIGRATION_ENT_COMPARE_ERROR: "abs_migration_ent_compare_error",
      ABS_MIGRATION_ENT_COMPARE_FALLBACK: "abs_migration_ent_compare_fallback",
      ABS_MIGRATION_ENT_COMPARE_FALLBACK_ERROR:
        "abs_migration_ent_compare_fallback_error",
      ABS_MIGRATION_CREATE_ERROR_FALLBACK:
        "abs_migration_create_error_fallback",
      ABS_MIGRATION_CREATE_ERROR_FALLBACK_SKIPPED:
        "abs_migration_create_error_fallback_skipped",
      ABS_MIGRATION_DEBUG: "abs_migration_debug",
      BML_ABS_MIGRATION_NOT_ENABLED: "bml_abs_migration_not_enabled",
      ABS_DELETE_L3: "abs_delete_l3",
      ABS_DELETE_L2: "abs_delete_l2",
      ABS_DELETE_L1: "abs_delete_l1",
      ABS_MUTATION_L3: "abs_mutation_l3",
      ABS_MUTATION_L2: "abs_mutation_l2",
      ABS_MUTATION_L1: "abs_mutation_l1",
      DRAFT_FRAGMENT_FLOW_START: "draft_fragment_flow_start",
      DRAFT_FRAGMENT_PUBLISH_SUCCESS: "draft_fragment_publish_success",
      DRAFT_FRAGMENT_ENTBC_DELETE_ADGROUP:
        "draft_fragment_entbc_delete_adgroup",
      DRAFT_FRAGMENT_ENTBC_DELETE_CAMPAIGN:
        "draft_fragment_entbc_delete_campaign",
      DRAFT_FRAGMENT_ENTBC_DELETE_CAMPAIGN_GROUP:
        "draft_fragment_entbc_delete_campaign_group",
      DRAFT_FRAGMENT_ABS_PUBLISH_DELETE_ADGROUP:
        "draft_fragment_abs_publish_delete_adgroup",
      DRAFT_FRAGMENT_ABS_PUBLISH_DELETE_CAMPAIGN:
        "draft_fragment_abs_publish_delete_campaign",
      DRAFT_FRAGMENT_ABS_PUBLISH_DELETE_CAMPAIGN_GROUP:
        "draft_fragment_abs_publish_delete_campaign_group",
      CREATE_MUTATION_SENT: "create_mutation_sent",
      DARK_POST_CREATE_COMPLETE: "dark_post_create_complete",
      ENTER_MSITE_FROM_MOBILE: "enter_msite_from_mobile",
      CHANGE_FLOW_OPTION: "change_flow_option",
      TOGGLE_FLOW_OPTION: "toggle_flow_option",
      TOGGLE_FLOW_OPTION_CLICK: "toggle_flow_option_click",
      CLICK_VALIDATION_MESSAGE_CTA: "click_validation_message_cta",
      RENDER_WARNING_MESSAGE: "render_warning_message",
      RESUME_CLICK: "resume_click",
      RESUME_ERROR: "resume_error",
      RESUME_SUCCESS: "resume_success",
      RESUME_CONSOLIDATED_CAMPAIGN_ADGROUP_ERROR:
        "resume_consolidated_campaign_adgroup_error",
      RESUME_CONSOLIDATED_CAMPAIGN_ADGROUP_SUCCESS:
        "resume_consolidated_campaign_adgroup_success",
      PERFORMANCE_SCORE_FETCH: "performance_score_fetch",
      PAUSE_WARNING: "pause_warning",
      PAUSE_CANCEL: "pause_cancel",
      PAUSE_CLICK: "pause_click",
      PAUSE_ERROR: "pause_error",
      PAUSE_SUCCESS: "pause_success",
      PAUSE_CLICK_L1: "pause_click_l1",
      PAUSE_ERROR_L1: "pause_error_l1",
      PAUSE_SUCCESS_L1: "pause_success_l1",
      PAUSE_CONSOLIDATED_CAMPAIGN_ADGROUP_ERROR:
        "pause_consolidated_campaign_adgroup_error",
      PAUSE_CONSOLIDATED_CAMPAIGN_ADGROUP_SUCCESS:
        "pause_consolidated_campaign_adgroup_success",
      PAUSE_AD_CAMPAIGN_ERROR: "pause_ad_campaign_error",
      PAUSE_AD_CAMPAIGN_SUCCESS: "pause_ad_campaign_success",
      MAIBA_DEV_AUTO_PAUSE_ERROR: "maiba_dev_auto_pause_error",
      MAIBA_DEV_AUTO_PAUSE_SUCCESS: "maiba_dev_auto_pause_success",
      RESUME_AD_CAMPAIGN_ERROR: "resume_ad_campaign_error",
      RESUME_AD_CAMPAIGN_SUCCESS: "resume_ad_campaign_success",
      END_AD_CAMPAIGN_SUCCESS: "end_ad_campaign_success",
      END_AD_CAMPAIGN_ERROR: "end_ad_campaign_error",
      DELETE_AD_CAMPAIGN_SUCCESS: "delete_ad_campaign_success",
      DELETE_AD_CAMPAIGN_ERROR: "delete_ad_campaign_error",
      DELETE_WARNING: "delete_warning",
      DELETE_CANCEL: "delete_cancel",
      LFO_PAUSE_DELETE_WARNING_SHOWN: "lfo_pause_delete_warning_shown",
      DELETE_CLICK: "delete_click",
      DELETE_ERROR: "delete_error",
      DELETE_SUCCESS: "delete_success",
      END_ERROR: "end_error",
      END_SUCCESS: "end_success",
      END_WARNING: "end_warning",
      END_CANCEL: "end_cancel",
      END_CLICK: "end_click",
      UPDATE_CLICK: "update_click",
      UPDATE_ERROR: "update_error",
      UPDATE_IMAGE_CROPS: "update_image_crops",
      UPDATE_SUCCESS: "update_success",
      UPDATE_SPEND_CAP: "update_spend_cap",
      UPDATE_CUSTOMIZED_DAYPARTING_SPECS: "update_customized_dayparting_specs",
      UPDATE_DAYPARTING_SELECTION: "update_dayparting_selection",
      TOGGLE_DAYPARTING_ON: "toggle_dayparting_on",
      TOGGLE_DAYPARTING_OFF: "toggle_dayparting_off",
      DAYPARTING_SELECTOR_IMPRESSION: "dayparting_selector_impression",
      DAYPARTING_SELECTOR_TOOLTIP_IMPRESSION:
        "dayparting_selector_tooltip_impression",
      UPDATE_INFO_LABELS: "update_info_labels",
      RECEIVE_DEFAULT_DATA: "receive_default_data",
      POST_INSIGHTS_SCREEN_OPEN: "post_insights_screen_open",
      POST_INSIGHTS_DIALOG_OPEN: "post_insights_dialog_open",
      POST_INSIGHTS_DIALOG_CLOSE: "post_insights_dialog_close",
      OPEN_HELP_SCREEN: "open_help_screen",
      CLOSE_HELP_SCREEN: "close_help_screen",
      OPEN_INSIGHTS_INFO_BOTTOM_SHEET: "open_insights_info_bottom_sheet",
      ENTER_DETAILED_INSIGHTS: "enter_detailed_insights",
      CONSENT_NON_DISCRIMINATION: "consent_non_discrimination",
      CLICK_ADD_PAYMENT_BUTTON: "click_add_payment_button",
      CLICK_CHANGE_PAYMENT_BUTTON: "click_change_payment_button",
      CLICK_CHANGE_PAYMENT_LINK: "click_change_payment_link",
      CLICK_SETTLE_PAYMENT_BUTTON: "click_settle_payment_button",
      CLICK_ADD_FUNDS_BUTTON: "click_add_funds_button",
      CLICK_SUPPORT_TOOLTIP_LINK: "click_support_tooltip_link",
      CLICK_PAYMENTS_LEARN_MORE_LINK: "click_payments_learn_more_link",
      CLICK_NON_DISCRIMINATION_DETAIL: "click_non_discrimination_detail",
      CLICK_NON_DISCRIMINATION_HEC: "click_non_discrimination_hec",
      COUPON_IMPRESSION: "coupon_impression",
      COUPON_ENROLL: "coupon_enroll",
      VIEW_RENDERED: "view_rendered",
      SELECT_ITEM: "select_item",
      CLAIM_REIMBURSEMENT_SUCCESS: "claim_reimbursement_success",
      CLAIM_REIMBURSEMENT_FAILURE: "claim_reimbursement_failure",
      OPEN_LWI_BOTTOM_SHEET: "open_lwi_bottom_sheet",
      ZERO_REACH_ESTIMATE: "zero_reach_estimate",
      REACH_ESTIMATE_ERROR: "reach_estimate_error",
      PFR_OF_SHADOW_LOGGING: "pfr_of_shadow_logging",
      EDIT_CLICK: "edit_click",
      CREATE_NEW_AD_CLICK: "create_new_ad_click",
      CTWA_NATIVE_AD_ZERO_DC_THRESHOLD_BUDGET_RECOMMENDATION:
        "ctwa_native_ad_zero_dc_threshold_budget_recommendation",
      CTWA_NATIVE_AD_BUDGET_RECOMMENDATION:
        "ctwa_native_ad_budget_recommendation",
      CTWA_NATIVE_AD_HEURISTICS_BUDGET_RECOMMENDATION:
        "ctwa_native_ad_heuristics_budget_recommendation",
      CTWA_NATIVE_AD_BUDGET_REC_MODEL_V1_RECOMMENDATION:
        "ctwa_native_ad_budget_rec_model_v1_recommendation",
      CTWA_NATIVE_AD_BUDGET_REC_MODEL_V1_DECISION:
        "ctwa_native_ad_budget_rec_model_v1_decision",
      CTWA_NATIVE_AD_ZO_MODEL_BUDGET: "ctwa_native_ad_zo_model_budget",
      CTWA_NATIVE_AD_SABR_V2_WITH_ESTIMATION_WIDGET:
        "ctwa_native_ad_sabr_v2_with_estimation_widget",
      CTWA_SERVER_DRAFT_RESTORE: "ctwa_server_draft_restore",
      CTWA_WEB_PREFILL_MEDIA_LOST: "ctwa_web_prefill_media_lost",
      HIGH_FRICTION_DURATION_WARNING_DIALOG_IMPRESSION:
        "high_friction_duration_warning_dialog_impression",
      HIGH_FRICTION_DURATION_WARNING_DIALOG_CTA_CLICK:
        "high_friction_duration_warning_dialog_cta_click",
      HIGH_FRICTION_DURATION_WARNING_BANNER_IMPRESSION:
        "high_friction_duration_warning_banner_impression",
      HIGH_FRICTION_DURATION_WARNING_TOOLTIP_IMPRESSION:
        "high_friction_duration_warning_tooltip_impression",
      HARMFUL_EDIT_PREVENTION_NOTICE_IMPRESSION:
        "harmful_edit_prevention_notice_impression",
      AD_CREATION_LWI_MEDIA_UPLOAD_START: "ad_creation_lwi_media_upload_start",
      AD_CREATION_LWI_MEDIA_UPLOAD_SUCCESS:
        "ad_creation_lwi_media_upload_success",
      AD_CREATION_LWI_MEDIA_UPLOAD_ERROR: "ad_creation_lwi_media_upload_error",
      AD_PREVIEW_ADD_MEDIA_IMPRESSION: "ad_preview_add_media_impression",
      AD_PREVIEW_ADD_MEDIA_CLICK: "ad_preview_add_media_click",
      SPECIAL_AD_CATEGORY_HELP_ICON_CLICK:
        "special_ad_category_help_icon_click",
      BUDGET_TOOLTIP_CLICK: "budget_tooltip_click",
      BUDGET_SHARING_TOOLTIP_CLICK: "budget_sharing_tooltip_click",
      AUDIENCE_TOOLTIP_CLICK: "audience_tooltip_click",
      DURATION_TOOLTIP_CLICK: "duration_tooltip_click",
      GOAL_TOOLTIP_CLICK: "goal_tooltip_click",
      INSIGHTS_METRIC_TOOLTIP_CLICK: "insights_metric_tooltip_click",
      CTA_TOOLTIP_CLICK: "cta_tooltip_click",
      MESSAGING_APPS_TOOLTIP_CLICK: "messaging_apps_tooltip_click",
      PAYMENTS_TOOLTIP_CLICK: "payments_tooltip_click",
      PLACEMENTS_TOOLTIP_CLICK: "placements_tooltip_click",
      CONNECT_WHATSAPP_CLICK: "connect_whatsapp_click",
      WHATSAPP_GOAL_GET_BUSINESS_APP_BOTTOM_SHEET_CLICK:
        "whatsapp_goal_get_business_app_bottom_sheet_click",
      WHATSAPP_GOAL_NOT_NOW_BOTTOM_SHEET_CLICK:
        "whatsapp_goal_not_now_bottom_sheet_click",
      WHATSAPP_BUSINESS_UPSELL_GET_APP_CLICK:
        "whatsapp_business_upsell_get_app_click",
      BOOST_FROM_COMPOSER_SCREEN_OPEN: "boost_from_composer_screen_open",
      PROMOTE_READY: "promote_ready",
      PROMOTE_NOT_READY: "promote_not_ready",
      TOGGLE_OFF: "toggle_off",
      TOGGLE_ON: "toggle_on",
      AUTO_IMPROVE_IMAGE_SPEC: "auto_improve_image_spec",
      AD_APPROVED: "ad_approved",
      AD_REJECTED: "ad_rejected",
      ADD_TEXT_VARIANT: "add_text_variant",
      CHANGE_ADACCOUNT: "change_adaccount",
      CHANGE_ADVANTAGE_PLUS_CREATIVE_TOGGLE:
        "change_advantage_plus_creative_toggle",
      CHANGE_AUDIENCE: "change_audience",
      CHANGE_BODY_TEXT: "change_body_text",
      CHANGE_BUDGET: "change_budget",
      CHANGE_CONVERSION_DOMAIN: "change_conversion_domain",
      CHANGE_CREATIVE: "change_creative",
      CHANGE_CTA: "change_cta",
      CHANGE_CTA_VALUE: "change_cta_value",
      CHANGE_DURATION: "change_duration",
      CHANGE_HEADLINE: "change_headline",
      CHANGE_IMAGE: "change_image",
      OPEN_SELECT_MEDIA_DIALOG: "open_select_media_dialog",
      CHANGE_MEDIA: "change_media",
      CANCEL_SELECT_MEDIA: "cancel_select_media",
      OPEN_CHANGE_OBJECTIVE_DIALOG: "open_change_objective_dialog",
      CHANGE_OBJECTIVE: "change_objective",
      CANCEL_CHANGE_OBJECTIVE: "cancel_change_objective",
      CHANGE_PIXEL: "change_pixel",
      CHANGE_PUBLISHER_PLATFORMS: "change_publisher_platforms",
      CHANGE_PRODUCT_SET_ID: "change_product_set_id",
      CHANGE_RUN_CONTINUOUSLY: "change_run_continuously",
      CHANGE_SELLING_GOAL: "change_selling_goal",
      CHANGE_TEMPLATE_DESCRIPTION: "change_template_description",
      CHANGE_TEMPLATE_HEADLINE: "change_template_headline",
      CHANGE_TEMPLATE_URL: "change_template_url",
      CLICK_SEE_COMMON_QUESTIONS: "click_see_common_questions",
      CLICK_PREVIEW_BUTTON: "click_preview_button",
      CREATE: "create",
      CREATE_ERROR: "create_error",
      CREATE_ERROR_DIALOG_SHOWN: "create_error_dialog_shown",
      CREATE_ERROR_DURING_LOGGING: "create_error_during_logging",
      CREATE_ERROR_RETRY: "create_error_retry",
      CREATE_SLIDESHOW: "create_slideshow",
      DELETE: "delete",
      EDIT_ERROR: "edit_error",
      EDIT_SUCCESS: "edit_success",
      ADD_BUDGET_AND_DURATION_ERROR: "add_budget_and_duration_error",
      ADD_BUDGET_AND_DURATION_SUCCESS: "add_budget_and_duration_success",
      FRAUD: "fraud",
      GEN_DEFAULT_DATA_FAILURE: "gen_default_data_failure",
      GEN_RECOMMENDED_DATA_FAILURE: "gen_recommended_data_failure",
      MUTATION_SUBMIT: "mutation_submit",
      PAUSE: "pause",
      REMOVE_TEXT_VARIANT: "remove_text_variant",
      RESUME: "resume",
      UPDATE_ADACCOUNT_INFO: "update_adaccount_info",
      UPDATE_OBJECTIVE_SPEC_LIST: "update_objective_spec_list",
      UPDATE_TEXT_VARIANT: "update_text_variant",
      GEN_DEFAULT_AUDIENCE: "gen_default_audience",
      GEN_DEFAULT_BUDGET: "gen_default_budget",
      PROD_STICKY_DURATION_BELOW_DEFAULT: "prod_sticky_duration_below_default",
      HONOR_DEFAULT_BUDGET_STICKY_BELOW_DEFAULT:
        "honor_default_budget_sticky_below_default",
      EDIT_FLOW_BUDGET_LOWERED_BELOW_EXISTING:
        "edit_flow_budget_lowered_below_existing",
      HONOR_DEFAULT_DURATION_STICKY_BELOW_DEFAULT:
        "honor_default_duration_sticky_below_default",
      CEIL_TIERED_OFF_STEP_DEFAULT: "ceil_tiered_off_step_default",
      CEIL_TIERED_EXPOSURE_LOGGED: "ceil_tiered_exposure_logged",
      GEN_BUDGET_LADDER_ROUNDING: "gen_budget_ladder_rounding",
      GEN_DEFAULT_AUDIENCE_FAILURE: "gen_default_audience_failure",
      DEFAULT_IG_AUDIENCE_LAL_GENERATION: "default_ig_audience_lal_generation",
      ZERO_OUTCOME_BANNER_DISPLAYED: "zero_outcome_banner_displayed",
      DESELECT_INSTAGRAM_OPTION: "deselect_instagram_option",
      DESELECT_MESSENGER_OPTION: "deselect_messenger_option",
      DESELECT_WHATSAPP_OPTION: "deselect_whatsapp_option",
      SELECT_INSTAGRAM_OPTION: "select_instagram_option",
      SELECT_MESSENGER_OPTION: "select_messenger_option",
      SELECT_WHATSAPP_OPTION: "select_whatsapp_option",
      SET_DEFAULT_MESSAGING_DESTINATION: "set_default_messaging_destination",
      PTWA_DESTINATION_SECTION_IMPRESSION:
        "ptwa_destination_section_impression",
      PTWA_WHATSAPP_DESTINATION_DESELECTED:
        "ptwa_whatsapp_destination_deselected",
      PTWA_WHATSAPP_DESTINATION_SELECTED: "ptwa_whatsapp_destination_selected",
      SWITCH_BACK_FROM_CATALOG_CREATIVE: "switch_back_from_catalog_creative",
      SWITCH_TO_CATALOG_CREATIVE: "switch_to_catalog_creative",
      CREATE_AND_SELECT_NEW_PRODUCT_SET: "create_and_select_new_product_set",
      EMPTY_CATALOG_SELECTED: "empty_catalog_selected",
      EXIT_SELECT_PRODUCTS_MODAL: "exit_select_products_modal",
      GO_BACK_TO_PRODUCT_ITEM_SELECTION: "go_back_to_product_item_selection",
      GO_TO_PRODUCT_SET_SELECTION: "go_to_product_set_selection",
      OPEN_SELECT_PRODUCTS_MODAL: "open_select_products_modal",
      OPEN_CATALOG_MANAGER_THROUGH_NULL_STATE:
        "open_catalog_manager_through_null_state",
      OPEN_CATALOG_MANAGER_THROUGH_PRODUCT_DETAILS:
        "open_catalog_manager_through_product_details",
      OPEN_CATALOG_MANAGER_THROUGH_PRODUCT_MODAL:
        "open_catalog_manager_through_product_modal",
      SELECT_EXISTING_PRODUCT_SET: "select_existing_product_set",
      ADD_NEW_ADGROUP: "add_new_adgroup",
      DELETE_ADGROUP_CLICK: "delete_adgroup_click",
      DELETE_ADGROUP_FAIL: "delete_adgroup_fail",
      DELETE_ADGROUP_SUCCESS: "delete_adgroup_success",
      DELETE_ADGROUP_SUBMIT: "delete_adgroup_submit",
      REMOVE_SELECTED_ADGROUP: "remove_selected_adgroup",
      PAUSE_ADGROUP_CLICK: "pause_adgroup_click",
      PAUSE_ADGROUP_FAIL: "pause_adgroup_fail",
      PAUSE_ADGROUP_SUCCESS: "pause_adgroup_success",
      PAUSE_ADGROUP_SUBMIT: "pause_adgroup_submit",
      RESUME_ADGROUP_FAIL: "resume_adgroup_fail",
      RESUME_ADGROUP_SUCCESS: "resume_adgroup_success",
      RESUME_ADGROUP_SUBMIT: "resume_adgroup_submit",
      CREATIVE_STEP_DUPLICATE_AD_CLICK: "creative_step_duplicate_ad_click",
      DUPLICATION_GUIDANCE_DIAGNOSTIC: "duplication_guidance_diagnostic",
      DUPLICATE_AD_CLICK: "duplicate_ad_click",
      DUPLICATE_AD_IN_AB_TEST_CLICK: "duplicate_ad_in_ab_test_click",
      RESTART_WINNING_AD_IN_AB_TEST_CLICK:
        "restart_winning_ad_in_ab_test_click",
      BOOST_ANOTHER_POST_CLICK: "boost_another_post_click",
      AUDIENCE_MODAL_CLICK: "audience_modal_click",
      BUDGET_MODAL_CLICK: "budget_modal_click",
      DURATION_MODAL_CLICK: "duration_modal_click",
      DURATION_EDIT_PENCIL_CLICK: "duration_edit_pencil_click",
      UPDATE_ASSET_BANK: "update_asset_bank",
      SAVE_ASSET_BANK: "save_asset_bank",
      UPDATE_IMAGE_ASSETS: "update_image_assets",
      REMOVE_IMAGE_ASSET: "remove_image_asset",
      FETCH_AUDIENCE_DATA_FAILURE: "fetch_audience_data_failure",
      SEE_ALL_PREVIEWS_CLICK: "see_all_previews_click",
      PREVIEWS_TAB_CLICK: "previews_tab_click",
      STAR_RATING: "star_rating",
      CATCH_ALL_EXPECTED_ERROR: "catch_all_expected_error",
      GEN_DIALOG_DATA_ERROR: "gen_dialog_data_error",
      VALIDATION_ERROR: "validation_error",
      VALIDATION_ERROR_IN_ADS_CREATION: "validation_error_in_ads_creation",
      DELETE_BOOSTED_POST_ERROR: "delete_boosted_post_error",
      GEN_AD_ACCOUNT_ID_NULL: "gen_ad_account_id_null",
      GEN_DEFAULT_AD_ACCOUNT_ID_ERROR: "gen_default_ad_account_id_error",
      GEN_DISTRICT_TARGETING_ERROR: "gen_district_targeting_error",
      GEN_INTEREST_ERROR: "gen_interest_error",
      GEN_PAYMENT_SOURCE_INFO_ERROR: "gen_payment_source_info_error",
      GEN_TARGETING_ERROR_FOR_LOGGING: "gen_targeting_error_for_logging",
      GRAPH_QL_CREATE_MUTATION_BACKEND_ERROR:
        "graph_ql_create_mutation_backend_error",
      STAR_RATING_ERROR: "star_rating_error",
      SUBMISSION_CONTROLLER_ERROR: "submission_controller_error",
      UPDATE_STICKY_SETTING_ERROR: "update_sticky_setting_error",
      BOOSTED_JOB_POST_LABEL_POSITIVE_PREDICTION_ERROR:
        "boosted_job_post_label_positive_prediction_error",
      INSTAGRAM_MEDIA_V2_OWNERSHIP_CHECK: "instagram_media_v2_ownership_check",
      CHANGE_CREATE_STEP: "change_create_step",
      CONNECT_INSTAGRAM_CLICK: "connect_instagram_click",
      CONNECT_INSTAGRAM_ERROR: "connect_instagram_error",
      CONNECT_INSTAGRAM_SUCCESS: "connect_instagram_success",
      DISCONNECT_INSTAGRAM_CLICK: "disconnect_instagram_click",
      DISCONNECT_INSTAGRAM_ERROR: "disconnect_instagram_error",
      DISCONNECT_INSTAGRAM_SUCCESS: "disconnect_instagram_success",
      INSTAGRAM_FORCE_DELETE: "instagram_force_delete",
      INSTAGRAM_PREVIEW: "instagram_preview",
      PREVIEW_AD_START: "preview_ad_start",
      PREVIEW_AD_SUCCESS: "preview_ad_success",
      PREVIEW_AD_FAILURE: "preview_ad_failure",
      LISTING_MARK_AS_SOLD: "listing_mark_as_sold",
      LISTING_MARK_AS_CLOSED: "listing_mark_as_closed",
      LISTING_DELETED: "listing_deleted",
      LISTING_MARK_AS_PENDING: "listing_mark_as_pending",
      PAUSED_BY_LISTING_FAIL: "paused_by_listing_fail",
      BML_CREATION_VALIDATION_SKIPPED: "bml_creation_validation_skipped",
      CLICK_SUMMARY_SECTION_EDIT: "click_summary_section_edit",
      CLICK_SUMMARY_SECTION_LEARN_MORE: "click_summary_section_learn_more",
      AUDIENCE_CREATE: "audience_create",
      AUDIENCE_EDIT: "audience_edit",
      AUDIENCE_DELETE: "audience_delete",
      AUDIENCE_CHANGE: "audience_change",
      AUDIENCE_DETAILED_TARGETING_SEARCH: "audience_detailed_targeting_search",
      AUDIENCE_DETAILED_TARGETING_ADDED: "audience_detailed_targeting_added",
      AUDIENCE_DETAILED_TARGETING_REMOVED:
        "audience_detailed_targeting_removed",
      AUDIENCE_DETAILED_TARGETING_UPDATED_WITH_CONSOLIDATED_OPTIONS:
        "audience_detailed_targeting_updated_with_consolidated_options",
      AUDIENCE_LOCATION_SEARCH: "audience_location_search",
      AUDIENCE_LOCATION_ADDED: "audience_location_added",
      AUDIENCE_LOCATION_REMOVED: "audience_location_removed",
      AUDIENCE_LIST_UPDATED: "audience_list_updated",
      AUDIENCE_MANAGER_OPEN: "audience_manager_open",
      AUDIENCE_MANAGER_CLOSE: "audience_manager_close",
      AUDIENCE_MANAGER_SAVE: "audience_manager_save",
      AUDIENCE_MANAGER_DELETE: "audience_manager_delete",
      AUDIENCE_MANAGER_MODE_TOGGLE: "audience_manager_mode_toggle",
      AUDIENCE_ADVANTAGE_PLUS_TOGGLE_CHANGE:
        "audience_advantage_plus_toggle_change",
      TOGGLE_CUSTOM_AUDIENCES: "toggle_custom_audiences",
      TOGGLE_PUBLISHER_PLATFORM: "toggle_publisher_platform",
      UPDATE_TARGETING_SPEC: "update_targeting_spec",
      SELECT_PEOPLE_YOU_CHOOSE_THROUGH_TARGETING:
        "select_people_you_choose_through_targeting",
      SELECT_PEOPLE_WHO_LIKE_YOUR_PAGE: "select_people_who_like_your_page",
      SELECT_PEOPLE_WHO_LIKE_YOUR_PAGE_AND_THEIR_FRIENDS:
        "select_people_who_like_your_page_and_their_friends",
      SELECT_AUDIENCE: "select_audience",
      SELECT_AUDIENCE_TAB: "select_audience_tab",
      SET_TARGETING_OPTIMIZATION: "set_targeting_optimization",
      ENTER_STEP: "enter_step",
      NEXT_STEP: "next_step",
      REVERSE_STEP: "reverse_step",
      EXIT_STEP: "exit_step",
      ARCHIVE_FORM: "archive_form",
      ARCHIVE_FORM_ERROR: "archive_form_error",
      CREATE_FORM: "create_form",
      CREATE_FORM_CLIENT: "create_form_client",
      CREATE_FORM_ERROR: "create_form_error",
      CREATE_FORM_ERROR_CLIENT: "create_form_error_client",
      WA_LEAD_GEN_ADD_FORM_VIEWED: "wa_lead_gen_add_form_viewed",
      WA_LEAD_GEN_CREATE_FORM_STEPPER_VIEWED:
        "wa_lead_gen_create_form_stepper_viewed",
      WA_LEAD_GEN_CREATE_FORM_STANDALONE_VIEWED:
        "wa_lead_gen_create_form_standalone_viewed",
      WA_LEAD_GEN_FORM_COMMITTED: "wa_lead_gen_form_committed",
      WA_LAZY_SECTION_REQUESTED: "wa_lazy_section_requested",
      WA_LAZY_SECTION_LOADED: "wa_lazy_section_loaded",
      WA_LAZY_SECTION_FAILURE: "wa_lazy_section_failure",
      WA_DEFERRED_VALIDATION: "wa_deferred_validation",
      WA_DEFERRED_VALIDATION_GATE_CLEARED:
        "wa_deferred_validation_gate_cleared",
      WA_DEFERRED_SPEND_INFO: "wa_deferred_spend_info",
      WA_DEFERRED_MEDIA_UPLOAD_FAILURE: "wa_deferred_media_upload_failure",
      WA_SUBMIT_STATE: "wa_submit_state",
      WA_PAGELESS_IDENTITY_REFRESH: "wa_pageless_identity_refresh",
      WA_RECREATE_PREFETCH: "wa_recreate_prefetch",
      WA_SMBI_CAROUSEL_PREVIEW_IMPRESSION:
        "wa_smbi_carousel_preview_impression",
      WA_SMBI_CAROUSEL_PREVIEW_EXPOSURE: "wa_smbi_carousel_preview_exposure",
      WA_SMBI_CAROUSEL_PREVIEW_CARD_VIEWED:
        "wa_smbi_carousel_preview_card_viewed",
      WA_BROAD_GEO_SECTION_IMPRESSION: "wa_broad_geo_section_impression",
      WA_BROAD_GEO_EXPOSURE: "wa_broad_geo_exposure",
      WA_BROAD_GEO_TOGGLED: "wa_broad_geo_toggled",
      WA_BROAD_GEO_LEARN_MORE_CLICKED: "wa_broad_geo_learn_more_clicked",
      FORM_UPDATE_FORM_NAME: "form_update_form_name",
      FORM_TOGGLE_CUSTOM_TEXT: "form_toggle_custom_text",
      FORM_ADD_CUSTOMER_INFO_QUESTION: "form_add_customer_info_question",
      FORM_DELETE_CUSTOMER_INFO_QUESTION: "form_delete_customer_info_question",
      FORM_TOGGLE_CUSTOMER_INFO_LIST_COLLAPSED:
        "form_toggle_customer_info_list_collapsed",
      FORM_ADD_CUSTOM_QUESTION: "form_add_custom_question",
      FORM_DELETE_CUSTOM_QUESTION: "form_delete_custom_question",
      FORM_TOGGLE_PRIVACY_POLICY: "form_toggle_privacy_policy",
      COMPLETE_PAYMENT_BILLING_WIZARD: "complete_payment_billing_wizard",
      OPEN_PAYMENTS_FLOW: "open_payments_flow",
      OPEN_LWI_BILLING_WIZARD: "open_lwi_billing_wizard",
      PAYMENT_METHOD_ADDED: "payment_method_added",
      PAYMENTS_ERROR: "payments_error",
      PAYMENTS_FLOW_CANCEL: "payments_flow_cancel",
      PAYMENTS_FLOW_CLOSED: "payments_flow_closed",
      AD_ACCOUNT_STATUS_INVALID: "ad_account_status_invalid",
      ACCOUNT_RESTRICTED: "account_restricted",
      RETURN_TO_AD_CREATION_FROM_MTOUCH: "return_to_ad_creation_from_mtouch",
      CLICK_HELP_CENTER_LINK: "click_help_center_link",
      REQUEST_MANUAL_REVIEW_CLICK: "request_manual_review_click",
      OPEN_CERTIFICATION_DIALOG: "open_certification_dialog",
      ACCEPT_CERTIFICATION_CLICK: "accept_certification_click",
      RECEIVE_CERTIFICATION: "receive_certification",
      DISMISS_CERTIFICATION_DIALOG: "dismiss_certification_dialog",
      INCREASE_SPEND_LIMIT: "increase_spend_limit",
      RESET_AMOUNT_SPENT: "reset_amount_spent",
      ENTER_VIEW_IN_ADS_MANAGER_CLICK: "enter_view_in_ads_manager_click",
      ENTER_CONTACT_SUPPORT_CLICK: "enter_contact_support_click",
      ENTER_REPORT_A_PROBLEM_CLICK: "enter_report_a_problem_click",
      SEND_PROBLEM_REPORT: "send_problem_report",
      COLLAPSE: "collapse",
      EXPAND: "expand",
      EDIT_WELCOME_MESSAGE: "edit_welcome_message",
      CLICK_WELCOME_MESSAGE_EDIT_BUTTON: "click_welcome_message_edit_button",
      CLICK_WELCOME_MESSAGE_EDIT_BUTTON_V2:
        "click_welcome_message_edit_button_v2",
      EDIT_WELCOME_MESSAGE_GREETING: "edit_welcome_message_greeting",
      EDIT_WELCOME_MESSAGE_ICEBREAKER: "edit_welcome_message_icebreaker",
      EDIT_WELCOME_MESSAGE_RESPONSE: "edit_welcome_message_response",
      MANDATORY_ICEBREAKER_DEFAULTS_ADDED:
        "mandatory_icebreaker_defaults_added",
      CLICK_WELCOME_MESSAGE_TEMPLATES_CREATE_BUTTON:
        "click_welcome_message_templates_create_button",
      CLICK_WELCOME_MESSAGE_TEMPLATES_DUPLICATE_BUTTON:
        "click_welcome_message_templates_duplicate_button",
      CLICK_WELCOME_MESSAGE_TEMPLATES_EDIT_BUTTON:
        "click_welcome_message_templates_edit_button",
      CLICK_WELCOME_MESSAGE_TEMPLATES_DELETE_BUTTON:
        "click_welcome_message_templates_delete_button",
      CLICK_WELCOME_MESSAGE_SELECT_PARTNER_MESSAGE_FLOW:
        "click_welcome_message_select_partner_message_flow",
      CLICK_PREVIEW_PARTNER_APP_WELCOME_MESSAGE_EDIT_BUTTON:
        "click_preview_partner_app_welcome_message_edit_button",
      CHANGE_SELECTED_PARTNER_APP: "change_selected_partner_app",
      CHANGE_SELECTED_PARTNER_APP_WELCOME_MESSAGE:
        "change_selected_partner_app_welcome_message",
      CLICK_PREVIEW_IN_MESSENGER_PARTNER_APP_WELCOME_MESSAGE:
        "click_preview_in_messenger_partner_app_welcome_message",
      CLICK_PREVIEW_IN_INSTAGRAM_PARTNER_APP_WELCOME_MESSAGE:
        "click_preview_in_instagram_partner_app_welcome_message",
      SAVE_PARTNER_APP_WELCOME_MESSAGE: "save_partner_app_welcome_message",
      DISPLAY_ADVANCE_GOAL_SELECTION_NOTICE_PO_TO_DC:
        "display_advance_goal_selection_notice_po_to_dc",
      CLICK_ADVANCE_GOAL_SELECTION_NOTICE_PO_TO_DC:
        "click_advance_goal_selection_notice_po_to_dc",
      DISMISS_ADVANCE_GOAL_SELECTION_NOTICE_PO_TO_DC:
        "dismiss_advance_goal_selection_notice_po_to_dc",
      SET_PURCHASE_OPTIMIZATION_GOAL: "set_purchase_optimization_goal",
      SET_LEADS_OPTIMIZATION_GOAL: "set_leads_optimization_goal",
      DISABLE_ICEBREAKERS: "disable_icebreakers",
      ENABLE_ICEBREAKERS: "enable_icebreakers",
      CLICK_WELCOME_MESSAGE_MULTIPLE_FAQS:
        "click_welcome_message_multiple_faqs",
      CLICK_WELCOME_MESSAGE_REGENERATE_FAQ:
        "click_welcome_message_regenerate_faq",
      CLICK_WELCOME_MESSAGE_REGENERATE_AI_ICEBREAKER:
        "click_welcome_message_regenerate_ai_icebreaker",
      IMPRESSION_AI_ICEBREAKER_MOBILE: "impression_ai_icebreaker_mobile",
      IMPRESSION_AI_AUTOMATED_RESPONSE_MOBILE:
        "impression_ai_automated_response_mobile",
      DISABLE_PREFILL: "disable_prefill",
      ENABLE_PREFILL: "enable_prefill",
      IMPRESSION_CTWA_PREFILL_SECTION: "impression_ctwa_prefill_section",
      IMPRESSION_CTWA_PREFILL_EDITOR: "impression_ctwa_prefill_editor",
      SAVE_CTWA_PREFILL: "save_ctwa_prefill",
      CLICK_CTWA_PREFILL_PREVIEW: "click_ctwa_prefill_preview",
      CALL_PROMPT_ENABLED: "call_prompt_enabled",
      CALL_PROMPT_DISABLED: "call_prompt_disabled",
      CALL_PROMPT_MESSAGE_EDITED: "call_prompt_message_edited",
      WELCOME_MESSAGE_TEMPLATES_NOTICE_IMPRESSION:
        "welcome_message_templates_notice_impression",
      SAVE_WELCOME_MESSAGE: "save_welcome_message",
      SAVE_WELCOME_MESSAGE_WITH_CHANGES: "save_welcome_message_with_changes",
      EDIT_POST_CREATION_WELCOME_MESSAGE: "edit_post_creation_welcome_message",
      EDIT_POST_CREATION_WELCOME_MESSAGE_FAIL:
        "edit_post_creation_welcome_message_fail",
      EDIT_POST_CREATION_WELCOME_MESSAGE_SUCCESS:
        "edit_post_creation_welcome_message_success",
      SAVE_POST_CREATION_WELCOME_MESSAGE: "save_post_creation_welcome_message",
      SAVE_POST_CREATION_WELCOME_MESSAGE_WITH_CHANGES:
        "save_post_creation_welcome_message_with_changes",
      SKIP_POST_CREATION_WELCOME_MESSAGE: "skip_post_creation_welcome_message",
      SHOW_POST_CREATION_WELCOME_MESSAGE_EDIT:
        "show_post_creation_welcome_message_edit",
      POST_AD_CREATION_MODULE_IMPRESSION: "post_ad_creation_module_impression",
      POST_AD_CREATION_MODULE_FULL_SUMMARY_CLICK:
        "post_ad_creation_module_full_summary_click",
      POST_AD_CREATION_MODULE_SEE_ALL_ADS_CLICK:
        "post_ad_creation_module_see_all_ads_click",
      PREVIEW_PAC_DEV_TOOLS_CLICK: "preview_pac_dev_tools_click",
      EDIT_INSTAGRAM_ACCOUNT: "edit_instagram_account",
      CONNECT_INSTAGRAM_ACCOUNT: "connect_instagram_account",
      CONNECT_INSTAGRAM_ACCOUNT_DEBUG: "connect_instagram_account_debug",
      CONNECT_INSTAGRAM_ACCOUNT_SUCCESS: "connect_instagram_account_success",
      CONNECT_INSTAGRAM_ACCOUNT_FAIL: "connect_instagram_account_fail",
      INSTAGRAM_CONNECT_BUTTON_IMPRESSION:
        "instagram_connect_button_impression",
      INSTAGRAM_CONNECT_BUTTON_CLICK: "instagram_connect_button_click",
      INSTAGRAM_EDIT_BUTTON_IMPRESSION: "instagram_edit_button_impression",
      IG_CONNECT_NON_ADMIN_BUTTON_GENERATED:
        "ig_connect_non_admin_button_generated",
      IG_CONNECT_NON_ADMIN_BUTTON_IMPRESSION:
        "ig_connect_non_admin_button_impression",
      IG_CONNECT_NON_ADMIN_BUTTON_CLICK: "ig_connect_non_admin_button_click",
      IG_CONNECT_ADMIN_BUTTON_GENERATED: "ig_connect_admin_button_generated",
      IG_CONNECT_ADMIN_BUTTON_IMPRESSION: "ig_connect_admin_button_impression",
      IG_CONNECT_ADMIN_BUTTON_CLICK: "ig_connect_admin_button_click",
      IG_CONNECT_UPSELL_CARD_IMPRESSION: "ig_connect_upsell_card_impression",
      IG_CONNECT_UPSELL_CARD_DISMISS_CLICK:
        "ig_connect_upsell_card_dismiss_click",
      IG_CONNECT_UPSELL_CARD_CONNECT_CLICK:
        "ig_connect_upsell_card_connect_click",
      IG_CONNECT_UPSELL_CARD_CONNECT_SUCCESS:
        "ig_connect_upsell_card_connect_success",
      IG_CONNECT_UPSELL_ROW_IMPRESSION: "ig_connect_upsell_row_impression",
      IG_CONNECT_UPSELL_ROW_CONNECT_CLICK:
        "ig_connect_upsell_row_connect_click",
      IG_CONNECT_UPSELL_ROW_CONNECT_SUCCESS:
        "ig_connect_upsell_row_connect_success",
      IG_CONNECT_UPSELL_PICKER_IMPRESSION:
        "ig_connect_upsell_picker_impression",
      IG_CONNECT_UPSELL_PICKER_CLICK: "ig_connect_upsell_picker_click",
      IG_CONNECT_UPSELL_MBS_PICKER_IMPRESSION:
        "ig_connect_upsell_mbs_picker_impression",
      IG_CONNECT_UPSELL_MBS_PICKER_CLICK: "ig_connect_upsell_mbs_picker_click",
      IG_CONNECT_UPSELL_MBS_PICKER_CONNECT_SUCCESS:
        "ig_connect_upsell_mbs_picker_connect_success",
      IG_CONNECT_UPSELL_SETTINGS_IMPRESSION:
        "ig_connect_upsell_settings_impression",
      IG_CONNECT_UPSELL_SETTINGS_CONNECT_CLICK:
        "ig_connect_upsell_settings_connect_click",
      IG_CONNECT_UPSELL_SETTINGS_CONNECT_SUCCESS:
        "ig_connect_upsell_settings_connect_success",
      FB_CONNECT_UPSELL_MBS_PICKER_IMPRESSION:
        "fb_connect_upsell_mbs_picker_impression",
      FB_CONNECT_UPSELL_MBS_PICKER_NEXT_CLICK:
        "fb_connect_upsell_mbs_picker_next_click",
      FB_CONNECT_UPSELL_MBS_PICKER_CONNECT_SUCCESS:
        "fb_connect_upsell_mbs_picker_connect_success",
      FB_CONNECT_UPSELL_MBS_PICKER_DISMISS:
        "fb_connect_upsell_mbs_picker_dismiss",
      FB_CONNECT_UPSELL_AMD_POST_PUBLISH_IMPRESSION:
        "fb_connect_upsell_amd_post_publish_impression",
      FB_CONNECT_UPSELL_AMD_POST_PUBLISH_INTERACTION:
        "fb_connect_upsell_amd_post_publish_interaction",
      FB_CONNECT_UPSELL_AMD_POST_PUBLISH_CONNECT_SUCCESS:
        "fb_connect_upsell_amd_post_publish_connect_success",
      FB_CONNECT_UPSELL_AMD_POST_PUBLISH_CREATIVE_UPDATE_RESULT:
        "fb_connect_upsell_amd_post_publish_creative_update_result",
      FB_CONNECT_UPSELL_AMD_POST_PUBLISH_DIAGNOSTIC:
        "fb_connect_upsell_amd_post_publish_diagnostic",
      FB_CONNECT_UPSELL_AMD_POST_PUBLISH_ELIGIBILITY_RESULT:
        "fb_connect_upsell_amd_post_publish_eligibility_result",
      IG_CONNECT_UPSELL_PAC_IMPRESSION: "ig_connect_upsell_pac_impression",
      IG_CONNECT_UPSELL_PAC_CONNECT_CLICK:
        "ig_connect_upsell_pac_connect_click",
      IG_CONNECT_UPSELL_PAC_CONNECT_SUCCESS:
        "ig_connect_upsell_pac_connect_success",
      IG_CONNECT_UPSELL_PAC_CONFIRM_DIALOG_IMPRESSION:
        "ig_connect_upsell_pac_confirm_dialog_impression",
      IG_CONNECT_UPSELL_PAC_BOOST_IG_POST_CLICK:
        "ig_connect_upsell_pac_boost_ig_post_click",
      IG_CONNECT_UPSELL_PAC_GO_TO_AD_CENTER_CLICK:
        "ig_connect_upsell_pac_go_to_ad_center_click",
      IG_CONNECT_UPSELL_PAC_HEAL_TRIGGERED:
        "ig_connect_upsell_pac_heal_triggered",
      IG_CONNECT_UPSELL_PAC_HEAL_SKIPPED_NO_BOOST_ID:
        "ig_connect_upsell_pac_heal_skipped_no_boost_id",
      IG_CONNECT_UPSELL_PAC_HEAL_SCHEDULED:
        "ig_connect_upsell_pac_heal_scheduled",
      IG_CONNECT_UPSELL_PAC_HEAL_SUCCEEDED:
        "ig_connect_upsell_pac_heal_succeeded",
      IG_CONNECT_UPSELL_PAC_HEAL_NOOP: "ig_connect_upsell_pac_heal_noop",
      IG_CONNECT_UPSELL_PAC_HEAL_FAILED: "ig_connect_upsell_pac_heal_failed",
      HAWK_GUIDANCE_CARD_RESET_ROW_IMPRESSION:
        "hawk_guidance_card_reset_row_impression",
      HAWK_GUIDANCE_CARD_RESET_ROW_CLICK: "hawk_guidance_card_reset_row_click",
      HAWK_PAC_GUIDANCE_CARD_RESET_ROW_IMPRESSION:
        "hawk_pac_guidance_card_reset_row_impression",
      HAWK_PAC_GUIDANCE_CARD_RESET_ROW_CLICK:
        "hawk_pac_guidance_card_reset_row_click",
      HAWK_PAGE_IG_UNLINK_ROW_IMPRESSION: "hawk_page_ig_unlink_row_impression",
      HAWK_PAGE_IG_UNLINK_ROW_CLICK: "hawk_page_ig_unlink_row_click",
      HAWK_PAGE_IG_UNLINK_TOOL_IMPRESSION:
        "hawk_page_ig_unlink_tool_impression",
      HAWK_PAGE_IG_UNLINK_TOOL_CLICK: "hawk_page_ig_unlink_tool_click",
      HAWK_SEGMENT_WORKSPACE_TOOL_IMPRESSION:
        "hawk_segment_workspace_tool_impression",
      HAWK_SEGMENT_WORKSPACE_TOOL_CLICK: "hawk_segment_workspace_tool_click",
      HAWK_SEGMENT_WORKSPACE_FILTER_CLICK:
        "hawk_segment_workspace_filter_click",
      HAWK_PAC_GUIDANCE_CARD_RESET_TOOL_IMPRESSION:
        "hawk_pac_guidance_card_reset_tool_impression",
      HAWK_PAC_GUIDANCE_CARD_RESET_TOOL_CLICK:
        "hawk_pac_guidance_card_reset_tool_click",
      EXPERIMENT_REVIEW_GENERATOR_SEGMENT_TOOL_IMPRESSION:
        "experiment_review_generator_segment_tool_impression",
      EXPERIMENT_REVIEW_GENERATOR_SEGMENT_TOOL_CLICK:
        "experiment_review_generator_segment_tool_click",
      IG_PAGE_LOAD_ELIGIBILITY: "ig_page_load_eligibility",
      PRODUCT_PICKER_IG_PAGE_LOAD_ELIGIBILITY:
        "product_picker_ig_page_load_eligibility",
      AD_CENTER_IG_PAGE_LOAD_ELIGIBILITY: "ad_center_ig_page_load_eligibility",
      IG_IABP_FB_PLACEMENT_IN_GK_NO_PLACEMENT:
        "ig_iabp_fb_placement_in_gk_no_placement",
      IG_REVIEW_FB_PUBLISHER_PLATFORM_DECISION:
        "ig_review_fb_publisher_platform_decision",
      STALE_IG_ACTOR_HEAL_PBIA_TO_REAL: "stale_ig_actor_heal_pbia_to_real",
      STALE_IG_ACTOR_HEAL_REAL_TO_REAL: "stale_ig_actor_heal_real_to_real",
      STALE_IG_ACTOR_OUT_OF_SYNC_DETECTED:
        "stale_ig_actor_out_of_sync_detected",
      BOOSTED_ITEM_PICKER_NO_IG_TAB_NON_ADMIN_IMPRESSION:
        "boosted_item_picker_no_ig_tab_non_admin_impression",
      BOOSTED_ITEM_PICKER_NO_IG_TAB_ADMIN_IMPRESSION:
        "boosted_item_picker_no_ig_tab_admin_impression",
      LWI_AD_CENTER_CREATE_AD_NO_IG_OPTION_NON_ADMIN_IMPRESSION:
        "lwi_ad_center_create_ad_no_ig_option_non_admin_impression",
      LWI_AD_CENTER_CREATE_AD_NO_IG_OPTION_ADMIN_IMPRESSION:
        "lwi_ad_center_create_ad_no_ig_option_admin_impression",
      LWI_AD_CENTER_CREATE_AD_EXIT_HATCH_IMPRESSION:
        "lwi_ad_center_create_ad_exit_hatch_impression",
      LWI_AD_CENTER_CREATE_AD_EXIT_HATCH_BUTTON_CLICK:
        "lwi_ad_center_create_ad_exit_hatch_button_click",
      WHATSAPP_CONNECT_BUTTON_CLICK: "whatsapp_connect_button_click",
      WHATSAPP_CONNECT_NON_ADMIN_BUTTON_GENERATED:
        "whatsapp_connect_non_admin_button_generated",
      WHATSAPP_CONNECT_NON_ADMIN_BUTTON_IMPRESSION:
        "whatsapp_connect_non_admin_button_impression",
      WHATSAPP_CONNECT_NON_ADMIN_BUTTON_CLICK:
        "whatsapp_connect_non_admin_button_click",
      WHATSAPP_CONNECT_ADMIN_BUTTON_GENERATED:
        "whatsapp_connect_admin_button_generated",
      WHATSAPP_CONNECT_ADMIN_BUTTON_IMPRESSION:
        "whatsapp_connect_admin_button_impression",
      WHATSAPP_CONNECT_ADMIN_BUTTON_CLICK:
        "whatsapp_connect_admin_button_click",
      WHATSAPP_CONNECT_SUCCESS: "whatsapp_connect_success",
      WHATSAPP_CONNECT_FAIL: "whatsapp_connect_fail",
      WHATSAPP_CONNECT_NON_ADMIN_SUCCESS: "whatsapp_connect_non_admin_success",
      WHATSAPP_CONNECT_NON_ADMIN_FAIL: "whatsapp_connect_non_admin_fail",
      WHATSAPP_CONNECT_ADMIN_SUCCESS: "whatsapp_connect_admin_success",
      WHATSAPP_CONNECT_ADMIN_FAIL: "whatsapp_connect_admin_fail",
      WHATSAPP_MULTI_NUMBER_PENCIL_CLICK: "whatsapp_multi_number_pencil_click",
      WHATSAPP_MULTI_NUMBER_ROW_SELECT: "whatsapp_multi_number_row_select",
      WHATSAPP_MULTI_NUMBER_CONNECT_ANOTHER_CLICK:
        "whatsapp_multi_number_connect_another_click",
      WHATSAPP_MULTI_NUMBER_SAVE_CLICK: "whatsapp_multi_number_save_click",
      CTXMD_UPSELL_ACTION_BUTTON_CLICK: "ctxmd_upsell_action_button_click",
      CTXMD_UPSELL_IMPRESSION: "ctxmd_upsell_impression",
      CTXMD_UPSELL_IMPRESSION_CAP_REACHED:
        "ctxmd_upsell_impression_cap_reached",
      CTXMD_UPSELL_IMPRESSION_XOUT: "ctxmd_upsell_impression_xout",
      CTX_CONNECT_IG_UPSELL_IMPRESSION: "ctx_connect_ig_upsell_impression",
      CTX_CONNECT_IG_UPSELL_ACTION_BUTTON_CLICK:
        "ctx_connect_ig_upsell_action_button_click",
      SIMPLIFY_CTX_MESSAGING_SETUP: "simplify_ctx_messaging_setup",
      SIMPLIFY_CTX_MESSAGING_SETUP_ENABLED:
        "simplify_ctx_messaging_setup_enabled",
      GEN_DEFAULT_CTX_BUDGET: "gen_default_ctx_budget",
      ERROR_CTX_INTENT_PREFILL: "error_ctx_intent_prefill",
      GOAL_PICKED: "goal_picked",
      OBJECTIVE_PICKED: "objective_picked",
      OBJECTIVE_RECOMMENDATION_VIEW: "objective_recommendation_view",
      QUESTION_FORWARD_CLICK: "question_forward_click",
      QUESTION_BACKWARD_CLICK: "question_backward_click",
      QUESTION_SELECTIONS_UPDATE: "question_selections_update",
      UPDATE_PACKAGE_BUDGET: "update_package_budget",
      UPDATE_SELECTED_PACKAGE: "update_selected_package",
      UPDATE_PHONE_NUMBER_LINK: "update_phone_number_link",
      UPDATE_LOCATION_LINK: "update_location_link",
      ASYNC_CREATE_PENDING: "async_create_pending",
      ENTER_ALL_PREVIEW: "enter_all_preview",
      CLICK_VIEW_RESULTS_NOTICE_CTA: "click_view_results_notice_cta",
      ICVC_DIALOG_OPEN: "icvc_dialog_open",
      RENDER_VIEW_RESULTS_NOTICE: "render_view_results_notice",
      VIEW_RESULTS_CARD_HEADER_MENU_CLICK:
        "view_results_card_header_menu_click",
      VIEW_RESULTS_CLICK: "view_results_click",
      VIEW_RESULTS_CLICK_FBWEB_AD_CENTER: "view_results_click_fbweb_ad_center",
      CHANGE_PRODUCT_CATALOG: "change_product_catalog",
      CLICK_PIXEL_SECTION_ADD_ADACCOUNT_LINK:
        "click_pixel_section_add_adaccount_link",
      TOGGLE_PIXEL: "toggle_pixel",
      CLICK_PIXEL_MANAGE_BUTTON: "click_pixel_manage_button",
      PIXEL_MANAGE_MODAL_IMPRESSION: "pixel_manage_modal_impression",
      PIXEL_MANAGE_MODAL_MANAGE_LINK_CLICK:
        "pixel_manage_modal_manage_link_click",
      PIXEL_MANAGE_MODAL_REMOVE_CLICK: "pixel_manage_modal_remove_click",
      PIXEL_MANAGE_MODAL_DONE_CLICK: "pixel_manage_modal_done_click",
      PIXEL_REMOVE_CONFIRMATION_IMPRESSION:
        "pixel_remove_confirmation_impression",
      PIXEL_REMOVE_CONFIRMED: "pixel_remove_confirmed",
      PIXEL_REMOVE_CANCELLED: "pixel_remove_cancelled",
      PIXEL_REMOVE_MUTATION_RESULT: "pixel_remove_mutation_result",
      PIXEL_PARTNER_UPSELL_CLICK_EVENTBRITE:
        "pixel_partner_upsell_click_eventbrite",
      PIXEL_PARTNER_UPSELL_RENDERED_EVENTBRITE:
        "pixel_partner_upsell_rendered_eventbrite",
      PIXEL_PARTNER_UPSELL_RENDERED_TICKETMASTER:
        "pixel_partner_upsell_rendered_ticketmaster",
      INACTIVE_PIXEL_WARNING_NOTICE_CARD_IMPRESSION:
        "inactive_pixel_warning_notice_card_impression",
      INACTIVE_PIXEL_WARNING_CLICK_TO_LEARN_MORE:
        "inactive_pixel_warning_click_to_learn_more",
      INACTIVE_PIXEL_WARNING_CLICK_TO_EVENTS_MANAGER:
        "inactive_pixel_warning_click_to_events_manager",
      INACTIVE_PIXEL_WARNING_CLICK_TO_REACTIVATE_PIXEL:
        "inactive_pixel_warning_click_to_reactivate_pixel",
      INACTIVE_PIXEL_REACTIVATE_VALIDATION_STATE_CHANGE:
        "inactive_pixel_reactivate_validation_state_change",
      INACTIVE_PIXEL_REACTIVATE_FAIL_CLICK_LEARN_MORE:
        "inactive_pixel_reactivate_fail_click_learn_more",
      INACTIVE_PIXEL_REACTIVATE_CLOSE_MODAL:
        "inactive_pixel_reactivate_close_modal",
      AM_UPSELL_WC_PRODUCT_PICKER_IMPRESSION:
        "am_upsell_wc_product_picker_impression",
      AM_UPSELL_WC_PRODUCT_PICKER_CLICK: "am_upsell_wc_product_picker_click",
      AM_UPSELL_WC_GOAL_PICKER_IMPRESSION:
        "am_upsell_wc_goal_picker_impression",
      AM_UPSELL_WC_GOAL_PICKER_CLICK: "am_upsell_wc_goal_picker_click",
      INLINE_PIXEL_CREATION_RENDERED: "inline_pixel_creation_rendered",
      INLINE_PIXEL_CREATION_CREATE_CLICK: "inline_pixel_creation_create_click",
      INLINE_PIXEL_CREATION_CREATE_SUCCESS:
        "inline_pixel_creation_create_success",
      INLINE_PIXEL_CREATION_CREATE_FAIL: "inline_pixel_creation_create_fail",
      INLINE_PIXEL_CREATION_PARTNER_SELECTION_FAIL:
        "inline_pixel_creation_partner_selection_fail",
      INLINE_PIXEL_CREATION_PARTNER_CLICK:
        "inline_pixel_creation_partner_click",
      INLINE_PIXEL_CREATION_MANUAL_INSTALL_BACK_CLICK:
        "inline_pixel_creation_manual_install_back_click",
      INLINE_PIXEL_CREATION_MANUAL_INSTALL_NEXT_CLICK:
        "inline_pixel_creation_manual_install_next_click",
      INLINE_PIXEL_CREATION_ADVANCED_MATCHING_TOGGLE_SUCCESS:
        "inline_pixel_creation_advanced_matching_toggle_success",
      INLINE_PIXEL_CREATION_ADVANCED_MATCHING_TOGGLE_FAIL:
        "inline_pixel_creation_advanced_matching_toggle_fail",
      INLINE_PIXEL_CREATION_VALIDATION_STATE_CHANGE:
        "inline_pixel_creation_validation_state_change",
      INLINE_PIXEL_CREATION_EMAIL_INSTRUCTIONS_SEND_SUCCESS:
        "inline_pixel_creation_email_instructions_send_success",
      INLINE_PIXEL_CREATION_EMAIL_INSTRUCTIONS_SEND_FAIL:
        "inline_pixel_creation_email_instructions_send_fail",
      INLINE_PIXEL_CREATION_EMAIL_INSTRUCTIONS_CMS_FAIL:
        "inline_pixel_creation_email_instructions_cms_fail",
      INLINE_PIXEL_CREATION_EMAIL_INSTRUCTIONS_RENDERED:
        "inline_pixel_creation_email_instructions_rendered",
      INLINE_PIXEL_CREATION_DIALOG_CLOSED:
        "inline_pixel_creation_dialog_closed",
      INLINE_PIXEL_CREATION_GET_STARTED_WITH_SHOPIFY_RENDERED:
        "inline_pixel_creation_get_started_with_shopify_rendered",
      INLINE_PIXEL_CREATION_EXPLORE_OTHER_PARTNERS_CLICK:
        "inline_pixel_creation_explore_other_partners_click",
      SIMPLIFIED_PIXEL_CREATION_MANUAL_PARTNER_CLICK:
        "simplified_pixel_creation_manual_partner_click",
      SIMPLIFIED_PIXEL_CREATION_DEVELOPER_INSTRUCTIONS_CLICK:
        "simplified_pixel_creation_developer_instructions_click",
      SIMPLIFIED_PIXEL_CREATION_RECOMMENDED_PARTNER_CLICK:
        "simplified_pixel_creation_recommended_partner_click",
      SIMPLIFIED_PIXEL_CREATION_EDIT_WEBSITE_CLICK:
        "simplified_pixel_creation_edit_website_click",
      SIMPLIFIED_PIXEL_CREATION_LEARN_MORE_CLICK:
        "simplified_pixel_creation_learn_more_click",
      SIMPLIFIED_PIXEL_CREATION_DEVELOPER_INSTRUCTIONS_COPY_CODE_CLICK:
        "simplified_pixel_creation_developer_instructions_copy_code_click",
      SIMPLIFIED_PIXEL_CREATION_DEVELOPER_INSTRUCTIONS_SEND_TO_DEVELOPER_CLICK:
        "simplified_pixel_creation_developer_instructions_send_to_developer_click",
      SIMPLIFIED_PIXEL_CREATION_DEVELOPER_INSTRUCTIONS_SEND_TO_EM_CLICK:
        "simplified_pixel_creation_developer_instructions_send_to_em_click",
      SIMPLIFIED_PIXEL_CREATION_SUCCESS_SCREEN_IMPRESSION:
        "simplified_pixel_creation_success_screen_impression",
      SIMPLIFIED_PIXEL_CREATION_SUCCESS_SCREEN_CREATE_AD_CLICK:
        "simplified_pixel_creation_success_screen_create_ad_click",
      PIXEL_CREATION_UPSELL_CLICKED: "pixel_creation_upsell_clicked",
      FIX_INACTIVE_PIXEL_CLICKED: "fix_inactive_pixel_clicked",
      TEAL_V2_FUNNEL: "teal_v2_funnel",
      PIXEL_DOMAINS_CTA_WEBSITE_CHECK: "pixel_domains_cta_website_check",
      CATALOG_SETUP_CATALOG_CREATION_FAIL:
        "catalog_setup_catalog_creation_fail",
      CATALOG_SETUP_CATALOG_CREATION_SUCCESS:
        "catalog_setup_catalog_creation_success",
      CATALOG_SETUP_AD_REDIRECT_FAIL: "catalog_setup_ad_redirect_fail",
      CATALOG_SETUP_AD_REDIRECT_SUCCESS: "catalog_setup_ad_redirect_success",
      CATALOG_SETUP_FBE_PARTNER_CLICK: "catalog_setup_fbe_partner_click",
      UPDATE_SELECTED_MEDIA_FORMAT: "update_selected_media_format",
      BUDGET_RECOMMENDATION_IMPRESSION: "budget_recommendation_impression",
      BUDGET_RECOMMENDATION_TOOLTIP_CLICK:
        "budget_recommendation_tooltip_click",
      BUDGET_SHARING_TOGGLE_HIDDEN: "budget_sharing_toggle_hidden",
      UNUSED_BUDGET_REALLOCATION_UPSELL_IMPRESSION:
        "unused_budget_reallocation_upsell_impression",
      UNUSED_BUDGET_REALLOCATION_UPSELL_ADD_BUDGET_CLICK:
        "unused_budget_reallocation_upsell_add_budget_click",
      UNUSED_BUDGET_REALLOCATION_UPSELL_DISMISS:
        "unused_budget_reallocation_upsell_dismiss",
      UNUSED_BUDGET_REALLOCATION_UPSELL_ADD_BUDGET_SUCCESS:
        "unused_budget_reallocation_upsell_add_budget_success",
      UNUSED_BUDGET_REALLOCATION_UPSELL_ADD_BUDGET_FAILURE:
        "unused_budget_reallocation_upsell_add_budget_failure",
      UNUSED_BUDGET_REALLOCATION_UPSELL_VIEW_RESULTS_CLICK:
        "unused_budget_reallocation_upsell_view_results_click",
      UNUSED_BUDGET_REALLOCATION_UPSELL_FLOW_ENTRY:
        "unused_budget_reallocation_upsell_flow_entry",
      UNUSED_BUDGET_REALLOCATION_UPSELL_SHEET_DISAPPEAR:
        "unused_budget_reallocation_upsell_sheet_disappear",
      UNUSED_BUDGET_REALLOCATION_ONLINE_QUALITY_SHADOW:
        "unused_budget_reallocation_online_quality_shadow",
      UNUSED_BUDGET_REALLOCATION_SPEND_ONLY_SHADOW:
        "unused_budget_reallocation_spend_only_shadow",
      UNUSED_BUDGET_REALLOCATION_UPSELL_SUPPRESSED:
        "unused_budget_reallocation_upsell_suppressed",
      UPDATED_ASL_NOTICE_IMPRESSION: "updated_asl_notice_impression",
      UPDATED_ASL_RESET_CLICK: "updated_asl_reset_click",
      UPDATED_ASL_INCREASE_CLICK: "updated_asl_increase_click",
      UPDATED_ASL_EDIT_CLICK: "updated_asl_edit_click",
      UPDATED_ASL_INCREASE_CLICK_FOR_APPROACHING:
        "updated_asl_increase_click_for_approaching",
      UPDATED_ASL_PREPAY_ADD_FUNDS_CLICK: "updated_asl_prepay_add_funds_click",
      OLD_ASL_NOTICE_IMPRESSION: "old_asl_notice_impression",
      OLD_ASL_RESET_CLICK: "old_asl_reset_click",
      OLD_ASL_INCREASE_CLICK: "old_asl_increase_click",
      AUTO_ASL_TOGGLE_CLICK: "auto_asl_toggle_click",
      AUTO_ASL_TOGGLE_IMPRESSION: "auto_asl_toggle_impression",
      AUTO_ASL_CREATE_AND_UPDATE_ASL: "auto_asl_create_and_update_asl",
      CHECK_ASYNC_STATUS: "check_async_status",
      TOGGLE_INCLUDE_MAP_CARD: "toggle_include_map_card",
      EDIT_AD_ACCOUNT: "edit_ad_account",
      ENTER_PREVIEW: "enter_preview",
      ORDER_TOTAL_CHECK: "order_total_check",
      PREVIEW_MARKETPLACE: "preview_marketplace",
      PREVIEW_NEWSFEED: "preview_newsfeed",
      QUESTIONNAIRE_ADD_INTEREST: "questionnaire_add_interest",
      QUESTIONNAIRE_REMOVE_INTEREST: "questionnaire_remove_interest",
      QUESTIONNAIRE_ADD_BUSINESS_CATEGORY:
        "questionnaire_add_business_category",
      QUESTIONNAIRE_REMOVE_BUSINESS_CATEGORY:
        "questionnaire_remove_business_category",
      CREATE_DRAFT: "create_draft",
      CREATE_DRAFT_CLICK: "create_draft_click",
      CREATE_DRAFT_ERROR: "create_draft_error",
      DELETE_DRAFT: "delete_draft",
      DELETE_DRAFT_CLICK: "delete_draft_click",
      DELETE_DRAFT_ERROR: "delete_draft_error",
      UPDATE_DRAFT: "update_draft",
      UPDATE_DRAFT_CLICK: "update_draft_click",
      UPDATE_DRAFT_ERROR: "update_draft_error",
      DRAFT_SAVED_BY_WA_IDENTITY: "draft_saved_by_wa_identity",
      DRAFT_SAVED_BY_FB_IDENTITY: "draft_saved_by_fb_identity",
      DRAFT_READ_BY_WA_IDENTITY: "draft_read_by_wa_identity",
      DRAFT_READ_BY_FB_IDENTITY: "draft_read_by_fb_identity",
      DRAFT_MEDIA_RESTORE: "draft_media_restore",
      VIEW_DRAFT_INTERSTITIAL: "view_draft_interstitial",
      EXIT_DRAFT_INTERSTITIAL: "exit_draft_interstitial",
      DRAFT_SCHEDULE_LOCKED: "draft_schedule_locked",
      DRAFT_SCHEDULE_EXCEPTION: "draft_schedule_exception",
      DRAFT_SCHEDULE_ALREADY_PRESENT: "draft_schedule_already_present",
      DRAFT_SCHEDULE_SUCCESS: "draft_schedule_success",
      DRAFT_SCHEDULE_EXPIRED: "draft_schedule_expired",
      DRAFT_SCHEDULE_EXECUTE: "draft_schedule_execute",
      DRAFT_PENDING_PAYMENT: "draft_pending_payment",
      DRAFT_PAYMENT_SUCCESS: "draft_payment_success",
      DRAFT_PUBLISH_EXCEPTION: "draft_publish_exception",
      DRAFT_CREATE_BOOSTED_COMPONENT_EXCEPTION:
        "draft_create_boosted_component_exception",
      DRAFT_PUBLISH_VALIDATION_FAILURE: "draft_publish_validation_failure",
      DRAFT_COUNTRY_CURRENCY_MISMATCH_EXCEPTION:
        "draft_country_currency_mismatch_exception",
      DRAFT_PUBLISH_SUCCESS: "draft_publish_success",
      DRAFT_EXPEDITE_ELIGIBLE: "draft_expedite_eligible",
      MAIBA_DRAFT_VALIDATION_FAILURE: "maiba_draft_validation_failure",
      MAIBA_DRAFT_VALIDATION_SUCCESS: "maiba_draft_validation_success",
      MAIBA_CHAT_OPEN: "maiba_chat_open",
      MAIBA_ERROR_RESPONSE_SENT: "maiba_error_response_sent",
      MAIBA_INFO_POPOVER_HOVER: "maiba_info_popover_hover",
      MAIBA_PROMOTE_READY: "maiba_promote_ready",
      MAIBA_PROMOTE_NOT_READY: "maiba_promote_not_ready",
      MAIBA_ACCOUNT_SWITCHER_ACTION: "maiba_account_switcher_action",
      MAIBA_ACCOUNT_SWITCHER_OPEN: "maiba_account_switcher_open",
      DRAFT_QP_PARAM_PROVIDER_INIT_SUCCESS:
        "draft_qp_param_provider_init_success",
      DRAFT_QP_PARAM_PROVIDER_EXCEPTION: "draft_qp_param_provider_exception",
      DRAFT_QP_FILTER_SUCCESS: "draft_qp_filter_success",
      DRAFT_STATUS_CHANGE: "draft_status_change",
      DRAFT_CTWA_NATIVE_AD_DUPLICATE_DETECTED:
        "draft_ctwa_native_ad_duplicate_detected",
      CTWA_NATIVE_FLOW_DEBUG_LOGGING: "ctwa_native_flow_debug_logging",
      DRAFT_CTWA_NATIVE_AD_BILLABLE_ACCOUNT_FALLBACK:
        "draft_ctwa_native_ad_billable_account_fallback",
      SEND_IAP_AD_DRAFT_NOTIF_CREATE: "send_iap_ad_draft_notif_create",
      SEND_IAP_AD_DRAFT_NOTIF_UPDATE: "send_iap_ad_draft_notif_update",
      CTWA_NATIVE_NULL_STATIC_BUDGET_RECOMMENDATION:
        "ctwa_native_null_static_budget_recommendation",
      CTWA_NATIVE_BUDGET_BUNDLE_CONFLICT: "ctwa_native_budget_bundle_conflict",
      CTWA_NATIVE_BUDGET_BUNDLE_OPTIONS: "ctwa_native_budget_bundle_options",
      IAP_STEERING_BANNER_IMPRESSION: "iap_steering_banner_impression",
      IAP_STEERING_PAYMENT_SECTION_IMPRESSION:
        "iap_steering_payment_section_impression",
      IAP_STEERING_PAYMENT_SECTION_PRIMARY_CLICK:
        "iap_steering_payment_section_primary_click",
      BK_IAP_STEERING_FOOTER_PRIMARY_CLICK:
        "bk_iap_steering_footer_primary_click",
      IAP_STEERING_PAYMENT_SECTION_SECONDARY_CLICK:
        "iap_steering_payment_section_secondary_click",
      IAP_STEERING_ERROR: "iap_steering_error",
      IAP_STEERING_FETCH_BLOB_FAILURE: "iap_steering_fetch_blob_failure",
      IAP_STEERING_LAUNCH_SECURE_EMBEDDED_WEBVIEW_SUCCESS:
        "iap_steering_launch_secure_embedded_webview_success",
      IAP_STEERING_LAUNCH_SECURE_EMBEDDED_WEBVIEW_FAILURE:
        "iap_steering_launch_secure_embedded_webview_failure",
      IAP_UNIFIED_FEES_IMPRESSION: "iap_unified_fees_impression",
      IAP_UNIFIED_FEES_BOTTOMSHEET_DETAILS_IMPRESSION:
        "iap_unified_fees_bottomsheet_details_impression",
      IAP_UNIFIED_FEES_TOOLTIP_CLICK: "iap_unified_fees_tooltip_click",
      IAP_UNIFIED_FEES_BOTTOMSHEET_LINK_CLICK:
        "iap_unified_fees_bottomsheet_link_click",
      IAP_UNIFIED_FEES_LOCK_FEE_SUCCESS: "iap_unified_fees_lock_fee_success",
      IAP_UNIFIED_FEES_LOCK_FEE_CHANGE_ACCEPT_CLICK:
        "iap_unified_fees_lock_fee_change_accept_click",
      IAP_UNIFIED_FEES_LOCK_FEE_CHANGE_DISMISS_CLICK:
        "iap_unified_fees_lock_fee_change_dismiss_click",
      CLICK_HUMAN_PILOT_BANNER: "click_human_pilot_banner",
      CLOSE_HUMAN_PILOT_BANNER: "close_human_pilot_banner",
      AGENT_CHAT_LAUNCH_BUTTON_IMPRESSION:
        "agent_chat_launch_button_impression",
      RENDER_DIRECT_BOOKING_CALENDAR_MODAL:
        "render_direct_booking_calendar_modal",
      RENDER_DIRECT_BOOKING_CALENDAR_FOOTER:
        "render_direct_booking_calendar_footer",
      RENDER_DIRECT_BOOKING_ONE_CLICK_FOOTER:
        "render_direct_booking_one_click_footer",
      RENDER_DIRECT_BOOKING_THANKYOU_MODAL:
        "render_direct_booking_thankyou_modal",
      RENDER_HUMAN_PILOT_BANNER: "render_human_pilot_banner",
      RENDER_REQUEST_CALL_INFORMATION_MODAL:
        "render_request_call_information_modal",
      REQUEST_CALL_FROM_FORM: "request_call_from_form",
      COUPON_ADDED: "coupon_added",
      CLICK_CONFIRM_IDENTITY_BUTTON: "click_confirm_identity_button",
      CLICK_CREATE_OR_LINK_DISCLAIMER_BUTTON:
        "click_create_or_link_disclaimer_button",
      CLICK_MANAGE_DISCLAIMER_BUTTON: "click_manage_disclaimer_button",
      OPEN_POLITICAL_AUTHORIZATION_DIALOG:
        "open_political_authorization_dialog",
      RENDER_REGULATED_CATEGORY_SECTION: "render_regulated_category_section",
      UPDATE_POLITICAL_AUTHORIZATION_ERROR:
        "update_political_authorization_error",
      UPDATE_REGULATED_CATEGORY: "update_regulated_category",
      UPDATE_SPECIAL_AD_CATEGORY_COUNTRIES:
        "update_special_ad_category_countries",
      OPEN_POSTS_AS_CREATIVES_DIALOG: "open_posts_as_creatives_dialog",
      CLICK_POSTS_AS_CREATIVES_USE_POST_BUTTON:
        "click_posts_as_creatives_use_post_button",
      CLICK_POSTS_AS_CREATIVES_TAB: "click_posts_as_creatives_tab",
      SEARCH_POSTS_AS_CREATIVES: "search_posts_as_creatives",
      SHOW_LARGER_USE_POST_BUTTON: "show_larger_use_post_button",
      CLICK_LARGER_USE_POST_BUTTON: "click_larger_use_post_button",
      SHOW_DOWNLOAD_POPOVER_MENU: "show_download_popover_menu",
      TOGGLE_AUTO_BOOST_STATUS: "toggle_auto_boost_status",
      UPDATE_MINISHOP_CREATIVE: "update_minishop_creative",
      ENTER_CHINA_AA_FLOW: "enter_china_aa_flow",
      AD_ACCOUNT_CHANGE: "ad_account_change",
      AD_ACCOUNT_SECTION_RENDERED: "ad_account_section_rendered",
      ACO_SECTION_IMPRESSION: "aco_section_impression",
      AD_PREVIEW_MODAL_IMPRESSION: "ad_preview_modal_impression",
      AD_PREVIEW_SECTION_IMPRESSION: "ad_preview_section_impression",
      AD_TEXT_SECTION_IMPRESSION: "ad_text_section_impression",
      AUDIENCE_SECTION_IMPRESSION: "audience_section_impression",
      AUDIENCE_SECTION_VIEW_IMPRESSION: "audience_section_view_impression",
      BUDGET_SECTION_IMPRESSION: "budget_section_impression",
      BUDGET_SHARING_SECTION_IMPRESSION: "budget_sharing_section_impression",
      BUDGET_SHARING_TOGGLE_INTERACTION: "budget_sharing_toggle_interaction",
      CREATIVE_SECTION_IMPRESSION: "creative_section_impression",
      DUPLICATE_GUIDANCE_SECTION_IMPRESSION:
        "duplicate_guidance_section_impression",
      DUPLICATE_GUIDANCE_SECTION_TOGGLE_INTERACTION:
        "duplicate_guidance_section_toggle_interaction",
      DSA_SECTION_IMPRESSION: "dsa_section_impression",
      DURATION_SECTION_IMPRESSION: "duration_section_impression",
      FLEXIBLE_CREATIVE_SECTION_IMPRESSION:
        "flexible_creative_section_impression",
      PAYMENT_PROFILE_LOGIN_TO_FACEBOOK_CLICK:
        "payment_profile_login_to_facebook_click",
      PAYMENT_PROFILE_REMOVE_ACCOUNT_CLICK:
        "payment_profile_remove_account_click",
      PAYMENT_PROFILE_SWITCH_TO_WHATSAPP_CLICK:
        "payment_profile_switch_to_whatsapp_click",
      PAYMENT_REQUIRED_ACTION_BANNER_IMPRESSION:
        "payment_required_action_banner_impression",
      PAYMENT_REQUIRED_ACTION_BANNER_CTA_CLICK:
        "payment_required_action_banner_cta_click",
      PAYMENT_AD_ACCOUNT_CHANGE_BUTTON_CLICK:
        "payment_ad_account_change_button_click",
      PAYMENT_AD_ACCOUNT_SELECTOR_MODAL_IMPRESSION:
        "payment_ad_account_selector_modal_impression",
      PAYMENT_AD_ACCOUNT_SELECTOR_ROW_CLICK:
        "payment_ad_account_selector_row_click",
      PAYMENT_AD_ACCOUNT_SELECTOR_SAVE_BUTTON_CLICK:
        "payment_ad_account_selector_save_button_click",
      PAYMENT_AD_ACCOUNT_SELECTOR_CLOSE_BUTTON_CLICK:
        "payment_ad_account_selector_close_button_click",
      PAYMENT_PROFILE_MENU_CLICK: "payment_profile_menu_click",
      PAYMENT_SECTION_IMPRESSION: "payment_section_impression",
      PAYMENT_SUMMARY_SECTION_IMPRESSION: "payment_summary_section_impression",
      PIXEL_SECTION_IMPRESSION: "pixel_section_impression",
      PIXEL_SETUP_IMPRESSION: "pixel_setup_impression",
      PIXEL_SETUP_PLAN_SHOWN: "pixel_setup_plan_shown",
      PIXEL_SETUP_CLICKED: "pixel_setup_clicked",
      PIXEL_SETUP_DATA_SHARING_MODAL_SHOWN:
        "pixel_setup_data_sharing_modal_shown",
      PIXEL_SETUP_DATA_SHARING_RESOLVED: "pixel_setup_data_sharing_resolved",
      PIXEL_SETUP_INSTALL_OUTCOME: "pixel_setup_install_outcome",
      PIXEL_SETUP_DONE_CLICKED: "pixel_setup_done_clicked",
      PIXEL_SETUP_LIVE_SHOWN: "pixel_setup_live_shown",
      PIXEL_SETUP_TEST_TRAFFIC_CLICKED: "pixel_setup_test_traffic_clicked",
      PIXEL_SETUP_VERIFY_OUTCOME: "pixel_setup_verify_outcome",
      PIXEL_SETUP_FLOW_COMPLETE: "pixel_setup_flow_complete",
      MDA_PIXEL_SETUP_IMPRESSION: "mda_pixel_setup_impression",
      MDA_PIXEL_SETUP_CLICKED: "mda_pixel_setup_clicked",
      MDA_PIXEL_SETUP_COMPLETED: "mda_pixel_setup_completed",
      MADA_PIXEL_SETUP_NOTICE_IMPRESSION: "mada_pixel_setup_notice_impression",
      MADA_PIXEL_SETUP_NOTICE_CTA_CLICKED:
        "mada_pixel_setup_notice_cta_clicked",
      MADA_LFO_UPSELL_CARD_IMPRESSION: "mada_lfo_upsell_card_impression",
      MADA_LFO_UPSELL_CARD_CTA_CLICKED: "mada_lfo_upsell_card_cta_clicked",
      MADA_LFO_UPSELL_CARD_EDITED: "mada_lfo_upsell_card_edited",
      MADA_LFO_UPSELL_PUBLISH_MODAL_IMPRESSION:
        "mada_lfo_upsell_publish_modal_impression",
      MADA_LFO_UPSELL_PUBLISH_MODAL_CTA_CLICKED:
        "mada_lfo_upsell_publish_modal_cta_clicked",
      MADA_LFO_UPSELL_PIXEL_SETUP_COMPLETED:
        "mada_lfo_upsell_pixel_setup_completed",
      MADA_LFO_UPSELL_AD_CREATION_CLICKED:
        "mada_lfo_upsell_ad_creation_clicked",
      PRODUCT_EXTENSION_AD_CREATED: "product_extension_ad_created",
      PRODUCT_EXTENSION_ELIGIBLE_AD_CREATED_WITHOUT_PE:
        "product_extension_eligible_ad_created_without_pe",
      PRODUCT_EXTENSION_SECTION_IMPRESSION:
        "product_extension_section_impression",
      COMBINED_CATALOG_BP_CREATION_ADDRESSABILITY:
        "combined_catalog_bp_creation_addressability",
      SPECIAL_AD_CATEGORY_SECTION_IMPRESSION:
        "special_ad_category_section_impression",
      OPEN_EMOJI_PICKER: "open_emoji_picker",
      ADD_EMOJI: "add_emoji",
      SELECT_BRANDED_TEMPLATE: "select_branded_template",
      TOGGLE_ON_BRANDED_TEMPLATE: "toggle_on_branded_template",
      TOGGLE_OFF_BRANDED_TEMPLATE: "toggle_off_branded_template",
      CREATE_RULES: "create_rules",
      CREATE_RULES_ERROR: "create_rules_error",
      DISABLE_RULES: "disable_rules",
      OPEN_MENU_IMAGE_PICKER: "open_menu_image_picker",
      OPEN_CONTACT_OPTIONS_DIALOG: "open_contact_options_dialog",
      EDIT_OPTIONS_PRESS: "edit_options_press",
      SAVE_CREATIVE_EDITING: "save_creative_editing",
      CANCEL_CREATIVE_EDITING: "cancel_creative_editing",
      VCK_ENTER_FLOW: "vck_enter_flow",
      VCK_EXIT_FLOW: "vck_exit_flow",
      VCK_CUSTOMIZE_TEMPLATE_CLICK: "vck_customize_template_click",
      VCK_CREATE_VIDEO_CLICK: "vck_create_video_click",
      VCK_CREATE_VIDEO_SUCCESS: "vck_create_video_success",
      VCK_CREATE_VIDEO_ERROR: "vck_create_video_error",
      GEN_DEFAULT_CREATIVE_MEDIA: "gen_default_creative_media",
      GEN_DEFAULT_CREATIVE_MEDIA_EXCLUSION:
        "gen_default_creative_media_exclusion",
      INVALID_DOMAIN_NOTICE_CLICK: "invalid_domain_notice_click",
      INVALID_DOMAIN_NOTICE_IMPRESSION: "invalid_domain_notice_impression",
      EDIT_BOOST_POST_OPEN: "edit_boost_post_open",
      EDIT_BOOST_POST_SAVE: "edit_boost_post_save",
      TOP_CTX_POST_SCORES: "top_ctx_post_scores",
      PASS_HIGH_INTENT_PREFILL: "pass_high_intent_prefill",
      FAIL_HIGH_INTENT_PREFILL: "fail_high_intent_prefill",
      MADA_LFO_PIXEL_ACTIVATION_BOOST_DEFERRED:
        "mada_lfo_pixel_activation_boost_deferred",
      MADA_LFO_PIXEL_ACTIVATION_BOOST_CHECK:
        "mada_lfo_pixel_activation_boost_check",
      MADA_LFO_PIXEL_ACTIVATION_BOOST_ACTIVATED:
        "mada_lfo_pixel_activation_boost_activated",
      MADA_LFO_PIXEL_ACTIVATION_BOOST_FALLBACK_APPLIED:
        "mada_lfo_pixel_activation_boost_fallback_applied",
      MADA_LFO_PIXEL_ACTIVATION_BOOST_FAILED:
        "mada_lfo_pixel_activation_boost_failed",
      MADA_LFO_PIXEL_ACTIVATION_BOOST_CANCELLED:
        "mada_lfo_pixel_activation_boost_cancelled",
      SCHEDULED_BOOST_SUBMIT_ERROR: "scheduled_boost_submit_error",
      SCHEDULED_BOOST_DRAFT_LOADING_ERROR:
        "scheduled_boost_draft_loading_error",
      SCHEDULED_BOOST_DRAFT_DELETION_ERROR:
        "scheduled_boost_draft_deletion_error",
      SCHEDULED_BOOST_ACTIVATION_DIAGNOSTIC:
        "scheduled_boost_activation_diagnostic",
      SCHEDULED_BOOST_POST_ID_OSI_OVERRIDE:
        "scheduled_boost_post_id_osi_override",
      SCHEDULED_BOOST_DRAFT_RECONCILIATION:
        "scheduled_boost_draft_reconciliation",
      SCHEDULED_BOOST_ACTIVATION_THROW: "scheduled_boost_activation_throw",
      SCHEDULED_BOOST_PRE_PROCESS_DIAGNOSTIC:
        "scheduled_boost_pre_process_diagnostic",
      BEFORE_SCHEDULED_BOOST_VIDEO_UPLOAD:
        "before_scheduled_boost_video_upload",
      SCHEDULED_BOOST_VIDEO_UPLOAD_FAIL: "scheduled_boost_video_upload_fail",
      SCHEDULED_BOOST_VIDEO_UPLOAD_SUCCEED:
        "scheduled_boost_video_upload_succeed",
      LEGACY_PLACEMENTS_VALIDATION: "legacy_placements_validation",
      SPEC_VALUES_FETCHED_BEFORE_SET: "spec_values_fetched_before_set",
      AD_REJECTED_DEBUG: "ad_rejected_debug",
      LOG_GENERIC_BUG_INFO: "log_generic_bug_info",
      LOG_ESTIMATION_QUERY_INFO: "log_estimation_query_info",
      EDIT_AD_DEBUG: "edit_ad_debug",
      UNKNOWN_ENTRY_POINT_EDIT_AD: "unknown_entry_point_edit_ad",
      CTWA_IG_CASD_MIGRATION: "ctwa_ig_casd_migration",
      OPEN_CUSTOM_BUDGET: "open_custom_budget",
      CTWA_NATIVE_QP_FILTER_GRACE_PERIOD_EVALUATION:
        "ctwa_native_qp_filter_grace_period_evaluation",
      CTWA_NATIVE_QP_FILTER_LOW_FUNDS_EVALUATION:
        "ctwa_native_qp_filter_low_funds_evaluation",
      CTWA_NATIVE_QP_FILTER_OUT_OF_FUNDS_EVALUATION:
        "ctwa_native_qp_filter_out_of_funds_evaluation",
      CTWA_NATIVE_QP_FILTER_UNSETTLED_EVALUATION:
        "ctwa_native_qp_filter_unsettled_evaluation",
      CTWA_NATIVE_QP_FILTER_LOW_FUNDS_LINKED_EVALUATION:
        "ctwa_native_qp_filter_low_funds_linked_evaluation",
      CTWA_NATIVE_QP_FILTER_OUT_OF_FUNDS_LINKED_EVALUATION:
        "ctwa_native_qp_filter_out_of_funds_linked_evaluation",
      LOG_DEFAULT_CTA_INFO: "log_default_cta_info",
      DEFAULT_CTA_ML_OUTPUT: "default_cta_ml_output",
      BUDGET_FLEX_CAMPAIGN_GROUP_SEARCH: "budget_flex_campaign_group_search",
      BUDGET_FLEX_AD_CAMPAIGN_MERGE: "budget_flex_ad_campaign_merge",
      BUDGET_FLEX_V2: "budget_flex_v2",
      BUDGET_FLEX_V2_JOINER_TURNED_ON: "budget_flex_v2_joiner_turned_on",
      BUDGET_FLEX_V2_POOL_BUDGET_WRITTEN: "budget_flex_v2_pool_budget_written",
      BUDGET_FLEX_V2_ACTION_REFUSED: "budget_flex_v2_action_refused",
      ADD_QUESTION_TO_CTMLG_TEMPLATE: "add_question_to_ctmlg_template",
      CLOSE_CTMLG_TEMPLATE_WITH_CHANGES: "close_ctmlg_template_with_changes",
      CLOSE_CTMLG_TEMPLATE_WITH_NO_CHANGES:
        "close_ctmlg_template_with_no_changes",
      CLICK_CTMLG_UPSELL: "click_ctmlg_upsell",
      CREATE_CTMLG_AD: "create_ctmlg_ad",
      CREATE_CTMLG_TEMPLATE: "create_ctmlg_template",
      EDIT_CTMLG_TEMPLATE: "edit_ctmlg_template",
      REMOVE_QUESTION_FROM_CTMLG_TEMPLATE:
        "remove_question_from_ctmlg_template",
      SAVE_CTMLG_TEMPLATE: "save_ctmlg_template",
      SEE_CTMLG_AD_CREATION_ENTRYPOINT: "see_ctmlg_ad_creation_entrypoint",
      SHOWN_CTMLG_UPSELL: "shown_ctmlg_upsell",
      SWITCH_FROM_CTMLG_ADS: "switch_from_ctmlg_ads",
      RENDER_VALIDATION_NOTICE: "render_validation_notice",
      RENDER_VALIDATION_NOTICE_CARD: "render_validation_notice_card",
      ISSUES_INFO_WITH_ERROR_CODE_AND_TYPE:
        "issues_info_with_error_code_and_type",
      CLICK_PLAY_GUIDANCE_VIDEO: "click_play_guidance_video",
      GUIDANCE_VIDEO_LOAD_TIME: "guidance_video_load_time",
      DUPLICATE_POST_ERROR: "duplicate_post_error",
      DUPLICATE_POST_SUCCESS: "duplicate_post_success",
      DUPLICATE_POST_INCOMPLETE: "duplicate_post_incomplete",
      CLICK_ADS_REJECTION_BUTTON: "click_ads_rejection_button",
      ADS_REJECTION_RESUBMIT: "ads_rejection_resubmit",
      ADS_REJECTION_ENTER: "ads_rejection_enter",
      REJECTION_LANDING_ENTER: "rejection_landing_enter",
      DUPLICATE_AND_EDIT_CLICK: "duplicate_and_edit_click",
      PLACEMENTS_INFO_CLICK: "placements_info_click",
      PLACEMENTS_LEARN_MORE_CLICK: "placements_learn_more_click",
      PLACEMENTS_OPTIONS_CHANGE: "placements_options_change",
      PLACEMENTS_OPTIONS_UPDATE: "placements_options_update",
      PLACEMENTS_ADVANTAGE_PLACEMENTS_CHANGE:
        "placements_advantage_placements_change",
      PLACEMENTS_SECTION_IMPRESSION: "placements_section_impression",
      PLACEMENT_DEVICES_OPTIONS_CHANGE: "placement_devices_options_change",
      PLACEMENT_CHANGING_BOOST_ENABLEMENT_STATUS:
        "placement_changing_boost_enablement_status",
      ENTERED_BOOST_POST_AS_FUSION: "entered_boost_post_as_fusion",
      FUSION_FTUE_COMPLETED: "fusion_ftue_completed",
      FUSION_QUESTIONNAIRE_COMPLETED: "fusion_questionnaire_completed",
      FUSION_VALIDATION_ERROR_STATE_OCCURED:
        "fusion_validation_error_state_occured",
      CLICK_FUSION_LEARN_MORE: "click_fusion_learn_more",
      CLICK_FUSION_EXPAND_SECTION: "click_fusion_expand_section",
      CLICK_FUSION_COLLAPSE: "click_fusion_collapse",
      CLICK_FUSION_SUBMIT: "click_fusion_submit",
      SELECTED_ASSET_BANK_CREATIVE: "selected_asset_bank_creative",
      SUBMIT_SCHEDULED_AD: "submit_scheduled_ad",
      BOOSTED_UNPUBLISHED_CONTENT_PUBLISHED:
        "boosted_unpublished_content_published",
      GENERIC_EXPERIMENT_EVENT: "generic_experiment_event",
      SNAPDRAGON_INITIAL_GOAL_PICKER_VIEW:
        "snapdragon_initial_goal_picker_view",
      SNAPDRAGON_INITIAL_MESSAGES_CARD_AVAILABLE:
        "snapdragon_initial_messages_card_available",
      SNAPDRAGON_INITIAL_MERGED_CARD_IMPRESSION:
        "snapdragon_initial_merged_card_impression",
      SNAPDRAGON_INITIAL_LOCATION_PICKER_OPENED:
        "snapdragon_initial_location_picker_opened",
      SNAPDRAGON_INITIAL_LOCATION_OPTION_SELECTED:
        "snapdragon_initial_location_option_selected",
      SNAPDRAGON_INITIAL_LOCATION_CONFIRMED:
        "snapdragon_initial_location_confirmed",
      SNAPDRAGON_INITIAL_LOCATION_PICKER_DISMISSED:
        "snapdragon_initial_location_picker_dismissed",
      SNAPDRAGON_INITIAL_EDITOR_HANDOFF: "snapdragon_initial_editor_handoff",
      SNAPDRAGON_INITIAL_EDITOR_READY: "snapdragon_initial_editor_ready",
      HBT4_LTV_EXPOSURE_EVENT_SABR: "hbt4_ltv_exposure_event_sabr",
      VIEW_ADS_SCREEN_DATA: "view_ads_screen_data",
      HEC_POLICY_PRECHECK_NOTICE_CARD_IMPRESSION:
        "hec_policy_precheck_notice_card_impression",
      HEC_POLICY_PRECHECK_NOTICE_CARD_VIEW_INFO:
        "hec_policy_precheck_notice_card_view_info",
      HEC_POLICY_PRECHECK_NOTICE_CARD_SELECT_CATEGORY:
        "hec_policy_precheck_notice_card_select_category",
      HEC_POLICY_PRECHECK_NOTICE_CARD_DISMISS:
        "hec_policy_precheck_notice_card_dismiss",
      AD_PREVIEW_MUTE_TOGGLE: "ad_preview_mute_toggle",
      AD_PREVIEW_MUTE_BUTTON_VISIBLE: "ad_preview_mute_button_visible",
      AD_PREVIEW_MUTE_BUTTON_MOUNT: "ad_preview_mute_button_mount",
      AD_PREVIEW_ERROR: "ad_preview_error",
      AD_PREVIEW_ERROR_NO_IMAGES: "ad_preview_error_no_images",
      AD_PREVIEW_EDIT_POST_OPEN_MEDIA_CANCEL:
        "ad_preview_edit_post_open_media_cancel",
      AD_PREVIEW_EDIT_POST_OPEN_MEDIA_ERROR:
        "ad_preview_edit_post_open_media_error",
      AD_PREVIEW_MODAL_CLOSE_CLICK: "ad_preview_modal_close_click",
      MOBILE_USER_CERT_CLICK_REVIEW: "mobile_user_cert_click_review",
      MOBILE_USER_CERT_ENTER_TAB_VIEW: "mobile_user_cert_enter_tab_view",
      MOBILE_USER_CERT_ENTER_BOTTOMSHEET: "mobile_user_cert_enter_bottomsheet",
      MOBILE_USER_CERT_CLICK_ACCEPT_TAB_VIEW:
        "mobile_user_cert_click_accept_tab_view",
      MOBILE_USER_CERT_CLICK_ACCEPT_BOTTOMSHEET:
        "mobile_user_cert_click_accept_bottomsheet",
      ENTER_IGBA_LINKING_FLOW: "enter_igba_linking_flow",
      IGBA_LINKING_FAILURE: "igba_linking_failure",
      IGBA_LINKING_SUCCESS: "igba_linking_success",
      ENTER_PRO2PRO_FB_LOGIN_FLOW: "enter_pro2pro_fb_login_flow",
      ENTER_IGBA_FB_LOGIN_FLOW: "enter_igba_fb_login_flow",
      LINKING_AD_ACCOUNT: "linking_ad_account",
      AD_ACCOUNT_LINKING_SUCCESS: "ad_account_linking_success",
      AD_ACCOUNT_LINKING_FAILURE: "ad_account_linking_failure",
      SHOW_FULCRUM_DISCLOSURE_IGBA_INELIGIBLE:
        "show_fulcrum_disclosure_igba_ineligible",
      SHOW_FULCRUM_DISCLOSURE_IGBA_ELIGIBLE:
        "show_fulcrum_disclosure_igba_eligible",
      PRO2PRO_BUTTON_CLICK: "pro2pro_button_click",
      PRO2PRO_BUTTON_IMPRESSION: "pro2pro_button_impression",
      PRO2PRO_VC_COULDNT_LOAD_AD_ACCOUNT: "pro2pro_vc_couldnt_load_ad_account",
      PRO2PRO_REMOVE_IG_DEFAULT_AD_ACCOUNT_SUCCESS:
        "pro2pro_remove_ig_default_ad_account_success",
      PRO2PRO_REMOVE_IG_DEFAULT_AD_ACCOUNT_FAILURE:
        "pro2pro_remove_ig_default_ad_account_failure",
      PRO2PRO_FULCRUM_INELIGIBLE: "pro2pro_fulcrum_ineligible",
      PRO2PRO_PRO_DISCLOSURE_IMPRESSION: "pro2pro_pro_disclosure_impression",
      PRO2PRO_PRO_DISCLOSURE_NO_AD_ACCOUNT:
        "pro2pro_pro_disclosure_no_ad_account",
      PRO2PRO_GET_AD_ACCT_TO_HARDLINK_ERROR:
        "pro2pro_get_ad_acct_to_hardlink_error",
      PRO2PRO_FB_LOGIN_SUCCESS: "pro2pro_fb_login_success",
      PRO2PRO_FB_LOGIN_FAILURE: "pro2pro_fb_login_failure",
      PRO2PRO_CLICK_TIME_GATING_QUERY_ERROR:
        "pro2pro_click_time_gating_query_error",
      SET_DEFAULT_CTX_OBJECTIVE: "set_default_ctx_objective",
      SET_DEFAULT_CTWA_DESTINATION: "set_default_ctwa_destination",
      RBDF_CTM_AD4_AD_RULE: "rbdf_ctm_ad4_ad_rule",
      NAVIGATE_TO_MBS_FROM_LWI: "navigate_to_mbs_from_lwi",
      DEVICE_INFO_RETRIEVAL_ERROR: "device_info_retrieval_error",
      POST_AD_GUIDANCE_META_VERIFIED_UPSELL_CLICK:
        "post_ad_guidance_meta_verified_upsell_click",
      SUBMIT_FLOW_SUMMARY_POST_CTX_MBS: "submit_flow_summary_post_ctx_mbs",
      BIZWEB_POST_CTX_UPSELL_MODULES_LOAD_FAILURE:
        "bizweb_post_ctx_upsell_modules_load_failure",
      FBWEB_EXIT_SUMMARY_MODULE_CLICK: "fbweb_exit_summary_module_click",
      FBWEB_SUMMARY_MODULE_GO_TO_AD_CENTER_CLICK:
        "fbweb_summary_module_go_to_ad_center_click",
      BIZWEB_EXIT_SUMMARY_MODULE_CLICK: "bizweb_exit_summary_module_click",
      BIZWEB_SUMMARY_MODULE_GO_TO_AD_REVIEW_CLICK:
        "bizweb_summary_module_go_to_ad_review_click",
      BIZWEB_POST_AD_SUBCARD_PAGE_LIKES_CLICK:
        "bizweb_post_ad_subcard_page_likes_click",
      POST_AD_SUBCARD_CTX_UPSELL_CLICK: "post_ad_subcard_ctx_upsell_click",
      POST_AD_CREATION_IG_BIZ_INBOX_UPSELL_CLICK:
        "post_ad_creation_ig_biz_inbox_upsell_click",
      BIZWEB_POST_AD_SUBCARD_REVIEW_RECENT_ADS_CLICK:
        "bizweb_post_ad_subcard_review_recent_ads_click",
      BIZWEB_POST_AD_SUBCARD_SEE_INSIGHTS_CLICK:
        "bizweb_post_ad_subcard_see_insights_click",
      BIZWEB_POST_AD_SUBCARD_CREATE_AD_CLICK:
        "bizweb_post_ad_subcard_create_ad_click",
      POST_AD_GUIDANCE_BM_GEN_AI_AGENT_UPSELL_CLICK:
        "post_ad_guidance_bm_gen_ai_agent_upsell_click",
      POST_AD_CREATION_GUIDANCE_CARD_IMPRESSION:
        "post_ad_creation_guidance_card_impression",
      POST_AD_GUIDANCE_DAYBREAK_UPSELL_CLICK:
        "post_ad_guidance_daybreak_upsell_click",
      BIZWEB_POST_AD_SUBCARD_LEAD_GEN_UPSELL_CLICK:
        "bizweb_post_ad_subcard_lead_gen_upsell_click",
      POST_AD_CREATION_CALL_INSIGHTS_UPSELL_CLICK:
        "post_ad_creation_call_insights_upsell_click",
      POST_AD_GUIDANCE_BOP_UPSELL_CLICK: "post_ad_guidance_bop_upsell_click",
      POST_AD_GUIDANCE_SABR_UPSELL_CLICK: "post_ad_guidance_sabr_upsell_click",
      POST_AD_GUIDANCE_BOP_UPSELL_IMPRESSION:
        "post_ad_guidance_bop_upsell_impression",
      POST_AD_GUIDANCE_SABR_UPSELL_IMPRESSION:
        "post_ad_guidance_sabr_upsell_impression",
      POST_AD_GUIDANCE_BOP_SABR_NULL_IMPRESSION:
        "post_ad_guidance_bop_sabr_null_impression",
      POST_AD_CREATION_POST_PUBLISH_PROMPT_CLICK:
        "post_ad_creation_post_publish_prompt_click",
      POST_AD_CREATION_POST_PUBLISH_PROMPT_IMPRESSION:
        "post_ad_creation_post_publish_prompt_impression",
      BIZWEB_MESSAGING_ADS_CTWA_URL_ERROR_NOTICE_LINK_CLICK:
        "bizweb_messaging_ads_ctwa_url_error_notice_link_click",
      BIZWEB_MESSAGING_ADS_CTWA_DESC_WARNING_NOTICE_LINK_CLICK:
        "bizweb_messaging_ads_ctwa_desc_warning_notice_link_click",
      BLOKS_ADS_LEGOS_CONTROLLER_REQUEST_PARAMS:
        "bloks_ads_legos_controller_request_params",
      BLOKS_ADS_LEGOS_DISPLAY: "bloks_ads_legos_display",
      BLOKS_ADS_LEGOS_GENERIC_EXCEPTION: "bloks_ads_legos_generic_exception",
      BLOKS_ADS_LEGOS_GENERIC_WARNING: "bloks_ads_legos_generic_warning",
      BLOKS_ADS_LEGOS_PRODUCT_ELIGIBILITY:
        "bloks_ads_legos_product_eligibility",
      BLOKS_ADS_LEGOS_USER_CLICK_ACTION: "bloks_ads_legos_user_click_action",
      BLOKS_ADS_LEGOS_USER_CHANGE_ACTION: "bloks_ads_legos_user_change_action",
      BLOKS_ADS_LEGOS_INFO: "bloks_ads_legos_info",
      BLOKS_ADS_LEGOS_CRITICAL_EXCEPTION: "bloks_ads_legos_critical_exception",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_CLICK_FALLBACK:
        "bloks_ads_legos_smart_package_click_fallback",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_RENDER_PACKAGE:
        "bloks_ads_legos_smart_package_render_package",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_CLICK_PACKAGE:
        "bloks_ads_legos_smart_package_click_package",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_REVIEW_EXIT:
        "bloks_ads_legos_smart_package_review_exit",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_ENTER_REVIEW_SCREEN:
        "bloks_ads_legos_smart_package_enter_review_screen",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_ENTER_WEBSITE_LINK_UPDATE_SCREEN:
        "bloks_ads_legos_smart_package_enter_website_link_update_screen",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_ENTER_PHONE_NUM_UPDATE_SCREEN:
        "bloks_ads_legos_smart_package_enter_phone_num_update_screen",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_CTA_SCREEN_SUBMIT_CLICK:
        "bloks_ads_legos_smart_package_cta_screen_submit_click",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_UPSELL_BANNER_IMPRESSION:
        "bloks_ads_legos_smart_package_upsell_banner_impression",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_UPSELL_BANNER_CLICK:
        "bloks_ads_legos_smart_package_upsell_banner_click",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_CHANGE_PACKAGE:
        "bloks_ads_legos_smart_package_change_package",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_CLICK_PREVIEW_AD:
        "bloks_ads_legos_smart_package_click_preview_ad",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_CHOOSE_GOAL_IMPRESSION:
        "bloks_ads_legos_smart_package_choose_goal_impression",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_CHANGE_GOAL_CLICK:
        "bloks_ads_legos_smart_package_change_goal_click",
      BLOKS_ADS_LEGOS_SMART_PACKAGE_GOAL_SELECTED:
        "bloks_ads_legos_smart_package_goal_selected",
      BLOKS_ADS_LEGOS_STEPPER_NAVIGATION_CLICK:
        "bloks_ads_legos_stepper_navigation_click",
      BLOKS_ADS_LEGOS_STEPPER_SCREEN_IMPRESSION:
        "bloks_ads_legos_stepper_screen_impression",
      BLOKS_ADS_LEGOS_FB_ACCOUNT_CHANGE: "bloks_ads_legos_fb_account_change",
      VIEW_BENCHMARK_CPR: "view_benchmark_cpr",
      ERROR_SUMMARY_SHOW: "error_summary_show",
      ERROR_SUMMARY_CLICK: "error_summary_click",
      ERROR_DISPLAY_VIEW_ISSUE_CLICK: "error_display_view_issue_click",
      ERROR_DISPLAY_NEXT_CLICK: "error_display_next_click",
      ERROR_DISPLAY_CLOSE: "error_display_close",
      BCP_ERROR_SUMMARY_IMPRESSION: "bcp_error_summary_impression",
      ADS_DRAFT_DOES_NOT_EXIST_DIALOG_IMPRESSION:
        "ads_draft_does_not_exist_dialog_impression",
      SET_DSA_BENEFICIARY: "set_dsa_beneficiary",
      SET_DSA_PAYOR: "set_dsa_payor",
      MULTIIMAGE_NOTICE_IMPRESSION: "multiimage_notice_impression",
      MULTIIMAGE_NOTICE_CTA_CLICK: "multiimage_notice_cta_click",
      UGP_PFR_AE_RETURN: "ugp_pfr_ae_return",
      UGP_PFR_AE_EARLY_RETURN: "ugp_pfr_ae_early_return",
      UGP_PFR_HC_RETURN: "ugp_pfr_hc_return",
      UGP_PFR_HC_EARLY_RETURN: "ugp_pfr_hc_early_return",
      GRADUATION_UPSELL_FROM_LWI_TO_AM_CLICK:
        "graduation_upsell_from_lwi_to_am_click",
      GRADUATION_UPSELL_FROM_LWI_TO_AM_DISMISS:
        "graduation_upsell_from_lwi_to_am_dismiss",
      GRADUATION_UPSELL_FROM_LWI_TO_AM_DIALOG_SHOWN:
        "graduation_upsell_from_lwi_to_am_dialog_shown",
      GRADUATION_UPSELL_FROM_LWI_TO_AM_IMPRESSION:
        "graduation_upsell_from_lwi_to_am_impression",
      REVERSE_GRADUATION_POST_AD_COPY_URL_CLICK:
        "reverse_graduation_post_ad_copy_url_click",
      AYMT_WINBACK_TIP_FAILED_DELIVERY: "aymt_winback_tip_failed_delivery",
      AYMT_WINBACK_TIP_DELIVERED: "aymt_winback_tip_delivered",
      IG_VIDEO_UPLOAD_START: "ig_video_upload_start",
      IG_VIDEO_UPLOAD_SUCCESS: "ig_video_upload_success",
      BUDGET_BUNDLE_INDEX_SELECT: "budget_bundle_index_select",
      BUDGET_BUNDLE_INDEX_AT_SUBMIT: "budget_bundle_index_at_submit",
      CTWA_NATIVE_AD_BUDGET_BUNDLE_NO_RECOMMENDED_BUDGET_FOUND:
        "ctwa_native_ad_budget_bundle_no_recommended_budget_found",
      IAP_DISPLAY: "iap_display",
      IAP_INFO: "iap_info",
      IAP_USER_CLICK: "iap_user_click",
      IAP_NAVIGATION: "iap_navigation",
      IAP_BILLING_WIZARD_CODE_RECEIVED: "iap_billing_wizard_code_received",
      IAP_WARNING: "iap_warning",
      IAP_ERROR: "iap_error",
      AYMT_CANNOT_BOOST_LWI_IAP_TIP_FAILED_DELIVERY:
        "aymt_cannot_boost_lwi_iap_tip_failed_delivery",
      AYMT_CANNOT_BOOST_LWI_IAP_TIP_DELIVERED:
        "aymt_cannot_boost_lwi_iap_tip_delivered",
      AYMT_CANNOT_BOOST_HIGH_SPENDER_LWI_IAP_TIP_FAILED_DELIVERY:
        "aymt_cannot_boost_high_spender_lwi_iap_tip_failed_delivery",
      AYMT_CANNOT_BOOST_HIGH_SPENDER_LWI_IAP_TIP_DELIVERED:
        "aymt_cannot_boost_high_spender_lwi_iap_tip_delivered",
      AYMT_LWI_IAP_HIGH_SPENDER_BIZAPP_CANNOT_BOOST_NOTIF_FAILED_DELIVERY:
        "aymt_lwi_iap_high_spender_bizapp_cannot_boost_notif_failed_delivery",
      AYMT_LWI_IAP_HIGH_SPENDER_BIZAPP_CANNOT_BOOST_NOTIF_DELIVERED:
        "aymt_lwi_iap_high_spender_bizapp_cannot_boost_notif_delivered",
      UNIFIED_CTX_AYMT_NOTIFICATION_DEFAULT_DESTINATION:
        "unified_ctx_aymt_notification_default_destination",
      SET_DEFAULT_MESSAGING_DESTINATION_V2:
        "set_default_messaging_destination_v2",
      CALL_PROMPT_UPSELL_NOTICE_IMPRESSION:
        "call_prompt_upsell_notice_impression",
      CALL_PROMPT_ENABLE_RTC_NOTICE_IMPRESSION:
        "call_prompt_enable_rtc_notice_impression",
      CALL_PROMPT_DEFAULT_NOTICE_IMPRESSION:
        "call_prompt_default_notice_impression",
      CALL_PROMPT_SECTION_IMPRESSION: "call_prompt_section_impression",
      CALL_PROMPT_DEFAULTED: "call_prompt_defaulted",
      NEW_CAROUSEL_DEFAULT_CARD_IMPRESSION:
        "new_carousel_default_card_impression",
      NEW_CAROUSEL_ADD_MEDIA_CLICK: "new_carousel_add_media_click",
      SET_TAIWAN_FINSERV_BENEFICIARY: "set_taiwan_finserv_beneficiary",
      SET_TAIWAN_FINSERV_PAYOR: "set_taiwan_finserv_payor",
      SET_AUSTRALIA_FINSERV_BENEFICIARY: "set_australia_finserv_beneficiary",
      SET_AUSTRALIA_FINSERV_PAYER: "set_australia_finserv_payer",
      SET_INDIA_FINSERV_BENEFICIARY: "set_india_finserv_beneficiary",
      SET_INDIA_FINSERV_PAYER: "set_india_finserv_payer",
      SET_SINGAPORE_UNIVERSAL_BENEFICIARY:
        "set_singapore_universal_beneficiary",
      SET_SINGAPORE_UNIVERSAL_PAYER: "set_singapore_universal_payer",
      SET_THAILAND_NEW_RISKY_BENEFICIARY: "set_thailand_new_risky_beneficiary",
      SET_THAILAND_NEW_RISKY_PAYER: "set_thailand_new_risky_payer",
      SET_UNIVERSAL_BENEFICIARY: "set_universal_beneficiary",
      SET_UNIVERSAL_PAYER: "set_universal_payer",
      LWI_GUIDANCE_CARD_ERROR: "lwi_guidance_card_error",
      LWI_SUGGESTED_POSTS_HAS_ELIGIBLE_IG_POSTS:
        "lwi_suggested_posts_has_eligible_ig_posts",
      LWI_SUGGESTED_POSTS_HAS_ELIGIBLE_FB_POSTS:
        "lwi_suggested_posts_has_eligible_fb_posts",
      LWI_BROWSER_ADD_ONS_UNLINKED_HIGH_INTENT_UNDER_CALL:
        "lwi_browser_add_ons_unlinked_high_intent_under_call",
      LWI_BROWSER_ADD_ONS_TRUE_UNLINKED_HIGH_INTENT_UNDER_CALL:
        "lwi_browser_add_ons_true_unlinked_high_intent_under_call",
      LWI_BROWSER_ADD_ONS_UNLINKED_HIGH_INTENT:
        "lwi_browser_add_ons_unlinked_high_intent",
      LWI_BROWSER_ADD_ONS_TRUE_UNLINKED_HIGH_INTENT:
        "lwi_browser_add_ons_true_unlinked_high_intent",
      LWI_BROWSER_ADD_ONS_OPT_OUT_WTWA: "lwi_browser_add_ons_opt_out_wtwa",
      LWI_BROWSER_ADD_ONS_OPT_IN_WTM: "lwi_browser_add_ons_opt_in_wtm",
      LWI_BROWSER_ADD_ONS_OPT_OUT_WTM: "lwi_browser_add_ons_opt_out_wtm",
      LWI_BROWSER_ADD_ONS_OPT_IN_CALL: "lwi_browser_add_ons_opt_in_call",
      LWI_BROWSER_ADD_ONS_OPT_OUT_CALL: "lwi_browser_add_ons_opt_out_call",
      LWI_MOBILE_BROWSER_ADD_ONS_OPT_IN_CALL:
        "lwi_mobile_browser_add_ons_opt_in_call",
      LWI_MOBILE_BROWSER_ADD_ONS_OPT_OUT_CALL:
        "lwi_mobile_browser_add_ons_opt_out_call",
      LWI_MOBILE_BROWSER_ADD_ONS_DEFAULT_CALL:
        "lwi_mobile_browser_add_ons_default_call",
      WTM_LWI_HOLDOUT_RESTART_TARGETING_CHECK:
        "wtm_lwi_holdout_restart_targeting_check",
      SET_BUDGET_TO_ADD: "set_budget_to_add",
      SET_DURATION_IN_DAYS_TO_ADD: "set_duration_in_days_to_add",
      CLICK_LIST_ON_MARKETPLACE_TOGGLE: "click_list_on_marketplace_toggle",
      BOOSTED_MARKETPLACE_LISTING_UPSELL_IMPRESSION:
        "boosted_marketplace_listing_upsell_impression",
      BOOSTED_MARKETPLACE_LISTING_UPSELL_ACTION_BUTTON_CLICK:
        "boosted_marketplace_listing_upsell_action_button_click",
      BOOSTED_MARKETPLACE_LISTING_UPSELL_DISMISS:
        "boosted_marketplace_listing_upsell_dismiss",
      YESTERDAY_IN_REVIEW_RECOMMENDATIONS_AVAILABLE:
        "yesterday_in_review_recommendations_available",
      RECOMMENDATION_APPROVE_CLICK: "recommendation_approve_click",
      RECOMMENDATION_CARD_SHOWN: "recommendation_card_shown",
      RECOMMENDATION_DISAPPROVE_CLICK: "recommendation_disapprove_click",
      ZERO_OUTCOME_MIN_DAILY_BUDGET_NULL: "zero_outcome_min_daily_budget_null",
      WC_OPTIMIZATION_ZERO_OUTCOME_MIN_DAILY_BUDGET:
        "wc_optimization_zero_outcome_min_daily_budget",
      WC_OPTIMIZATION_WEBSITE_URL_LAST_AD_NOT_NULL:
        "wc_optimization_website_url_last_ad_not_null",
      WC_OPTIMIZATION_WEBSITE_URL_LAST_AD_LINK_VALUE_RETURNED_FROM_BACKEND:
        "wc_optimization_website_url_last_ad_link_value_returned_from_backend",
      AUSTRALIA_FINSERV_CHECKBOX_UNCHECKED:
        "australia_finserv_checkbox_unchecked",
      AUSTRALIA_FINSERV_CHECKBOX_CHECKED: "australia_finserv_checkbox_checked",
      AUSTRALIA_FINSERV_CHECKBOX_IMPRESSION:
        "australia_finserv_checkbox_impression",
      AUSTRALIA_FINSERV_BENEFICIARY_AND_PAYER_DROPDOWN_IMPRESSION:
        "australia_finserv_beneficiary_and_payer_dropdown_impression",
      INDIA_FINSERV_CHECKBOX_UNCHECKED: "india_finserv_checkbox_unchecked",
      INDIA_FINSERV_CHECKBOX_CHECKED: "india_finserv_checkbox_checked",
      INDIA_FINSERV_CHECKBOX_IMPRESSION: "india_finserv_checkbox_impression",
      INDIA_FINSERV_BENEFICIARY_AND_PAYER_DROPDOWN_IMPRESSION:
        "india_finserv_beneficiary_and_payer_dropdown_impression",
      US_SECURITIES_CHECKBOX_UNCHECKED: "us_securities_checkbox_unchecked",
      US_SECURITIES_CHECKBOX_CHECKED: "us_securities_checkbox_checked",
      US_SECURITIES_CHECKBOX_IMPRESSION: "us_securities_checkbox_impression",
      BIZAPP_RUN_STATUS_UPDATE: "bizapp_run_status_update",
      BIZAPP_CLEAR_SANDBOX_CLICK: "bizapp_clear_sandbox_click",
      BIZAPP_SET_SANDBOX_ON_TOAST: "bizapp_set_sandbox_on_toast",
      CCI_BRAZIL_COMPLIANCE_AD_CREATION_NOTICE_IMPRESSION:
        "cci_brazil_compliance_ad_creation_notice_impression",
      CCI_BRAZIL_COMPLIANCE_AD_CREATION_NOTICE_CLICK:
        "cci_brazil_compliance_ad_creation_notice_click",
      CCI_INDIA_COMPLIANCE_AD_CREATION_NOTICE_IMPRESSION:
        "cci_india_compliance_ad_creation_notice_impression",
      CCI_INDIA_COMPLIANCE_AD_CREATION_NOTICE_CLICK:
        "cci_india_compliance_ad_creation_notice_click",
      CCI_INDIA_COMPLIANCE_NOTICE_IMPRESSION:
        "cci_india_compliance_notice_impression",
      CCI_INDIA_COMPLIANCE_NOTICE_CLICK: "cci_india_compliance_notice_click",
      WEBSITE_EXTENSION_INSTAGRAM_CONNECT_CLICK:
        "website_extension_instagram_connect_click",
      WEBSITE_EXTENSION_INSTAGRAM_CONNECT_SUCCESS:
        "website_extension_instagram_connect_success",
      WEBSITE_EXTENSION_INSTAGRAM_CONNECT_FAILURE:
        "website_extension_instagram_connect_failure",
      WEBSITE_EXTENSION_WHATSAPP_PREVIEW_CLICK:
        "website_extension_whatsapp_preview_click",
      LWI_NUDGE_TOGGLE_OFF: "lwi_nudge_toggle_off",
      LWI_NUDGE_TEXT_EDIT: "lwi_nudge_text_edit",
      LWI_BROWSER_ADD_ONS_PHONE_PREFILL_ATTEMPT:
        "lwi_browser_add_ons_phone_prefill_attempt",
      LWI_BROWSER_ADD_ONS_PHONE_PREFILL_SUCCESS:
        "lwi_browser_add_ons_phone_prefill_success",
      BOOSTED_POST_IMAGE_GEN_SELECT: "boosted_post_image_gen_select",
      BOOSTED_POST_IMAGE_GEN_UNSELECT: "boosted_post_image_gen_unselect",
      BOOSTED_POST_IMAGE_GEN_SEE_MORE_MODAL_OPEN:
        "boosted_post_image_gen_see_more_modal_open",
      BOOSTED_POST_IMAGE_GEN_MODAL_SELECT:
        "boosted_post_image_gen_modal_select",
      BOOSTED_POST_IMAGE_GEN_MODAL_UNSELECT:
        "boosted_post_image_gen_modal_unselect",
      BOOSTED_POST_IMAGE_GEN_MODAL_GENERATE_MORE:
        "boosted_post_image_gen_modal_generate_more",
      BOOSTED_POST_IMAGE_GEN_MODAL_SAVE: "boosted_post_image_gen_modal_save",
      BOOSTED_POST_IMAGE_GEN_MODAL_CANCEL:
        "boosted_post_image_gen_modal_cancel",
      BOOSTED_POST_IMAGE_GEN_ENLARGE_IMAGE:
        "boosted_post_image_gen_enlarge_image",
      BOOSTED_POST_IMAGE_GEN_IMAGE_VARIANTS_IMPRESSION:
        "boosted_post_image_gen_image_variants_impression",
      BOOSTED_POST_IMAGE_GEN_MSS_WRITE: "boosted_post_image_gen_mss_write",
      BOOSTED_POST_IMAGE_GEN_MSS_RESTORE: "boosted_post_image_gen_mss_restore",
      BOOSTED_POST_IMAGE_GEN_FIRST_THREE_READY:
        "boosted_post_image_gen_first_three_ready",
      BOOSTED_POST_IMAGE_GEN_FIRST_THREE_VISIBLE:
        "boosted_post_image_gen_first_three_visible",
      BOOSTED_POST_IMAGE_GEN_FIRST_IMAGE_VISIBLE:
        "boosted_post_image_gen_first_image_visible",
      BOOSTED_POST_IMAGE_GEN_TOGGLE_IMPRESSION:
        "boosted_post_image_gen_toggle_impression",
      BOOSTED_POST_IMAGE_GEN_TOGGLE_OFF: "boosted_post_image_gen_toggle_off",
      BOOSTED_POST_IMAGE_GEN_TOGGLE_ON: "boosted_post_image_gen_toggle_on",
      CREATIVE_EDITOR_OPEN_MODAL: "creative_editor_open_modal",
      CREATIVE_EDITOR_MODAL_IMPRESSION: "creative_editor_modal_impression",
      CREATIVE_EDITOR_MODAL_CREATIVE_FORMAT_TOGGLE:
        "creative_editor_modal_creative_format_toggle",
      CREATIVE_EDITOR_MODAL_NEXT_STEP_BUTTON_CLICK:
        "creative_editor_modal_next_step_button_click",
      CREATIVE_EDITOR_MODAL_BACK_BUTTON_CLICK:
        "creative_editor_modal_back_button_click",
      CREATIVE_EDITOR_MODAL_SELECT_STEP: "creative_editor_modal_select_step",
      CREATIVE_EDITOR_MODAL_STEP_IMPRESSION:
        "creative_editor_modal_step_impression",
      CREATIVE_EDITOR_MODAL_UPLOAD_MEDIA_START:
        "creative_editor_modal_upload_media_start",
      CREATIVE_EDITOR_MODAL_UPLOAD_MEDIA_SUCCESS:
        "creative_editor_modal_upload_media_success",
      CREATIVE_EDITOR_MODAL_UPLOAD_MEDIA_FAILURE:
        "creative_editor_modal_upload_media_failure",
      CREATIVE_EDITOR_MODAL_SELECT_MEDIA: "creative_editor_modal_select_media",
      CREATIVE_EDITOR_MODAL_UNSELECT_MEDIA:
        "creative_editor_modal_unselect_media",
      CREATIVE_EDITOR_MODAL_STOCK_SEARCH: "creative_editor_modal_stock_search",
      CREATIVE_EDITOR_MODAL_CLICK_MANUAL_ADD_TEXT_VARIANTS:
        "creative_editor_modal_click_manual_add_text_variants",
      CREATIVE_EDITOR_MODAL_EXIT_MODAL: "creative_editor_modal_exit_modal",
      CREATIVE_EDITOR_MODAL_SAVE_CHANGES: "creative_editor_modal_save_changes",
      CREATIVE_EDITOR_MODAL_TEXT_GEN_REQUEST_START:
        "creative_editor_modal_text_gen_request_start",
      CREATIVE_EDITOR_MODAL_TEXT_GEN_REQUEST_SUCCESS:
        "creative_editor_modal_text_gen_request_success",
      CREATIVE_EDITOR_MODAL_TEXT_GEN_REQUEST_FAILURE:
        "creative_editor_modal_text_gen_request_failure",
      CREATIVE_EDITOR_MODAL_TEXT_REGEN_BUTTON_CLICK:
        "creative_editor_modal_text_regen_button_click",
      CREATIVE_EDITOR_MODAL_APPLY_ALL_TEXT_VARIANTS:
        "creative_editor_modal_apply_all_text_variants",
      CREATIVE_EDITOR_MODAL_MEDIA_TAB_CLICK:
        "creative_editor_modal_media_tab_click",
      CREATIVE_EDITOR_MODAL_IMAGE_VARIANTS_LIST_TOGGLE:
        "creative_editor_modal_image_variants_list_toggle",
      CREATIVE_EDITOR_MODAL_IMAGE_VARIANTS_REGEN_BUTTON_CLICK:
        "creative_editor_modal_image_variants_regen_button_click",
      CREATIVE_EDITOR_MODAL_IMAGE_GEN_REQUEST_START:
        "creative_editor_modal_image_gen_request_start",
      CREATIVE_EDITOR_MODAL_IMAGE_GEN_REQUEST_SUCCESS:
        "creative_editor_modal_image_gen_request_success",
      CREATIVE_EDITOR_MODAL_IMAGE_GEN_REQUEST_FAILURE:
        "creative_editor_modal_image_gen_request_failure",
      CREATIVE_EDITOR_MODAL_IMAGE_VARIANTS_IMPRESSION:
        "creative_editor_modal_image_variants_impression",
      CREATIVE_EDITOR_MODAL_PERSIST_GENAI_IMAGE_REQUEST_START:
        "creative_editor_modal_persist_genai_image_request_start",
      CREATIVE_EDITOR_MODAL_PERSIST_GENAI_IMAGE_REQUEST_SUCCESS:
        "creative_editor_modal_persist_genai_image_request_success",
      CREATIVE_EDITOR_MODAL_PERSIST_GENAI_IMAGE_REQUEST_FAILURE:
        "creative_editor_modal_persist_genai_image_request_failure",
      CREATIVE_EDITOR_MODAL_IMAGE_VARIANTS_ENLARGE_ICON_CLICK:
        "creative_editor_modal_image_variants_enlarge_icon_click",
      FLEXIBLE_FORMAT_AD_PREVIEW_CAROUSEL_SCROLL:
        "flexible_format_ad_preview_carousel_scroll",
      PERFORMANCE_SELECTOR_ENTRY_POINT_IMPRESSION:
        "performance_selector_entry_point_impression",
      PERFORMANCE_SELECTOR_ENTRY_POINT_CLICK:
        "performance_selector_entry_point_click",
      PERFORMANCE_SELECTOR_SELECT_QUALITY_LEAD:
        "performance_selector_select_quality_lead",
      PERFORMANCE_SELECTOR_SELECT_LEAD_GENERATION:
        "performance_selector_select_lead_generation",
      MESSAGING_PERF_SELECT_DEFAULT: "messaging_perf_select_default",
      MESSAGING_PERF_SELECT_AUTOMATIC: "messaging_perf_select_automatic",
      MESSAGING_PERF_SELECT_PO: "messaging_perf_select_po",
      MESSAGING_PERF_SELECT_LO: "messaging_perf_select_lo",
      MESSAGING_PERF_SELECT_VO: "messaging_perf_select_vo",
      AD_REVIEW_MODAL_IMPRESSION: "ad_review_modal_impression",
      AD_REVIEW_MODAL_CLOSE_MODAL: "ad_review_modal_close_modal",
      AD_REVIEW_MODAL_CONTINUE_FULL_CREATION:
        "ad_review_modal_continue_full_creation",
      BUDGET_POOLING_CHECKING_ELIGIBILITY:
        "budget_pooling_checking_eligibility",
      BUDGET_POOLING_ELIGIBILITY_CHECK_COMPLETE:
        "budget_pooling_eligibility_check_complete",
      BUDGET_POOLING_DIALOG_IMPRESSION: "budget_pooling_dialog_impression",
      BUDGET_POOLING_COMBINE_BUDGET_CLICK:
        "budget_pooling_combine_budget_click",
      BUDGET_POOLING_NOT_NOW_CLICK: "budget_pooling_not_now_click",
      BUDGET_POOLING_DIALOG_CLOSE: "budget_pooling_dialog_close",
      LWIMATE_CTA_DEFAULTING_COMPARISON: "lwimate_cta_defaulting_comparison",
      BUDGET_RESTRICTION_DETAILS_CLICK: "budget_restriction_details_click",
      INSTANT_ADS_CLOSE_GOAL_MODAL: "instant_ads_close_goal_modal",
      INSTANT_ADS_OPEN_GOAL_MODAL: "instant_ads_open_goal_modal",
      INSTANT_ADS_CHANGE_CTA_IN_GOAL_MODAL:
        "instant_ads_change_cta_in_goal_modal",
      INSTANT_ADS_SAVE_GOAL_FROM_MODAL: "instant_ads_save_goal_from_modal",
      INSTANT_ADS_CLICK_REGENERATE_ADS: "instant_ads_click_regenerate_ads",
      INSTANT_ADS_CREATIVE_TILE_CHANGE_IMAGE:
        "instant_ads_creative_tile_change_image",
      INSTANT_ADS_CREATIVE_TILE_DELETE_AD:
        "instant_ads_creative_tile_delete_ad",
      INSTANT_ADS_CREATIVE_TILE_EDIT_AD: "instant_ads_creative_tile_edit_ad",
      INSTANT_ADS_EDIT_MODAL_REGENERATE_HEADLINE:
        "instant_ads_edit_modal_regenerate_headline",
      INSTANT_ADS_EDIT_MODAL_REGENERATE_DESCRIPTION:
        "instant_ads_edit_modal_regenerate_description",
      INSTANT_ADS_EDIT_MODAL_REGENERATE_IMAGE:
        "instant_ads_edit_modal_regenerate_image",
      INSTANT_ADS_EDIT_MODAL_CHANGE_IMAGE:
        "instant_ads_edit_modal_change_image",
      INSTANT_ADS_EDIT_MODAL_CHANGE_PREVIEW:
        "instant_ads_edit_modal_change_preview",
      INSTANT_ADS_EDIT_MODAL_CLICK_SAVE: "instant_ads_edit_modal_click_save",
      INSTANT_ADS_EDIT_MODAL_CLICK_CANCEL:
        "instant_ads_edit_modal_click_cancel",
      INSTANT_ADS_EDIT_MODAL_DELETE_AD: "instant_ads_edit_modal_delete_ad",
      INSTANT_ADS_CHANGE_INTENTION_CLICK: "instant_ads_change_intention_click",
      INSTANT_ADS_GENERATE_MORE_CLICK: "instant_ads_generate_more_click",
      INSTANT_ADS_GENERATE_WITH_INTENTIONS_CLICK:
        "instant_ads_generate_with_intentions_click",
      INSTANT_ADS_SUGGESTED_INTENTION_CHIP_CLICK:
        "instant_ads_suggested_intention_chip_click",
      INSTANT_ADS_REGENERATE_WITH_INTENTION_SUCCESS:
        "instant_ads_regenerate_with_intention_success",
      INSTANT_ADS_REGENERATE_WITH_INTENTION_FAIL:
        "instant_ads_regenerate_with_intention_fail",
      INSTANT_ADS_PROMPT_DIALOG_OPEN: "instant_ads_prompt_dialog_open",
      INSTANT_ADS_EDIT_MODAL_FOCUS_EDIT_HEADLINE:
        "instant_ads_edit_modal_focus_edit_headline",
      INSTANT_ADS_EDIT_MODAL_FOCUS_EDIT_DESCRIPTION:
        "instant_ads_edit_modal_focus_edit_description",
      INSTANT_ADS_EDIT_MODAL_FOCUS_EDIT_IMAGE_PROMPT:
        "instant_ads_edit_modal_focus_edit_image_prompt",
      INSTANT_ADS_CLICK_FOOTER_NEXT: "instant_ads_click_footer_next",
      INSTANT_ADS_CLICK_FOOTER_BACK: "instant_ads_click_footer_back",
      INSTANT_ADS_NUX_IMPRESSION: "instant_ads_nux_impression",
      INSTANT_ADS_NUX_DISMISS: "instant_ads_nux_dismiss",
      INSTANT_ADS_TERMS_NOTICE_IMPRESSION:
        "instant_ads_terms_notice_impression",
      INSTANT_ADS_PRODUCT_PICKER_IMPRESSION:
        "instant_ads_product_picker_impression",
      INSTANT_ADS_PRODUCT_PICKER_HOVER: "instant_ads_product_picker_hover",
      INSTANT_ADS_PRODUCT_CARD_IMPRESSION:
        "instant_ads_product_card_impression",
      INSTANT_ADS_PRODUCT_CARD_HOVER: "instant_ads_product_card_hover",
      INSTANT_ADS_PREGENERATE_INTENTION_WITH_PERSONAS:
        "instant_ads_pregenerate_intention_with_personas",
      INSTANT_ADS_PREGENERATE_REQUESTED: "instant_ads_pregenerate_requested",
      INSTANT_ADS_PREGENERATE_FUNNEL_OUTCOME:
        "instant_ads_pregenerate_funnel_outcome",
      INSTANT_ADS_CREATIVES_GENERATING: "instant_ads_creatives_generating",
      INSTANT_ADS_CREATIVES_RENDERED: "instant_ads_creatives_rendered",
      INSTANT_ADS_INVALID_AD_ACCOUNT_RENDERED:
        "instant_ads_invalid_ad_account_rendered",
      INSTANT_ADS_MEDIA_EXPIRED: "instant_ads_media_expired",
      INSTANT_BOOST_IMPRESSION: "instant_boost_impression",
      INSTANT_BOOST_PUBLISH_SUCCESS: "instant_boost_publish_success",
      INSTANT_BOOST_EDIT_OTHER_SETTINGS_CLICK:
        "instant_boost_edit_other_settings_click",
      BOOSTED_COMPONENT_ASYNC_EDIT_ADD_BUDGET_AND_DURATION_CALLED:
        "boosted_component_async_edit_add_budget_and_duration_called",
      BOOSTED_COMPONENT_ASYNC_EDIT_ADD_BUDGET_AND_DURATION_FAIL:
        "boosted_component_async_edit_add_budget_and_duration_fail",
      BOOSTED_COMPONENT_ASYNC_EDIT_ADD_BUDGET_AND_DURATION_SUCCESS:
        "boosted_component_async_edit_add_budget_and_duration_success",
      LWI_ML_RANKING_OBJECTIVE: "lwi_ml_ranking_objective",
      WEBSITE_LINK_PREFILL: "website_link_prefill",
      MICROSITE_INELIGIBLE: "microsite_ineligible",
      MICROSITE_ELIGIBLE_IMPRESSION: "microsite_eligible_impression",
      MICROSITE_TOGGLE: "microsite_toggle",
      MICROSITE_PREVIEW_OPEN: "microsite_preview_open",
      MICROSITE_SECTION_EDIT: "microsite_section_edit",
      MICROSITE_SECTION_DELETE: "microsite_section_delete",
      MICROSITE_SECTION_SAVE: "microsite_section_save",
      MICROSITE_CREATE_ATTEMPT: "microsite_create_attempt",
      MICROSITE_SCHEDULE: "microsite_schedule",
      MICROSITE_GENERATION: "microsite_generation",
      MICROSITE_METADATA_FETCH: "microsite_metadata_fetch",
      MICROSITE_PROMPT_PREPARE: "microsite_prompt_prepare",
      MICROSITE_LLM_REQUEST: "microsite_llm_request",
      MICROSITE_MANIFOLD_WRITE: "microsite_manifold_write",
      MICROSITE_PUBLIC_URL_GENERATE: "microsite_public_url_generate",
      MICROSITE_ENT_WRITE: "microsite_ent_write",
      MICROSITE_ENT_READ: "microsite_ent_read",
      MICROSITE_SPEC_STAMP: "microsite_spec_stamp",
      MICROSITE_BOOSTED_COMPONENT_PERSIST:
        "microsite_boosted_component_persist",
      MICROSITE_CONTENT_FILTER: "microsite_content_filter",
      MICROSITE_RENDER: "microsite_render",
      MICROSITE_DELETE: "microsite_delete",
      MICROSITE_CONTENT_EXTRACT: "microsite_content_extract",
      MICROSITE_PREVIEW_RESULT: "microsite_preview_result",
      SHOW_IG_USER_DEFAULT_AD_ACCOUNT_LINKING_DISCLOSURE:
        "show_ig_user_default_ad_account_linking_disclosure",
      LWI_BROWSER_ADD_ONS_DEFAULTING_ML_WTM:
        "lwi_browser_add_ons_defaulting_ml_wtm",
      LWI_BROWSER_ADD_ONS_DEFAULTING_ML_WTM_90_THRESHOLD:
        "lwi_browser_add_ons_defaulting_ml_wtm_90_threshold",
      LWI_BROWSER_ADD_ONS_DEFAULTING_HEURISTIC_WTM:
        "lwi_browser_add_ons_defaulting_heuristic_wtm",
      LWI_BROWSER_ADD_ONS_DEFAULTING_NONE:
        "lwi_browser_add_ons_defaulting_none",
      LWI_BROWSER_ADD_ONS_DEFAULTING_WATERFALL_ENTERED:
        "lwi_browser_add_ons_defaulting_waterfall_entered",
      LWI_BROWSER_ADD_ONS_NO_HEURISTIC_OR_STICKY_DEFAULTING_APPLIED:
        "lwi_browser_add_ons_no_heuristic_or_sticky_defaulting_applied",
      LWI_BROWSER_ADD_ONS_DEFAULTING_WTWA_AND_WTM_ML_75_ELIGIBLE:
        "lwi_browser_add_ons_defaulting_wtwa_and_wtm_ml_75_eligible",
      LWI_BROWSER_ADD_ONS_DEFAULTING_WTWA_AND_WTM_ML_90_ELIGIBLE:
        "lwi_browser_add_ons_defaulting_wtwa_and_wtm_ml_90_eligible",
      LWI_BROWSER_ADD_ONS_DEFAULTING_ML_WTM_75_THRESHOLD:
        "lwi_browser_add_ons_defaulting_ml_wtm_75_threshold",
      LWI_BROWSER_ADD_ONS_DEFAULTING_WTWA_ML:
        "lwi_browser_add_ons_defaulting_wtwa_ml",
      LWI_SUBSCRIPTION_SUBSIDY_OFFER_IMPRESSION:
        "lwi_subscription_subsidy_offer_impression",
      LWI_SUBSCRIPTION_SUBSIDY_OFFER_ACCEPT:
        "lwi_subscription_subsidy_offer_accept",
      LWI_SUBSCRIPTION_SUBSIDY_OFFER_DECLINE:
        "lwi_subscription_subsidy_offer_decline",
      LWI_SUBSCRIPTION_OFFER_AD_SUBMIT: "lwi_subscription_offer_ad_submit",
      LWI_SUBSCRIPTION_OFFER_AD_CREATED: "lwi_subscription_offer_ad_created",
      LWI_SUBSCRIPTION_OFFER_AD_PAUSED: "lwi_subscription_offer_ad_paused",
      LWI_SUBSCRIPTION_OFFER_AD_PAUSE_PREVENTED:
        "lwi_subscription_offer_ad_pause_prevented",
      LWI_SUBSCRIPTION_OFFER_AD_DELETED: "lwi_subscription_offer_ad_deleted",
      LWI_SUBSCRIPTION_OFFER_AD_DELETE_PREVENTED:
        "lwi_subscription_offer_ad_delete_prevented",
      LWI_SUBSCRIPTION_OFFER_ENROLLED: "lwi_subscription_offer_enrolled",
      LWI_SUBSCRIPTION_OFFER_UNENROLLED: "lwi_subscription_offer_unenrolled",
      LWI_SUBSCRIPTION_OFFER_ELIGIBLE: "lwi_subscription_offer_eligible",
      LWI_SUBSCRIPTION_OFFER_INELIGIBLE: "lwi_subscription_offer_ineligible",
      LWI_SUBSCRIPTION_INSIGHT_LIFT_NO_AD_ACCOUNT:
        "lwi_subscription_insight_lift_no_ad_account",
      LWI_SUBSCRIPTION_MVP_WIZARD_CLOSED: "lwi_subscription_mvp_wizard_closed",
      LWI_SUBSCRIPTION_MVP_WIZARD_OPENED: "lwi_subscription_mvp_wizard_opened",
      PARTNERSHIP_ADS_TOGGLE: "partnership_ads_toggle",
      PARTNERSHIP_ADS_IDENTITY_SELECTED: "partnership_ads_identity_selected",
      PARTNERSHIP_ADS_PARTNER_CONTENT_TAB_SELECTED:
        "partnership_ads_partner_content_tab_selected",
      BULK_BOOST_SECTION_IMPRESSION: "bulk_boost_section_impression",
      BULK_BOOST_ADD_BUTTON_CLICK: "bulk_boost_add_button_click",
      BULK_BOOST_BOTTOM_SHEET_CLOSE: "bulk_boost_bottom_sheet_close",
      BULK_BOOST_LISTING_SELECTION_CHANGED:
        "bulk_boost_listing_selection_changed",
      ELIGIBILITY_CHECK_FAILED: "eligibility_check_failed",
      PROACTIVE_CHAT_DEFAULT_OPTIN_ELIGIBILITY_CHECK_SUCCESS:
        "proactive_chat_default_optin_eligibility_check_success",
      PROACTIVE_CHAT_DEFAULT_OPTIN_ELIGIBILITY_CHECK_FAIL:
        "proactive_chat_default_optin_eligibility_check_fail",
      ONE_CLICK_BUDGET_GUIDANCE_IMPRESSION:
        "one_click_budget_guidance_impression",
      ONE_CLICK_BUDGET_GUIDANCE_CLICK: "one_click_budget_guidance_click",
      EDIT_AUDIENCE_CLICK: "edit_audience_click",
      CREATE_NEW_AUDIENCE_CLICK: "create_new_audience_click",
      SAVE_AUDIENCE_ERROR: "save_audience_error",
      DELETE_AUDIENCE_CLICK: "delete_audience_click",
      NON_DISCRIMINATION_MODAL_IMPRESSION:
        "non_discrimination_modal_impression",
      EMAIL_VERIFICATION_MODAL_IMPRESSION:
        "email_verification_modal_impression",
      EMAIL_VERIFICATION_CANCEL_CLICK: "email_verification_cancel_click",
      EMAIL_VERIFICATION_CONTINUE_CLICK: "email_verification_continue_click",
      EMAIL_OTP_MODAL_IMPRESSION: "email_otp_modal_impression",
      EMAIL_OTP_RESEND_CODE_CLICK: "email_otp_resend_code_click",
      EMAIL_OTP_CONTINUE_CLICK: "email_otp_continue_click",
      EMAIL_OTP_CANCEL_CLICK: "email_otp_cancel_click",
      CREATIVE_CLEAR_ALL_CLICK: "creative_clear_all_click",
      SEE_ALL_AUDIENCES_CLICK: "see_all_audiences_click",
      CREATE_AUDIENCE_IMPRESSION: "create_audience_impression",
      SAVE_AUDIENCE_CLICK: "save_audience_click",
      ADD_LOCATION_IMPRESSION: "add_location_impression",
      LOCATION_TYPE_SELECTED: "location_type_selected",
      LOCATION_SELECTION_ERROR: "location_selection_error",
      BUDGET_CARD_IMPRESSION: "budget_card_impression",
      DURATION_CARD_IMPRESSION: "duration_card_impression",
      DAILY_BUDGET_CAMPAIGN_DURATION_TOLERANCE_DEBUG:
        "daily_budget_campaign_duration_tolerance_debug",
      ACO_CREATION_NOT_IMAGE_AD_ELIGIBILITY_CHECK:
        "aco_creation_not_image_ad_eligibility_check",
      ACO_CREATION_IMAGE_WITHOUT_HASH_OR_ENT_PHOTO_ID_CHECK:
        "aco_creation_image_without_hash_or_ent_photo_id_check",
      ACO_CREATION_AD_IMAGE_EXTRACTION: "aco_creation_ad_image_extraction",
      PROFILE_PLUS_HIGH_QUALITY_POST_FOOTER_DEBUG:
        "profile_plus_high_quality_post_footer_debug",
      HAWK_AI_EXPERIMENT_REVIEWER_V2_PD_REVIEW:
        "hawk_ai_experiment_reviewer_v2_pd_review",
      HAWK_AI_EXPERIMENT_REVIEWER_V2_GK_REVIEW:
        "hawk_ai_experiment_reviewer_v2_gk_review",
      HAWK_AI_OPEN_IN_ERG_REVIEW_CLICK: "hawk_ai_open_in_erg_review_click",
      HAWK_AI_OPEN_IN_ERG_SEGMENT_REVIEW_CLICK:
        "hawk_ai_open_in_erg_segment_review_click",
      LWI_PERFORMANCE_CALL_INSIGHTS_CTA_CLICK:
        "lwi_performance_call_insights_cta_click",
      LWI_CALL_TRANSCRIPT_TOGGLE_CLICK: "lwi_call_transcript_toggle_click",
      LWI_CALL_TRANSCRIPT_ENABLE_DIALOG_IMPRESSION:
        "lwi_call_transcript_enable_dialog_impression",
      LWI_CALL_TRANSCRIPT_ENABLE_DIALOG_CONFIRM:
        "lwi_call_transcript_enable_dialog_confirm",
      LWI_CALL_TRANSCRIPT_ENABLE_DIALOG_CANCEL:
        "lwi_call_transcript_enable_dialog_cancel",
      LWI_CALL_TRANSCRIPT_ENABLE_FAILURE: "lwi_call_transcript_enable_failure",
      LWI_CALL_SCREENING_TOGGLE_CLICK: "lwi_call_screening_toggle_click",
      LWI_CALL_SCREENING_ENABLE_DIALOG_IMPRESSION:
        "lwi_call_screening_enable_dialog_impression",
      LWI_CALL_SCREENING_ENABLE_DIALOG_CONFIRM:
        "lwi_call_screening_enable_dialog_confirm",
      LWI_CALL_SCREENING_ENABLE_DIALOG_CANCEL:
        "lwi_call_screening_enable_dialog_cancel",
      LWI_CALL_SCREENING_ENABLE_FAILURE: "lwi_call_screening_enable_failure",
      LOG_IG_PLACEMENT_INFO: "log_ig_placement_info",
      LOCAL_ADS_SECTION_IMPRESSION: "local_ads_section_impression",
      LOCAL_ADS_TOGGLE_INTERACTION: "local_ads_toggle_interaction",
      LOCAL_ADS_DIALOG_OPEN: "local_ads_dialog_open",
      LOCAL_ADS_ADDRESS_ENTRY: "local_ads_address_entry",
      LOCAL_ADS_LOCATION_ROW_REMOVED: "local_ads_location_row_removed",
      LOCAL_ADS_LOCATIONS_SAVED: "local_ads_locations_saved",
      LOCAL_ADS_CREATIVE_NORMALIZATION_APPLIED:
        "local_ads_creative_normalization_applied",
      IG_PLACEMENT_REMOVED_STORY_INVALID: "ig_placement_removed_story_invalid",
      IG_PLACEMENT_RECOVERED_BY_AD_ACCOUNT:
        "ig_placement_recovered_by_ad_account",
      IG_PLACEMENT_RECOVERABLE_BY_AD_ACCOUNT_AMD:
        "ig_placement_recoverable_by_ad_account_amd",
      IG_PLACEMENT_RECOVERABLE_BY_AD_ACCOUNT_AMD_IG_MEDIA_BOOST:
        "ig_placement_recoverable_by_ad_account_amd_ig_media_boost",
      IG_PLACEMENT_RECOVERED_BY_AD_ACCOUNT_AMD:
        "ig_placement_recovered_by_ad_account_amd",
      IG_PLACEMENT_RECOVERABLE_BY_AD_ACCOUNT_API:
        "ig_placement_recoverable_by_ad_account_api",
      IG_PLACEMENT_RECOVERABLE_BY_APP_ALLOWLIST_MAPI:
        "ig_placement_recoverable_by_app_allowlist_mapi",
      IG_BOOST_AGAIN_FACEBOOK_PLACEMENT_MISS:
        "ig_boost_again_facebook_placement_miss",
      AMD_DUPLICATION_PLACEMENT_DESTINATION_MISMATCH:
        "amd_duplication_placement_destination_mismatch",
      AMD_DUPLICATION_PLACEMENT_LOSS_FROM_SOURCE_DESTINATION:
        "amd_duplication_placement_loss_from_source_destination",
      MAPI_IG_PLACEMENT_CREATE_ATTEMPT: "mapi_ig_placement_create_attempt",
      MAPI_IG_PLACEMENT_CREATE_RESULT: "mapi_ig_placement_create_result",
      MAPI_COPY_PLACEMENT_MISS: "mapi_copy_placement_miss",
      IG_PLACEMENT_BLOCKED_NO_ACCOUNT_MAPI:
        "ig_placement_blocked_no_account_mapi",
      IG_PLACEMENT_BLOCKED_BY_MISSING_PROFILE_PICTURE_ADS_MANAGER:
        "ig_placement_blocked_by_missing_profile_picture_ads_manager",
      IG_PLACEMENT_BLOCKED_NO_ACCOUNT_ADS_MANAGER:
        "ig_placement_blocked_no_account_ads_manager",
      IG_PLACEMENT_ACCOUNT_RESOLUTION_ADS_MANAGER:
        "ig_placement_account_resolution_ads_manager",
      IG_PLACEMENT_PUBLISH_BLOCKED_NO_ACCOUNT_ADS_MANAGER:
        "ig_placement_publish_blocked_no_account_ads_manager",
      IG_PLACEMENT_RECOVERABLE_BY_APP_ALLOWLIST_MAPI_VIDEO:
        "ig_placement_recoverable_by_app_allowlist_mapi_video",
      IG_MEDIA_BOOST_DENIED_BY_MISSING_PROFILE_PICTURE:
        "ig_media_boost_denied_by_missing_profile_picture",
      FB_PLACEMENT_AUTO_DESELECTED: "fb_placement_auto_deselected",
      FB_PLACEMENT_AUTO_RESELECTED: "fb_placement_auto_reselected",
      IG_ONLY_FB_PLACEMENT_IMPRESSION: "ig_only_fb_placement_impression",
      IG_ONLY_FB_PLACEMENT_CHECK: "ig_only_fb_placement_check",
      IG_ONLY_FB_PLACEMENT_UNCHECK: "ig_only_fb_placement_uncheck",
      IG_LOGIN_FB_PLACEMENT_IMPRESSION: "ig_login_fb_placement_impression",
      IG_LOGIN_FB_PLACEMENT_CHECK: "ig_login_fb_placement_check",
      IG_LOGIN_FB_PLACEMENT_UNCHECK: "ig_login_fb_placement_uncheck",
      IG_WEB_IG_ONLY_FB_PLACEMENT_ELIGIBILITY:
        "ig_web_ig_only_fb_placement_eligibility",
      IG_MOBILE_IG_ONLY_FB_PLACEMENT_IMPRESSION:
        "ig_mobile_ig_only_fb_placement_impression",
      IG_MOBILE_IG_ONLY_FB_PLACEMENT_CHECK:
        "ig_mobile_ig_only_fb_placement_check",
      IG_MOBILE_IG_ONLY_FB_PLACEMENT_UNCHECK:
        "ig_mobile_ig_only_fb_placement_uncheck",
      LOG_AD_LIMITS_INFO: "log_ad_limits_info",
      HEADLINE_CLASSIFICATION_IMPRESSION: "headline_classification_impression",
      HEADLINE_CLASSIFICATION_EDIT: "headline_classification_edit",
      HEADLINE_WRITE_WITH_AI_BUTTON_CLICK:
        "headline_write_with_ai_button_click",
      HEADLINE_WRITE_WITH_AI_BUTTON_IMPRESSION:
        "headline_write_with_ai_button_impression",
      HEADLINE_SUGGESTIONS_IMPRESSION: "headline_suggestions_impression",
      HEADLINE_SUGGESTION_ACCEPTED: "headline_suggestion_accepted",
      HEADLINE_SUGGESTIONS_REGENERATE: "headline_suggestions_regenerate",
      HEADLINE_SUGGESTIONS_ERROR: "headline_suggestions_error",
      HEADLINE_SUGGESTION_LIKED: "headline_suggestion_liked",
      HEADLINE_SUGGESTION_DISLIKED: "headline_suggestion_disliked",
      HEADLINE_INITIAL_CLASSIFICATION_IMPRESSION:
        "headline_initial_classification_impression",
      HEADLINE_AUTO_APPLY_STARTED: "headline_auto_apply_started",
      HEADLINE_AUTO_APPLY_SUCCEEDED: "headline_auto_apply_succeeded",
      HEADLINE_AUTO_APPLY_FAILED: "headline_auto_apply_failed",
      MULTI_POST_SECTION_IMPRESSION: "multi_post_section_impression",
      MULTI_POST_PICKER_OPEN: "multi_post_picker_open",
      MULTI_POST_PICKER_SELECTED: "multi_post_picker_selected",
      MULTI_POST_PICKER_CANCELED: "multi_post_picker_canceled",
      GUIDANCE_EXPERIMENT_DEBUGGER_POCKET_DELTOID_ADD:
        "guidance_experiment_debugger_pocket_deltoid_add",
      GUIDANCE_EXPERIMENT_DEBUGGER_POCKET_DELTOID_REFRESH:
        "guidance_experiment_debugger_pocket_deltoid_refresh",
      MAIBA_PUBLISH_BAND_AID_APPLIED: "maiba_publish_band_aid_applied",
      MAIBA_AUDIENCE_CARD_IMPRESSION: "maiba_audience_card_impression",
      MAIBA_AUDIENCE_CARD_SELECTED: "maiba_audience_card_selected",
      MAIBA_AUDIENCE_PENCIL_EDIT_CLICKED: "maiba_audience_pencil_edit_clicked",
      MAIBA_AUDIENCE_EDIT_SAVED: "maiba_audience_edit_saved",
      MAIBA_AUDIENCE_REVERT_CLICKED: "maiba_audience_revert_clicked",
      MAIBA_AUDIENCE_DISMISSED: "maiba_audience_dismissed",
      MAIBA_AUDIENCE_KEPT_AFTER_EDIT: "maiba_audience_kept_after_edit",
      MAIBA_AUDIENCE_SUBMIT_OUTCOME: "maiba_audience_submit_outcome",
      MAIBA_AUDIENCE_SUBMIT_OUTCOME_SUCCESS:
        "maiba_audience_submit_outcome_success",
      MAIBA_AUDIENCE_EDIT_ROW_OPENED: "maiba_audience_edit_row_opened",
      MAIBA_AUDIENCE_EDIT_WARNING_SHOWN: "maiba_audience_edit_warning_shown",
      MAIBA_AUDIENCE_EDIT_FIX_CLICKED: "maiba_audience_edit_fix_clicked",
      MAIBA_AUDIENCE_EDIT_MODAL_SAVED: "maiba_audience_edit_modal_saved",
      LLM_BUDGET_EXPLANATION_IMPRESSION: "llm_budget_explanation_impression",
      LLM_BUDGET_EXPLANATION_SUBMIT_OUTCOME_SUCCESS:
        "llm_budget_explanation_submit_outcome_success",
      MAIBA_COPILOT_ENTRY_POINT_IMPRESSION:
        "maiba_copilot_entry_point_impression",
      MAIBA_COPILOT_ENTRY_POINT_CLICK: "maiba_copilot_entry_point_click",
      MAIBA_COPILOT_ENTRY_POINT_MENU_CLICK:
        "maiba_copilot_entry_point_menu_click",
      MAIBA_COPILOT_APPLY_CLICKED: "maiba_copilot_apply_clicked",
      MAIBA_COPILOT_APPLY_OUTCOME: "maiba_copilot_apply_outcome",
      MAIBA_COPILOT_UNDO_CLICKED: "maiba_copilot_undo_clicked",
      MAIBA_COPILOT_SUBMIT_OUTCOME: "maiba_copilot_submit_outcome",
      MAIBA_COPILOT_SUBMIT_ATTEMPT: "maiba_copilot_submit_attempt",
      MAIBA_COPILOT_SUBMIT_SUCCESS: "maiba_copilot_submit_success",
      MAIBA_COPILOT_GATE_DECISION: "maiba_copilot_gate_decision",
      MAIBA_COPILOT_CONVERSATION_INITIATED:
        "maiba_copilot_conversation_initiated",
      MAIBA_COPILOT_APPLY_SUCCESS: "maiba_copilot_apply_success",
      MAIBA_COPILOT_APPLY_ERROR: "maiba_copilot_apply_error",
      MAIBA_COPILOT_APPLY_RENDERED: "maiba_copilot_apply_rendered",
      MAIBA_COPILOT_CONVERSATION_ACKNOWLEDGED:
        "maiba_copilot_conversation_acknowledged",
      MAIBA_COPILOT_CONVERSATION_FAILED: "maiba_copilot_conversation_failed",
      MAIBA_COPILOT_ENTRY_POINT_PROMPT_LAUNCHED:
        "maiba_copilot_entry_point_prompt_launched",
      MAIBA_COPILOT_APPLY_DISMISSED: "maiba_copilot_apply_dismissed",
      MAIBA_COPILOT_ENTRY_VISIBLE: "maiba_copilot_entry_visible",
      MAIBA_COPILOT_SEND_CONTEXT: "maiba_copilot_send_context",
      MAIBA_COPILOT_SUBMIT_TERMINAL: "maiba_copilot_submit_terminal",
      PROACTIVE_RESULTS_DELIVERY_SCHEDULED:
        "proactive_results_delivery_scheduled",
      PROACTIVE_RESULTS_DELIVERY_SKIPPED_NOT_OPTED_IN:
        "proactive_results_delivery_skipped_not_opted_in",
      SGC_OPTIMIZATION_SCHEDULED: "sgc_optimization_scheduled",
      SGC_OPTIMIZATION_RUN: "sgc_optimization_run",
      SGC_OPTIMIZATION_SUCCESS: "sgc_optimization_success",
      SGC_OPTIMIZATION_FAILED: "sgc_optimization_failed",
      SGC_OPTIMIZATION_RETRY: "sgc_optimization_retry",
      SGC_TOGGLE_IMPRESSION: "sgc_toggle_impression",
      SGC_TOGGLE_INTERACTION: "sgc_toggle_interaction",
      SGC_TOGGLE_MOUNT: "sgc_toggle_mount",
      SGC_STICKY_SEED_APPLIED: "sgc_sticky_seed_applied",
      SGC_CARD_IMPRESSION: "sgc_card_impression",
      SGC_CARD_DISMISS_CLICK: "sgc_card_dismiss_click",
      SGC_CARD_DISMISS_VIA_TOGGLE: "sgc_card_dismiss_via_toggle",
      PROACTIVE_MESSAGE_SENT: "proactive_message_sent",
      PROACTIVE_PIPELINE_ELIGIBLE: "proactive_pipeline_eligible",
      PROACTIVE_PIPELINE_FETCH: "proactive_pipeline_fetch",
      GENAI_TRANSPARENCY_IMPRESSION: "genai_transparency_impression",
      GENAI_TRANSPARENCY_SELF_DISCLOSURE_ELIGIBLE:
        "genai_transparency_self_disclosure_eligible",
      GENAI_TRANSPARENCY_TARGETING_GEOLOCATION:
        "genai_transparency_targeting_geolocation",
      GENAI_TRANSPARENCY_TOGGLE_OPT_IN: "genai_transparency_toggle_opt_in",
      GENAI_TRANSPARENCY_TOGGLE_OPT_OUT: "genai_transparency_toggle_opt_out",
      GENAI_TRANSPARENCY_SELF_DISCLOSURE_TOGGLE:
        "genai_transparency_self_disclosure_toggle",
      SAPR_PAUSE_DIALOG_IMPRESSION: "sapr_pause_dialog_impression",
      SAPR_PAUSE_DIALOG_KEEP_RUNNING: "sapr_pause_dialog_keep_running",
      SAPR_PAUSE_DIALOG_PAUSE_CONFIRMED: "sapr_pause_dialog_pause_confirmed",
      SAPR_VIEW_RESULTS_IMPRESSION: "sapr_view_results_impression",
      CO_PV_PE_WITH_SABR: "co_pv_pe_with_sabr",
      FBLITE_BOOST_UNAVAILABLE_CREATE_AD_IMPRESSION:
        "fblite_boost_unavailable_create_ad_impression",
      FBLITE_BOOST_UNAVAILABLE_CREATE_AD_CLICK:
        "fblite_boost_unavailable_create_ad_click",
      FBLITE_BCP_ENTER_FLOW_CLICK: "fblite_bcp_enter_flow_click",
      AD_LIMITS_REMOVED_NOTICE_IMPRESSION:
        "ad_limits_removed_notice_impression",
      AD_LIMITS_REMOVED_NOTICE_DISMISS: "ad_limits_removed_notice_dismiss",
      AD_LIMITS_REMOVED_NOTICE_OK_CLICK: "ad_limits_removed_notice_ok_click",
      GENAI_TEXT_TO_AUDIENCE_SHEET_OPEN: "genai_text_to_audience_sheet_open",
      GENAI_TEXT_TO_AUDIENCE_DESCRIPTION_STARTED:
        "genai_text_to_audience_description_started",
      GENAI_TEXT_TO_AUDIENCE_GENERATE_CLICK:
        "genai_text_to_audience_generate_click",
      GENAI_TEXT_TO_AUDIENCE_GENERATE_SUCCESS:
        "genai_text_to_audience_generate_success",
      GENAI_TEXT_TO_AUDIENCE_GENERATE_FAILURE:
        "genai_text_to_audience_generate_failure",
      GENAI_TEXT_TO_AUDIENCE_SAVE_CLICK: "genai_text_to_audience_save_click",
      GENAI_TEXT_TO_AUDIENCE_SAVE_SUCCESS:
        "genai_text_to_audience_save_success",
      GENAI_TEXT_TO_AUDIENCE_SAVE_FAILURE:
        "genai_text_to_audience_save_failure",
      GENAI_TEXT_TO_AUDIENCE_EDIT_CLICK: "genai_text_to_audience_edit_click",
      GENAI_TEXT_TO_AUDIENCE_GO_BACK_CLICK:
        "genai_text_to_audience_go_back_click",
      GENAI_TEXT_TO_AUDIENCE_CREATE_MANUALLY_CLICK:
        "genai_text_to_audience_create_manually_click",
      GENAI_TEXT_TO_AUDIENCE_DISMISS: "genai_text_to_audience_dismiss",
      LISTEN_NOW_EXPOSURE: "listen_now_exposure",
      LISTEN_NOW_TRIGGER_DETECTED: "listen_now_trigger_detected",
      LISTEN_NOW_CTA: "listen_now_cta",
      LISTEN_NOW_GOAL_CHANGE: "listen_now_goal_change",
      LISTEN_NOW_CAPTION_PREFILL: "listen_now_caption_prefill",
      LISTEN_NOW_PHRASE_PROMPT: "listen_now_phrase_prompt",
      LISTEN_NOW_SMART_LINK_TIP: "listen_now_smart_link_tip",
      LISTEN_NOW_BUTTON_SECTION: "listen_now_button_section",
    });
    i.default = e;
  },
  66,
);
