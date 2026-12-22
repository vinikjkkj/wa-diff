__d(
  "WAWebSchemaRcodResumeBoundary",
  [
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebStorageMutationBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "rcod-resume-boundary",
      s = "active";
    function u() {
      var t = o("WAWebModelStorageUtils").getStorage(),
        n = o("WAWebStorageMutationBuilder").columnBuilder(t.config),
        r = n.addColumn,
        a = n.addUserDefinedPrimaryKey;
      t.add(e)
        .version(
          o("WAWebModelStorageVersions").rcodResumeBoundaryCreateTable(),
          [
            a("key"),
            r("accountLid"),
            r("envelopeId"),
            r("requestId"),
            r("ciphertextDigest"),
            r("createdAtMs"),
            r("phase"),
          ],
        )
        .view(function (e) {
          return e;
        });
    }
    function c() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").rcodResumeBoundaryCreateTable(),
        );
    }
    function d() {
      return o("WAWebModelStorageUtils").getStorage().table(e);
    }
    ((l.RCOD_RESUME_BOUNDARY_TABLE = e),
      (l.RCOD_ACTIVE_BOUNDARY = s),
      (l.addTable = u),
      (l.canUseRcodResumeBoundaryTable = c),
      (l.getRcodResumeBoundaryTable = d));
  },
  98,
);
