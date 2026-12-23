__d(
  "WAWebContactsAndGroupsJoinRequestsBannerLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebContactsAndGroupsJoinRequestsBanner.react",
        )
          .__setRef("WAWebContactsAndGroupsJoinRequestsBannerLoadable")
          .load();
      }, "WAWebContactsAndGroupsJoinRequestsBannerLoadable"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(s.Fragment, {});
        },
      }),
      d = c;
    l.default = d;
  },
  98,
);
