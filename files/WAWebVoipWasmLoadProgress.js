__d(
  "WAWebVoipWasmLoadProgress",
  ["WAWebVoipWasmResourceTiming"],
  function (t, n, r, o, a, i, l) {
    var e = 0,
      s = null,
      u = null,
      c = null,
      d = { stage: "starting" };
    function m() {
      ((s == null || d.stage === "failed") &&
        ((e = 0), (s = self.performance.now())),
        (e += 1),
        (u = self.performance.now()),
        (c = null),
        (d = { stage: "starting" }));
    }
    function p(e) {
      d = { describe: e, stage: "fetching" };
    }
    function _(e) {
      ((d = { stage: e }),
        (e === "ready" || e === "failed") && (c = self.performance.now()));
    }
    function f() {
      var t = s;
      return t == null
        ? null
        : {
            attempts: e,
            elapsedMs: (c != null ? c : self.performance.now()) - t,
            stage: h(d),
          };
    }
    function g() {
      var e = u;
      if (e == null) return null;
      try {
        return o("WAWebVoipWasmResourceTiming").getVoipWasmFetchTiming(e);
      } catch (e) {
        return null;
      }
    }
    function h(e) {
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
    ((l.markVoipWasmLoadAttemptStarted = m),
      (l.markVoipWasmFetchStarted = p),
      (l.markVoipWasmLoadStage = _),
      (l.getVoipWasmLoadProgress = f),
      (l.getVoipWasmLoaderFetchTiming = g));
  },
  98,
);
