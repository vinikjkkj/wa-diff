__d(
  "WAWebFetchNewslettersAdminCapabilitiesLoadable",
  [
    "JSResourceForInteraction",
    "Promise",
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebLazyLoadedRetriable",
    "WAWebNewsletterCollection",
    "WAWebNewsletterGatingUtils",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 10 * o("WATimeUtils").MINUTE_MILLISECONDS,
      c = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebFetchNewslettersAdminCapabilitiesAction",
        )
          .__setRef("WAWebFetchNewslettersAdminCapabilitiesLoadable")
          .load();
      }, "WAWebFetchNewslettersAdminCapabilitiesAction"),
      d = new Map(),
      m = null,
      p = !1,
      _ = null;
    function f() {
      if (_ != null) return _;
      var e = o("WATimeUtils").unixTimeMs(),
        t = g();
      if (
        t.every(function (t) {
          return h(t, e);
        }) ||
        y(e) ||
        !o(
          "WAWebNewsletterGatingUtils",
        ).shouldFetchNewsletterStatusCreationCapabilities()
      )
        return (s || (s = n("Promise"))).resolve();
      var r = c()
        .then(function (e) {
          return e.fetchNewslettersAdminCapabilitiesAction();
        })
        .then(
          function () {
            ((m = null),
              t.forEach(function (t) {
                d.set(t, e);
              }));
          },
          function (t) {
            ((m = e), C(t));
          },
        )
        .finally(function () {
          _ = null;
        });
      return ((_ = r), r);
    }
    function g() {
      return r("compactMap")(
        r("WAWebNewsletterCollection").getModelsArray(),
        function (e) {
          var t = e.id,
            n = e.newsletterMetadata;
          return (n == null ? void 0 : n.iAmAdminOrOwner()) === !0
            ? o("WAJids").toNewsletterJid(t.toString())
            : null;
        },
      );
    }
    function h(e, t) {
      var n = d.get(e);
      return n != null && t - n < o("WATimeUtils").DAY_MILLISECONDS;
    }
    function y(e) {
      return m != null && e - m < u;
    }
    function C(t) {
      var n = o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter][fetchNewslettersAdminCapabilities] could not fetch the admin capabilities of every channel",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .tags("newsletter");
      p || ((p = !0), n.sendLogs("newsletter-admin-capabilities-fetch-failed"));
    }
    l.fetchNewslettersAdminCapabilities = f;
  },
  98,
);
