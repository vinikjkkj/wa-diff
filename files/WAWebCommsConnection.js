__d(
  "WAWebCommsConnection",
  ["WAComms"],
  function (t, n, r, o, a, i, l) {
    var e = 0;
    function s() {
      e++;
    }
    function u() {
      var t;
      return {
        rebuildCount: e,
        socketId: (t = o("WAComms").getComms()) == null ? void 0 : t.socketId,
      };
    }
    function c(e, t) {
      return (
        e != null &&
        e.rebuildCount === t.rebuildCount &&
        e.socketId === t.socketId
      );
    }
    ((l.countCommsRebuild = s),
      (l.getCommsConnection = u),
      (l.isSameCommsConnection = c));
  },
  98,
);
