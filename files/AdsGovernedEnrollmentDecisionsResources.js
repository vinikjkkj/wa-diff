__d(
  "AdsGovernedEnrollmentDecisionsResources",
  ["JSResource", "cr:21339"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e;
      return (e = n("cr:21339") == null ? void 0 : n("cr:21339").creative) !=
        null
        ? e
        : r("JSResource")("AdsCreativeEnrollmentDecisionsUtils").__setRef(
            "AdsGovernedEnrollmentDecisionsResources",
          );
    }
    function s() {
      var e;
      return (e =
        n("cr:21339") == null ? void 0 : n("cr:21339").appExperience) != null
        ? e
        : r("JSResource")("AdsAppExperienceEnrollmentDecisionsUtils").__setRef(
            "AdsGovernedEnrollmentDecisionsResources",
          );
    }
    ((l.getCreativeEnrollmentDecisionsUtilsResource = e),
      (l.getAppExperienceEnrollmentDecisionsUtilsResource = s));
  },
  98,
);
