__d(
  "WAGetShortcakeInitiator",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseManagement",
    "WAPromiseTimeout",
    "WAShortcakeInitiator",
    "WAWasmModuleCache",
    "bx",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("bx").getURL(r("bx")("111852")),
      u = 1e4,
      c = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this, n) || this),
            (r.name = "ShortcakeInitiatorLoadError"),
            (r.reason = t),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      d = null,
      m = !1;
    function p(t, n) {
      var a = r("getErrorSafe")(n);
      return (
        m ||
          ((m = !0),
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake initiator did not load: ",
                  "",
                ])),
              t,
            )
            .catching(a)
            .tags("wa-ice", "wa_app_compromise", "shortcake")
            .sendLogs("shortcake-pq-binding-load-failed")),
        new c(t, a.message)
      );
    }
    var _ = o("WAPromiseManagement").cacheWhilePending(
      function () {
        return s;
      },
      async function () {
        if (typeof WebAssembly != "object")
          throw p("no_webassembly", r("err")("WebAssembly is not available"));
        var e;
        try {
          e = await o("WAWasmModuleCache").loadWasmModule(s);
        } catch (e) {
          throw p(
            e instanceof WebAssembly.CompileError
              ? "compile_failed"
              : "fetch_failed",
            e,
          );
        }
        try {
          var t = await WebAssembly.instantiate(e, {});
          return (
            (d = o("WAShortcakeInitiator").createShortcakeInitiator(t.exports)),
            d
          );
        } catch (e) {
          throw p("instantiate_failed", e);
        }
      },
    );
    function f() {
      return d != null
        ? Promise.resolve(d)
        : o("WAPromiseTimeout")
            .promiseTimeout(_(), u, "Shortcake initiator load timed out")
            .catch(function (e) {
              throw e instanceof o("WACustomError").TimeoutError
                ? p("timed_out", e)
                : e;
            });
    }
    ((l.ShortcakeInitiatorLoadError = c), (l.getShortcakeInitiator = f));
  },
  98,
);
