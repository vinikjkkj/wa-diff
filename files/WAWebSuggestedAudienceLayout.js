__d(
  "WAWebSuggestedAudienceLayout",
  [
    "WAWebBizBroadcastRecommendedSuggestedAudience",
    "WAWebBizBroadcastsAudienceStrings",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebSuggestedAudienceCards",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t =
          e.has("all_contacts") &&
          e.has("largest_list") &&
          o(
            "WAWebBusinessBroadcastsGatingUtils",
          ).isBizBroadcastSuggestedAudienceDisplayOrderEnabled(),
        n = s(e, { isDisplayOrderEnabled: t, isRecommendedEnabled: !1 });
      return {
        isDisplayOrderEnabled: t,
        isRecommendedEnabled:
          o(
            "WAWebBizBroadcastRecommendedSuggestedAudience",
          ).getRecommendedSuggestedAudienceCardId(
            n.map(function (e) {
              return e.id;
            }),
          ) != null &&
          o(
            "WAWebBusinessBroadcastsGatingUtils",
          ).isBizBroadcastRecommendedSuggestedAudienceEnabled(),
      };
    }
    function s(e, t) {
      return o("WAWebSuggestedAudienceCards")
        .getSuggestedAudienceCards({
          isDisplayOrderEnabled: t.isDisplayOrderEnabled,
        })
        .filter(function (t) {
          return e.has(t.id);
        });
    }
    function u(e, t) {
      return t.isRecommendedEnabled
        ? o(
            "WAWebBizBroadcastRecommendedSuggestedAudience",
          ).getRecommendedSuggestedAudienceCardId(
            e.map(function (e) {
              return e.id;
            }),
          )
        : null;
    }
    function c(e, t, n) {
      if (e.subtitle != null) return e.subtitle(t, n);
      var r = e.id === "active_chats" || e.id === "inactive_chats";
      return o(
        "WAWebBizBroadcastsAudienceStrings",
      ).getSuggestedAudienceCardSubtitle(
        t,
        r
          ? o("WAWebBizBroadcastsAudienceStrings").getDurationLabelForDays(30)
          : void 0,
      );
    }
    function d(e, t) {
      return e == null
        ? e
        : babelHelpers.extends({}, e, {
            counts: new Map(
              Array.from(e.counts).filter(function (e) {
                var n = e[0];
                return !t.includes(n);
              }),
            ),
          });
    }
    function m(e, t, n) {
      return {
        heldRecipients: null,
        isRecommended: n.isRecommendedEnabled ? e === t : null,
      };
    }
    ((l.readSuggestedAudienceGates = e),
      (l.getShownSuggestedAudienceCards = s),
      (l.getRecommendedCardId = u),
      (l.getSuggestedAudienceRowSubtitle = c),
      (l.hideSuggestedAudienceCards = d),
      (l.getSuggestedAudiencePress = m));
  },
  98,
);
