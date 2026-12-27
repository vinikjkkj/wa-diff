__d(
  "cometCreateMultiActorEnvironmentConfig",
  [
    "CometFeedCacheOperationLogging",
    "CometMissingFieldHandlers",
    "CometRelayActorEnvironmentKeys.entrypointutils",
    "CometRootInitServerFlag",
    "LSRelayEnvironmentConfig",
    "RelayAPIConfig",
    "RelayFBOperationLoader",
    "RelayFieldLogger",
    "cometHandlerProvider",
    "cr:1467370",
    "createCometRelayEnvironmentConfig",
    "createCometStore",
    "gkx",
    "relay-runtime",
    "relayFBGetDataID",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e == null ? void 0 : e.keyConfig;
      return t instanceof
        o("CometRelayActorEnvironmentKeys.entrypointutils")
          .CometRelayActorEnvironmentKeyConfigOption
        ? t.config
        : null;
    }
    function s(t) {
      var a = t.actorEnvironmentKey,
        i = t.graphURI,
        l = t.options,
        s =
          a == null &&
          r("CometFeedCacheOperationLogging") != null &&
          !o("CometRootInitServerFlag").isServerEnvironment() &&
          !r("gkx")("20836"),
        u = null,
        c = a == null ? null : e(l),
        d = o(
          "createCometRelayEnvironmentConfig",
        ).createCometEnvironmentLogFn(),
        m = c == null ? void 0 : c.log,
        p =
          m == null
            ? d
            : function (e) {
                (d(e), m(e));
              },
        _ = c == null ? void 0 : c.getDataID,
        f =
          _ == null
            ? r("relayFBGetDataID")
            : function (e, t) {
                return _(e, t, r("relayFBGetDataID"));
              };
      return {
        createConfigNameForActor: function (t) {
          return (
            o(
              "createCometRelayEnvironmentConfig",
            ).createCometEnvironmentConfigName(String(t), a) + " (Multi Actor)"
          );
        },
        createNetworkForActor: function (t) {
          var e,
            n = String(t),
            r = o("createCometRelayEnvironmentConfig").createCometNetwork(n, i);
          return (e =
            c == null || c.wrapNetwork == null
              ? void 0
              : c.wrapNetwork(r, n, o("relay-runtime").Observable)) != null
            ? e
            : r;
        },
        createStoreForActor: function (t) {
          var e = r("createCometStore")(p, { getDataID: f });
          return (
            s &&
              u == null &&
              String(t) === r("RelayAPIConfig").actorID &&
              (u =
                r("CometFeedCacheOperationLogging") == null
                  ? void 0
                  : r("CometFeedCacheOperationLogging").wrapHandlerProvider(
                      e,
                      r("cometHandlerProvider"),
                    )),
            e
          );
        },
        getDataID: f,
        handlerProvider: s
          ? function (e) {
              return (u != null ? u : r("cometHandlerProvider"))(e);
            }
          : r("cometHandlerProvider"),
        isServer: o("CometRootInitServerFlag").isServerEnvironment(),
        logFn: p,
        missingFieldHandlers: r("CometMissingFieldHandlers"),
        normalizeResponse: o("LSRelayEnvironmentConfig").normalizeResponse,
        operationLoader: r("RelayFBOperationLoader"),
        relayFieldLogger: o("RelayFieldLogger").create(),
        scheduler: n("cr:1467370"),
      };
    }
    l.default = s;
  },
  98,
);
