__d(
  "WAWebPushBridgeApi",
  ["WAWebBackgroundSyncAction", "WAWebSubscribePushManagerAction"],
  function (t, n, r, o, a, i, l) {
    var e = {
      updatePeriodicBackgroundSyncRegistration: function (t) {
        var e = t.forceUnregister;
        o("WAWebBackgroundSyncAction").updatePeriodicBackgroundSyncRegistration(
          e,
        );
      },
      updatePushManager: function (t) {
        var e = t.afterPairing;
        o("WAWebSubscribePushManagerAction").updatePushManager({
          afterPairing: e,
        });
      },
    };
    l.PushBridgeApi = e;
  },
  98,
);
