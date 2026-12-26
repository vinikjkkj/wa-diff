__d(
  "AdsGovernedDefaultWriteMarks",
  ["Promise", "getByPath", "gkx", "promiseDone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Map();
    function u(e, t) {
      return r("getByPath")(
        e,
        ["creative", "degrees_of_freedom_spec", "creative_features_spec", t],
        null,
      );
    }
    function c(t, o, a) {
      var i = u(o, a.feature);
      i == null ||
        i === u(t, a.feature) ||
        !r("gkx")("29119") ||
        (s.size === 0 &&
          r("promiseDone")(
            (e || (e = n("Promise"))).resolve().then(function () {
              return s.clear();
            }),
          ),
        s.set(i, a));
    }
    function d(e, t, n) {
      c(t, n, { feature: e, isUserChoice: !1 });
    }
    function m(e, t, n) {
      c(t, n, { feature: e, isUserChoice: !0 });
    }
    function p() {
      return s.size > 0;
    }
    function _(e) {
      var t = [];
      for (var n of s) {
        var r = n[0],
          o = n[1];
        u(e, o.feature) === r && (s.delete(r), t.push([r, o]));
      }
      return t;
    }
    ((l.markGovernedDefaultWrite = d),
      (l.markGovernedUserWrite = m),
      (l.hasGovernedWriteMarks = p),
      (l.takeGovernedWriteMarks = _));
  },
  98,
);
