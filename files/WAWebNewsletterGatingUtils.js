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
        "channels_directory_search_debounce_ms",
      );
    }
    function N() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_filter_out_subscribed_in_directory_null_state",
      );
    }
    function M() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_directory_categories_enabled",
      );
    }
    function w(e) {
      return (
        M() &&
        !o("WAWebNewsletterDirectoryCategoryUtils").isSpecialEventsCategory(
          e,
        ) &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_directory_flat_categories_list_enabled",
        )
      );
    }
    function A() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_search_category_icons_enabled",
      );
    }
    function F() {
      return o("WAWebABProps").getABPropConfigValue(
        "directory_categories_display_newsletters_per_category_limit",
      );
    }
    function O() {
      return (
        M() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_directory_categories_logging_enabled",
        )
      );
    }
    function B() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_forward_logging_v2_enabled",
      );
    }
    function W() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_to_channel_forwarding_logging_enabled",
      );
    }
    function q() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_forward_to_chat_v2_message_navigation_enabled",
      );
    }
    function U() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled();
    }
    function V() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_forward_bottom_button_enabled",
      );
    }
    function H() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_forward_counter_infra_enabled",
      );
    }
    function G() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_forward_counter_bump_own_channel_updates_fowards",
      );
    }
    function z() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_forward_counter_bump_forwards_to_self",
      );
    }
    function j() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_forward_counter_bump_second_order_forwards",
      );
    }
    var K = 10;
    function Q() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_hide_news_url_preview",
      );
    }
    function X() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_max_messages_batch_pull",
      );
    }
    function Y() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_recommended_v3_ui_limit",
      );
    }
    function J() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_share_link_logging_enabled",
      );
    }
    function Z() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "web_channel_qr_code_enabled",
      );
    }
    function ee() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_web_embedding_enabled",
      );
    }
    function te(e) {
      return (
        e != null &&
        !o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(e) &&
        o("WAWebNewsletterCommonGatingUtils").isChannelsFtsEnabled()
      );
    }
    function ne(e) {
      return e == null ||
        e.inviteCode == null ||
        o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(e) ||
        !e.iAmAdminOrOwner()
        ? !1
        : ee();
    }
    function re(e) {
      return (
        e === o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Owner ||
        e === o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Admin
      );
    }
    function oe() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_send_album_enabled",
      );
    }
    function ae() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_thread_newer_posts_catch_up_enabled",
      );
    }
    function ie() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_unread_divider_like_chats_enabled",
      );
    }
    function le() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_proactive_message_gap_handling_enabled",
      );
    }
    function se() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_ptt_receiver_enabled",
      );
    }
    function ue() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_ptt_logging_enabled",
      );
    }
    function ce() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_ptv_forwarding_enabled",
      );
    }
    function de() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_ptv_forwarding_to_status_enabled",
      );
    }
    function me() {
      return o("WAWebABProps").getABPropConfigValue(
        "channel_ptt_status_card_enabled",
      );
    }
    function pe() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_poll_voter_list_enabled",
      );
    }
    function _e() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_poll_forwarding_enabled",
      );
    }
    function fe() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_quiz_shuffle_options_sender_mode",
      );
    }
    function ge() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_quiz_option_reshuffle_enabled",
      );
    }
    function he() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sticker_pack_forwarded_attribution_ui_enabled",
      );
    }
    function ye() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_audio_files_receiver_enabled",
      );
    }
    function Ce() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_audio_files_sender_enabled",
      );
    }
    function be() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_audio_files_sender_waveform_enabled",
      );
    }
    function ve() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_audio_files_display_waveform_enabled",
      );
    }
    function Se() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_status_updates_consumption_enabled",
      );
    }
    function Re() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_quick_share_to_status_ui_enabled",
      );
    }
    function Le() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_forward_to_my_status_web_enabled",
      );
    }
    function Ee() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_post_status_card_web_enabled",
      );
    }
    function ke() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_albums_v2_forwarding_to_status_enabled",
      );
    }
    function Ie() {
      return (
        Ee() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_post_status_video_card_web_enabled",
        )
      );
    }
    function Te() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_reply_enabled",
      );
    }
    function De() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_reply_receiver_enabled",
      );
    }
    function xe() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_channels_follow_offline_fail_fast_enabled",
      );
    }
    function $e() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "similar_channels_in_thread_on_follow_enabled",
      );
    }
    function Pe() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "similar_channels_in_channel_details_enabled",
      );
    }
    function Ne() {
      return o("WAWebABProps").getABPropConfigValue(
        "similar_channels_min_limit",
      );
    }
    function Me() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_qpl_logging",
      );
    }
    function we(e) {
      var t = o("WAWebStateUtils").unproxy(e),
        n = t.newsletterMetadata;
      return n != null &&
        o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(n)
        ? !1
        : o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
            "channels_updates_tab_swipe_actions_enabled",
          );
    }
    function Ae(e) {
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
    function Fe() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_producer_insights_hide_deltas",
      );
    }
    function Oe() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_fetch_and_log_capabilities",
      );
    }
    function Be() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_vpv_logging_enabled",
      );
    }
    function We() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_views_vpv_definition_enabled",
      );
    }
    function qe() {
      return Be();
    }
    function Ue() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_view_counts_vpv_logging_enabled",
      );
    }
    function Ve() {
      return Ue();
    }
    function He(e) {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        e,
      );
    }
    function Ge() {
      return He("wamo_sub_process_message_kill_switch");
    }
    function ze() {
      return He("wamo_sub_messages_supported");
    }
    function je() {
      return He("wamo_sub_consumer_enabled_v2");
    }
    function Ke() {
      return He("wamo_sub_admin_enabled_v2");
    }
    function Qe() {
      return je() || Ke();
    }
    function Xe() {
      return He("wamo_sub_logging_enabled_v2");
    }
    function Ye() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_album_v2_receiving_enabled",
      );
    }
    function Je() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_album_sender_enabled",
      );
    }
    function Ze(e) {
      return e
        ? o("WAWebABProps").getABPropConfigValue(
            "album_v2_min_items_to_send_album_with_caption",
          )
        : o("WAWebABProps").getABPropConfigValue(
            "album_v2_min_items_to_send_as_album_enabled",
          );
    }
    function et() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletters_video_playback_wabba_logging_enabled",
      );
    }
    function tt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_video_play_logging_enabled",
      );
    }
    function nt() {
      return r("gkx")("13983") && r("gkx")("20694");
    }
    function rt() {
      return r("qex")._("174") === !0;
    }
    function ot() {
      return (
        Me() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_open_qpl_improvements_enabled",
        )
      );
    }
    function at() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_open_qpl_user_rid_logging_enabled",
      );
    }
    function it() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "newsletter_rcat_field_generating_enabled",
      );
    }
    function lt() {
      return o("WAWebABProps").getABPropConfigValue(
        "channels_creation_entrypoint_in_directory_enabled",
      );
    }
    function st() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_invite_contacts_to_follow_consumer_enabled",
      );
    }
    function ut() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_invite_contacts_to_follow_producer_enabled",
      );
    }
    function ct() {
      return (
        st() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_invite_contacts_to_follow_receiver_logging_enabled",
        )
      );
    }
    function dt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_invite_contacts_to_follow_receiver_invalid_message_drop_endabled",
      );
    }
    function mt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_follower_invite_creation_modal_enabled",
      );
    }
    var pt = 64;
    function _t() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_enforcement_logging_enabled",
      );
    }
    function ft() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "dsa_26_receiver_enabled",
      );
    }
    function gt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "dsa_26_sender_enabled",
      );
    }
    function ht() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sgi_receiver_enabled",
      );
    }
    function yt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sgi_sender_enabled",
      );
    }
    function Ct() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sgi_ui_label_enabled",
      );
    }
    function bt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_sgi_sender_self_disclosure_enabled",
      );
    }
    function vt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_scheduling_updates_receiver_enabled",
      );
    }
    function St() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_profiles_receiver_enabled",
      );
    }
    function Rt() {
      return (
        St() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_admin_profiles_id_only_resolution_enabled",
        )
      );
    }
    function Lt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_profiles_forwarding_to_chats_enabled",
      );
    }
    function Et() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channels_admin_profiles_forwarding_to_status_enabled",
      );
    }
    function kt() {
      return (
        Pt() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channel_status_admin_profile_receiver_enabled",
        )
      );
    }
    var It = null;
    function Tt() {
      var e = o("WAWebABPropsReadyState").waitForABPropConfigsReady();
      if (It != null && It.ready === e) return It.value;
      if (!o("WAWebABPropsReadyState").isABPropConfigsReady()) return !1;
      var t = o("WAWebABProps").getABPropConfigValue(
        "channels_chats_list_folder_enabled",
      );
      return ((It = { ready: e, value: t }), t);
    }
    function Dt() {
      return !o(
        "WAWebNewsletterChatsMigrationCapability",
      ).getPrimaryHasChannelsFolder() ||
        !o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() ||
        !xt()
        ? !1
        : Tt();
    }
    function xt() {
      return (
        !o("WAWebMobilePlatforms").isSMB() ||
        o("WAWebABProps").getABPropConfigValue("inbox_filters_smb_enabled")
      );
    }
    function $t() {
      return o(
        "WAWebNewsletterChatsMigrationCapability",
      ).getPrimaryHasChannelsFolder()
        ? Dt()
        : o(
            "WAWebNewsletterChatsMigrationCapability",
          ).getPrimaryHasMigratedNewsletterChats() &&
            o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled();
    }
    function Pt() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "channel_status_consumption",
      );
    }
    function Nt() {
      return (
        Pt() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channel_status_fetch_on_join_notification_enabled",
        )
      );
    }
    function Mt() {
      return (
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channel_status_deeplink_enabled",
        ) && Pt()
      );
    }
    function wt() {
      return (
        Pt() &&
        o("WAWebABProps").getABPropConfigValue(
          "channel_status_resharing_enabled",
        )
      );
    }
    function At() {
      return (
        Pt() &&
        o("WAWebABProps").getABPropConfigValue(
          "channel_status_viewer_forwarding_enabled",
        )
      );
    }
    function Ft(e) {
      return e == null
        ? !1
        : Ot(
            e.membershipType,
            o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(e),
            e.capabilities,
          );
    }
    function Ot(e, t, n) {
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
    function Bt() {
      return (
        o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channel_status_creation",
        ) && Oe()
      );
    }
    var Wt = n("$InternalEnum")({
      Disabled: 0,
      ProfileRing: 1,
      ThreadRing: 2,
      AllEntrypoints: 3,
    });
    function qt(e) {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "channels_status_consumption_entrypoints",
        ) >= e
      );
    }
    function Ut(e) {
      var t = Pt(),
        n = qt(e);
      return t && n;
    }
    function Vt() {
      return Ut(Wt.ProfileRing);
    }
    function Ht() {
      return Ut(Wt.ThreadRing);
    }
    function Gt() {
      return Ut(Wt.AllEntrypoints);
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
      (l.getNewsletterDirectorySearchDebounce = P),
      (l.isFilteringOutSubscribedNewslettersFromDirectoryListEnabled = N),
      (l.isNewsletterDirectoryCategoriesEnabled = M),
      (l.shouldUseFlatCategoriesList = w),
      (l.isNewsletterDirectoryCategoryIconsEnabled = A),
      (l.getDisplayNewsletterPerCategoryLimit = F),
      (l.isDirectoryCategoriesLoggingEnabled = O),
      (l.isNewsletterMessageForwardLoggingEnabled = B),
      (l.isNewsletterForwardToChannelLoggingEnabled = W),
      (l.isNavigationToForwardedNewsletterMessageEnabled = q),
      (l.isForwardToNewsletterEnabled = U),
      (l.isNewsletterForwardBottomButtonEnabled = V),
      (l.isNewsletterForwardCounterInfraEnabled = H),
      (l.isNewsletterForwardCounterBumpOwnChannelUpdatesForwardsEnabled = G),
      (l.isNewsletterForwardCounterBumpForwardsToSelfEnabled = z),
      (l.isNewsletterForwardCounterBumpSecondOrderForwardsEnabled = j),
      (l.NEWSLETTER_FORWARD_COUNTER_MAX_RETRIES = K),
      (l.isNewsletterHideNewsUrlPreviewEnabled = Q),
      (l.getMaxMsgCountFromServer = X),
      (l.getRecommendedUnitRowCount = Y),
      (l.isNewsletterLinkShareLoggingEnabled = J),
      (l.isNewsletterQRCodeEnabled = Z),
      (l.isChannelWebEmbeddingEnabled = ee),
      (l.isNewsletterSearchEnabled = te),
      (l.canEmbedNewsletterChannel = ne),
      (l.isNewsletterAdminContextCardEnabled = re),
      (l.isNewsletterMediaAlbumUploadEnabled = oe),
      (l.isNewerPostsCatchUpEnabled = ae),
      (l.isUnreadDividerLikeChatsEnabled = ie),
      (l.isProactiveGapFillingEnabled = le),
      (l.isNewsletterPTTReceivingEnabled = se),
      (l.isNewsletterPTTLoggingEnabled = ue),
      (l.isNewsletterPTVForwardingEnabled = ce),
      (l.isNewsletterPTVForwardingToStatusEnabled = de),
      (l.isNewsletterPTTStatusCardEnabled = me),
      (l.isNewsletterPollsVotersEnabled = pe),
      (l.isNewsletterPollForwardingEnabled = _e),
      (l.getQuizShuffleOptionsSenderMode = fe),
      (l.isQuizOptionReshuffleEnabled = ge),
      (l.isStickerPackForwardedAttributionEnabled = he),
      (l.isNewsletterAudioFileReceivingEnabled = ye),
      (l.isNewsletterAudioFileSendingEnabled = Ce),
      (l.isAudioFileWaveformSenderEnabled = be),
      (l.isAudioFileWaveformDisplayInNewslettersEnabled = ve),
      (l.isNewsletterLinksOnStatusConsumptionEnabled = Se),
      (l.isChannelsQuickShareToStatusEnabled = Re),
      (l.isChannelsForwardToMyStatusEnabled = Le),
      (l.isChannelsPostStatusCardEnabled = Ee),
      (l.isChannelsAlbumsForwardingToStatusEnabled = ke),
      (l.isChannelsPostStatusVideoCardEnabled = Ie),
      (l.isNewsletterSendingAdminRepliesEnabled = Te),
      (l.isNewsletterReceivingAdminRepliesEnabled = De),
      (l.isNewsletterFollowOfflineFailFastEnabled = xe),
      (l.isSimilarNewsletterInThreadEnabled = $e),
      (l.isSimilarNewsletterInInfoDrawersEnabled = Pe),
      (l.getSimilarNewslettersMinDisplayLimit = Ne),
      (l.isNewsletterQPLLoggingEnabled = Me),
      (l.isNewsletterContextMenuEnabled = we),
      (l.canFetchProducerInsights = Ae),
      (l.shouldHideProducerInsightsDeltas = Fe),
      (l.shouldFetchAndLogCapabilities = Oe),
      (l.isNewsletterVPVLoggingEnabled = Be),
      (l.isNewsletterViewsVPVDefinitionEnabled = We),
      (l.isNewsletterDiscoveryVisibilityLoggingEnabled = qe),
      (l.isChannelsViewCountsVPVLoggingEnabled = Ue),
      (l.isNewsletterVPVMessageVisibilityLoggingEnabled = Ve),
      (l.isWamoSubMessagesProcessingEnabled = Ge),
      (l.isWamoSubMessagesSupported = ze),
      (l.isWamoSubConsumerExperienceEnabled = je),
      (l.isWamoSubCreatorExperienceSupported = Ke),
      (l.isWamoSubExperienceEnabled = Qe),
      (l.isWamoSubLoggingEnabled = Xe),
      (l.isNewsletterAlbumsV2ReceiverEnabled = Ye),
      (l.isNewsletterAlbumsV2SenderEnabled = Je),
      (l.getNewsletterAlbumsV2MinItemsToSend = Ze),
      (l.isNewsletterVideoPlaybackLoggingEnabled = et),
      (l.isNewsletterVideoPlayLoggingEnabled = tt),
      (l.isChannelVideoDashPlaybackEnabled = nt),
      (l.isChannelVideoDashManifestAtClickEnabled = rt),
      (l.isNewsletterOpenQPLImprovementsEnabled = ot),
      (l.isNewsletterOpenQPLUserRidLoggingEnabled = at),
      (l.isRCATFieldGenerationEnabled = it),
      (l.getChannelCreationFromDirectoryMode = lt),
      (l.isChannelInviteContactsToFollowConsumerEnabled = st),
      (l.isChannelInviteContactsToFollowProducerEnabled = ut),
      (l.isChannelInviteContactsToFollowReceiverLoggingEnabled = ct),
      (l.isChannelInviteContactsToFollowInvalidDroppingEnabled = dt),
      (l.isChannelInviteContactsToFollowCreationModalEnabled = mt),
      (l.MAX_FOLLOWER_INVITES = pt),
      (l.isChannelEnforcementLoggingEnabled = _t),
      (l.isChannelDSA26ReceiverEnabled = ft),
      (l.isChannelDSA26SenderEnabled = gt),
      (l.isChannelSGIReceiverEnabled = ht),
      (l.isChannelSGISenderEnabled = yt),
      (l.isChannelSGIUiLabelEnabled = Ct),
      (l.isChannelSGISenderSelfDisclosureEnabled = bt),
      (l.isSchedulingUpdatesReceiverEnabled = vt),
      (l.isNewsletterAdminProfilesReceiverEnabled = St),
      (l.isNewsletterAdminProfilesIdOnlyResolutionEnabled = Rt),
      (l.isNewsletterAdminProfilesForwardingEnabled = Lt),
      (l.isNewsletterAdminProfilesForwardingToStatusEnabled = Et),
      (l.isNewsletterStatusAdminProfileReceiverEnabled = kt),
      (l.isChannelsFolderModeEnabled = Dt),
      (l.isChannelsInChatListEnabled = $t),
      (l.isNewsletterStatusReceiverEnabled = Pt),
      (l.isNewsletterStatusFetchOnJoinNotificationEnabled = Nt),
      (l.isNewsletterStatusDeeplinkEnabled = Mt),
      (l.isNewsletterStatusReshareEnabled = wt),
      (l.isNewsletterStatusForwardEnabled = At),
      (l.isNewsletterStatusCreationEnabled = Ft),
      (l.isNewsletterStatusCreationEnabledForValues = Ot),
      (l.shouldFetchNewsletterStatusCreationCapabilities = Bt),
      (l.isNewsletterStatusProfileRingEnabled = Vt),
      (l.isNewsletterStatusThreadRingEnabled = Ht),
      (l.isNewsletterStatusAllEntrypointsEnabled = Gt));
  },
  98,
);
