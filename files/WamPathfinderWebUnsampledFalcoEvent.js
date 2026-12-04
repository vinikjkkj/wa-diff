__d(
  "WamPathfinderWebUnsampledFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8817"),
      u = {
        platform: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamPathfinderWebUnsampledFalcoEvent"),
        os_version: e("WAWebFalcoCanonicalOsVersion").__setRef(
          "WamPathfinderWebUnsampledFalcoEvent",
        ),
        app_version: e("WAWebFalcoCanonicalAppVersion").__setRef(
          "WamPathfinderWebUnsampledFalcoEvent",
        ),
        automation_run_type: e("WAWebFalcoCanonicalAutomationRunType").__setRef(
          "WamPathfinderWebUnsampledFalcoEvent",
        ),
        automation_session_id: e(
          "WAWebFalcoCanonicalAutomationSessionId",
        ).__setRef("WamPathfinderWebUnsampledFalcoEvent"),
        automation_test_name: e(
          "WAWebFalcoCanonicalAutomationTestName",
        ).__setRef("WamPathfinderWebUnsampledFalcoEvent"),
        md_id: e("WAWebFalcoCanonicalMdId").__setRef(
          "WamPathfinderWebUnsampledFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_pathfinder_web_unsampled", s, u),
      d = c;
    l.default = d;
  },
  98,
);
