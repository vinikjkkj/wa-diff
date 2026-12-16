__d(
  "WAWebHeifGating",
  ["WAWebABProps", "justknobx"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        !r("justknobx")._("3230") &&
        o("WAWebABProps").getABPropConfigValue("wa_web_heif_support")
      );
    }
    function s() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_heif_to_jpeg_conversion",
      );
    }
    ((l.isHeifSupported = e), (l.isHeifToJpegConversionEnabled = s));
  },
  98,
);
