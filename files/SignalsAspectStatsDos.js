__d(
  "SignalsAspectStatsDos",
  [
    "invariant",
    "signalsApsectStatsDosTimeBucketOperation",
    "signalsAspectStatsDosFilterTimeOperation",
    "signalsAspectStatsDosIsKeyMatchToSelector",
    "signalsAspectStatsDosReduceKeysOperation",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function () {
      function e(e, t) {
        ((this.$1 = e), (this.$2 = t));
      }
      var t = e.prototype;
      return (
        (t.$3 = function (t) {
          var e = t === void 0 ? {} : t,
            n = e.dateRange,
            o = e.selectKeys,
            a = e.timeBucketLengthSeconds,
            i = this.getKeys(),
            l = this.$2,
            s = m(this.$1),
            u = [];
          if (o != null) {
            var c = r(
              "signalsAspectStatsDosReduceKeysOperation",
            ).getKeyReductionMap(this.getKeys(), this.$2.keyNames, o);
            ((i = c.outKeys),
              (l = babelHelpers.extends({}, l, { keyNames: c.outKeyNames })),
              u.push(function (e) {
                return r("signalsAspectStatsDosReduceKeysOperation")(
                  e,
                  i.length,
                  c.keyReductionMap,
                );
              }));
          }
          (n != null &&
            u.push(function (e) {
              return r("signalsAspectStatsDosFilterTimeOperation")(e, n);
            }),
            a != null &&
              u.push(function (e) {
                return r("signalsApsectStatsDosTimeBucketOperation")(e, a);
              }));
          var d = u.filter(Boolean).reduce(function (e, t) {
            return t(e);
          }, s);
          return { outKeys: i, outMetadata: l, scanItems: d };
        }),
        (t.querySingle = function (t) {
          var e = this.$3(t),
            n = e.scanItems;
          return c(n, t);
        }),
        (t.query = function (t) {
          var e = this.$3(t),
            n = e.outKeys,
            r = e.outMetadata,
            o = e.scanItems;
          return d(n, r, o);
        }),
        (t.toChartData = function (t, n) {
          var e = this.$3(n),
            r = e.outKeys,
            o = e.scanItems;
          return u(t, r, o);
        }),
        (t.getKeys = function () {
          var e = this.$1.map(function (e) {
              return e.keys;
            }),
            t = new Set(),
            n = [];
          return (
            e.forEach(function (e) {
              var r = e.join("::");
              t.has(r) || (t.add(r), n.push(e));
            }),
            n
          );
        }),
        (t.getValuesForKeyName = function (t) {
          var e = this.$2.keyNames.indexOf(t);
          return e === -1
            ? null
            : Array.from(
                new Set(
                  this.$1.map(function (t) {
                    var n = t.keys;
                    return n[e];
                  }),
                ),
              );
        }),
        (t.getRawData = function () {
          return this.$1;
        }),
        (t.getTimelineData = function () {
          return this.$1[0].timeline;
        }),
        (t.getTimelineDataNullable = function () {
          var e, t;
          return ((e =
            (t = this.$1.at(0)) == null ? void 0 : t.timeline.length) != null
            ? e
            : 0) > 0
            ? this.$1[0].timeline
            : null;
        }),
        (t.getKeyNames = function () {
          return this.$2.keyNames;
        }),
        (t.getAgentDisplayNames = function () {
          return this.$2.agentDisplayNames;
        }),
        (t.getOwnershipData = function () {
          return this.$2.ownershipData;
        }),
        (t.isEmpty = function () {
          return this.$1.length === 0;
        }),
        (t.getCoveredDateRange = function () {
          return {
            end: Math.max.apply(
              Math,
              this.$1.map(function (e) {
                return e.timeline[e.timeline.length - 1][0];
              }),
            ),
            start: Math.min.apply(
              Math,
              this.$1.map(function (e) {
                return e.timeline[0][0];
              }),
            ),
          };
        }),
        (t.getLastFireTime = function () {
          return Math.max.apply(
            Math,
            this.$1.map(function (e) {
              return e.timeline[e.timeline.length - 1][0];
            }),
          );
        }),
        e
      );
    })();
    e.ANY_VALUE = r("signalsAspectStatsDosIsKeyMatchToSelector").ANY_VALUE;
    function u(e, t, n) {
      var r = [],
        o = t.map(function (t) {
          return e(t);
        });
      for (var a of n)
        r.push(
          a.counts.reduce(
            function (e, t, n) {
              return (
                t == null ||
                  (Object.prototype.hasOwnProperty.call(e, o[n]) ||
                    (e[o[n]] = 0),
                  (e[o[n]] += t)),
                e
              );
            },
            { time: a.time },
          ),
        );
      return r;
    }
    function c(e, t) {
      var n,
        r = [],
        o = (n = t == null ? void 0 : t.selectKeys) != null ? n : {},
        a = 0;
      for (var i of e) {
        var l = [
          i.time,
          i.counts.reduce(function (e, t) {
            return t != null ? t + e : e;
          }, 0),
        ];
        (r.push(l), (a += l[1]));
      }
      return babelHelpers.extends(
        {
          dateRange:
            r.length > 0 ? { end: r[r.length - 1][0], start: r[0][0] } : void 0,
          selectKeys: o,
          timeline: r,
          total: a,
        },
        t,
      );
    }
    function d(t, n, r) {
      var o = new Array(t.length);
      t.forEach(function (e, t) {
        return (o[t] = []);
      });
      var a = function (t) {
        t.counts.forEach(function (e, n) {
          e != null && o[n].push([t.time, e]);
        });
      };
      for (var i of r) a(i);
      return new e(
        t.map(function (e, t) {
          return { keys: e, timeline: o[t] };
        }),
        n,
      );
    }
    function* m(e) {
      for (
        var t = e.map(function (e) {
            var t = e.timeline;
            return t;
          }),
          n = new Array(t.length).fill(0),
          r = new Array(t.length).fill(null),
          o = 0,
          a = function* () {
            var e = n.reduce(function (e, n, r) {
              if (n < t[r].length) {
                var o = t[r][n],
                  a = o[0];
                return Math.min(a, e);
              }
              return e;
            }, Number.MAX_SAFE_INTEGER);
            (n.forEach(function (a, i) {
              var l,
                u = t[i];
              if (((r[i] = null), !(a >= u.length))) {
                var c = (l = u[a]) != null ? l : [],
                  d = c[0],
                  m = c[1];
                a < u.length &&
                  d === e &&
                  ((r[i] = m), n[i]++, n[i] === u.length && o++);
                var p = a < u.length - 1 ? u[a + 1][0] : null;
                p == null || d < p || s(0, 21867);
              }
            }),
              yield { counts: r, time: e });
          };
        o < t.length;
      )
        yield* a();
    }
    l.default = e;
  },
  98,
);
