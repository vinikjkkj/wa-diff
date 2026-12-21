__d(
  "WAWebSchemaGroupMetaConfig",
  [
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebStorageMutationBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WAWebModelStorageUtils").getStorage(),
        t = o("WAWebStorageMutationBuilder").columnBuilder(e.config),
        n = t.addColumn,
        r = t.addUserDefinedPrimaryKey;
      e.add("groupMetaConfig")
        .version(o("WAWebModelStorageVersions").groupMetaConfigCreateTable(), [
          r("groupJid"),
          n("valuesJson"),
          n("queryHash"),
          n("fetchedAtSec"),
        ])
        .view(function (e) {
          return e;
        });
    }
    function s() {
      return o("WAWebModelStorageUtils").getStorage().table("groupMetaConfig");
    }
    function u() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").groupMetaConfigCreateTable(),
        );
    }
    ((l.addTable = e),
      (l.getGroupMetaConfigTable = s),
      (l.canUseGroupMetaConfigTable = u));
  },
  98,
);
