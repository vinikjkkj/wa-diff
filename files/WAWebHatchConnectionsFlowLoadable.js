__d(
  "WAWebHatchConnectionsFlowLoadable",
  [
    "JSResourceForInteraction",
    "WAWebHatchConnectionsAiSession",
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
      u = e.useState,
      c = !1,
      d = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebHatchConnectionsFlow.react",
        )
          .__setRef("WAWebHatchConnectionsFlowLoadable")
          .load();
        return ((c = !0), e);
      }, "WAWebHatchConnectionsFlow"),
      m = r("react-loadable")({
        loader: d,
        loading: function (t) {
          return s.jsx(_, { error: !!t.error });
        },
      });
    function p(e) {
      return (
        r("useWAWebHatchOnDialogUnmount")(function () {
          var t;
          return (t = e.loadQpl) == null ? void 0 : t.cancel();
        }),
        s.jsx(m, babelHelpers.extends({}, e))
      );
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _(e) {
      var t = e.error,
        n = u(
          o("WAWebHatchConnectionsAiSession")
            .readHatchConnectionsVisitAiSessionId,
        ),
        a = n[0];
      return (
        r("useWAWebHatchOnDialogUnmount")(function () {
          c ||
            o("WAWebHatchConnectionsLogging").logHatchConnections(
              { action: "connections_page_impression", list_state: "loading" },
              a,
            );
        }),
        s.jsx(r("WAWebHatchLoadingDrawer.react"), { error: t })
      );
    }
    ((_.displayName = _.name + " [from " + i.id + "]"),
      (l.WAWebHatchConnectionsFlowLoadable = p));
  },
  98,
);
