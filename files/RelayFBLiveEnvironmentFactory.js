__d(
  "RelayFBLiveEnvironmentFactory",
  [
    "ErrorGuard",
    "RelayFBHandlerProvider",
    "RelayFBOperationLoader",
    "RelayModern",
    "cr:1121434",
    "getRelayFBMissingFieldHandlers",
    "liveQueryFetch",
    "liveQueryFetchWithWWWInitial",
    "relay-runtime",
    "relayFBGetDataID",
    "resolveImmediate",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Map(),
      u = 0;
    function c(e) {
      var t = ++u;
      return (
        s.set(t, e),
        function () {
          s.delete(t);
        }
      );
    }
    function d(t, n, o) {
      var a = Object.freeze({ actorEnvironmentKey: o, actorID: n });
      return function (n) {
        try {
          t == null || t(n);
        } finally {
          var o = function (o) {
            (e || (e = r("ErrorGuard"))).applyWithGuard(
              function () {
                return o(n, a);
              },
              null,
              [],
              { name: "RelayFBLiveEnvironmentFactory:log" },
            );
          };
          for (var i of Array.from(s.values())) o(i);
        }
      };
    }
    var m = o("RelayModern").createEnvironmentFactory(function (e, t) {
        return {
          configName: "RelayFBLiveEnvironment",
          networkConfig: {
            liveQueryFetchFn: r("liveQueryFetch"),
            liveQueryFetchWithWWWInitialFn: r("liveQueryFetchWithWWWInitial"),
          },
          handlerProvider: r("RelayFBHandlerProvider"),
          log: d(n("cr:1121434") != null ? n("cr:1121434")() : null, e, t),
          operationLoader: r("RelayFBOperationLoader"),
          store: new (o("relay-runtime").Store)(
            new (o("relay-runtime").RecordSource)(),
            {
              getDataID: r("relayFBGetDataID"),
              gcReleaseBufferSize: 10,
              gcScheduler: r("resolveImmediate"),
              operationLoader: r("RelayFBOperationLoader"),
            },
          ),
          missingFieldHandlers: r("getRelayFBMissingFieldHandlers")(),
          getDataID: r("relayFBGetDataID"),
          actorID: e,
        };
      }),
      p = {
        addLogListener: c,
        commitLocalUpdateForEachEnvironment: function (t) {
          return m.commitLocalUpdateForEachEnvironment(t);
        },
        createLogFn: d,
        getForActorID: function (t, n, r) {
          return m.getForActorID(t, n, r);
        },
      },
      _ = p;
    l.default = _;
  },
  98,
);
