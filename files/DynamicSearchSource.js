__d(
  "DynamicSearchSource",
  [
    "AbstractSearchSource",
    "SearchSourceCallbackManager",
    "SearchSourceQueryStatus",
    "TokenizeUtil",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t, n, o) {
        var a;
        return (
          (a = e.call(this) || this),
          (a.$DynamicSearchSource$p_2 = t),
          (a.$DynamicSearchSource$p_1 = new (r("SearchSourceCallbackManager"))({
            parseFn: r("TokenizeUtil").parse,
            matchFn: r("TokenizeUtil").isQueryMatch,
            indexFn: n,
          })),
          (a.$DynamicSearchSource$p_3 = o),
          a.$DynamicSearchSource$p_1.addLocalEntries(
            a.$DynamicSearchSource$p_2,
          ),
          a
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.replaceSearchEntries = function (t) {
          ((this.$DynamicSearchSource$p_2 = t),
            this.$DynamicSearchSource$p_1.reset(),
            this.$DynamicSearchSource$p_1.addLocalEntries(
              this.$DynamicSearchSource$p_2,
            ));
        }),
        (n.searchImpl = function (t, n, r) {
          var e = r || this.$DynamicSearchSource$p_3;
          (e != null &&
            e.setQueryStringAsExhausted &&
            this.$DynamicSearchSource$p_1.setQueryStringAsExhausted(t),
            t
              ? this.$DynamicSearchSource$p_1.search(t, n)
              : n(
                  this.$DynamicSearchSource$p_2,
                  t,
                  e != null && e.setQueryStringAsExhausted
                    ? o("SearchSourceQueryStatus").COMPLETE
                    : void 0,
                ));
        }),
        t
      );
    })(r("AbstractSearchSource"));
    l.default = e;
  },
  98,
);
