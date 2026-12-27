__d(
  "VersionCompare",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      if (e == null || typeof e != "string") return -1;
      if (t == null || typeof t != "string") return 1;
      if (e === t) return 0;
      for (
        var n = e.split("."), r = t.split(".");
        n.length > 0 || r.length > 0;
      ) {
        var o = n.length > 0 ? parseInt(String(n.shift()), 10) : 0,
          a = r.length > 0 ? parseInt(String(r.shift()), 10) : 0;
        if (o > a) return 1;
        if (o < a) return -1;
      }
      return 0;
    }
    i.compare = e;
  },
  66,
);
