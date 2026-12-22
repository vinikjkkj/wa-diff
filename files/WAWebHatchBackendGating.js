__d(
  "WAWebHatchBackendGating",
  [
    "WAWebABProps",
    "WAWebBotGroupGatingUtils",
    "WAWebGroupMuseDisplayGating",
    "WAWebHatchGating",
    "WAWebHatchMinPrimaryVersions",
    "WAWebPrimaryFeatures",
    "WAWebPrimaryVersionGating",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "ai_hatch_integration_enabled";
    function s() {
      return o("WAWebHatchGating").isHatchIntegrationEnabledForPrimaryFeature({
        primaryAiHatchIntegrationEnabled: o(
          "WAWebPrimaryFeatures",
        ).primaryFeatureEnabled(e),
      });
    }
    function u() {
      return h({
        abProp: "ai_hatch_approval_notification_enabled",
        primaryFeature: "ai_hatch_approval_notification_enabled",
      });
    }
    function c() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        h({
          abProp: "ai_hatch_browser_enabled",
          primaryFeature: "ai_hatch_browser_enabled",
        })
      );
    }
    function d() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        h({
          abProp: "ai_hatch_connectors_enabled",
          primaryFeature: "ai_hatch_connectors_enabled",
        })
      );
    }
    function m() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        h({
          abProp: "ai_hatch_secure_credentials_enabled",
          primaryFeature: "ai_hatch_secure_credentials_enabled",
        })
      );
    }
    function p() {
      return (
        o("WAWebPrimaryVersionGating").primaryVersionIsAtLeast(
          o("WAWebHatchMinPrimaryVersions")
            .HATCH_OCT_12_BUNDLE_MIN_PRIMARY_VERSION,
        ) &&
        h({
          abProp: "ai_hatch_space_enabled",
          primaryFeature: "ai_hatch_space_enabled",
        })
      );
    }
    function _() {
      return h({
        abProp: "ai_hatch_response_ux_parity_enabled",
        primaryFeature: "ai_hatch_response_ux_parity_enabled",
      });
    }
    function f() {
      return h({ abProp: "ai_hatch_cvm_enabled" });
    }
    function g() {
      return (
        o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_muse_companion_enabled",
        ) === !0 &&
        o("WAWebGroupMuseDisplayGating").isGroupMuseDisplayEnabled() &&
        o("WAWebABProps").getABPropConfigValue("ai_group_muse_enabled") ===
          !0 &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_muse_member_connectors_enabled",
        ) === !0
      );
    }
    function h(e) {
      var t = e.abProp,
        n = e.primaryFeature;
      return (
        s() &&
        (n == null || o("WAWebPrimaryFeatures").primaryFeatureEnabled(n)) &&
        o("WAWebABProps").getABPropConfigValue(t)
      );
    }
    ((l.HATCH_PRIMARY_FEATURE = e),
      (l.isHatchIntegrationEnabledOnBackend = s),
      (l.isHatchApprovalNotificationEnabledOnBackend = u),
      (l.isHatchBrowserEnabledOnBackend = c),
      (l.isHatchConnectorsEnabledOnBackend = d),
      (l.isHatchSecureCredentialsEnabledOnBackend = m),
      (l.isHatchSpaceEnabledOnBackend = p),
      (l.isHatchJarvisSchemaEnabledOnBackend = _),
      (l.isHatchCvmEnabledOnBackend = f),
      (l.isGroupMuseMemberAccessEnabledOnBackend = g));
  },
  98,
);
