__d(
  "WAWebNewsletterFollowToStarModalLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingModal.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebNewsletterFollowToStarModal.react",
        )
          .__setRef("WAWebNewsletterFollowToStarModalLoadable")
          .load();
        return e.NewsletterFollowToStarModal;
      }, "NewsletterFollowToStarModal"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(r("WAWebLoadingModal.react"), { error: !!t.error });
        },
      });
    l.NewsletterFollowToStarModalLoadable = c;
  },
  98,
);
