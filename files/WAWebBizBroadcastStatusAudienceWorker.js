__d(
  "WAWebBizBroadcastStatusAudienceWorker",
  ["JSResourceForInteraction"],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
      "WAWebBizBroadcastStatusAudienceQuery",
    ).__setRef("WAWebBizBroadcastStatusAudienceWorker");
    async function s(t) {
      var n = await e.load(),
        r = n.queryLatestWebPostedStatus;
      return r(t);
    }
    async function u(t, n) {
      var r = await e.load(),
        o = r.queryWebPostedStatusLive;
      return o(t, n);
    }
    async function c(t) {
      var n = await e.load(),
        r = n.queryStatusCohorts;
      return r(t);
    }
    ((l.queryLatestWebPostedStatus = s),
      (l.queryWebPostedStatusLive = u),
      (l.queryStatusCohorts = c));
  },
  98,
);
