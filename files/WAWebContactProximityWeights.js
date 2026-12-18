__d(
  "WAWebContactProximityWeights",
  ["WAWebContactProximityScorer", "WAWebContactsAndGroupsSession"],
  function (t, n, r, o, a, i, l) {
    var e = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      s = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null);
    function u() {
      var t;
      return (t = e.get()) != null
        ? t
        : o("WAWebContactProximityScorer").DEFAULT_PROXIMITY_WEIGHTS;
    }
    function c(t) {
      e.set(t);
    }
    function d() {
      var e;
      return (e = s.get()) != null
        ? e
        : o("WAWebContactProximityScorer").DEFAULT_GROUP_PROXIMITY_WEIGHTS;
    }
    function m(e) {
      s.set(e);
    }
    ((l.getContactProximityWeights = u),
      (l.overrideContactProximityWeights = c),
      (l.getGroupProximityWeights = d),
      (l.overrideGroupProximityWeights = m));
  },
  98,
);
