__d(
  "RelayRouterLite",
  [
    "invariant",
    "RelayRouteRegExps",
    "compareRouteExpressions",
    "escapeRegex",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = [],
      u = new Map();
    function c(t) {
      if (!u.has(t)) {
        (_(t), g(t));
        var n = p(t, 0, e.length);
        e[n] !== t && e.splice(n, 0, t);
      }
    }
    function d(t) {
      var n = t.getDomain(),
        r = window.location && window.location.hostname;
      if (n && r && n !== r) return null;
      for (var o = 0; o < e.length; o++) {
        var a = e[o],
          i = f(g(a), t);
        if (i) return new a(i, t);
      }
      return null;
    }
    function m(e, t) {
      return (c(e), new e(f(g(e), t), t));
    }
    function p(t, n, o) {
      var a = h(t),
        i = o - n;
      if (i === 0) return n;
      var l = n + Math.floor(i / 2);
      return r("compareRouteExpressions")(a, h(e[l])) <= 0
        ? p(t, n, l)
        : p(t, l + 1, o);
    }
    function _(e) {
      var t = e.path;
      (t != null || s(0, 1961, e.routeName),
        t.charAt(0) === "/" || s(0, 1962, e.routeName),
        t === "/" || t.charAt(t.length - 1) !== "/" || s(0, 1963, e.routeName));
    }
    function f(e, t) {
      var n = e.captureNames,
        r = e.regex,
        o = t.getPath(),
        a = r.exec(o);
      if (!a) return null;
      for (
        var i = babelHelpers.extends({}, t.getQueryData()), l = 1;
        l < a.length;
        l++
      )
        i[n[l - 1]] = a[l];
      return i;
    }
    function g(e) {
      if (!u.has(e)) {
        var t = [],
          n = e.path || "",
          a = "";
        if (n === "/") a = "^/$";
        else {
          var i = n
            .slice(1)
            .split("/")
            .map(function (n) {
              if (o("RelayRouteRegExps").PATH_COMPONENT.test(n))
                return "/" + r("escapeRegex")(n);
              var a = n.charAt(1) === "?",
                i = n.slice(a ? 2 : 1, -1),
                l = r("nullthrows")(e.paramDefinitions)[i],
                s = o("RelayRouteRegExps").COMPONENT_VALUE,
                u = "(" + s[l.type] + ")";
              return (t.push(i), a ? "(?:/" + u + ")?" : "/" + u);
            });
          a = "^" + i.join("") + "/?$";
        }
        u.set(e, { regex: new RegExp(a), regexString: a, captureNames: t });
      }
      return r("nullthrows")(u.get(e));
    }
    function h(e) {
      return g(e).regexString;
    }
    ((l.addRoute = c), (l.getRoute = d), (l.createRouteFromURI = m));
  },
  98,
);
