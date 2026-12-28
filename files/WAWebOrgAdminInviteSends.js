__d(
  "WAWebOrgAdminInviteSends",
  [],
  function (t, n, r, o, a, i) {
    var e = new Set();
    function l(t) {
      return Array.from(e).some(function (e) {
        return e.orgID === t;
      });
    }
    async function s(t, n) {
      var r = { orgID: t };
      e.add(r);
      try {
        return await n();
      } finally {
        e.delete(r);
      }
    }
    ((i.isSendingOrgAdminInvites = l), (i.trackOrgAdminInviteSend = s));
  },
  66,
);
