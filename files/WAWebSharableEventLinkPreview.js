__d(
  "WAWebSharableEventLinkPreview",
  [
    "Promise",
    "WAWebSharableEventCollection",
    "WAWebSharableEventInviteeCollection",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      var n = e.creatorPushName,
        r = e.event,
        a = e.invitees,
        i = e.region;
      (o("WAWebSharableEventCollection").SharableEventCollection.addLinkPreview(
        r,
        { linkToken: t, region: i, linkCreatorPushName: n },
      ),
        o(
          "WAWebSharableEventInviteeCollection",
        ).SharableEventInviteeCollection.replaceEventRows(r.eventId, a));
    }
    var u = new Map();
    function c(t) {
      var r;
      return (
        u.set(t, ((r = u.get(t)) != null ? r : 0) + 1),
        function () {
          var r,
            o = (r = u.get(t)) != null ? r : 0;
          if (o > 1) {
            u.set(t, o - 1);
            return;
          }
          (u.delete(t),
            (e || (e = n("Promise"))).resolve().then(function () {
              u.has(t) || m(t);
            }));
        }
      );
    }
    function d(e) {
      var t;
      return (t = o("WAWebSharableEventCollection").SharableEventCollection.get(
        e,
      )) == null
        ? void 0
        : t.linkToken;
    }
    function m(e) {
      d(e) != null &&
        (o(
          "WAWebSharableEventInviteeCollection",
        ).SharableEventInviteeCollection.removeEvents([e]),
        o("WAWebSharableEventCollection").SharableEventCollection.remove(e));
    }
    function p(e) {
      var t;
      (t = o("WAWebSharableEventCollection").SharableEventCollection.get(e)) ==
        null || t.set({ linkToken: null });
    }
    ((l.showSharableEventLinkPreview = s),
      (l.retainSharableEventLinkPreview = c),
      (l.getSharableEventLinkToken = d),
      (l.dropSharableEventLinkPreview = m),
      (l.endSharableEventLinkPreview = p));
  },
  98,
);
