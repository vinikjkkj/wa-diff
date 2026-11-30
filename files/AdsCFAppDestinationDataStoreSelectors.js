__d(
  "AdsCFAppDestinationDataStoreSelectors",
  [
    "AdsCFAppDestinationDataProvider",
    "LoadObject",
    "adsCreateStoreSelector",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsCFAppDestinationDataProvider").toFluxStore(),
      s = r("LoadObject").empty({ creatorModuleID: i.id }),
      u = r("adsCreateStoreSelector")(
        [e],
        function (n) {
          var t,
            o,
            a = n.campaign,
            i = (t = a.promoted_object) == null ? void 0 : t.application_id,
            l = (o = a.promoted_object) == null ? void 0 : o.object_store_url;
          return r("isTruthy")(i)
            ? e.getState().get(i)
            : r("isTruthy")(l)
              ? e.getState().get(l)
              : s;
        },
        { name: i.id + ".getByCampaign" },
      );
    l.getByCampaign = u;
  },
  98,
);
