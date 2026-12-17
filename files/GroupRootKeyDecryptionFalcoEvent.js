__d(
  "GroupRootKeyDecryptionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9721"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "GroupRootKeyDecryptionFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "GroupRootKeyDecryptionFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("group_root_key_decryption", e, s),
      c = u;
    l.default = c;
  },
  98,
);
