__d(
  "WAWebVoipWorkerImportODS",
  [
    "InsecureRandom",
    "WAWebODS",
    "WAWebVoipPthreadHardening",
    "WAWebVoipPthreadWorkerFields",
    "WAWebVoipWorkerPolicy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new WeakSet();
    function s(t) {
      e.add(t);
    }
    function u(e) {
      var t = o("WAWebVoipWorkerPolicy").getVoipWorkerPolicy();
      e
        ? t === 3
          ? r("WAWebODS").incr(
              "web.call.voip_workers.import.shell.after_timeout_retirement",
            )
          : t === 2
            ? r("WAWebODS").incr(
                "web.call.voip_workers.import.staged.after_timeout_retirement",
              )
            : r("WAWebODS").incr(
                "web.call.voip_workers.import.hardened.after_timeout_retirement",
              )
        : t === 3
          ? r("WAWebODS").incr(
              "web.call.voip_workers.import.shell.before_timeout_retirement",
            )
          : t === 2
            ? r("WAWebODS").incr(
                "web.call.voip_workers.import.staged.before_timeout_retirement",
              )
            : o("WAWebVoipPthreadHardening").isVoipPoolHardeningEnabled()
              ? r("WAWebODS").incr(
                  "web.call.voip_workers.import.hardened.before_timeout_retirement",
                )
              : r("WAWebODS").incr("web.call.voip_workers.import.unhardened");
    }
    function c() {
      if (!(r("InsecureRandom").random() >= 0.01)) {
        var e = o("WAWebVoipWorkerPolicy").getVoipWorkerPolicy();
        e === 3
          ? r("WAWebODS").incr(
              "web.call.voip_workers.loads.shell.sample_1_in_100",
            )
          : e === 2
            ? r("WAWebODS").incr(
                "web.call.voip_workers.loads.staged.sample_1_in_100",
              )
            : o("WAWebVoipPthreadHardening").isVoipPoolHardeningEnabled()
              ? r("WAWebODS").incr(
                  "web.call.voip_workers.loads.hardened.sample_1_in_100",
                )
              : r("WAWebODS").incr(
                  "web.call.voip_workers.loads.unhardened.sample_1_in_100",
                );
      }
    }
    function d(t) {
      var n;
      (c(),
        (n = t.onError) == null ||
          n.add(
            function (n) {
              !o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded(t) &&
                typeof (n == null ? void 0 : n.message) == "string" &&
                n.message.includes("importScripts") &&
                u(e.has(t));
            },
            { once: !0 },
          ));
    }
    ((l.markTimedOutSpare = s), (l.observeWorkerImport = d));
  },
  98,
);
