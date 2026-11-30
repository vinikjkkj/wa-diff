__d(
  "AdsAccountCatalogSearchSourceWrapper",
  [
    "AbstractSearchSource",
    "AdsAccountCatalogSearchUtils",
    "SearchableEntry",
    "catalogCreateSearchableEntry",
    "performanceNow",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (t) {
        function n(e, n, r) {
          var o;
          return (
            r === void 0 && (r = !1),
            (o = t.call(this) || this),
            (o.$AdsAccountCatalogSearchSourceWrapper$p_1 = e),
            (o.$AdsAccountCatalogSearchSourceWrapper$p_2 = new Set(
              e.map(function (e) {
                return e.getUniqueID();
              }),
            )),
            (o.$AdsAccountCatalogSearchSourceWrapper$p_4 = n),
            (o.$AdsAccountCatalogSearchSourceWrapper$p_3 = r),
            (o.$AdsAccountCatalogSearchSourceWrapper$p_5 = new Map()),
            o
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.searchImpl = function (t, n) {
            var e = t.trim(),
              a = o("AdsAccountCatalogSearchUtils")
                .filterAdsAccountCatalogSelectorSearchEntries(
                  this.$AdsAccountCatalogSearchSourceWrapper$p_1,
                  e,
                )
                .filter(function (e) {
                  return e instanceof r("SearchableEntry");
                });
            this.$AdsAccountCatalogSearchSourceWrapper$p_4 != null &&
            o("AdsAccountCatalogSearchUtils").isPositiveInteger(e)
              ? (n(a, t, "ACTIVE"),
                this.$AdsAccountCatalogSearchSourceWrapper$p_6(e, function (e) {
                  var r = e == null ? a : [e].concat(a);
                  n(r, t, "COMPLETE");
                }))
              : n(a, t, "COMPLETE");
          }),
          (a.$AdsAccountCatalogSearchSourceWrapper$p_6 = function (t, n) {
            if (this.$AdsAccountCatalogSearchSourceWrapper$p_2.has(t)) {
              n(null);
              return;
            }
            var e = this.$AdsAccountCatalogSearchSourceWrapper$p_5.get(t);
            e != null
              ? e.isLoading
                ? e.callbacks.push(n)
                : n(e.value)
              : (this.$AdsAccountCatalogSearchSourceWrapper$p_5.set(t, {
                  isLoading: !0,
                  value: null,
                  callbacks: [n],
                }),
                this.$AdsAccountCatalogSearchSourceWrapper$p_7(t));
          }),
          (a.$AdsAccountCatalogSearchSourceWrapper$p_7 = function (n) {
            var t = this,
              a = this.$AdsAccountCatalogSearchSourceWrapper$p_4;
            if (a != null) {
              var i = o(
                  "AdsAccountCatalogSearchUtils",
                ).createDynamicSearchCatalogFetchPromise(
                  a,
                  n,
                  this.$AdsAccountCatalogSearchSourceWrapper$p_3,
                ),
                l = (e || (e = r("performanceNow")))();
              r("promiseDone")(
                i,
                function (o) {
                  var a = (e || (e = r("performanceNow")))();
                  o != null
                    ? t.$AdsAccountCatalogSearchSourceWrapper$p_8(n, o, {
                        latency: String(a - l),
                      })
                    : t.$AdsAccountCatalogSearchSourceWrapper$p_8(n, null);
                },
                function (e) {
                  t.$AdsAccountCatalogSearchSourceWrapper$p_8(n, null);
                },
              );
            }
          }),
          (a.$AdsAccountCatalogSearchSourceWrapper$p_8 = function (t, n, r) {
            var e = this.$AdsAccountCatalogSearchSourceWrapper$p_5.get(t);
            if (e != null) {
              ((e.value =
                n == null
                  ? null
                  : o(
                      "catalogCreateSearchableEntry",
                    ).catalogCreateSearchableEntry(n)),
                (e.isLoading = !1));
              for (var a of e.callbacks) a(e.value);
            }
            n != null &&
              o(
                "AdsAccountCatalogSearchUtils",
              ).logAdAccountCatalogSelectorDynamicSearch(
                this.$AdsAccountCatalogSearchSourceWrapper$p_4,
                r,
              );
          }),
          n
        );
      })(r("AbstractSearchSource")),
      u = s;
    l.default = u;
  },
  98,
);
