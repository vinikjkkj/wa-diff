__d(
  "WAWebSchemaGroupRootKeyState",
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
      e.add("group-root-key-state")
        .version(
          o("WAWebModelStorageVersions").groupRootKeyStateCreateTable(),
          [
            a("groupJid"),
            n("serverKeyId"),
            n("serverKeyUpdateTime"),
            n("serverKeyFirstSeenTs"),
            n("serverGroupPublicKey"),
            n("highestVerifiedKeyId"),
            n("pendingKeyId"),
            r(
              "pendingRootKey",
              o("WAWebStorageSchema").EncryptedValueType.ARRAY_BUFFER,
            ),
            n("pendingFirstShare"),
            n("lastRecoveryRequestKeyId"),
            n("lastRecoveryRequestTs"),
            n("recoveryMembership"),
            n("recoveryRequestRecipients"),
            n("pastKeyRecovery"),
            n("recoveryKeyId"),
            n("recoveryTrigger"),
            n("recoveryStartedTs"),
            n("recoveryRequestCount"),
            n("recoveryAcknowledgedTs"),
            n("recoveryCheckpointCount"),
            n("joinStartedTs"),
            n("joinKeyId"),
            n("joinFirstShareTs"),
            n("joinShareCopies"),
            n("joinSenderTags"),
            n("membershipFormIdentityRecords"),
            n("protocolRetrySends"),
          ],
        )
        .view(function (e) {
          return e;
        });
    }
    function s() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .table("group-root-key-state");
    }
    function u() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").groupRootKeyStateCreateTable(),
        );
    }
    ((l.addTable = e),
      (l.getGroupRootKeyStateTable = s),
      (l.canUseGroupRootKeyStateTable = u));
  },
  98,
);
