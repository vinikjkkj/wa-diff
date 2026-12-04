__d(
  "MjvUniqueItemsValidator",
  ["MjvBuiltins", "MjvKeywords"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = Number,
      s = 16;
    function u(t, n) {
      var r = n.length;
      if (r <= 1) return null;
      if (r === 2) {
        var o = n[0],
          a = n[1];
        return o === a ||
          (typeof o == "object" &&
            o !== null &&
            typeof a == "object" &&
            a !== null &&
            t.isEqual(o, a))
          ? { i: 1, j: 0 }
          : null;
      }
      if (r <= s) {
        for (var i = 0; i < r; i++) {
          var l = n[i];
          if (typeof l == "object" && l !== null) return c(t, n);
          for (var u = 0; u < i; u++) if (n[u] === l) return c(t, n);
        }
        return null;
      }
      for (var d = new Set(), m = 0; m < r; m++) {
        var p = n[m];
        if (typeof p == "object" && p !== null) return c(t, n);
        d.add(p);
      }
      if (d.size === r) return null;
      for (var _ = new Map(), f = -1, g = -1, h = 0; h < r; h++) {
        var y = n[h];
        if (typeof y == "object" && y !== null) return c(t, n);
        if (!e.isNaN(y)) {
          var C = _.get(y);
          (C !== void 0 && ((f = h), (g = C)), _.set(y, h));
        }
      }
      return f === -1 ? null : { i: f, j: g };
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
