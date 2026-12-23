__d(
  "WAWebPageLoadMainThreadStats",
  ["WAWebNoop"],
  function (t, n, r, o, a, i, l) {
    var e = "long-animation-frame",
      s = 500,
      u = 64;
    function c() {
      try {
        return d();
      } catch (e) {
        return {};
      }
    }
    function d() {
      var t = h(e);
      if (t == null) return {};
      var n = {
        count500: 0,
        maxBlocking: 0,
        maxForcedLayout: 0,
        maxPause: 0,
        totalPause: 0,
        longestScript: null,
      };
      for (var r of t) m(n, r);
      return babelHelpers.extends(
        {
          loaf_count: t.length,
          loaf_count_500: n.count500,
          loaf_max_blocking_ms: Math.round(n.maxBlocking),
          loaf_max_pause_ms: Math.round(n.maxPause),
          loaf_total_pause_ms: Math.round(n.totalPause),
          loaf_max_forced_layout_ms: Math.round(n.maxForcedLayout),
        },
        _(n.longestScript),
      );
    }
    function m(e, t) {
      var n = t;
      if (!(n == null || typeof n != "object")) {
        var r = g(n.blockingDuration),
          o = Array.isArray(n.scripts) ? n.scripts.map(p).filter(Boolean) : [],
          a = o.reduce(function (e, t) {
            return e + t.pause;
          }, 0),
          i = o.reduce(function (e, t) {
            return e + t.forcedLayout;
          }, 0);
        ((e.count500 += r >= s ? 1 : 0),
          (e.maxBlocking = Math.max(e.maxBlocking, r)),
          (e.maxPause = Math.max(e.maxPause, a)),
          (e.totalPause += a),
          (e.maxForcedLayout = Math.max(e.maxForcedLayout, i)));
        for (var l of o) {
          var u, c;
          l.duration >
            ((u = (c = e.longestScript) == null ? void 0 : c.duration) != null
              ? u
              : -1) && (e.longestScript = l);
        }
      }
    }
    function p(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.duration,
        n = e.forcedStyleAndLayoutDuration,
        r = e.invokerType,
        o = e.pauseDuration,
        a = e.sourceFunctionName,
        i = e.sourceURL;
      return {
        duration: g(t),
        forcedLayout: g(n),
        functionName: typeof a == "string" ? a : "",
        invokerType: typeof r == "string" ? r : "",
        pause: g(o),
        sourceURL: typeof i == "string" ? i : "",
      };
    }
    function _(e) {
      return e == null
        ? {}
        : {
            loaf_max_script_ms: Math.round(e.duration),
            loaf_max_script_path: f(e.sourceURL),
            loaf_max_script_fn: e.functionName.slice(0, u),
            loaf_max_script_invoker_type: e.invokerType,
          };
    }
    function f(e) {
      try {
        var t = new URL(e),
          n = t.pathname,
          r = t.protocol;
        return r === "https:" || r === "http:"
          ? n
          : r === "blob:" || r === "data:"
            ? r
            : "" + r + n;
      } catch (e) {
        return "";
      }
    }
    function g(e) {
      return typeof e == "number" && Number.isFinite(e) ? e : 0;
    }
    function h(e) {
      var t;
      if (
        !(
          (t = self.PerformanceObserver) != null &&
          (t = t.supportedEntryTypes) != null &&
          t.includes(e)
        )
      )
        return null;
      var n = new self.PerformanceObserver(r("WAWebNoop"));
      n.observe({ type: e, buffered: !0 });
      var o = n.takeRecords();
      return (n.disconnect(), o);
    }
    l.getMainThreadStatsAnnotations = c;
  },
  98,
);
