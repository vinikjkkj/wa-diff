__d(
  "WAWebNewsletterGatingUtils",
  [
    "$InternalEnum",
    "WAWebABProps",
    "WAWebABPropsReadyState",
    "WAWebCommonNewsletterEnums",
    "WAWebMobilePlatforms",
    "WAWebNewsletterChatsMigrationCapability",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterDirectoryCategoryUtils",
    "WAWebNewsletterMetadataGetters",
    "WAWebStateUtils",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({ Disabled: 0, NeedsUpgrade: 1, Enabled: 2 }),
      s = n("$InternalEnum")({
        Disabled: 0,
        EnabledAdminsOnly: 1,
        EnabledAdminsAndFollowers: 2,
        EnabledEveryone: 3,
      }),
      u = 5e3;
    function c() {
      return u;
    }
    function d() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "dsa_information_for_eu_only_enabled",
      );
    }
    function m() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "dsa_channels_report_unlawful_content_enabled",
      );
    }
    function p() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_osa_reporting_enabled",
      );
    }
    function _() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_uk_osa_enabled",
      );
    }
    function f() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_us_ncii_reporting_enabled",
      );
    }
    function g() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "dsa_21_channel_reporting_enabled",
      );
    }
    function h() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_questions_integrity_m1_enabled",
      );
    }
    function y() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_questions_search_enabled",
      );
    }
    function C() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_questions_responses_drawer_loading_shimmer_enabled",
      );
    }
    function b() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_enforcement_policy_education_enabled",
      );
    }
    function v() {
      return (
        b() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_in_app_policy_detail_enabled",
        )
      );
    }
    function S(e) {
      var t = !1;
      if (e == null) return !1;
      switch (e) {
        case o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Owner:
        case o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Admin:
          t =
            o("WAWebABProps").getABPropConfigValue(
              "channel_view_counts_enabled",
            ) >= s.EnabledAdminsOnly;
          break;
        case o("WAWebCommonNewsletterEnums").NewsletterMembershipType
          .Subscriber:
          t =
            o("WAWebABProps").getABPropConfigValue(
              "channel_view_counts_enabled",
            ) >= s.EnabledAdminsAndFollowers;
          break;
        case o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Guest:
          t =
            o("WAWebABProps").getABPropConfigValue(
              "channel_view_counts_enabled",
            ) === s.EnabledEveryone;
          break;
      }
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() && t;
    }
    function R() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_send_view_receipt_enabled",
      );
    }
    function L() {
      return (
        o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
        o("WAWebABProps").getABPropConfigValue("channels_creation_enabled") ===
          o("WAWebNewsletterCommonGatingUtils").NewsletterCompanionGating
            .Enabled
      );
    }
    function E(e) {
      var t;
      return (
        ((t = e.newsletterMetadata) == null
          ? void 0
          : t.reactionCodesSetting) ===
          o("WAWebCommonNewsletterEnums").NewsletterReactionCodesSetting.All &&
        k()
      );
    }
    function k() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_reactions_settings_enabled",
      );
    }
    function I() {
      return o("WAWebMobilePlatforms").isSMB()
        ? o("WAWebABProps").getABPropConfigValue(
            "newsletter_tos_notice_id_smb_web",
          )
        : o("WAWebABProps").getABPropConfigValue("newsletter_tos_notice_id");
    }
    function T() {
      return o("WAWebMobilePlatforms").isSMB()
        ? o("WAWebABProps").getABPropConfigValue(
            "newsletter_creation_tos_id_smb_web",
          )
        : o("WAWebABProps").getABPropConfigValue("newsletter_creation_tos_id");
    }
    function D() {
      return o("WAWebMobilePlatforms").isSMB()
        ? o("WAWebABProps").getABPropConfigValue(
            "newsletter_admin_invite_tos_id_smb_web",
          )
        : o("WAWebABProps").getABPropConfigValue(
            "newsletter_admin_invite_tos_id",
          );
    }
    function x() {
      return o("WAWebABProps").getABPropConfigValue(
        "newsletter_creation_nux_id",
      );
    }
    function $() {
      return (
        o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
        o("WAWebABProps").getABPropConfigValue("channels_directory_enabled") ===
          e.Enabled
      );
    }
    function P() {
      return o("WAWebABProps").getABPropConfigValue(
        "updates_tab_channels_show_recommendation_unit_enabled",
      );
    }
    function N() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_directory_search_debounce_ms",
      );
    }
    function M() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_filter_out_subscribed_in_directory_null_state",
      );
    }
    function w() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_directory_categories_enabled",
      );
    }
    function A(e) {
      return (
        w() &&
        !o("WAWebNewsletterDirectoryCategoryUtils").isSpecialEventsCategory(
          e,
        ) &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_directory_flat_categories_list_enabled",
        )
      );
    }
    function F() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_search_category_icons_enabled",
      );
    }
    function O() {
      return o("WAWebABProps").getABPropConfigValue(
        "directory_categories_display_newsletters_per_category_limit",
      );
    }
    function B() {
      return (
        w() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_directory_categories_logging_enabled",
        )
      );
    }
    function W() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_forward_logging_v2_enabled",
      );
    }
    function q() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_to_channel_forwarding_logging_enabled",
      );
    }
    function U() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_forward_to_chat_v2_message_navigation_enabled",
      );
    }
    function V() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled();
    }
    function H() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_forward_bottom_button_enabled",
      );
    }
    function G() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_forward_counter_infra_enabled",
      );
    }
    function z() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_forward_counter_bump_own_channel_updates_fowards",
      );
    }
    function j() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_forward_counter_bump_forwards_to_self",
      );
    }
    function K() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_forward_counter_bump_second_order_forwards",
      );
    }
    var Q = 10;
    function X() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_hide_news_url_preview",
      );
    }
    function Y() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_max_messages_batch_pull",
      );
    }
    function J() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_recommended_v3_ui_limit",
      );
    }
    function Z() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_share_link_logging_enabled",
      );
    }
    function ee() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "web_channel_qr_code_enabled",
      );
    }
    function te() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_web_embedding_enabled",
      );
    }
    function ne(e) {
      return (
        e != null &&
        !o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(e) &&
        o("WAWebNewsletterCommonGatingUtils").isChannelsFtsEnabled()
      );
    }
    function re(e) {
      return e == null ||
        e.inviteCode == null ||
        o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(e) ||
        !e.iAmAdminOrOwner()
        ? !1
        : te();
    }
    function oe(e) {
      return (
        e === o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Owner ||
        e === o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Admin
      );
    }
    function ae() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_send_album_enabled",
      );
    }
    function ie() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_thread_newer_posts_catch_up_enabled",
      );
    }
    function le() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_unread_divider_like_chats_enabled",
      );
    }
    function se() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_proactive_message_gap_handling_enabled",
      );
    }
    function ue() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_ptt_receiver_enabled",
      );
    }
    function ce() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_ptt_logging_enabled",
      );
    }
    function de() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_ptv_forwarding_enabled",
      );
    }
    function me() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_ptv_forwarding_to_status_enabled",
      );
    }
    function pe() {
      return o("WAWebABProps").getABPropConfigValue(
        "channel_ptt_status_card_enabled",
      );
    }
    function _e() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_poll_voter_list_enabled",
      );
    }
    function fe() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_poll_forwarding_enabled",
      );
    }
    function ge() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_quiz_shuffle_options_sender_mode",
      );
    }
    function he() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_quiz_option_reshuffle_enabled",
      );
    }
    function ye() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sticker_pack_forwarded_attribution_ui_enabled",
      );
    }
    function Ce() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_audio_files_receiver_enabled",
      );
    }
    function be() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_audio_files_sender_enabled",
      );
    }
    function ve() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_audio_files_sender_waveform_enabled",
      );
    }
    function Se() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_audio_files_display_waveform_enabled",
      );
    }
    function Re() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_status_updates_consumption_enabled",
      );
    }
    function Le() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_quick_share_to_status_ui_enabled",
      );
    }
    function Ee() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_forward_to_my_status_web_enabled",
      );
    }
    function ke() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_post_status_card_web_enabled",
      );
    }
    function Ie() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_albums_v2_forwarding_to_status_enabled",
      );
    }
    function Te() {
      return (
        ke() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_post_status_video_card_web_enabled",
        )
      );
    }
    function De() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_reply_enabled",
      );
    }
    function xe() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_reply_receiver_enabled",
      );
    }
    function $e() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_channels_follow_offline_fail_fast_enabled",
      );
    }
    function Pe() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "similar_channels_in_thread_on_follow_enabled",
      );
    }
    function Ne() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "similar_channels_in_channel_details_enabled",
      );
    }
    function Me() {
      return o("WAWebABProps").getABPropConfigValue(
        "similar_channels_min_limit",
      );
    }
    function we() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_qpl_logging",
      );
    }
    function Ae(e) {
      var t = o("WAWebStateUtils").unproxy(e),
        n = t.newsletterMetadata;
      return n != null &&
        o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(n)
        ? !1
        : o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
            "channels_updates_tab_swipe_actions_enabled",
          );
    }
    function Fe(e) {
      if (e == null) return !1;
      var t = o("WAWebStateUtils").unproxy(e),
        n = t.size;
      return (
        n >=
        o("WAWebABProps").getABPropConfigValue(
          "channels_producer_insights_min_followers",
        )
      );
    }
    function Oe() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_producer_insights_hide_deltas",
      );
    }
    function Be() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_fetch_and_log_capabilities",
      );
    }
    function We() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_vpv_logging_enabled",
      );
    }
    function qe() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_views_vpv_definition_enabled",
      );
    }
    function Ue() {
      return We();
    }
    function Ve() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_view_counts_vpv_logging_enabled",
      );
    }
    function He() {
      return Ve();
    }
    function Ge(e) {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        e,
      );
    }
    function ze() {
      return Ge("wamo_sub_process_message_kill_switch");
    }
    function je() {
      return Ge("wamo_sub_messages_supported");
    }
    function Ke() {
      return Ge("wamo_sub_consumer_enabled_v2");
    }
    function Qe() {
      return Ge("wamo_sub_admin_enabled_v2");
    }
    function Xe() {
      return Ke() || Qe();
    }
    function Ye() {
      return Ge("wamo_sub_logging_enabled_v2");
    }
    function Je() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_album_v2_receiving_enabled",
      );
    }
    function Ze() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_album_sender_enabled",
      );
    }
    function et(e) {
      return e
        ? o("WAWebABProps").getABPropConfigValue(
            "album_v2_min_items_to_send_album_with_caption",
          )
        : o("WAWebABProps").getABPropConfigValue(
            "album_v2_min_items_to_send_as_album_enabled",
          );
    }
    function tt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletters_video_playback_wabba_logging_enabled",
      );
    }
    function nt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_video_play_logging_enabled",
      );
    }
    function rt() {
      return r("gkx")("13983") && r("gkx")("20694");
    }
    function ot() {
      return r("qex")._("174") === !0;
    }
    function at() {
      return (
        we() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_open_qpl_improvements_enabled",
        )
      );
    }
    function it() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_open_qpl_user_rid_logging_enabled",
      );
    }
    function lt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_rcat_field_generating_enabled",
      );
    }
    function st() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_creation_entrypoint_in_directory_enabled",
      );
    }
    function ut() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_invite_contacts_to_follow_consumer_enabled",
      );
    }
    function ct() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_invite_contacts_to_follow_producer_enabled",
      );
    }
    function dt() {
      return (
        ut() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_invite_contacts_to_follow_receiver_logging_enabled",
        )
      );
    }
    function mt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_invite_contacts_to_follow_receiver_invalid_message_drop_endabled",
      );
    }
    function pt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_follower_invite_creation_modal_enabled",
      );
    }
    var _t = 64;
    function ft() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_enforcement_logging_enabled",
      );
    }
    function gt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "dsa_26_receiver_enabled",
      );
    }
    function ht() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "dsa_26_sender_enabled",
      );
    }
    function yt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sgi_receiver_enabled",
      );
    }
    function Ct() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sgi_sender_enabled",
      );
    }
    function bt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sgi_ui_label_enabled",
      );
    }
    function vt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sgi_sender_self_disclosure_enabled",
      );
    }
    function St() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_scheduling_updates_receiver_enabled",
      );
    }
    function Rt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_profiles_receiver_enabled",
      );
    }
    function Lt() {
      return (
        Rt() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_admin_profiles_id_only_resolution_enabled",
        )
      );
    }
    function Et() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_profiles_forwarding_to_chats_enabled",
      );
    }
    function kt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_profiles_forwarding_to_status_enabled",
      );
    }
    function It() {
      return (
        Nt() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channel_status_admin_profile_receiver_enabled",
        )
      );
    }
    var Tt = null;
    function Dt() {
      var e = o("WAWebABPropsReadyState").waitForABPropConfigsReady();
      if (Tt != null && Tt.ready === e) return Tt.value;
      if (!o("WAWebABPropsReadyState").isABPropConfigsReady()) return !1;
      var t = o("WAWebABProps").getABPropConfigValue(
        "channels_chats_list_folder_enabled",
      );
      return ((Tt = { ready: e, value: t }), t);
    }
    function xt() {
      return !o(
        "WAWebNewsletterChatsMigrationCapability",
      ).getPrimaryHasChannelsFolder() ||
        !o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() ||
        !$t()
        ? !1
        : Dt();
    }
    function $t() {
      return (
        !o("WAWebMobilePlatforms").isSMB() ||
        o("WAWebABProps").getABPropConfigValue("inbox_filters_smb_enabled")
      );
    }
    function Pt() {
      return o(
        "WAWebNewsletterChatsMigrationCapability",
      ).getPrimaryHasChannelsFolder()
        ? xt()
        : o(
            "WAWebNewsletterChatsMigrationCapability",
          ).getPrimaryHasMigratedNewsletterChats() &&
            o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled();
    }
    function Nt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_status_consumption",
      );
    }
    function Mt() {
      return (
        Nt() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channel_status_fetch_on_join_notification_enabled",
        )
      );
    }
    function wt() {
      return (
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channel_status_deeplink_enabled",
        ) && Nt()
      );
    }
    function At() {
      return (
        Nt() &&
        o("WAWebABProps").getABPropConfigValue(
          "channel_status_resharing_enabled",
        )
      );
    }
    function Ft() {
      return (
        Nt() &&
        o("WAWebABProps").getABPropConfigValue(
          "channel_status_viewer_forwarding_enabled",
        )
      );
    }
    function Ot(e) {
      return e == null
        ? !1
        : Bt(
            e.membershipType,
            o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(e),
            e.capabilities,
          );
    }
    function Bt(e, t, n) {
      var r;
      return !o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_status_creation",
      ) ||
        (e !== o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Admin &&
          e !==
            o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Owner) ||
        t
        ? !1
        : (r =
              n == null
                ? void 0
                : n.has(
                    o("WAWebCommonNewsletterEnums").NewsletterCapability
                      .CHANNEL_STATUS_PRODUCER,
                  )) != null
          ? r
          : !1;
    }
    function Wt() {
      return (
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channel_status_creation",
        ) && Be()
      );
    }
    var qt = n("$InternalEnum")({
      Disabled: 0,
      ProfileRing: 1,
      ThreadRing: 2,
      AllEntrypoints: 3,
    });
    function Ut(e) {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "channels_status_consumption_entrypoints",
        ) >= e
      );
    }
    function Vt(e) {
      var t = Nt(),
        n = Ut(e);
      return t && n;
    }
    function Ht() {
      return Vt(qt.ProfileRing);
    }
    function Gt() {
      return Vt(qt.ThreadRing);
    }
    function zt() {
      return Vt(qt.AllEntrypoints);
    }
    ((l.NewsletterABPropConfig = e),
      (l.getMaxSubscriberNumber = c),
      (l.isDSAEUOnlyNoticeEnabled = d),
      (l.isNewsletterReportUnlawfulContentEnabled = m),
      (l.isNewsletterAusOSAReportingEnabled = p),
      (l.isNewsletterUKOSAReportingEnabled = _),
      (l.isNewsletterUSNCIIReportingEnabled = f),
      (l.isDSA21ChannelReportingEnabled = g),
      (l.isNewsletterIntegrityQuestionsM1Enabled = h),
      (l.isNewsletterQuestionsSearchEnabled = y),
      (l.isNewsletterQuestionResponsesShimmerEnabled = C),
      (l.isNewsletterEnforcementPolicyEducationEnabled = b),
      (l.isNewsletterEnforcementPolicyBottomSheetEnabled = v),
      (l.isNewsletterViewCountEnabled = S),
      (l.isNewsletterViewCountSendEnabled = R),
      (l.isNewsletterCreationEnabled = L),
      (l.shouldShowAllReactionsForNewsletter = E),
      (l.isNewsletterReactionSettingsEnabled = k),
      (l.getNewsletterConsumerTos = I),
      (l.getNewsletterProducerTos = T),
      (l.getNewsletterAdminInviteTos = D),
      (l.getNewsletterProducerNux = x),
      (l.isNewsletterDirectoryEnabled = $),
      (l.isUpdatesTabChannelRecommendationsEnabled = P),
      (l.getNewsletterDirectorySearchDebounce = N),
      (l.isFilteringOutSubscribedNewslettersFromDirectoryListEnabled = M),
      (l.isNewsletterDirectoryCategoriesEnabled = w),
      (l.shouldUseFlatCategoriesList = A),
      (l.isNewsletterDirectoryCategoryIconsEnabled = F),
      (l.getDisplayNewsletterPerCategoryLimit = O),
      (l.isDirectoryCategoriesLoggingEnabled = B),
      (l.isNewsletterMessageForwardLoggingEnabled = W),
      (l.isNewsletterForwardToChannelLoggingEnabled = q),
      (l.isNavigationToForwardedNewsletterMessageEnabled = U),
      (l.isForwardToNewsletterEnabled = V),
      (l.isNewsletterForwardBottomButtonEnabled = H),
      (l.isNewsletterForwardCounterInfraEnabled = G),
      (l.isNewsletterForwardCounterBumpOwnChannelUpdatesForwardsEnabled = z),
      (l.isNewsletterForwardCounterBumpForwardsToSelfEnabled = j),
      (l.isNewsletterForwardCounterBumpSecondOrderForwardsEnabled = K),
      (l.NEWSLETTER_FORWARD_COUNTER_MAX_RETRIES = Q),
      (l.isNewsletterHideNewsUrlPreviewEnabled = X),
      (l.getMaxMsgCountFromServer = Y),
      (l.getRecommendedUnitRowCount = J),
      (l.isNewsletterLinkShareLoggingEnabled = Z),
      (l.isNewsletterQRCodeEnabled = ee),
      (l.isChannelWebEmbeddingEnabled = te),
      (l.isNewsletterSearchEnabled = ne),
      (l.canEmbedNewsletterChannel = re),
      (l.isNewsletterAdminContextCardEnabled = oe),
      (l.isNewsletterMediaAlbumUploadEnabled = ae),
      (l.isNewerPostsCatchUpEnabled = ie),
      (l.isUnreadDividerLikeChatsEnabled = le),
      (l.isProactiveGapFillingEnabled = se),
      (l.isNewsletterPTTReceivingEnabled = ue),
      (l.isNewsletterPTTLoggingEnabled = ce),
      (l.isNewsletterPTVForwardingEnabled = de),
      (l.isNewsletterPTVForwardingToStatusEnabled = me),
      (l.isNewsletterPTTStatusCardEnabled = pe),
      (l.isNewsletterPollsVotersEnabled = _e),
      (l.isNewsletterPollForwardingEnabled = fe),
      (l.getQuizShuffleOptionsSenderMode = ge),
      (l.isQuizOptionReshuffleEnabled = he),
      (l.isStickerPackForwardedAttributionEnabled = ye),
      (l.isNewsletterAudioFileReceivingEnabled = Ce),
      (l.isNewsletterAudioFileSendingEnabled = be),
      (l.isAudioFileWaveformSenderEnabled = ve),
      (l.isAudioFileWaveformDisplayInNewslettersEnabled = Se),
      (l.isNewsletterLinksOnStatusConsumptionEnabled = Re),
      (l.isChannelsQuickShareToStatusEnabled = Le),
      (l.isChannelsForwardToMyStatusEnabled = Ee),
      (l.isChannelsPostStatusCardEnabled = ke),
      (l.isChannelsAlbumsForwardingToStatusEnabled = Ie),
      (l.isChannelsPostStatusVideoCardEnabled = Te),
      (l.isNewsletterSendingAdminRepliesEnabled = De),
      (l.isNewsletterReceivingAdminRepliesEnabled = xe),
      (l.isNewsletterFollowOfflineFailFastEnabled = $e),
      (l.isSimilarNewsletterInThreadEnabled = Pe),
      (l.isSimilarNewsletterInInfoDrawersEnabled = Ne),
      (l.getSimilarNewslettersMinDisplayLimit = Me),
      (l.isNewsletterQPLLoggingEnabled = we),
      (l.isNewsletterContextMenuEnabled = Ae),
      (l.canFetchProducerInsights = Fe),
      (l.shouldHideProducerInsightsDeltas = Oe),
      (l.shouldFetchAndLogCapabilities = Be),
      (l.isNewsletterVPVLoggingEnabled = We),
      (l.isNewsletterViewsVPVDefinitionEnabled = qe),
      (l.isNewsletterDiscoveryVisibilityLoggingEnabled = Ue),
      (l.isChannelsViewCountsVPVLoggingEnabled = Ve),
      (l.isNewsletterVPVMessageVisibilityLoggingEnabled = He),
      (l.isWamoSubMessagesProcessingEnabled = ze),
      (l.isWamoSubMessagesSupported = je),
      (l.isWamoSubConsumerExperienceEnabled = Ke),
      (l.isWamoSubCreatorExperienceSupported = Qe),
      (l.isWamoSubExperienceEnabled = Xe),
      (l.isWamoSubLoggingEnabled = Ye),
      (l.isNewsletterAlbumsV2ReceiverEnabled = Je),
      (l.isNewsletterAlbumsV2SenderEnabled = Ze),
      (l.getNewsletterAlbumsV2MinItemsToSend = et),
      (l.isNewsletterVideoPlaybackLoggingEnabled = tt),
      (l.isNewsletterVideoPlayLoggingEnabled = nt),
      (l.isChannelVideoDashPlaybackEnabled = rt),
      (l.isChannelVideoDashManifestAtClickEnabled = ot),
      (l.isNewsletterOpenQPLImprovementsEnabled = at),
      (l.isNewsletterOpenQPLUserRidLoggingEnabled = it),
      (l.isRCATFieldGenerationEnabled = lt),
      (l.getChannelCreationFromDirectoryMode = st),
      (l.isChannelInviteContactsToFollowConsumerEnabled = ut),
      (l.isChannelInviteContactsToFollowProducerEnabled = ct),
      (l.isChannelInviteContactsToFollowReceiverLoggingEnabled = dt),
      (l.isChannelInviteContactsToFollowInvalidDroppingEnabled = mt),
      (l.isChannelInviteContactsToFollowCreationModalEnabled = pt),
      (l.MAX_FOLLOWER_INVITES = _t),
      (l.isChannelEnforcementLoggingEnabled = ft),
      (l.isChannelDSA26ReceiverEnabled = gt),
      (l.isChannelDSA26SenderEnabled = ht),
      (l.isChannelSGIReceiverEnabled = yt),
      (l.isChannelSGISenderEnabled = Ct),
      (l.isChannelSGIUiLabelEnabled = bt),
      (l.isChannelSGISenderSelfDisclosureEnabled = vt),
      (l.isSchedulingUpdatesReceiverEnabled = St),
      (l.isNewsletterAdminProfilesReceiverEnabled = Rt),
      (l.isNewsletterAdminProfilesIdOnlyResolutionEnabled = Lt),
      (l.isNewsletterAdminProfilesForwardingEnabled = Et),
      (l.isNewsletterAdminProfilesForwardingToStatusEnabled = kt),
      (l.isNewsletterStatusAdminProfileReceiverEnabled = It),
      (l.isChannelsFolderModeEnabled = xt),
      (l.isChannelsInChatListEnabled = Pt),
      (l.isNewsletterStatusReceiverEnabled = Nt),
      (l.isNewsletterStatusFetchOnJoinNotificationEnabled = Mt),
      (l.isNewsletterStatusDeeplinkEnabled = wt),
      (l.isNewsletterStatusReshareEnabled = At),
      (l.isNewsletterStatusForwardEnabled = Ft),
      (l.isNewsletterStatusCreationEnabled = Ot),
      (l.isNewsletterStatusCreationEnabledForValues = Bt),
      (l.shouldFetchNewsletterStatusCreationCapabilities = Wt),
      (l.isNewsletterStatusProfileRingEnabled = Ht),
      (l.isNewsletterStatusThreadRingEnabled = Gt),
      (l.isNewsletterStatusAllEntrypointsEnabled = zt));
  },
  98,
);
