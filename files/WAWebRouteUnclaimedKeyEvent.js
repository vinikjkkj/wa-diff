__d(
  "WAWebRouteUnclaimedKeyEvent",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = e.event,
        n = e.onUnclaimed;
      t.defaultPrevented || l(t) || n(t);
    }
    function l(e) {
      return (
        e.nativeEvent instanceof KeyboardEvent &&
        (e.nativeEvent.key === "Enter" || e.nativeEvent.key === " ") &&
        e.target instanceof Element &&
        e.target.closest('button, [role="button"]') != null
      );
    }
    i.routeUnclaimedKeyEvent = e;
  },
  66,
);
