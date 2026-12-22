__d(
  "WAWebPollOptionReplayEntriesSchema",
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
      e.add("poll-option-replay-entries")
        .version(
          o("WAWebModelStorageVersions").pollOptionReplayEntriesCreateTable(),
          [
            r(["parentMsgKey", "sender", "msgId"]),
            n("type"),
            n("serverTimestampMs"),
            n("editTimestampMs"),
            a(
              "optionHashes",
              o("WAWebStorageSchema").EncryptedValueType.STRING,
            ),
            n("revokedSender"),
            n("revokedMsgId"),
            i("parentMsgKey"),
          ],
        )
        .view(function (e) {
          return e;
        });
    }
    function s() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .table("poll-option-replay-entries");
    }
    ((l.addTable = e), (l.getTable = s));
  },
  98,
);
