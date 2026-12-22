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
      c = e.useState,
      d = !1,
      m = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebHatchConnectionsFlow.react",
        )
          .__setRef("WAWebHatchConnectionsFlowLoadable")
          .load();
        return ((d = !0), e);
      }, "WAWebHatchConnectionsFlow"),
      p = r("react-loadable")({
        loader: m,
        loading: function (t) {
          return u.jsx(f, { error: !!t.error });
        },
      });
    function _(e) {
      return (
        r("useWAWebHatchOnDialogUnmount")(function () {
          var t;
          return (t = e.loadQpl) == null ? void 0 : t.cancel();
        }),
        u.jsx(r("WAWebHatchM2MConsentGate.react"), {
          onClose: e.onClose,
          title: s._(/*BTDS*/ ""),
          children: u.jsx(p, babelHelpers.extends({}, e)),
        })
      );
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      var t = e.error,
        n = c(
          o("WAWebHatchConnectionsAiSession")
            .readHatchConnectionsVisitAiSessionId,
        ),
        a = n[0];
      return (
        r("useWAWebHatchOnDialogUnmount")(function () {
          d ||
            o("WAWebHatchConnectionsLogging").logHatchConnections(
              { action: "connections_page_impression", list_state: "loading" },
              a,
            );
        }),
        u.jsx(r("WAWebHatchLoadingDrawer.react"), { error: t })
      );
    }
    ((f.displayName = f.name + " [from " + i.id + "]"),
      (l.WAWebHatchConnectionsFlowLoadable = _));
  },
  226,
);
