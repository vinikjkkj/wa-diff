__d(
  "WAWebMexFetchNewsletterAdminProfilesJob",
  ["WAWebMexClient", "WAWebMexFetchNewsletterAdminProfilesJobQuery.graphql"],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebMexFetchNewsletterAdminProfilesJobQuery.graphql"));
    async function u(e, t) {
      var n,
        r,
        a = await o("WAWebMexClient").fetchQuery(s, {
          newsletter_id: e,
          admin_profile_ids: t,
        });
      return (
        (n =
          (r = a.xwa2_newsletter_admin_profiles) == null
            ? void 0
            : r.admin_profiles) != null
          ? n
          : []
      ).flatMap(function (e) {
        var t = e.id,
          n = e.name,
          r = e.picture;
        return n != null && n !== ""
          ? [
              {
                id: t,
                name: n,
                pictureId: r == null ? void 0 : r.id,
                pictureDirectPath: r == null ? void 0 : r.direct_path,
              },
            ]
          : [];
      });
    }
    l.mexFetchNewsletterAdminProfiles = u;
  },
  98,
);
