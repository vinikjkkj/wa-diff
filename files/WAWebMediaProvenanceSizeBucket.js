__d(
  "WAWebMediaProvenanceSizeBucket",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = [
      { below: 1e6, bucket: "lt_1mb" },
      { below: 1e7, bucket: "lt_10mb" },
      { below: 1e8, bucket: "lt_100mb" },
    ];
    function l(t) {
      var n, r;
      return t == null || !Number.isFinite(t) || t < 0
        ? "unknown"
        : (n =
              (r = e.find(function (e) {
                var n = e.below;
                return t < n;
              })) == null
                ? void 0
                : r.bucket) != null
          ? n
          : "gte_100mb";
    }
    i.mediaProvenanceSizeBucket = l;
  },
  66,
);
