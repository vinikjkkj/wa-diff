__d(
  "CompositeSearchSource",
  [
    "AbstractSearchSource",
    "Promise",
    "SearchSourceQueryStatus",
    "memoizeWithArgsWeak",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "-1",
      u = (function (t) {
        function a(e, n) {
          var r;
          return (
            (r = t.call(this) || this),
            (r.$CompositeSearchSource$p_1 = e),
            (r.$CompositeSearchSource$p_2 = n != null ? n : Object.freeze({})),
            r
          );
        }
        babelHelpers.inheritsLoose(a, t);
        var i = a.prototype;
        return (
          (i.bootstrapImpl = function (o) {
            var t = this.$CompositeSearchSource$p_1.map(function (t) {
              return new (e || (e = n("Promise")))(function (e) {
                return t.bootstrap(e);
              });
            });
            r("promiseDone")((e || (e = n("Promise"))).all(t), o);
          }),
          (i.getBootstrappedEntries = function (r) {
            var t = this,
              o = this.$CompositeSearchSource$p_1.map(function (r) {
                return new (e || (e = n("Promise")))(function (e) {
                  (!r.getBootstrappedEntries || !r.getBootstrappedEntries(e)) &&
                    (t.$CompositeSearchSource$p_2
                      .searchResultsWhenNoBootstrappedEntries === !0
                      ? r.search("", e)
                      : e([]));
                });
              });
            return (e || (e = n("Promise"))).all(o).then(function (e) {
              r(
                []
                  .concat(t.$CompositeSearchSource$p_3(e))
                  .sort(function (e, t) {
                    return e.getUniqueID() === s
                      ? -1
                      : t.getUniqueID() === s
                        ? 1
                        : 0;
                  }),
              );
            });
          }),
          (i.searchImpl = function (t, n, r) {
            var e = this,
              a = this.sourceInfo(t),
              i = a.map(function (e) {
                return [];
              }),
              l = a.map(function (e) {}),
              u = function () {};
            (a.forEach(function (e, n) {
              var o = e.entryMapper,
                a = e.source,
                s = e.substituteOptions,
                c = e.substituteQueryString;
              a.search(
                c === void 0 ? t : c,
                function (e, t, r) {
                  ((i[n] = o ? e.map(o) : e), (l[n] = r), u());
                },
                s != null ? s : r,
              );
            }),
              (u = function () {
                var a = e.$CompositeSearchSource$p_4(l),
                  u = e.$CompositeSearchSource$p_3(
                    e.$CompositeSearchSource$p_2.allowFirstCompleteReflow === !0
                      ? e.$CompositeSearchSource$p_5(i, l, a)
                      : i,
                  );
                (typeof r == "object" &&
                  r != null &&
                  r.skipCallbackOnEmptyResults === !0 &&
                  u.length === 0 &&
                  a !== o("SearchSourceQueryStatus").COMPLETE) ||
                  (e.$CompositeSearchSource$p_6(i, l) &&
                    n(
                      u.toSorted(function (e, t) {
                        return e.getUniqueID() === s
                          ? -1
                          : t.getUniqueID() === s
                            ? 1
                            : 0;
                      }),
                      t,
                      a,
                    ));
              }),
              u());
          }),
          (i.$CompositeSearchSource$p_6 = function (t, n) {
            if (
              this.$CompositeSearchSource$p_2.allowClownyReflow === !0 ||
              this.$CompositeSearchSource$p_2.allowFirstCompleteReflow === !0
            )
              return !0;
            var e = n.findIndex(function (e) {
              return e === o("SearchSourceQueryStatus").ACTIVE;
            });
            if (e !== -1) {
              for (var r = e + 1; r < t.length; r++)
                if (t[r].length > 0) return !1;
            }
            return !0;
          }),
          (i.sourceInfo = function (t) {
            return this.$CompositeSearchSource$p_1.map(function (e) {
              return { source: e };
            });
          }),
          (i.$CompositeSearchSource$p_3 = function (t) {
            var e = [],
              n = new Set();
            return (
              t.forEach(function (t) {
                t.forEach(function (t) {
                  var r = t.getUniqueID();
                  n.has(r) || (n.add(r), e.push(t));
                });
              }),
              e
            );
          }),
          (i.$CompositeSearchSource$p_5 = function (t, n, r) {
            if (
              this.$CompositeSearchSource$p_2.allowClownyReflow === !0 ||
              r === o("SearchSourceQueryStatus").COMPLETE
            )
              return t;
            var e = n.findIndex(function (e) {
              return e !== o("SearchSourceQueryStatus").COMPLETE;
            });
            return e === -1 ? t : t.slice(0, e);
          }),
          (i.$CompositeSearchSource$p_4 = function (t) {
            for (var e of t) {
              if (e === o("SearchSourceQueryStatus").ACTIVE)
                return o("SearchSourceQueryStatus").ACTIVE;
              if (e !== o("SearchSourceQueryStatus").COMPLETE) return;
            }
            return o("SearchSourceQueryStatus").COMPLETE;
          }),
          a
        );
      })(r("AbstractSearchSource"));
    ((u.createMemoized = r("memoizeWithArgsWeak")(function () {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      return new u(t);
    })),
      (l.default = u));
  },
  98,
);
