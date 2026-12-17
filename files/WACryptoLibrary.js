__d(
  "WACryptoLibrary",
  [
    "WACryptoLibraryConfig",
    "WACryptoUtils",
    "WAJids",
    "WALockMap",
    "WALogger",
    "WAResultOrError",
    "WASignalCipher",
    "WASignalGroupCipher",
    "WASignalGroupSession",
    "WASignalKeys",
    "WASignalOther",
    "WASignalSessions",
    "WASignalSignatures",
    "WASignalWhitepaper",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = o("WALockMap").makeLockMap(6e4),
      c = [],
      d = 300;
    function m(e) {
      (c.push(e), c.length >= d && c.shift());
    }
    async function p(e, t) {
      m("createOutgoingSession");
      var n = I(t),
        r = n.signedKey,
        a = await o("WASignalSignatures").verifyMsgSignalVariant(
          n.identity,
          r.publicKey,
          r.signature,
        );
      if (!a)
        return (
          m("createOutgoingSession: errSignalInvalidKey"),
          o("WAResultOrError").makeError("errSignalInvalidKey")
        );
      var i = await o("WASignalWhitepaper").initiateSessionOutgoing(
        e,
        n,
        o("WASignalKeys").makeKeyPair(),
      );
      return o("WAResultOrError").makeResult(i);
    }
    async function _(t, n, r, a, i) {
      var l = t.handleNewSession,
        s = t.loadSession,
        c = t.loadSessionToKeep;
      m("establishOutgoingSession");
      var d = await p(n, a);
      if (!d.success) return d;
      var _ = d.value;
      return c == null
        ? o("WACryptoLibraryConfig").getCryptoLibraryConfig()
            .archiveReplacedSessionOnRebuild !== !0
          ? l(r, _, _.remote.pubKey, null, i)
          : u.lock([o("WAJids").extractUserJid(r)], async function () {
              var e = await s(r, "establishOutgoingSession");
              return l(
                r,
                e != null &&
                  o("WACryptoUtils").serializedPubKeysEqual(
                    e.remote.pubKey,
                    _.remote.pubKey,
                  )
                  ? o("WASignalSessions").archiveReplacedSession(_, e)
                  : _,
                _.remote.pubKey,
                null,
                i,
              );
            })
        : u.lock([o("WAJids").extractUserJid(r)], async function () {
            var t = await c(r, "establishOutgoingSession");
            return t != null &&
              o("WACryptoUtils").serializedPubKeysEqual(
                t.remote.pubKey,
                _.remote.pubKey,
              )
              ? (o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "establishOutgoingSession: kept the session the peer started",
                    ])),
                ),
                o("WAResultOrError").makeResult())
              : l(r, _, _.remote.pubKey, null, i);
          });
    }
    function f(e, t, n, r, a) {
      var i = e.handleNewSession,
        l = e.loadSession;
      return (
        m("encryptContent"),
        u.lock([o("WAJids").extractUserJid(t)], async function () {
          var e = null;
          do {
            var s = await l(t, "cryptoLibraryEncryptContent");
            if (s == null)
              return (
                m("encryptContent: errSignalInvalidKey"),
                o("WAResultOrError").makeError("errSignalInvalidKey")
              );
            if (
              r != null &&
              !o("WACryptoUtils").uint8ArraysEqual(r, s.remote.pubKey)
            )
              return (
                m("encryptContent: identity-mismatch"),
                o("WAResultOrError").makeError("identity-mismatch")
              );
            var u = await o("WASignalCipher").encryptMsg(s, n),
              c = u[0],
              d = u[1],
              p = await i(t, c, c.remote.pubKey);
            p.success
              ? (a == null || a(s.remote.pubKey),
                (e = o("WAResultOrError").makeResult(
                  babelHelpers.extends({}, d, { baseKey: c.aliceBaseKey }),
                )))
              : p.error;
          } while (e == null);
          return e;
        })
      );
    }
    function g(e, t, n, r, a) {
      var i = e.deleteKyberPreKey,
        l = e.handleNewSession,
        s = e.loadKyberPreKey,
        c = e.loadOneTimePreKey,
        d = e.loadSession,
        p = e.loadSignedPreKey;
      return (
        m("decryptContent"),
        u.lock([o("WAJids").extractUserJid(n)], async function () {
          var e = !1,
            u = await d(n, "decryptContent"),
            _;
          if (r.type === "pkmsg") {
            var f = o("WASignalCipher").deserializePkMsg(r.ciphertext);
            if (!f.success)
              return (
                m("decryptContent: errCryptoDeserialization"),
                o("WAResultOrError").makeError("errCryptoDeserialization")
              );
            var g = f.value,
              y = await h(
                {
                  loadSignedPreKey: p,
                  loadOneTimePreKey: c,
                  loadKyberPreKey: s != null ? s : null,
                },
                t,
                g,
                u,
              );
            if (!y.success) return y;
            _ = y.value;
          } else {
            r.type;
            var C = o("WASignalCipher").deserializeMsg(r.ciphertext);
            if (!C.success)
              return (
                m("decryptContent: errCryptoDeserialization"),
                o("WAResultOrError").makeError("errCryptoDeserialization")
              );
            var b = C.value,
              v = await o("WASignalCipher").decryptMsg(u, b);
            if (!v.success) return v;
            _ = v.value;
          }
          var S = _,
            R = S.newSessionInfo;
          if (
            (R &&
              (R.newIdentity != null || R.usedPreKey != null) &&
              (await l(n, R.baseSession, R.newIdentity, R.usedPreKey)),
            (R == null ? void 0 : R.usedKyberPreKey) != null &&
              i != null &&
              (await i(R.usedKyberPreKey)),
            !e)
          ) {
            var L = R == null ? void 0 : R.baseSession.remote.pubKey;
            (await a(new Uint8Array(_.plaintext), L), (e = !0));
          }
          return (
            await l(n, _.updatedSession, _.updatedSession.remote.pubKey),
            o("WAResultOrError").makeResult()
          );
        })
      );
    }
    async function h(e, t, n, r) {
      var a = e.loadKyberPreKey,
        i = e.loadOneTimePreKey,
        l = e.loadSignedPreKey;
      m("decryptPkMsg");
      var s = o("WASignalCipher").findMatchingSession(r, n.sessionBaseKey);
      if (!s.success) return s;
      var u = s.value;
      if (u) {
        var c = await o("WASignalCipher").decryptMsgFromSession(u, n);
        if (!c.success) return c;
        var d = c.value,
          p = d[0],
          _ = d[1];
        return o("WAResultOrError").makeResult({
          newSessionInfo: null,
          updatedSession: p,
          plaintext: _,
        });
      } else {
        var f = n.localOneTimeKeyId,
          g = await l(n.localSignedPreKeyId),
          h = f == null ? null : await i(f),
          y = null;
        n.kyberPreKeyId != null &&
          n.kyberCiphertext != null &&
          a != null &&
          (y = await a(n.kyberPreKeyId));
        var C = await o("WASignalCipher").decryptPkMsgWithNewSession(t, r, n, {
          localSignedPreKey: g,
          localOneTimeKey: h,
          localKyberPreKey: y != null ? { secretKey: y.secretKey } : null,
        });
        if (!C.success) return C;
        var b = C.value,
          v = b.baseSession,
          S = b.newIdentity,
          R = b.plaintext,
          L = b.updatedSession;
        return o("WAResultOrError").makeResult({
          newSessionInfo: {
            newIdentity: S,
            baseSession: v,
            usedPreKey: f,
            usedKyberPreKey:
              y != null && y.shouldDeleteAfterUse !== !1
                ? n.kyberPreKeyId
                : null,
          },
          updatedSession: L,
          plaintext: R,
        });
      }
    }
    function y(e, t, n, r) {
      return (
        m("decryptMsgWithoutSaving"),
        u.lock([o("WAJids").extractUserJid(t)], async function () {
          var a = o("WASignalCipher").deserializeMsg(n);
          if (!a.success)
            return o("WAResultOrError").makeError("errCryptoDeserialization");
          var i = a.value,
            l = await e(t, "decryptMsgWithoutSaving");
          if (l == null)
            return o("WAResultOrError").makeError("errSignalNoSession");
          if (i.counter - C(l, i.ratchetPubKey) >= r)
            return o("WAResultOrError").makeError("errCounterTooFarAhead");
          var s = await o("WASignalCipher").decryptMsg(l, i);
          return s.success
            ? o("WAResultOrError").makeResult(s.value.plaintext)
            : o("WAResultOrError").makeError(s.error);
        })
      );
    }
    function C(e, t) {
      var n = v(e, t);
      if (n != null) return n;
      for (var r of e.prevSessions) {
        var o = v(b(r), t);
        if (o != null) return o;
      }
      return 0;
    }
    function b(e) {
      try {
        return o("WASignalSessions").parseSession(e);
      } catch (e) {
        return null;
      }
    }
    function v(e, t) {
      var n;
      return e == null ||
        (n = e.recvChains.find(function (e) {
          return o("WACryptoUtils").serializedPubKeysEqual(e.ratchetPubKey, t);
        })) == null
        ? void 0
        : n.nextMsgIndex;
    }
    function S(e, t, n, r) {
      var a = e.loadSenderKeySession,
        i = e.saveSenderKeySession;
      return (
        m("encryptGroupContent"),
        u.lock([t, o("WAJids").extractUserJid(n)], async function () {
          var e = null;
          do {
            var l = await a(t, n);
            if (!l.success) return o("WAResultOrError").makeError(l.error);
            var s = l.value,
              u = await o("WASignalGroupCipher").encryptSenderKeyMsgWithSession(
                s,
                r,
              );
            if (u.success) {
              var c = u.value,
                d = c[0],
                p = c[1];
              await i({ author: n, groupId: t, updated: d });
              var _ = s.senderKeyStates[s.senderKeyStates.length - 1];
              e = o("WAResultOrError").makeResult({
                ciphertext: { ciphertext: p, type: "skmsg" },
                senderKeyId: _.senderKeyId,
                senderKeyDistributionProto: o(
                  "WASignalGroupCipher",
                ).createSenderKeyDistributionProto(
                  o("WASignalGroupSession").convertFromRawToSenderKeyState(_),
                ),
              });
            } else
              return (
                m("encryptGroupContent: sender-key-no-session"),
                o("WAResultOrError").makeError("sender-key-no-session")
              );
          } while (e == null);
          return e;
        })
      );
    }
    function R(e, t, n, r, a) {
      var i = e.loadSenderKeySession,
        l = e.saveSenderKeySession;
      return (
        m("decryptGroupContent"),
        u.lock([t, o("WAJids").extractUserJid(n)], async function () {
          var e = !1,
            u = await i(t, n);
          if (!u.success)
            return (
              o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[WACryptoLibrary] Unable to load sender key session for group during decryptGroupContent: ",
                    ", author: ",
                    "",
                  ])),
                t,
                n,
              ),
              o("WAResultOrError").makeError(u.error)
            );
          var c = o("WASignalGroupCipher").deserializeSenderKeyMsg(r);
          if (!c.success)
            return (
              m("decryptGroupContent: errCryptoDeserialization"),
              o("WAResultOrError").makeError("errCryptoDeserialization")
            );
          var d = u.value,
            p = await o("WASignalGroupCipher").decryptSenderKeyMsgFromSession(
              d,
              c.value,
            );
          if (!p.success) return p;
          var _ = p.value,
            f = _[0],
            g = _[1];
          return (
            e || (await a(new Uint8Array(g)), (e = !0)),
            await l({ author: n, groupId: t, updated: f }),
            o("WAResultOrError").makeResult()
          );
        })
      );
    }
    function L(e, t, n, r) {
      var a = e.loadSenderKeySession,
        i = e.saveSenderKeySession;
      return (
        m("saveSenderKeySession"),
        u.lock([t, o("WAJids").extractUserJid(n)], async function () {
          var e = null;
          if (a) {
            var l = await a(t, n);
            e = l.success ? l.value : null;
          }
          var s = await o(
            "WASignalGroupCipher",
          ).processSenderKeyDistributionMsg(r, e);
          if (!s.success) return s;
          var u = s.value;
          return (
            await i({ author: n, groupId: t, updated: u }),
            o("WAResultOrError").makeResult()
          );
        })
      );
    }
    function E(e, t, n, r) {
      var a = e.saveSenderKeySession;
      return (
        m("rotateGroupSenderKey"),
        u.lock([t, o("WAJids").extractUserJid(n)], async function () {
          var e =
              await o("WASignalWhitepaper").initiateSenderKeySessionOutgoing(r),
            i = e.senderKeyStates[0].senderKeyId;
          return (
            await a({ author: n, groupId: t, updated: e }),
            { senderKeyId: i }
          );
        })
      );
    }
    async function k(e, t, n) {
      var r = e.loadSenderKeySession,
        a = e.saveSenderKeySession;
      m("createSenderKeyDistributionMsg");
      var i = await r(t, n),
        l = i.error;
      if (!i.success && l === "errLoadSenderKeySession") {
        var s = await o("WASignalKeys").makeKeyPair();
        (await E({ saveSenderKeySession: a }, t, n, s), (i = await r(t, n)));
      }
      if (i.success) {
        var u = i.value.senderKeyStates.slice(-1);
        if (u.length > 0)
          return o("WAResultOrError").makeResult(
            o("WASignalGroupCipher").createSenderKeyDistributionProto(
              o("WASignalGroupSession").convertFromRawToSenderKeyState(u[0]),
            ),
          );
      }
      return (
        m("createSenderKeyDistributionMsg: errGetSenderKeyProto"),
        o("WAResultOrError").makeError("errGetSenderKeyProto")
      );
    }
    function I(e) {
      var t = e.identity,
        n = e.oneTimeKey,
        r = e.regId,
        a = e.signedKey;
      m("sanitizeInitialSessionInfo");
      var i = o("WASignalKeys").castToSerializedPubKey(a.publicKey);
      return {
        regId: o("WASignalOther").castRegistrationId(r),
        identity: o("WASignalKeys").castToSerializedPubKey(t),
        signedKey: {
          id: o("WASignalKeys").castToSignedPreKeyId(a.id),
          publicKey: i,
          signature: o("WASignalOther").ensureSize(a.signature, 64),
        },
        oneTimeKey: n && {
          id: o("WASignalKeys").castToPreKeyId(n.id),
          publicKey: o("WASignalKeys").castToSerializedPubKey(n.publicKey),
        },
        ratchetKey: i,
      };
    }
    ((l.createOutgoingSession = p),
      (l.establishOutgoingSession = _),
      (l.encryptContent = f),
      (l.decryptContent = g),
      (l.decryptMsgWithoutSaving = y),
      (l.encryptGroupContent = S),
      (l.decryptGroupContent = R),
      (l.saveSenderKeySession = L),
      (l.rotateGroupSenderKey = E),
      (l.createSenderKeyDistributionMsg = k));
  },
  98,
);
