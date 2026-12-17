__d(
  "GroupRootKeyEncryptionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9593"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "GroupRootKeyEncryptionFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "GroupRootKeyEncryptionFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("group_root_key_encryption", e, s),
      c = u;
    l.default = c;
  },
  98,
);
