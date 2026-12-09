__d(
  "LSClearCommunityDirectInvitePresets",
  [],
  function (t, n, r, o, a, i) {
    function e() {
      var e = arguments,
        t = e[e.length - 1],
        n = [],
        r = [];
      return t.sequence([
        function (e) {
          return t.forEach(t.db.table(199).fetch(), function (e) {
            return e.delete();
          });
        },
        function (e) {
          return t.resolve(r);
        },
      ]);
    }
    ((e.__sproc_name__ =
      "LSMailboxClearCommunityDirectInvitePresetsStoredProcedure"),
      (e.__tables__ = ["community_direct_invites_presets"]),
      (a.exports = e));
  },
  null,
);
