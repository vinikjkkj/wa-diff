__d(
  "WAWebContactsAndGroupsRailOpen",
  ["WAWebContactsAndGroupsNavigationAction"],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s(t) {
      return (
        (e = t),
        function () {
          e === t && (e = null);
        }
      );
    }
    function u(t) {
      e != null
        ? e(t)
        : (t(),
          o("WAWebContactsAndGroupsNavigationAction").openContactsAndGroups());
    }
    ((l.registerContactsAndGroupsRailOpen = s),
      (l.openContactsAndGroupsThroughRail = u));
  },
  98,
);
