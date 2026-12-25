__d(
  "WAWebPowerAdminHubSidebarDrawerLoadable",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAWebDrawerHeader.react",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingDrawer.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebPowerAdminHubSidebarDrawer.react",
        )
          .__setRef("WAWebPowerAdminHubSidebarDrawerLoadable")
          .load();
        return e;
      }, "PowerAdminHubSidebarDrawer"),
      d = r("WAWebLoadable")({
        loader: c,
        loading: function (t) {
          return u.jsx(r("WAWebLoadingDrawer.react"), {
            cancellable: !1,
            error: !!t.error,
            headerType: o("WAWebDrawerHeader.react").DRAWER_HEADER_TYPE.TAB,
            title: s._(/*BTDS*/ ""),
          });
        },
      }),
      m = d;
    l.default = m;
  },
  226,
);
