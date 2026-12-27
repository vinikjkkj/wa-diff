__d(
  "AdsPagesSearchSource",
  [
    "AbstractAsyncSearchSource",
    "AbstractSearchSource",
    "CompositeSearchSource",
    "DynamicSearchSource",
    "Promise",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function (t) {
        function o(o, a) {
          var i;
          if (
            ((i = t.call(this) || this),
            (i.$AdsPagesSearchSource$p_3 = a),
            (i.$AdsPagesSearchSource$p_2 = new (r("DynamicSearchSource"))(
              o,
              null,
              { setQueryStringAsExhausted: !0 },
            )),
            a == null)
          )
            i.$AdsPagesSearchSource$p_1 = i.$AdsPagesSearchSource$p_2;
          else {
            var l = new (r("AbstractAsyncSearchSource"))(
              { queryRequests: [{}] },
              function (t, r, o) {
                var a, l;
                ((a =
                  i.$AdsPagesSearchSource$p_3 == null
                    ? void 0
                    : i.$AdsPagesSearchSource$p_3(
                        (l = t.value) != null ? l : "",
                      )) != null
                  ? a
                  : (e || (e = n("Promise"))).resolve([])
                ).then(o);
              },
              function (e) {
                return e;
              },
            );
            i.$AdsPagesSearchSource$p_1 = new (r("CompositeSearchSource"))([
              i.$AdsPagesSearchSource$p_2,
              l,
            ]);
          }
          return i;
        }
        babelHelpers.inheritsLoose(o, t);
        var a = o.prototype;
        return (
          (a.searchImpl = function (t, n, r) {
            this.$AdsPagesSearchSource$p_1.search(t, n, r);
          }),
          (a.replaceSearchEntries = function (t) {
            this.$AdsPagesSearchSource$p_2.replaceSearchEntries(t);
          }),
          (a.replaceGetFilteredPages = function (t) {
            this.$AdsPagesSearchSource$p_3 = t;
          }),
          o
        );
      })(r("AbstractSearchSource"));
    l.default = s;
  },
  98,
);
