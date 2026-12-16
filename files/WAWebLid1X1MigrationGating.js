__d(
  "WAWebLid1X1MigrationGating",
  ["WALogger", "WAWebUserPrefsIndexedDBStorage"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function () {
        function t() {}
        var n = t.prototype;
        return (
          (n.setIsPureLidSyncDSession = async function (n) {
            (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "lid: setIsPureLidSyncDSession: ",
                  "",
                ])),
              n,
            ),
              await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
                "WAIsPureLidSyncDSession",
                n,
              ));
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
