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
      return z({
        abProp: "ai_hatch_approval_history_enabled",
        primaryFeature: "ai_hatch_approval_history_enabled",
      });
    }
    function d() {
      return z({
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
        z({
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
      return z({
        abProp: "ai_hatch_response_ux_parity_enabled",
        primaryFeature: "ai_hatch_response_ux_parity_enabled",
      });
    }
    var g = "hatch-peer-invite-in-chat";
    function h() {
      return (
        f() &&
        !C() &&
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
    function b() {
      return z({
        abProp: "ai_hatch_vm_capability_sync_enabled",
        primaryFeature: "ai_hatch_vm_capability_sync_enabled",
      });
    }
    function v() {
      return z({ abProp: "ai_hatch_cvm_enabled" });
    }
    function S() {
      return z({
        abProp: "ai_hatch_hitl_booking_cards_enabled",
        primaryFeature: "ai_hatch_hitl_booking_cards_enabled",
      });
    }
    function R() {
      return z({ abProp: "ai_hatch_hitl_card_field_check_enabled" });
    }
    function L() {
      return z({
        abProp: "ai_hatch_ideas_enabled",
        primaryFeature: "ai_hatch_ideas_enabled",
      });
    }
    function E() {
      return z({
        abProp: "ai_hatch_identity_enabled",
        primaryFeature: "ai_hatch_identity_enabled",
      });
    }
    function k(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        z({
          abProp: "ai_hatch_browser_enabled",
          primaryFeature: "ai_hatch_browser_enabled",
        })
      );
    }
    function I(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        z({
          abProp: "ai_hatch_theme_enabled",
          primaryFeature: "ai_hatch_theme_enabled",
        })
      );
    }
    function T(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        z({
          abProp: "ai_hatch_avatar_working_video_enabled",
          primaryFeature: "ai_hatch_avatar_working_video_enabled",
        })
      );
    }
    function D() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        z({
          abProp: "ai_hatch_secure_credentials_enabled",
          primaryFeature: "ai_hatch_secure_credentials_enabled",
        })
      );
    }
    function x() {
      return (
        D() &&
        o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
          "ai_hatch_custom_connectors_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_custom_connectors_enabled",
        )
      );
    }
    function $() {
      return z({
        abProp: "ai_hatch_permission_enable",
        primaryFeature: "ai_hatch_permission_enable",
      });
    }
    function P() {
      return z({
        abProp: "ai_hatch_fab_large_size_enabled",
        primaryFeature: "ai_hatch_fab_large_size_enabled",
      });
    }
    function N() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        z({
          abProp: "ai_hatch_space_enabled",
          primaryFeature: "ai_hatch_space_enabled",
        })
      );
    }
    function M() {
      return z({
        abProp: "ai_hatch_media_enabled",
        primaryFeature: "ai_hatch_media_enabled",
      });
    }
    function w() {
      return z({
        abProp: "ai_hatch_revoke_enabled",
        primaryFeature: "ai_hatch_revoke_enabled",
      });
    }
    function A() {
      return z({
        abProp: "ai_hatch_data_controls_enabled",
        primaryFeature: "ai_hatch_data_controls_enabled",
      });
    }
    function F() {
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
    function O() {
      return (
        F() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_in_app_additional_tokens_enabled",
        )
      );
    }
    function B() {
      return z({
        abProp: "ai_hatch_scheduled_tasks_enabled",
        primaryFeature: "ai_hatch_scheduled_tasks_enabled",
      });
    }
    function W() {
      return z({
        abProp: "ai_hatch_activity_enabled",
        primaryFeature: "ai_hatch_activity_enabled",
      });
    }
    function q() {
      return W() && r("gkx")("16539");
    }
    function U() {
      return z({
        abProp: "ai_hatch_video_avatars_enabled",
        primaryFeature: "ai_hatch_video_avatars_enabled",
      });
    }
    function V() {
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
    function H() {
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
    function G(e) {
      return e || !U()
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
    function z(e) {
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
      (l.isHatchVmCapabilitySyncEnabled = b),
      (l.isHatchCvmEnabled = v),
      (l.isHatchBookingCardsEnabled = S),
      (l.isHatchCardFieldCheckEnabled = R),
      (l.isHatchIdeasEnabled = L),
      (l.isHatchIdentityEnabled = E),
      (l.isHatchBrowserEnabled = k),
      (l.isHatchThemeEnabled = I),
      (l.isHatchAvatarWorkingVideoEnabled = T),
      (l.isHatchSecureCredentialsEnabled = D),
      (l.isHatchCustomConnectorsEnabled = x),
      (l.isHatchPermissionsEnabled = $),
      (l.isHatchFabLargeSizeEnabled = P),
      (l.isHatchSpaceEnabled = N),
      (l.isHatchMediaEnabled = M),
      (l.isHatchRevokeEnabled = w),
      (l.isHatchDataControlsEnabled = A),
      (l.isHatchManageSubscriptionEnabled = F),
      (l.isHatchAdditionalTokensEnabled = O),
      (l.isHatchScheduledTasksEnabled = B),
      (l.isHatchActivityEnabled = W),
      (l.isHatchGoalsEnabled = q),
      (l.isHatchVideoAvatarsEnabled = U),
      (l.isMuseNavBarEntryPointSelected = V),
      (l.isMuseDualNavBarEntryPointSelected = H),
      (l.getHatchNavBarAnimationMode = G));
  },
  98,
);
