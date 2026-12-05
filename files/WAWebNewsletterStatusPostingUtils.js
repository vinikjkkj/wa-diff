__d(
  "WAWebNewsletterStatusPostingUtils",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebFetchNewslettersAdminCapabilitiesLoadable",
    "WAWebNewsletterCollection",
    "WAWebNewsletterGatingUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3e3;
    function u() {
      return r("WAWebNewsletterCollection")
        .getModelsArray()
        .filter(function (e) {
          return o(
            "WAWebNewsletterGatingUtils",
          ).isNewsletterStatusCreationEnabled(e.newsletterMetadata);
        });
    }
    function c() {
      return o("WAPromiseTimeout")
        .promiseTimeout(
          o(
            "WAWebFetchNewslettersAdminCapabilitiesLoadable",
          ).fetchNewslettersAdminCapabilities(),
          s,
        )
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter][refreshStatusPostableNewsletters] listing the postable channels before the admin capabilities of every channel arrived",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .tags("newsletter");
        });
    }
    ((l.getStatusPostableNewsletters = u),
      (l.refreshStatusPostableNewsletters = c));
  },
  98,
);
