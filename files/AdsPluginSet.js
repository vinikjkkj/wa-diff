__d(
  "AdsPluginSet",
  [
    "invariant",
    "AdsPluginProbes",
    "AdsReduceImmutableCPUExperiment",
    "adsLogPluginUsage",
    "adsMemoizeWithArgs",
    "areEqual",
    "gkx",
    "immutable",
    "pickDeep",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = (function () {
        function t(e, t, n) {
          var a = this;
          ((this.getByMixed = r("adsMemoizeWithArgs")(
            function (e) {
              var t = a.$2.$1().find(function (t) {
                return t.key === e;
              });
              return (
                o("AdsPluginProbes").firePluginProbe(t),
                r("gkx")("20356") && o("adsLogPluginUsage").logPluginUsage(t),
                t
              );
            },
            function (e) {
              return String(e);
            },
            i.id,
          )),
            (this.get = r("adsMemoizeWithArgs")(
              function (e) {
                return a.$2
                  .filter(function (t) {
                    return t.key === e;
                  })
                  .getOne();
              },
              function (e) {
                return String(e);
              },
              i.id,
            )),
            (this.getArray = function () {
              var e = a.getList();
              return o(
                "AdsReduceImmutableCPUExperiment",
              ).isReduceImmutableCPUEnabled()
                ? a.$7(e).slice()
                : e.toArray();
            }),
            (this.$1 = e),
            (this.$2 = t || this),
            (this.$3 = n));
        }
        var n = t.prototype;
        return (
          (n.default = function (n) {
            return new t(this.$1, this.$2, n);
          }),
          (n.filter = function (t) {
            var e = this.$5();
            if (
              !o(
                "AdsReduceImmutableCPUExperiment",
              ).isReduceImmutableCPUEnabled()
            )
              return this.$6(e.filter(t));
            var n = [];
            return (
              this.$7(e).forEach(function (r, o) {
                t(r, o, e) && n.push(r);
              }),
              this.$6(this.$8(n))
            );
          }),
          (n.keys = function (t) {
            var e = new Set(t);
            return this.filter(function (t) {
              return e.has(t.key);
            }).$9(t);
          }),
          (n.withShape = function (n) {
            var t = c(n),
              o = function (a) {
                return (e || (e = r("areEqual")))(n, r("pickDeep")(a, t));
              };
            return this.filter(o);
          }),
          (n.sort = function (t) {
            var e = this.getList();
            if (
              !o(
                "AdsReduceImmutableCPUExperiment",
              ).isReduceImmutableCPUEnabled()
            )
              return this.$6(e.sort(t));
            var n = this.$7(e).map(function (e, t) {
              return [e, t];
            });
            return (
              n.sort(function (e, n) {
                return t(e[0], n[0]) || e[1] - n[1];
              }),
              this.$6(
                this.$8(
                  n.map(function (e) {
                    var t = e[0];
                    return t;
                  }),
                ),
              )
            );
          }),
          (n.$9 = function (t) {
            var e = new Map(
                t.map(function (e, t) {
                  return [e, t];
                }),
              ),
              n = function (n, r) {
                var t = n && n.key,
                  o = r && r.key,
                  a = e.get(t) || 0,
                  i = e.get(o) || 0,
                  l = a != null,
                  s = i != null;
                return l && s ? a - i : l ? -1 : s ? 1 : 0;
              };
            return this.sort(n);
          }),
          (n.getList = function () {
            var e = this.$5();
            return (
              o("AdsPluginProbes").firePluginListProbes(e),
              r("gkx")("20356") &&
                o("adsLogPluginUsage").logPluginListUsage(
                  e,
                  e === this.$2.$1(),
                ),
              e
            );
          }),
          (n.$5 = function () {
            var e = this,
              t = this.$1();
            return t.size === 0 && this.$3
              ? this.$2.$1().filter(function (t) {
                  return t.key === e.$3;
                })
              : t;
          }),
          (n.getMap = function () {
            return r("immutable").Map(
              this.getArray().map(function (e) {
                return [e.key, e];
              }),
            );
          }),
          (n.getNonEmptyArray = function () {
            return this.assertNotEmpty().getArray();
          }),
          (n.getNonEmptyList = function () {
            return this.assertNotEmpty().getList();
          }),
          (n.getNonEmptySet = function () {
            return this.assertNotEmpty().getSet();
          }),
          (n.getOne = function () {
            var e = this.assertOne().getList().get(0);
            if (e === void 0) {
              var t = Error(
                "This plugin query has no results, but only one was expected.",
              );
              throw (t.stack, t);
            }
            return e;
          }),
          (n.getSet = function () {
            return this.getList().toSet();
          }),
          (n.collect = function (t) {
            return this.getList().reduce(function (e, n) {
              var r = t(n);
              return r ? e.concat(r) : e;
            }, r("immutable").List());
          }),
          (n.assertNotEmpty = function () {
            return (this.getList().size !== 0 || s(0, 4777), this);
          }),
          (n.assertOne = function () {
            return (
              this.getList().size <= 1 || s(0, 4778),
              this.getList().size === 1 || s(0, 4779),
              this
            );
          }),
          (n.$7 = function (t) {
            var e = this.$10(),
              n = e.get(t);
            return (n == null && ((n = t.toArray()), e.set(t, n)), n);
          }),
          (n.$8 = function (t) {
            var e = r("immutable").List(t);
            return (this.$10().set(e, t), e);
          }),
          (n.$10 = function () {
            var e = this.$2,
              t = e.$4;
            return (t == null && ((t = new WeakMap()), (e.$4 = t)), t);
          }),
          (n.$6 = function (n) {
            return n === this.$5()
              ? this
              : new t(
                  function () {
                    return n;
                  },
                  this.$2,
                  this.$3,
                );
          }),
          t
        );
      })();
    function c(e) {
      var t = {};
      return (
        Object.keys(e).forEach(function (n) {
          var r = e[n];
          r &&
          typeof r == "object" &&
          !Array.isArray(r) &&
          {}.toString.call(r) === "[object Object]"
            ? (t[n] = c(r))
            : (t[n] = null);
        }),
        t
      );
    }
    l.default = u;
  },
  98,
);
