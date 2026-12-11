__d(
  "BillingWizardQEConfig",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = { defaultValue: !1, launched: !1 },
      l = { defaultValue: !0, launched: !1 },
      s = {
        ads_agency_verification: { params: { is_sdc_default: e } },
        ads_br_cc_prepay_targeting_universe: {
          params: { enable_prepay_cc: e },
        },
        ads_cvco_nfc_tap: {
          params: { enable_nfc_tap: e },
          type: "PAYMENT_ACCOUNT",
        },
        ads_lpm_ant_alipay_cn: { params: { recurring_enabled: e } },
        ads_lpm_ant_alipay_hk: { params: { recurring_enabled: e } },
        ads_lpm_ant_dana_id: { params: { recurring_enabled: e } },
        ads_lpm_ant_gcash_ph: { params: { recurring_enabled: e } },
        ads_lpm_ant_kakaopay_kr: { params: { recurring_enabled: e } },
        ads_lpm_ant_maya_ph: { params: { recurring_enabled: e } },
        ads_lpm_ant_tng_my: { params: { recurring_enabled: e } },
        ads_lpm_ant_toss_kr: { params: { recurring_enabled: e } },
        ads_lpm_ant_truemoney_th: { params: { recurring_enabled: e } },
        ads_lpm_razorpay_upi: { params: { recurring_enabled: e } },
        ama_user_fq: { params: { enabled: e } },
        ama4a_trusted_device_key_registration: {
          params: { trusted_device_key_registration_enabled: e },
        },
        ama4a_trusted_device_signal_add_card: {
          params: { add_card_trusted_device_signal_enabled: e },
        },
        ama4a_trusted_device_signal_add_card_logging: {
          params: { logging_param: l },
        },
        ama4a_trusted_device_signal_add_fund: {
          params: { add_card_trusted_device_signal_enabled: e },
        },
        ama4a_trusted_device_signal_pay_now: {
          params: { pay_now_trusted_device_signal_enabled: e },
        },
        amaios_trusted_device_key_registration: {
          params: { trusted_device_key_registration_enabled: e },
        },
        amaios_trusted_device_signal_add_card: {
          params: { add_card_trusted_device_signal_enabled: e },
        },
        amaios_trusted_device_signal_add_card_logging: {
          params: { logging_param: l },
        },
        amaios_trusted_device_signal_add_fund: {
          params: { add_card_trusted_device_signal_enabled: e },
        },
        amaios_trusted_device_signal_pay_now: {
          params: { pay_now_trusted_device_signal_enabled: e },
        },
        amaios_trusted_device_signal_pay_now_logging: {
          params: { logging_param: l },
        },
        asl_first_time_user_setup: {
          params: { show_warning: e },
          type: "PAYMENT_ACCOUNT",
        },
        async_add_funds: {
          params: { allow_add_after_screen: e },
          type: "PAYMENT_ACCOUNT",
        },
        attempt_to_fix_stale_wizard_queries_univser: { params: { enabled: e } },
        auto_reload_v3: { params: { enable_v3: e }, type: "PAYMENT_ACCOUNT" },
        balance_and_funds_state: {
          params: { show_improvements: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_add_cc_form_frontier_pattern_integrations__logging: {
          params: { dummy_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_add_funds_provider_id_fallback: {
          params: { enable_fallback: e },
        },
        billing_add_pm_ranking: {
          params: { should_rank: e, should_rank_all: e, should_show_badge: e },
        },
        billing_add_pm_ranking__logging: {
          params: { dummy_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_auto_reload_failed_v2__logging: {
          params: { dummy_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_auto_reload_suggested_amounts: {
          params: { enable_v2: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_autoreload_to_autorefill: {
          params: { show_auto_refill: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_aware_onboarding: {
          params: { in_option_1: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_card_type_not_supported_banner: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_country_currency_redesign_h2_2025_v2: {
          params: { use_new_redesign: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_currency_localization: {
          params: { show_localized_currency: e },
        },
        billing_cvco_verification_ux_redesign_h226: {
          params: { enable_new_ux: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_fixathon_2026h2_10_1: {
          params: { enable_h2_fixathon_10_1_flow: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_fixathon_2026h2_9_1: {
          params: { enable_h2_fixathon_9_1_flow: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_iap_default_payment_amount_universe: {
          params: { show_correct_amounts: e },
        },
        billing_india_init_screen_v2: {
          params: { show_updated_content_india: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_india_native_otp_issuer_logo: {
          params: { enable_redesign: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_india_seb_disable_cc: {
          params: { disable_cc: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_india_translation_imprv_q2_26: {
          params: { use_new_content: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_lpm_success_screen: {
          params: { hide_unloadgurad_v1: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_momo_recurring_2025: { params: { recurring_enabled: e } },
        billing_native_otp_input_polish_h126: {
          params: { enable_input_polish: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_next_best_actions_latency: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_pay_now_partial_payment_warning_v1: {
          params: {
            route_failed_payment_to_add_credential: e,
            show_partial_payment_warning: e,
          },
          type: "PAYMENT_ACCOUNT",
        },
        billing_pay_now_redesign_and_overpayments: {
          params: { allow_overpayments: e, redesigned_wizard: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_pm_ranking_expansion: { params: { should_rank: e } },
        billing_prepay_unsupported_card_inline_warning: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_preventable_errors: {
          params: {
            enable_add_funds_range_parity: e,
            enable_billing_permission_gate: e,
            enable_card_limit_precheck: e,
            enable_card_save_ptt_fix: e,
            enable_card_save_sca_fix: e,
            enable_card_save_tax_country_fix: e,
            enable_direct_debit_blik_fixes: e,
            enable_expired_card_precheck: e,
            enable_prepay_aware_bin_check: e,
            enable_unusable_pm_precheck: e,
          },
          type: "PAYMENT_ACCOUNT",
        },
        billing_react_native_android_instagram_xmds_migration: {
          params: { xmds_enabled: e },
        },
        billing_react_native_excluded_country_xmds_migration: {
          params: { xmds_enabled: e },
        },
        billing_react_native_fb_iap_xmds_migration: {
          params: { xmds_enabled: e },
        },
        billing_react_native_instagram_xmds_migration: {
          params: { xmds_enabled: e },
        },
        billing_react_native_xmds_migration: { params: { xmds_enabled: e } },
        billing_react_xmds_migration_add_pm_msite: {
          params: { xmds_enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_react_xmds_migration_add_pm_web: {
          params: { xmds_enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_save_momo_universe_logging: {
          params: { dummy_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_upi_2025: {
          params: {
            app_select_with_qr: e,
            direct_upi_b3p: e,
            is_checkbox_nested: e,
            is_checkbox_new_row: e,
            recurring_enabled: e,
          },
        },
        billing_upi_pending_payment_h225: {
          params: { show_pending_payment: e },
        },
        billing_upi_recurring_2025: { params: { recurring_enabled: e } },
        billing_usability_fixes_h12025: {
          params: { hide_title: e },
          type: "PAYMENT_ACCOUNT",
        },
        billing_wizard_alr_for_failed_payment: {
          params: { enabled: l },
          type: "USER_ACCOUNT",
        },
        bns_credential_sharing: {
          params: { share_credential: e },
          type: "BUSINESS_ID",
        },
        bns_credential_sharing_l4: {
          params: { share_credential: e },
          type: "PAYMENT_ACCOUNT",
        },
        brazil_billing_pmt_unknown_card_type_allow: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        ce_ux_account_transitions_logging: {
          params: { dummy_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        ce_ux_postpay_upsell_h2_2025_logging: {
          params: { dummy_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        content_string_replacement_experiments: {
          params: { enable: e },
          type: "PAYMENT_ACCOUNT",
        },
        credential_sharing_v3_hbt_dummy_universe: {
          params: { share_credential: e },
          type: "BUSINESS_ID",
        },
        credit_card_sharing_metapay_to_ads_billing: { params: { enabled: e } },
        cvv_less_routing_for_payu_india_v1: {
          params: { cvv_less_for_payu_india_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        cvv_less_routing_for_razorpay_india_v1: {
          params: { cvv_less_for_razorpay_india_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        direct_debit_bundle: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        direct_debit_upsell: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        fi_cvco_sdc_fixes_v2: {
          params: { enable_fixes: e },
          type: "PAYMENT_ACCOUNT",
        },
        fi_risk_prevent_sdc_fallback: {
          params: {
            block_sdc_step_up_and_frictionless: e,
            block_sdc_step_up_only: e,
          },
          type: "PAYMENT_ACCOUNT",
        },
        guided_experience_exit_overlay: {
          params: { enable_exit_overlay: e, enable_exit_overlay_prepay: e },
        },
        guided_experience_exit_overlay_lpm: {
          params: { enable_exit_overlay: e, enable_notify_admin: e },
        },
        guidedexperience: { params: { enable_error_recovery: e } },
        guidedexperience_error_optimization_catch_all: {
          params: { enable_error_recovery: e },
        },
        h2_2026_train5_noharm_business_id_universe: {
          params: { enabled: e },
          type: "BUSINESS_ID",
        },
        iap_location_info_optimization_fb: {
          params: { on_iap_location_info_optimization_fb: e },
        },
        iap_location_info_optimization_ig: {
          params: { on_iap_location_info_optimization_ig: e },
        },
        ig_app_deprecate_bpat_for_billing_wizards_universe: {
          params: { use_x_universe_delegation: e },
          type: "PAYMENT_ACCOUNT",
        },
        ig_boost_add_funds_verified_card_retry_ad_account: {
          params: { should_ignore_stale_risk_info: e },
          type: "PAYMENT_ACCOUNT",
        },
        ig_fb_shared_iap_us_steering_rollout: {
          params: { is_steering_enabled_with_friction: e },
        },
        increase_min_account_spending_limit: { params: { enabled: e } },
        jit_funding_source_v2_sorter: {
          params: { use_card_scores: e },
          type: "PAYMENT_ACCOUNT",
        },
        l5_credential_sharing: {
          params: { enable_l5_cc_as_backup_ui_improvement: e },
          type: "PAYMENT_ACCOUNT",
        },
        l5_credential_sharing_high_cas: {
          params: { enable_l5_cc_as_backup_ui_improvement_high_cas: e },
          type: "PAYMENT_ACCOUNT",
        },
        lwi_subscription_mvp_universe: {
          params: { subscription_enable: e },
          type: "PAYMENT_ACCOUNT",
        },
        maiba_ama_home_notif_card: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        maiba_dora_notifications: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        maiba_dora_notifications_mobile: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        maiba_failed_payment_auto_open_believe_web: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        maiba_failed_payment_auto_open_mobile: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        maiba_failed_payment_auto_open_web: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        maiba_pay_now_copilot_modal: {
          params: { modal_cta_enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        maiba_payment_risk_wizard_support: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        mba_credential_sharing: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        mft_usability_business_admin: {
          params: { hide_finance_admin_ux: e },
          type: "BUSINESS_ID",
        },
        native_fpx_improvement: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        notify_admin: { params: { enable_notify_admin: e } },
        one_click_auto_reload_in_add_funds_shipping: {
          params: { dummy_param: e },
        },
        pill_amount_selection: { params: { use_updated_pills: e } },
        pill_amount_selection_v1_logging: { params: { dummy_param_v2: e } },
        pill_nux_prediction: {
          params: { enable_nux_pills: e },
          type: "PAYMENT_ACCOUNT",
        },
        premutation_native_lpm: {
          params: { enabled: e },
          type: "PAYMENT_ACCOUNT",
        },
        save_add_funds_combined_india__logging: { params: { dummy_param: e } },
        save_and_add_funds_combined_global: { params: { enable: e } },
        seb_ux_updates_h1_26: {
          params: { enable_ux_improvements: e },
          type: "PAYMENT_ACCOUNT",
        },
        secure_billing_nux_support_h1_2026: {
          params: { enable_nux_support: { defaultValue: !1, launched: !1 } },
          type: "PAYMENT_ACCOUNT",
        },
        suggest_alternate_amt: { params: { is_enabled: e } },
        suggest_alternate_amt_logging: { params: { dummy_param: e } },
        sync_cvco_stepup__logging: {
          params: { dummy_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        sync_cvco_stepup_add_funds: {
          params: { use_cvco_inflow_stepup: e },
          type: "PAYMENT_ACCOUNT",
        },
        test_billing_gk_exposure_logging_dummy_qe: {
          params: { dummy_param: e },
          type: "PAYMENT_ACCOUNT",
        },
        trustly_sepa_bacs: { params: { use_trustly: e } },
        unblock_low_future_spend_advertiser_preauth: { params: { enabled: l } },
        unblock_low_future_spend_advertiser_preauth_global: {
          params: { is_enabled: l },
        },
        upsell_migrated_biz_card: {
          params: { inline_upsell_l5: e },
          type: "BUSINESS_ID",
        },
        usability_flow107_t213933791: {
          params: { update_default: e },
          type: "PAYMENT_ACCOUNT",
        },
        use_trustly_without_balance_check_eu: { params: { use_trustly: e } },
        wa_billing_profile_prefill_h2_2026: {
          params: { prefill_mode: { defaultValue: 0, launched: !1 } },
          type: "BUSINESS_ID",
        },
        wa_paidm_credential_sharing: {
          params: { inline: e },
          type: "BUSINESS_ID",
        },
      };
    i.BillingWizardQEConfig = s;
  },
  66,
);
