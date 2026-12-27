__d(
  "WebAsyncSearchSourceUtils",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      var n = e.getPayload(),
        r;
      return (
        Array.isArray(n)
          ? (r = n)
          : n && n.entries
            ? (r = n.entries)
            : (r = []),
        typeof r == "object" &&
          !Array.isArray(r) &&
          (r = Object.keys(r).map(function (e) {
            return r[e];
          })),
        r.map(t, this)
      );
    }
    i.normalizeResponse = e;
  },
  66,
);
