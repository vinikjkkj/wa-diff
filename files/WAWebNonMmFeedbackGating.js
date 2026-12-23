__d(
  "WAWebNonMmFeedbackGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebABProps").getABPropConfigValue(
        "non_mm_ini_prereq_enabled",
        { suppressExposure: !0 },
      );
    }
    function s() {
      return o("WAWebABProps").getABPropConfigValue("non_mm_ini_ui_enabled");
    }
    function u() {
      return o("WAWebABProps").getABPropConfigValue(
        "non_mm_ini_logging_enabled",
        { suppressExposure: !0 },
      );
    }
    ((l.isNonMmFeedbackPrereqEnabled = e),
      (l.readNonMmFeedbackUiEnabledWithExposure = s),
      (l.isNonMmFeedbackLoggingEnabled = u));
  },
  98,
);
