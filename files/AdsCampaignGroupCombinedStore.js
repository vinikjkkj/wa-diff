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
    "AdsStrongIDRejectionLogger",
    "LoadObject",
    "adsCreateStoreThunkSelector",
    "adsUEditorSlowSelectorsLogging",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set(),
      u = (function (e) {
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
              a = t.type;
            if (
              typeof e != "string" ||
              e === "" ||
              a !== r("AdsObjectTypes").CAMPAIGN_GROUP
            ) {
              var l = (function (e) {
                {
                  var t = e;
                  if (typeof t != "string")
                    return o("AdsStrongIDRejectionLogger")
                      .StrongIDRejectionReason.InvalidFBIDType;
                }
                return e === ""
                  ? o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                      .EmptyFBID
                  : o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                      .WrongLevel;
              })(e);
              return (
                s.has(l) ||
                  (s.add(l),
                  o("AdsStrongIDRejectionLogger").logStrongIDRejection(
                    o("AdsStrongIDRejectionLogger").StrongIDReadAPI
                      .CampaignCachedFields,
                    l,
                  )),
                r("LoadObject").empty({ creatorModuleID: i.id })
              );
            }
            return this.getCachedByFields(e, n);
          }),
          (n.getRecordWithStrongID = function (t) {
            var e = t.fbid,
              n = t.type;
            if (
              typeof e != "string" ||
              e === "" ||
              n !== r("AdsObjectTypes").CAMPAIGN_GROUP
            ) {
              var a = (function (e) {
                {
                  var t = e;
                  if (typeof t != "string")
                    return o("AdsStrongIDRejectionLogger")
                      .StrongIDRejectionReason.InvalidFBIDType;
                }
                return e === ""
                  ? o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                      .EmptyFBID
                  : o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                      .WrongLevel;
              })(e);
              return (
                o("AdsStrongIDRejectionLogger").logStrongIDRejection(
                  o("AdsStrongIDRejectionLogger").StrongIDReadAPI
                    .CampaignFullRecord,
                  a,
                ),
                r("LoadObject").empty({ creatorModuleID: i.id })
              );
            }
            return this.getRecord(e);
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
    u.__moduleID = i.id;
    var c = new u(e || (e = r("AdsDataAtom")));
    l.default = c;
  },
  98,
);
