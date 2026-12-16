__d(
  "WAWebCommunityParticipantsUtils",
  [
    "WAWebApiContact",
    "WAWebContactCollection",
    "WAWebContactComparator",
    "WAWebContactGetters",
    "WAWebGroupMetadataCollection",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = new Set(),
        a = e
          .flatMap(function (e) {
            var a = r("WAWebGroupMetadataCollection").assertGet(e.toString()),
              i =
                o("WAWebGroupMetadataGetters").getGroupType(a) ===
                o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
                  ? a.participants.getAdmins()
                  : a.participants.toArray();
            return i
              .map(function (e) {
                var t = e.contact;
                return t;
              })
              .filter(function (e) {
                return n.has(e.id.toString())
                  ? !1
                  : n.add(e.id.toString()) && t(e);
              });
          })
          .sort(o("WAWebContactComparator").ContactComparator);
      return a;
    }
    function s(t) {
      var n = t.CAGParticipants,
        r = t.isLidAddressingMode,
        a = t.joinedSubgroups,
        i = t.parentGroupMembers,
        l,
        s = [],
        u = new Set(),
        c = [],
        d = new Set(),
        m = o("WAWebContactCollection").ContactCollection.get(
          o("WAWebUserUtils").getMeUserOrThrow(),
        );
      i == null ||
        i.forEach(function (e) {
          o("WAWebContactGetters").getIsMe(e.contact) ||
            (e != null && e.isSuperAdmin
              ? (l = e.contact)
              : e != null && e.isAdmin
                ? (s.push(e.contact), u.add(e.id.toString()))
                : (c.push(e.contact), d.add(e.id.toString())));
        });
      var p = function (t) {
          var e;
          return (
            d.has(t.toString()) ||
            u.has(t.toString()) ||
            t.equals((e = l) == null ? void 0 : e.id) ||
            o("WAWebUserUtils").isMeAccount(t)
          );
        },
        _ = function (t) {
          return !p(t) && r === t.isLid();
        };
      i != null &&
        i.iAmAdmin() &&
        (n == null ||
          n.forEach(function (e) {
            var t = e.contact,
              n = o("WAWebWidFactory").asUserWidOrThrow(t.id),
              r = o("WAWebApiContact").getAlternateUserWid(n),
              a = _(n) && (r == null || !p(r));
            a && (c.push(t), d.add(n.toString()));
          }));
      var f = [];
      a.length &&
        (f = e(a, function (e) {
          return e.id.isUser() && _(e.id);
        }));
      var g = [];
      return (m && g.push(m), l && g.push(l), (g = g.concat(s, c, f)), g);
    }
    ((l.getMembersMyselfSharesSubgroupsWith = e),
      (l.mergeAndSortCommunityParticipants = s));
  },
  98,
);
