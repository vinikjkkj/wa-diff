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
      return ae({
        abProp: "ai_hatch_approval_history_enabled",
        primaryFeature: "ai_hatch_approval_history_enabled",
      });
    }
    function d() {
      return ae({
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
        ae({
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
      return ae({
        abProp: "ai_hatch_response_ux_parity_enabled",
        primaryFeature: "ai_hatch_response_ux_parity_enabled",
      });
    }
    function g() {
      return (
        f() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_upi_payment_card_web_enabled",
        )
      );
    }
    function h() {
      return ae({
        abProp: "ai_hatch_shopping_enabled",
        primaryFeature: "ai_hatch_shopping_enabled",
      });
    }
    var y = "hatch-peer-invite-in-chat";
    function C() {
      return (
        f() &&
        !L() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_peer_pairing_card_enabled",
        )
      );
    }
    function b() {
      return (
        C() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_peer_connections_send_enabled",
        )
      );
    }
    function v() {
      return (
        b() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_connections_contacts_muse_status_enabled",
        )
      );
    }
    function S() {
      return (
        C() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_connections_conversation_history_files_enabled",
        )
      );
    }
    function R() {
      return (
        C() &&
        o("WAWebABProps").getABPropConfigValue("ai_muse_group_activity_enabled")
      );
    }
    function L() {
      try {
        return (
          (r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(y)) === "off"
        );
      } catch (e) {
        return !1;
      }
    }
    function E() {
      return ae({
        abProp: "ai_hatch_vm_capability_sync_enabled",
        primaryFeature: "ai_hatch_vm_capability_sync_enabled",
      });
    }
    function k() {
      return ae({ abProp: "ai_hatch_cvm_enabled" });
    }
    function I() {
      return ae({ abProp: "ai_hatch_forwarding_html_enabled" });
    }
    function T() {
      return (
        I() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_html_viewer_forward_action_enabled",
        )
      );
    }
    function D() {
      return r("gkx")("16000");
    }
    function x() {
      return ae({
        abProp: "ai_hatch_hitl_booking_cards_enabled",
        primaryFeature: "ai_hatch_hitl_booking_cards_enabled",
      });
    }
    function $() {
      return ae({
        abProp: "ai_hatch_hitl_flight_card_enabled",
        primaryFeature: "ai_hatch_hitl_flight_card_enabled",
      });
    }
    function P() {
      return ae({
        abProp: "ai_hatch_hitl_order_cards_enabled",
        primaryFeature: "ai_hatch_hitl_order_cards_enabled",
      });
    }
    function N() {
      return ae({
        abProp: "ai_hatch_hitl_reservation_card_enabled",
        primaryFeature: "ai_hatch_hitl_reservation_card_enabled",
      });
    }
    function M() {
      return ae({
        abProp: "ai_hatch_hitl_purchase_preapproval_card_enabled",
        primaryFeature: "ai_hatch_hitl_purchase_preapproval_card_enabled",
      });
    }
    function w() {
      return ae({
        abProp: "ai_hatch_hitl_purchase_preapproval_card_enabled",
        primaryFeature: "ai_hatch_hitl_purchase_preapproval_card_enabled",
      });
    }
    function A() {
      return ae({ abProp: "ai_hatch_hitl_card_field_check_enabled" });
    }
    function F() {
      return ae({
        abProp: "ai_hatch_ideas_enabled",
        primaryFeature: "ai_hatch_ideas_enabled",
      });
    }
    function O() {
      return ae({
        abProp: "ai_hatch_identity_enabled",
        primaryFeature: "ai_hatch_identity_enabled",
      });
    }
    function B(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        ae({
          abProp: "ai_hatch_browser_enabled",
          primaryFeature: "ai_hatch_browser_enabled",
        })
      );
    }
    function W(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        ae({
          abProp: "ai_hatch_theme_enabled",
          primaryFeature: "ai_hatch_theme_enabled",
        })
      );
    }
    function q(e) {
      return (
        e != null &&
        o("WAWebBotUtils").isHatchBot(e) &&
        ae({
          abProp: "ai_hatch_avatar_working_video_enabled",
          primaryFeature: "ai_hatch_avatar_working_video_enabled",
        })
      );
    }
    function U() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        ae({
          abProp: "ai_hatch_secure_credentials_enabled",
          primaryFeature: "ai_hatch_secure_credentials_enabled",
        })
      );
    }
    function V() {
      return (
        U() &&
        o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
          "ai_hatch_custom_connectors_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_custom_connectors_enabled",
        )
      );
    }
    function H() {
      return ae({
        abProp: "ai_hatch_permission_enable",
        primaryFeature: "ai_hatch_permission_enable",
      });
    }
    function G() {
      return ae({
        abProp: "ai_hatch_fab_large_size_enabled",
        primaryFeature: "ai_hatch_fab_large_size_enabled",
      });
    }
    function z() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        ae({
          abProp: "ai_hatch_space_enabled",
          primaryFeature: "ai_hatch_space_enabled",
        })
      );
    }
    function j() {
      return ae({
        abProp: "ai_hatch_media_enabled",
        primaryFeature: "ai_hatch_media_enabled",
      });
    }
    function K() {
      return ae({
        abProp: "ai_hatch_revoke_enabled",
        primaryFeature: "ai_hatch_revoke_enabled",
      });
    }
    function Q() {
      return ae({
        abProp: "ai_hatch_data_controls_enabled",
        primaryFeature: "ai_hatch_data_controls_enabled",
      });
    }
    function X() {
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
    function Y() {
      return (
        X() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_in_app_additional_tokens_enabled",
        )
      );
    }
    function J() {
      return ae({
        abProp: "ai_hatch_scheduled_tasks_enabled",
        primaryFeature: "ai_hatch_scheduled_tasks_enabled",
      });
    }
    function Z() {
      return ae({
        abProp: "ai_hatch_activity_enabled",
        primaryFeature: "ai_hatch_activity_enabled",
      });
    }
    function ee() {
      return Z() && r("gkx")("16539");
    }
    function te() {
      return ae({
        abProp: "ai_hatch_video_avatars_enabled",
        primaryFeature: "ai_hatch_video_avatars_enabled",
      });
    }
    function ne() {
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
    function re() {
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
    function oe(e) {
      return e || !te()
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
    function ae(e) {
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
      (l.isHatchUpiPaymentCardEnabled = g),
      (l.isHatchShoppingFeatureEnabled = h),
      (l.isHatchPeerPairingCardEnabled = C),
      (l.isHatchPeerConnectionsSendEnabled = b),
      (l.isHatchPeerContactMuseStatusEnabled = v),
      (l.isHatchConnectionHistoryFilesEnabled = S),
      (l.isMuseAgentChatEnabled = R),
      (l.isHatchVmCapabilitySyncEnabled = E),
      (l.isHatchCvmEnabled = k),
      (l.isHatchHtmlForwardingEnabled = I),
      (l.isHatchHtmlViewerForwardActionEnabled = T),
      (l.isHatchCvmVestaProtocolV3Enabled = D),
      (l.isHatchBookingCardsEnabled = x),
      (l.isHatchFlightCardEnabled = $),
      (l.isHatchOrderCardsEnabled = P),
      (l.isHatchReservationCardEnabled = N),
      (l.isHatchPurchasePreapprovalCardEnabled = M),
      (l.isHatchPreapprovedPurchasesEnabled = w),
      (l.isHatchCardFieldCheckEnabled = A),
      (l.isHatchIdeasEnabled = F),
      (l.isHatchIdentityEnabled = O),
      (l.isHatchBrowserEnabled = B),
      (l.isHatchThemeEnabled = W),
      (l.isHatchAvatarWorkingVideoEnabled = q),
      (l.isHatchSecureCredentialsEnabled = U),
      (l.isHatchCustomConnectorsEnabled = V),
      (l.isHatchPermissionsEnabled = H),
      (l.isHatchFabLargeSizeEnabled = G),
      (l.isHatchSpaceEnabled = z),
      (l.isHatchMediaEnabled = j),
      (l.isHatchRevokeEnabled = K),
      (l.isHatchDataControlsEnabled = Q),
      (l.isHatchManageSubscriptionEnabled = X),
      (l.isHatchAdditionalTokensEnabled = Y),
      (l.isHatchScheduledTasksEnabled = J),
      (l.isHatchActivityEnabled = Z),
      (l.isHatchGoalsEnabled = ee),
      (l.isHatchVideoAvatarsEnabled = te),
      (l.isMuseNavBarEntryPointSelected = ne),
      (l.isMuseDualNavBarEntryPointSelected = re),
      (l.getHatchNavBarAnimationMode = oe));
  },
  98,
);
