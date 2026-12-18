__d(
  "DataStore",
  ["DataStoreConfig", "gkx", "isEmpty"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("gkx")("25572") && window.WeakMap ? new window.WeakMap() : null,
      u = {},
      c = 1;
    function d(e) {
      if (typeof e == "string") return "str_" + e;
      var t;
      return (
        "elem_" + ((t = e.__FB_TOKEN) != null ? t : (e.__FB_TOKEN = [c++]))[0]
      );
    }
    function m(e) {
      if (s != null && typeof e == "object") {
        var t = s.get(e);
        return (t === void 0 && ((t = {}), s.set(e, t)), t);
      } else if (r("DataStoreConfig").useExpando && typeof e == "object")
        return (
          e[r("DataStoreConfig").expandoKey] ||
          (e[r("DataStoreConfig").expandoKey] = {})
        );
      var n = d(e);
      return u[n] || (u[n] = {});
    }
    function p(e, t, n) {
      if (!e) {
        var r = new TypeError(
          "DataStore.set: namespace is required, got " + typeof e,
        );
        throw (r.stack, r);
      }
      var o = m(e);
      return ((o[t] = n), e);
    }
    function _(e, t, n) {
      if (!e) {
        var r = new TypeError(
          "DataStore.get: namespace is required, got " + typeof e,
        );
        throw (r.stack, r);
      }
      var o = m(e),
        a = o[t];
      if (a === void 0 && e.getAttribute != null)
        if (e.hasAttribute != null && !e.hasAttribute("data-" + t)) a = void 0;
        else {
          var i = e.getAttribute("data-" + t);
          a = i === null ? void 0 : i;
        }
      return (n !== void 0 && a === void 0 && (a = o[t] = n), a);
    }
    function f(t, n) {
      if (!t) {
        var o = new TypeError(
          "DataStore.remove: namespace is required, got " + typeof t,
        );
        throw (o.stack, o);
      }
      var a = m(t),
        i = a[n];
      return (delete a[n], (e || (e = r("isEmpty")))(a) && g(t), i);
    }
    function g(e) {
      if (s != null && typeof e == "object") return s.delete(e);
      r("DataStoreConfig").useExpando && typeof e == "object"
        ? delete e[r("DataStoreConfig").expandoKey]
        : delete u[d(e)];
    }
    ((l.set = p), (l.get = _), (l.remove = f), (l.purge = g), (l._storage = u));
  },
  98,
);
