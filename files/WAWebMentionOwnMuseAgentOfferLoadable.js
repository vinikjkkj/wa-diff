__d(
  "WAWebMentionOwnMuseAgentOfferLoadable",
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
          "WAWebMentionOwnMuseAgentOffer.react",
        )
          .__setRef("WAWebMentionOwnMuseAgentOfferLoadable")
          .load();
      }, "MentionOwnMuseAgentOffer"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function () {
          return s.jsx(s.Fragment, {});
        },
      });
    l.WAWebMentionOwnMuseAgentOfferLoadable = c;
  },
  98,
);
