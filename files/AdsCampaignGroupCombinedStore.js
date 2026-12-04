__d(
  "AdsCampaignGroupCombinedStore",
  [
    "AdsAPICampaignGroupRecord",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsDataAtom",
    "AdsObjectIDLevelRegistry",
    "AdsObjectTypes",
    "AdsPEBaseCombinedTableStore",
    "AdsPECampaignGroupLiveTableStore",
    "LoadObject",
    "adsCreateStoreThunkSelector",
    "adsUEditorSlowSelectorsLogging",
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
            (t.getSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(t),
              function (e) {
                return t.get(e);
              },
            )),
            (t.getCachedSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(t),
              function (e) {
                return t.getCached(e);
              },
            )),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getData = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsCampaignGroupCombinedStore.__getData.id",
              ),
              r("observeRuntimeType")(
                a,
                "AdsCampaignGroupCombinedStore.__getData.prevData",
              ),
              o("AdsObjectIDLevelRegistry").checkIDLevel(
                n,
                r("AdsObjectTypes").CAMPAIGN_GROUP,
                "AdsCampaignGroupCombinedStore",
              ),
              r("observeRuntimeType")(
                e.prototype.__getData.call(this, n, a),
                "AdsCampaignGroupCombinedStore.__getData.return",
              )
            );
          }),
          (n.__getCachedData = function (n) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsCampaignGroupCombinedStore.__getCachedData.id",
              ),
              o("AdsObjectIDLevelRegistry").checkIDLevel(
                n,
                r("AdsObjectTypes").CAMPAIGN_GROUP,
                "AdsCampaignGroupCombinedStore",
              ),
              r("observeRuntimeType")(
                e.prototype.__getCachedData.call(this, n),
                "AdsCampaignGroupCombinedStore.__getCachedData.return",
              )
            );
          }),
          (n.getCachedByFieldsWithStrongID = function (t, n) {
            var e = t.fbid,
              o = t.type;
            return typeof e != "string" ||
              e === "" ||
              o !== r("AdsObjectTypes").CAMPAIGN_GROUP
              ? r("LoadObject").empty({ creatorModuleID: i.id })
              : this.getCachedByFields(e, n);
          }),
          (n.getAllByFields = function (n, a) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsCampaignGroupCombinedStore.getAllByFields.ids",
              ),
              r("observeRuntimeType")(
                a,
                "AdsCampaignGroupCombinedStore.getAllByFields.fieldsMap",
              ),
              r("observeRuntimeType")(
                o(
                  "adsUEditorSlowSelectorsLogging",
                ).checkAndLogCampaignGroupStoreOverfetching(
                  e.prototype.getAllByFields.call(this, n, a),
                ),
                "AdsCampaignGroupCombinedStore.getAllByFields.return",
              )
            );
          }),
          (n.__getStores = function () {
            return r("observeRuntimeType")(
              [
                r("AdsCampaignGroupDraftFragmentStore"),
                r("AdsPECampaignGroupLiveTableStore"),
              ],
              "AdsCampaignGroupCombinedStore.__getStores.return",
            );
          }),
          (n.__getDraftFragmentStore = function () {
            return r("observeRuntimeType")(
              r("AdsCampaignGroupDraftFragmentStore"),
              "AdsCampaignGroupCombinedStore.__getDraftFragmentStore.return",
            );
          }),
          (n.__getLiveTableStore = function () {
            return r("observeRuntimeType")(
              r("AdsPECampaignGroupLiveTableStore"),
              "AdsCampaignGroupCombinedStore.__getLiveTableStore.return",
            );
          }),
          (n.__createRecord = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsCampaignGroupCombinedStore.__createRecord.data",
              ),
              new (r("AdsAPICampaignGroupRecord"))(t)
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
