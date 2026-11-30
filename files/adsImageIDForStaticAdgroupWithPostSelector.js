__d(
  "adsImageIDForStaticAdgroupWithPostSelector",
  [
    "AdsAssetSelectorsUtils",
    "AdsPlacementCustomizationConstants",
    "adsCreateSelector",
    "adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector",
    "immutable",
    "mixedToString",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector")],
        function (t) {
          var e,
            n = t.hasValue() ? t.getValueEnforcing() : null;
          if (n == null) return null;
          var a =
              (e = n.creative) == null || (e = e.asset_feed_spec) == null
                ? void 0
                : e.images,
            i = n.account_id;
          return a == null || i == null
            ? null
            : a.reduce(function (e, t) {
                var n =
                    t != null
                      ? o("AdsAssetSelectorsUtils").getImageID(
                          i,
                          r("mixedToString")(t.get("hash")),
                          r("mixedToString")(t.get("url")),
                        )
                      : null,
                  a = o("AdsPlacementCustomizationConstants").NO_ADLABEL,
                  l = t.get("adlabels");
                if (l instanceof r("immutable").List && l.size) {
                  var s,
                    u = l.first();
                  a =
                    u != null &&
                    u instanceof r("immutable").Map &&
                    (s = u.get("name")) != null
                      ? s
                      : o("AdsPlacementCustomizationConstants").NO_ADLABEL;
                }
                return n != null ? e.set(a, n) : e;
              }, r("immutable").Map());
        },
        { name: i.id + ".adsImageIDForStaticAdgroupWithPostSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
