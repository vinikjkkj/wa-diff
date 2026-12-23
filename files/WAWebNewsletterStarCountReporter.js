__d(
  "WAWebNewsletterStarCountReporter",
  ["JSResourceForInteraction", "WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebNewsletterStarCountSender",
      ).__setRef("WAWebNewsletterStarCountReporter");
    function u(t, n) {
      s.load()
        .then(function (e) {
          return e.reportNewsletterStarCount(t, n);
        })
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-star-count] reporting the stars count change failed",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        });
    }
    l.reportNewsletterStarCountChange = u;
  },
  98,
);
