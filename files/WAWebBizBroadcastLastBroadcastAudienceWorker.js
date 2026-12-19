__d(
  "WAWebBizBroadcastLastBroadcastAudienceWorker",
  ["JSResourceForInteraction"],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
      "WAWebBizBroadcastLastBroadcastAudienceQuery",
    ).__setRef("WAWebBizBroadcastLastBroadcastAudienceWorker");
    async function s(t) {
      var n = await e.load();
      return n.queryLastBroadcastAnchorPayload(t);
    }
    async function u(t) {
      var n = await e.load(),
        r = n.queryLastBroadcastEngagementPayload;
      return r(t);
    }
    ((l.queryLastBroadcastAnchorPayload = s),
      (l.queryLastBroadcastEngagementPayload = u));
  },
  98,
);
