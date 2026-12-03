__d(
  "MAWGetGroupSuperAdminApi",
  ["MAWInMemoryParticipantStore", "WAJids"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o("MAWInMemoryParticipantStore")
        .getCommittedInMemoryParticipantsStore()
        .getAll()
        .find(function (t) {
          return t.threadJid === e && t.type === "superadmin";
        });
      return t == null ? null : o("WAJids").extractUserId(t.userJid);
    }
    l.getGroupSuperAdmin = e;
  },
  98,
);
