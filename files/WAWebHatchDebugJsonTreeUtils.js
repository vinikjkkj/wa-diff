__d(
  "WAWebHatchDebugJsonTreeUtils",
  [],
  function (t, n, r, o, a, i) {
    var e = 2,
      l = 100,
      s = 8,
      u = 2e3,
      c = new WeakMap();
    function d(e) {
      return Array.isArray(e) ? e.length : h(e) ? g(e).length : 0;
    }
    function m(e) {
      return Array.isArray(e)
        ? "[" + f(e.length, "item") + "]"
        : h(e)
          ? "{" + f(g(e).length, "key") + "}"
          : typeof e == "string"
            ? JSON.stringify(e)
            : String(e);
    }
    function p(e, t) {
      return Array.isArray(e)
        ? e.slice(0, t).map(function (e, t) {
            return { label: String(t), value: e };
          })
        : h(e)
          ? g(e)
              .slice(0, t)
              .map(function (t) {
                return { label: JSON.stringify(t), value: e[t] };
              })
          : [];
    }
    function _(t) {
      for (
        var n = new Set(), r = [{ depth: 0, value: t }], o = 0, a = 0;
        a < r.length;
        a++
      ) {
        var i = r[a],
          c = i.depth,
          m = i.value,
          _ = Math.min(d(m), l);
        if (!(c >= s || _ === 0)) {
          var f = c < e ? 0 : _;
          if (o + f > u) break;
          ((o += f), n.add(m));
          for (var g of p(m, l)) r.push({ depth: c + 1, value: g.value });
        }
      }
      return n;
    }
    function f(e, t) {
      return e === 0 ? "" : e === 1 ? "1 " + t : e + " " + t + "s";
    }
    function g(e) {
      var t = c.get(e);
      if (t != null) return t;
      var n = Object.keys(e);
      return (c.set(e, n), n);
    }
    function h(e) {
      return e != null && typeof e == "object" && !Array.isArray(e);
    }
    ((i.JSON_TREE_DEFAULT_EXPANDED_DEPTH = e),
      (i.JSON_TREE_PAGE_SIZE = l),
      (i.jsonChildCount = d),
      (i.jsonSummary = m),
      (i.childEntries = p),
      (i.expandAllSet = _));
  },
  66,
);
