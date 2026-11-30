__d(
  "AdsObjectivesConfig",
  [
    "$InternalEnum",
    "AdsLearnMore.react",
    "adsGetKPIObjectiveData",
    "naturalComparator",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return (n = r("adsGetKPIObjectiveData")(e, t).englishName) != null
        ? n
        : e;
    }
    function s(e, t) {
      var n, o;
      return (
        ((n = (o = r("adsGetKPIObjectiveData")(e, t)).selectorTooltip) == null
          ? void 0
          : n.call(o, { AdsLearnMore: r("AdsLearnMore.react") })) || null
      );
    }
    function u(e, t) {
      var n = r("adsGetKPIObjectiveData")(e, t),
        o =
          n.selectorTooltipReskinV1 != null &&
          (n.selectorTooltipReskinV1 == null
            ? void 0
            : n.selectorTooltipReskinV1({
                AdsLearnMore: r("AdsLearnMore.react"),
              })) !== ""
            ? n.selectorTooltipReskinV1 == null
              ? void 0
              : n.selectorTooltipReskinV1({
                  AdsLearnMore: r("AdsLearnMore.react"),
                })
            : s(e, t);
      return n.selectorTooltipForShortName == null
        ? o
        : n.selectorTooltipForShortName == null
          ? void 0
          : n.selectorTooltipForShortName({
              AdsLearnMore: r("AdsLearnMore.react"),
            });
    }
    function c(e, t) {
      var n, o;
      return (
        ((n = (o = r("adsGetKPIObjectiveData")(e, t)).descConvergence) == null
          ? void 0
          : n.call(o, { AdsLearnMore: r("AdsLearnMore.react") })) || null
      );
    }
    function d(e, t) {
      var n, o;
      return (
        ((n = (o = r("adsGetKPIObjectiveData")(e, t)).descReskinV1) == null
          ? void 0
          : n.call(o, { AdsLearnMore: r("AdsLearnMore.react") })) || null
      );
    }
    function m(e, t) {
      return e.sort(function (e, n) {
        return r("naturalComparator")(t(e).toString(), t(n).toString());
      });
    }
    function p(e) {
      return r("adsGetKPIObjectiveData")(e).conversionUnits;
    }
    var _ = n("$InternalEnum").Mirrored(["RECENT", "REGULAR"]);
    ((l.getEnglishName = e),
      (l.getSelectorTooltipForReskinV1 = u),
      (l.getDescriptionForConvergence = c),
      (l.getDescriptionForReskinV1 = d),
      (l.sort = m),
      (l.getConversionUnit = p),
      (l.SelectorSections = _));
  },
  98,
);
