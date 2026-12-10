__d(
  "WAWebCallSummariesGating",
  ["WAWebABProps", "WAWebFeatureControlCache", "WAWebMobilePlatforms"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        !o("WAWebFeatureControlCache").getUserIsAA() &&
        o("WAWebABProps").getABPropConfigValue(
          "smb_call_summaries_onboarding_enabled",
          { suppressExposure: !0 },
        )
      );
    }
    l.callSummariesEntryEnabled = e;
  },
  98,
);
