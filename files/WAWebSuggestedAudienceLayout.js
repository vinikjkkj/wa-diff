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
      return e
        ? o("WAWebSuggestedAudienceCards").SUGGESTED_AUDIENCE_CARDS.filter(
            function (e) {
              return e.id !== "largest_list";
            },
          )
        : o("WAWebSuggestedAudienceCards").SUGGESTED_AUDIENCE_CARDS;
    }
    function s(e) {
      var t =
          e.has("all_contacts") &&
          e.has("largest_list") &&
          o(
            "WAWebBusinessBroadcastsGatingUtils",
          ).isBizBroadcastSuggestedAudienceDisplayOrderEnabled(),
        n = u(e, { isDisplayOrderEnabled: t, isRecommendedEnabled: !1 });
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
    function u(e, t) {
      return o("WAWebSuggestedAudienceCards")
        .getSuggestedAudienceCards({
          isDisplayOrderEnabled: t.isDisplayOrderEnabled,
        })
        .filter(function (t) {
          return e.has(t.id);
        });
    }
    function c(e, t) {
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
    function d(e, t, n) {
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
    function m(e, t) {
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
    function p(e, t, n) {
      return {
        heldRecipients: null,
        isRecommended: n.isRecommendedEnabled ? e === t : null,
      };
    }
    ((l.getSuggestedAudienceCandidates = e),
      (l.readSuggestedAudienceGates = s),
      (l.getShownSuggestedAudienceCards = u),
      (l.getRecommendedCardId = c),
      (l.getSuggestedAudienceRowSubtitle = d),
      (l.hideSuggestedAudienceCards = m),
      (l.getSuggestedAudiencePress = p));
  },
  98,
);
