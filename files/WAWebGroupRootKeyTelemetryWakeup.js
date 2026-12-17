__d(
  "WAWebGroupRootKeyTelemetryWakeup",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAShiftTimer",
    "WAWebLazyLoadedRetriable",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyRecovery")
          .__setRef("WAWebGroupRootKeyTelemetryWakeup")
          .load();
      }, "GroupRootKeyRecovery"),
      u = 60 * 1e3,
      c = 1800 * 1e3,
      d = new (o("WAShiftTimer").ShiftTimer)(function () {
        p();
      }),
      m = u;
    async function p() {
      var t = !1;
      try {
        var n = await s();
        t = await n.logDueGroupRootKeyTelemetry();
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to log the telemetry that fell due",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("group-root-key-telemetry-wakeup-failed", {
            sampling: 0.01,
          });
      }
      if (t) {
        m = u;
        return;
      }
      (d.onOrBefore(m), (m = Math.min(m * 2, c)));
    }
    function _(e) {
      var t = Date.now();
      return function () {
        return e + Date.now() - t;
      };
    }
    function f() {
      d.onOrBefore(m);
    }
    function g(e, t) {
      (t === void 0 && (t = Date.now()), d.onOrBefore(Math.max(0, e - t)));
    }
    ((l.runDueGroupRootKeyTelemetry = p),
      (l.startTelemetryClock = _),
      (l.wakeGroupRootKeyTelemetryForRetry = f),
      (l.wakeGroupRootKeyTelemetryBy = g));
  },
  98,
);
