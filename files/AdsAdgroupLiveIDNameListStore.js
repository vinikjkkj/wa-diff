__d(
  "AdsAdgroupLiveIDNameListStore",
  [
    "AdsAdgroupListBatchLoadedDataActionFlux",
    "AdsAdgroupLiveListDataManager",
    "AdsDataAtom",
    "FluxLoadObjectStore",
    "adsCFGetAccountAPIState_HACK",
    "adsDraftIsApplicationIDPowerEditor",
    "immutable",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["campaign_id"],
      s = ["adset_id"],
      u,
      c = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.reduce = function (t, n) {
            var e = this,
              a = n.action;
            return (
              r("observeRuntimeType")(
                t,
                "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.reduce.state",
              ),
              r("adsDraftIsApplicationIDPowerEditor")(a.adsApplicationID)
                ? r("observeRuntimeType")(
                    (function (n) {
                      if (
                        ((typeof n == "object" && n !== null) ||
                          typeof n == "function") &&
                        "actionType" in n &&
                        n.actionType ===
                          o("AdsAdgroupListBatchLoadedDataActionFlux")
                            .actionType
                      ) {
                        var r = n;
                        return e.__handleListBatchLoaded(r, t);
                      }
                      return t;
                    })(a),
                    "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.reduce.return",
                  )
                : r("observeRuntimeType")(
                    t,
                    "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.reduce.return",
                  )
            );
          }),
          (a.__handleListBatchLoaded = function (n, o) {
            var t = this;
            (r("observeRuntimeType")(
              n,
              "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.__handleListBatchLoaded.action",
            ),
              r("observeRuntimeType")(
                o,
                "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.__handleListBatchLoaded.state",
              ));
            var a = o;
            return (
              n.responses.forEach(function (n, o) {
                if (n[0] && n[0].adset_id) {
                  var i = r("immutable").List(
                    n.map(function (t) {
                      var n = t.campaign_id,
                        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
                      return r;
                    }),
                  );
                  i.groupBy(function (e) {
                    return e.adset_id;
                  }).forEach(function (e, n) {
                    e != null &&
                      (a = t.__handleOne(
                        a,
                        n,
                        e
                          .map(function (e) {
                            var t = e.adset_id,
                              n = babelHelpers.objectWithoutPropertiesLoose(
                                e,
                                s,
                              );
                            return n;
                          })
                          .toArray(),
                      ));
                  });
                }
                n.length === 0 && (a = t.__handleOne(a, o, []));
              }),
              r("observeRuntimeType")(
                a,
                "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.__handleListBatchLoaded.return",
              )
            );
          }),
          (a.__loadAll = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.__loadAll.campaignIDs",
            );
            var e = r("adsCFGetAccountAPIState_HACK")().account_id;
            o(
              "AdsAdgroupLiveListDataManager",
            ).AdsAdgroupLiveListDataManager.loadForCampaigns(e, t);
          }),
          (a.getForCampaign = function (t, n) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.getForCampaign.campaignID",
              ),
              r("observeRuntimeType")(
                this.get(n),
                "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.getForCampaign.return",
              )
            );
          }),
          (a.getForCampaigns = function (t, n) {
            return (
              r("observeRuntimeType")(
                n,
                "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.getForCampaigns.campaignIDs",
              ),
              r("observeRuntimeType")(
                this.getAll(n),
                "AdsAdgroupLiveIDNameListStore.AdsAdgroupLiveIDNameListStoreClass.getForCampaigns.return",
              )
            );
          }),
          (a.__getChunkSize = function () {
            return 1e3;
          }),
          n
        );
      })(r("FluxLoadObjectStore"));
    c.__moduleID = i.id;
    var d = new c(u || (u = r("AdsDataAtom")));
    ((l.AdsAdgroupLiveIDNameListStoreClass = c),
      (l.AdsAdgroupLiveIDNameListStore = d));
  },
  98,
);
