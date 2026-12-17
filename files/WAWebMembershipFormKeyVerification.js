__d(
  "WAWebMembershipFormKeyVerification",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseQueue",
    "WATimeUtils",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebCriticalEventWamEvent",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormSubmitQueue",
    "WAWebGroupQueryJob",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyMsgSend",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyStore",
    "WAWebLidMigrationUtils",
    "WAWebMembershipFormCrypto",
    "WAWebMembershipFormSecurityCheckNotice",
    "WAWebMembershipFormSubmissionIdentity",
    "WAWebMembershipFormTelemetry",
    "WAWebProtobufsE2E.pb",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormRequestStore",
      ).__setRef("WAWebMembershipFormKeyVerification"),
      _ = new (o("WAPromiseQueue").PromiseQueueMap)(),
      f = new (o("WAPromiseQueue").PromiseQueueMap)(),
      g = new Set(),
      h = new Set(),
      y = 256;
    function C(e) {
      return _.enqueue(e.toString(), function () {
        return b(e);
      });
    }
    async function b(t) {
      if (o("WAWebGroupMembershipFormGating").isPostJoinVerificationEnabled()) {
        var n = await v(t);
        if (
          !(
            n == null ||
            (await o(
              "WAWebGroupRootKeyCompanionRestriction",
            ).isGroupRestrictedForCompanions(t))
          )
        ) {
          var r = await L(n);
          if (r !== "unreadable") {
            if (r === "changed") {
              (o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] identity key changed since the request was sent; not sending the post-join verification",
                  ])),
              ),
                await S(t, n));
              return;
            }
            var a = await x(t);
            if (!(a == null || a.length === 0)) {
              var i = await o(
                "WAWebGroupRootKeyMsgSend",
              ).sendGroupRootKeyProtocolMsg({
                groupWid: t,
                retryPayload: {
                  kind: "verification",
                  requestId: n.requestId,
                  keyId: n.keyId,
                  keyFingerprint: n.keyFingerprint,
                },
                protocolMessage: {
                  type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                    .MEMBERSHIP_FORM_KEY_FINGERPRINT_VERIFICATION,
                  membershipFormKeyFingerprintVerification: {
                    requestId: n.requestId,
                    keyId: String(n.keyId),
                    keyFingerprint: n.keyFingerprint,
                  },
                },
                recipients: a,
              });
              i === !0 && (await S(t, n));
            }
          }
        }
      }
    }
    async function v(e) {
      var t = o("WAWebWidFactory").asGroupWidOrThrow(e);
      await o(
        "WAWebGroupMembershipFormSubmitQueue",
      ).waitForGroupMembershipFormSubmits(t);
      var n = await p.load(),
        r = n.getGroupMembershipFormKeyCheck;
      return r(t);
    }
    async function S(e, t) {
      var n = t.keyFingerprint,
        r = t.requestId,
        a = await p.load(),
        i = a.deleteGroupMembershipFormKeyFingerprint;
      await i(o("WAWebWidFactory").asGroupWidOrThrow(e), r, n);
    }
    async function R(e) {
      var t = e.groupWid,
        n = e.keyFingerprint,
        r = e.keyId,
        a = e.requestId,
        i = e.sender,
        l = e.sentAtMs;
      if (
        !o("WAWebGroupMembershipFormGating").isPostJoinVerificationEnabled() ||
        a == null ||
        r == null ||
        n == null
      )
        return "processed";
      var u = await $(t, i);
      if (u !== "admin_with_member")
        return u === "unknown" ? "retry_later" : "processed";
      var c = o("WAWebWidFactory").asUserWidOrThrow(i);
      return f.enqueue(t.toString() + ":" + c.toString(), async function () {
        var e = async function (n) {
            try {
              await I(t, c, a, r, l);
            } catch (e) {
              throw (n || A(t, c, a + ":" + r, "mismatch", "no_record"), e);
            }
          },
          u = "unverifiable",
          d = null;
        try {
          u = await N(t, i, a, r, n);
        } catch (e) {
          d = e;
        }
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] key fingerprint check in ",
              ": ",
              "",
            ])),
          t.toLogString(),
          u,
        );
        var m = await E(
          t,
          i,
          a,
          t.toString() + ":" + c.toString() + ":" + a + ":" + r,
          e,
          u === "mismatch",
          d != null,
        );
        if (m === "retry_later") return "retry_later";
        if (d != null) throw d;
        return (A(t, c, a + ":" + r, u, m), "processed");
      });
    }
    async function L(e) {
      var t = e.identityKeyHash;
      if (
        t == null ||
        !o("WAWebGroupMembershipFormGating").isGroupMembershipFormGemEnabled()
      )
        return "same";
      var n = await o(
        "WAWebMembershipFormSubmissionIdentity",
      ).getOwnIdentityKeyHash();
      return n == null
        ? "unreadable"
        : o("WAWebGroupRootKeyCrypto").constantTimeEqual(n, t)
          ? "same"
          : "changed";
    }
    async function E(e, t, n, r, a, i, l) {
      var s = o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormGemEnabled()
          ? await o(
              "WAWebMembershipFormSubmissionIdentity",
            ).checkSubmissionIdentityRecord(e, t, n)
          : { record: null, result: "no_record" },
        c = s.record,
        d = s.result;
      o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[GMF] submission identity check in ",
            ": ",
            "",
          ])),
        e.toLogString(),
        d,
      );
      var m = d === "mismatch";
      return (
        m && k(r),
        (m || i) && (await a(m)),
        c == null || d === "unverifiable" || l
          ? d
          : (await o(
                "WAWebMembershipFormSubmissionIdentity",
              ).deleteCheckedSubmissionIdentityRecord(e, c))
            ? (h.delete(r), d)
            : "retry_later"
      );
    }
    function k(e) {
      if (!h.has(e)) {
        if (h.size >= y) {
          var t = h.values().next().value;
          t != null && h.delete(t);
        }
        (h.add(e), F("MembershipFormSubmissionIdentityMismatch"));
      }
    }
    async function I(e, t, n, r, a) {
      await o(
        "WAWebMembershipFormSecurityCheckNotice",
      ).addMembershipFormSecurityCheckNotice(e, t, await T(e, t, n, r, a));
    }
    async function T(e, t, n, r, a) {
      return (await D(e, t, n))
        ? n
        : "key:" +
            r +
            ":day:" +
            Math.floor(a / o("WATimeUtils").DAY_MILLISECONDS);
    }
    async function D(e, t, n) {
      try {
        var a = await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).getMembershipApprovalRequestFormAnswers(e, t);
        return (a == null ? void 0 : a.requestId) === n;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] pending request read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-key-check-pending-read-failed"),
          !1
        );
      }
    }
    async function x(e) {
      var t,
        n = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e);
      return (
        (n == null || n.otherAdmins.length === 0) &&
          (await o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
            id: e,
          }),
          (n = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e))),
        ((t = n) == null ? void 0 : t.isMeParticipant) === !0
          ? n.otherAdmins
          : null
      );
    }
    async function $(e, t) {
      var n = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e);
      if (n != null && P(n.others, t))
        return n.isMeAdmin ? "admin_with_member" : "not_admin_with_member";
      var a = await o("WAWebGroupQueryJob")
        .queryAndUpdateGroupMetadataById({ id: e })
        .then(function () {
          return o("WAWebGroupRootKeyParticipants").getGroupMembers(e);
        })
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] key check: group member refresh failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("gmf-key-check-member-refresh-failed", {
                sampling: 0.01,
              }),
            null
          );
        });
      return a == null
        ? "unknown"
        : a.isMeAdmin && P(a.others, t)
          ? "admin_with_member"
          : "not_admin_with_member";
    }
    function P(e, t) {
      var n = o("WAWebWidFactory").asUserWidOrThrow(t),
        r = o("WAWebLidMigrationUtils").toUserLid(n);
      return e.some(function (e) {
        return (
          e.equals(n) ||
          (r != null && r.equals(o("WAWebLidMigrationUtils").toUserLid(e)))
        );
      });
    }
    async function N(e, t, n, r, a) {
      var i = await Promise.all([
          o(
            "WAWebMembershipFormSubmissionIdentity",
          ).getSubmissionKeyFingerprint(e, t, n, r),
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
          o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
        ]),
        l = i[0],
        s = i[1],
        u = i[2];
      if (l != null)
        return o("WAWebGroupRootKeyCrypto").constantTimeEqual(l, a)
          ? "match"
          : "mismatch";
      var c = u == null ? void 0 : u.serverKeyId;
      if (c == null || r > c) return "unverifiable";
      var d =
        r === c
          ? M(s, r)
          : await o("WAWebGroupRootKeyStore").getCheckableGroupRootKey(e, r);
      return d == null
        ? "unverifiable"
        : (await w(d, r, a))
          ? "match"
          : "mismatch";
    }
    function M(e, t) {
      return e != null && e.keyId === t ? e.rootKey : null;
    }
    async function w(e, t, n) {
      var r = await o("WAWebMembershipFormCrypto").computeKeyFingerprint(
        await o("WAWebMembershipFormCrypto").deriveMembershipFormPublicKeys(e),
        t,
      );
      return o("WAWebGroupRootKeyCrypto").constantTimeEqual(r, n);
    }
    function A(e, t, n, r, a) {
      var i = a === "mismatch",
        l = a === "request_id_mismatch" && r !== "mismatch";
      if (!(r === "unverifiable" && !i && !l)) {
        o("WAWebMembershipFormTelemetry").logKeyFingerprintVerification(
          babelHelpers.extends(
            {
              claim: t.toString() + ":" + n,
              groupWid: e,
              identityMismatched: i,
            },
            l ? { requestIdMismatched: !0 } : {},
            { matched: r === "match" },
          ),
        );
        var s = e.toString() + ":" + t.toString();
        r === "mismatch" &&
          !i &&
          !g.has(s) &&
          (g.add(s), F("MembershipFormKeyFingerprintMismatch"));
      }
    }
    function F(e) {
      try {
        new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
          name: e,
        }).commit();
      } catch (e) {
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to report a Membership Form mismatch",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-mismatch-report-failed", {
            sampling: 0.01,
          });
      }
    }
    ((l.sendSavedSubmissionVerification = C), (l.verifyKeyFingerprint = R));
  },
  98,
);
