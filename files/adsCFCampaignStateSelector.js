__d(
  "adsCFCampaignStateSelector",
  [
    "AdsLoadObjectUtils",
    "LoadObject",
    "adsCFCampaignEffectivePlacementSelector",
    "adsCFRawCampaignStateSelector",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsCFRawCampaignStateSelector"),
          r("adsCFCampaignEffectivePlacementSelector"),
        ],
        function (t, n) {
          return t.map(function (e, t) {
            var a = o("AdsLoadObjectUtils").allForceWithValues([
                e,
                o("AdsLoadObjectUtils").wrapIfNull(n.get(t)),
              ]),
              l = a.getOperation();
            return a.map(function (e) {
              var t = e[0],
                n = e[1];
              if (t == null)
                return r("LoadObject")
                  .empty({ creatorModuleID: i.id })
                  .setOperation(l);
              if (n == null) return t;
              var o = t.placement
                ? { placement: n, targeting: n }
                : { targeting: n };
              return t.mergeDeep(o);
            });
          });
        },
        { name: i.id },
      ),
      s = e;
    l.default = s;
  },
  98,
);
