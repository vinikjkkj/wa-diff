__d(
  "WAWebNewsletterAdminProfileReplacementForMsg",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      if (!e.id.remote.isNewsletter() || e.isNewsletterStatus) return null;
      var t = e.newsletterAdminProfile,
        n = t != null ? t.id : e.newsletterAdminProfileId;
      return n == null || n === "" || n === "0" ? null : n;
    }
    i.getNewsletterAdminProfileSnapshotId = e;
  },
  66,
);
