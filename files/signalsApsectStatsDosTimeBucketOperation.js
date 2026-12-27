__d(
  "signalsApsectStatsDosTimeBucketOperation",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function* e(e, t) {
      var n = e.next();
      if (n.done !== !0) {
        for (
          var r = l(n.value.time, t),
            o = new Array(n.value.counts.length).fill(null);
          n.done !== !0 && n.value != null;
        ) {
          var a = n.value;
          (a.time >= r.nextStart &&
            (yield { counts: o, time: r.start },
            (r = l(a.time, t)),
            o.fill(null)),
            a.counts.forEach(function (e, t) {
              if (e != null) {
                var n;
                o[t] = e + ((n = o[t]) != null ? n : 0);
              }
            }),
            (n = e.next()));
        }
        o.some(Boolean) && (yield { counts: o, time: r.start });
      }
    }
    function l(e, t) {
      var n = Math.floor(e / t) * t,
        r = n + t;
      return { nextStart: r, start: n };
    }
    ((e.calcTimeBucket = l), (i.default = e));
  },
  66,
);
