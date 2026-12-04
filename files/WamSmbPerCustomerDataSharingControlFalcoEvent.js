__d(
  "WamSmbPerCustomerDataSharingControlFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9098"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSmbPerCustomerDataSharingControlFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSmbPerCustomerDataSharingControlFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbPerCustomerDataSharingControlFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbPerCustomerDataSharingControlFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_smb_per_customer_data_sharing_control",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
