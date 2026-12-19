__d(
  "WAWebBizBroadcastStatusAudienceWorkerBridge",
  ["requireDeferred"],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")(
      "WAWebBizBroadcastStatusAudienceWorker",
    ).__setRef("WAWebBizBroadcastStatusAudienceWorkerBridge");
    function s(t) {
      var n = async function () {
        return (await t, e.load());
      };
      return {
        computeStatusCohorts: async function (t) {
          var e = t.key;
          return (await n()).queryStatusCohorts(e);
        },
        findLatestWebPostedStatus: async function (t) {
          var e = t.nowSeconds;
          return (await n()).queryLatestWebPostedStatus(e);
        },
        isClassicWorker: async function () {
          return (
            new URLSearchParams(self.location.search).get("worker_type") ===
            "CLASSIC"
          );
        },
        isWebPostedStatusLive: async function (t) {
          var e = t.key,
            r = t.nowSeconds;
          return (await n()).queryWebPostedStatusLive(e, r);
        },
      };
    }
    l.createStatusAudienceWorkerHandlers = s;
  },
  98,
);
