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
      return ee({
        abProp: "ai_hatch_approval_history_enabled",
        primaryFeature: "ai_hatch_approval_history_enabled",
      });
    }
    function d() {
      return ee({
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
        ee({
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
      return ee({
        abProp: "ai_hatch_response_ux_parity_enabled",
        primaryFeature: "ai_hatch_response_ux_parity_enabled",
      });
    }
    function g() {
      return ee({
        abProp: "ai_hatch_shopping_enabled",
        primaryFeature: "ai_hatch_shopping_enabled",
      });
    }
    var h = "hatch-peer-invite-in-chat";
    function y() {
      return (
        f() &&
        !S() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_peer_pairing_card_enabled",
        )
      );
    }
    function C() {
      return (
        y() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_peer_connections_send_enabled",
        )
      );
    }
    function b() {
      return (
        C() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_connections_contacts_muse_status_enabled",
        )
      );
    }
    function v() {
      return (
        y() &&
        o("WAWebABProps").getABPropConfigValue("ai_muse_group_activity_enabled")
      );
    }
    function S() {
      try {
        return (
          (r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(h)) === "off"
        );
      } catch (e) {
        return !1;
      }
    }
    function R() {
      return ee({
        abProp: "ai_hatch_vm_capability_sync_enabled",
        primaryFeature: "ai_hatch_vm_capability_sync_enabled",
      });
    }
    function L() {
      return ee({ abProp: "ai_hatch_cvm_enabled" });
    }
    function E() {
      return ee({
        abProp: "ai_hatch_hitl_booking_cards_enabled",
        primaryFeature: "ai_hatch_hitl_booking_cards_enabled",
      });
    }
    function k() {
      return ee({
        abProp: "ai_hatch_hitl_flight_card_enabled",
        primaryFeature: "ai_hatch_hitl_flight_card_enabled",
      });
    }
    function I() {
      return ee({
        abProp: "ai_hatch_hitl_order_cards_enabled",
        primaryFeature: "ai_hatch_hitl_order_cards_enabled",
      });
    }
    function T() {
      return ee({
        abProp: "ai_hatch_hitl_reservation_card_enabled",
        primaryFeature: "ai_hatch_hitl_reservation_card_enabled",
      });
    }
    function D() {
      return ee({
        abProp: "ai_hatch_hitl_purchase_preapproval_card_enabled",
        primaryFeature: "ai_hatch_hitl_purchase_preapproval_card_enabled",
      });
    }
    function x() {
      return (
        s() &&
        o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
          "ai_hatch_hitl_purchase_preapproval_card_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_hitl_purchase_preapproval_card_enabled",
          { suppressExposure: !0 },
        )
      );
    }
    function $() {
      return ee({ abProp: "ai_hatch_hitl_card_field_check_enabled" });
    }
    function P() {
      return ee({
        abProp: "ai_hatch_ideas_enabled",
        primaryFeature: "ai_hatch_ideas_enabled",
      });
    }
    function N() {
      return ee({
        abProp: "ai_hatch_identity_enabled",
        primaryFeature: "ai_hatch_identity_enabled",
      });
    }
    function M(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        ee({
          abProp: "ai_hatch_browser_enabled",
          primaryFeature: "ai_hatch_browser_enabled",
        })
      );
    }
    function w(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        ee({
          abProp: "ai_hatch_theme_enabled",
          primaryFeature: "ai_hatch_theme_enabled",
        })
      );
    }
    function A(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        ee({
          abProp: "ai_hatch_avatar_working_video_enabled",
          primaryFeature: "ai_hatch_avatar_working_video_enabled",
        })
      );
    }
    function F() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        ee({
          abProp: "ai_hatch_secure_credentials_enabled",
          primaryFeature: "ai_hatch_secure_credentials_enabled",
        })
      );
    }
    function O() {
      return (
        F() &&
        o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
          "ai_hatch_custom_connectors_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_custom_connectors_enabled",
        )
      );
    }
    function B() {
      return ee({
        abProp: "ai_hatch_permission_enable",
        primaryFeature: "ai_hatch_permission_enable",
      });
    }
    function W() {
      return ee({
        abProp: "ai_hatch_fab_large_size_enabled",
        primaryFeature: "ai_hatch_fab_large_size_enabled",
      });
    }
    function q() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        ee({
          abProp: "ai_hatch_space_enabled",
          primaryFeature: "ai_hatch_space_enabled",
        })
      );
    }
    function U() {
      return ee({
        abProp: "ai_hatch_media_enabled",
        primaryFeature: "ai_hatch_media_enabled",
      });
    }
    function V() {
      return ee({
        abProp: "ai_hatch_revoke_enabled",
        primaryFeature: "ai_hatch_revoke_enabled",
      });
    }
    function H() {
      return ee({
        abProp: "ai_hatch_data_controls_enabled",
        primaryFeature: "ai_hatch_data_controls_enabled",
      });
    }
    function G() {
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
    function z() {
      return (
        G() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_in_app_additional_tokens_enabled",
        )
      );
    }
    function j() {
      return ee({
        abProp: "ai_hatch_scheduled_tasks_enabled",
        primaryFeature: "ai_hatch_scheduled_tasks_enabled",
      });
    }
    function K() {
      return ee({
        abProp: "ai_hatch_activity_enabled",
        primaryFeature: "ai_hatch_activity_enabled",
      });
    }
    function Q() {
      return K() && r("gkx")("16539");
    }
    function X() {
      return ee({
        abProp: "ai_hatch_video_avatars_enabled",
        primaryFeature: "ai_hatch_video_avatars_enabled",
      });
    }
    function Y() {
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
    function J() {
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
    function Z(e) {
      return e || !X()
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
    function ee(e) {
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
      (l.isHatchShoppingFeatureEnabled = g),
      (l.isHatchPeerPairingCardEnabled = y),
      (l.isHatchPeerConnectionsSendEnabled = C),
      (l.isHatchPeerContactMuseStatusEnabled = b),
      (l.isMuseAgentChatEnabled = v),
      (l.isHatchVmCapabilitySyncEnabled = R),
      (l.isHatchCvmEnabled = L),
      (l.isHatchBookingCardsEnabled = E),
      (l.isHatchFlightCardEnabled = k),
      (l.isHatchOrderCardsEnabled = I),
      (l.isHatchReservationCardEnabled = T),
      (l.isHatchPurchasePreapprovalCardEnabled = D),
      (l.isHatchPreapprovedPurchasesEnabled = x),
      (l.isHatchCardFieldCheckEnabled = $),
      (l.isHatchIdeasEnabled = P),
      (l.isHatchIdentityEnabled = N),
      (l.isHatchBrowserEnabled = M),
      (l.isHatchThemeEnabled = w),
      (l.isHatchAvatarWorkingVideoEnabled = A),
      (l.isHatchSecureCredentialsEnabled = F),
      (l.isHatchCustomConnectorsEnabled = O),
      (l.isHatchPermissionsEnabled = B),
      (l.isHatchFabLargeSizeEnabled = W),
      (l.isHatchSpaceEnabled = q),
      (l.isHatchMediaEnabled = U),
      (l.isHatchRevokeEnabled = V),
      (l.isHatchDataControlsEnabled = H),
      (l.isHatchManageSubscriptionEnabled = G),
      (l.isHatchAdditionalTokensEnabled = z),
      (l.isHatchScheduledTasksEnabled = j),
      (l.isHatchActivityEnabled = K),
      (l.isHatchGoalsEnabled = Q),
      (l.isHatchVideoAvatarsEnabled = X),
      (l.isMuseNavBarEntryPointSelected = Y),
      (l.isMuseDualNavBarEntryPointSelected = J),
      (l.getHatchNavBarAnimationMode = Z));
  },
  98,
);
