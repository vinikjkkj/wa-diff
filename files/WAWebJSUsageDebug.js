__d(
  "WAWebJSUsageDebug",
  ["__debug"],
  function (t, n, r, o, a, i) {
    "use strict";
    function e() {
      var e = n("__debug").modulesMap;
      return e;
    }
    function l() {
      return Object.keys(e());
    }
    function s() {
      var t = e(),
        n = new Set(),
        r = new Set(),
        o = new Set(),
        a = new Set();
      for (var i of Object.entries(t)) {
        var l = i[0],
          s = i[1];
        if (
          s != null &&
          (s.wasUsed === !0 ? n.add(l) : r.add(l),
          !s.id.startsWith("rd:") && s.dependencies)
        )
          for (var u of s.dependencies) u && u.id && a.add(u.id);
      }
      for (var c of Object.entries(t)) {
        var d = c[0],
          m = c[1];
        m != null &&
          !m.id.startsWith("rd:") &&
          m.wasUsed === !0 &&
          !a.has(d) &&
          o.add(d);
      }
      var p = Array.from(n).sort(),
        _ = Array.from(r).sort(),
        f = Array.from(o).sort();
      return {
        used: p,
        unused: _,
        roots: f,
        counts: {
          used: p.length,
          unused: _.length,
          roots: f.length,
          total: p.length + _.length,
        },
      };
    }
    ((s.doc =
      "Returns {used, unused, roots, counts} of runtime JS module usage (wasUsed walk of __debug.modulesMap), mirroring CometJSUsage."),
      (s.paramsToExecute = []));
    function u() {
      return JSON.stringify(s());
    }
    ((u.doc =
      "Same as getJSUsageReport but returns a JSON string of {used, unused, roots}."),
      (u.paramsToExecute = []));
    var c = {
        getShippedModuleIds: l,
        getJSUsageReport: s,
        getJSUsageReportJSON: u,
      },
      d = c;
    i.default = d;
  },
  66,
);
