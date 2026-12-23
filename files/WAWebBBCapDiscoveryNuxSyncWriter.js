__d(
  "WAWebBBCapDiscoveryNuxSyncWriter",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBBCapDiscoveryDebugHooks",
    "WAWebNux",
    "WAWebNuxSync",
    "WAWebUserPrefsNuxPreferences",
    "WAWebUserPrefsStore",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "bb_cap_discovery_pending_nux_sync_keys";
    async function c(t) {
      try {
        (o("WAWebBBCapDiscoveryDebugHooks").consumeEnqueueFailure() && _(t),
          await r("WAWebNuxSync").acknowledgeNux(
            o("WAWebNux").getBBCapDiscoveryNuxSyncKey(t),
          ),
          f(
            m().filter(function (e) {
              return e !== t;
            }),
          ));
      } catch (a) {
        var n = m();
        (n.includes(t) || f([].concat(n, [t])),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[bb-cap-discovery] nux sync enqueue failed for ",
                  "",
                ])),
              t,
            )
            .catching(r("getErrorSafe")(a))
            .sendLogs("bb-cap-discovery-nux-sync-enqueue-failed"));
      }
    }
    async function d() {
      var e = m();
      e.length !== 0 &&
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[bb-cap-discovery] retrying ",
              " nux sync keys",
            ])),
          e.length,
        ),
        await Promise.all(e.map(c)));
    }
    function m() {
      var e = r("WAWebUserPrefsStore").getUser(u);
      return Array.isArray(e)
        ? e.filter(function (e) {
            return typeof e == "string";
          })
        : [];
    }
    function p() {
      f([]);
    }
    function _(e) {
      throw (
        o("WAWebUserPrefsNuxPreferences").updateNuxSyncList([
          {
            nuxKey: String(o("WAWebNux").getBBCapDiscoveryNuxSyncKey(e)),
            acknowledged: !0,
            timestamp: o("WATimeUtils").unixTimeMs(),
          },
        ]),
        r("err")("debug enqueue failure")
      );
    }
    function f(e) {
      r("WAWebUserPrefsStore").setUser(u, e.length > 0 ? e : null);
    }
    ((l.acknowledgeDiscoveryKey = c),
      (l.retryPendingDiscoveryKeys = d),
      (l.getPendingKeys = m),
      (l.clearPendingKeys = p));
  },
  98,
);
