__d(
  "WAWebMembershipFormSubmissionIdentity",
  [
    "WACryptoSha256",
    "WALogger",
    "WAPromiseEach",
    "WAPromiseQueue",
    "WATimeUtils",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyStore",
    "WAWebIdentityApiUtils",
    "WAWebLidMigrationUtils",
    "WAWebSignalProtocolStore",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 5,
      c = new (o("WAPromiseQueue").PromiseQueueMap)(),
      d = 30 * o("WATimeUtils").DAY_MILLISECONDS;
    function m(e) {
      var t = e.groupWid,
        n = e.identityPublicKey,
        r = e.isStillPending,
        a = e.keyFingerprint,
        i = e.keyId,
        l = e.requestId,
        s = e.requestorLid;
      return k(t, async function (e) {
        if (r != null && !(await r())) return e;
        var t = o("WAWebWidToJid").userLidtoLidUserJid(s),
          u = babelHelpers.extends(
            { requestorLid: t },
            l != null && { requestId: l },
            {
              identityHash: (await I(n)).slice().buffer,
              keyId: i,
              keyFingerprint: a.slice().buffer,
            },
          ),
          c = e.find(function (e) {
            return e.requestorLid === t;
          });
        return c != null && E(c, u)
          ? e
          : [].concat(
              e.filter(function (e) {
                return e !== c;
              }),
              [u],
            );
      });
    }
    async function p(e, t, n, r) {
      var o = await S(e, t);
      return o != null && o.requestId === n && o.keyId === r
        ? new Uint8Array(o.keyFingerprint)
        : null;
    }
    async function _(e, t, n) {
      var r = await S(e, t);
      return (r == null ? void 0 : r.requestId) == null
        ? { record: null, result: "no_record" }
        : r.requestId !== n
          ? { record: null, result: "request_id_mismatch" }
          : { record: r, result: await g(r, t) };
    }
    function f(e, t) {
      return c.enqueue(e.toString(), async function () {
        var n,
          r = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
          a =
            (n = r == null ? void 0 : r.membershipFormIdentityRecords) != null
              ? n
              : [],
          i = a.find(function (e) {
            return e.requestorLid === t.requestorLid;
          });
        if (i == null) return !0;
        if (!E(i, t)) return !1;
        var l = a.filter(function (e) {
          return e !== i;
        });
        return (
          await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(e, {
            membershipFormIdentityRecords: l.length > 0 ? l : null,
          }),
          !0
        );
      });
    }
    async function g(t, n) {
      var r = await o("WAWebIdentityApiUtils").getAllIdentityKeysBytes([n]),
        a = r[0];
      return a == null
        ? (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] no stored identity for the device that sent a post-join verification",
              ])),
          ),
          "unverifiable")
        : L(t, await I(a))
          ? "match"
          : "mismatch";
    }
    function h(e, t, n) {
      var r = new Set(t.map(R));
      return k(e, async function (t) {
        if (
          !t.some(function (e) {
            return r.has(e.requestorLid);
          })
        )
          return t;
        var a = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e);
        if (a == null) return t;
        var i = new Set(a.others.map(R)),
          l = await o(
            "WAWebApiMembershipApprovalRequestStore",
          ).getMembershipApprovalRequests(e);
        for (var s of l) {
          var u = s.id,
            c = s.t;
          (n == null || c >= n) && i.add(R(u));
        }
        return t.filter(function (e) {
          return (
            !r.has(e.requestorLid) ||
            i.has(e.requestorLid) ||
            (n == null && e.memberSinceTs != null)
          );
        });
      });
    }
    async function y(e) {
      var t = await o("WAWebGroupRootKeyStore").getAllGroupRootKeyStates();
      await o("WAPromiseEach").promiseEach(
        t.filter(function (e) {
          return e.membershipFormIdentityRecords != null;
        }),
        function (t) {
          var n = o("WAWebWidFactory").createWid(t.groupJid);
          return k(n, async function (t) {
            var r = await o("WAWebGroupRootKeyParticipants").getGroupMembers(n);
            if (r == null)
              return t.filter(function (t) {
                return !b(t, e);
              });
            var a = await o(
              "WAWebApiMembershipApprovalRequestStore",
            ).getMembershipApprovalRequests(n);
            return C(
              t,
              new Set(r.others.map(R)),
              new Set(
                a.map(function (e) {
                  var t = e.id;
                  return R(t);
                }),
              ),
              e,
            );
          });
        },
      );
    }
    function C(e, t, n, r) {
      return e.flatMap(function (e) {
        if (b(e, r)) return [];
        var o = e.memberSinceTs,
          a = e.requestorLid;
        return o == null && (t.has(a) || !n.has(a))
          ? [babelHelpers.extends({}, e, { memberSinceTs: r })]
          : [e];
      });
    }
    function b(e, t) {
      return e.memberSinceTs != null && t - e.memberSinceTs >= d;
    }
    async function v() {
      var e = await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .getIdentityKeyPair();
      return e != null ? I(new Uint8Array(e.pubKey)) : null;
    }
    async function S(e, t) {
      var n,
        r = R(t),
        a = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
      return r == null
        ? null
        : a == null || (n = a.membershipFormIdentityRecords) == null
          ? void 0
          : n.find(function (e) {
              return e.requestorLid === r;
            });
    }
    function R(e) {
      var t = o("WAWebLidMigrationUtils").toUserLid(
        o("WAWebWidFactory").asUserWidOrThrow(e),
      );
      return t != null ? o("WAWebWidToJid").userLidtoLidUserJid(t) : null;
    }
    function L(e, t) {
      return o("WAWebGroupRootKeyCrypto").constantTimeEqual(
        new Uint8Array(e.identityHash),
        t,
      );
    }
    function E(e, t) {
      return (
        e.requestId === t.requestId &&
        e.keyId === t.keyId &&
        L(e, new Uint8Array(t.identityHash)) &&
        o("WAWebGroupRootKeyCrypto").constantTimeEqual(
          new Uint8Array(e.keyFingerprint),
          new Uint8Array(t.keyFingerprint),
        )
      );
    }
    function k(e, t) {
      return c
        .enqueue(e.toString(), async function () {
          var n,
            r = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
            a =
              (n = r == null ? void 0 : r.membershipFormIdentityRecords) != null
                ? n
                : [],
            i = await t(a);
          (i.length === a.length &&
            i.every(function (e, t) {
              return e === a[t];
            })) ||
            (await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
              e,
              {
                membershipFormIdentityRecords:
                  i.length > 0 ? [].concat(i) : null,
              },
            ));
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] failed to update the submission identity records",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-identity-records-update-failed");
        });
    }
    async function I(e) {
      var t =
        e.length === o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES + 1 &&
        e[0] === u
          ? e.slice(1)
          : e;
      return new Uint8Array(await o("WACryptoSha256").sha256(t));
    }
    ((l.recordSubmissionIdentity = m),
      (l.getSubmissionKeyFingerprint = p),
      (l.checkSubmissionIdentityRecord = _),
      (l.deleteCheckedSubmissionIdentityRecord = f),
      (l.deleteSubmissionIdentityRecords = h),
      (l.pruneSubmissionIdentityRecords = y),
      (l.getOwnIdentityKeyHash = v),
      (l.hashIdentityKey = I));
  },
  98,
);
