__d(
  "WAWebPendingLeadRemovals",
  [],
  function (t, n, r, o, a, i) {
    var e = 0;
    function l() {
      e += 1;
      var t = !1;
      return function () {
        t || ((t = !0), (e -= 1));
      };
    }
    function s() {
      return e > 0;
    }
    ((i.holdPendingLeadRemoval = l), (i.hasPendingLeadRemoval = s));
  },
  66,
);
