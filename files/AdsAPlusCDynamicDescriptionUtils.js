__d(
  "AdsAPlusCDynamicDescriptionUtils",
  ["gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("12972");
    }
    function s(e) {
      var t = e.description_automation;
      return (
        t != null && t.action_type === "STICKY" && t.enroll_status === "OPT_OUT"
      );
    }
    function u(e, t) {
      var n = e.description_automation;
      return n == null || s(e)
        ? e
        : e.set(
            "description_automation",
            babelHelpers.extends({}, n, {
              enroll_status: t ? "OPT_IN" : "OPT_OUT",
            }),
          );
    }
    ((l.hasDynamicDescriptionTextExtractionAccess = e),
      (l.isStickyDescriptionAutomationOptOut = s),
      (l.applyGovernedDefaultToDescriptionAutomation = u));
  },
  98,
);
