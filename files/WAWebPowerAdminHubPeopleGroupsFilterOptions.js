__d(
  "WAWebPowerAdminHubPeopleGroupsFilterOptions",
  [
    "fbt",
    "WAWebPowerAdminHubPeopleGroupsCell.react",
    "WAWebWidToJid",
    "intlNumUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e, t, n) {
      var r = new Map();
      for (var a of n)
        for (var i of a.groupIds) {
          var l;
          r.set(i, ((l = r.get(i)) != null ? l : 0) + 1);
        }
      return e
        .map(function (e) {
          var n,
            a,
            i,
            l = o("WAWebWidToJid").widToGroupJid(e.id);
          return {
            count: (n = r.get(l)) != null ? n : 0,
            id: l,
            name:
              (a = (i = t.get(l)) == null ? void 0 : i.name) != null ? a : "",
          };
        })
        .sort(function (e, t) {
          return o(
            "WAWebPowerAdminHubPeopleGroupsCell.react",
          ).comparePeopleGroupNames(e.name, t.name);
        });
    }
    function u(e, t, n) {
      var o,
        a = e.ids,
        i = e.requiresMatch;
      if (a.length === 0) return i ? s._(/*BTDS*/ "") : n;
      var l =
        a.length === 1 ? ((o = t.get(a[0])) == null ? void 0 : o.name) : null;
      return l != null && l !== ""
        ? s._(/*BTDS*/ "", [s._param("group name", l)])
        : s._(/*BTDS*/ "", [
            s._param(
              "number of groups",
              r("intlNumUtils").formatNumberWithThousandDelimiters(a.length, 0),
            ),
          ]);
    }
    ((l.getPeopleGroupOptions = e), (l.getPeopleGroupsChipLabel = u));
  },
  226,
);
