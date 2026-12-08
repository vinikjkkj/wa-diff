__d(
  "WAWebHatchConnectionsFlowLoadable",
  [
    "JSResourceForInteraction",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchLoadingDrawer.react",
    "WAWebLazyLoadedRetriable",
    "react",
    "react-loadable",
    "useWAWebHatchOnDialogUnmount",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = !1,
      c = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebHatchConnectionsFlow.react",
        )
          .__setRef("WAWebHatchConnectionsFlowLoadable")
          .load();
        return ((u = !0), e);
      }, "WAWebHatchConnectionsFlow"),
      d = r("react-loadable")({
        loader: c,
        loading: function (t) {
          return s.jsx(p, { error: !!t.error });
        },
      });
    function m(e) {
      return (
        r("useWAWebHatchOnDialogUnmount")(function () {
          var t;
          return (t = e.loadQpl) == null ? void 0 : t.cancel();
        }),
        s.jsx(d, babelHelpers.extends({}, e))
      );
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e) {
      var t = e.error;
      return (
        r("useWAWebHatchOnDialogUnmount")(function () {
          u ||
            o("WAWebHatchConnectionsLogging").logHatchConnections({
              action: "connections_page_impression",
              list_state: "loading",
            });
        }),
        s.jsx(r("WAWebHatchLoadingDrawer.react"), { error: t })
      );
    }
    ((p.displayName = p.name + " [from " + i.id + "]"),
      (l.WAWebHatchConnectionsFlowLoadable = m));
  },
  98,
);
