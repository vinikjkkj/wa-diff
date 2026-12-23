__d(
  "WAWebNewsletterMessageInsightsDrawerLoadable",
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
          "WAWebNewsletterMessageInsightsDrawer.react",
        )
          .__setRef("WAWebNewsletterMessageInsightsDrawerLoadable")
          .load();
        return e;
      }, "NewsletterMessageInsightsDrawer"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(r("WAWebLoadingDrawer.react"), { error: !!t.error });
        },
      });
    l.NewsletterMessageInsightsDrawerLoadable = c;
  },
  98,
);
