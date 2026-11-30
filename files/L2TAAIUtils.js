__d(
  "L2TAAIUtils",
  [
    "AdproRegionalRegulatedCategory",
    "AdproRegionalRegulatedCategoryName",
    "getJSEnumEnforce",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
        var e, n;
        if (
          t.length !== 1 ||
          ((e = t[0].regulationTypeList) == null ? void 0 : e.length) !== 1
        )
          return !1;
        var o = t[0];
        if (!o.name) return !1;
        var a =
          r("getJSEnumEnforce")(
            r("AdproRegionalRegulatedCategoryName"),
            o.name,
          ) === "SAVE";
        return a && s((n = o.regulationTypeList) == null ? void 0 : n[0]);
      },
      s = function (t) {
        return t
          ? r("getJSEnumEnforce")(r("AdproRegionalRegulatedCategory"), t) === 8
          : !1;
      },
      u = function (t) {
        var e;
        if (t.length !== 1) return !1;
        var n =
          ((e = t[0]) == null ? void 0 : e.verificationCategoryType) ===
          "VOLUNTARY";
        return n;
      };
    ((l.isSAVEandSingleRegulationIsVoluntaryVerification = e),
      (l.isRegulationTypeVV = s),
      (l.isSAVEandVV = u));
  },
  98,
);
