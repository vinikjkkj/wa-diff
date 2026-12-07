__d(
  "WAWebMexFetchNewsletterAdminProfilesJob",
  [
    "invariant",
    "WAWebMexClient",
    "WAWebMexFetchNewsletterAdminProfilesJobQuery.graphql",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = 100,
      c =
        e !== void 0
          ? e
          : (e = n("WAWebMexFetchNewsletterAdminProfilesJobQuery.graphql"));
    async function d(e, t) {
      var n, r;
      if (t.length === 0) return [];
      t.length <= u || s(0, 192558, u, t.length);
      var a = { newsletter_id: e, admin_profile_ids: t },
        i = await o("WAWebMexClient").fetchQuery(c, a),
        l = new Set(t);
      return (
        (n =
          (r = i.xwa2_newsletter_admin_profiles) == null
            ? void 0
            : r.admin_profiles) != null
          ? n
          : []
      ).flatMap(function (e) {
        var t = e.id,
          n = e.name,
          r = e.picture;
        return n == null || n === "" || !l.has(t)
          ? []
          : [
              {
                id: t,
                name: n,
                pictureId: r == null ? void 0 : r.id,
                pictureDirectPath: r == null ? void 0 : r.direct_path,
              },
            ];
      });
    }
    ((l.MAX_ADMIN_PROFILE_IDS_PER_QUERY = u),
      (l.mexFetchNewsletterAdminProfiles = d));
  },
  98,
);
