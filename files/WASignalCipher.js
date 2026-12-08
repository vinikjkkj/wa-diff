__d(
  "WASignalCipher",
  [
    "WABinary",
    "WACryptoCurveKeyCanonicalCheck",
    "WACryptoDependencies",
    "WACryptoLibraryConfig",
    "WACryptoUtils",
    "WAResultOrError",
    "WASignalKeys",
    "WASignalOther",
    "WASignalSessions",
    "WASignalSignatures",
    "WASignalWhisperTextProtocol.pb",
    "WASignalWhitepaper",
    "decodeProtobuf",
    "encodeProtobuf",
    "gkx",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("WASignalPQXDH").__setRef("WASignalCipher"),
      s = 8,
      u = 2e3;
    async function c(e, t) {
      var n,
        r =
          (n = e.sessionVersion) != null
            ? n
            : o("WASignalSessions").FORMAT_VERSION,
        a = e.sendChain,
        i = await o("WASignalWhitepaper").deriveMsgKey(
          a.nextMsgIndex,
          a.chainKey,
        ),
        l = i[0],
        u = i[1],
        c = await S(u),
        d = c.cipherKey,
        m = c.macKey,
        p = await o("WACryptoDependencies")
          .getCrypto()
          .subtle.encrypt({ name: "AES-CBC", iv: u.iv }, d, t),
        _ = new (o("WABinary").Binary)();
      (_.writeByteArray(e.local.pubKey), _.writeByteArray(e.remote.pubKey));
      var f = _.size(),
        g =
          o("WACryptoLibraryConfig").getCryptoLibraryConfig()
            .isPq1on1MessageEnabled === !0;
      (g === !0
        ? _.writeUint8(C(r, r))
        : _.writeUint8(
            C(
              o("WASignalSessions").FORMAT_VERSION,
              o("WASignalSessions").FORMAT_VERSION,
            ),
          ),
        o("encodeProtobuf").encodeProtobuf(
          o("WASignalWhisperTextProtocol.pb").SignalMessageSpec,
          {
            ratchetKey: a.ratchetKey.serializedPubKey,
            counter: u.index,
            previousCounter: e.prevSendChainHighestIndex,
            ciphertext: p,
          },
          _,
        ));
      var h = _.readByteArrayView(),
        y = await v(m, h),
        b = h.subarray(f),
        R = o("WABinary")
          .Binary.build(b, new Uint8Array(y, 0, s))
          .readByteArrayView(),
        L,
        E,
        k = e.initialExchangeInfo;
      if (k != null) {
        var I,
          T = new (o("WABinary").Binary)(),
          D =
            o("WACryptoLibraryConfig").getCryptoLibraryConfig()
              .isPq1on1MessageEnabled === !0;
        (D === !0
          ? T.writeUint8(C(r, r))
          : T.writeUint8(
              C(
                o("WASignalSessions").FORMAT_VERSION,
                o("WASignalSessions").FORMAT_VERSION,
              ),
            ),
          o("encodeProtobuf").encodeProtobuf(
            o("WASignalWhisperTextProtocol.pb").PreKeySignalMessageSpec,
            {
              registrationId: e.local.regId,
              preKeyId: (I = k.remoteOneTimeId) != null ? I : void 0,
              signedPreKeyId: k.remoteSignedId,
              baseKey: k.localOneTimePubKey,
              identityKey: e.local.pubKey,
              message: R,
              kyberPreKeyId:
                D && k.kyberPreKeyId != null ? k.kyberPreKeyId : void 0,
              kyberCiphertext:
                D && k.kemCiphertext != null ? k.kemCiphertext : void 0,
            },
            T,
          ),
          (L = "pkmsg"),
          (E = T.readByteArrayView()));
      } else ((L = "msg"), (E = R));
      var x = o("WASignalSessions").makeSendChain(a.ratchetKey, u.index + 1, l),
        $ = o("WASignalSessions").updateChains(e, e.recvChains, x);
      return [$, { type: L, ciphertext: E }];
    }
    async function d(e, t) {
      if (e == null)
        return o("WAResultOrError").makeError("errSignalNoSession");
      var n = await g(e, t);
      if (n.success) {
        var r = n.value,
          a = r[0],
          i = r[1];
        return o("WAResultOrError").makeResult({
          newSessionInfo: null,
          updatedSession: a,
          plaintext: i,
        });
      } else {
        for (
          var l = e.prevSessions, s = n, u = 0;
          !s.success && u < l.length;
          u++
        ) {
          var c = o("WASignalSessions").maybeClearPendingPreKey(
              o("WASignalSessions").parseSession(l[u]),
            ),
            d = await g(c, t);
          if (d.success) {
            var m = d.value,
              p = m[0],
              _ = m[1],
              f = o("WASignalSessions").setPrevSessions(
                p,
                [o("WASignalSessions").detachSession(e)].concat(
                  l.slice(0, u),
                  l.slice(u + 1),
                ),
              ),
              h =
                !e ||
                !o("WACryptoUtils").serializedPubKeysEqual(
                  f.remote.pubKey,
                  e.remote.pubKey,
                )
                  ? f.remote.pubKey
                  : null;
            s = o("WAResultOrError").makeResult({
              newSessionInfo: {
                newIdentity: h,
                baseSession: c,
                usedPreKey: null,
              },
              updatedSession: f,
              plaintext: _,
            });
          }
        }
        return s;
      }
    }
    function m(e, t) {
      if (e == null) return o("WAResultOrError").makeResult(null);
      var n = e;
      if (R(n, t)) return o("WAResultOrError").makeResult(n);
      for (var r = n.prevSessions, a = 0; a < r.length; a++) {
        var i = o("WASignalSessions").parseSession(r[a]);
        if (R(i, t))
          return o("WAResultOrError").makeError("errSignalInvalidMsg");
      }
      return o("WAResultOrError").makeResult(null);
    }
    async function p(t, n, r, a) {
      var i,
        l,
        s = a.localSignedPreKey;
      if (s == null)
        return o("WAResultOrError").makeError("errSignalInvalidSignedPreKey");
      var u = o("WASignalSignatures").deserializeSignedPreKey(s);
      if (u == null)
        return o("WAResultOrError").makeError(
          "errSignalSignedPreKeyDeserialization",
        );
      if (u.id !== r.localSignedPreKeyId)
        return o("WAResultOrError").makeError(
          "errSignalSignedPreKeyIdMismatch",
        );
      var c = null;
      if (r.localOneTimeKeyId != null) {
        var d = a.localOneTimeKey;
        if (d == null)
          return o("WAResultOrError").makeError("errSignalInvalidOneTimeKey");
        if (((c = o("WASignalKeys").deserializePreKey(d)), c == null))
          return o("WAResultOrError").makeError(
            "errSignalOneTimeKeyDeserialization",
          );
        if (c.id !== r.localOneTimeKeyId)
          return o("WAResultOrError").makeError("errSignalOneTimeKeyMismatch");
      }
      if (
        !o("WACryptoCurveKeyCanonicalCheck").isCanonical(
          r.sessionBaseKey.subarray(1),
        )
      )
        return o("WAResultOrError").makeError("errSignalBaseKeyIsNotCanonical");
      var m = (i = (l = c) == null ? void 0 : l.keyPair) != null ? i : null,
        p = {
          signed: u.keyPair,
          oneTime: m,
          ratchet: o("WASignalKeys").toSerializedKeyPair(u.keyPair),
        },
        _;
      if (
        r.kyberCiphertext != null &&
        r.kyberPreKeyId != null &&
        a.localKyberPreKey != null
      ) {
        var f = a.localKyberPreKey.secretKey,
          h = r.kyberCiphertext;
        try {
          var y = await e.load(),
            C = y.initiateSessionIncomingPQ;
          _ = await C(t, r.remote, r.sessionBaseKey, p, f, h);
        } catch (e) {
          return o("WAResultOrError").makeError(
            "errSignalPQXDHDecapsulationFailed",
          );
        }
      } else
        _ = await o("WASignalWhitepaper").initiateSessionIncoming(
          t,
          r.remote,
          r.sessionBaseKey,
          p,
        );
      var b = _.remote.pubKey,
        v =
          !n || !o("WACryptoUtils").serializedPubKeysEqual(b, n.remote.pubKey)
            ? b
            : null;
      n && !v && (_ = o("WASignalSessions").archiveReplacedSession(_, n));
      var S = await g(_, r);
      if (!S.success) return S;
      var R = S.value,
        L = R[0],
        E = R[1];
      return o("WAResultOrError").makeResult({
        newIdentity: v,
        baseSession: _,
        updatedSession: L,
        plaintext: E,
      });
    }
    function _(e) {
      var t,
        n,
        r = null;
      try {
        var a = y(
          e,
          o("WASignalSessions").FORMAT_VERSION,
          s,
          o("WASignalSessions").PQXDH_FORMAT_VERSION,
        );
        if (!a.success) return a;
        var i = o("decodeProtobuf").decodeProtobuf(
            o("WASignalWhisperTextProtocol.pb").SignalMessageSpec,
            a.value,
          ),
          l = i.ratchetKey;
        if (
          ((r = i.counter),
          (n = i.ciphertext),
          l == null || r == null || n == null)
        )
          return o("WAResultOrError").makeError(
            "errSignalDeserializeInvalidProtoFormat",
          );
        t = o("WASignalKeys").castToSerializedPubKey(new Uint8Array(l));
      } catch (e) {
        return o("WAResultOrError").makeError(
          "errSignalDeserializeRatchetKeyBadFormat",
        );
      }
      var u = {
        ratchetPubKey: t,
        counter: r,
        ciphertext: new Uint8Array(n),
        versionContentMac: e,
      };
      return o("WAResultOrError").makeResult(u);
    }
    function f(e) {
      var t = y(
        e,
        o("WASignalSessions").FORMAT_VERSION,
        0,
        o("WASignalSessions").PQXDH_FORMAT_VERSION,
      );
      if (!t.success) return t;
      var n, r, a, i, l, s, u;
      try {
        var c = o("decodeProtobuf").decodeProtobuf(
            o("WASignalWhisperTextProtocol.pb").PreKeySignalMessageSpec,
            t.value,
          ),
          d = c.baseKey,
          m = c.identityKey,
          p = c.message,
          f = c.preKeyId,
          g = c.registrationId,
          h = c.signedPreKeyId;
        if (g == null || h == null || d == null || m == null || p == null)
          return o("WAResultOrError").makeError(
            "errSignalDeserializePkInvalidProtoFormat",
          );
        ((i = o("WASignalKeys").castToSerializedPubKey(new Uint8Array(d))),
          (n = {
            regId: o("WASignalOther").castRegistrationId(g),
            pubKey: o("WASignalKeys").castToSerializedPubKey(new Uint8Array(m)),
          }),
          (a = f != null ? o("WASignalKeys").castToPreKeyId(f) : null),
          (r = o("WASignalKeys").castToSignedPreKeyId(h)),
          (l = new Uint8Array(p)),
          (s = c.kyberPreKeyId != null ? c.kyberPreKeyId : null),
          (u =
            c.kyberCiphertext != null
              ? new Uint8Array(c.kyberCiphertext)
              : null));
      } catch (e) {
        return o("WAResultOrError").makeError(
          "errSignalDeserializePkKeyBadFormat",
        );
      }
      var C = _(l);
      return C.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, C.value, {
              remote: n,
              sessionBaseKey: i,
              localSignedPreKeyId: r,
              localOneTimeKeyId: a,
              kyberPreKeyId: s,
              kyberCiphertext: u,
            }),
          )
        : C;
    }
    async function g(e, t) {
      var n = t.ciphertext,
        a = t.counter,
        i = t.ratchetPubKey,
        l = t.versionContentMac,
        u = e.recvChains,
        c = e.recvChains.findIndex(function (e) {
          return o("WACryptoUtils").serializedPubKeysEqual(e.ratchetPubKey, i);
        }),
        d,
        m;
      if (c === -1) {
        var p = await o("WASignalWhitepaper").calculateRatchet(
            e.rootKey,
            e.sendChain.ratchetKey,
            i,
          ),
          _ = o("WASignalSessions").makeFreshRecvChain(i, p.chainKey),
          f = await h(_, a);
        if (!f.success) return f;
        var g = f.value,
          y = r("gkx")("28506")
            ? await o("WASignalKeys").makeSerializedKeyPairAsync()
            : o("WASignalKeys").makeSerializedKeyPair(),
          C = await o("WASignalWhitepaper").calculateRatchet(p.rootKey, y, i),
          b = u.slice(-4);
        (b.push(g.updatedChain),
          (m = g.msgKey),
          (d = o("WASignalSessions").ratchetSession(
            e,
            b,
            o("WASignalSessions").makeFreshSendChain(y, C.chainKey),
            C.rootKey,
          )));
      } else {
        var R = await h(u[c], a);
        if (!R.success) return R;
        var L = R.value,
          E = u.slice();
        ((E[c] = L.updatedChain),
          (m = L.msgKey),
          (d = o("WASignalSessions").updateChains(e, E, e.sendChain)));
      }
      var k = await S(m),
        I = k.cipherKey,
        T = k.macKey,
        D = o("WABinary")
          .Binary.build(e.remote.pubKey, e.local.pubKey, l.subarray(0, -s))
          .readByteArrayView(),
        x = await v(T, D),
        $ = l.subarray(-s),
        P = !o("WACryptoUtils").uint8ArraysEqual(new Uint8Array(x, 0, s), $);
      if (P)
        return c === -1
          ? o("WAResultOrError").makeError(
              "errInvalidMacInvalidCipherKeyNewChain",
            )
          : o("WAResultOrError").makeError("errInvalidMacInvalidCipherKey");
      var N = null;
      try {
        N = await o("WACryptoDependencies")
          .getCrypto()
          .subtle.decrypt({ name: "AES-CBC", iv: m.iv }, I, n);
      } catch (e) {}
      return N == null
        ? o("WAResultOrError").makeError("errUnknownInvalidCipherKey")
        : o("WAResultOrError").makeResult([d, N]);
    }
    async function h(e, t) {
      var n = t - e.nextMsgIndex,
        r = o("WACryptoLibraryConfig").getCryptoLibraryConfig()
          .signalFutureMessagesMax;
      if (n > r)
        return o("WAResultOrError").makeError(
          "errSignalTooManyMessagesInFuture",
        );
      var a = e.unusedMsgKeys;
      if (n < 0) {
        var i = a.findIndex(function (e) {
          return e.index === t;
        });
        return i === -1
          ? o("WAResultOrError").makeError("errDuplicateMsg")
          : o("WAResultOrError").makeResult({
              msgKey: a[i],
              updatedChain: o("WASignalSessions").makeRecvChain(
                e.ratchetPubKey,
                e.nextMsgIndex,
                e.chainKey,
                b(a, i),
              ),
            });
      }
      var l = e.nextMsgIndex,
        s = await o("WASignalWhitepaper").deriveMsgKey(l, e.chainKey),
        c = s[0],
        d = s[1],
        m = null;
      if (n > 0) {
        var p = n + a.length - u;
        p > 0 ? ((m = a.slice(p)), (p -= a.length)) : (m = a.slice());
        for (var _ = l + 1; _ <= t; _++) {
          p > 0 ? p-- : m.push(d);
          var f = await o("WASignalWhitepaper").deriveMsgKey(_, c);
          ((c = f[0]), (d = f[1]));
        }
      }
      return o("WAResultOrError").makeResult({
        msgKey: d,
        updatedChain: o("WASignalSessions").makeRecvChain(
          e.ratchetPubKey,
          t + 1,
          c,
          m || a,
        ),
      });
    }
    function y(e, t, n, r) {
      if (e.length < 1)
        return o("WAResultOrError").makeError(
          "errSignalEmptyVersionContentSuffix",
        );
      var a = r != null ? r : t,
        i = e[0] >>> 4;
      if (i < t || i > a)
        return i < t
          ? o("WAResultOrError").makeError("errSignalLegacyMsg")
          : o("WAResultOrError").makeError("errSignalInvalidVersion");
      var l = e.length - n;
      return l < 1
        ? o("WAResultOrError").makeError(
            "errSignalContentExceededExpectedLength",
          )
        : o("WAResultOrError").makeResult(e.subarray(1, l));
    }
    function C(e, t) {
      return ((e << 4) | t) & 255;
    }
    function b(e, t) {
      for (var n = [], r = 0; r < e.length; r++) r !== t && n.push(e[r]);
      return n;
    }
    function v(e, t) {
      return o("WACryptoDependencies")
        .getCrypto()
        .subtle.sign(o("WASignalOther").HMAC_SHA256, e, t);
    }
    function S(e) {
      return Promise.all([
        o("WASignalOther").makeCryptoKey(e.cipherKey, "aes-cbc"),
        o("WASignalOther").makeCryptoKey(e.macKey, "hmac-sha256"),
      ]).then(function (e) {
        var t = e[0],
          n = e[1];
        return { cipherKey: t, macKey: n };
      });
    }
    function R(e, t) {
      var n = e.aliceBaseKey;
      return n ? o("WACryptoUtils").serializedPubKeysEqual(n, t) : !1;
    }
    ((l.MAX_UNUSED_KEYS = u),
      (l.encryptMsg = c),
      (l.decryptMsg = d),
      (l.findMatchingSession = m),
      (l.decryptPkMsgWithNewSession = p),
      (l.deserializeMsg = _),
      (l.deserializePkMsg = f),
      (l.decryptMsgFromSession = g),
      (l.readContent = y),
      (l.versionByte = C));
  },
  98,
);
