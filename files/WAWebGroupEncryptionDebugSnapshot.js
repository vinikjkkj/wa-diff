__d(
  "WAWebGroupEncryptionDebugSnapshot",
  [
    "WAWebABPropsCache",
    "WAWebApiDeferredMessagesStorage",
    "WAWebApiHydrateWidsUtil",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebDBGroupsGroupMetadata",
    "WAWebGroupEncryptionDebugGating",
    "WAWebGroupEncryptionDebugResults",
    "WAWebGroupMembershipFormContentAnswersDecoder",
    "WAWebGroupMembershipFormProto",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyStore",
    "WAWebLidMigrationUtils",
    "WAWebMembershipFormCrypto",
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebParsedProtocolMsgType",
    "WAWebProtobufsE2E.pb",
    "decodeProtobuf",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 20;
    async function s(e, t) {
      var n;
      if (!o("WAWebGroupEncryptionDebugGating").isGroupEncryptionDebugEnabled())
        throw r("err")("Group encryption diagnostics require a debug build");
      var a = await Promise.all([
          o("WAWebGroupRootKeyParticipants").getGroupMembers(e),
          o(
            "WAWebGroupRootKeyCompanionRestriction",
          ).isGroupRestrictedForCompanions(e),
          f(e),
        ]),
        i = a[0],
        l = a[1],
        s = a[2],
        p = u(s);
      if (l || (i == null ? void 0 : i.isMeParticipant) !== !0)
        return babelHelpers.extends({}, p, {
          status: l
            ? "Restricted group: Web doesn't hold group keys here"
            : "Can't check yet: membership in this group not confirmed",
        });
      var _ = await Promise.all([
          o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
          o("WAWebGroupRootKeyStore").getPastGroupRootKeys(e, Date.now()),
        ]),
        h = _[0],
        y = _[1],
        C = _[2],
        b = C.map(function (e) {
          return e.keyId;
        }),
        v = await c(h, y);
      ((n = p.recovery).push.apply(n, d(h)),
        p.details.push(
          g("Last known server key", h == null ? void 0 : h.serverKeyId),
          g("This device's current key", y == null ? void 0 : y.keyId),
          g("This device's older keys", b.join(", ") || "None"),
          g(
            "Last key asked for",
            h == null ? void 0 : h.lastRecoveryRequestKeyId,
          ),
        ));
      var S = babelHelpers.extends({}, p, { status: v });
      if (!i.isMeAdmin || t == null)
        return (p.issues.push("Only admins see join requests"), S);
      var R = new Set(b);
      return (y != null && R.add(y.keyId), m(e, S, R, t));
    }
    function u(e) {
      var t = [],
        n = [],
        r = o("WAWebModelStorageUtils").getStorage().versions.getMax(),
        a = o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore(),
        i = [
          g("Database version (model-storage)", r),
          g("Key tables", a ? "ready" : "unavailable"),
        ];
      a ||
        t.push(
          "Storage version " +
            r +
            ": can't store group keys (needs " +
            String(
              o("WAWebModelStorageVersions").groupRootKeyStateCreateTable(),
            ) +
            ")",
        );
      for (var l of [
        "group_enc_key_enabled",
        "group_membership_form_gem_enabled",
      ]) {
        var s = o("WAWebABPropsCache").peekABPropConfigValue(l).value === !0;
        (i.push(g(l, s ? "on" : "off")), s || t.push(l + " is off"));
      }
      if (e == null) t.push("Couldn't check for saved key shares");
      else if (e > 0) {
        var u = a ? "for later" : "until storage is ready";
        n.push("Key shares saved " + u + ": " + e);
      }
      return {
        issues: t,
        recovery: n,
        details: i,
        submissions: null,
        omitted: 0,
      };
    }
    async function c(e, t) {
      var n = e == null ? void 0 : e.serverKeyId;
      if (t == null)
        return (function (e) {
          if (e === void 0) return "No key information on this device yet";
          if (e === null) return "The server last reported no group key";
          {
            var t = e;
            return (
              "This device is missing key " + t + ", the last known server key"
            );
          }
        })(n);
      var r = "Key " + t.keyId;
      if (n != null && n !== t.keyId)
        return (
          "This device has key " +
          t.keyId +
          ". The last known server key is " +
          n +
          "."
        );
      var a = e == null ? void 0 : e.serverGroupPublicKey;
      if (n == null || a == null)
        return (
          r + " can't be checked: no server public key saved on this device"
        );
      var i = await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
        t.rootKey,
        a,
      );
      return i
        ? r + " matches the last known server key \u2713"
        : r +
            " doesn't match the last known server key despite having the same ID";
    }
    function d(e) {
      var t,
        n,
        r,
        o = [];
      (e == null ? void 0 : e.pendingKeyId) != null &&
        o.push(
          "Waiting for the server to confirm key " +
            e.pendingKeyId +
            ", created on this device",
        );
      var a = e == null ? void 0 : e.recoveryKeyId;
      if (
        a != null &&
        (e == null ? void 0 : e.recoveryStartedTs) != null &&
        ((t = e.recoveryTrigger) == null ? void 0 : t.startsWith("closed:")) !==
          !0
      ) {
        var i =
          e.lastRecoveryRequestKeyId === a ? e.lastRecoveryRequestTs : null;
        o.push(
          i != null
            ? "Asking members for key " +
                a +
                " (last asked " +
                new Date(i).toLocaleString() +
                ")"
            : "Trying to get key " + a + " from members",
        );
      }
      var l =
        (n =
          e == null || (r = e.pastKeyRecovery) == null
            ? void 0
            : r.filter(function (e) {
                return !e.stopped;
              })) != null
          ? n
          : [];
      return (
        l.length > 0 &&
          o.push(
            "Trying to get older keys from members: " +
              l
                .map(function (e) {
                  return e.keyId;
                })
                .join(", "),
          ),
        o
      );
    }
    async function m(t, n, r, a) {
      var i = await Promise.all([
          o("WAWebDBGroupsGroupMetadata").getGroupMetadata(t),
          o(
            "WAWebApiMembershipApprovalRequestStore",
          ).getMembershipApprovalRequestsWithFormAnswers(t),
        ]),
        l = i[0],
        s = i[1],
        u = l == null ? void 0 : l.membershipForm,
        c =
          u != null
            ? o(
                "WAWebGroupMembershipFormProto",
              ).decodeGroupMembershipFormRecord(new Uint8Array(u))
            : null,
        d = l == null ? void 0 : l.membershipFormKeyId,
        m = s.flatMap(function (e) {
          var t = e.id,
            n = e.membershipFormAnswers;
          return n != null ? [{ id: t, answers: n }] : [];
        });
      return babelHelpers.extends({}, n, {
        issues:
          d != null && !r.has(d)
            ? [].concat(n.issues, [
                "Missing key " + d + ", which new answers are encrypted to",
              ])
            : n.issues,
        details: [].concat(n.details, [
          g(
            "Questions in the form",
            (c == null ? void 0 : c.type) === "decoded"
              ? c.form.questions.length
              : "Unknown",
          ),
          g("New answers are encrypted to key", d),
        ]),
        submissions: m.slice(0, e).map(function (e) {
          var n = e.answers,
            o = e.id;
          return babelHelpers.extends({ name: a(o) }, p(t, o, n, r));
        }),
        omitted: Math.max(0, m.length - e),
      });
    }
    function p(e, t, n, r) {
      var a = new Uint8Array(n.payload);
      if (
        !o(
          "WAWebGroupMembershipFormContentAnswersDecoder",
        ).isEncryptedJoinRequestPayload(a)
      ) {
        var i =
          o(
            "WAWebGroupMembershipFormContentAnswersDecoder",
          ).decodePlainSubmission(a).type === "success";
        return {
          summary: i
            ? "Sent unencrypted \xB7 Web hides these"
            : "Unreadable answer format \xB7 Web hides these",
        };
      }
      var l = n.reportingToken,
        s = n.requestId;
      if (l == null)
        return { summary: "No reporting token \xB7 Web will hide the answers" };
      var u = "Reporting token: version " + l.version;
      if (s == null || s.trim() === "")
        return {
          detail: u,
          summary: "Missing request ID \xB7 Web will hide the answers",
        };
      var c = o("WAWebLidMigrationUtils").toUserLid(t),
        d =
          c != null
            ? o("WAWebGroupEncryptionDebugResults").lastDecryption(
                e,
                c,
                o(
                  "WAWebApiMembershipApprovalRequestStore",
                ).getMembershipFormAnswersVersion(n),
              )
            : null;
      return { detail: u, summary: d != null ? d : _(n.keyId, l, r) };
    }
    function _(e, t, n) {
      var r = t.token,
        a = t.version;
      if (
        r.byteLength !==
        o("WAWebMembershipFormCrypto").MEMBERSHIP_FORM_REPORTING_TOKEN_BYTES
      )
        return "Damaged reporting token \xB7 Web will hide the answers";
      if (
        a !== 1 &&
        a !==
          o("WAWebMembershipFormCrypto").MEMBERSHIP_FORM_REPORTING_TOKEN_VERSION
      )
        return (
          "Unsupported reporting token version " +
          a +
          " \xB7 Web will hide the answers"
        );
      var i = n.has(e) ? "has" : "doesn't have";
      return (
        "Inconclusive \u2014 no decryption result recorded. Requires key " +
        e +
        ", which this device " +
        i +
        "."
      );
    }
    async function f(e) {
      try {
        var t = await o(
            "WAWebApiDeferredMessagesStorage",
          ).getDeferredMessages(),
          n = 0;
        for (var r of t) {
          var a;
          if (
            !(
              r == null ||
              r.type !==
                o("WAWebParsedProtocolMsgType").PARSED_PROTOCOL_MESSAGE_TYPE
                  .GROUP_ROOT_KEY ||
              !o("WAWebApiHydrateWidsUtil").hydrateWids(r.info).chat.equals(e)
            )
          ) {
            var i = o("decodeProtobuf").decodeProtobuf(
              o("WAWebProtobufsE2E.pb").MessageSpec,
              r.plaintext,
            );
            (((a = i.protocolMessage) == null ? void 0 : a.type) ===
              o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                .GROUP_ROOT_KEY_SHARE ||
              i.groupRootKeyShare != null) &&
              n++;
          }
        }
        return n;
      } catch (e) {
        return null;
      }
    }
    function g(e, t) {
      return { label: e, value: String(t != null ? t : "None") };
    }
    l.getGroupEncryptionDebugSnapshot = s;
  },
  98,
);
