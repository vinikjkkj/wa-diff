__d(
  "WAWebPowerAdminHubPeopleGroupsFilterOptions",
  [
    "fbt",
    "WAWebPowerAdminHubDate",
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
            l,
            s = o("WAWebWidToJid").widToGroupJid(e.id);
          return {
            count: (n = r.get(s)) != null ? n : 0,
            creation: (a = e.groupMetadata) == null ? void 0 : a.creation,
            id: s,
            name:
              (i = (l = t.get(s)) == null ? void 0 : l.name) != null ? i : "",
          };
        })
        .sort(function (e, t) {
          return o(
            "WAWebPowerAdminHubPeopleGroupsCell.react",
          ).comparePeopleGroupNames(e.name, t.name);
        });
    }
    function u(e) {
      var t = new Set(),
        n = new Set();
      return (
        e.forEach(function (e) {
          var r = e.name;
          (t.has(r) && n.add(r), t.add(r));
        }),
        n
      );
    }
    function c(e, t) {
      var n = e.creation,
        r = e.name;
      return t.has(r) && n != null && n > 0
        ? s._(/*BTDS*/ "", [
            s._param(
              "date",
              o("WAWebPowerAdminHubDate").formatPowerAdminHubDate(n),
            ),
          ])
        : null;
    }
    function d(e, t, n) {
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
    ((l.getPeopleGroupOptions = e),
      (l.getSharedPeopleGroupNames = u),
      (l.getPeopleGroupOptionSubtitle = c),
      (l.getPeopleGroupsChipLabel = d));
  },
  226,
);
