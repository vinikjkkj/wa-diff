__d(
  "WAWebTeeTestRequestTask",
  ["WATimeUtils", "WAWebABProps", "WAWebABPropsCache", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")("WAWebTeeScheduledTestRequest").__setRef(
        "WAWebTeeTestRequestTask",
      ),
      s = 1,
      u = 4,
      c = 10 * o("WATimeUtils").MINUTE_SECONDS;
    async function d(t) {
      var n = t.isFirstRun;
      if (n) return c;
      await o("WAWebABPropsCache").waitForABPropConfigsReady();
      var r = m();
      if (
        o("WAWebABProps").getABPropConfigValue(
          "ai_infra_tee_test_request_enabled",
        ) !== !0
      )
        return r;
      var a = await e.load(),
        i = a.sendScheduledTeeTestRequest;
      return (await i(), p(r));
    }
    function m() {
      var e = Math.max(
        s,
        o("WAWebABProps").getABPropConfigValue(
          "ai_infra_tee_test_request_interval_hours",
        ),
      );
      return e * o("WATimeUtils").HOUR_SECONDS;
    }
    function p(e) {
      var t = Math.floor(e / u),
        n = crypto.getRandomValues(new Uint32Array(1)),
        r = n[0];
      return e - t + (r % (2 * t + 1));
    }
    l.runTeeTestRequestTask = d;
  },
  98,
);
