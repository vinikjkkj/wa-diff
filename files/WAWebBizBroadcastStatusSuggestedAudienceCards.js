__d(
  "WAWebBizBroadcastStatusSuggestedAudienceCards",
  [
    "WATimeUtils",
    "WAWebAudienceExpressionTypes",
    "WAWebBizBroadcastStatusAudienceBridge",
    "WAWebBizBroadcastStatusSuggestedAudiences",
    "WAWebBizBroadcastsAudienceStrings",
    "WAWebBizBroadcastsRecipientUtils",
    "WDSIconWdsIcStatus.react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 6e4,
      u = [
        c({
          description: (e = o("WAWebBizBroadcastsAudienceStrings"))
            .getStatusViewedDescription,
          id: "status_viewed",
          pickCohort: function (t) {
            return t.viewed;
          },
          title: e.getStatusViewedTitle,
        }),
        c({
          description: e.getStatusNotViewedDescription,
          id: "status_not_viewed",
          pickCohort: function (t) {
            return t.notViewed;
          },
          title: e.getStatusNotViewedTitle,
        }),
      ];
    function c(e) {
      var t = e.description,
        n = e.id,
        a = e.pickCohort,
        i = e.title;
      return {
        description: t,
        icon: r("WDSIconWdsIcStatus.react"),
        id: n,
        resolveExpression: async function (t) {
          var e = await o(
            "WAWebBizBroadcastStatusSuggestedAudiences",
          ).deriveStatusSuggestedAudiences(t);
          return e.kind === "available"
            ? o("WAWebAudienceExpressionTypes").createExplicitExpression(
                a(e).map(function (e) {
                  return e.toString();
                }),
              )
            : null;
        },
        resolvePress: function (t) {
          return d(t, a);
        },
        title: i,
      };
    }
    async function d(e, t) {
      var n,
        r = e.statusSourceKey;
      if (
        r == null ||
        !(await o(
          "WAWebBizBroadcastStatusAudienceBridge",
        ).queryWebPostedStatusLive(r, o("WATimeUtils").unixTime()))
      )
        return { kind: "unavailable", reason: "status_gone" };
      var a =
        (n = m(e)) != null
          ? n
          : await o(
              "WAWebBizBroadcastStatusSuggestedAudiences",
            ).deriveStatusCohorts(e);
      if (a.kind === "unavailable" && a.reason === "read_receipts_off")
        return { kind: "unavailable", reason: "status_gone" };
      var i = a.kind === "available" ? t(a) : [];
      return o(
        "WAWebBizBroadcastsRecipientUtils",
      ).isSuggestedAudienceCountEligible(i.length)
        ? { kind: "available", recipients: i }
        : { kind: "unavailable", reason: "out_of_bounds" };
    }
    function m(e) {
      var t,
        n,
        r = Date.now() - ((t = e.statusResultAtMs) != null ? t : Number.NaN),
        o =
          self.performance.now() -
          ((n = e.statusResultStartMs) != null ? n : Number.NaN);
      return r >= 0 && r < s && o < s ? e.statusResult : null;
    }
    l.STATUS_SUGGESTED_AUDIENCE_CARDS = u;
  },
  98,
);
