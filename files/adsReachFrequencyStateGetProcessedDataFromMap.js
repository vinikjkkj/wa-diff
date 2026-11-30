__d(
  "adsReachFrequencyStateGetProcessedDataFromMap",
  ["BinarySearch"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = { key: e, value: [] },
        r = Math.min(
          o("BinarySearch").findBoundInArray(
            t,
            n,
            function (e, t) {
              return e.key - t.key;
            },
            o("BinarySearch").LEAST_STRICT_UPPER_BOUND,
          ),
          t.length - 1,
        );
      if (r <= 0)
        return {
          leftMapElement: t[0].value,
          rightMapElement: t[0].value,
          ratio: 0,
        };
      var a = r - 1,
        i = t[r].key - t[a].key,
        l = i ? (e - t[a].key) / i : 0;
      return {
        leftMapElement: t[a].value,
        rightMapElement: t[r].value,
        ratio: Math.max(l, 0),
      };
    }
    l.default = e;
  },
  98,
);
