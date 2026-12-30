__d(
  "LaminarProvider",
  [
    "invariant",
    "AdsDataAtomShared",
    "AdsDataPluginsInternalUtils",
    "FluxReduceStore",
    "Laminar",
    "filterNulls",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      var n = (function (n) {
        function o() {
          for (var e, r = arguments.length, o = new Array(r), a = 0; a < r; a++)
            o[a] = arguments[a];
          return (
            (e = n.call.apply(n, [this].concat(o)) || this),
            (e.__moduleID = t),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(o, n);
        var a = o.prototype;
        return (
          (a.addListener = function (n) {
            return r("AdsDataAtomShared").addListener(e.provider, n);
          }),
          (a.__registerDispatcherCallback = function () {}),
          (a.getInitialState = function () {
            return e.getInitialState();
          }),
          (a.reduce = function () {
            s(0, 5462);
          }),
          (a.hasChanged = function () {
            return r("AdsDataAtomShared").hasChangedInDispatchCycle(e.provider);
          }),
          (a.getState = function () {
            return e.select(r("AdsDataAtomShared").getAlteredState());
          }),
          (a.getDispatchToken = function () {
            return e.provider;
          }),
          (a.__setState = function (n) {
            r("AdsDataAtomShared").__laminarAlteredState[t] = n;
          }),
          o
        );
      })(r("FluxReduceStore"));
      return ((n.__moduleID = i.id), new n(r("AdsDataAtomShared")));
    }
    function u(t, n, a, i, l) {
      var u = t.initialState,
        c = t.legacyFluxReduce,
        d = null,
        m = function (t) {
          (d != null || s(0, 5463), d.dispatch({ reducer: t }));
        },
        p = o("AdsDataPluginsInternalUtils").memoize(function () {
          return typeof u == "function" ? u(m) : u;
        }),
        _ = function (t) {
          if (!t) {
            var e = new Error(
              "'state' must be present. If 'state' is 'undefined' make sure\n       you passed the altered state to the selector function. Example:\n         AdsExampleSelector(\n           AdsDataAtom.getAlteredState(),\n         );",
            );
            throw (e.stack, e);
          }
          return Object.prototype.hasOwnProperty.call(t, n) ? t[n] : p();
        },
        f = function () {
          return _(r("AdsDataAtomShared").getAlteredState());
        },
        g = o("AdsDataPluginsInternalUtils").memoize(function () {
          return e(C, n);
        }),
        h = o("AdsDataPluginsInternalUtils").memoize(function () {
          return (
            (f.getStores = o("AdsDataPluginsInternalUtils").memoize(
              function () {
                return [g()];
              },
            )),
            (f.isGetStoresStatic = !0),
            (f.isGetStoresPure = !0),
            (f.rawSelectFn = f),
            f
          );
        }),
        y = a != null ? r("filterNulls")(a()) : [],
        C = Object.assign(f, {
          providers: [n],
          provider: n,
          select: _,
          getInitialState: p,
          shouldLegacyFluxReduceOnly: !!t.shouldLegacyFluxReduceOnly,
          toFluxStore: g,
          toFluxSelector: h,
          triggerReducers: y,
          registries: i == null ? [] : i,
        });
      return (
        (d = o("Laminar").__createAction(
          function () {
            return [
              o("Laminar").__createReducer(
                {
                  reduce: function (t, n) {
                    return n.reducer(t);
                  },
                },
                C,
                {},
                n + "SetStateReducer",
              ),
            ];
          },
          function () {
            return [];
          },
          n + "SetStateAction",
          void 0,
          void 0,
          l,
        )),
        c &&
          r("AdsDataAtomShared").laminarRegisterLegacyFluxReducer(
            o("Laminar").__createLegacyReducer(
              { reduce: c },
              C,
              {},
              n + "LegacyFluxReducer",
            ),
          ),
        C
      );
    }
    l.create = u;
  },
  98,
);
