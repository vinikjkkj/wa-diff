__d(
  "WAWebIsOfficialClient",
  ["WALogger", "WAWebUA", "WAWebWamGlobals", "getErrorSafe", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    function m() {
      return typeof self != "undefined" ? self.navigator : null;
    }
    var p = function () {
        var e = m();
        return !!(e != null && e.webdriver);
      },
      _ = function () {
        var e;
        if (p()) return !1;
        var t = (e = m()) == null ? void 0 : e.userAgent;
        return !(
          o("WAWebUA").UA.isChrome &&
          t != null &&
          /HeadlessChrome/.test(t)
        );
      },
      f = function () {
        try {
          var t = new Error(),
            n = t.stack,
            a = n
              .split("\n")
              .filter(function (e) {
                return !!e.trim();
              })
              .pop();
          if (a == null)
            return (
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "A caller is not found ",
                      "",
                    ])),
                  n,
                )
                .tags("uc"),
              !0
            );
          if (!a.includes(".whatsapp.com"))
            return (
              r("gkx")("26258")
                ? o("WALogger")
                    .WARN(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "Caller ",
                          "",
                        ])),
                      a,
                    )
                    .tags("uc")
                : o("WALogger")
                    .WARN(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "Caller ",
                          "",
                        ])),
                      a,
                    )
                    .tags("uc")
                    .sendLogs("Unexpectedly detected UC"),
              !1
            );
        } catch (e) {
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "Cannot analyze UC ",
                  "",
                ])),
              r("getErrorSafe")(e).stack,
            )
            .tags("uc");
        }
        return !0;
      },
      g = "webpackChunkwhatsapp_web_client",
      h = _(),
      y = h;
    function C() {
      return y;
    }
    if (typeof window != "undefined") {
      g in window || (window[g] = []);
      var b = window[g];
      b != null &&
        Object.defineProperty(window, g, {
          get: function () {
            if (!f()) {
              y = !1;
              try {
                o("WAWebWamGlobals").Global.set({ ocVersion: 0 });
              } catch (e) {
                o("WALogger")
                  .WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "Cannot set ocVersion ",
                        "",
                      ])),
                    r("getErrorSafe")(e).stack,
                  )
                  .tags("uc");
              }
            }
            return b;
          },
        });
    }
    function v(e) {
      return !!e.startsWith("BA");
    }
    ((l.isOfficialClient = h),
      (l.getIsOfficialClient = C),
      (l.isUnofficialStanzaId = v));
  },
  98,
);
