__d(
  "WAWebBizBroadcastLastBroadcastSuggestedAudienceCards",
  [
    "WAWebAudienceExpressionTypes",
    "WAWebBizBroadcastLastBroadcastDate",
    "WAWebBizBroadcastLastBroadcastSuggestedAudiences",
    "WAWebBizBroadcastsAudienceStrings",
    "WDSIconIcReply.react",
    "WDSIconWdsIcRead.react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = c({
        description: (e = o("WAWebBizBroadcastsAudienceStrings"))
          .getRepliedToLastBroadcastDescription,
        icon: r("WDSIconIcReply.react"),
        iconDirectional: !0,
        id: "replied_to_last_broadcast",
        pickCohort: function (t) {
          return t.replied;
        },
        title: e.getRepliedToLastBroadcastTitle,
      }),
      u = c({
        description: e.getReadNoReplyToLastBroadcastDescription,
        icon: r("WDSIconWdsIcRead.react"),
        id: "viewed_no_action_on_last_broadcast",
        pickCohort: function (t) {
          return t.readNoReply;
        },
        title: e.getReadNoReplyToLastBroadcastTitle,
      });
    function c(e) {
      var t = e.description,
        n = e.icon,
        r = e.iconDirectional,
        a = e.id,
        i = e.pickCohort,
        l = e.title,
        s = async function (t) {
          var e = await o(
            "WAWebBizBroadcastLastBroadcastSuggestedAudiences",
          ).deriveLastBroadcastSuggestedAudiences(t);
          return e.kind === "available" ? i(e) : null;
        };
      return {
        description: t,
        icon: n,
        iconDirectional: r,
        id: a,
        resolveExpression: async function (t) {
          var e = await s(t);
          return e == null
            ? null
            : o("WAWebAudienceExpressionTypes").createExplicitExpression(
                e.map(function (e) {
                  return e.toString();
                }),
              );
        },
        resolvePress: async function (t) {
          var e = await s(t);
          return e == null
            ? { kind: "unavailable", reason: "out_of_bounds" }
            : { kind: "available", recipients: e };
        },
        subtitle: d,
        title: l,
      };
    }
    function d(e, t) {
      var n = t.lastBroadcastResult;
      return (n == null ? void 0 : n.kind) === "available"
        ? o(
            "WAWebBizBroadcastsAudienceStrings",
          ).getLastBroadcastSuggestedAudienceSubtitle(
            e,
            o("WAWebBizBroadcastLastBroadcastDate").formatLastBroadcastDate(
              n.sentAtMs,
            ),
          )
        : o(
            "WAWebBizBroadcastsAudienceStrings",
          ).getSuggestedAudienceCardSubtitle(e);
    }
    ((l.REPLIED_TO_LAST_BROADCAST_CARD = s),
      (l.VIEWED_NO_ACTION_ON_LAST_BROADCAST_CARD = u));
  },
  98,
);
