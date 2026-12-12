__d(
  "WAWebVoipEffectsGridArrows",
  ["WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o) {
      var a = r("WAWebL10N").isRTL();
      return e === "ArrowDown"
        ? u(t, n, o)
        : e === "ArrowUp"
          ? c(t, n, o)
          : e === "ArrowRight"
            ? (t + (a ? n - 1 : 1)) % n
            : e === "ArrowLeft"
              ? (t + (a ? 1 : n - 1)) % n
              : null;
    }
    function s(e, t) {
      return Math.min(e, t);
    }
    function u(e, t, n) {
      if (e + n < t) return e + n;
      var r = ((e % n) + 1) % s(t, n);
      return r;
    }
    function c(e, t, n) {
      if (e >= n) return e - n;
      var r = s(t, n),
        o = (e + r - 1) % r,
        a = Math.floor((t - 1 - o) / n);
      return o + n * a;
    }
    l.getGridArrowTarget = e;
  },
  98,
);
