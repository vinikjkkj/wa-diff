__d(
  "WAWebContactsAndGroupsOutcomeWatch",
  [
    "WAWebChatCollection",
    "WAWebChatGetters",
    "WAWebContactsAndGroupsLogging",
    "WAWebFrontendContactGetters",
    "WAWebMuteGetters",
    "WAWebUIListener",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e4,
      s = new Map();
    function u(t, n) {
      var r,
        a = n.events,
        i = n.isDone,
        l = n.key;
      if (
        ((r = s.get(l)) == null || r(),
        !o("WAWebContactsAndGroupsLogging").isPeopleLoggingEnabled() || i())
      )
        return;
      var u = o("WAWebContactsAndGroupsLogging").getPeopleVisitContext(),
        c = a.map(function (e) {
          var t = e.event,
            n = e.source;
          return new (o("WAWebUIListener").Listener)(n, t, m);
        }),
        d = window.setTimeout(p, e);
      (c.forEach(function (e) {
        return e.engage();
      }),
        s.set(l, p));
      function m() {
        i() &&
          (p(),
          o("WAWebContactsAndGroupsLogging").logPeopleOutcome(
            babelHelpers.extends({}, t, { isSuccessful: !0 }),
            u,
          ));
      }
      function p() {
        (window.clearTimeout(d),
          c.forEach(function (e) {
            return e.disengage();
          }),
          s.get(l) === p && s.delete(l));
      }
    }
    function c(e) {
      var t,
        n = (t = e.groupMetadata) == null ? void 0 : t.participants,
        r = (n == null ? void 0 : n.iAmMember()) === !0;
      return {
        events: [
          { event: "remove", source: o("WAWebChatCollection").ChatCollection },
          { event: "change:isReadOnly", source: e },
        ].concat(n != null ? [{ event: "remove", source: n }] : []),
        isDone: function () {
          return (
            o("WAWebChatCollection").ChatCollection.get(e.id) == null ||
            o("WAWebChatGetters").getIsReadOnly(e) ||
            (r && (n == null ? void 0 : n.iAmMember()) === !1)
          );
        },
        key: "left:" + e.id.toString(),
      };
    }
    function d(e) {
      return {
        events: [{ event: "change:expiration", source: e.mute }],
        isDone: function () {
          return o("WAWebMuteGetters").getIsMuted(e.mute);
        },
        key: "muted:" + e.id.toString(),
      };
    }
    function m(e, t) {
      return {
        events: [{ event: "change:isContactBlocked", source: e }],
        isDone: function () {
          return o("WAWebFrontendContactGetters").getIsContactBlocked(e) === t;
        },
        key: "blocked:" + e.id.toString(),
      };
    }
    function p(e) {
      return {
        events: [{ event: "change:membershipApprovalRequest", source: e }],
        isDone: function () {
          return e.membershipApprovalRequest;
        },
        key: "join_requested:" + e.id.toString(),
      };
    }
    function _(e) {
      return {
        events: [
          { event: "add", source: o("WAWebChatCollection").ChatCollection },
          {
            event: "change:isReadOnly",
            source: o("WAWebChatCollection").ChatCollection,
          },
        ],
        isDone: function () {
          var t = o("WAWebChatCollection").ChatCollection.get(e);
          return t != null && !o("WAWebChatGetters").getIsReadOnly(t);
        },
        key: "joined:" + e.toString(),
      };
    }
    ((l.watchPeopleOutcome = u),
      (l.getLeftWatch = c),
      (l.getMutedWatch = d),
      (l.getBlockedWatch = m),
      (l.getJoinRequestedWatch = p),
      (l.getJoinedWatch = _));
  },
  98,
);
