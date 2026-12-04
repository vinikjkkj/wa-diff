__d(
  "WamDyiReportDownloadFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8205"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamDyiReportDownloadFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamDyiReportDownloadFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDyiReportDownloadFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDyiReportDownloadFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_dyi_report_download", s, u),
      d = c;
    l.default = d;
  },
  98,
);
