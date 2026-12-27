__d(
  "AdsLazyContainer",
  [
    "AdsErrorBoundary.react",
    "AdsProgressDialog.react",
    "CometPlaceholder.react",
    "CometSSRInitData",
    "CometSSRRenderingStateHooks",
    "FluxContainer",
    "LoadingMarkerArea.react",
    "lazyLoadComponent",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.loader,
        n = e.placeholderComponent,
        a = e.shouldPreload,
        l = e.shouldShow,
        u = e.stores,
        c = r("lazyLoadComponent")(t),
        d = (function (e) {
          function o() {
            for (
              var t, n = arguments.length, r = new Array(n), a = 0;
              a < n;
              a++
            )
              r[a] = arguments[a];
            return (
              (t = e.call.apply(e, [this].concat(r)) || this),
              (t.state = o.calculateState()),
              babelHelpers.assertThisInitialized(t) ||
                babelHelpers.assertThisInitialized(t)
            );
          }
          (babelHelpers.inheritsLoose(o, e),
            (o.calculateState = function () {
              var e = l();
              return { shouldLoad: e || !!(a && a()), shouldShow: e };
            }),
            (o.getStores = function () {
              return u;
            }));
          var d = o.prototype;
          return (
            (d.render = function () {
              if (!this.state.shouldLoad) return null;
              var e = n;
              return s.jsx(r("AdsErrorBoundary.react"), {
                moduleName: t.getModuleId(),
                children: s.jsx(r("LoadingMarkerArea.react"), {
                  name: "AdsLazyContainer:" + t.getModuleId(),
                  owner: "ads_front_end_infra",
                  children: s.jsx(r("CometPlaceholder.react"), {
                    fallback:
                      this.state.shouldShow && e != null ? s.jsx(e, {}) : null,
                    name: i.id,
                    children: s.jsx(c, babelHelpers.extends({}, this.props)),
                  }),
                }),
              });
            }),
            o
          );
        })(s.PureComponent),
        m = r("FluxContainer").create(d);
      m.displayName = "LazyContainer(" + t.getModuleId() + ")";
      function p(e) {
        var t = o("CometSSRRenderingStateHooks").useIsClientRendering();
        return o("CometSSRInitData").isDocumentServerRendered() && !t
          ? null
          : s.jsx(m, babelHelpers.extends({}, e));
      }
      return ((p.displayName = p.name + " [from " + i.id + "]"), p);
    }
    function c(e) {
      return u({
        loader: e.loader,
        shouldPreload: e.shouldPreload,
        shouldShow: e.shouldShow,
        stores: e.stores,
        placeholderComponent: function () {
          return s.jsx(r("AdsProgressDialog.react"), { shown: !0 });
        },
      });
    }
    ((l.create = u), (l.createForDialog = c));
  },
  98,
);
