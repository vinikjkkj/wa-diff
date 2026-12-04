__d(
  "WaAeaConsumerBackfillDailyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9637"),
      u = {
        platform: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WaAeaConsumerBackfillDailyFalcoEvent"),
        app_version: e("WAWebFalcoCanonicalAppVersion").__setRef(
          "WaAeaConsumerBackfillDailyFalcoEvent",
        ),
        browser: e("WAWebFalcoCanonicalBrowser").__setRef(
          "WaAeaConsumerBackfillDailyFalcoEvent",
        ),
        md_id: e("WAWebFalcoCanonicalMdId").__setRef(
          "WaAeaConsumerBackfillDailyFalcoEvent",
        ),
        app_build: e("WAWebFalcoCanonicalAppBuild").__setRef(
          "WaAeaConsumerBackfillDailyFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wa_aea_consumer_backfill_daily",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
