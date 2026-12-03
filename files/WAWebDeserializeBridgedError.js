__d(
  "WAWebDeserializeBridgedError",
  [
    "WAAbortError",
    "WALogger",
    "WAWebHttpErrors",
    "WAWebMediaFileErrors",
    "WAWebMediaHostsErrors",
    "WAWebMediaLoadErrors",
    "WAWebMmsClientErrors",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 0.1,
      c = new Map([
        [
          "AbortError",
          function (e) {
            return new (o("WAAbortError").AbortError)(e);
          },
        ],
        [
          "FileNotReadableError",
          function (e) {
            return new (o("WAWebMediaLoadErrors").FileNotReadableError)(e);
          },
        ],
        [
          "HttpInvalidResponseError",
          function (e) {
            return new (o("WAWebHttpErrors").HttpInvalidResponseError)(e);
          },
        ],
        [
          "HttpNetworkError",
          function (e) {
            return new (o("WAWebHttpErrors").HttpNetworkError)(e);
          },
        ],
        [
          "HttpTimedOutError",
          function (e) {
            return new (o("WAWebHttpErrors").HttpTimedOutError)(e);
          },
        ],
        [
          "MediaEncryptionError",
          function (e) {
            return new (o("WAWebMediaFileErrors").MediaEncryptionError)(e);
          },
        ],
        [
          "MediaInvalidError",
          function (e) {
            return new (o("WAWebMmsClientErrors").MediaInvalidError)(e);
          },
        ],
        [
          "MediaNotFoundError",
          function (e) {
            return new (o("WAWebMmsClientErrors").MediaNotFoundError)(e);
          },
        ],
        [
          "MediaTooLargeError",
          function (e) {
            return new (o("WAWebMmsClientErrors").MediaTooLargeError)(e);
          },
        ],
        [
          "MMSForbiddenError",
          function (e) {
            return new (o("WAWebMmsClientErrors").MMSForbiddenError)(e);
          },
        ],
        [
          "MMSThrottleError",
          function (e) {
            return new (o("WAWebMmsClientErrors").MMSThrottleError)(e);
          },
        ],
        [
          "MMSUnauthorizedError",
          function (e) {
            return new (o("WAWebMmsClientErrors").MMSUnauthorizedError)(e);
          },
        ],
        [
          "NoMediaHostsError",
          function (e) {
            return new (o("WAWebMediaHostsErrors").NoMediaHostsError)(e);
          },
        ],
      ]);
    function d(t) {
      var n;
      p(t) ||
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "serializeBridgedError: unrecognized error type name=",
                " constructor=",
                "",
              ])),
            t.name,
            t.constructor.name,
          )
          .sendLogs("unrecognized-bridged-error", { sampling: u });
      var r = {
        message: t.message,
        stack: (n = t.stack) != null ? n : "",
        name: t.name,
      };
      if (t instanceof o("WAWebHttpErrors").HttpStatusCodeError)
        return babelHelpers.extends({}, r, { statusCode: t.status });
      if (t instanceof o("WAAbortError").AbortError || t.name === "AbortError")
        return babelHelpers.extends({}, r, { name: "AbortError", isAbort: !0 });
      var a = babelHelpers.extends({}, r);
      return a;
    }
    function m(e) {
      var t = e.isAbort,
        n = e.message,
        r = e.name,
        o = e.stack,
        a = e.statusCode,
        i = t === !0 ? "AbortError" : r,
        l = _(i, r, n, a);
      return ((l.message = n), (l.stack = o || l.stack), l);
    }
    function p(e) {
      return e instanceof o("WAAbortError").AbortError ||
        e.name === "AbortError" ||
        (e.constructor === Error && e.name === "Error")
        ? !0
        : e.name === "HttpStatusCodeError" || c.has(e.name);
    }
    function _(e, t, n, r) {
      var o = c.get(e);
      return o != null ? o(n) : e === "HttpStatusCodeError" ? f(r, n) : g(t, n);
    }
    function f(e, t) {
      return e == null
        ? (o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "deserializeBridgedError missing statusCode for HttpStatusCodeError",
                ])),
            )
            .sendLogs("deserialize-bridged-error-missing-status-code"),
          r("err")(t))
        : new (o("WAWebHttpErrors").HttpStatusCodeError)(e, t);
    }
    function g(e, t) {
      var n = r("err")(t);
      return ((n.name = e || "Error"), n);
    }
    ((l.serializeBridgedError = d), (l.deserializeBridgedError = m));
  },
  98,
);
