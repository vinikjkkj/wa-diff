__d(
  "WAWebContactInfoShownCommonGroups",
  ["WAWebChatCollection"],
  function (t, n, r, o, a, i, l) {
    var e = ["add", "remove", "reset"];
    function s(e) {
      return e.filter(function (e) {
        return o("WAWebChatCollection").ChatCollection.get(e.id) != null;
      });
    }
    ((l.SHOWN_COMMON_GROUPS_EVENTS = e), (l.getShownCommonGroups = s));
  },
  98,
);
