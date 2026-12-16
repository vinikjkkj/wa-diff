__d(
  "vulture",
  [
    "ExecutionEnvironment",
    "FBLogger",
    "VultureJSGating",
    "VultureJSHTTPTransport",
    "VultureJSPageLifecycle",
    "VultureJSServerHits",
    "clearTimeout",
    "objectEntries",
    "requireDeferred",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("requireDeferred")("fetchVultureJSSampleRates").__setRef("vulture"),
      u = 0,
      c = 1e4,
      d = null;
    r("requireDeferred")("bumpVultureJSHash")
      .__setRef("vulture")
      .onReadyImmediately(function (e) {
        ((d = e), I());
      });
    var m = !1,
      p = !1,
      _ = null,
      f = new Map(),
      g = [],
      h = 12e4,
      y = !1,
      C = h,
      b = 0,
      v = 0,
      S = !1,
      R = !1;
    function L(e) {
      var t = f.get(e);
      t === u ||
        d == null ||
        (t == null ? d(e, 1) : Math.floor(Math.random() * t) === 0 && d(e, t));
    }
    function E(e) {
      g.push(e);
    }
    function k() {
      (_ != null && (r("clearTimeout")(_), (_ = null)),
        (p = !1),
        (m = !0),
        I());
    }
    function I() {
      if (m && d != null)
        for (; g.length > 0; ) {
          var e = g.pop();
          e != null && L(e);
        }
    }
    function T() {
      if (d == null) {
        if (g.length === 0) return;
        var e = o("VultureJSHTTPTransport").sendVultureJSHits(g);
        (r("FBLogger")("vulture_js", "pagehide_before_bump_loaded").warn(
          "Page hid with %s queued hits before bumpVultureJSHash loaded. Sent over HTTP: %s",
          g.length,
          e,
        ),
          e && (g.length = 0));
        return;
      }
      for (; g.length > 0; ) {
        var t = g.pop();
        t != null && L(t);
      }
    }
    o("VultureJSPageLifecycle").onPageHide(T);
    function D() {
      ((b = Date.now()),
        (_ = r("setTimeout")(function () {
          ((R = !0),
            k(),
            r("FBLogger")("vulture_js", "sample_rate_load_timeout").warn(
              "Timed out attemping to fetch VultureJS sample rates after %s seconds. Page hidden during the load: %s",
              $(),
              S,
            ));
        }, C)));
    }
    o("VultureJSPageLifecycle").onVisibilityChange(function (e) {
      !y ||
        m ||
        (e && (S = !0),
        e && _ != null
          ? (r("clearTimeout")(_),
            (_ = null),
            (C = Math.max(0, C - (Date.now() - b))))
          : !e && _ == null && D());
    });
    function x() {
      s.onReadyImmediately(function (e) {
        e()
          .then(function (e) {
            for (var t of r("objectEntries")(e)) {
              var n = t[0],
                o = t[1];
              f.set(n, o);
            }
            R &&
              r("FBLogger")(
                "vulture_js",
                "sample_rate_loaded_after_timeout",
              ).info(
                "VultureJS sample rates loaded %s seconds after the load started. Page hidden during the load: %s",
                $(),
                S,
              );
          })
          .catch(function (e) {
            r("FBLogger")("vulture_js", "sample_rate_load_timeout")
              .catching(e)
              .warn(
                "Failed to fetch sample rates:  %s",
                e instanceof Error ? e.message : String(e),
              );
          })
          .finally(k);
      });
    }
    function $() {
      return Math.round((Date.now() - v) / 1e3);
    }
    function P() {
      p ||
        ((p = !0),
        (e || (e = r("ExecutionEnvironment"))).canUseDOM
          ? r("setTimeout")(function () {
              ((y = !0),
                (v = Date.now()),
                (S = o("VultureJSPageLifecycle").isPageHidden()),
                S || D(),
                x());
            }, c)
          : x());
    }
    function N(e) {
      if (o("VultureJSGating").isLoggingEnabled()) {
        if (o("VultureJSServerHits").collectServerHit(e)) return;
        m && d != null ? L(e) : (E(e), P());
      }
    }
    l.default = N;
  },
  98,
);
