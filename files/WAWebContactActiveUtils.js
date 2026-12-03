__d(
  "WAWebContactActiveUtils",
  ["WAWebApiContact"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e.isLid() ? e.equals(o("WAWebApiContact").getLatestLid(e)) : !0;
    }
    l.isContactActive = e;
  },
  98,
);
