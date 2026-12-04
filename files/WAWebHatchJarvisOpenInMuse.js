__d(
  "WAWebHatchJarvisOpenInMuse",
  [
    "fbt",
    "WAWebExternalLink.react",
    "WAWebFileSaverTypes",
    "WAWebHatchFrontendGating",
    "WAWebHatchJarvisMedia",
    "WAWebHatchLogging",
    "WDSIconIcOpenInNew.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e, t, n) {
      var r =
        o("WAWebHatchJarvisMedia").getHatchJarvisMediaSource(e) != null &&
        o("WAWebFileSaverTypes").AllowedFileExtensions.cast(
          "." + (t != null ? t : ""),
        ) != null;
      return !r &&
        n != null &&
        o("WAWebHatchFrontendGating").isHatchSpaceEnabled()
        ? n
        : null;
    }
    function u(e) {
      return {
        Icon: r("WDSIconIcOpenInNew.react"),
        label: s._(/*BTDS*/ ""),
        onClick: function () {
          (o("WAWebHatchLogging").logHatchArtifact("artifact_tap", "chat"),
            o("WAWebExternalLink.react").openExternalLink(e, {
              noApiCmdHandling: !0,
            }));
        },
        testid: "hatch_jarvis_file_open_in_muse_button",
      };
    }
    ((l.getHatchJarvisOpenInMuseUrl = e), (l.getHatchJarvisOpenInMuseItem = u));
  },
  226,
);
