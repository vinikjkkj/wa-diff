__d(
  "lazyLoadComponent",
  ["BootloaderResource", "cr:2448", "cr:38536", "react"],
  function (t, n, r, o, a, i, l) {
    var e = ["ref"],
      s = ["ref"],
      u,
      c = u || (u = o("react")),
      d = new Map();
    function m(e, t, n) {
      var r = d.get(e);
      (r == null && ((r = new Map()), d.set(e, r)), r.set(t, n));
    }
    function p(e, t) {
      var n;
      return (n = d.get(e)) == null ? void 0 : n.get(t);
    }
    function _(t, r) {
      var a = p(t, r);
      if (a) return a;
      function l(r) {
        var a = r.ref,
          i = babelHelpers.objectWithoutPropertiesLoose(r, e),
          l = o("BootloaderResource").read(t);
        return (
          n("cr:2448")(t),
          c.jsx(l, babelHelpers.extends({}, i, { ref: a }))
        );
      }
      ((l.displayName = l.name + " [from " + i.id + "]"),
        (l.displayName = "lazyLoadComponent(" + t.getModuleId() + ")"));
      var u = l;
      if (n("cr:38536") != null && r !== "no-error-boundary") {
        var d = function (t) {
            var e = t.ref,
              n = babelHelpers.objectWithoutPropertiesLoose(t, s);
            return c.jsx(f, {
              description: _,
              fallback: h,
              fallbackComponent: g,
              moduleName: _,
              children: c.jsx(l, babelHelpers.extends({}, n, { ref: e })),
            });
          },
          _ = t.getModuleId(),
          f = n("cr:38536"),
          g = r,
          h =
            g == null
              ? void 0
              : function (e, t) {
                  return c.jsx(g, { error: e, moduleName: t });
                };
        ((d.displayName = d.name + " [from " + i.id + "]"),
          (d.displayName = "lazyLoadComponent(" + _ + ")[ErrorBoundary]"),
          (u = d));
      }
      return (m(t, r, u), u);
    }
    l.default = _;
  },
  98,
);
