__d(
  "WAWebBusinessBroadcastHomeFlowLoadable",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingDrawer.react",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = r("JSResourceForInteraction")(
        "WAWebPrepareBusinessBroadcastHomeFlow",
      ).__setRef("WAWebBusinessBroadcastHomeFlowLoadable"),
      d = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebBusinessBroadcastHomeFlow.react",
        )
          .__setRef("WAWebBusinessBroadcastHomeFlowLoadable")
          .load();
        return e;
      }, "BusinessBroadcastHomeFlow"),
      m = r("WAWebLoadable")({
        loader: d,
        loading: g,
        renderLoadingImmediately: !0,
      });
    async function p() {
      var e = await c.load();
      return await e.loadBusinessBroadcastHomeFlow();
    }
    var _ = r("WAWebLazyLoadedRetriable")(
        p,
        "RoutedBusinessBroadcastHomeFlow",
        {
          onFinalFailure: function (n) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to load BB Home",
                  ])),
              )
              .catching(r("getErrorSafe")(n))
              .sendLogs("bb-home-load-failed");
          },
        },
      ),
      f = r("WAWebLoadable")({
        loader: _,
        loading: g,
        renderLoadingImmediately: !0,
      });
    function g(e) {
      return !e.pastDelay &&
        !o("WAWebABProps").getABPropConfigValue(
          "smb_web_business_broadcast_home_redesign",
          { suppressExposure: !0 },
        )
        ? u.jsx(u.Fragment, {})
        : u.jsx(r("WAWebLoadingDrawer.react"), {
            error: !!e.error,
            retry: e.retry,
          });
    }
    ((g.displayName = g.name + " [from " + i.id + "]"),
      (l.WAWebBusinessBroadcastCoreHomeFlowLoadable = m),
      (l.loadRoutedBusinessBroadcastHomeFlow = p),
      (l.WAWebBusinessBroadcastHomeFlowLoadable = f));
  },
  98,
);
