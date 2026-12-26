__d(
  "adsCreateRelayStore",
  [
    "AdsDataAtom",
    "AdsManagerRelayEnvironment",
    "FBLogger",
    "FluxReduceStore",
    "Laminar",
    "LoadObject",
    "RelayHooks",
    "adsCreateStoreThunkSelector",
    "clearTimeout",
    "gkx",
    "memoize",
    "memoizeByReference",
    "observeRuntimeType",
    "readQueryToNonNullableLoadObject",
    "relay-runtime",
    "relay-runtime/experimental",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 0,
      u = (function (t) {
        function n(n) {
          var o;
          return (
            r("observeRuntimeType")(
              n,
              "adsCreateRelayStore.RelaySelectorInternalStore.constructor.query",
            ),
            (o = t.call(this, e || (e = r("AdsDataAtom"))) || this),
            (o.$RelaySelectorInternalStore$p_1 = r(
              "AdsManagerRelayEnvironment",
            )),
            (o.$RelaySelectorInternalStore$p_3 = new Map()),
            (o.$RelaySelectorInternalStore$p_4 = new Map()),
            (o.$RelaySelectorInternalStore$p_7 = o),
            (o.get = function (e) {
              r("observeRuntimeType")(
                e,
                "adsCreateRelayStore.RelaySelectorInternalStore.get.input",
              );
              var t = o.$RelaySelectorInternalStore$p_9(e),
                n = o.$RelaySelectorInternalStore$p_3.get(t);
              if (n != null)
                return r("observeRuntimeType")(
                  n,
                  "adsCreateRelayStore.RelaySelectorInternalStore.get.return",
                );
              var a = r("gkx")("2166")
                ? o.$RelaySelectorInternalStore$p_10(e)
                : r("LoadObject").loading({ creatorModuleID: i.id });
              return (
                o.$RelaySelectorInternalStore$p_3.set(t, a),
                o.$RelaySelectorInternalStore$p_11(e),
                r("observeRuntimeType")(
                  a,
                  "adsCreateRelayStore.RelaySelectorInternalStore.get.return",
                )
              );
            }),
            (o.fluxGetSelector = r("memoize")(function () {
              return r("adsCreateStoreThunkSelector")(
                o.$RelaySelectorInternalStore$p_7,
                function (e) {
                  return o.$RelaySelectorInternalStore$p_7.get(e);
                },
              );
            })),
            (o.$RelaySelectorInternalStore$p_2 = n),
            (o.$RelaySelectorInternalStore$p_5 =
              o.$RelaySelectorInternalStore$p_8()),
            o
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.$RelaySelectorInternalStore$p_10 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "adsCreateRelayStore.RelaySelectorInternalStore.#readQueryFromStore.input",
              ),
              r("observeRuntimeType")(
                r("readQueryToNonNullableLoadObject")(
                  this.$RelaySelectorInternalStore$p_1,
                  this.$RelaySelectorInternalStore$p_2,
                  t,
                ),
                "adsCreateRelayStore.RelaySelectorInternalStore.#readQueryFromStore.return",
              )
            );
          }),
          (a.$RelaySelectorInternalStore$p_11 = function (t) {
            var e = this;
            r("observeRuntimeType")(
              t,
              "adsCreateRelayStore.RelaySelectorInternalStore.#fetchAndSubscribeToQuery.input",
            );
            var n = this.$RelaySelectorInternalStore$p_9(t),
              a = o("relay-runtime").createOperationDescriptor(
                o("relay-runtime").getRequest(
                  this.$RelaySelectorInternalStore$p_2,
                ),
                t,
              ),
              l = a.request.identifier;
            (this.$RelaySelectorInternalStore$p_4.has(l) ||
              this.$RelaySelectorInternalStore$p_4.set(
                l,
                this.$RelaySelectorInternalStore$p_1.retain(a),
              ),
              o("RelayHooks")
                .fetchQuery(
                  this.$RelaySelectorInternalStore$p_1,
                  this.$RelaySelectorInternalStore$p_2,
                  t,
                  { fetchPolicy: "store-or-network" },
                )
                .subscribe({
                  error: function (o) {
                    (r("observeRuntimeType")(
                      o,
                      "adsCreateRelayStore.RelaySelectorInternalStore.#fetchAndSubscribeToQuery.error.error",
                    ),
                      r("FBLogger")("relay_ads_manager")
                        .catching(o)
                        .warn(
                          "adsCreateRelayStore query %s failed",
                          e.$RelaySelectorInternalStore$p_2.params.name,
                        ),
                      e.$RelaySelectorInternalStore$p_12(n, o),
                      e.$RelaySelectorInternalStore$p_13());
                  },
                }),
              o("relay-runtime/experimental")
                .observeQuery(
                  this.$RelaySelectorInternalStore$p_1,
                  this.$RelaySelectorInternalStore$p_2,
                  t,
                )
                .subscribe({
                  next: function (o) {
                    e: {
                      var t = o;
                      if (
                        ((typeof t == "object" && t !== null) ||
                          typeof t == "function") &&
                        t.state === "ok"
                      ) {
                        var a = t;
                        e.$RelaySelectorInternalStore$p_14(n, a.value);
                        break e;
                      }
                      if (
                        ((typeof t == "object" && t !== null) ||
                          typeof t == "function") &&
                        t.state === "error"
                      ) {
                        var l = t;
                        e.$RelaySelectorInternalStore$p_12(n, l.error);
                        break e;
                      }
                      {
                        e.$RelaySelectorInternalStore$p_15(n) ||
                          e.$RelaySelectorInternalStore$p_3.set(
                            n,
                            r("LoadObject").loading({ creatorModuleID: i.id }),
                          );
                        break e;
                      }
                    }
                    e.$RelaySelectorInternalStore$p_13();
                  },
                  error: function (r) {
                    (e.$RelaySelectorInternalStore$p_12(n, r),
                      e.$RelaySelectorInternalStore$p_13());
                  },
                }));
          }),
          (a.$RelaySelectorInternalStore$p_13 = function () {
            var e = this;
            r("gkx")("8888")
              ? this.$RelaySelectorInternalStore$p_6 == null &&
                (this.$RelaySelectorInternalStore$p_6 = r("setTimeout")(
                  function () {
                    (e.$RelaySelectorInternalStore$p_16(),
                      e.$RelaySelectorInternalStore$p_17());
                  },
                  0,
                ))
              : this.$RelaySelectorInternalStore$p_17();
          }),
          (a.$RelaySelectorInternalStore$p_17 = function () {
            var t = this;
            (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
              t.$RelaySelectorInternalStore$p_18();
            });
          }),
          (a.$RelaySelectorInternalStore$p_18 = function () {
            this.$RelaySelectorInternalStore$p_5.dispatch({});
          }),
          (a.$RelaySelectorInternalStore$p_16 = function () {
            (r("clearTimeout")(this.$RelaySelectorInternalStore$p_6),
              (this.$RelaySelectorInternalStore$p_6 = null));
          }),
          (a.$RelaySelectorInternalStore$p_8 = function () {
            return r("observeRuntimeType")(
              o("Laminar").__createAction(
                function () {
                  return [];
                },
                function () {
                  return [];
                },
                "RelaySelectorStore_" +
                  this.$RelaySelectorInternalStore$p_2.params.name +
                  "_" +
                  s++,
                void 0,
                void 0,
                function (e) {
                  return function (n, r) {
                    e(n, r);
                  };
                },
              ),
              "adsCreateRelayStore.RelaySelectorInternalStore.#getDataUpdatedAction.return",
            );
          }),
          (a.$RelaySelectorInternalStore$p_9 = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "adsCreateRelayStore.RelaySelectorInternalStore.#serializeKey.key",
              ),
              r("observeRuntimeType")(
                JSON.stringify(t),
                "adsCreateRelayStore.RelaySelectorInternalStore.#serializeKey.return",
              )
            );
          }),
          (a.$RelaySelectorInternalStore$p_15 = function (t) {
            var e;
            return (
              r("observeRuntimeType")(
                t,
                "adsCreateRelayStore.RelaySelectorInternalStore.#hasCachedError.serializedKey",
              ),
              r("observeRuntimeType")(
                ((e = this.$RelaySelectorInternalStore$p_3.get(t)) == null
                  ? void 0
                  : e.hasError()) === !0,
                "adsCreateRelayStore.RelaySelectorInternalStore.#hasCachedError.return",
              )
            );
          }),
          (a.$RelaySelectorInternalStore$p_14 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "adsCreateRelayStore.RelaySelectorInternalStore.#saveDataToCache.serializedKey",
            ),
              r("observeRuntimeType")(
                n,
                "adsCreateRelayStore.RelaySelectorInternalStore.#saveDataToCache.data",
              ),
              this.$RelaySelectorInternalStore$p_3.set(
                t,
                r("LoadObject").withValue(n, { creatorModuleID: i.id }),
              ));
          }),
          (a.$RelaySelectorInternalStore$p_12 = function (t, n) {
            (r("observeRuntimeType")(
              t,
              "adsCreateRelayStore.RelaySelectorInternalStore.#saveErrorToCache.serializedKey",
            ),
              r("observeRuntimeType")(
                n,
                "adsCreateRelayStore.RelaySelectorInternalStore.#saveErrorToCache.error",
              ),
              this.$RelaySelectorInternalStore$p_3.set(
                t,
                r("LoadObject").withError(n, { creatorModuleID: i.id }),
              ));
          }),
          (a.getInitialState = function () {
            return {};
          }),
          (a.reduce = function (t, n) {
            var e;
            return (
              r("observeRuntimeType")(
                t,
                "adsCreateRelayStore.RelaySelectorInternalStore.reduce.state",
              ),
              r("observeRuntimeType")(
                n,
                "adsCreateRelayStore.RelaySelectorInternalStore.reduce.payload",
              ),
              ((e = n.action) == null ? void 0 : e.type) ===
              this.$RelaySelectorInternalStore$p_5.actionType
                ? r("observeRuntimeType")(
                    {},
                    "adsCreateRelayStore.RelaySelectorInternalStore.reduce.return",
                  )
                : r("observeRuntimeType")(
                    t,
                    "adsCreateRelayStore.RelaySelectorInternalStore.reduce.return",
                  )
            );
          }),
          n
        );
      })(r("FluxReduceStore"));
    u.__moduleID = i.id;
    var c = function (t) {
        r("observeRuntimeType")(
          t,
          "adsCreateRelayStore.adsCreateRelayStoreInternal.query",
        );
        var e = new u(t);
        return r("observeRuntimeType")(
          e,
          "adsCreateRelayStore.adsCreateRelayStoreInternal.return",
        );
      },
      d = r("memoizeByReference")(c);
    l.default = d;
  },
  98,
);
