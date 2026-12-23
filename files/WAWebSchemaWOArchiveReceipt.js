__d(
  "WAWebSchemaWOArchiveReceipt",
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
        r = t.addIndex,
        a = t.addUserDefinedPrimaryKey;
      e.add("work-copy-receipt")
        .version(o("WAWebModelStorageVersions").workCopyReceiptCreateTable(), [
          a("msgId"),
          n("retryKey"),
          n("expiresAt"),
          r("expiresAt"),
        ])
        .view(function (e) {
          return e;
        });
    }
    function s() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .table("work-copy-receipt");
    }
    function u() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").workCopyReceiptCreateTable(),
        );
    }
    ((l.addTable = e),
      (l.getWorkCopyReceiptTable = s),
      (l.canUseWorkCopyReceiptTable = u));
  },
  98,
);
