__d(
  "WAWebApplySharableEventUpdate",
  [
    "WAWebEventEmitter",
    "WAWebMsgCollection",
    "WAWebSharableEventCollection",
    "WAWebSharableEventCreatorPushNameCollection",
    "WAWebSharableEventInviteeCollection",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new (r("WAWebEventEmitter"))();
    function s(t) {
      var n,
        r,
        a,
        i,
        l,
        s,
        u,
        c,
        d = (n = t.deletedEventIds) != null ? n : [];
      (d.length > 0 &&
        (o(
          "WAWebSharableEventInviteeCollection",
        ).SharableEventInviteeCollection.removeEvents(d),
        o("WAWebSharableEventCollection").SharableEventCollection.remove(d)),
        o(
          "WAWebSharableEventCreatorPushNameCollection",
        ).SharableEventCreatorPushNameCollection.addRows(
          (r = t.creatorPushNames) != null ? r : [],
        ));
      var m = (a = t.events) != null ? a : [],
        p = ((i = t.inviteeLists) != null ? i : []).filter(function (e) {
          var t = e.eventId,
            n = m.find(function (e) {
              return e.eventId === t;
            });
          return (
            n == null ||
            !o(
              "WAWebSharableEventCollection",
            ).SharableEventCollection.hasNewerInvitationThan(
              t,
              n.lastInvitationUpdatedTsUsec,
            )
          );
        });
      (o("WAWebSharableEventCollection").SharableEventCollection.addRows(m),
        p.forEach(function (e) {
          var t = e.eventId,
            n = e.rows;
          return o(
            "WAWebSharableEventInviteeCollection",
          ).SharableEventInviteeCollection.replaceEventRows(t, n);
        }),
        o(
          "WAWebSharableEventInviteeCollection",
        ).SharableEventInviteeCollection.addRows(
          (l = t.invitees) != null ? l : [],
        ),
        o(
          "WAWebSharableEventCollection",
        ).SharableEventCollection.applyUnseenChanges(
          (s = t.unseenChanges) != null ? s : [],
          (u = t.seenEventIds) != null ? u : [],
        ));
      var _ = (c = t.inviteMessages) != null ? c : [];
      for (var f of _) {
        var g,
          h = f.fields,
          y = f.msgKey;
        (g = o("WAWebMsgCollection").MsgCollection.get(y)) == null || g.set(h);
      }
      _.length > 0 &&
        e.trigger(
          "changed",
          _.map(function (e) {
            var t = e.msgKey;
            return t;
          }),
        );
    }
    ((l.sharableEventInviteMessageEvents = e),
      (l.applySharableEventUpdate = s));
  },
  98,
);
