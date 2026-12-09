__d(
  "WAWebLinkActionLoader",
  [
    "JSResourceForInteraction",
    "Promise",
    "WALogger",
    "WAWebEnvironment",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u() {
      if (r("WAWebEnvironment").isWindows) return r("WAWebNoop");
      var t = null,
        a = !1;
      return (
        (s || (s = n("Promise")))
          .resolve()
          .then(function () {
            return a
              ? null
              : r("JSResourceForInteraction")("WAWebEmployeePendingActions")
                  .__setRef("WAWebLinkActionLoader")
                  .load();
          })
          .then(function (e) {
            e != null &&
              !a &&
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
          ((a = !0), t == null || t());
        }
      );
    }
    l.loadLinkActions = u;
  },
  98,
);
