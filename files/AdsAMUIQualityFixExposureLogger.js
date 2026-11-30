__d(
  "AdsAMUIQualityFixExposureLogger",
  ["JSResource", "promiseDone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("JSResource")("AdsAMUIQualityFixExposureEvent").__setRef(
        "AdsAMUIQualityFixExposureLogger",
      ),
      s = new Set();
    function u(t, n, o) {
      var a = t + ":" + n;
      s.has(a) ||
        (s.add(a),
        r("promiseDone")(e.load(), function (e) {
          e.logAMUIQualityFixExposureEvent(t, n, o);
        }));
    }
    l.logAMUIQualityFixExposure = u;
  },
  98,
);
