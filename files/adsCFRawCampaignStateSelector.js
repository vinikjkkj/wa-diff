__d(
  "adsCFRawCampaignStateSelector",
  ["AdsCFCampaignStore_DO_NOT_USE", "adsCreateStoreSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreSelector")(
        [r("AdsCFCampaignStore_DO_NOT_USE")],
        function () {
          return r("AdsCFCampaignStore_DO_NOT_USE").getState();
        },
        { name: i.id + ".adsCFRawCampaignStateSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
