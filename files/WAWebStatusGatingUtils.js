__d(
  "WAWebStatusGatingUtils",
  ["MetaConfig", "WAWebABProps", "WAWebNewsletterCommonGatingUtils"],
  function (t, n, r, o, a, i, l) {
    var e = [
        "\uD83D\uDE0D",
        "\uD83D\uDE02",
        "\uD83D\uDE2E",
        "\uD83D\uDE22",
        "\uD83D\uDE4F",
        "\uD83D\uDC4F",
        "\uD83C\uDF89",
        "\uD83D\uDCAF",
      ],
      s = new Set([
        "\uD83D\uDE0D",
        "\uD83D\uDE02",
        "\uD83D\uDE2E",
        "\uD83D\uDE22",
        "\uD83D\uDE4F",
        "\uD83D\uDC4F",
        "\uD83C\uDF89",
        "\uD83D\uDCAF",
        "\uD83D\uDC4D",
        "\u2764",
        "\uD83D\uDE0A",
        "\uD83E\uDD70",
        "\uD83E\uDD29",
        "\uD83D\uDC9A",
        "\uD83E\uDD23",
        "\uD83D\uDE06",
        "\uD83D\uDD25",
        "\uD83D\uDE4C",
        "\uD83E\uDD73",
        "\uD83D\uDE2D",
        "\uD83D\uDE14",
        "\uD83E\uDD7A",
        "\uD83D\uDE32",
        "\uD83E\uDD2F",
        "\uD83D\uDE21",
        "\uD83D\uDE24",
      ]);
    function u() {
      try {
        var t = JSON.parse(
            o("WAWebABProps").getABPropConfigValue("status_reaction_emojis"),
          ),
          n = t
            .map(function (e) {
              return String.fromCodePoint(e);
            })
            .filter(function (e) {
              return s.has(e);
            });
        return n.length === 0 ? e : n;
      } catch (t) {
        return e;
      }
    }
    function c() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_status_likes_send_v2_enabled",
      );
    }
    function d() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_group_status_likes_send_enabled",
      );
    }
    function m() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_status_likes_poster_counter_enabled",
      );
    }
    function p() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "web_channel_status_likes_sending_enabled",
      );
    }
    function _() {
      return o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
        "web_channel_status_likes_sending_enabled_no_exposure",
      );
    }
    function f() {
      return o("WAWebABProps").getABPropConfigValue("status_mentions_receiver");
    }
    function g() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_enable_mention_message",
      );
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_pog_id_rotation_window_days",
      );
    }
    function y() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_viewer_side_poster_identifiers_enabled",
      );
    }
    function C() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_viewer_action_psa_link_click_logging_enabled",
      );
    }
    function b() {
      return o("WAWebABProps").getABPropConfigValue(
        "waweb_status_close_friends_viewer_side_enabled",
      );
    }
    function v() {
      return o("WAWebABProps").getABPropConfigValue(
        "waweb_status_close_friends_poster_side_enabled",
      );
    }
    function S() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_resharer_flow_enabled",
      );
    }
    function R() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_notify_broadcast_addressing_enabled",
      );
    }
    var L = 5;
    function E() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_e2ee_send_over_status_stanza",
      );
    }
    function k() {
      return E() && I();
    }
    function I() {
      return o("WAWebABProps").getABPropConfigValue("web_status_send_via_smax");
    }
    function T() {
      return o("WAWebABProps").getABPropConfigValue("web_status_recv_via_smax");
    }
    function D() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_batched_status_sending_enabled",
      );
    }
    function x() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_player_avatar_status_creation_entrypoint",
      );
    }
    function $() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_full_my_status_header_is_posting_entrypoint_enabled",
      );
    }
    function P() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_chain_new_at_end",
      );
    }
    function N() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_status_chain_unseen_min_pog",
      );
    }
    function M() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_chaining_from_my_status",
      );
    }
    function w() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_chain_from_my_interaction_limit",
      );
    }
    function A() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_chain_from_chatlist",
      );
    }
    function F() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_status_drag_and_drop_enabled",
      );
    }
    function O() {
      return r("MetaConfig")._("756");
    }
    function B() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_companion_read_sync_fix_enabled",
      );
    }
    function W() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_companion_read_sync_fix_enabled",
        { suppressExposure: !0 },
      );
    }
    function q() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_unread_dot_prefetch",
      );
    }
    function U() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_unread_dot_prefetch",
        { suppressExposure: !0 },
      );
    }
    function V() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_list_prefetch_depth",
      );
    }
    function H() {
      return G() > 0;
    }
    function G() {
      return 0;
    }
    function z() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_hover_prefetch",
      );
    }
    function j() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_hover_prefetch_dwell_ms",
      );
    }
    function K() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_status_bad_ux_logging_parity_enabled",
      );
    }
    function Q() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_status_composer_quick_replies_enabled",
      );
    }
    function X() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_viewer_header_gradient_darker_enabled",
      );
    }
    function Y() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_viewer_header_gradient_darker_alpha",
      );
    }
    function J() {
      return ne(1);
    }
    function Z() {
      return ne(2);
    }
    function ee() {
      return ne(3);
    }
    function te() {
      return ne(4);
    }
    function ne(e) {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_status_viewer_refresh_level",
        ) >= e
      );
    }
    function re() {
      return o("WAWebABProps").getABPropConfigValue(
        "status_vpv_entrypoint_surface_logging_enabled",
      );
    }
    ((l.statusQuickReplyEmojis = u),
      (l.isStatusLikesSendEnabled = c),
      (l.isGroupStatusLikesSendEnabled = d),
      (l.isStatusLikesPosterCounterEnabled = m),
      (l.isChannelStatusLikesSendEnabled = p),
      (l.isChannelStatusLikesSendEnabledNoExposure = _),
      (l.isStatusPrivateMentionsReceiveEnabled = f),
      (l.isStatusMentionMessageEnabled = g),
      (l.statusPogIdRotationWindowDays = h),
      (l.isStatusViewerSidePosterIdentifiersEnabled = y),
      (l.isStatusViewerActionPsaLinkClickLoggingEnabled = C),
      (l.isStatusCloseFriendsViewerSideEnabled = b),
      (l.isStatusCloseFriendsPosterSideEnabled = v),
      (l.isStatusReshareViewerFlowEnabled = S),
      (l.isStatusNotifyBroadcastAddressingEnabled = R),
      (l.STATUS_RESHARING_VIEWER_DEGSEP_LIMIT = L),
      (l.isStatusStanzaSendEnabled = E),
      (l.isStatusPublishViaSmaxEnabled = k),
      (l.isStatusDeliverViaSmaxEnabled = T),
      (l.isBatchedStatusSendingEnabled = D),
      (l.isStatusPlayerAvatarStatusCreationEntrypointEnabled = x),
      (l.isFullMyStatusHeaderPostingEntrypointEnabled = $),
      (l.isStatusAddUnseenAtEndEnabled = P),
      (l.statusChainUnseenMinPog = N),
      (l.isChainingFromMyStatusEnabled = M),
      (l.getStatusChainFromMyInteractionLimit = w),
      (l.isChainFromChatListEnabled = A),
      (l.isStatusFileDropEnabled = F),
      (l.isStatusTextDiscardDialogEnabled = O),
      (l.isStatusCompanionReadSyncEnabled = B),
      (l.isStatusCompanionReadSyncEnabledWithoutExposure = W),
      (l.isStatusUnreadDotPrefetchEnabled = q),
      (l.isStatusUnreadDotPrefetchEnabledWithoutExposure = U),
      (l.getStatusListPrefetchDepth = V),
      (l.isStatusListOpenPrefetchEnabled = H),
      (l.getStatusListOpenPrefetchDepth = G),
      (l.isStatusHoverPrefetchEnabled = z),
      (l.getStatusHoverPrefetchDwellMs = j),
      (l.isStatusBadUxLoggingParityEnabled = K),
      (l.isStatusComposerQuickRepliesEnabled = Q),
      (l.isStatusViewerHeaderGradientDarkerEnabled = X),
      (l.getStatusViewerHeaderGradientDarkerAlpha = Y),
      (l.isStatusViewerRefreshM1Enabled = J),
      (l.isStatusViewerRefreshM2Enabled = Z),
      (l.isStatusViewerRefreshM3Enabled = ee),
      (l.isStatusViewerRefreshM4Enabled = te),
      (l.isStatusVpvEntrypointSurfaceLoggingEnabled = re));
  },
  98,
);
