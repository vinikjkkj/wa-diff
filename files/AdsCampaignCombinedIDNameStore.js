__d(
  "AdsCampaignCombinedIDNameStore",
  [
    "invariant",
    "AdsBaseCombinedIDNameStore",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsCampaignLiveIDNameListStore",
    "AdsDataAtom",
    "AdsPECampaignRawCombinedTableStore",
    "LoadObject",
    "adsCreateStoreThunkSelector",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = (function (t) {
        function n() {
          for (var e, n = arguments.length, o = new Array(n), a = 0; a < n; a++)
            o[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(o)) || this),
            (e.getForCampaignGroupsSelector = r("adsCreateStoreThunkSelector")(
              babelHelpers.assertThisInitialized(e),
              function (t) {
                var n = t[0],
                  r = t[1];
                return e.getForCampaignGroups(n, r);
              },
            )),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var o = n.prototype;
        return (
          (o.getForCampaignGroups = function (n, o) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsCampaignCombinedIDNameStore.getForCampaignGroups.accountID",
              ),
              r("observeRuntimeType")(
                o,
                "AdsCampaignCombinedIDNameStore.getForCampaignGroups.campaignGroupIDs",
              ),
              r("observeRuntimeType")(
                t.prototype.__getForAll.call(this, n, "campaignGroup", o),
                "AdsCampaignCombinedIDNameStore.getForCampaignGroups.return",
              )
            );
          }),
          (o.__getAllDraftIDsForAccount = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsCampaignCombinedIDNameStore.__getAllDraftIDsForAccount.accountID",
              ),
              r("observeRuntimeType")(
                r("AdsCampaignDraftFragmentStore")
                  .getFragmentsInDraftFor(t)
                  .filter(function (e) {
                    return (
                      e.hasValue() &&
                      e.getValueEnforcing().getChangedFields().includes("name")
                    );
                  })
                  .keySeq()
                  .toSet(),
                "AdsCampaignCombinedIDNameStore.__getAllDraftIDsForAccount.return",
              )
            );
          }),
          (o.__getLiveList = function (t, n, o) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsCampaignCombinedIDNameStore.__getLiveList.accountID",
              ),
              r("observeRuntimeType")(
                o,
                "AdsCampaignCombinedIDNameStore.__getLiveList.parentID",
              ),
              r("observeRuntimeType")(
                r("AdsCampaignGroupDraftFragmentStore").isNew(o)
                  ? r("LoadObject").empty({ creatorModuleID: i.id })
                  : r("AdsCampaignLiveIDNameListStore").getForCampaignGroup(
                      t,
                      o,
                    ),
                "AdsCampaignCombinedIDNameStore.__getLiveList.return",
              )
            );
          }),
          (o.__getParentIDForDraftChild = function (n) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsCampaignCombinedIDNameStore.__getParentIDForDraftChild.campaignID",
              ),
              (e || (e = r("AdsDataAtom"))).isDispatching() &&
                (e || (e = r("AdsDataAtom"))).waitFor([
                  r("AdsPECampaignRawCombinedTableStore").getDispatchToken(),
                ]),
              r("observeRuntimeType")(
                r("AdsPECampaignRawCombinedTableStore")
                  .getCachedSingleField(n, "campaign_id")
                  .getValue(),
                "AdsCampaignCombinedIDNameStore.__getParentIDForDraftChild.return",
              )
            );
          }),
          (o.__isNewParentID = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "AdsCampaignCombinedIDNameStore.__isNewParentID.parentID",
              ),
              r("observeRuntimeType")(
                r("AdsCampaignGroupDraftFragmentStore").isNew(t),
                "AdsCampaignCombinedIDNameStore.__isNewParentID.return",
              )
            );
          }),
          (o.__getNameForDraftChildID = function (n) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsCampaignCombinedIDNameStore.__getNameForDraftChildID.campaignID",
              ),
              (e || (e = r("AdsDataAtom"))).isDispatching() &&
                (e || (e = r("AdsDataAtom"))).waitFor([
                  r("AdsPECampaignRawCombinedTableStore").getDispatchToken(),
                ]),
              r("observeRuntimeType")(
                r("AdsPECampaignRawCombinedTableStore")
                  .getCachedSingleField(n, "name")
                  .getValueEnforcing(),
                "AdsCampaignCombinedIDNameStore.__getNameForDraftChildID.return",
              )
            );
          }),
          (o.__startLoadingDataFor = function (t, n, o) {
            if (
              (r("observeRuntimeType")(
                t,
                "AdsCampaignCombinedIDNameStore.__startLoadingDataFor.accountID",
              ),
              r("observeRuntimeType")(
                n,
                "AdsCampaignCombinedIDNameStore.__startLoadingDataFor.parentType",
              ),
              r("observeRuntimeType")(
                o,
                "AdsCampaignCombinedIDNameStore.__startLoadingDataFor.parentIDs",
              ),
              n === "campaignGroup")
            ) {
              var e = o.filter(function (e) {
                return !r("AdsCampaignGroupDraftFragmentStore").isNew(e);
              });
              e.length &&
                r("AdsCampaignLiveIDNameListStore").getForCampaignGroups(t, e);
            }
          }),
          (o.__getStores = function () {
            return r("observeRuntimeType")(
              [
                r("AdsCampaignDraftFragmentStore"),
                r("AdsCampaignGroupDraftFragmentStore"),
                r("AdsCampaignLiveIDNameListStore"),
                r("AdsPECampaignRawCombinedTableStore"),
              ],
              "AdsCampaignCombinedIDNameStore.__getStores.return",
            );
          }),
          (o.__getAllCached = function (t) {
            s(0, 1537, this.constructor.name, "__getAllCached");
          }),
          (o.__getCachedData = function (t, n) {
            s(0, 1537, this.constructor.name, "__getCachedData");
          }),
          n
        );
      })(r("AdsBaseCombinedIDNameStore")),
      c = new u();
    l.default = c;
  },
  98,
);
