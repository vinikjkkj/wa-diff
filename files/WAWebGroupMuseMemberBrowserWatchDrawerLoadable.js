__d(
  "WAWebGroupMuseMemberBrowserWatchDrawerLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingDrawer.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebGroupMuseMemberBrowserWatchDrawer.react",
        )
          .__setRef("WAWebGroupMuseMemberBrowserWatchDrawerLoadable")
          .load();
        return e;
      }, "WAWebGroupMuseMemberBrowserWatchDrawer"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(r("WAWebLoadingDrawer.react"), { error: !!t.error });
        },
      });
    l.WAWebGroupMuseMemberBrowserWatchDrawerLoadable = c;
  },
  98,
);
