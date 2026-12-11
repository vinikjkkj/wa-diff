__d(
  "WAWebNewsletterGetAdminProfilesJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebMexFetchNewsletterAdminProfilesJob",
    "WAWebNewsletterAdminProfileStore",
    "WAWebOrchestratorNonPersistedJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "getNewsletterAdminProfiles",
          async function () {
            var n = await o(
              "WAWebMexFetchNewsletterAdminProfilesJob",
            ).mexFetchNewsletterAdminProfiles(e, t);
            return u(e, n);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.LOW },
        )
        .waitUntilCompleted();
    }
    async function u(t, n) {
      try {
        return await o(
          "WAWebNewsletterAdminProfileStore",
        ).storeNewsletterAdminProfiles(t, n);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter][admin-profiles] storing resolved admin profiles failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("newsletter-admin-profiles-store-failed", {
              sampling: 0.1,
            }),
          n
        );
      }
    }
    l.getNewsletterAdminProfiles = s;
  },
  98,
);
