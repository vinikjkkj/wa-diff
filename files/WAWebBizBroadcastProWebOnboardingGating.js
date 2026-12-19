__d(
  "WAWebBizBroadcastProWebOnboardingGating",
  ["WAWebABProps", "WAWebABPropsConfigs", "WAWebMobilePlatforms"],
  function (t, n, r, o, a, i, l) {
    var e = Object.keys(o("WAWebABPropsConfigs").ABPropConfigs).find(
      function (e) {
        return e === "smb_business_broadcast_pro_web_onboarding_enabled";
      },
    );
    function s() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "smb_business_broadcast_pro_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_coex_state_sync_enabled",
        ) &&
        e != null &&
        o("WAWebABProps").getABPropConfigValue(e) === !0
      );
    }
    l.isBizBroadcastProWebOnboardingEnabled = s;
  },
  98,
);
