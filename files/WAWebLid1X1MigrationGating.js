__d(
  "WAWebLid1X1MigrationGating",
  ["WALogger", "WAWebUserPrefsIndexedDBStorage"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function () {
        function t() {}
        var n = t.prototype;
        return (
          (n.setIsLidMigrated = async function (n, r) {
            (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "lid: setIsLidMigrated: ",
                  ", isPureLidSyncDSession: ",
                  "",
                ])),
              n,
              r,
            ),
              await Promise.all([
                o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
                  "WAIsAccountLidFieldMigrated",
                  n,
                ),
                r == null
                  ? Promise.resolve()
                  : o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
                      "WAIsPureLidSyncDSession",
                      r,
                    ),
              ]));
          }),
          (n.isPureLidSyncDSession = function () {
            return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
              "WAIsPureLidSyncDSession",
            );
          }),
          t
        );
      })(),
      u = new s();
    l.Lid1X1MigrationUtils = u;
  },
  98,
);
