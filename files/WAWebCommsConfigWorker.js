__d(
  "WAWebCommsConfigWorker",
  [
    "Promise",
    "WAWebBackendWorkerRegistrationState",
    "WAWebCommsConfigBase",
    "WAWebCommsSendPing",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, r) {
      var a = null,
        i = o("WAWebCommsConfigBase").createGetCommsConfig({
          getRoutingInfo: function () {
            var e =
              a != null
                ? a
                : t.sendAndReceive(
                    "mainthread_comms",
                    "getRoutingInfo",
                    void 0,
                  );
            return ((a = null), e);
          },
          isRegistered: o("WAWebBackendWorkerRegistrationState").isRegistered,
          onClockSkewUpdate: function (n) {
            (o("WAWebCommsSendPing").updateClockSkew(n),
              t.fireAndForget("mainthread_clockSkew", "setClockSkew", {
                newClockSkew: n,
              }));
          },
          storageReady: r,
        });
      return function (t, r) {
        return ((a = (e || (e = n("Promise"))).resolve(r)), i(t));
      };
    }
    l.createGetCommsConfigWorker = s;
  },
  98,
);
