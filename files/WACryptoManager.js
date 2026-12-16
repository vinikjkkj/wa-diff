__d(
  "WACryptoManager",
  [
    "MAWODSProxy",
    "WABridge",
    "WACryptoLibrary",
    "WACryptoUtils",
    "WAGlobals",
    "WAJids",
    "WALogger",
    "WALoggerTag",
    "WAOdsEnums",
    "WAPromiseQueue",
    "WAResultOrError",
    "WASignalCipher",
    "WASignalGroupSession",
    "WASignalKeys",
    "WASignalLocalStorageProtocol.pb",
    "WASignalOther",
    "WASignalSessions",
    "WASignalSignatures",
    "WATagsLogger",
    "WATimeUtils",
    "err",
    "nullthrows",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C = r("requireDeferred")("WACryptoLibraryConfig").__setRef(
        "WACryptoManager",
      ),
      b = r("requireDeferred")("WACryptoPQSession").__setRef("WACryptoManager"),
      v = o("WATagsLogger").TAGS([r("WALoggerTag").CryptoManager]),
      S = { type: "default" };
    function R(e) {
      return {
        flush: function () {
          return e.storage.savePendingToDatabase().then(function () {});
        },
      };
    }
    function L(e) {
      return { regInfo: e.regInfo, network: e.network, storage: e.storage };
    }
    async function E(t, n, r, a, i) {
      var l = await a(n, i);
      if (l != null && r.type !== "requestNewSession") {
        var u = l;
        if (r.type === "default") return o("WAResultOrError").makeResult(u);
        if (
          u.aliceBaseKey != null &&
          r.session.baseKey != null &&
          (r.type,
          !o("WACryptoUtils").uint8ArraysEqual(
            r.session.baseKey,
            u.aliceBaseKey,
          ))
        )
          return o("WAResultOrError").makeResult(u);
      }
      var c;
      if (r.type === "useSession") c = r.session.keys;
      else {
        r.type;
        var d = await t.network.requestKeys(n);
        if (!d.success) return d;
        ((c = d.value.keys),
          r.type === "compareTSAndUseSession" &&
            r.session.timestamp >= d.value.timestamp &&
            (c = r.session.keys));
      }
      if (c.kyberKey != null) {
        var m = await C.load(),
          p = m.getCryptoLibraryConfig;
        if (p().isPq1on1MessageEnabled === !0)
          try {
            var _ = await b.load(),
              f = _.createOutgoingSessionPQ,
              g = await f(t.regInfo, c);
            if (g.success)
              return o("WAResultOrError").makeResult(
                await k(g.value.session, l),
              );
            o("WALogger").ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sessions] PQ session creation failed; falling back to X3DH: ",
                  "",
                ])),
              g.error,
            );
          } catch (e) {
            o("WALogger").ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[sessions] PQ session creation threw; falling back to X3DH: ",
                  "",
                ])),
              e,
            );
          }
      }
      var h = await o("WACryptoLibrary").createOutgoingSession(t.regInfo, c);
      return h.success
        ? o("WAResultOrError").makeResult(await k(h.value, l))
        : h;
    }
    async function k(e, t) {
      if (
        t == null ||
        !o("WACryptoUtils").serializedPubKeysEqual(
          t.remote.pubKey,
          e.remote.pubKey,
        )
      )
        return e;
      var n = await C.load(),
        r = n.getCryptoLibraryConfig;
      return r().archiveReplacedSessionOnRebuild === !0
        ? o("WASignalSessions").archiveReplacedSession(e, t)
        : e;
    }
    function I(e, t, n, r) {
      return o("WACryptoLibrary").establishOutgoingSession(
        {
          handleNewSession: e.storage.handleNewSession,
          loadSession: e.storage.loadSession,
        },
        e.regInfo,
        t,
        n,
        r,
      );
    }
    async function T(e, t) {
      var n = await e.storage.loadSessions(t),
        r = t.filter(function (e) {
          return !n.has(e);
        });
      if (r.length === 0) return n;
      var a = await e.network.bulkRequestKeys(r);
      if (!a.success)
        return (
          o("WALogger").ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[sessions] fail during key requesting",
              ])),
          ),
          n
        );
      for (var i of n.entries()) {
        var l = i[0],
          s = i[1];
        s.sendChain.nextMsgIndex >=
          o("WAGlobals").getConfig().sessionDropIfTooOld() &&
          (n.delete(l),
          o("WABridge")
            .getBridge()
            .fireAndForget("event", "odsBumpEntityKey", {
              entity: o("WAOdsEnums").Entity.WA_LONG_SESSION_DROP,
              key: "decryption",
            }));
      }
      var _ = a.value,
        f = !1;
      for (var g of _.values())
        if (g.keys.kyberKey != null) {
          f = !0;
          break;
        }
      var h = !1;
      if (f) {
        var y = await C.load(),
          v = y.getCryptoLibraryConfig;
        h = v().isPq1on1MessageEnabled === !0;
      }
      var S = new (o("WAPromiseQueue").PromiseQueue)();
      return (
        _.forEach(function (t, r) {
          S.enqueue(async function () {
            if (h && t.keys.kyberKey != null)
              try {
                var a = await b.load(),
                  i = a.createOutgoingSessionPQ,
                  l = await i(e.regInfo, t.keys);
                if (l.success) {
                  n.set(r, l.value.session);
                  return;
                }
                o("WALogger").ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[sessions] PQ bulk session creation failed; falling back to X3DH: ",
                      "",
                    ])),
                  l.error,
                );
              } catch (e) {
                o("WALogger").ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[sessions] PQ bulk session creation threw; falling back to X3DH: ",
                      "",
                    ])),
                  e,
                );
              }
            var s = await o("WACryptoLibrary").createOutgoingSession(
              e.regInfo,
              t.keys,
            );
            s.success === !1
              ? o("WALogger").ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[sessions] Failed to create a session",
                    ])),
                )
              : n.set(r, s.value);
          }).catch(function (e) {
            o("WALogger").ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[sessions] Bulk session creation threw: ",
                  "",
                ])),
              e,
            );
          });
        }),
        await S.wait(),
        n
      );
    }
    async function D(e, t) {
      var n = Array.from(t.keys());
      o("WALogger").LOG(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose([
            "[SendMessage] sendWrittenMsg bulkEncryptContent",
          ])),
      );
      var a = await T(e, n),
        i = new Map(),
        l = new Set();
      return Promise.all(
        Array.from(a.entries()).map(async function (n) {
          var a = n[0],
            s = n[1],
            u = r("nullthrows")(t.get(a));
          if (
            u.identityKey != null &&
            !o("WACryptoUtils").uint8ArraysEqual(u.identityKey, s.remote.pubKey)
          ) {
            (o("WALogger").ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[SendMessage] Skipping ",
                  ": session identity differs from the receipt",
                ])),
              a,
            ),
              l.add(a),
              o("MAWODSProxy").odsBumpEntityKey({
                entity: o("WAOdsEnums").Entity.GROUP_SKS_IDENTITY_CHANGE_CUTOFF,
                key: "pinned_identity_mismatch",
              }));
            return;
          }
          var c = await o("WASignalCipher").encryptMsg(s, u.plaintext),
            d = c[0],
            m = c[1];
          return (
            i.set(a, babelHelpers.extends({}, m, { baseKey: null })),
            e.storage.handleNewSession(a, d, d.remote.pubKey)
          );
        }),
      ).then(function () {
        return o("WAResultOrError").makeResult({ encrypted: i, pinSkipped: l });
      });
    }
    function x(e, t, n, r, a) {
      return o("WACryptoLibrary").encryptContent(
        {
          loadSession: function (n) {
            return E(
              e,
              n,
              r,
              e.storage.loadSession,
              "cryptoManagerEncryptContent",
            ).then(function (e) {
              return e.success === !0 ? e.value : null;
            });
          },
          handleNewSession: e.storage.handleNewSession,
        },
        t,
        n,
        a,
      );
    }
    function $(e, t, n, r) {
      var a, i;
      return o("WACryptoLibrary").decryptContent(
        {
          loadSession: e.storage.loadSession,
          handleNewSession: e.storage.handleNewSession,
          loadSignedPreKey: e.storage.loadSignedPreKey,
          loadOneTimePreKey: e.storage.loadOneTimePreKey,
          loadKyberPreKey: (a = e.storage.loadKyberPreKey) != null ? a : null,
          deleteKyberPreKey:
            (i = e.storage.deleteKyberPreKey) != null ? i : null,
        },
        e.regInfo,
        t,
        n,
        r,
      );
    }
    async function P(e, t) {
      var n = await e.storage.loadSession(t, "getParticipantInfo");
      return n == null ? void 0 : n.remote;
    }
    async function N(e) {
      var t,
        n,
        a = await e.storage.getLastPreKeyGenerationId(),
        i = ((t = a == null ? void 0 : a.lastPreKeyId) != null ? t : 0) + 1,
        l = o("WASignalKeys").makePreKeys(i, 1)[0],
        s = await e.storage.saveOneTimePreKey({
          keyId: l.plainObject.id,
          encoded: l.record,
        });
      if (s.success) return l.plainObject;
      throw r("err")(
        "Cannot save one time prekey: " +
          s.error +
          ", LastPreKeyId: " +
          ((n = a == null ? void 0 : a.lastPreKeyId) != null ? n : 0),
      );
    }
    async function M(e, t) {
      var n;
      t === void 0 && (t = o("WAGlobals").getConfig().maxPrekeysToUpload());
      var r = await e.storage.getLastPreKeyGenerationId(),
        a = o("WASignalKeys").makePreKeys(
          ((n = r == null ? void 0 : r.lastPreKeyId) != null ? n : 0) + 1,
          t,
        );
      return e.storage.savePreKeysGeneration(
        a.map(function (e) {
          var t = e.plainObject,
            n = e.record;
          return { keyId: t.id, encoded: n };
        }),
      );
    }
    function w(e) {
      return e.storage.loadLatestSignedPreKey().then(function (t) {
        if (t.success === !1) {
          var n, a, i;
          throw (
            v
              .TAGS([r("WALoggerTag").SignedPrekey])
              .ERROR(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to generate signed prekey ",
                    "",
                  ])),
                t == null || (n = t.payload) == null ? void 0 : n.toString(),
              ),
            r("err")(
              "Failed to generate signed prekey: " +
                ((a =
                  t == null || (i = t.payload) == null ? void 0 : i.message) !=
                null
                  ? a
                  : ""),
            )
          );
        }
        var l = t.value,
          s = o("WASignalSignatures").deserializeSignedPreKey(l);
        if (s == null)
          throw (
            v
              .TAGS([r("WALoggerTag").SignedPrekey])
              .ERROR(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to deserialize signed prekey",
                  ])),
              ),
            r("err")("failed to deserialize signed prekey")
          );
        var u =
          s.id + 1 >= o("WASignalKeys").PRE_KEY_NON_INCLUSIVE_UPPER_BORDER
            ? 1
            : s.id + 1;
        return A(e, u);
      });
    }
    function A(e, t) {
      var n = o("WASignalSignatures").makeSignedPreKey(
          t,
          o("WATimeUtils").unixTimeMs(),
          e.regInfo.staticKeyPair,
        ),
        a = o("WASignalSignatures").serializeSignedPreKeyForPrivateStorage(n);
      return e.storage
        .saveSignedPreKeyIfNew(n.id, a)
        .then(function (e) {
          return e.type === "success"
            ? o("WAResultOrError").makeResult(n)
            : (e.type, o("WAResultOrError").makeResult(e.key));
        })
        .then(function (e) {
          if (!e.success) {
            var t, n;
            throw (
              v
                .TAGS([r("WALoggerTag").SignedPrekey])
                .ERROR(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "Failed to generate signed prekey with id: ",
                      "",
                    ])),
                  e,
                ),
              r("err")(
                "Unexpected error when generateSignedPreKeyWithId: " +
                  ((t =
                    e == null || (n = e.payload) == null
                      ? void 0
                      : n.message) != null
                    ? t
                    : e.error),
              )
            );
          }
          return e.value;
        });
    }
    function F(e, t, n, r) {
      return o("WACryptoLibrary").encryptGroupContent(
        {
          loadSenderKeySession: e.storage.loadSenderKeySession,
          saveSenderKeySession: e.storage.saveSenderKeySession,
        },
        t,
        n,
        r,
      );
    }
    function O(e, t, n, r, a) {
      return o("WACryptoLibrary").decryptGroupContent(
        {
          loadSenderKeySession: e.storage.loadSenderKeySession,
          saveSenderKeySession: e.storage.saveSenderKeySession,
        },
        t,
        n,
        r,
        a,
      );
    }
    function B(e, t, n, r) {
      return o("WACryptoLibrary").saveSenderKeySession(
        { saveSenderKeySession: e.storage.saveSenderKeySession },
        t,
        n,
        r,
      );
    }
    async function W(e, t, n) {
      var r = await N(e);
      return o("WACryptoLibrary").rotateGroupSenderKey(
        { saveSenderKeySession: e.storage.saveSenderKeySession },
        t,
        n,
        r.keyPair,
      );
    }
    function q(e) {
      return Promise.resolve().then(function () {
        return {
          regId: o("WASignalOther").makeRegistrationId(e),
          staticKeyPair: o("WASignalKeys").makeKeyPair(),
          authKeyPair: o("WASignalKeys").makeKeyPair(),
        };
      });
    }
    function U(e) {
      return o("WASignalOther").encodeSignalProto(
        o("WASignalLocalStorageProtocol.pb").RecordStructureSpec,
        o("WASignalSessions").serializeSession(e),
      );
    }
    function V(e) {
      return o("WASignalOther").decodeSignalProto(
        o("WASignalLocalStorageProtocol.pb").RecordStructureSpec,
        e,
        o("WASignalSessions").parseSessionFromRecord,
      );
    }
    function H(e) {
      return o("WASignalOther").encodeSignalProto(
        o("WASignalLocalStorageProtocol.pb").SenderKeyRecordStructureSpec,
        o("WASignalGroupSession").serializeSession(e),
      );
    }
    function G(e) {
      return o("WASignalOther").decodeSignalProto(
        o("WASignalLocalStorageProtocol.pb").SenderKeyRecordStructureSpec,
        e,
        o("WASignalGroupSession").parseSessionFromRecord,
      );
    }
    function z(e) {
      return e;
    }
    function j(e, t) {
      return e + "|" + t;
    }
    function K(e) {
      var t = e.split("|");
      if (t.length !== 2) throw r("err")("Incorrect ComplexSenderKey");
      return {
        groupId: o("WAJids").unsafeCoerceToGroupJid(t[0]),
        deviceId: o("WAJids").unsafeCoerceToDeviceJid(t[1]),
      };
    }
    ((l.DEFAULT_SESSION_REQUEST = S),
      (l.cryptoManagerFlushable = R),
      (l.initCryptoManager = L),
      (l.getSessionForRecipient = E),
      (l.establishOutgoingSession = I),
      (l.bulkEncryptContent = D),
      (l.encryptContent = x),
      (l.decryptContent = $),
      (l.getParticipantInfo = P),
      (l.generateOneTimePreKey = N),
      (l.generatePreKeys = M),
      (l.generateSignedPreKey = w),
      (l.generateSignedPreKeyWithId = A),
      (l.encryptGroupContent = F),
      (l.decryptGroupContent = O),
      (l.saveSenderKeySession = B),
      (l.rotateGroupSenderKey = W),
      (l.generateRegistrationInfo = q),
      (l.encodeSession = U),
      (l.decodeSession = V),
      (l.encodeSenderKeySession = H),
      (l.decodeSenderKeySession = G),
      (l.castToPreKeyGenerationId = z),
      (l.encodeSenderKey = j),
      (l.decodeSenderKey = K));
  },
  98,
);
