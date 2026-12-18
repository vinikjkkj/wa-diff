__d(
  "WAWebChatlistBannerSlot",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore,
      u = !1,
      c = new Set();
    function d(e) {
      e !== u &&
        ((u = e),
        c.forEach(function (e) {
          return e();
        }));
    }
    function m() {
      return u;
    }
    function p() {
      return s(_, m);
    }
    function _(e) {
      return (
        c.add(e),
        function () {
          c.delete(e);
        }
      );
    }
    ((l.reportChatlistBannerSlotOccupied = d),
      (l.isChatlistBannerSlotOccupied = m),
      (l.useIsChatlistBannerSlotOccupied = p));
  },
  98,
);
