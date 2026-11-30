__d(
  "AdsAdgroupCreativeAssetGroupsSpecOriginMutators",
  [
    "AdsAPICreativeAssetGroupsSpecOrigin",
    "AdsAdgroupRecordAccessors",
    "AdsMutators",
    "TypeCoercionUtils",
    "getJSEnumSafe",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        r =
          e == null || (n = e.creative_asset_groups_spec) == null
            ? void 0
            : n.origins;
      return r ? r.includes(t) : !1;
    }
    function s(t, n) {
      return n.some(function (n) {
        return e(t, n);
      });
    }
    function u(e) {
      var t,
        n =
          e == null || (t = e.creative_asset_groups_spec) == null
            ? void 0
            : t.origins;
      return n ? (Array.isArray(n) ? n : n.toArray()) : [];
    }
    function c(e) {
      var t;
      return o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
        e == null || (t = e.origins) == null
          ? void 0
          : t.map(function (e) {
              var t;
              return (t = r("getJSEnumSafe")(
                r("AdsAPICreativeAssetGroupsSpecOrigin"),
                e,
              )) != null
                ? t
                : void 0;
            }),
      );
    }
    function d(e, t) {
      var n = [
        r("AdsAdgroupRecordAccessors").creative_asset_groups_spec.origins.set(
          r("immutable").List(t),
        ),
      ];
      return o("AdsMutators").chain.apply(o("AdsMutators"), n)(e);
    }
    function m(e) {
      return d(e, []);
    }
    ((l.hasSpecificOrigin = e),
      (l.hasAnyOrigins = s),
      (l.getOrigins = u),
      (l.getConvertedOrigins = c),
      (l.setOrigins = d),
      (l.deleteAllOrigins = m));
  },
  98,
);
