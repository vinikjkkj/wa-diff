__d(
  "ProductExtensionsCatalogFetchErrors",
  ["GraphAPICore"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t() {
        var t;
        return (
          (t = e.call(this, "Product set fetch was superseded") || this),
          (t.name = "ProductSetAPIClientStoreFetchCancelledError"),
          t
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(babelHelpers.wrapNativeSuper(Error));
    function s(t) {
      return t instanceof e;
    }
    var u = (function (e) {
      function t() {
        var t;
        return (
          (t =
            e.call(this, "Product Extensions catalog fetch timed out") || this),
          (t.name = "ProductExtensionsCatalogFetchTimeoutError"),
          t
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(babelHelpers.wrapNativeSuper(Error));
    function c(e) {
      var t;
      if (!(e instanceof Error)) return null;
      var n = (t = e.source) == null ? void 0 : t.errorCode;
      return typeof n == "string" ? n : null;
    }
    function d(e) {
      if (e instanceof u) return !0;
      if (!(e instanceof Error)) return !1;
      if (
        e.name === "NetworkTimeoutError" ||
        e.name === "NetworkTransportError"
      )
        return !0;
      if (e.name !== "NetworkRequestError") return !1;
      var t = c(e);
      return (
        t === "HTTP_PROXY_ERROR" ||
        t === "HTTP_SERVER_ERROR" ||
        t === "HTTP_STREAM_TIMEOUT" ||
        t === "HTTP_UNKNOWN_ERROR"
      );
    }
    function m(e) {
      if (d(e)) return !0;
      if (!(e instanceof Error) || e.name !== "Error") return !1;
      var t = e;
      return (
        (typeof t.code == "number" || t.is_transient === !0) &&
        r("GraphAPICore").isRecoverableError(e)
      );
    }
    ((l.ProductSetAPIClientStoreFetchCancelledError = e),
      (l.isProductExtensionsCatalogFetchCancelledError = s),
      (l.ProductExtensionsCatalogFetchTimeoutError = u),
      (l.getProductExtensionsCatalogFetchErrorCode = c),
      (l.isProductExtensionsCatalogFetchTransientError = m));
  },
  98,
);
