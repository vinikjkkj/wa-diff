__d(
  "WAWebPollOptionReplayBaseSchema",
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
        r = t.addEncryptedColumn,
        a = t.addUserDefinedPrimaryKey;
      e.add("poll-option-replay-base")
        .version(
          o("WAWebModelStorageVersions").pollOptionReplayBaseCreateTable(),
          [
            a("parentMsgKey"),
            n("boundaryTimestampMs"),
            n("editTimestampMs"),
            r("options", o("WAWebStorageSchema").EncryptedValueType.STRING),
            r(
              "originalOptions",
              o("WAWebStorageSchema").EncryptedValueType.STRING,
            ),
          ],
        )
        .view(function (e) {
          return e;
        });
    }
    function s() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .table("poll-option-replay-base");
    }
    ((l.addTable = e), (l.getTable = s));
  },
  98,
);
