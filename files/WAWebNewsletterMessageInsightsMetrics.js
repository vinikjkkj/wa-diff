__d(
  "WAWebNewsletterMessageInsightsMetrics",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    var e = ["views", "reactions", "forwards", "stars"];
    function u(e) {
      return e === "views"
        ? s._(/*BTDS*/ "")
        : e === "reactions"
          ? s._(/*BTDS*/ "")
          : e === "forwards"
            ? s._(/*BTDS*/ "")
            : e === "stars"
              ? s._(/*BTDS*/ "")
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function c(e) {
      return e === "views"
        ? s._(/*BTDS*/ "")
        : e === "reactions"
          ? s._(/*BTDS*/ "")
          : e === "forwards"
            ? s._(/*BTDS*/ "")
            : e === "stars"
              ? s._(/*BTDS*/ "")
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    ((l.NEWSLETTER_MESSAGE_INSIGHTS_METRICS = e),
      (l.getNewsletterMessageInsightsMetricLabel = u),
      (l.getNewsletterMessageInsightsMetricDefinition = c));
  },
  226,
);
