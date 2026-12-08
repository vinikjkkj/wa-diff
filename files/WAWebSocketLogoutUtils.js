__d(
  "WAWebSocketLogoutUtils",
  [
    "WAComms",
    "WALogger",
    "WAWebAppCommsCloseReason",
    "WAWebLocalStorage",
    "WAWebUnpairDeviceJob",
    "WAWebUserPrefsKeys",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u() {
      r("WAWebLocalStorage") == null ||
        r("WAWebLocalStorage").setItem(
          o("WAWebUserPrefsKeys").KEYS.LOGOUT_DIRTY_BIT,
          "1",
        );
    }
    function c() {
      r("WAWebLocalStorage") == null ||
        r("WAWebLocalStorage").removeItem(
          o("WAWebUserPrefsKeys").KEYS.LOGOUT_DIRTY_BIT,
        );
    }
    function d() {
      return (
        (r("WAWebLocalStorage") == null
          ? void 0
          : r("WAWebLocalStorage").getItem(
              o("WAWebUserPrefsKeys").KEYS.LOGOUT_DIRTY_BIT,
            )) === "1"
      );
    }
    function m(t, n) {
      var a = !1;
      return o("WAWebUnpairDeviceJob")
        .unpairDevice(t, n)
        .then(function (t) {
          ((a = t.status === 200),
            a ||
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "ws2:multi-device logout failed with error code ",
                    "",
                  ])),
                t.status,
              ),
            o("WAComms").stopComms(
              o("WAWebAppCommsCloseReason").AppCommsCloseReason.ClientLogout,
            ));
        })
        .catch(function (e) {
          var t = r("getErrorSafe")(e);
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[CRITICAL] unpairDevice failed, proceeding with local logout",
                ])),
            )
            .catching(t)
            .verbose();
        })
        .then(function () {
          return a;
        });
    }
    ((l.setLogoutDirtyBit = u),
      (l.removeLogoutDirtyBit = c),
      (l.hasDirtyBitSet = d),
      (l.sendCurrentLogout = m));
  },
  98,
);
