__d(
  "WAWebLabDemoFeatureTip",
  [],
  function (t, n, r, o, a, i) {
    var e = new Set(),
      l = null;
    function s(t) {
      var n, r;
      ((l = {
        count: ((n = (r = l) == null ? void 0 : r.count) != null ? n : 0) + 1,
        tipId: t,
      }),
        e.forEach(function (e) {
          return e();
        }));
    }
    function u() {
      return l;
    }
    function c(t) {
      return (
        e.add(t),
        function () {
          e.delete(t);
        }
      );
    }
    ((i.startDemoFeatureTip = s),
      (i.getLatestDemoFeatureTipRequest = u),
      (i.subscribeToDemoFeatureTip = c));
  },
  66,
);
