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
    "WAWebUserPrefsMeUser",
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
        s,
        u = [],
        c = new Set(),
        d = [],
        m = new Set(),
        p = o("WAWebUserPrefsMeUser").getMaybeMePnUser();
      (p && (l = o("WAWebContactCollection").ContactCollection.get(p)),
        i == null ||
          i.forEach(function (e) {
            o("WAWebContactGetters").getIsMe(e.contact) ||
              (e != null && e.isSuperAdmin
                ? (s = e.contact)
                : e != null && e.isAdmin
                  ? (u.push(e.contact), c.add(e.id.toString()))
                  : (d.push(e.contact), m.add(e.id.toString())));
          }));
      var _ = function (t) {
          var e;
          return (
            m.has(t.toString()) ||
            c.has(t.toString()) ||
            t.equals((e = s) == null ? void 0 : e.id) ||
            o("WAWebUserUtils").isMeAccount(t)
          );
        },
        f = function (t) {
          return !_(t) && r === t.isLid();
        };
      i != null &&
        i.iAmAdmin() &&
        (n == null ||
          n.forEach(function (e) {
            var t = e.contact,
              n = o("WAWebWidFactory").asUserWidOrThrow(t.id),
              r = o("WAWebApiContact").getAlternateUserWid(n),
              a = f(n) && (r == null || !_(r));
            a && (d.push(t), m.add(n.toString()));
          }));
      var g = [];
      a.length &&
        (g = e(a, function (e) {
          return e.id.isUser() && f(e.id);
        }));
      var h = [];
      return (l && h.push(l), s && h.push(s), (h = h.concat(u, d, g)), h);
    }
    ((l.getMembersMyselfSharesSubgroupsWith = e),
      (l.mergeAndSortCommunityParticipants = s));
  },
  98,
);
