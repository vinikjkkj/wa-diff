__d(
  "WamBrAddPixKeyOfferFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9641"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "WamBrAddPixKeyOfferFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBrAddPixKeyOfferFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("wam_br_add_pix_key_offer", e, s),
      c = u;
    l.default = c;
  },
  98,
);
