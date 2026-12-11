__d(
  "WAWebSchemaGroupMembershipFormMemberAnswers",
  [
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebStorageMutationBuilder",
    "WAWebStorageSchema",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "group-membership-form-member-answers";
    function s() {
      var t,
        n = o("WAWebModelStorageUtils").getStorage(),
        r = o("WAWebStorageMutationBuilder").columnBuilder(n.config),
        a = r.addColumn,
        i = r.addCompositePrimaryKey,
        l = r.addEncryptedColumn,
        s = r.addIndex;
      n.add(e)
        .version(
          o(
            "WAWebModelStorageVersions",
          ).groupMembershipFormMemberAnswersCreateTable(),
          [
            i(["groupId", "memberLid"]),
            s("groupId"),
            a("status"),
            l(
              "answers",
              (t = o("WAWebStorageSchema")).EncryptedValueType.ARRAY_BUFFER,
            ),
            a("keyId"),
            l("payload", t.EncryptedValueType.ARRAY_BUFFER),
            l("requestId", t.EncryptedValueType.STRING),
            l("reportingToken", t.EncryptedValueType.ARRAY_BUFFER),
            a("reportingTokenVersion"),
            a("requestedAt"),
            a("orphanedAt"),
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
          ).groupMembershipFormMemberAnswersCreateTable(),
        );
    }
    ((l.GROUP_MEMBERSHIP_FORM_MEMBER_ANSWERS_TABLE_NAME = e),
      (l.addTable = s),
      (l.getGroupMembershipFormMemberAnswersTable = u),
      (l.canUseGroupMembershipFormMemberAnswersTable = c));
  },
  98,
);
