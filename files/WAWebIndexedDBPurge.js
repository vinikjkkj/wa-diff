__d(
  "WAWebIndexedDBPurge",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWeb-dexie",
    "WAWebIdbDbNames",
    "WAWebIndexedDB",
    "WAWebUA",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u() {
      var t = Object.keys(o("WAWebIdbDbNames").WEB_IDB_DB_NAMES).map(
        function (e) {
          return o("WAWebIdbDbNames").WEB_IDB_DB_NAMES[e];
        },
      );
      if (!r("gkx")("26258")) {
        var n = r("WAWebIndexedDB");
        if (o("WAWebUA").UA.isChrome && n != null && n.databases) {
          var a = await n.databases(),
            i = new Set(
              a.map(function (e) {
                return e.name;
              }),
            ),
            l = new Set(t),
            u = Array.from(i).filter(function (e) {
              return !l.has(e);
            });
          u.length !== 0 &&
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "deleteAllIdb: Deletion List missing DBs: ",
                    "",
                  ])),
                u.join(","),
              )
              .sendLogs("idb-deletion-list-incomplete");
        }
      }
      var c = !1,
        d = t.map(async function (e) {
          if (!(e === "__dbnames" || e === "sw" || e === "pb_detect"))
            try {
              await o("WAPromiseTimeout").promiseTimeout(
                Promise.resolve(r("WAWeb-dexie").delete(e)),
                7 * 1e3,
              );
            } catch (t) {
              ((c = !0),
                r("gkx")("26258") ||
                  o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "DB delete failed for ",
                          " with error ",
                          "",
                        ])),
                      e,
                      t,
                    )
                    .tags("purge-db"));
            }
        });
      return (await Promise.all(d), c);
    }
    ((l.WEB_IDB_DB_NAMES = o("WAWebIdbDbNames").WEB_IDB_DB_NAMES),
      (l.deleteAllIdb = u));
  },
  98,
);
