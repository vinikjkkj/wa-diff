__d(
  "WAWebHatchConnectionsFlowLoadable",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAWebHatchConnectionsAiSession",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchLoadingDrawer.react",
    "WAWebHatchM2MConsentGate.react",
    "WAWebLazyLoadedRetriable",
    "react",
    "react-loadable",
    "useWAWebHatchOnDialogUnmount",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = e,
      d = c.useContext,
      m = c.useState,
      p = !1,
      _ = u.createContext("settings"),
      f = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebHatchConnectionsFlow.react",
        )
          .__setRef("WAWebHatchConnectionsFlowLoadable")
          .load();
        return ((p = !0), e);
      }, "WAWebHatchConnectionsFlow"),
      g = r("react-loadable")({
        loader: f,
        loading: function (t) {
          return u.jsx(y, { error: !!t.error });
        },
      });
    function h(e) {
      var t;
      return (
        r("useWAWebHatchOnDialogUnmount")(function () {
          var t;
          return (t = e.loadQpl) == null ? void 0 : t.cancel();
        }),
        u.jsx(r("WAWebHatchM2MConsentGate.react"), {
          onClose: e.onClose,
          title: s._(/*BTDS*/ ""),
          children: u.jsx(_.Provider, {
            value: (t = e.entryPoint) != null ? t : "settings",
            children: u.jsx(g, babelHelpers.extends({}, e)),
          }),
        })
      );
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      var t = e.error,
        n = m(
          o("WAWebHatchConnectionsAiSession")
            .readHatchConnectionsVisitAiSessionId,
        ),
        a = n[0],
        i = d(_);
      return (
        r("useWAWebHatchOnDialogUnmount")(function () {
          p ||
            o("WAWebHatchConnectionsLogging").logHatchConnections(
              { action: "connections_page_impression", list_state: "loading" },
              a,
              i,
            );
        }),
        u.jsx(r("WAWebHatchLoadingDrawer.react"), { error: t })
      );
    }
    ((y.displayName = y.name + " [from " + i.id + "]"),
      (l.WAWebHatchConnectionsFlowLoadable = h));
  },
  226,
);
