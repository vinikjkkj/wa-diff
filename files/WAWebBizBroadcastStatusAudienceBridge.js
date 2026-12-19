__d(
  "WAWebBizBroadcastStatusAudienceBridge",
  [
    "JSResourceForInteraction",
    "WAWebBizBroadcastBackendWorkerQuery",
    "WAWebMsgKey",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
        "WAWebBizBroadcastStatusAudienceWorker",
      ).__setRef("WAWebBizBroadcastStatusAudienceBridge"),
      s = o("WAWebBizBroadcastBackendWorkerQuery").createBackendWorkerQuery({
        isClassicWorker: function (t) {
          return t.sendAndReceive(
            "businessBroadcastStatusAudience",
            "isClassicWorker",
            {},
          );
        },
        loadInPageQueries: function () {
          return e.load();
        },
        startupTimeoutMessage: "[bb-status-audience] worker startup timed out",
      });
    async function u(e) {
      var t = await s({
        queryInPage: function (n) {
          return n.queryLatestWebPostedStatus(e);
        },
        queryInWorker: function (n) {
          return n.sendAndReceive(
            "businessBroadcastStatusAudience",
            "findLatestWebPostedStatus",
            { nowSeconds: e },
          );
        },
        requestTimeoutMessage:
          "[bb-status-audience] latest Status request timed out",
      });
      return t == null
        ? null
        : { key: r("WAWebMsgKey").fromString(t.key), t: t.t };
    }
    function c(e, t) {
      var n = { key: e.toString(), nowSeconds: t };
      return s({
        queryInPage: function (t) {
          return t.queryWebPostedStatusLive(n.key, n.nowSeconds);
        },
        queryInWorker: function (t) {
          return t.sendAndReceive(
            "businessBroadcastStatusAudience",
            "isWebPostedStatusLive",
            n,
          );
        },
        requestTimeoutMessage:
          "[bb-status-audience] live check request timed out",
      });
    }
    async function d(e) {
      var t = { key: e.toString() },
        n = await s({
          queryInPage: function (n) {
            return n.queryStatusCohorts(t.key);
          },
          queryInWorker: function (n) {
            return n.sendAndReceive(
              "businessBroadcastStatusAudience",
              "computeStatusCohorts",
              t,
            );
          },
          requestTimeoutMessage:
            "[bb-status-audience] cohorts request timed out",
        });
      return n.kind === "available"
        ? {
            kind: "available",
            notViewed: n.notViewed.map(function (e) {
              return o("WAWebWidFactory").createUserLidOrThrow(e);
            }),
            viewed: n.viewed.map(function (e) {
              return o("WAWebWidFactory").createUserLidOrThrow(e);
            }),
          }
        : n;
    }
    ((l.queryLatestWebPostedStatus = u),
      (l.queryWebPostedStatusLive = c),
      (l.queryStatusCohorts = d));
  },
  98,
);
