__d(
  "WAWebMexFetchNewslettersAdminCapabilitiesJob",
  [
    "WAJids",
    "WAWebMexClient",
    "WAWebMexFetchNewslettersAdminCapabilitiesJobQuery.graphql",
    "WAWebNewsletterModelUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n(
              "WAWebMexFetchNewslettersAdminCapabilitiesJobQuery.graphql",
            ));
    async function u() {
      var e,
        t = await o("WAWebMexClient").fetchQuery(s, {});
      return new Map(
        ((e = t.xwa2_newsletters_admin_capabilities) != null ? e : []).map(
          function (e) {
            var t;
            return [
              o("WAJids").toNewsletterJid(e.id),
              new Set(
                ((t = e.capabilities) != null ? t : []).map(
                  o("WAWebNewsletterModelUtils")
                    .getNewsletterCapabilityFromValue,
                ),
              ),
            ];
          },
        ),
      );
    }
    l.mexFetchNewslettersAdminCapabilities = u;
  },
  98,
);
