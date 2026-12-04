__d(
  "FalcoUtils",
  ["AnalyticsCoreData", "ODS", "PersistedQueue", "hashString", "nullthrows"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "ods_web_batch",
      c = f(33),
      d = "h:";
    function m(e) {
      return e.startsWith(d);
    }
    function p(e) {
      var t;
      return ((e.tags = g((t = e.tags) != null ? t : [0, 0], c)), e);
    }
    function _(e) {
      if (e) {
        var t = e.appScopedIdentity,
          n = e.fbIdentity,
          o = e.serialized;
        if (o != null) return d + r("hashString")(o).toString(36);
        var a = "";
        if (n) {
          var i = n.accountId,
            l = n.actorId;
          a = i + "^#" + l + "^#";
        } else t !== void 0 && (a = "^#^#" + t);
        return a + "^#" + e.claims.join("^#");
      }
      return "";
    }
    function f(e) {
      return e > 30 ? [0, 1 << (e - 30)] : [1 << e, 0];
    }
    function g(e, t) {
      return [e[0] | t[0], e[1] | t[1]];
    }
    function h(t, n, a) {
      var i;
      t !== u &&
        (s || (s = o("ODS"))).bumpEntityKey(
          7173,
          "entities.ff_js_web." +
            t +
            "." +
            (e || (e = r("AnalyticsCoreData"))).app_id +
            "." +
            ((i = (e || (e = r("AnalyticsCoreData"))).app_version) != null
              ? i
              : "0"
            ).split(".")[0] +
            "." +
            e.push_phase,
          n,
          a,
        );
    }
    function y(e, t, n) {
      var o = _(t),
        a = e + "^$" + o;
      n.has(a) ||
        n.set(
          a,
          r("PersistedQueue").create(e, {
            onLoad: p,
            queueNameSuffix: o,
            metadata: t != null ? t : void 0,
          }),
        );
      for (var i of (l = r("PersistedQueue").getSuffixesForKey(e)) != null
        ? l
        : []) {
        var l,
          s = e + "^$" + i;
        n.has(s) ||
          n.set(
            s,
            r("PersistedQueue").create(e, { onLoad: p, queueNameSuffix: i }),
          );
      }
      return r("nullthrows")(n.get(a));
    }
    ((l.isHashedIdentityString = m),
      (l.identityToString = _),
      (l.getTaggedBitmap = f),
      (l.xorBitmap = g),
      (l.bumpODSMetrics = h),
      (l.createQueue = y));
  },
  98,
);
