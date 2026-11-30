__d(
  "AdAccountClientEdges-ads_pe_draft_sync-resolver",
  [
    "AdAccountClientEdgesAdsPeDraftSyncResolverFragment.graphql",
    "AdsAdAccountClientEdgesIDUtils",
    "RelayHooks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var r = o("RelayHooks").readFragment(
        e !== void 0
          ? e
          : (e = n(
              "AdAccountClientEdgesAdsPeDraftSyncResolverFragment.graphql",
            )),
        t,
      );
      return {
        id: o(
          "AdsAdAccountClientEdgesIDUtils",
        ).adAccountClientEdgesIDToLegacyAccountID(r.id),
      };
    }
    l.ads_pe_draft_sync = s;
  },
  98,
);
