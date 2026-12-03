__d(
  "WAWebSlashCommandTaskAssignees",
  [
    "WAWebChatGetters",
    "WAWebEmployeeCommandExtensionTransport",
    "WAWebEmployeeCommandLimits",
    "WAWebLidMigrationUtils",
    "WAWebNoop",
    "WAWebOrgMemberContactName",
    "WAWebPhoneNumberSearch",
    "WAWebSlashCommandCoworkers",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      kind: "none",
      owner: null,
      ownerName: null,
      ownerIsPeer: !1,
      subscribers: [],
      ownerPhone: null,
      subscriberPhones: [],
      peerSubscribed: !1,
      assigning: !1,
    };
    function s(t) {
      var n, r, a;
      if (
        !o(
          "WAWebEmployeeCommandExtensionTransport",
        ).isEmployeeCommandExtensionAssigning()
      )
        return e;
      var i = _(
          p(
            o("WAWebSlashCommandCoworkers").getMentionedPeople(
              (n = t.mentions) != null ? n : [],
            ),
          ),
        ),
        l = p(m(t))[0],
        s = i[0],
        u = babelHelpers.arrayLikeToArray(i).slice(1),
        c = _(
          l != null && l.phone !== (s == null ? void 0 : s.phone)
            ? [l].concat(u)
            : u,
        ).slice(
          0,
          o("WAWebEmployeeCommandLimits").HANDOFF_LIMITS.taskAssignees -
            (s != null ? 1 : 0),
        );
      return {
        kind: d(s, l),
        owner: (r = s == null ? void 0 : s.wid) != null ? r : null,
        ownerName: s != null ? f(t, s.wid) : null,
        ownerIsPeer: s != null && g(t, s.wid),
        subscribers: c.map(function (e) {
          var t = e.wid;
          return t;
        }),
        ownerPhone: (a = s == null ? void 0 : s.phone) != null ? a : null,
        subscriberPhones: c.map(function (e) {
          var t = e.phone;
          return t;
        }),
        peerSubscribed:
          l != null &&
          c.some(function (e) {
            var t = e.phone;
            return t === l.phone;
          }),
        assigning: !0,
      };
    }
    function u(e, t) {
      if (e.assigning)
        return t == null
          ? e.ownerPhone != null || e.subscriberPhones.length > 0
            ? void 0
            : "none"
          : t.assigned === 1
            ? "mention"
            : e.peerSubscribed && t.subscribed === e.subscriberPhones.length
              ? "peer"
              : "none";
    }
    function c(e, t) {
      var n;
      return o(
        "WAWebEmployeeCommandExtensionTransport",
      ).isEmployeeCommandExtensionAssigning()
        ? o("WAWebSlashCommandCoworkers").watchCoworkers(
            [].concat(
              o("WAWebSlashCommandCoworkers").getMentionedPeople(
                (n = e.mentions) != null ? n : [],
              ),
              m(e),
            ),
            t,
          )
        : r("WAWebNoop");
    }
    function d(e, t) {
      return e != null ? "mention" : t != null ? "peer" : "none";
    }
    function m(e) {
      var t = e.chat;
      return !o("WAWebChatGetters").getIsGroup(t) &&
        o("WAWebSlashCommandCoworkers").isOtherPerson(t.id)
        ? [t.id]
        : [];
    }
    function p(e) {
      return e.flatMap(function (e) {
        var t = o("WAWebSlashCommandCoworkers").getCoworkerPhone(e);
        return t != null ? [{ wid: e, phone: t }] : [];
      });
    }
    function _(e) {
      return e.filter(function (t, n) {
        return (
          e.findIndex(function (e) {
            var n = e.phone;
            return n === t.phone;
          }) === n
        );
      });
    }
    function f(e, t) {
      var n,
        r,
        a,
        i = e.mentions,
        l =
          i == null ||
          (n = i.find(function (e) {
            var n = e.wid;
            return n.equals(t);
          })) == null
            ? void 0
            : n.name,
        s =
          (r = o("WAWebOrgMemberContactName").getKnownOrgMember(
            o("WAWebLidMigrationUtils").toUserLid(t),
          )) == null
            ? void 0
            : r.memberName;
      return (a = o("WAWebSlashCommandCoworkers").getContactName(t)) != null
        ? a
        : [l, s].find(function (e) {
            return (
              e != null &&
              e !== "" &&
              !o("WAWebPhoneNumberSearch").isPhoneNumberLike(e)
            );
          });
    }
    function g(e, t) {
      var n,
        r = e.chat;
      if (o("WAWebChatGetters").getIsGroup(r)) return !1;
      var a = r.accountLid;
      return (
        t.equals(r.id) ||
        (a != null &&
          ((n = o("WAWebLidMigrationUtils").toUserLid(t)) == null
            ? void 0
            : n.equals(a)) === !0)
      );
    }
    ((l.getTaskAssignees = s),
      (l.getAssigneeKindToLog = u),
      (l.watchTaskAssignees = c));
  },
  98,
);
