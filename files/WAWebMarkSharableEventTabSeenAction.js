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
      var e = o(
        "WAWebSharableEventTabSeenChanges",
      ).readSharableEventTabSeenChanges();
      if (e != null) {
        var t = o("WATimeUtils").unixTime(),
          n = babelHelpers.extends({}, e);
        (o("WAWebSharableEventCollection").SharableEventCollection.forEach(
          function (e) {
            e.unseenChangeFlags > 0 &&
            e.status !==
              o("WAWebSharableEventStorageEnums").SharableEventStoredStatus
                .Canceled &&
            o("WAWebSharableEventTiming").computeSharableEventEffectiveEndTsSec(
              e,
            ) > t
              ? (n[e.id] = e.lastChangeTsUsec)
              : delete n[e.id];
          },
        ),
          o("WAWebSharableEventTabSeenChanges").saveSharableEventTabSeenChanges(
            n,
          ),
          o(
            "WAWebSharableEventCollection",
          ).SharableEventCollection.updateUnseenChangesEnd());
      }
    }
    l.markSharableEventTabSeen = e;
  },
  98,
);
