__d(
  "AdsPECampaignRawCombinedTableStore",
  [
    "AdsAPICampaignRecord",
    "AdsCampaignDraftFragmentStore",
    "AdsDataAtom",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
    "AdsPEBaseCombinedTableStore",
    "AdsPECampaignLiveTableStore",
    "adsCreateStoreThunkSelector",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (e) {
        function t() {
          for (var t, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(o)) || this),
            (t.getRecordSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(t),
              function (e) {
                return t.getRecord(e);
              },
            )),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getStores = function () {
            return r("observeRuntimeType")(
              [
                r("AdsCampaignDraftFragmentStore"),
                r("AdsPECampaignLiveTableStore"),
              ],
              "AdsPECampaignRawCombinedTableStore.__getStores.return",
            );
          }),
          (n.__getDraftFragmentStore = function () {
            return r("observeRuntimeType")(
              r("AdsCampaignDraftFragmentStore"),
              "AdsPECampaignRawCombinedTableStore.__getDraftFragmentStore.return",
            );
          }),
          (n.__getLiveTableStore = function () {
            return r("observeRuntimeType")(
              r("AdsPECampaignLiveTableStore"),
              "AdsPECampaignRawCombinedTableStore.__getLiveTableStore.return",
            );
          }),
          (n.__createRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsPECampaignRawCombinedTableStore.__createRecord.data",
              ),
              new (r("AdsAPICampaignRecord"))(t)
            );
          }),
          (n.__getData = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsPECampaignRawCombinedTableStore.__getData.id",
              ),
              r("observeRuntimeType")(
                a,
                "AdsPECampaignRawCombinedTableStore.__getData.prevData",
              ),
              o("AdsObjectIDLevelRegistry").checkIDLevel(
                n,
                r("AdsObjectTypes").CAMPAIGN,
                "AdsPECampaignRawCombinedTableStore",
              ),
              r("observeRuntimeType")(
                e.prototype.__getData.call(this, n, a),
                "AdsPECampaignRawCombinedTableStore.__getData.return",
              )
            );
          }),
          (n.__getCachedData = function (n) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsPECampaignRawCombinedTableStore.__getCachedData.id",
              ),
              o("AdsObjectIDLevelRegistry").checkIDLevel(
                n,
                r("AdsObjectTypes").CAMPAIGN,
                "AdsPECampaignRawCombinedTableStore",
              ),
              r("observeRuntimeType")(
                e.prototype.__getCachedData.call(this, n),
                "AdsPECampaignRawCombinedTableStore.__getCachedData.return",
              )
            );
          }),
          t
        );
      })(r("AdsPEBaseCombinedTableStore"));
    s.__moduleID = i.id;
    var u = new s(e || (e = r("AdsDataAtom")));
    l.default = u;
  },
  98,
);
