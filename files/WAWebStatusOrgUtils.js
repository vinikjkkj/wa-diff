__d(
  "WAWebStatusOrgUtils",
  ["WAWebFrontendStatusGetters", "WAWebOrgStatusTarget"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e == null || !e.id.remote.isStatus()
        ? null
        : o("WAWebOrgStatusTarget").getStatusOrgId(e.statusAudienceMetadata);
    }
    function s(t) {
      return e(o("WAWebFrontendStatusGetters").getLastStatus(t));
    }
    ((l.getStatusMsgOrgId = e), (l.getLatestStatusOrgId = s));
  },
  98,
);
