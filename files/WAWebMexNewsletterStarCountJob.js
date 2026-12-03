__d(
  "WAWebMexNewsletterStarCountJob",
  [
    "WAWebMexClient",
    "WAWebMexNewsletterStarCountJobDecrementMutation.graphql",
    "WAWebMexNewsletterStarCountJobIncrementMutation.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, r) {
      await o("WAWebMexClient").fetchQueryWithoutRetry(
        e !== void 0
          ? e
          : (e = n("WAWebMexNewsletterStarCountJobIncrementMutation.graphql")),
        { newsletter_id: t, input: { counter_type: "STARS", message_ids: r } },
      );
    }
    async function c(e, t) {
      await o("WAWebMexClient").fetchQueryWithoutRetry(
        s !== void 0
          ? s
          : (s = n("WAWebMexNewsletterStarCountJobDecrementMutation.graphql")),
        { newsletter_id: e, input: { counter_type: "STARS", message_ids: t } },
      );
    }
    ((l.mexNewsletterIncrementStarCount = u),
      (l.mexNewsletterDecrementStarCount = c));
  },
  98,
);
