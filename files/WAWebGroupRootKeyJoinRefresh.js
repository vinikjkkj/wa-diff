__d(
  "WAWebGroupRootKeyJoinRefresh",
  [
    "WALogger",
    "WAPromiseDelays",
    "WATimeUtils",
    "WAWebBackendErrors",
    "WAWebGroupQueryGroupJob",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyJoinTelemetry",
    "WAWebSchemaGroupRootKeyState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
        !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
        (t &&
          o("WAWebGroupRootKeyJoinTelemetry").startJoinReceiptWindow(
            e,
            Date.now(),
          ),
        d(e));
    }
    var u = [
        o("WATimeUtils").MINUTE_MILLISECONDS / 2,
        2 * o("WATimeUtils").MINUTE_MILLISECONDS,
        10 * o("WATimeUtils").MINUTE_MILLISECONDS,
      ],
      c = 404;
    async function d(t, n) {
      n === void 0 && (n = 0);
      var a = null;
      try {
        var i = await o(
            "WAWebGroupQueryGroupJob",
          ).fetchGroupInfoWithBotFallback({ groupId: t.toString() }),
          l = i.response,
          s = l == null ? void 0 : l.serverGroupKeyData;
        if (s !== void 0) {
          o("WAWebGroupRootKeyEntryPoints").handleGroupInfoServerKey(t, s);
          return;
        }
      } catch (e) {
        if (m(e)) return;
        a = e;
      }
      if (n >= u.length) {
        var c = o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] group key read after joining failed",
            ])),
        );
        a != null && c.catching(r("getErrorSafe")(a));
        return;
      }
      (await o("WAPromiseDelays").delayMs(u[n]), await d(t, n + 1));
    }
    function m(e) {
      return (
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
        e.statusCode === c
      );
    }
    l.refreshServerGroupKeyAfterJoin = s;
  },
  98,
);
