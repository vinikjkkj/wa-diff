__d(
  "AdsCFAppDestinationDataProviderPlugin",
  [
    "AdsCFCampaignSelectAppStore",
    "AdsCFDestinationDataDispatcher",
    "LoadObjectMap",
    "ads-lib-urllib",
    "adsCFGetAccountAPIState_HACK",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: function (t) {
          return r("LoadObjectMap").create(function (e) {
            (t(function (t) {
              return t.setLoading(e);
            }),
              e.forEach(function (e) {
                var t = r("adsCFGetAccountAPIState_HACK")();
                if (r("ads-lib-urllib").isUrl(e))
                  o("AdsCFDestinationDataDispatcher").loadAppByStoreURL(
                    e,
                    t.account_id,
                  );
                else {
                  var n = r("AdsCFCampaignSelectAppStore").getState()
                    .selectedAppStore;
                  o("AdsCFDestinationDataDispatcher").loadAppByAppID(
                    e,
                    t.account_id,
                    n,
                  );
                }
              }));
          });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
