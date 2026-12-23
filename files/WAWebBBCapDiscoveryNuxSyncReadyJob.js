__d(
  "WAWebBBCapDiscoveryNuxSyncReadyJob",
  ["WAWebGetCollectionVersion", "WAWebSyncdConst"],
  function (t, n, r, o, a, i, l) {
    async function e() {
      var e = await o(
        "WAWebGetCollectionVersion",
      ).getCollectionVersionInTransaction(
        o("WAWebSyncdConst").CollectionName.RegularLow,
      );
      return (
        (e == null ? void 0 : e.version) != null &&
        e.state === o("WAWebSyncdConst").CollectionSyncState.UpToDate
      );
    }
    l.isNuxSyncBootstrapped = e;
  },
  98,
);
