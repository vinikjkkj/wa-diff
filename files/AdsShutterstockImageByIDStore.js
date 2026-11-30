__d(
  "AdsShutterstockImageByIDStore",
  [
    "AdsDataAtom",
    "AdsShutterstockImageByIDLoadErrorActionFlux",
    "AdsShutterstockImageByIDLoadStartActionFlux",
    "AdsShutterstockImageByIDLoadSuccessActionFlux",
    "AdsShutterstockImageByIDLoader",
    "FluxStore",
    "LoadObject",
    "ShutterstockImage",
    "adsCreateStoreThunkSelector",
    "setImmediate",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (t) {
        function n() {
          var n;
          return (
            (n = t.call(this, e || (e = r("AdsDataAtom"))) || this),
            (n.getSelector = r("adsCreateStoreThunkSelector")(n, function (e) {
              return n.get(e);
            })),
            (n.$AdsShutterstockImageByIDStoreClass$p_3 = function (e) {
              var t = e.shutterstockImageID;
              return n.$AdsShutterstockImageByIDStoreClass$p_10(
                t,
                function (e) {
                  ((e.loadObject = e.loadObject.loading()),
                    (e.scheduledLoad = !1));
                },
              );
            }),
            (n.$AdsShutterstockImageByIDStoreClass$p_4 = function (e) {
              var t = e.result,
                o = e.shutterstockImageID;
              return n.$AdsShutterstockImageByIDStoreClass$p_10(
                o,
                function (e) {
                  e.loadObject = e.loadObject
                    .setValue(new (r("ShutterstockImage"))(t))
                    .done();
                },
              );
            }),
            (n.$AdsShutterstockImageByIDStoreClass$p_5 = function (e) {
              var t = e.error,
                r = e.shutterstockImageID;
              return n.$AdsShutterstockImageByIDStoreClass$p_10(
                r,
                function (e) {
                  e.loadObject = e.loadObject.setError(t).done();
                },
              );
            }),
            (n.$AdsShutterstockImageByIDStoreClass$p_1 = new Map()),
            (n.$AdsShutterstockImageByIDStoreClass$p_2 = new Map()),
            n.$AdsShutterstockImageByIDStoreClass$p_2.set(
              o("AdsShutterstockImageByIDLoadStartActionFlux").actionType,
              n.$AdsShutterstockImageByIDStoreClass$p_3,
            ),
            n.$AdsShutterstockImageByIDStoreClass$p_2.set(
              o("AdsShutterstockImageByIDLoadSuccessActionFlux").actionType,
              n.$AdsShutterstockImageByIDStoreClass$p_4,
            ),
            n.$AdsShutterstockImageByIDStoreClass$p_2.set(
              o("AdsShutterstockImageByIDLoadErrorActionFlux").actionType,
              n.$AdsShutterstockImageByIDStoreClass$p_5,
            ),
            n
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.$AdsShutterstockImageByIDStoreClass$p_6 = function () {
            return {
              accessed: !1,
              legacyCallbacks: [],
              loadObject: r("LoadObject").empty({ creatorModuleID: i.id }),
              scheduledLoad: !1,
            };
          }),
          (a.$AdsShutterstockImageByIDStoreClass$p_7 = function (t) {
            return this.$AdsShutterstockImageByIDStoreClass$p_1.get(t);
          }),
          (a.$AdsShutterstockImageByIDStoreClass$p_8 = function (t) {
            var e = this.$AdsShutterstockImageByIDStoreClass$p_7(t);
            return (
              e ||
                ((e = this.$AdsShutterstockImageByIDStoreClass$p_6()),
                this.$AdsShutterstockImageByIDStoreClass$p_1.set(t, e)),
              e
            );
          }),
          (a.$AdsShutterstockImageByIDStoreClass$p_9 = function (t) {
            var e = this.$AdsShutterstockImageByIDStoreClass$p_8(t);
            return ((e.accessed = !0), e);
          }),
          (a.get = function (t) {
            var e = this.$AdsShutterstockImageByIDStoreClass$p_9(t),
              n = e.loadObject;
            return (
              !n.hasValue() &&
                !n.hasError() &&
                !n.hasOperation() &&
                !e.scheduledLoad &&
                ((e.scheduledLoad = !0),
                o("AdsShutterstockImageByIDLoader").loadImageByID(t)),
              n
            );
          }),
          (a.getCached = function (t) {
            return this.$AdsShutterstockImageByIDStoreClass$p_9(t).loadObject;
          }),
          (a.__getActionTypes = function () {
            return [
              o("AdsShutterstockImageByIDLoadErrorActionFlux").actionType,
              o("AdsShutterstockImageByIDLoadStartActionFlux").actionType,
              o("AdsShutterstockImageByIDLoadSuccessActionFlux").actionType,
            ];
          }),
          (a.__onDispatch = function (t) {
            var e = t.action,
              n = this.$AdsShutterstockImageByIDStoreClass$p_2.get(e.type);
            if (n) {
              var r = n.call(this, e);
              r && this.__emitChange();
            }
          }),
          (a.$AdsShutterstockImageByIDStoreClass$p_10 = function (t, n) {
            var e = this,
              r = this.$AdsShutterstockImageByIDStoreClass$p_8(t),
              o = r.accessed,
              a = r.loadObject;
            n(r);
            var i = r.loadObject;
            return (
              (i.hasValue() || i.hasError()) &&
                (r.legacyCallbacks.forEach(function (t) {
                  return e.$AdsShutterstockImageByIDStoreClass$p_11(t, i);
                }),
                (r.legacyCallbacks = [])),
              o && i !== a
            );
          }),
          (a.$AdsShutterstockImageByIDStoreClass$p_11 = function (t, n) {
            r("setImmediate")(function () {
              return t(n);
            });
          }),
          (a.addLegacyCallback_DONT_USE_IN_NEW_CODE = function (t, n) {
            var e = this.$AdsShutterstockImageByIDStoreClass$p_9(t),
              r = e.loadObject;
            r.hasValue() || r.hasError()
              ? this.$AdsShutterstockImageByIDStoreClass$p_11(n, r)
              : (e.legacyCallbacks.push(n), this.get(t));
          }),
          n
        );
      })(r("FluxStore"));
    s.__moduleID = i.id;
    var u = new s(),
      c = u;
    l.default = c;
  },
  98,
);
