__d(
  "WAWebTeeTestRequestTask",
  ["WATimeUtils", "WAWebABProps", "WAWebABPropsCache", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")("WAWebTeeScheduledTestRequest").__setRef(
        "WAWebTeeTestRequestTask",
      ),
      s = o("WATimeUtils").DAY_SECONDS / 4,
      u = 10 * o("WATimeUtils").MINUTE_SECONDS;
    async function c(t) {
      var n = t.isFirstRun;
      if (n) return u;
      if (
        (await o("WAWebABPropsCache").waitForABPropConfigsReady(),
        o("WAWebABProps").getABPropConfigValue(
          "ai_infra_tee_test_request_enabled",
        ) !== !0)
      )
        return o("WATimeUtils").DAY_SECONDS;
      var r = await e.load(),
        a = r.sendScheduledTeeTestRequest;
      return (await a(), d());
    }
    function d() {
      var e = crypto.getRandomValues(new Uint32Array(1)),
        t = e[0];
      return o("WATimeUtils").DAY_SECONDS - s + (t % (2 * s + 1));
    }
    l.runTeeTestRequestTask = c;
  },
  98,
);
