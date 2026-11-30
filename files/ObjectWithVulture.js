__d(
  "ObjectWithVulture",
  ["isPlainObject", "mutableCopy", "vulture"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new WeakSet(),
      s = new WeakMap(),
      u = new Set(),
      c = r("vulture");
    function d(e) {
      c = e;
    }
    function m() {
      (u.clear(), (c = r("vulture")));
    }
    function p(e) {
      return (
        typeof e == "symbol" ||
        (typeof e == "string" && (e.startsWith("_") || e.startsWith("$")))
      );
    }
    function _(e) {
      u.has(e) || (u.add(e), c(e));
    }
    function f(t, n) {
      if (!r("isPlainObject")(t) && !Array.isArray(t)) return t;
      if (typeof Proxy != "function") return (_(n), t);
      if (e.has(t)) return t;
      var o = s.get(t);
      if (o != null) return o;
      var a = Object.isFrozen(t) ? r("mutableCopy")(t) : t,
        i = new Proxy(a, {
          get: function (t, r) {
            var e = Reflect.get(t, r);
            if (p(r)) return e;
            _(n);
            var o = Object.getOwnPropertyDescriptor(t, r);
            return (o == null ? void 0 : o.configurable) === !1 ? e : f(e, n);
          },
          defineProperty: function (t, n, r) {
            return Reflect.defineProperty(t, n, r);
          },
        });
      return (e.add(i), s.set(t, i), Object.isFrozen(t) && Object.freeze(i), i);
    }
    ((l.__setVultureForTesting = d),
      (l.__resetForTesting = m),
      (l.wrapObjectWithVulture = f));
  },
  98,
);
