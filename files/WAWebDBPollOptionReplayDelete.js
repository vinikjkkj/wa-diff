__d(
  "WAWebDBPollOptionReplayDelete",
  ["WAWebModelStorageUtils", "WAWebModelStorageVersions"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = o("WAWebModelStorageUtils").getStorage();
      e.length === 0 ||
        !t.doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").pollOptionReplayEntriesCreateTable(),
        ) ||
        !t.doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").pollOptionReplayBaseCreateTable(),
        ) ||
        (await t.lock(
          ["poll-option-replay-base", "poll-option-replay-entries"],
          async function (t) {
            var n = t[0],
              r = t[1];
            (await r.bulkRemoveByIndex(["parentMsgKey"], [].concat(e)),
              await n.bulkRemove(e));
          },
          "deletePollOptionReplayData",
        ));
    }
    l.deletePollOptionReplayData = e;
  },
  98,
);
