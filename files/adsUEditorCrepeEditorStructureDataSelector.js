__d(
  "adsUEditorCrepeEditorStructureDataSelector",
  [
    "AdsFluxHooks",
    "AdsUEditorHooks",
    "adsCreateSelector",
    "adsPECrepeEditorStructurePackageConfigSelector",
    "adsUEditorSelectedPackageConfigIDSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsUEditorSelectedPackageConfigIDSelector"),
          r("adsPECrepeEditorStructurePackageConfigSelector"),
        ],
        function (t, n) {
          return t == null ? null : n(t);
        },
        { name: i.id + ".adsUEditorCrepeEditorStructureDataSelector" },
      ),
      s = function (t, n) {
        return t == null ? null : n(t);
      };
    function u() {
      var e =
          o(
            "AdsUEditorHooks",
          ).useUEditorCampaignGroupContextWithFallback_ONLY_FOR_CONTEXT_MIGRATION(),
        t = o("AdsFluxHooks").useAdsSelector(
          r("adsUEditorSelectedPackageConfigIDSelector"),
          e,
          e,
        ),
        n = o("AdsFluxHooks").useAdsSelector(
          r("adsPECrepeEditorStructurePackageConfigSelector"),
        );
      return s(t, n);
    }
    ((l.adsUEditorCrepeEditorStructureDataSelector = e),
      (l.adsUEditorCrepeEditorStructureDataSelectorLogic = s),
      (l.useGetAdsUEditorCrepeEditorStructureDataSelector = u));
  },
  98,
);
