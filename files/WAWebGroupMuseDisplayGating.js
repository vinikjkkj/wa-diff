__d(
  "WAWebGroupMuseDisplayGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_muse_soak_enabled",
          e,
        ) === !0
      );
    }
    l.isGroupMuseDisplayEnabled = e;
  },
  98,
);
