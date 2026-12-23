__d(
  "WAWebPollsPendingUpdatesSchema",
  [
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebStorageMutationBuilder",
    "WAWebStorageSchema",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e,
        t = o("WAWebModelStorageUtils").getStorage(),
        n = o("WAWebStorageMutationBuilder").columnBuilder(t.config),
        r = n.addColumn,
        a = n.addCompositeIndex,
        i = n.addCompositePrimaryKey,
        l = n.addEncryptedColumn,
        s = n.addIndex;
      t.add("poll-pending-updates")
        .version(
          o("WAWebModelStorageVersions").pollPendingUpdatesCreateTable(),
          [
            i(["parentMsgKey", "sender", "payloadType", "payloadKey"]),
            r("dependencyType"),
            r("dependencyId"),
            r("msgKey"),
            r("senderTimestampMs"),
            r("pollNameHash"),
            l(
              "selectedOptionLocalIds",
              (e = o("WAWebStorageSchema")).EncryptedValueType.ARRAY_BUFFER,
            ),
            l("unresolvedOptionHashes", e.EncryptedValueType.ARRAY_BUFFER),
            l("selectedOptionHashes", e.EncryptedValueType.ARRAY_BUFFER),
            r("t"),
            r("parkedMsgPayload"),
            l("parkedMsgOpaqueData", e.EncryptedValueType.ARRAY_BUFFER),
            r("reportingTokenInfo"),
            r("createdAtMs"),
            a(["parentMsgKey", "dependencyType", "dependencyId"]),
            s("parentMsgKey"),
            s("createdAtMs"),
          ],
        )
        .view(function (e) {
          return e;
        });
    }
    function s() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .table("poll-pending-updates");
    }
    function u() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").pollPendingUpdatesCreateTable(),
        );
    }
    ((l.addTable = e), (l.getTable = s), (l.canUsePollPendingUpdatesTable = u));
  },
  98,
);
