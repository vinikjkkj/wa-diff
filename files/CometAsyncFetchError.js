__d(
  "CometAsyncFetchError",
  ["errorCode", "gkx"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 3252001;
    function u(e) {
      if (e == null) return "";
      if (typeof e == "string") return e;
      try {
        return String.fromCharCode.apply(String, new Uint16Array(e));
      } catch (e) {
        return "<error parsing ArrayBuffer>";
      }
    }
    var c = (function (t) {
      function n(e, n, r, o, a) {
        var i;
        return (
          (i = t.call(this, e) || this),
          (i.errorMsg = e),
          (i.errorCode = n),
          (i.errorRawResponseHeaders = r),
          (i.errorRawTransport = o),
          (i.errorType = a),
          i
        );
      }
      (babelHelpers.inheritsLoose(n, t),
        (n.shouldSkipRouteRetry = function (t) {
          return r("gkx")("30882") && n.isRateLimitError(t);
        }),
        (n.isRateLimitError = function (n) {
          if (n == null || typeof n != "object") return !1;
          try {
            var t;
            if (n.errorRawTransportStatus === 429) return !0;
            var r = (t = n.error) != null ? t : n.errorCode;
            return r === e || r === String(e);
          } catch (e) {
            return !1;
          }
        }));
      var o = n.prototype;
      return (
        (o.toString = function () {
          var e,
            t,
            n,
            r,
            o,
            a =
              ((e = this.errorCode) != null ? e : "") +
              "." +
              u(this.errorMsg) +
              "." +
              ((t = this.errorRawResponseHeaders) != null ? t : "") +
              "." +
              ((n = this.errorRawTransport) != null ? n : "") +
              "." +
              ((r = this.errorType) != null ? r : "") +
              "." +
              ((o = this.errorRawTransportStatus) != null ? o : "");
          return "CometAyncFetchError: " + a;
        }),
        n
      );
    })(babelHelpers.wrapNativeSuper(Error));
    l.default = c;
  },
  98,
);
