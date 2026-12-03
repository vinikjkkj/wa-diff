__d(
  "WAWebBizAdCreationAudienceReducer",
  [
    "FBImmer",
    "FBLogger",
    "WAWebBizAdCreationTargetingModalApplyTargetingAutomation",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = o("FBImmer").produce(e, function (e) {
        var n = e.audienceData.audienceOption,
          o = e.lwiAudiences,
          a = o ? o[n] : null;
        switch (t.type) {
          case "audience_reducer.load_lwi_audiences":
            s(e, t);
            break;
          case "audience_reducer.select_audience":
            if (
              ((e.audienceData = t.audienceData),
              t.audienceData.audienceOption === "SAVED_AUDIENCE")
            ) {
              var i,
                l = (i = e.savedAudiences) != null ? i : [],
                u = l.some(function (e) {
                  return e.audienceID === t.audienceData.audienceID;
                });
              u || (e.savedAudiences = [t.audienceData].concat(l));
            }
            break;
          case "audience_reducer.set_lwi_audience_name":
            if (o == null) {
              r("FBLogger")("wa_ctwa_web").mustfix(
                "lwiAudiences is null in audience_reducer.set_lwi_audience_name",
              );
              return;
            }
            e.audienceData.name = t.name;
            break;
          case "audience_reducer.set_lwi_audience_subject_to_dsa":
            e.audienceData.subjectToDSA = t.subjectToDSA;
            break;
          case "audience_reducer.set_lwi_audience_targeting_spec":
            if (o == null) {
              r("FBLogger")("wa_ctwa_web").mustfix(
                "lwiAudiences is null in audience_reducer.set_lwi_audience_targeting_spec",
              );
              return;
            }
            ((e.audienceData.targetSpec = t.targetingSpec),
              a != null
                ? (a.targetSpec = t.targetingSpec)
                : n !== "HEC_AUDIENCE" &&
                  n !== "SAVED_AUDIENCE" &&
                  r("FBLogger")("wa_ctwa_web").mustfix(
                    "unknown audience option in audience data",
                  ));
            break;
        }
      });
      return [n];
    }
    function s(e, t) {
      var n = e.audienceData.audienceOption;
      if (n !== "SAVED_AUDIENCE" && t.lwiAudiences[n] != null) {
        if (t.keepSelectedTargeting === !0) {
          u(e, t);
          return;
        }
        if (e.lwiAudiences == null)
          e.audienceData.targetSpec = t.lwiAudiences[n].targetSpec;
        else {
          var r = babelHelpers.extends({}, t.lwiAudiences);
          ((e.audienceData = t.lwiAudiences[n]),
            (e.lwiAudiences = r),
            (e.savedAudiences = t.savedAudiences));
          return;
        }
      }
      ((e.lwiAudiences = t.lwiAudiences),
        (e.savedAudiences = t.savedAudiences));
    }
    function u(e, t) {
      var n,
        r = e.audienceData.audienceOption,
        o = babelHelpers.extends({}, t.lwiAudiences[r], {
          subjectToDSA: e.audienceData.subjectToDSA,
          targetSpec: c(r, e.audienceData.targetSpec),
        });
      ((e.audienceData = o),
        (e.lwiAudiences = babelHelpers.extends(
          {},
          t.lwiAudiences,
          ((n = {}), (n[r] = o), n),
        )),
        (e.savedAudiences = t.savedAudiences));
    }
    function c(e, t) {
      var n;
      if (
        e !== "NCPP" ||
        ((n = t.targeting_automation) == null
          ? void 0
          : n.advantage_audience) === 1
      )
        return t;
      var o = t.age_range,
        a = babelHelpers.extends({}, t);
      return (
        r("WAWebBizAdCreationTargetingModalApplyTargetingAutomation")(a, !0),
        o != null && (a.age_range = o),
        a
      );
    }
    l.default = e;
  },
  98,
);
