__d(
  "WAWebGroupRootKeyRetryPayload",
  [
    "WALogger",
    "WAWebBackendErrors",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupQueryGroupJob",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyRecipientEligibility",
    "WAWebGroupRootKeyShareEntries",
    "WAWebGroupRootKeyStore",
    "WAWebLidMigrationUtils",
    "WAWebParseMexGroupEncryptionKey",
    "WAWebProtobufsE2E.pb",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e) {
      var t = e.group,
        n = e.payload,
        r = e.requester,
        a = await u(t, r, n);
      if (a == null) return null;
      e: {
        var i = n;
        if (
          ((typeof i == "object" && i !== null) || typeof i == "function") &&
          i.kind === "share" &&
          "history" in i &&
          "requestedKeyId" in i
        ) {
          var l = i.history,
            s = i.requestedKeyId;
          return m(t, l === "all" ? "trusted" : l, s, a.serverKey);
        }
        if (
          ((typeof i == "object" && i !== null) || typeof i == "function") &&
          i.kind === "request" &&
          "keyId" in i
        ) {
          var c,
            _ = i.keyId;
          return p(t, _, d(n), (c = a.serverKey) == null ? void 0 : c.keyId);
        }
        if (
          ((typeof i == "object" && i !== null) || typeof i == "function") &&
          i.kind === "verification" &&
          "keyId" in i &&
          "keyFingerprint" in i &&
          "requestId" in i
        ) {
          var f = i.keyId,
            g = i.keyFingerprint,
            h = i.requestId;
          return (await o("WAWebGroupRootKeyStore").getUnexpiredGroupRootKey(
            t,
            f,
          )) == null
            ? null
            : {
                type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                  .MEMBERSHIP_FORM_KEY_FINGERPRINT_VERIFICATION,
                membershipFormKeyFingerprintVerification: {
                  requestId: h,
                  keyId: String(f),
                  keyFingerprint: g,
                },
              };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            i,
        );
      }
    }
    async function u(e, t, n) {
      if (
        !c(n) ||
        !o("WAWebGroupRootKeyRecipientEligibility").isEligibleRootKeyRecipient(
          t,
        ) ||
        (await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(e))
      )
        return null;
      var a = await o("WAWebGroupQueryGroupJob")
        .fetchGroupInfoWithBotFallback({ groupId: e.toString() })
        .then(async function (t) {
          var n = t.response;
          return n != null &&
            n.groupInfo.hasIncompleteParticipantInformation === !0 &&
            n.groupInfo.acp2Enabled !== !0
            ? (
                await o(
                  "WAWebGroupQueryGroupJob",
                ).fetchGroupInfoWithBotFallback({
                  groupId: e.toString(),
                  queryContext: "missing_participant_identification",
                })
              ).response
            : n;
        })
        .catch(function (e) {
          if (
            e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
            (e.statusCode === 403 || e.statusCode === 404)
          )
            return null;
          throw e;
        });
      if (a == null) return null;
      var i = a.groupInfo,
        l = a.participantPhashMatch,
        s = a.serverGroupKeyData,
        u = o("WAWebParseMexGroupEncryptionKey").parseMexServerGroupKey(s);
      if (i.acp2Enabled === !0) return null;
      if (l || i.hasIncompleteParticipantInformation === !0)
        throw r("err")(
          "[group-root-key] retry requires a complete group roster",
        );
      var m = i.participants.find(function (e) {
          var t = e.id;
          return o("WAWebUserUtils").isMeAccount(t);
        }),
        p = o("WAWebWidFactory").asUserWidOrThrow(t),
        _ = o("WAWebLidMigrationUtils").toUserLid(p),
        f = i.participants.find(function (e) {
          var t = e.id,
            n = e.lid;
          return t.equals(p) || (_ != null && (_.equals(t) || _.equals(n)));
        });
      return m == null || f == null || (d(n) && !f.isAdmin && !f.isSuperAdmin)
        ? null
        : { serverKey: u == null ? void 0 : u.groupEncryptionKey };
    }
    function c(e) {
      return (
        e.kind !== "verification" ||
        o("WAWebGroupMembershipFormGating").isPostJoinVerificationEnabled()
      );
    }
    function d(e) {
      return (
        e.kind === "verification" ||
        (e.kind === "request" && e.adminsOnly === !0)
      );
    }
    async function m(t, n, a, i) {
      var l = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(t);
      if (l == null || i == null || l.keyId !== i.keyId)
        throw r("err")(
          "[group-root-key] current key unavailable to retry a share",
        );
      if (
        !(await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
          l.rootKey,
          i.publicKeyPayload.slice().buffer,
        ))
      )
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] did not retry a share with an unverified current key",
              ])),
          ),
          null
        );
      var s = await o("WAWebGroupRootKeyShareEntries").getShareKeyEntries(
        t,
        l,
        n,
        a,
      );
      return {
        type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_SHARE,
        groupRootKeyShare: { keys: s },
      };
    }
    async function p(e, t, n, r) {
      var a = Date.now();
      if (t == null) {
        var i,
          l = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
          s =
            r != null
              ? r
              : (i = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(
                    e,
                  )) == null
                ? void 0
                : i.serverKeyId;
        if (l != null && l.keyId === s) return null;
      } else {
        var u = n
          ? await o("WAWebGroupRootKeyStore").getCheckableGroupRootKey(e, t, a)
          : await o("WAWebGroupRootKeyStore").getUnexpiredGroupRootKey(e, t, a);
        if (
          u != null ||
          (await o("WAWebGroupRootKeyStore").isGroupRootKeyIdExpired(e, t, a))
        )
          return null;
      }
      return {
        type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_REQUEST,
        groupRootKeyRequest: { keyId: t != null ? String(t) : void 0 },
      };
    }
    ((l.rebuildGroupRootKeyRetry = s), (l.isRetryPayloadEnabled = c));
  },
  98,
);
