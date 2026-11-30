__d(
  "adsCFSAFRSelector",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsSpecialAdFrameworkConfigProvider",
    "adsCFCampaignGroupRecordSelector",
    "adsConvertAdObjectRecordToPlainJS",
    "adsCreateSelector",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsSpecialAdFrameworkConfigProvider").toFluxSelector(),
      s = r("adsCreateSelector")(
        [r("adsCFCampaignGroupRecordSelector"), e],
        function (t, n) {
          var e = Object.freeze({}),
            a = r("qex")._("3278") === !0,
            i = n.get({
              accountID: null,
              regulatedCategories: o(
                "AdsAPICampaignGroupRecordUtils",
              ).getRegulatedCategories(
                a ? t : r("adsConvertAdObjectRecordToPlainJS")(t),
              ),
              regulatedCategoryCountries: o(
                "AdsAPICampaignGroupRecordUtils",
              ).getRegulatedCategoryCountries(
                a ? t : r("adsConvertAdObjectRecordToPlainJS")(t),
              ),
            });
          return i.match({
            loaded: function (n) {
              return n || e;
            },
            loading: function () {
              return e;
            },
            error: function () {
              return e;
            },
          });
        },
        { name: i.id + ".adsCFSAFRSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
