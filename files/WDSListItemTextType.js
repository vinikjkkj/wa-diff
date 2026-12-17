__d(
  "WDSListItemTextType",
  ["WDSFontConfig", "getPlatformByGK"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      switch (o("getPlatformByGK").WDS_PLATFORM) {
        case "iOS":
          return o("WDSFontConfig").WDSTextConfigiOS[e].xstyleConfig.textType;
        case "android":
          return o("WDSFontConfig").WDSTextConfigAndroid[e].xstyleConfig
            .textType;
        case "macWeb":
          return o("WDSFontConfig").WDSTextConfigMacRoboto[e].xstyleConfig
            .textType;
        default:
          return o("WDSFontConfig").WDSTextConfig[e].xstyleConfig.textType;
      }
    }
    l.default = e;
  },
  98,
);
