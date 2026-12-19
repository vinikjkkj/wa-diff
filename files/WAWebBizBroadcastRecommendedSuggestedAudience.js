__d(
  "WAWebBizBroadcastRecommendedSuggestedAudience",
  [],
  function (t, n, r, o, a, i) {
    var e = [
        "active_chats",
        "replied_to_last_broadcast",
        "inactive_chats",
        "viewed_no_action_on_last_broadcast",
        "all_contacts",
      ],
      l = 3;
    function s(t) {
      var n,
        r = new Set(t.slice(0, l));
      return (n = e.find(function (e) {
        return r.has(e);
      })) != null
        ? n
        : null;
    }
    ((i.RECOMMENDED_SUGGESTED_AUDIENCE_PRIORITY = e),
      (i.RECOMMENDED_SUGGESTED_AUDIENCE_ROW_WINDOW = l),
      (i.getRecommendedSuggestedAudienceCardId = s));
  },
  66,
);
