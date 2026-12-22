__d(
  "WAWebLaunchSocketUtils",
  [
    "WAComms",
    "WAGzip",
    "WAWebAppCommsCloseReason",
    "WAWebCommsConfig",
    "WAWebCommsHandleStanza",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      t === void 0 && (t = !0);
      var n = o("WAComms").startComms(
        function (e, t, o) {
          return r("WAWebCommsHandleStanza")(e, t, o, n);
        },
        e,
        function (e) {
          return Promise.resolve(o("WAGzip").inflate(e));
        },
        t,
      );
      return n;
    }
    function s() {
      (o("WAComms").stopComms(
        o("WAWebAppCommsCloseReason").AppCommsCloseReason.RefreshQr,
      ),
        u());
    }
    async function u() {
      var t = o("WAWebCommsConfig").getCommsConfig(void 0);
      return (
        e(t),
        await o("WAComms").waitForConnection(),
        o("WAComms").startHandlingRequests()
      );
    }
    ((l.startCommsWithLocalStanzaHandler = e),
      (l.refreshQR = s),
      (l.startCommsAndHandleRequests = u));
  },
  98,
);
