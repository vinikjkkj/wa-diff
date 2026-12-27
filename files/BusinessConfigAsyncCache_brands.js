__d(
  "BusinessConfigAsyncCache.brands",
  ["AsyncRequest", "XBusinessConfigAsyncController"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
        function e() {
          ((this.$1 = {}), (this.$2 = {}));
        }
        var t = e.prototype;
        return (
          (t.get = function (t, n, o, a, i) {
            var e = this,
              l = {},
              s = [];
            if (
              (o.forEach(function (t) {
                e.$2[t] ? (l[t] = e.$2[t]) : s.push(t);
              }),
              s.length > 0)
            ) {
              var u = r("XBusinessConfigAsyncController")
                  .getURIBuilder()
                  .setInt("business_id", n)
                  .setEnumSet("fields", s)
                  .getURI(),
                c = new (r("AsyncRequest"))(u)
                  .setMethod("GET")
                  .setReadOnly(!0)
                  .setHandler(this.$3.bind(this, a, l))
                  .setErrorHandler(this.$4.bind(this, i));
              (c.send(), (this.$1[t] = c));
            } else a(l);
          }),
          (t.cancel = function (t) {
            this.$1[t] && (this.$1[t].abandon(), (this.$1[t] = null));
          }),
          (t.clearLocalCache = function (t) {
            this.$2[t] && (this.$2[t] = null);
          }),
          (t.$3 = function (t, n, r) {
            var e = r.payload;
            ((this.$2 = babelHelpers.extends({}, this.$2, e)),
              t(babelHelpers.extends({}, n, e)));
          }),
          (t.$4 = function (t, n) {
            t(n);
          }),
          e
        );
      })(),
      s = new e();
    l.default = s;
  },
  98,
);
