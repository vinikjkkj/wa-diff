__d(
  "WAWebSchemaRcodResume",
  [
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebStorageMutationBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "rcod-resume";
    function s(e) {
      return e.toString();
    }
    function u() {
      var t = o("WAWebModelStorageUtils").getStorage(),
        n = o("WAWebStorageMutationBuilder").columnBuilder(t.config),
        r = n.addColumn,
        a = n.addUserDefinedPrimaryKey;
      t.add(e)
        .version(o("WAWebModelStorageVersions").rcodResumeCreateTable(), [
          a("chatId"),
          r("chunkEnvelopeId"),
          r("requestId"),
          r("inChatCursor"),
          r("confirmedTimestamp"),
          r("unconfirmedMessageKeyIds"),
          r("ownedMessages"),
        ])
        .view(function (e) {
          return e;
        });
    }
    function c() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").rcodResumeCreateTable(),
        );
    }
    function d() {
      return o("WAWebModelStorageUtils").getStorage().table(e);
    }
    ((l.RCOD_RESUME_TABLE = e),
      (l.toRcodResumeChatId = s),
      (l.addTable = u),
      (l.canUseRcodResumeTable = c),
      (l.getRcodResumeTable = d));
  },
  98,
);
