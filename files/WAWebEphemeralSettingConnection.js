__d(
  "WAWebEphemeralSettingConnection",
  [
    "WAComms",
    "WACustomError",
    "WAErrors",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebABProps",
    "WAWebNetworkStatus",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 5e3;
    async function p() {
      var t;
      if (!_()) return !r("WAWebNetworkStatus").online;
      var n = o("WAComms").getComms(),
        a = (t = n == null ? void 0 : n.isSocketConnected()) != null ? t : !1;
      if (!r("WAWebNetworkStatus").online || (!navigator.onLine && !a))
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[DM] connection check: offline, navigator.onLine=",
                " NetworkStatus.online=",
                " socketConnected=",
                "",
              ])),
            String(navigator.onLine),
            String(r("WAWebNetworkStatus").online),
            String(a),
          ),
          !0
        );
      if (n == null)
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[DM] connection check skipped: comms not started",
              ])),
          ),
          !1
        );
      try {
        var i = n.waitForNetworkHealth(),
          l = n.sendPing().then(function () {
            return i;
          });
        return (
          await o("WAPromiseTimeout").promiseTimeout(Promise.race([i, l]), m),
          !1
        );
      } catch (e) {
        return e instanceof o("WACustomError").TimeoutError ||
          e instanceof o("WAErrors").Disconnected
          ? (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[DM] connection check: server unreachable",
                ])),
            ),
            !0)
          : (o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[DM] connection check failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("ephemeral-setting-connection-check-failed"),
            !1);
      }
    }
    function _() {
      try {
        return o("WAWebABProps").getABPropConfigValue(
          "web_ephemeral_setting_server_reply_check_enabled",
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[DM] connection check: server reply check gate unreadable",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    l.isOfflineForEphemeralSettingChange = p;
  },
  98,
);
