__d(
  "WAWebSchemaNewsletterAdminProfile",
  [
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebStorageMutationBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WAWebModelStorageUtils").getStorage(),
        t = o("WAWebStorageMutationBuilder").columnBuilder(e.config),
        n = t.addColumn,
        r = t.addCompositePrimaryKey,
        a = t.addIndex;
      e.add("newsletter-admin-profile")
        .version(
          o("WAWebModelStorageVersions").newsletterAdminProfileCreateTable(),
          [
            r(["newsletterJid", "adminProfileId"]),
            n("name"),
            n("pictureId"),
            n("pictureDirectPath"),
            n("resolvedAt"),
            n("isReplacement"),
            a("resolvedAt"),
          ],
        )
        .view(function (e) {
          return e;
        });
    }
    function s() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .table("newsletter-admin-profile");
    }
    function u() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").newsletterAdminProfileCreateTable(),
        );
    }
    ((l.addTable = e),
      (l.getNewsletterAdminProfileTable = s),
      (l.canUseNewsletterAdminProfileTable = u));
  },
  98,
);
