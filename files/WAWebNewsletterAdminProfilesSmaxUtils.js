__d(
  "WAWebNewsletterAdminProfilesSmaxUtils",
  ["WAWebNewsletterGatingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "0";
    function s(e) {
      var t, n;
      return e == null || e.name == null
        ? null
        : {
            id: e.id,
            name: e.name.elementValue,
            pictureDirectPath: (t = e.picture) == null ? void 0 : t.directPath,
            pictureId: (n = e.picture) == null ? void 0 : n.id,
          };
    }
    function u(t) {
      if (
        t == null ||
        t.name != null ||
        t.picture != null ||
        !o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterAdminProfilesIdOnlyResolutionEnabled()
      )
        return null;
      var n = t.id;
      return n == null || n === "" || n === e ? null : n;
    }
    ((l.mapAdminProfileInfoFromAdminProfileMixin = s),
      (l.getSlimAdminProfileIdFromAdminProfileMixin = u));
  },
  98,
);
