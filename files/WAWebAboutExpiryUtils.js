__d(
  "WAWebAboutExpiryUtils",
  ["WAWeb-moment"],
  function (t, n, r, o, a, i, l) {
    var e = 30,
      s = function () {
        var t = r("WAWeb-moment")().format("YYYY-MM-DD"),
          n = r("WAWeb-moment")().add(e, "days").format("YYYY-MM-DD");
        return [t, n];
      };
    function u(e, t) {
      var n = r("WAWeb-moment")(e + " " + t);
      return Math.max(0, n.diff(r("WAWeb-moment")(), "seconds"));
    }
    ((l.getCustomDateBoundaries = s), (l.computeCustomDurationSeconds = u));
  },
  98,
);
