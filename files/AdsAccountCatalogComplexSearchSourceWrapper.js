__d(
  "AdsAccountCatalogComplexSearchSourceWrapper",
  [
    "AbstractSearchSource",
    "AdsAccountCatalogSearchUtils",
    "HierarchicalTreeSearchableEntry",
    "catalogCreateSearchableEntry",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t(t, n, r) {
          var o;
          return (
            r === void 0 && (r = !1),
            (o = e.call(this) || this),
            (o.$AdsAccountCatalogComplexSearchSourceWrapper$p_1 = t),
            (o.$AdsAccountCatalogComplexSearchSourceWrapper$p_2 = new Set(
              t.map(function (e) {
                return e.getUniqueID();
              }),
            )),
            (o.$AdsAccountCatalogComplexSearchSourceWrapper$p_4 = n),
            (o.$AdsAccountCatalogComplexSearchSourceWrapper$p_3 = r),
            (o.$AdsAccountCatalogComplexSearchSourceWrapper$p_5 = new Map()),
            o
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.searchImpl = function (t, n) {
            if (!t.trim()) {
              n(
                this.$AdsAccountCatalogComplexSearchSourceWrapper$p_1,
                t,
                "COMPLETE",
              );
              return;
            }
            var e = this.$AdsAccountCatalogComplexSearchSourceWrapper$p_6(
                this.$AdsAccountCatalogComplexSearchSourceWrapper$p_1,
              ),
              a = t.trim(),
              i = o("AdsAccountCatalogSearchUtils")
                .filterAdsAccountCatalogSelectorSearchEntries(e, a)
                .filter(function (e) {
                  return e instanceof r("HierarchicalTreeSearchableEntry");
                });
            this.$AdsAccountCatalogComplexSearchSourceWrapper$p_4 != null &&
            o("AdsAccountCatalogSearchUtils").isPositiveInteger(a)
              ? (n(i, t, "ACTIVE"),
                this.$AdsAccountCatalogComplexSearchSourceWrapper$p_7(
                  a,
                  function (e) {
                    var r = e == null ? i : [e].concat(i);
                    n(r, t, "COMPLETE");
                  },
                ))
              : n(i, t, "COMPLETE");
          }),
          (n.$AdsAccountCatalogComplexSearchSourceWrapper$p_7 = function (
            t,
            n,
          ) {
            if (this.$AdsAccountCatalogComplexSearchSourceWrapper$p_2.has(t)) {
              n(null);
              return;
            }
            var e =
              this.$AdsAccountCatalogComplexSearchSourceWrapper$p_5.get(t);
            e != null
              ? e.isLoading
                ? e.callbacks.push(n)
                : n(e.value)
              : (this.$AdsAccountCatalogComplexSearchSourceWrapper$p_5.set(t, {
                  isLoading: !0,
                  value: null,
                  callbacks: [n],
                }),
                this.$AdsAccountCatalogComplexSearchSourceWrapper$p_8(t));
          }),
          (n.$AdsAccountCatalogComplexSearchSourceWrapper$p_8 = function (t) {
            var e = this,
              n = this.$AdsAccountCatalogComplexSearchSourceWrapper$p_4;
            if (n != null) {
              var a = o(
                  "AdsAccountCatalogSearchUtils",
                ).createDynamicSearchCatalogFetchPromise(
                  n,
                  t,
                  this.$AdsAccountCatalogComplexSearchSourceWrapper$p_3,
                ),
                i = Date.now();
              r("promiseDone")(
                a,
                function (n) {
                  var r = Date.now();
                  n != null
                    ? e.$AdsAccountCatalogComplexSearchSourceWrapper$p_9(t, n, {
                        latency: String(r - i),
                        source: "catalog_group_by_business_selector",
                      })
                    : e.$AdsAccountCatalogComplexSearchSourceWrapper$p_9(
                        t,
                        null,
                      );
                },
                function (n) {
                  e.$AdsAccountCatalogComplexSearchSourceWrapper$p_9(t, null);
                },
              );
            }
          }),
          (n.$AdsAccountCatalogComplexSearchSourceWrapper$p_9 = function (
            t,
            n,
            r,
          ) {
            var e =
              this.$AdsAccountCatalogComplexSearchSourceWrapper$p_5.get(t);
            if (e != null) {
              var a =
                  this.$AdsAccountCatalogComplexSearchSourceWrapper$p_1.find(
                    function (e) {
                      var t;
                      return (
                        e.getUniqueID() ===
                        (n == null || (t = n.business) == null ? void 0 : t.id)
                      );
                    },
                  ),
                i = a ? [a] : [];
              ((e.value =
                n == null
                  ? null
                  : o(
                      "catalogCreateSearchableEntry",
                    ).catalogCreateHierarchicalTreeSearchableEntry(
                      n,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      i,
                    )),
                (e.isLoading = !1));
              for (var l of e.callbacks) l(e.value);
            }
            n != null &&
              o(
                "AdsAccountCatalogSearchUtils",
              ).logAdAccountCatalogSelectorDynamicSearch(
                this.$AdsAccountCatalogComplexSearchSourceWrapper$p_4,
                r,
              );
          }),
          (n.$AdsAccountCatalogComplexSearchSourceWrapper$p_6 = function (t) {
            var e = [];
            for (var n of t)
              if (
                n != null &&
                (e.push(n), n.getCategorySearchSource() != null)
              ) {
                var r = n.getAuxiliaryData(),
                  o = r.item,
                  a =
                    o.children != null
                      ? o.children.map(function (e) {
                          return e.entry;
                        })
                      : [];
                e = [].concat(
                  e,
                  this.$AdsAccountCatalogComplexSearchSourceWrapper$p_6(a),
                );
              }
            return e;
          }),
          t
        );
      })(r("AbstractSearchSource")),
      s = e;
    l.default = s;
  },
  98,
);
