__d(
  "WAWebMarkSharableEventTabSeenAction",
  [
    "WATimeUtils",
    "WAWebSharableEventCollection",
    "WAWebSharableEventStorageEnums",
    "WAWebSharableEventTabSeenChanges",
    "WAWebSharableEventTiming",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WATimeUtils").unixTime(),
        t = babelHelpers.extends(
          {},
          o(
            "WAWebSharableEventTabSeenChanges",
          ).getSharableEventTabSeenChanges(),
        );
      (o("WAWebSharableEventCollection").SharableEventCollection.forEach(
        function (n) {
          n.unseenChangeFlags > 0 &&
          n.status !==
            o("WAWebSharableEventStorageEnums").SharableEventStoredStatus
              .Canceled &&
          o("WAWebSharableEventTiming").computeSharableEventEffectiveEndTsSec(
            n,
          ) > e
            ? (t[n.id] = n.lastChangeTsUsec)
            : delete t[n.id];
        },
      ),
        o("WAWebSharableEventTabSeenChanges").saveSharableEventTabSeenChanges(
          t,
        ),
        o(
          "WAWebSharableEventCollection",
        ).SharableEventCollection.updateUnseenChangesEnd());
    }
    l.markSharableEventTabSeen = e;
  },
  98,
);
