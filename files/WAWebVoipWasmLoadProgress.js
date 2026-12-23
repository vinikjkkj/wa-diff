__d(
  "WAWebVoipWasmLoadProgress",
  ["WAWebVoipWasmResourceTiming"],
  function (t, n, r, o, a, i, l) {
    var e = 0,
      s = null,
      u = null,
      c = null,
      d = { stage: "starting" },
      m = null,
      p = null,
      _ = null,
      f = 0,
      g = null,
      h = !1;
    function y() {
      ((s == null || d.stage === "failed") &&
        ((e = 0),
        (s = self.performance.now()),
        (_ = null),
        (f = 0),
        (g =
          document.visibilityState === "hidden"
            ? self.performance.now()
            : null),
        T()),
        (e += 1),
        (u = self.performance.now()),
        (c = null),
        (d = { stage: "starting" }),
        (m = null),
        (p = null));
    }
    function C(e, t) {
      ((d = { describe: e, stage: "fetching" }),
        (m = { moduleId: t, requestedAtMs: self.performance.now() }));
    }
    function b(e, t) {
      ((e === "retrying" || e === "failed") && I(t),
        (d = { stage: e }),
        (e === "ready" || e === "failed") &&
          ((c = self.performance.now()), D(c)));
    }
    function v() {
      var t = s;
      return t == null
        ? null
        : {
            attempts: e,
            elapsedMs: (c != null ? c : self.performance.now()) - t,
            stage: L(d),
          };
    }
    function S() {
      var e;
      if (s == null) return null;
      var t = E(),
        n = m,
        r = u,
        o = self.performance.now();
      return {
        error: _,
        loaderModuleId:
          (e = n == null ? void 0 : n.moduleId) != null ? e : null,
        pendingMs: t === "pending" && n != null ? o - n.requestedAtMs : null,
        requestedAfterMs: n != null && r != null ? n.requestedAtMs - r : null,
        settled: t,
        hiddenMs: f + (g != null ? o - g : 0),
      };
    }
    function R() {
      var e = u;
      if (e == null) return null;
      try {
        return o("WAWebVoipWasmResourceTiming").getVoipWasmFetchTiming(e);
      } catch (e) {
        return null;
      }
    }
    function L(e) {
      if (e.stage !== "fetching") return e.stage;
      var t;
      try {
        t = e.describe();
      } catch (e) {
        return "loading";
      }
      var n = t,
        r = n.isLoaderModuleLoaded,
        o = n.wasmFetchState;
      return r
        ? o === "not_seen"
          ? "downloading"
          : o === "seen"
            ? "instantiating"
            : o === "unknown"
              ? "loading"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      o,
                  );
                })()
        : "loader_module";
    }
    function E() {
      var e = d;
      return e.stage === "starting"
        ? null
        : e.stage === "fetching"
          ? k(e)
          : e.stage === "thread_pool" || e.stage === "ready"
            ? "resolved"
            : e.stage === "retrying" || e.stage === "failed"
              ? p
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.stage,
                  );
                })();
    }
    function k(e) {
      if (e.stage !== "fetching") return null;
      try {
        return e.describe().isLoaderModuleLoaded ? "resolved" : "pending";
      } catch (e) {
        return null;
      }
    }
    function I(e) {
      var t = E();
      ((p = t === "pending" ? "rejected" : t),
        (_ = p === "rejected" ? e : null));
    }
    function T() {
      h ||
        ((h = !0),
        document.addEventListener("visibilitychange", function () {
          if (!(s == null || c != null)) {
            var e = self.performance.now();
            document.visibilityState !== "hidden" ? D(e) : g == null && (g = e);
          }
        }));
    }
    function D(e) {
      g != null && ((f += e - g), (g = null));
    }
    ((l.markVoipWasmLoadAttemptStarted = y),
      (l.markVoipWasmFetchStarted = C),
      (l.markVoipWasmLoadStage = b),
      (l.getVoipWasmLoadProgress = v),
      (l.getVoipWasmLoaderProgress = S),
      (l.getVoipWasmLoaderFetchTiming = R));
  },
  98,
);
