__d(
  "WAWebContactProximityWeights",
  ["WAWebContactProximityScorer", "WAWebContactsAndGroupsSession"],
  function (t, n, r, o, a, i, l) {
    var e = o(
      "WAWebContactsAndGroupsSession",
    ).createContactsAndGroupsSessionValue(null);
    function s() {
      var t;
      return (t = e.get()) != null
        ? t
        : o("WAWebContactProximityScorer").DEFAULT_PROXIMITY_WEIGHTS;
    }
    function u(t) {
      e.set(t);
    }
    ((l.getContactProximityWeights = s),
      (l.overrideContactProximityWeights = u));
  },
  98,
);
