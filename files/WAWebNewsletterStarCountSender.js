__d(
  "WAWebNewsletterStarCountSender",
  [
    "WAJids",
    "WALogger",
    "WAWebMexNewsletterStarCountJob",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterStarCountLocalChange",
    "WAWebODS",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 100;
    async function c(e, t) {
      var n = e.filter(function (e) {
        return e.serverId != null && e.id.remote.isNewsletter();
      });
      n.length === 0 ||
        !o("WAWebNewsletterCommonGatingUtils").isNewsletterFeatureEnabled(
          "channels_stars_count_sender_enabled",
        ) ||
        (await Promise.all(
          Array.from(m(n), function (e) {
            var n = e[0],
              r = e[1];
            return d(n, r, t ? 1 : -1);
          }),
        ));
    }
    async function d(e, t, n) {
      for (
        var a =
            n === 1
              ? o("WAWebMexNewsletterStarCountJob")
                  .mexNewsletterIncrementStarCount
              : o("WAWebMexNewsletterStarCountJob")
                  .mexNewsletterDecrementStarCount,
          i = await o("WAWebNewsletterStarCountLocalChange")
            .applyLocalStarsCountChange(e, t, n)
            .catch(function (e) {
              return (_(e), []);
            }),
          l = o("WAJids").toNewsletterJid(e.toJid()),
          s = [],
          c = async function () {
            var e = t.slice(d, d + u),
              n = new Set(e),
              c = i.filter(function (e) {
                var t = e.update;
                return n.has(t);
              });
            s.push(
              a(
                l,
                e.map(function (e) {
                  return String(e.serverId);
                }),
              ).then(
                function () {
                  (o(
                    "WAWebNewsletterStarCountLocalChange",
                  ).settleLocalStarsCountChange(c),
                    r("WAWebODS").incr("web.newsletter.star_count.sent"));
                },
                function (e) {
                  return (
                    r("WAWebODS").incr("web.newsletter.star_count.send_failed"),
                    p(e),
                    o("WAWebNewsletterStarCountLocalChange")
                      .revertLocalStarsCountChange(c)
                      .catch(_)
                  );
                },
              ),
            );
          },
          d = 0;
        d < t.length;
        d += u
      )
        await c();
      await Promise.all(s);
    }
    function m(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r = e.id.remote,
            o = (n = t.get(r)) != null ? n : new Map();
          (o.set(String(e.serverId), e), t.set(r, o));
        }),
        new Map(
          Array.from(t, function (e) {
            var t = e[0],
              n = e[1];
            return [t, Array.from(n.values())];
          }),
        )
      );
    }
    function p(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter-star-count] sending the stars count change failed",
            ])),
        )
        .catching(r("getErrorSafe")(t));
    }
    function _(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter-star-count] moving the stored stars count failed",
            ])),
        )
        .catching(r("getErrorSafe")(e));
    }
    l.reportNewsletterStarCount = c;
  },
  98,
);
