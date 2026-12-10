__d(
  "WAWebGroupsWithSameMembers",
  [
    "WAWebContactGetters",
    "WAWebGroupMetadataCollection",
    "WAWebLidMigrationUtils",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return r("WAWebGroupMetadataCollection").filter(function (n) {
        return (t == null || n.subject === t) && s(n, e);
      });
    }
    function s(e, t) {
      var n = e.participants.filter(function (e) {
        return !o("WAWebContactGetters").getIsMe(e.contact);
      });
      if (n.length !== t.length) return !1;
      var a = [].concat(t).sort(function (e, t) {
          return e.id.toString().localeCompare(t.id.toString());
        }),
        i = n.sort(function (e, t) {
          return e.id.toString().localeCompare(t.id.toString());
        });
      return a.every(function (e, t) {
        return r("WAWebWid").equals.apply(
          r("WAWebWid"),
          o("WAWebLidMigrationUtils").toCommonAddressingMode(e.id, i[t].id),
        );
      });
    }
    l.findGroupsWithSameMembers = e;
  },
  98,
);
