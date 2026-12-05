__d(
  "WAWebFetchNewslettersAdminCapabilitiesAction",
  [
    "WAWebMexFetchNewslettersAdminCapabilitiesJob",
    "WAWebNewsletterMetadataCollection",
    "WAWebNewsletterMetadataJob",
    "WAWebNewsletterStorageUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e() {
      var e = Array.from(
        await o(
          "WAWebMexFetchNewslettersAdminCapabilitiesJob",
        ).mexFetchNewslettersAdminCapabilities(),
      );
      (await o("WAWebNewsletterMetadataJob").mergeStoredNewsletterMetadata(
        e.map(function (e) {
          var t = e[0],
            n = e[1];
          return o(
            "WAWebNewsletterStorageUtils",
          ).createNewsletterMetadataObjectForStorage({
            id: o("WAWebWidFactory").createWid(t),
            capabilities: n,
          });
        }),
      ),
        e.forEach(function (e) {
          var t,
            n = e[0],
            o = e[1];
          (t = r("WAWebNewsletterMetadataCollection").get(n)) == null ||
            t.set({ capabilities: o });
        }));
    }
    l.fetchNewslettersAdminCapabilitiesAction = e;
  },
  98,
);
