__d(
  "AdsFluxHooks",
  [
    "invariant",
    "AdsFluxCurrentContainer",
    "FBLogger",
    "FluxContainerSubscriptions",
    "Laminar",
    "LoadObject",
    "adsCreateSelector",
    "adsSelectorDisposal",
    "deepEquals",
    "err",
    "gkx",
    "qex",
    "react",
    "shallowEqual",
    "useLoadObjectLoadingStateLogger",
    "useSubscriptionValue",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = e,
      d = c.useCallback,
      m = c.useEffect,
      p = c.useMemo,
      _ = c.useReducer,
      f = "adsFluxContainer(unknown)",
      g = r("err")("global_bail_out_of_set_state"),
      h = new Set();
    function y(e, t, n) {
      var a,
        i = C(),
        l = d(
          function () {
            if (o("AdsFluxCurrentContainer").getCurrentContainer() == null)
              throw g;
            return e(t);
          },
          [e, t],
        ),
        s = d(
          function (t) {
            var o = e.getStores(n),
              a = new (r("FluxContainerSubscriptions"))(i);
            return (
              o.length > 0 && a.setStores(o),
              a.addListener(t),
              function () {
                return a.reset();
              }
            );
          },
          [i, e, n],
        ),
        u = r("useSubscriptionValue")({
          getCurrentValue: l,
          subscribe: s,
          containerName: r("gkx")("10400") ? i : void 0,
        });
      if (
        (r("useLoadObjectLoadingStateLogger")(
          u,
          (a = e.name) != null ? a : "unknown",
          i,
        ),
        u instanceof r("LoadObject") && u.isLoading() && e.name != null)
      ) {
        var c = i + ":" + e.name;
        r("gkx")("25274") &&
          !h.has(c) &&
          (r("FBLogger")("ads_flux_hooks").info("LoadingLoadObject: %s", c),
          h.add(c));
      }
      return u;
    }
    function C() {
      var e = o("AdsFluxCurrentContainer").getCurrentContainer();
      return e != null ? e : f;
    }
    function b(e, t, n) {
      var r = babelHelpers.extends({}, n, { isFluxContainer: !0 }),
        a = o("Laminar").laminarContainer(e, t, r);
      return a;
    }
    function v(e, t, n) {
      var a = p(
        function () {
          var t;
          return r("adsCreateSelector")(
            [e],
            function (n) {
              return ((t == null || !r("shallowEqual")(t, n)) && (t = n), t);
            },
            { name: i.id + ".useSelectorShallowEqual." + e.name },
          );
        },
        [e],
      );
      return (
        m(
          function () {
            return function () {
              r("qex")._("2046") === !0 &&
                o("adsSelectorDisposal").disposeAdsSelector(a);
            };
          },
          [a],
        ),
        y(a, t, n)
      );
    }
    function S(e, t, n) {
      var r = y(e, t, n),
        o = _(R, r),
        a = o[0],
        i = o[1];
      return (
        m(
          function () {
            i(r);
          },
          [r],
        ),
        a
      );
    }
    function R(e, t) {
      return r("deepEquals")(e, t) ? e : t;
    }
    ((l.useAdsSelector = y),
      (l.adsFluxContainer = b),
      (l.useSelectorShallowEqual = v),
      (l.useSelectorDeepEqual = S));
  },
  98,
);
