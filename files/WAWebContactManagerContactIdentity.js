__d(
  "WAWebContactManagerContactIdentity",
  ["WAJids", "WAWebLidMigrationUtils", "WAWebWidFactory"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      try {
        var t = o("WAWebLidMigrationUtils").toUserLid(
          o("WAWebWidFactory").createUserWidOrThrow(e),
        );
        return t == null ? null : o("WAJids").validateLidUserJid(t.toJid());
      } catch (e) {
        return null;
      }
    }
    l.toContactManagerMetadataJid = e;
  },
  98,
);
