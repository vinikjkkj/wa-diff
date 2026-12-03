__d(
  "MjvUniqueItemsValidator",
  ["MjvBuiltins", "MjvKeywords"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = Number,
      s = 16;
    function u(t, n) {
      var r = n.length;
      if (r <= s) {
        for (var o = 0; o < r; o++) {
          var a = n[o];
          if (typeof a == "object" && a !== null) return c(t, n);
          for (var i = 0; i < o; i++) if (n[i] === a) return c(t, n);
        }
        return null;
      }
      for (var l = new Set(), u = 0; u < r; u++) {
        var d = n[u];
        if (typeof d == "object" && d !== null) return c(t, n);
        l.add(d);
      }
      if (l.size === r) return null;
      for (var m = new Map(), p = -1, _ = -1, f = 0; f < r; f++) {
        var g = n[f];
        if (typeof g == "object" && g !== null) return c(t, n);
        if (!e.isNaN(g)) {
          var h = m.get(g);
          (h !== void 0 && ((p = f), (_ = h)), m.set(g, f));
        }
      }
      return p === -1 ? null : { i: p, j: _ };
    }
    function c(e, t) {
      for (var n = -1, r = -1, o = 0; o < t.length; o++)
        for (var a = 0; a < o; a++) e.isEqual(t[a], t[o]) && ((n = o), (r = a));
      return n === -1 ? null : { i: n, j: r };
    }
    function d(e, t, n, o) {
      if (
        typeof t != "object" ||
        t.uniqueItems !== !0 ||
        !r("MjvBuiltins").isArray(n)
      )
        return !0;
      var a = u(e, n);
      return a == null
        ? !0
        : (e.pushError(
            r("MjvKeywords").UNIQUE_ITEMS.ID,
            r("MjvKeywords").UNIQUE_ITEMS.message(a),
            a,
            e.getParamsWithSchemaPath(t, o, r("MjvKeywords").UNIQUE_ITEMS.ID),
            { parentSchema: t, schema: t.uniqueItems, data: n },
          ),
          !1);
    }
    ((l.findDuplicateItems = u), (l.validateUniqueItems = d));
  },
  98,
);
