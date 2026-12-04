__d(
  "WamPathfinderWebFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7577"),
      u = {
        platform: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamPathfinderWebFalcoEvent"),
        os_version: e("WAWebFalcoCanonicalOsVersion").__setRef(
          "WamPathfinderWebFalcoEvent",
        ),
        app_version: e("WAWebFalcoCanonicalAppVersion").__setRef(
          "WamPathfinderWebFalcoEvent",
        ),
        automation_run_type: e("WAWebFalcoCanonicalAutomationRunType").__setRef(
          "WamPathfinderWebFalcoEvent",
        ),
        automation_session_id: e(
          "WAWebFalcoCanonicalAutomationSessionId",
        ).__setRef("WamPathfinderWebFalcoEvent"),
        automation_test_name: e(
          "WAWebFalcoCanonicalAutomationTestName",
        ).__setRef("WamPathfinderWebFalcoEvent"),
        md_id: e("WAWebFalcoCanonicalMdId").__setRef(
          "WamPathfinderWebFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_pathfinder_web", s, u),
      d = c;
    l.default = d;
  },
  98,
);
