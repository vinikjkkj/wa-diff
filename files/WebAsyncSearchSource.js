__d(
  "WebAsyncSearchSource",
  [
    "AbstractAsyncSearchSource",
    "AbstractSearchSource",
    "AsyncRequest",
    "FBLogger",
    "WebAsyncSearchSourceUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t(t) {
        var n;
        return (
          (n = e.call(this) || this),
          (n.$WebAsyncSearchSource$p_1 = new (r("AbstractAsyncSearchSource"))(
            t,
            n.$WebAsyncSearchSource$p_2,
            o("WebAsyncSearchSourceUtils").normalizeResponse,
          )),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.bootstrapImpl = function (t) {
          this.$WebAsyncSearchSource$p_1.bootstrap(t).catch(function (e) {
            r("FBLogger")("search_product")
              .catching(r("getErrorSafe")(e))
              .mustfix("WebAsyncSearchSource bootstrap failed");
          });
        }),
        (n.searchImpl = function (t, n, r) {
          this.$WebAsyncSearchSource$p_1.search(t, n, r);
        }),
        (n.getBootstrappedEntries = function (t) {
          return this.$WebAsyncSearchSource$p_1.getBootstrappedEntries(t);
        }),
        (n.getAllEntriesMap = function () {
          return this.$WebAsyncSearchSource$p_1.getAllEntriesMap();
        }),
        (n.setRequestData = function (t) {
          this.$WebAsyncSearchSource$p_1.setRequestData(t);
        }),
        (n.getRequestData = function () {
          return this.$WebAsyncSearchSource$p_1.getRequestData();
        }),
        (n.reset = function () {
          this.$WebAsyncSearchSource$p_1.getCallbackManager().reset();
        }),
        (n.getCallbackManager = function () {
          return this.$WebAsyncSearchSource$p_1.getCallbackManager();
        }),
        (n.$WebAsyncSearchSource$p_2 = function (t, n, o, a) {
          new (r("AsyncRequest"))(n.uri)
            .setData(babelHelpers.extends({}, t, n.data))
            .setMethod("POST")
            .setAllowCrossPageTransition(!0)
            .setHandler(o)
            .setErrorHandler(a)
            .send();
        }),
        t
      );
    })(r("AbstractSearchSource"));
    l.default = e;
  },
  98,
);
