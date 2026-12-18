__d(
  "WAWebVoipWorkerDemandLoader",
  ["JSResourceForInteraction", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e === 0)
        return function () {
          return null;
        };
      var t = null;
      try {
        r("JSResourceForInteraction")("WAWebVoipWorkerDemand")
          .__setRef("WAWebVoipWorkerDemandLoader")
          .load()
          .then(function (e) {
            t = e;
          })
          .catch(function () {
            r("WAWebODS").incr("web.call.voip_workers.demand.load_failed");
          });
      } catch (e) {
        r("WAWebODS").incr("web.call.voip_workers.demand.load_failed");
      }
      return function () {
        return (
          t == null &&
            r("WAWebODS").incr("web.call.voip_workers.demand.not_ready"),
          t
        );
      };
    }
    l.prepareVoipWorkerDemand = e;
  },
  98,
);
