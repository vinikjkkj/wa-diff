__d(
  "WAWebBizBroadcastHomeMediaSelector",
  [
    "WAWebBizBroadcastCreateFromAttribution",
    "WAWebBusinessBroadcastUserJourneyLogger",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      return function (r, a, i) {
        var l = o(
          "WAWebBizBroadcastCreateFromAttribution",
        ).getCreateFromAttribution(r, i);
        return (
          s(l, e),
          t(
            function (e) {
              return n(r, e);
            },
            void 0,
            a,
            {
              openWithPendingAttachment:
                i != null ||
                r.source === "facebook" ||
                r.source === "instagram",
            },
            { creationAttribution: l },
          )
        );
      };
    }
    function s(e, t) {
      e != null &&
        o(
          "WAWebBusinessBroadcastUserJourneyLogger",
        ).BusinessBroadcastUserJourneyLogger.createFromMediaClicked(e, t);
    }
    l.getHomeMediaSelector = e;
  },
  98,
);
