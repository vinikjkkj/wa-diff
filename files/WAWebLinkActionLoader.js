__d(
  "WAWebLinkActionLoader",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebEnvironment",
    "WAWebNoop",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s() {
      if (r("WAWebEnvironment").isWindows) return r("WAWebNoop");
      var t = null,
        n = !1;
      return (
        u()
          .then(function (e) {
            return e && !n
              ? r("JSResourceForInteraction")("WAWebEmployeePendingActions")
                  .__setRef("WAWebLinkActionLoader")
                  .load()
              : null;
          })
          .then(function (e) {
            e != null &&
              !n &&
              (e.startEmployeePendingActions(),
              (t = e.stopEmployeePendingActions));
          })
          .catch(function (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[link_action] did not load",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("link-action-load-failed");
          }),
        function () {
          ((n = !0), t == null || t());
        }
      );
    }
    async function u() {
      return r("WAWebEnvironment").getEnvironment() !== "prod" ||
        r("gkx")("21881")
        ? !0
        : (await o("WAWebABPropsCache").waitForABPropConfigsReady(),
          o("WAWebABProps").getABPropConfigValue(
            "web_employee_pending_actions_prod_enabled",
          ) === !0);
    }
    l.loadLinkActions = s;
  },
  98,
);
