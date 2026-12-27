__d(
  "AdsEventsManagerContextualBestPracticeFbt",
  [
    "fbt",
    "AdsEventsManagerConversionsAPIEngChecklistAssets",
    "GeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = Object.freeze({ TITLE: s._(/*BTDS*/ "") }),
      d =
        "https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events";
    function m(e) {
      switch (e) {
        case "DEDUPLICATION_TAB":
          return y.DEDUPLICATION_KEYS;
        case "DEDUPLICATION_RATE":
          return y.DEDUPLICATION_RATE;
        case "MARKETER_ASSESSMENT_PARAMETERS_CONFIG":
          return y.MARKETER_ASSESSMENT_PARAMETERS_CONFIG;
        default:
          return c.TITLE;
      }
    }
    function p(e) {
      switch (e) {
        case "DEDUPLICATION_TAB":
          return C.DEDUPLICATION_KEYS;
        case "DEDUPLICATION_RATE":
          return C.DEDUPLICATION_RATE;
        case "MARKETER_ASSESSMENT_PARAMETERS_CONFIG":
          return C.MARKETER_ASSESSMENT_PARAMETERS_CONFIG;
        default:
          return "";
      }
    }
    function _(e) {
      switch (e) {
        case "DEDUPLICATION_TAB":
          return b.DEDUPLICATION_KEYS;
        default:
          return "";
      }
    }
    function f(e, t) {
      return t
        ? s._(/*BTDS*/ "", [s._param("selectedParam", e)])
        : s._(/*BTDS*/ "", [s._param("unSelectedParam", e)]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      switch (e) {
        case "DEDUPLICATION_TAB":
        case "DEDUPLICATION_RATE":
          return u.jsx(r("GeoLink.react"), {
            href: d,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          });
        case "MARKETER_ASSESSMENT_PARAMETERS_CONFIG":
          return u.jsx(r("GeoLink.react"), {
            href: o("AdsEventsManagerConversionsAPIEngChecklistAssets")
              .EXPLORE_INTEGRATION_SET_UP_PARAMETER_LEARN_MORE_LINK,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          });
        default:
          return null;
      }
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e) {
      switch (e) {
        case "MARKETER_ASSESSMENT_CONFIG_DEDUPLICATION":
          return v.DEDUPLICATION;
        case "MARKETER_ASSESSMENT_CONFIG_EMQ":
          return v.EVENT_MATCH_QUALITY;
        default:
          return "";
      }
    }
    var y = Object.freeze({
        DEDUPLICATION_KEYS: s._(/*BTDS*/ ""),
        DEDUPLICATION_RATE: s._(/*BTDS*/ ""),
        MARKETER_ASSESSMENT_PARAMETERS_CONFIG: s._(/*BTDS*/ ""),
      }),
      C = Object.freeze({
        DEDUPLICATION_KEYS: s._(/*BTDS*/ ""),
        DEDUPLICATION_RATE: s._(/*BTDS*/ ""),
        MARKETER_ASSESSMENT_PARAMETERS_CONFIG: s._(/*BTDS*/ ""),
      }),
      b = Object.freeze({ DEDUPLICATION_KEYS: s._(/*BTDS*/ "") }),
      v = Object.freeze({
        DEDUPLICATION: s._(/*BTDS*/ ""),
        EVENT_MATCH_QUALITY: s._(/*BTDS*/ ""),
      });
    ((l.BEST_PRACTICE_COMPONENTS = c),
      (l.getBestPracticePopoverTitle = m),
      (l.getBestPracticePopoverDescription = p),
      (l.getBestPracticePopoverAnnotation = _),
      (l.getMarketerAssessmentConfigBestPracticeEntryString = f),
      (l.getBestPracticeLearnMoreLink = g),
      (l.getBestPracticeCategoryDescription = h));
  },
  226,
);
