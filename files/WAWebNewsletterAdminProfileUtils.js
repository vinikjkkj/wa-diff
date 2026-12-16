__d(
  "WAWebNewsletterAdminProfileUtils",
  ["WAWebNewsletterGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e != null &&
        o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterAdminProfilesReceiverEnabled()
        ? e.name
        : void 0;
    }
    l.getDisplayedNewsletterAdminProfileName = e;
  },
  98,
);
