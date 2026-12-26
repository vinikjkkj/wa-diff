__d(
  "AdsAdgroupCombinedIDNameStore",
  [
    "invariant",
    "AdsAdgroupDraftFragmentStore",
    "AdsAdgroupLiveIDNameListStore",
    "AdsAdgroupLiveListStore",
    "AdsBaseCombinedIDNameStore",
    "AdsCampaignDraftFragmentStore",
    "AdsDataAtom",
    "AdsPEAdgroupSelectors",
    "AdsSelectorUtils",
    "LoadObject",
    "adsCreateStoreThunkSelector",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = (function (t) {
        function n() {
          for (var e, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(o)) || this),
            (e.getForCampaignsSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(e),
              function (t) {
                var n = t[0],
                  r = t[1];
                return e.getForCampaigns(n, r);
              },
            )),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getForCampaigns = function (n, o) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsAdgroupCombinedIDNameStore.getForCampaigns.accountID",
              ),
              r("observeRuntimeType")(
                o,
                "AdsAdgroupCombinedIDNameStore.getForCampaigns.campaignIDs",
              ),
              r("observeRuntimeType")(
                t.prototype.__getForAll.call(this, n, "campaign", o),
                "AdsAdgroupCombinedIDNameStore.getForCampaigns.return",
              )
            );
          }),
          (a.__getAllDraftIDsForAccount = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsAdgroupCombinedIDNameStore.__getAllDraftIDsForAccount.accountID",
              ),
              r("observeRuntimeType")(
                r("AdsAdgroupDraftFragmentStore")
                  .getFragmentsInDraftFor(t)
                  .filter(function (e) {
                    return (
                      e.hasValue() &&
                      e.getValueEnforcing().getChangedFields().includes("name")
                    );
                  })
                  .keySeq()
                  .toSet(),
                "AdsAdgroupCombinedIDNameStore.__getAllDraftIDsForAccount.return",
              )
            );
          }),
          (a.__getLiveList = function (t, n, a) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsAdgroupCombinedIDNameStore.__getLiveList.accountID",
              ),
              r("observeRuntimeType")(
                a,
                "AdsAdgroupCombinedIDNameStore.__getLiveList.parentID",
              ),
              r("observeRuntimeType")(
                r("AdsCampaignDraftFragmentStore").isNew(a)
                  ? r("LoadObject").empty({ creatorModuleID: i.id })
                  : o(
                      "AdsAdgroupLiveIDNameListStore",
                    ).AdsAdgroupLiveIDNameListStore.getForCampaign(t, a),
                "AdsAdgroupCombinedIDNameStore.__getLiveList.return",
              )
            );
          }),
          (a.__getParentIDForDraftChild = function (n) {
            (r("observeRuntimeType")(
              n,
              "AdsAdgroupCombinedIDNameStore.__getParentIDForDraftChild.adgroupID",
            ),
              (u || (u = r("AdsDataAtom"))).isDispatching() &&
                (u || (u = r("AdsDataAtom"))).waitFor(
                  (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                    o("AdsPEAdgroupSelectors").getCachedSelector_LEGACY,
                  ]),
                ));
            var t = o("AdsPEAdgroupSelectors")
              .getCachedSelector_LEGACY()(n)
              .getValue();
            return r("observeRuntimeType")(
              t && t.adset_id,
              "AdsAdgroupCombinedIDNameStore.__getParentIDForDraftChild.return",
            );
          }),
          (a.__isNewParentID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsAdgroupCombinedIDNameStore.__isNewParentID.parentID",
              ),
              r("observeRuntimeType")(
                r("AdsCampaignDraftFragmentStore").isNew(t),
                "AdsAdgroupCombinedIDNameStore.__isNewParentID.return",
              )
            );
          }),
          (a.__getNameForDraftChildID = function (n) {
            (r("observeRuntimeType")(
              n,
              "AdsAdgroupCombinedIDNameStore.__getNameForDraftChildID.adgroupID",
            ),
              (u || (u = r("AdsDataAtom"))).isDispatching() &&
                (u || (u = r("AdsDataAtom"))).waitFor(
                  (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                    o("AdsPEAdgroupSelectors").getCachedSelector_LEGACY,
                  ]),
                ));
            var t = o("AdsPEAdgroupSelectors")
              .getCachedSelector_LEGACY()(n)
              .getValueEnforcing();
            return r("observeRuntimeType")(
              t && t.name,
              "AdsAdgroupCombinedIDNameStore.__getNameForDraftChildID.return",
            );
          }),
          (a.__startLoadingDataFor = function (t, n, a) {
            if (
              (r("observeRuntimeType")(
                t,
                "AdsAdgroupCombinedIDNameStore.__startLoadingDataFor.accountID",
              ),
              r("observeRuntimeType")(
                n,
                "AdsAdgroupCombinedIDNameStore.__startLoadingDataFor.parentType",
              ),
              r("observeRuntimeType")(
                a,
                "AdsAdgroupCombinedIDNameStore.__startLoadingDataFor.parentIDs",
              ),
              n === "campaign")
            ) {
              var e = a.filter(function (e) {
                return !r("AdsCampaignDraftFragmentStore").isNew(e);
              });
              o(
                "AdsAdgroupLiveIDNameListStore",
              ).AdsAdgroupLiveIDNameListStore.getForCampaigns(t, e);
            }
          }),
          (a.__getStores = function () {
            return r("observeRuntimeType")(
              [
                r("AdsAdgroupDraftFragmentStore"),
                r("AdsAdgroupLiveListStore"),
                o("AdsAdgroupLiveIDNameListStore")
                  .AdsAdgroupLiveIDNameListStore,
                r("AdsCampaignDraftFragmentStore"),
              ],
              "AdsAdgroupCombinedIDNameStore.__getStores.return",
            );
          }),
          (a.__getAllCached = function (t) {
            s(0, 1537, this.constructor.name, "__getAllCached");
          }),
          (a.__getCachedData = function (t, n) {
            s(0, 1537, this.constructor.name, "__getCachedData");
          }),
          n
        );
      })(r("AdsBaseCombinedIDNameStore")),
      d = new c();
    l.default = d;
  },
  98,
);
