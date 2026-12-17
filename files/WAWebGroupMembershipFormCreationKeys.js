__d(
  "WAWebGroupMembershipFormCreationKeys",
  [
    "WABase64",
    "WALogger",
    "WAWebGroupQueryGroupJob",
    "WAWebGroupRootKeyCandidate",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyServerRefresh",
    "WAWebGroupRootKeyServerState",
    "WAWebGroupRootKeyStore",
    "WAWebMembershipFormCrypto",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
      if (!o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore())
        throw r("err")(
          "Group creation with membership questions needs root-key storage",
        );
      var n = o("WAWebGroupRootKeyCrypto").generateRootKey();
      try {
        var a = await Promise.all([
            o("WAWebGroupRootKeyCrypto").deriveGroupPublicKey(n),
            o("WAWebMembershipFormCrypto").deriveMembershipFormPublicKeys(n),
          ]),
          i = a[0],
          l = a[1],
          u = await t({
            group_encryption_key: {
              key_id: o("WAWebGroupRootKeyCandidate").FIRST_KEY_ID,
              public_key_payload: o("WABase64").encodeB64(i),
            },
            membership_form_key: {
              key_id: o("WAWebGroupRootKeyCandidate").FIRST_KEY_ID,
              public_key_payload: o("WABase64").encodeB64(
                o("WAWebMembershipFormCrypto").encodeMembershipFormPublicKeys(
                  l,
                ),
              ),
            },
          }),
          m = u.group.wid,
          p = await c(m, n)
            .catch(function () {
              return c(m, n);
            })
            .catch(function (t) {
              return (
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[GMF] could not save the new group's root key",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("gmf-create-key-persistence-failed"),
                !1
              );
            });
        return (
          p &&
            (await d(m).catch(function (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[GMF] could not confirm the new group's root key",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("gmf-create-key-confirmation-failed");
            })),
          u
        );
      } finally {
        n.fill(0);
      }
    }
    function c(e, t) {
      return o("WAWebGroupRootKeyCandidate").runGroupRootKeyWrite(
        e,
        async function () {
          var n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
          if (
            (n == null ? void 0 : n.pendingKeyId) != null ||
            (n == null ? void 0 : n.highestVerifiedKeyId) != null
          )
            return !1;
          if (!o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore())
            throw r("err")("Root-key storage unavailable after group creation");
          return (
            await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
              pendingKeyId: o("WAWebGroupRootKeyCandidate").FIRST_KEY_ID,
              pendingRootKey: t.slice().buffer,
            }),
            !0
          );
        },
      );
    }
    async function d(e) {
      var t;
      if (
        !(await o("WAWebGroupRootKeyParticipants").isMeStoredParticipant(e))
      ) {
        var n = await o("WAWebGroupQueryGroupJob").queryGroupJob(e),
          r = n.status;
        if (r !== "success") return;
      }
      if (
        ((t = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) == null
          ? void 0
          : t.serverKeyId) == null
      ) {
        var a = await o("WAWebGroupRootKeyServerRefresh").fetchServerGroupKey(
          e,
        );
        (a == null ? void 0 : a.groupEncryptionKey) != null &&
          (await o("WAWebGroupRootKeyServerState").recordServerGroupKey(e, a));
      }
      await o("WAWebGroupRootKeyCandidate").adoptPublishedCandidate(e);
    }
    l.createGroupWithMembershipFormKeys = u;
  },
  98,
);
