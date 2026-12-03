__d(
  "WAWebContactsAndGroupsSearchMatches",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    var e = ["contacts", "groups", "communities"];
    function u(t) {
      return e.some(function (e) {
        return t[e] > 0;
      });
    }
    function c(e, t, n, r) {
      var o = function (a) {
        var o = a === t ? !n : r;
        return o ? e[a] : 0;
      };
      return {
        communities: o("communities"),
        contacts: o("contacts"),
        groups: o("groups"),
      };
    }
    function d(t, n) {
      return [n]
        .concat(
          e.filter(function (e) {
            return e !== n;
          }),
        )
        .filter(function (e) {
          return t[e] > 0;
        });
    }
    function m(e, t) {
      return s._(/*BTDS*/ "", [s._param("filter", e), s._param("query", t)]);
    }
    ((l.SEARCH_MATCH_VIEWS = e),
      (l.hasOtherMatches = u),
      (l.getOtherMatchCounts = c),
      (l.getOtherMatchViews = d),
      (l.getNoFilterMatchesTitle = m));
  },
  226,
);
