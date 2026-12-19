__d(
  "WAWebBizBroadcastStatusAudienceQuery",
  [
    "WAJids",
    "WAWebBizBroadcastLatestWebStatus",
    "WAWebBizBroadcastStatusCohorts",
    "WAWebMsgKey",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o(
        "WAWebBizBroadcastLatestWebStatus",
      ).findLatestWebPostedStatus(e);
      return t == null ? null : { key: t.key.toString(), t: t.t };
    }
    function s(e, t) {
      return o("WAWebBizBroadcastLatestWebStatus").isWebPostedStatusLive(
        r("WAWebMsgKey").fromString(e),
        t,
      );
    }
    async function u(e) {
      var t = await o("WAWebBizBroadcastStatusCohorts").computeStatusCohorts(
        r("WAWebMsgKey").fromString(e),
      );
      return t.kind === "available"
        ? {
            kind: "available",
            notViewed: t.notViewed.map(c),
            viewed: t.viewed.map(c),
          }
        : t;
    }
    function c(e) {
      return o("WAJids").toLidUserJid(e.user);
    }
    ((l.queryLatestWebPostedStatus = e),
      (l.queryWebPostedStatusLive = s),
      (l.queryStatusCohorts = u));
  },
  98,
);
