__d(
  "WamLid11MigrationLifecycleFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8383"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamLid11MigrationLifecycleFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamLid11MigrationLifecycleFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLid11MigrationLifecycleFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLid11MigrationLifecycleFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_lid_1_1_migration_lifecycle",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
