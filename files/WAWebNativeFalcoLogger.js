__d(
  "WAWebNativeFalcoLogger",
  ["JSResourceForInteraction", "WALogger", "getErrorSafe", "unsafeCast"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("JSResourceForInteraction")("WAWebWamFalcoGlobalFields").__setRef(
        "WAWebNativeFalcoLogger",
      );
    async function d() {
      try {
        return (await c.load(), !0);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "canLoadNativeFalcoCanonicals: loading the canonical fields failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("thread-logging-falco-canonicals-preload-failure"),
          !1
        );
      }
    }
    async function m(e, t, n) {
      n === void 0 && (n = "thread-logging-falco");
      var a;
      try {
        a = await c.load();
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "logNativeFalcoEvent: loading the canonical fields failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs(n + "-canonicals-load-failure");
        return;
      }
      e.log(function () {
        var e = babelHelpers.extends(
          {},
          p(function () {
            return a.getCanonicalFieldsForFalco();
          }, n),
        );
        for (var o of Object.entries(t())) {
          var i = o[0],
            l = o[1];
          l != null &&
            (typeof l != "number" || Number.isFinite(l)) &&
            (e[i] = l);
        }
        return r("unsafeCast")(e);
      });
    }
    function p(e, t) {
      try {
        return e();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "logNativeFalcoEvent: reading the canonical fields failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs(t + "-canonicals-read-failure"),
          {}
        );
      }
    }
    ((l.canLoadNativeFalcoCanonicals = d), (l.logNativeFalcoEvent = m));
  },
  98,
);
