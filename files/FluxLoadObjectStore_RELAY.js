__d(
  "FluxLoadObjectStore_RELAY",
  [
    "invariant",
    "AdsManagerRelayEnvironment",
    "FBLogger",
    "FluxReduceStore",
    "Laminar",
    "LoadObject",
    "clearImmediate",
    "clearTimeout",
    "immutable",
    "relay-runtime",
    "relay-runtime/util/recycleNodesInto",
    "setImmediate",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 0,
      u = new Set();
    function c(t) {
      for (var n = t; u.has(n); ) n = "" + t + e++;
      return (u.add(n), n);
    }
    function d(e, t, n) {
      for (var r = Object.getPrototypeOf(e); r != null && r !== t; ) {
        if (Object.getOwnPropertyDescriptor(r, n) != null) return !0;
        r = Object.getPrototypeOf(r);
      }
      return !1;
    }
    var m = "FluxLoadObjectStore_RELAY.DATA_UPDATED.",
      p = (function (e) {
        function t(n, a, i, l) {
          var u;
          ((u = e.call(this, n) || this),
            (u.$FluxLoadObjectStore_RELAY$p_6 = new Map()),
            (u.$FluxLoadObjectStore_RELAY$p_12 = function () {
              (r("clearTimeout")(u.$FluxLoadObjectStore_RELAY$p_9),
                (u.$FluxLoadObjectStore_RELAY$p_9 = void 0),
                u.__dispatchDataUpdatedAction());
            }),
            (u.$FluxLoadObjectStore_RELAY$p_14 = function () {
              var e = u.$FluxLoadObjectStore_RELAY$p_1;
              ((u.$FluxLoadObjectStore_RELAY$p_1 = r("immutable").OrderedSet()),
                r("clearImmediate")(u.$FluxLoadObjectStore_RELAY$p_2),
                (u.$FluxLoadObjectStore_RELAY$p_2 = void 0),
                u.__startLoading(e),
                u.__doLoadAllImpl(e));
            }),
            (u.$FluxLoadObjectStore_RELAY$p_8 = l),
            (u.$FluxLoadObjectStore_RELAY$p_11 = c(
              i || u.__moduleID || u.getDispatchToken(),
            )),
            (u.$FluxLoadObjectStore_RELAY$p_7 = u.getDataUpdatedAction(i)),
            (u.__environment = a != null ? a : r("AdsManagerRelayEnvironment")),
            (u.$FluxLoadObjectStore_RELAY$p_1 = r("immutable").OrderedSet()),
            (u.$FluxLoadObjectStore_RELAY$p_10 = new Set()),
            (u.$FluxLoadObjectStore_RELAY$p_3 = new Map()),
            (u.$FluxLoadObjectStore_RELAY$p_4 = new Map()),
            d(u, t.prototype, "__load") ||
              d(u, t.prototype, "__loadAll") ||
              s(0, 88624, u.$FluxLoadObjectStore_RELAY$p_11),
            (u.$FluxLoadObjectStore_RELAY$p_5 = u.__getChunkSize()),
            u.$FluxLoadObjectStore_RELAY$p_5 != null &&
              u.$FluxLoadObjectStore_RELAY$p_5 <= 0 &&
              (u.$FluxLoadObjectStore_RELAY$p_5 = void 0));
          var m = u.__getQuery(),
            p = u.__getVariables(),
            _ = o("relay-runtime").createOperationDescriptor(
              o("relay-runtime").getRequest(m),
              p,
            ),
            f = u.__environment.lookup(_.fragment);
          return (
            u.__environment.subscribe(f, function (e) {
              for (var t of u.$FluxLoadObjectStore_RELAY$p_4) {
                var n = t[0],
                  r = t[1];
                r.dirty = !0;
              }
              u.__queueNotify();
            }),
            u.__environment.retain(_),
            u
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__load = function (t) {
            this.__loadAll(r("immutable").List([t]));
          }),
          (n.__loadAll = function (t, n) {
            for (var e of t) this.__load(e);
          }),
          (n.getInitialState = function () {
            return {};
          }),
          (n.getDataUpdatedAction = function (t) {
            return (
              this.$FluxLoadObjectStore_RELAY$p_7 ||
                (this.$FluxLoadObjectStore_RELAY$p_7 = o(
                  "Laminar",
                ).__createAction(
                  function () {
                    return [];
                  },
                  function () {
                    return [];
                  },
                  m + c(t || this.__moduleID || this.getDispatchToken()),
                  void 0,
                  void 0,
                  this.$FluxLoadObjectStore_RELAY$p_8,
                )),
              this.$FluxLoadObjectStore_RELAY$p_7
            );
          }),
          (n.__reduceForDispatch = function (t, n) {
            var e = typeof n == "object" ? n : null,
              r = e == null ? void 0 : e.action;
            return typeof r == "object" &&
              (r == null ? void 0 : r.type) ===
                this.$FluxLoadObjectStore_RELAY$p_7.actionType
              ? {}
              : this.reduce(t, n);
          }),
          (n.__queueNotify = function () {
            this.$FluxLoadObjectStore_RELAY$p_9 == null &&
              (this.$FluxLoadObjectStore_RELAY$p_9 = r("setTimeout")(
                this.$FluxLoadObjectStore_RELAY$p_12,
                0,
              ));
          }),
          (n.__getChunkSize = function () {}),
          (n.__eagerLoadAll = function () {
            return !1;
          }),
          (n.getRelayEnvironment = function () {
            return this.__environment;
          }),
          (n.__dispatchDataUpdatedAction = function () {
            this.$FluxLoadObjectStore_RELAY$p_7.dispatch({});
          }),
          (n.__handleErrors = function (t, n) {
            var e = this;
            (t.forEach(function (t) {
              return e.$FluxLoadObjectStore_RELAY$p_3.set(
                t,
                r("LoadObject").withError(n, { creatorModuleID: i.id }),
              );
            }),
              this.__dispatchDataUpdatedAction());
          }),
          (n.__clearErrors = function () {
            this.$FluxLoadObjectStore_RELAY$p_3.clear();
          }),
          (n.__deleteError = function (t) {
            this.$FluxLoadObjectStore_RELAY$p_3.delete(t);
          }),
          (n.__isKeyPendingLoad = function (t) {
            return this.$FluxLoadObjectStore_RELAY$p_1.has(t);
          }),
          (n.__serializeKey = function (t) {
            return t;
          }),
          (n.__emitChange = function () {
            this.__changed || (this.__changed = !0);
          }),
          (n.__isKeyLoaded = function (t) {
            var e = this.__serializeKey(t);
            return this.$FluxLoadObjectStore_RELAY$p_10.has(e);
          }),
          (n.__clearLoadedKeys = function () {
            this.$FluxLoadObjectStore_RELAY$p_10.clear();
          }),
          (n.get = function (t) {
            var e = this.__isKeyLoaded(t);
            if (!e) {
              var n = this.__getCachedInternal(t);
              n.hasError() &&
                r("FBLogger")("relay_ads_manager").warn(
                  "Not loaded key has an error",
                );
              var o = r("immutable").List.of(t);
              this.__queueLoadAll(o);
            }
            return this.__getCachedInternal(t);
          }),
          (n.$FluxLoadObjectStore_RELAY$p_13 = function (t, n) {
            var e = this.__getCachedFromRelayStore(t),
              o;
            if (n != null && n.dirty) {
              var a = n.data;
              o = r("relay-runtime/util/recycleNodesInto")(a, e);
            } else o = e;
            return (
              this.$FluxLoadObjectStore_RELAY$p_4.set(t, {
                data: o,
                dirty: !1,
              }),
              o
            );
          }),
          (n.__getCachedInternal = function (t) {
            return this.getCached(t);
          }),
          (n.getCached = function (t) {
            var e = this.$FluxLoadObjectStore_RELAY$p_3.get(t);
            if (e != null) return e;
            var n = this.$FluxLoadObjectStore_RELAY$p_4.get(t);
            if (n != null && !n.dirty) return n.data;
            var o = this.__isKeyLoaded(t);
            return o
              ? this.$FluxLoadObjectStore_RELAY$p_13(t, n)
              : r("LoadObject").empty({ creatorModuleID: i.id });
          }),
          (n.markAsDirty = function (t) {
            var e = this.$FluxLoadObjectStore_RELAY$p_4.get(t);
            e != null && (e.dirty = !0);
          }),
          (n.setLoadedKeys_FOR_TEST_ONLY = function (t) {
            var e = this;
            this.$FluxLoadObjectStore_RELAY$p_10 = new Set(
              Array.from(t).map(function (t) {
                return e.__serializeKey(t);
              }),
            );
          }),
          (n.getAll = function (t, n) {
            var e = this;
            return this.__getAllInternal(
              t,
              n,
              function (t) {
                return e.__getCachedInternal(t);
              },
              "getAll",
            );
          }),
          (n.__getAllInternal = function (t, n, o, a) {
            var e = Array.from(t).filter(function (e) {
              return o(e).isEmpty();
            });
            if (e.length > 0) {
              var i = r("immutable").List(e);
              this.__queueLoadAll(i);
            }
            return this.__getAllCachedInternal(t, n, o, a);
          }),
          (n.getAllCached = function (t, n) {
            var e = this;
            return this.__getAllCachedInternal(
              t,
              n,
              function (t) {
                return e.__getCachedInternal(t);
              },
              "getAll",
            );
          }),
          (n.__getAllCachedInternal = function (t, n, o, a) {
            var e = new Set(t),
              i =
                n ||
                this.$FluxLoadObjectStore_RELAY$p_6.get(a) ||
                r("immutable").Map(),
              l = i.withMutations(function (t) {
                for (var n of i.keys()) e.has(n) || t.delete(n);
                for (var r of e) t.set(r, o(r));
              });
            return (this.$FluxLoadObjectStore_RELAY$p_6.set(a, l), l);
          }),
          (n.__queueLoadAll = function (t) {
            (this.$FluxLoadObjectStore_RELAY$p_2 ||
              (this.$FluxLoadObjectStore_RELAY$p_2 = r("setImmediate")(
                this.$FluxLoadObjectStore_RELAY$p_14,
              )),
              (this.$FluxLoadObjectStore_RELAY$p_1 =
                this.$FluxLoadObjectStore_RELAY$p_1.union(t)),
              this.__eagerLoadAll() &&
                this.$FluxLoadObjectStore_RELAY$p_5 != null &&
                this.$FluxLoadObjectStore_RELAY$p_1.size >=
                  this.$FluxLoadObjectStore_RELAY$p_5 &&
                this.$FluxLoadObjectStore_RELAY$p_14());
          }),
          (n.__doLoadAllImpl = function (t, n) {
            n === void 0 && (n = !1);
            var e = this.$FluxLoadObjectStore_RELAY$p_5;
            for (var r of t) {
              var o = this.__serializeKey(r);
              this.$FluxLoadObjectStore_RELAY$p_10.add(o);
            }
            if ((this.__updateSoreToShowLoadingState(t), e)) {
              var a = [];
              for (var i of t)
                (a.push(i), a.length >= e && (this.__loadAll(a, n), (a = [])));
              a.length > 0 && this.__loadAll(a, n);
            } else this.__loadAll(t, n);
          }),
          (n.__startLoading = function (t) {}),
          (n.__updateSoreToShowLoadingState = function (t) {}),
          t
        );
      })(r("FluxReduceStore"));
    ((p.__moduleID = i.id), (l.default = p));
  },
  98,
);
