__d(
  "WAWebNewsletterStarCountSender",
  [
    "WAJids",
    "WALogger",
    "WAWebMexNewsletterStarCountJob",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebODS",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 100;
    async function u(e, t) {
      var n = e.filter(function (e) {
        return e.serverId != null && e.id.remote.isNewsletter();
      });
      if (
        !(
          n.length === 0 ||
          !o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
            "channels_stars_count_sender_enabled",
          )
        )
      ) {
        var a = t
            ? o("WAWebMexNewsletterStarCountJob")
                .mexNewsletterIncrementStarCount
            : o("WAWebMexNewsletterStarCountJob")
                .mexNewsletterDecrementStarCount,
          i = new Map();
        n.forEach(function (e) {
          var t,
            n = e.id.remote,
            r = (t = i.get(n)) != null ? t : new Set();
          (r.add(String(e.serverId)), i.set(n, r));
        });
        var l = [];
        (i.forEach(function (e, t) {
          for (var n = Array.from(e), i = 0; i < n.length; i += s)
            l.push(
              a(o("WAJids").toNewsletterJid(t.toJid()), n.slice(i, i + s)).then(
                function () {
                  r("WAWebODS").incr("web.newsletter.star_count.sent");
                },
                function (e) {
                  (r("WAWebODS").incr("web.newsletter.star_count.send_failed"),
                    c(e));
                },
              ),
            );
        }),
          await Promise.all(l));
      }
    }
    function c(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter-star-count] sending the stars count change failed",
            ])),
        )
        .catching(r("getErrorSafe")(t));
    }
    l.reportNewsletterStarCount = u;
  },
  98,
);
