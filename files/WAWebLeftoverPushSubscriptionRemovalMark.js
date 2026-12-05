__d(
  "WAWebLeftoverPushSubscriptionRemovalMark",
  ["WALogger", "WAWebLocalStorage", "WAWebUserPrefsKeys", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = null;
    function d(t, n) {
      c = n;
      try {
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").setItem(
            o("WAWebUserPrefsKeys").KEYS.LEFTOVER_PUSH_SUBSCRIPTION_REMOVAL,
            t,
          );
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] leftover removal mark not stored",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    function m() {
      c = null;
      try {
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").removeItem(
            o("WAWebUserPrefsKeys").KEYS.LEFTOVER_PUSH_SUBSCRIPTION_REMOVAL,
          );
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] leftover removal mark not cleared",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function p() {
      try {
        return r("WAWebLocalStorage") == null
          ? void 0
          : r("WAWebLocalStorage").getItem(
              o("WAWebUserPrefsKeys").KEYS.LEFTOVER_PUSH_SUBSCRIPTION_REMOVAL,
            );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] leftover removal mark not read",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function _() {
      return c;
    }
    ((l.markLeftoverPushSubscriptionRemoval = d),
      (l.clearLeftoverPushSubscriptionRemoval = m),
      (l.getLeftoverPushSubscriptionRemoval = p),
      (l.getPendingLeftoverPushSubscriptionRemoval = _));
  },
  98,
);
