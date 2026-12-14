__d(
  "WAWebWorkDirectoryFilters",
  ["WAWebContactComparator", "WAWebL10NAccentFold"],
  function (t, n, r, o, a, i, l) {
    var e = ["team", "role", "location"];
    function s(e, t) {
      var n = Array.from(c(t));
      if (n.length === 0) return e;
      var r = f();
      return e.filter(function (e) {
        return n.every(function (t) {
          var n = t[0],
            o = t[1];
          return o.has(r(y(e, n)));
        });
      });
    }
    function u(e) {
      var t,
        n = e.field,
        r = e.filters,
        a = e.members,
        i = e.searchResults,
        l = Array.from((t = r.get(n)) != null ? t : []),
        u = new Map(r);
      u.delete(n);
      var c = d(s(i, u), n);
      for (var p of l) {
        var _,
          f = g(p);
        c.set(f, (_ = c.get(f)) != null ? _ : 0);
      }
      var h = m(a, n, l),
        y = o("WAWebContactComparator").getCollator();
      return Array.from(c, function (e) {
        var t = e[0],
          n = e[1];
        return { count: n, key: t, name: t == null ? null : h.get(t) };
      }).toSorted(function (e, t) {
        var n, r;
        return (
          +(e.name == null) - +(t.name == null) ||
          y.compare(
            (n = e.name) != null ? n : "",
            (r = t.name) != null ? r : "",
          )
        );
      });
    }
    function c(e) {
      var t = new Map();
      for (var n of e) {
        var r = n[0],
          o = n[1];
        o.size > 0 && t.set(r, new Set(Array.from(o, g)));
      }
      return t;
    }
    function d(e, t) {
      var n = f(),
        r = new Map();
      for (var o of e) {
        var a,
          i = n(y(o, t));
        r.set(i, ((a = r.get(i)) != null ? a : 0) + 1);
      }
      return r;
    }
    function m(e, t, n) {
      var r = new Map();
      for (var a of e) p(r, y(a, t), 1);
      for (var i of n) p(r, i, 0);
      var l = new Map();
      for (var s of r.keys()) {
        var u = o("WAWebL10NAccentFold").accentFold(s),
          c = l.get(u);
        (c == null || _(r, s, c)) && l.set(u, s);
      }
      return l;
    }
    function p(e, t, n) {
      var r = h(t);
      if (r != null) {
        var o;
        e.set(r, ((o = e.get(r)) != null ? o : 0) + n);
      }
    }
    function _(e, t, n) {
      var r,
        o,
        a = (r = e.get(t)) != null ? r : 0,
        i = (o = e.get(n)) != null ? o : 0;
      return a > i || (a === i && t < n);
    }
    function f() {
      var e = new Map();
      return function (t) {
        return (e.has(t) || e.set(t, g(t)), e.get(t));
      };
    }
    function g(e) {
      var t = h(e);
      return t == null ? null : o("WAWebL10NAccentFold").accentFold(t);
    }
    function h(e) {
      var t = e == null ? void 0 : e.trim();
      return t == null || t === "" ? null : t;
    }
    function y(e, t) {
      return t === "location"
        ? e.location
        : t === "role"
          ? e.designation
          : t === "team"
            ? e.team
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    ((l.WORK_DIRECTORY_FILTER_FIELDS = e),
      (l.applyWorkDirectoryFilters = s),
      (l.getWorkDirectoryFilterOptions = u),
      (l.getWorkDirectoryFilterKey = g));
  },
  98,
);
