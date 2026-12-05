__d(
  "syncMAIBADefaultABTestBeakerIcon",
  ["FBLogger", "MAIBALinkAdObjectToStudyAction"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e == null) return null;
      try {
        var t = JSON.parse(e),
          n = t != null && typeof t == "object" ? t.ad_object_type : null;
        return (function (e) {
          return e === "CAMPAIGN_GROUP"
            ? "campaign"
            : e === "CAMPAIGN"
              ? "ad_set"
              : e === "ADGROUP"
                ? "ad"
                : null;
        })(typeof n == "string" ? n.toUpperCase() : null);
      } catch (e) {
        return null;
      }
    }
    function s(t, n) {
      try {
        var o = JSON.parse(t);
        if (o == null || typeof o != "object") return;
        var a = o.ad_object_id,
          l = o.ad_study_id;
        typeof a == "string" &&
          typeof l == "string" &&
          r("MAIBALinkAdObjectToStudyAction").dispatch(
            { adObjectID: a, studyID: l, studyLevel: e(n) },
            {
              line: "56",
              module: "syncMAIBADefaultABTestBeakerIcon.js",
              moduleID: i.id,
            },
          );
      } catch (e) {
        r("FBLogger")("maiba_ab_test_sync").warn(
          "Failed to parse link_ad_object_to_study result: %s",
          t,
        );
      }
    }
    l.default = s;
  },
  98,
);
