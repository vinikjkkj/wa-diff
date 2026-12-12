__d(
  "WAWebLabPageOpenState",
  [],
  function (t, n, r, o, a, i) {
    var e = 0,
      l = new Set();
    function s() {
      (e++, d());
      var t = !0;
      return function () {
        t && ((t = !1), e--, d());
      };
    }
    function u() {
      return e > 0;
    }
    function c(e) {
      return (
        l.add(e),
        function () {
          l.delete(e);
        }
      );
    }
    function d() {
      l.forEach(function (e) {
        return e();
      });
    }
    ((i.markLabPageOpen = s),
      (i.isLabPageOpen = u),
      (i.subscribeToLabPageOpen = c));
  },
  66,
);
