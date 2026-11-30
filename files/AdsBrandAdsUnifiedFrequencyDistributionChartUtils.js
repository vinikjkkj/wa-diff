__d(
  "AdsBrandAdsUnifiedFrequencyDistributionChartUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 1.3;
    function l(e, t, n, r) {
      if (
        (t === void 0 && (t = 6),
        n === void 0 && (n = 1),
        r === void 0 && (r = 1.3),
        e < 1)
      )
        return [];
      if (e <= t + n)
        return Array.from({ length: e }, function (e, t) {
          return [t + 1, t + 2];
        });
      var o = Array.from({ length: t }, function (e, t) {
          return Math.pow(r, t);
        }),
        a = o.reduce(function (e, t) {
          return e + t;
        }, 0),
        i = (e - n) / a,
        l = o.map(function (e) {
          return Math.ceil(i * e);
        });
      n > 0 && (l = Array(n).fill(1).concat(l));
      for (
        var s =
          l.reduce(function (e, t) {
            return e + t;
          }, 0) - e;
        s > 0;
      ) {
        var u = l.indexOf(Math.max.apply(Math, l));
        (l[u]--, s--);
      }
      l.sort(function (e, t) {
        return e - t;
      });
      var c = [],
        d = 1;
      for (var m of l) (c.push([d, d + m]), (d += m));
      return c;
    }
    function s(e, t) {
      var n = new Array(e.length).fill(0),
        r = t.filter(Boolean),
        o = function () {
          var t = a[0],
            r = a[1],
            o = e.findIndex(function (e) {
              var n = e[0],
                r = e[1];
              return n <= t && t < r;
            });
          o !== -1 && (n[o] += r);
        };
      for (var a of r) o();
      return n;
    }
    function u(e) {
      var t;
      e <= 2
        ? (t = 1)
        : e <= 7
          ? (t = 2)
          : e <= 12
            ? (t = 3)
            : e <= 25
              ? (t = 5)
              : (t = 7);
      var n = Math.ceil(e - t / 2);
      return [n, n + t];
    }
    function c(t, n, r) {
      (n === void 0 && (n = 6), r === void 0 && (r = 1));
      var o = u(t),
        a = [o];
      a.push([o[1], 9999]);
      var i = l(o[0] - 1, n - 2, r, e);
      return i.concat(a);
    }
    function d(e, t, n) {
      var r = n.map(function (t, n) {
          var r;
          return [n + 1, Number((r = t[e]) != null ? r : 0) * 100];
        }),
        o = [];
      t > 0 ? (o = c(t, 5)) : (o = l(r.length, 5));
      var a = s(o, r);
      return o.map(function (e, t) {
        var n = e[0],
          r = e[1],
          i = a[t],
          l = "";
        return (
          t === o.length - 1
            ? (l = String(n) + "+")
            : r - n === 1
              ? (l = String(n))
              : (l = String(n) + "-" + String(r - 1)),
          [l, Number(i <= 1 ? i.toFixed(2) : i.toFixed(0))]
        );
      });
    }
    var m = function (t) {
      return t == null ? "--" : (t >= 1 ? t.toFixed(0) : "< 1") + "%";
    };
    function p(e, t) {
      return e.map(function (e, n) {
        return {
          frequency: n + 1,
          frequencyDistribution: e * t,
          percentage: e,
        };
      });
    }
    ((i.calcBinsGeo = l),
      (i.accumulateValuesForBins = s),
      (i.calcTargetFreqBin = u),
      (i.calcBinsGeoForTF = c),
      (i.getBinnedFreqDistData = d),
      (i.getNumericPercentageForDisplay = m),
      (i.getFrequencyCurve = p));
  },
  66,
);
