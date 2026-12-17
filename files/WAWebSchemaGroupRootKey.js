__d(
  "WAWebSchemaGroupRootKey",
  [
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebStorageMutationBuilder",
    "WAWebStorageSchema",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WAWebModelStorageUtils").getStorage(),
        t = o("WAWebStorageMutationBuilder").columnBuilder(e.config),
        n = t.addColumn,
        r = t.addCompositePrimaryKey,
        a = t.addEncryptedColumn,
        i = t.addIndex;
      e.add("group-root-key")
        .version(o("WAWebModelStorageVersions").groupRootKeyCreateTable(), [
          r(["groupJid", "keyId"]),
          i("groupJid"),
          a("rootKey", o("WAWebStorageSchema").EncryptedValueType.ARRAY_BUFFER),
          n("createdTs"),
          n("expiryTs"),
          n("keyOrigin"),
          i("expiryTs"),
        ])
        .view(function (e) {
          return e;
        });
    }
    function s() {
      return o("WAWebModelStorageUtils").getStorage().table("group-root-key");
    }
    function u() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").groupRootKeyCreateTable(),
        );
    }
    ((l.addTable = e),
      (l.getGroupRootKeyTable = s),
      (l.canUseGroupRootKeyTable = u));
  },
  98,
);
