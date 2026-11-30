__d(
  "AdsValueRulesGuidanceQEUtils",
  ["AdvertiserGuidanceCompositeQeExposureLoggerFalcoEvent", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = e.adAccountID,
        o = e.adObjectIDs,
        a = e.exposureSurface,
        i = e.shouldLogExposure;
      if (i) {
        var l,
          s = (l = r("qex")._("5782")) != null ? l : !1;
        return (
          r("AdvertiserGuidanceCompositeQeExposureLoggerFalcoEvent").log(
            function () {
              return {
                ad_account_id: n,
                exposure_surface: a,
                qe_universe: "value_rules_general_mfr",
                qe_group: s ? "test" : "control",
                unit_type: "ad_account",
                recommendation_type: "value_rules_guidance",
                recommendation_details: { ad_object_ids: JSON.stringify(o) },
              };
            },
          ),
          s
        );
      }
      return (t = r("qex")._("5783")) != null ? t : !1;
    }
    function s() {
      return e({ shouldLogExposure: !1 });
    }
    ((l.isInValueRulesGeneralMFRGuidanceQE = e),
      (l.isInValueRulesGuidanceQEWithoutLog = s));
  },
  98,
);
