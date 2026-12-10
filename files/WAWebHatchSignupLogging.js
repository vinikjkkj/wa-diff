__d(
  "WAWebHatchSignupLogging",
  [
    "HatchOnboardingFalcoEvent",
    "WAWebFalcoCanonicalAppVersion",
    "WAWebFalcoCanonicalMdId",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var o = r("WAWebFalcoCanonicalMdId")();
      r("HatchOnboardingFalcoEvent").log(function () {
        return {
          action_type: "signup_started",
          app_version: r("WAWebFalcoCanonicalAppVersion")(),
          entry_point: e,
          flow_id: t,
          md_id: o != null ? String(o) : null,
          meta_data: n,
        };
      });
    }
    l.logHatchSignupStarted = e;
  },
  98,
);
