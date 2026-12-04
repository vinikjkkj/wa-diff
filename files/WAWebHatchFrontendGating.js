__d(
  "WAWebHatchFrontendGating",
  [
    "WAWebABProps",
    "WAWebBotGating",
    "WAWebBotUtils",
    "WAWebHatchGating",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchMinPrimaryVersions",
    "WAWebHatchUrl",
    "WAWebLocalStorage",
    "WAWebMobilePlatforms",
    "WAWebMuseCtaLinkOverride",
    "WAWebMuseDefaultAssistantVariant",
    "WAWebMuseDefaultAssistantVariantSource",
    "WAWebPrimaryFeaturesModel",
    "WAWebPrimaryVersionGating",
    "WAWebTPPdfViewerGatingUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        o("WAWebBotUtils").isHatchBot(e) && !o("WAWebMobilePlatforms").isSMB()
      );
    }
    function s() {
      return o("WAWebHatchGating").isHatchIntegrationEnabledForPrimaryFeature({
        primaryAiHatchIntegrationEnabled: o("WAWebPrimaryFeaturesModel")
          .PrimaryFeatures.aiHatchIntegrationEnabled,
      });
    }
    function u() {
      return (
        o("WAWebTPPdfViewerGatingUtils").isWebTPPdfViewerEnabledForMimeType(
          "application/pdf",
        ) && r("gkx")("5244")
      );
    }
    function c() {
      return K({
        abProp: "ai_hatch_approval_history_enabled",
        primaryFeature: "ai_hatch_approval_history_enabled",
      });
    }
    function d() {
      return K({
        abProp: "ai_hatch_approval_notification_enabled",
        primaryFeature: "ai_hatch_approval_notification_enabled",
      });
    }
    function m() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        K({
          abProp: "ai_hatch_connectors_enabled",
          primaryFeature: "ai_hatch_connectors_enabled",
        })
      );
    }
    async function p() {
      if (!m()) return !1;
      var e = await r(
        "WAWebHatchLinkedStatusManager",
      ).fetchConfirmedLinkedStatusStateIfUnknown();
      return e === "linked";
    }
    function _() {
      return (
        m() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_connectors_new_ui_enabled",
        )
      );
    }
    function f() {
      return K({
        abProp: "ai_hatch_response_ux_parity_enabled",
        primaryFeature: "ai_hatch_response_ux_parity_enabled",
      });
    }
    var g = "hatch-peer-invite-in-chat";
    function h() {
      return (
        f() &&
        !b() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_peer_pairing_card_enabled",
        )
      );
    }
    function y() {
      return (
        h() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_peer_connections_send_enabled",
        )
      );
    }
    function C() {
      return (
        h() &&
        o("WAWebABProps").getABPropConfigValue("ai_muse_group_activity_enabled")
      );
    }
    function b() {
      try {
        return (
          (r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(g)) === "off"
        );
      } catch (e) {
        return !1;
      }
    }
    function v() {
      return K({
        abProp: "ai_hatch_vm_capability_sync_enabled",
        primaryFeature: "ai_hatch_vm_capability_sync_enabled",
      });
    }
    function S() {
      return K({ abProp: "ai_hatch_cvm_enabled" });
    }
    function R() {
      return K({
        abProp: "ai_hatch_hitl_booking_cards_enabled",
        primaryFeature: "ai_hatch_hitl_booking_cards_enabled",
      });
    }
    function L() {
      return K({
        abProp: "ai_hatch_hitl_flight_card_enabled",
        primaryFeature: "ai_hatch_hitl_flight_card_enabled",
      });
    }
    function E() {
      return K({ abProp: "ai_hatch_hitl_card_field_check_enabled" });
    }
    function k() {
      return K({
        abProp: "ai_hatch_ideas_enabled",
        primaryFeature: "ai_hatch_ideas_enabled",
      });
    }
    function I() {
      return K({
        abProp: "ai_hatch_identity_enabled",
        primaryFeature: "ai_hatch_identity_enabled",
      });
    }
    function T(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        K({
          abProp: "ai_hatch_browser_enabled",
          primaryFeature: "ai_hatch_browser_enabled",
        })
      );
    }
    function D(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        K({
          abProp: "ai_hatch_theme_enabled",
          primaryFeature: "ai_hatch_theme_enabled",
        })
      );
    }
    function x(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        K({
          abProp: "ai_hatch_avatar_working_video_enabled",
          primaryFeature: "ai_hatch_avatar_working_video_enabled",
        })
      );
    }
    function $() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        K({
          abProp: "ai_hatch_secure_credentials_enabled",
          primaryFeature: "ai_hatch_secure_credentials_enabled",
        })
      );
    }
    function P() {
      return (
        $() &&
        o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
          "ai_hatch_custom_connectors_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_custom_connectors_enabled",
        )
      );
    }
    function N() {
      return K({
        abProp: "ai_hatch_permission_enable",
        primaryFeature: "ai_hatch_permission_enable",
      });
    }
    function M() {
      return K({
        abProp: "ai_hatch_fab_large_size_enabled",
        primaryFeature: "ai_hatch_fab_large_size_enabled",
      });
    }
    function w() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        K({
          abProp: "ai_hatch_space_enabled",
          primaryFeature: "ai_hatch_space_enabled",
        })
      );
    }
    function A() {
      return K({
        abProp: "ai_hatch_media_enabled",
        primaryFeature: "ai_hatch_media_enabled",
      });
    }
    function F() {
      return K({
        abProp: "ai_hatch_revoke_enabled",
        primaryFeature: "ai_hatch_revoke_enabled",
      });
    }
    function O() {
      return K({
        abProp: "ai_hatch_data_controls_enabled",
        primaryFeature: "ai_hatch_data_controls_enabled",
      });
    }
    function B() {
      return (
        s() &&
        (o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
          "ai_hatch_in_app_subscriptions_enabled",
        ) ||
          o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
            "ai_hatch_manage_subscription_enabled",
          )) &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_in_app_subscriptions_enabled",
        )
      );
    }
    function W() {
      return (
        B() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_in_app_additional_tokens_enabled",
        )
      );
    }
    function q() {
      return K({
        abProp: "ai_hatch_scheduled_tasks_enabled",
        primaryFeature: "ai_hatch_scheduled_tasks_enabled",
      });
    }
    function U() {
      return K({
        abProp: "ai_hatch_activity_enabled",
        primaryFeature: "ai_hatch_activity_enabled",
      });
    }
    function V() {
      return U() && r("gkx")("16539");
    }
    function H() {
      return K({
        abProp: "ai_hatch_video_avatars_enabled",
        primaryFeature: "ai_hatch_video_avatars_enabled",
      });
    }
    function G() {
      var e = o(
        "WAWebMuseDefaultAssistantVariant",
      ).MuseDefaultAssistantVariant.cast(
        o(
          "WAWebMuseDefaultAssistantVariantSource",
        ).readMuseDefaultAssistantVariantSource(),
      );
      if (
        e !==
          o("WAWebMuseDefaultAssistantVariant").MuseDefaultAssistantVariant
            .MuseAfterLinking &&
        e !==
          o("WAWebMuseDefaultAssistantVariant").MuseDefaultAssistantVariant
            .MuseAlways
      )
        return !1;
      var t =
        r(
          "WAWebHatchLinkedStatusManager",
        ).getKnownConfirmedLinkedStatusState() === "linked";
      return !t &&
        e !==
          o("WAWebMuseDefaultAssistantVariant").MuseDefaultAssistantVariant
            .MuseAlways
        ? !1
        : o("WAWebBotGating").isBotShortcutEntryPointEnabled() &&
            (t ||
              (o("WAWebHatchUrl").getHatchJoinUrl() != null &&
                !o("WAWebMuseCtaLinkOverride").isTryMuseKillSwitchOn())) &&
            o("WAWebABProps").getABPropConfigValue("ai_hatch_fab_enabled") &&
            (t ||
              o("WAWebABProps").getABPropConfigValue(
                "ai_hatch_web_fab_sign_up_enabled",
              ));
    }
    function z() {
      if (
        o("WAWebMuseDefaultAssistantVariant").MuseDefaultAssistantVariant.cast(
          o(
            "WAWebMuseDefaultAssistantVariantSource",
          ).readMuseDefaultAssistantVariantSource(),
        ) !==
        o("WAWebMuseDefaultAssistantVariant").MuseDefaultAssistantVariant
          .MuseSeparate
      )
        return !1;
      var e =
        r(
          "WAWebHatchLinkedStatusManager",
        ).getKnownConfirmedLinkedStatusState() === "linked";
      return (
        o("WAWebBotGating").isBotShortcutEntryPointEnabled() &&
        (e ||
          (o("WAWebHatchUrl").getHatchJoinUrl() != null &&
            !o("WAWebMuseCtaLinkOverride").isTryMuseKillSwitchOn())) &&
        o("WAWebABProps").getABPropConfigValue("ai_hatch_fab_enabled") &&
        (e ||
          o("WAWebABProps").getABPropConfigValue(
            "ai_hatch_web_fab_sign_up_enabled",
          ))
      );
    }
    function j(e) {
      return e || !H()
        ? "static"
        : (function (e) {
            return e === 1
              ? "loop"
              : e === 2
                ? "once"
                : e === 3
                  ? "loopWithStatus"
                  : "static";
          })(
            o("WAWebABProps").getABPropConfigValue(
              "ai_hatch_fab_animation_variant",
            ),
          );
    }
    function K(e) {
      var t = e.abProp,
        n = e.primaryFeature;
      return (
        s() &&
        (n == null ||
          o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(n)) &&
        o("WAWebABProps").getABPropConfigValue(t)
      );
    }
    ((l.isConsumerHatchChat = e),
      (l.isHatchIntegrationEnabled = s),
      (l.isHatchPdfViewerEnabled = u),
      (l.isHatchApprovalHistoryEnabled = c),
      (l.isHatchApprovalNotificationEnabled = d),
      (l.isHatchConnectorsEnabled = m),
      (l.isHatchConnectorsEnabledForLoad = p),
      (l.isHatchConnectorsNewUiEnabled = _),
      (l.isHatchJarvisRendererEnabled = f),
      (l.isHatchPeerPairingCardEnabled = h),
      (l.isHatchPeerConnectionsSendEnabled = y),
      (l.isMuseAgentChatEnabled = C),
      (l.isHatchVmCapabilitySyncEnabled = v),
      (l.isHatchCvmEnabled = S),
      (l.isHatchBookingCardsEnabled = R),
      (l.isHatchFlightCardEnabled = L),
      (l.isHatchCardFieldCheckEnabled = E),
      (l.isHatchIdeasEnabled = k),
      (l.isHatchIdentityEnabled = I),
      (l.isHatchBrowserEnabled = T),
      (l.isHatchThemeEnabled = D),
      (l.isHatchAvatarWorkingVideoEnabled = x),
      (l.isHatchSecureCredentialsEnabled = $),
      (l.isHatchCustomConnectorsEnabled = P),
      (l.isHatchPermissionsEnabled = N),
      (l.isHatchFabLargeSizeEnabled = M),
      (l.isHatchSpaceEnabled = w),
      (l.isHatchMediaEnabled = A),
      (l.isHatchRevokeEnabled = F),
      (l.isHatchDataControlsEnabled = O),
      (l.isHatchManageSubscriptionEnabled = B),
      (l.isHatchAdditionalTokensEnabled = W),
      (l.isHatchScheduledTasksEnabled = q),
      (l.isHatchActivityEnabled = U),
      (l.isHatchGoalsEnabled = V),
      (l.isHatchVideoAvatarsEnabled = H),
      (l.isMuseNavBarEntryPointSelected = G),
      (l.isMuseDualNavBarEntryPointSelected = z),
      (l.getHatchNavBarAnimationMode = j));
  },
  98,
);
