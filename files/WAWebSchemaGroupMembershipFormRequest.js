__d(
  "WAWebSchemaGroupMembershipFormRequest",
  [
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebStorageMutationBuilder",
    "WAWebStorageSchema",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "group-membership-form-request";
    function s() {
      var t,
        n = o("WAWebModelStorageUtils").getStorage(),
        r = o("WAWebStorageMutationBuilder").columnBuilder(n.config),
        a = r.addColumn,
        i = r.addEncryptedColumn,
        l = r.addIndex,
        s = r.addUserDefinedPrimaryKey;
      n.add(e)
        .version(
          o(
            "WAWebModelStorageVersions",
          ).groupMembershipFormRequestCreateTable(),
          [
            s("groupId"),
            a("inviteCode"),
            i(
              "sourceType",
              (t = o("WAWebStorageSchema")).EncryptedValueType.STRING,
            ),
            i("parentGroupId", t.EncryptedValueType.STRING),
            i("privateInviteCode", t.EncryptedValueType.STRING),
            i("privateInviteAdmin", t.EncryptedValueType.STRING),
            i("privateInviteExpiration", t.EncryptedValueType.STRING),
            i("answers", t.EncryptedValueType.ARRAY_BUFFER),
            i("requestId", t.EncryptedValueType.STRING),
            a("keyId"),
            i("keyFingerprint", t.EncryptedValueType.ARRAY_BUFFER),
            a("identityKeyHash"),
            a("createdAt"),
            a("adminRetryNotificationIds"),
            l("inviteCode"),
          ],
        )
        .view(function (e) {
          return e;
        });
    }
    function u() {
      return o("WAWebModelStorageUtils").getStorage().table(e);
    }
    function c() {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .doesLocalSchemaIncludeVersion(
          o(
            "WAWebModelStorageVersions",
          ).groupMembershipFormRequestCreateTable(),
        );
    }
    ((l.addTable = s),
      (l.getGroupMembershipFormRequestTable = u),
      (l.canUseGroupMembershipFormRequestTable = c));
  },
  98,
);
