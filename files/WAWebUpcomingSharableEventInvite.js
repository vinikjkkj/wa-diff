__d(
  "WAWebUpcomingSharableEventInvite",
  ["WAWebSharableEventInviteStatus", "WAWebSharableEventTiming"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = e.sharableEventInviteEndTime,
        r = e.sharableEventInviteId,
        a = e.sharableEventInviteIsCanceled,
        i = e.sharableEventInviteStartTime,
        l = e.sharableEventInviteStatus;
      return (
        r != null &&
        r !== "" &&
        i != null &&
        !o("WAWebSharableEventInviteStatus").isSharableEventInviteAccessLost(
          l,
        ) &&
        !o("WAWebSharableEventInviteStatus").isSharableEventInviteCanceled(
          l,
          a,
        ) &&
        l !==
          o("WAWebSharableEventInviteStatus").SharableEventInviteStatus
            .Suspended &&
        o("WAWebSharableEventTiming").computeSharableEventEffectiveEndTsSec({
          startTsSec: i,
          endTsSec: n,
        }) > t
      );
    }
    l.isUpcomingSharableEventInvite = e;
  },
  98,
);
