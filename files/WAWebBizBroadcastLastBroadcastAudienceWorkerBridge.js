__d(
  "WAWebBizBroadcastLastBroadcastAudienceWorkerBridge",
  ["requireDeferred"],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")(
      "WAWebBizBroadcastLastBroadcastAudienceWorker",
    ).__setRef("WAWebBizBroadcastLastBroadcastAudienceWorkerBridge");
    function s(t) {
      var n = async function () {
        return (await t, e.load());
      };
      return {
        findAnchor: async function (t) {
          var e = t.nowMs;
          return (await n()).queryLastBroadcastAnchorPayload(e);
        },
        isClassicWorker: async function () {
          return (
            new URLSearchParams(self.location.search).get("worker_type") ===
            "CLASSIC"
          );
        },
        queryEngagement: async function (t) {
          return (await n()).queryLastBroadcastEngagementPayload(t);
        },
      };
    }
    l.createLastBroadcastAudienceWorkerHandlers = s;
  },
  98,
);
