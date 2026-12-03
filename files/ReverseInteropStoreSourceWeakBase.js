__d(
  "ReverseInteropStoreSourceWeakBase",
  [
    "ReverseInteropStoreSourceBase",
    "observeRuntimeType",
    "relay-runtime/store/RelayStoreUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t) {
        var n;
        return (
          r("observeRuntimeType")(
            t,
            "ReverseInteropStoreSourceWeakBase.constructor.rootField",
          ),
          (n = e.call(this) || this),
          (n.$ReverseInteropStoreSourceWeakBase$p_1 =
            o("relay-runtime/store/RelayStoreUtils").ROOT_ID + ":" + t),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.__serializeKey = function (t) {
          return (
            r("observeRuntimeType")(
              t,
              "ReverseInteropStoreSourceWeakBase.__serializeKey.key",
            ),
            r("observeRuntimeType")(
              JSON.stringify(this.__getGQLParams(t)),
              "ReverseInteropStoreSourceWeakBase.__serializeKey.return",
            )
          );
        }),
        (n.getRelayId = function (t) {
          r("observeRuntimeType")(
            t,
            "ReverseInteropStoreSourceWeakBase.getRelayId.key",
          );
          var e = this.__getGQLParams(t),
            n = o("relay-runtime/store/RelayStoreUtils").getStableStorageKey(
              this.$ReverseInteropStoreSourceWeakBase$p_1,
              e,
            );
          return r("observeRuntimeType")(
            n,
            "ReverseInteropStoreSourceWeakBase.getRelayId.return",
          );
        }),
        t
      );
    })(r("ReverseInteropStoreSourceBase"));
    l.default = e;
  },
  98,
);
