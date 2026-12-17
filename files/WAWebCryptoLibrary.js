__d(
  "WAWebCryptoLibrary",
  [
    "WAByteArray",
    "WACryptoLibrary",
    "WACryptoLibraryConfig",
    "WACryptoPQSession",
    "WACryptoUtils",
    "WAJids",
    "WALogger",
    "WAResultOrError",
    "WASignalGroupCipher",
    "WASignalKeys",
    "WASignalSessions",
    "WAWebBackendJobs.flow",
    "WAWebCryptoLibraryDbCallbacksApi",
    "WAWebCryptoLibraryUtilsApi",
    "WAWebSessionScope",
    "WAWebSignalCommonErrors",
    "WAWebWidToJid",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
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
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x = o("WAWebCryptoLibraryDbCallbacksApi").getCryptoDbCallbacks();
    function $(e) {
      return {
        handleNewSession: o(
          "WAWebCryptoLibraryDbCallbacksApi",
        ).selectHandleNewSession(x, e),
        loadSession: o("WAWebCryptoLibraryDbCallbacksApi").selectLoadSession(
          x,
          e,
        ),
      };
    }
    function P() {
      var e;
      return {
        establishOutgoingSession: (e = o("WACryptoLibrary"))
          .establishOutgoingSession,
        decryptContent: e.decryptContent,
        encryptContent: e.encryptContent,
        encryptGroupContent: e.encryptGroupContent,
        decryptGroupContent: e.decryptGroupContent,
        saveSenderKeySession: e.saveSenderKeySession,
        rotateGroupSenderKey: e.rotateGroupSenderKey,
      };
    }
    async function N(t) {
      var n = t.deviceId,
        a = t.keepExistingSession,
        i = a === void 0 ? !1 : a,
        l = t.sessionInfo,
        d = t.sessionScope;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "CryptoLibrarySignal::createSignalSession sessionScope=",
            "",
          ])),
        d != null ? d : "default",
      );
      var m = await x.getRegistrationInfo();
      if (!m) throw r("err")("No registration info found");
      var p =
        d === o("WAWebSessionScope").SessionScope.STATUS
          ? x.handleNewSessionStatusScope
          : x.handleNewSession;
      if (
        d === o("WAWebSessionScope").SessionScope.PQ &&
        o("WACryptoLibraryConfig").getCryptoLibraryConfig()
          .isPq1on1MessageEnabled === !0 &&
        l.kyberKey != null
      )
        try {
          var _ = await o("WACryptoPQSession").createOutgoingSessionPQ(m, l);
          if (_.success) {
            await x.handleNewSessionPqScope(
              o("WAWebWidToJid").widToDeviceJid(n),
              _.value.session,
              _.value.session.remote.pubKey,
              null,
              void 0,
            );
            return;
          }
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[pq] createSignalSession: PQXDH failed, falling back to empty PQ slot",
                ])),
            )
            .sendLogs("createSignalSession-pqxdh-failed");
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[pq] createSignalSession: PQXDH threw",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("createSignalSession-pqxdh-threw");
        }
      if (d !== o("WAWebSessionScope").SessionScope.PQ)
        return P()
          .establishOutgoingSession(
            {
              handleNewSession: p,
              loadSession: o(
                "WAWebCryptoLibraryDbCallbacksApi",
              ).selectLoadSession(x, d),
              loadSessionToKeep: i
                ? o("WAWebCryptoLibraryDbCallbacksApi").selectLoadSession(x, d)
                : null,
            },
            m,
            o("WAWebWidToJid").widToDeviceJid(n),
            l,
            void 0,
          )
          .then(function (e) {
            if (!e.success)
              throw (
                o("WALogger").WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "CryptoLibrarySignal::createSignalSession failed with error ",
                      "",
                    ])),
                  e.error,
                ),
                r("err")(e.error)
              );
          });
    }
    async function M(e, t, n, a, i) {
      (a === void 0 && (a = !1),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "CryptoLibrarySignal::decryptSignalProto sessionScope=",
              "",
            ])),
          i != null ? i : "default",
        ));
      var l =
          t === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
            ? "pkmsg"
            : "msg",
        s,
        u = await x.getRegistrationInfo();
      if (!u) return Promise.reject(r("err")("No registration info found"));
      var c = $(i),
        _ = c.handleNewSession,
        f = c.loadSession;
      return P()
        .decryptContent(
          {
            deleteKyberPreKey: x.deleteKyberPreKey,
            handleNewSession: function (t, n, r, o, i) {
              return _(t, n, r, o, i, a);
            },
            loadKyberPreKey: x.loadKyberPreKey,
            loadOneTimePreKey: x.loadOneTimePreKey,
            loadSession: f,
            loadSignedPreKey: x.loadSignedPreKey,
          },
          u,
          o("WAWebWidToJid").widToDeviceJid(e),
          { ciphertext: n, type: l },
          function (e) {
            return (
              (s = o("WAByteArray").uint8ArrayToBuffer(e)),
              Promise.resolve()
            );
          },
          {},
        )
        .then(function (e) {
          if (e.success) {
            if (s == null)
              throw new (o("WAWebSignalCommonErrors").SignalDecryptionError)(
                "Null result on successful decryption",
              );
            return s;
          }
          var t = e.error;
          throw (
            o("WALogger").WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "CryptoLibrarySignal::decryptMessage failed with error ",
                  "",
                ])),
              t,
            ),
            t === "errDuplicateMsg"
              ? new (o("WAWebSignalCommonErrors").SignalMessageCounterError)(t)
              : new (o("WAWebSignalCommonErrors").SignalDecryptionError)(t)
          );
        })
        .catch(function (e) {
          if (
            e instanceof o("WAWebSignalCommonErrors").SignalDecryptionError ||
            e instanceof o("WAWebSignalCommonErrors").SignalMessageCounterError
          )
            throw e;
          var t = r("getErrorSafe")(e);
          throw (
            o("WALogger")
              .ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "CryptoLibrarySignal::decryptSignalProto failed to decrypt: ",
                    "",
                  ])),
                t,
              )
              .catching(t),
            new (o("WAWebSignalCommonErrors").SignalDecryptionError)(
              "Unexpected decryption error: " + t.message,
            )
          );
        });
    }
    async function w(e, t, n, a) {
      try {
        var i = $(n),
          l = i.loadSession,
          s = await o("WACryptoLibrary").decryptMsgWithoutSaving(
            l,
            o("WAWebWidToJid").widToDeviceJid(e),
            t,
            a,
          );
        return (
          s.success ||
            o("WALogger").LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "CryptoLibrarySignal::decryptSignalMsgWithoutSaving failed with error ",
                  "",
                ])),
              s.error,
            ),
          s
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "CryptoLibrarySignal::decryptSignalMsgWithoutSaving threw",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          o("WAResultOrError").makeError("errUnexpected")
        );
      }
    }
    function A(e, t, n, a, i, l) {
      (a === void 0 && (a = !1),
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "CryptoLibrarySignal::encryptSignalProto sessionScope=",
              " omitSessionPersistence=",
              "",
            ])),
          n != null ? n : "default",
          String(a),
        ));
      var s = $(n),
        u = s.handleNewSession,
        c = s.loadSession,
        d = a
          ? function (e, t, n, r, o) {
              return u(e, t, n, r, o, !0);
            }
          : u;
      return P()
        .encryptContent(
          { handleNewSession: d, loadSession: c },
          o("WAWebWidToJid").widToDeviceJid(e),
          t,
          i != null ? new Uint8Array(i) : null,
          l,
        )
        .then(function (e) {
          if (e.success) {
            var t,
              n = e.value,
              a = n.ciphertext,
              i = n.type;
            return {
              type:
                (t = o("WAWebBackendJobs.flow").CiphertextType.cast(i)) != null
                  ? t
                  : o("WAWebBackendJobs.flow").CiphertextType.Msg,
              ciphertext: o("WAByteArray").uint8ArrayToBuffer(a),
            };
          }
          throw (
            o("WALogger").WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "CryptoLibrarySignal::encryptSignalProto:failed with error ",
                  "",
                ])),
              e.error,
            ),
            e.error === "identity-mismatch"
              ? new (o("WAWebSignalCommonErrors").IdentityMismatchError)()
              : r("err")(e.error)
          );
        });
    }
    async function F(e, t) {
      var n = o("WAWebWidToJid").widToDeviceJid(e),
        r = $(t),
        a = r.loadSession,
        i = await a(n);
      return i == null ? void 0 : i.remote;
    }
    async function O(e, t, n, r, a) {
      var i = o("WAWebWidToJid").widToDeviceJid(e),
        l = $(a),
        s = l.loadSession,
        u = await s(i),
        c = u == null ? void 0 : u.initialExchangeInfo;
      return u == null ||
        c == null ||
        u.remote.regId !== t ||
        c.remoteSignedId !== r ||
        !o("WACryptoUtils").uint8ArraysEqual(u.remote.pubKey, n)
        ? !1
        : a === o("WAWebSessionScope").SessionScope.PQ
          ? u.sessionVersion === o("WASignalSessions").PQXDH_FORMAT_VERSION &&
            c.kyberPreKeyId != null
          : !0;
    }
    async function B(e, t, n) {
      var a,
        i,
        l = o("WAWebWidToJid").widToMulticastJid(e),
        s =
          (a =
            (i = o("WAJids").validateGroupJid(l)) != null
              ? i
              : o("WAJids").validateStatusJid(l)) != null
            ? a
            : o("WAJids").validateBroadcastJid(l);
      if (s == null) throw r("err")("Invalid multicast JID");
      var u = o("WAWebWidToJid").widToDeviceJid(t),
        c = await P().encryptGroupContent(
          {
            loadSenderKeySession: x.loadSenderKeySession,
            saveSenderKeySession: x.saveSenderKeySession,
          },
          s,
          u,
          n,
        );
      if (!c.success && c.error === "errLoadSenderKeySession") {
        (c.error,
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "CryptoLibrarySignal::encryptGroupMessage no sender key, generating a new one",
              ])),
          ));
        var d = await o("WASignalKeys").makeKeyPair();
        (await P().rotateGroupSenderKey(
          { saveSenderKeySession: x.saveSenderKeySession },
          s,
          u,
          d,
        ),
          (c = await P().encryptGroupContent(
            {
              loadSenderKeySession: x.loadSenderKeySession,
              saveSenderKeySession: x.saveSenderKeySession,
            },
            s,
            u,
            n,
          )));
      }
      if (c.success) {
        var m = c.value.ciphertext.ciphertext,
          p = c.value.senderKeyDistributionProto;
        return {
          ciphertext: o("WAByteArray").uint8ArrayToBuffer(m),
          senderKeyBytes: o("WAByteArray").uint8ArrayToBuffer(p),
        };
      }
      throw (
        o("WALogger").WARN(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "CryptoLibrarySignal::encryptGroupMessage failed with error ",
              "",
            ])),
          c.error,
        ),
        r("err")(c.error)
      );
    }
    function W(e, t, n) {
      return (
        o("WALogger").LOG(
          b ||
            (b = babelHelpers.taggedTemplateLiteralLoose([
              "CryptoLibrarySignal::processSenderKeyDistributionMsg",
            ])),
        ),
        P()
          .saveSenderKeySession(
            {
              loadSenderKeySession: x.loadSenderKeySession,
              saveSenderKeySession: x.saveSenderKeySession,
            },
            e,
            o("WAWebWidToJid").widToDeviceJid(t),
            new Uint8Array(n),
          )
          .then(function (e) {
            if (!e.success)
              throw (
                o("WALogger").WARN(
                  v ||
                    (v = babelHelpers.taggedTemplateLiteralLoose([
                      "CryptoLibrarySignal::processSenderKeyDistributionMsg failed with error ",
                      "",
                    ])),
                  e.error,
                ),
                r("err")(e.error)
              );
          })
      );
    }
    function q(e) {
      var t = e.author,
        n = e.ciphertext,
        a = e.groupId;
      o("WALogger").LOG(
        S ||
          (S = babelHelpers.taggedTemplateLiteralLoose([
            "CryptoLibrarySignal::decryptGroupSignalProto",
          ])),
      );
      var i = null;
      return P()
        .decryptGroupContent(
          {
            loadSenderKeySession: x.loadSenderKeySession,
            saveSenderKeySession: x.saveSenderKeySession,
          },
          o("WAWebWidToJid").widToMulticastJid(a),
          o("WAWebWidToJid").widToDeviceJid(t),
          n,
          function (e) {
            return (
              (i = o("WAByteArray").uint8ArrayToBuffer(e)),
              Promise.resolve()
            );
          },
        )
        .then(function (e) {
          if (e.success) {
            if (i == null)
              throw new (o("WAWebSignalCommonErrors").SignalDecryptionError)(
                "Null result on successful decryption of group msg",
              );
            return i;
          }
          var t = e.error;
          throw (
            o("WALogger").WARN(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "CryptoLibrarySignal::decryptGroupMessage failed ",
                  "",
                ])),
              t,
            ),
            t === "errDuplicateMsg"
              ? new (o("WAWebSignalCommonErrors").SignalMessageCounterError)(t)
              : new (o("WAWebSignalCommonErrors").SignalDecryptionError)(t)
          );
        })
        .catch(function (e) {
          throw e instanceof
            o("WAWebSignalCommonErrors").SignalDecryptionError ||
            e instanceof o("WAWebSignalCommonErrors").SignalMessageCounterError
            ? e
            : (o("WALogger")
                .ERROR(
                  L ||
                    (L = babelHelpers.taggedTemplateLiteralLoose([
                      "CryptoLibrarySignal::decryptGroupSignalProto failed to decrypt",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              new (o("WAWebSignalCommonErrors").SignalDecryptionError)(
                "Unexpected decryption error",
              ));
        });
    }
    async function U(e) {
      var t = e.ciphertext,
        n = e.senderKeyDistribution;
      o("WALogger").LOG(
        E ||
          (E = babelHelpers.taggedTemplateLiteralLoose([
            "CryptoLibrarySignal::decryptGroupSignalProtoWithOneTimeSenderKey",
          ])),
      );
      var a;
      try {
        a = await H(t, n);
      } catch (e) {
        throw e instanceof DOMException
          ? new (o("WAWebSignalCommonErrors").SignalDecryptionError)(e.name)
          : (o("WALogger")
              .ERROR(
                k ||
                  (k = babelHelpers.taggedTemplateLiteralLoose([
                    "CryptoLibrarySignal::decryptGroupSignalProtoWithOneTimeSenderKey failed to decrypt",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            new (o("WAWebSignalCommonErrors").SignalDecryptionError)(
              "Unexpected decryption error",
            ));
      }
      if (!a.success)
        throw (
          o("WALogger").WARN(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "CryptoLibrarySignal::decryptGroupSignalProtoWithOneTimeSenderKey failed ",
                "",
              ])),
            a.error,
          ),
          new (o("WAWebSignalCommonErrors").SignalDecryptionError)(
            a.error === "errDuplicateMsg" ? "errSignalInvalidKey" : a.error,
          )
        );
      return a.value;
    }
    async function V(e) {
      var t, n;
      try {
        n = await G(e);
      } catch (e) {
        if (e instanceof DOMException) return null;
        throw e;
      }
      return n.success
        ? (t = n.value.senderKeyStates[0]) == null
          ? void 0
          : t.senderKeyId
        : null;
    }
    async function H(e, t) {
      var n = await G(t);
      if (!n.success) return o("WAResultOrError").makeError(n.error);
      var r = o("WASignalGroupCipher").deserializeSenderKeyMsg(e);
      if (!r.success) return o("WAResultOrError").makeError(r.error);
      var a = await o("WASignalGroupCipher").decryptSenderKeyMsgFromSession(
        n.value,
        r.value,
      );
      if (!a.success) return o("WAResultOrError").makeError(a.error);
      var i = a.value,
        l = i[1];
      return o("WAResultOrError").makeResult(l);
    }
    function G(e) {
      return o("WASignalGroupCipher").processSenderKeyDistributionMsg(
        new Uint8Array(e),
        null,
      );
    }
    async function z(e, t) {
      o("WALogger").LOG(
        T ||
          (T = babelHelpers.taggedTemplateLiteralLoose([
            "CryptoLibrarySignal::getGroupSenderKeyInfo",
          ])),
      );
      var n = await r(
        "WAWebCryptoLibraryUtilsApi",
      ).createSenderKeyDistributionMsg({
        author: o("WAWebWidToJid").widToDeviceJid(t),
        groupJid: o("WAJids").toGroupJid(e.toString({ legacy: !0 })),
        loadSenderKeySession: x.loadSenderKeySession,
        saveSenderKeySession: x.saveSenderKeySession,
      });
      if (n.success) return o("WAByteArray").uint8ArrayToBuffer(n.value);
      throw (
        o("WALogger").WARN(
          D ||
            (D = babelHelpers.taggedTemplateLiteralLoose([
              "CryptoLibrarySignal::getGroupSenderKeyInfo failed with error ",
              "",
            ])),
          n.error,
        ),
        r("err")(n.error)
      );
    }
    ((l.getCryptoLibModule = P),
      (l.createSignalSession = N),
      (l.decryptSignalProto = M),
      (l.decryptSignalMsgWithoutSaving = w),
      (l.encryptSignalProto = A),
      (l.getRemoteRegId = F),
      (l.hasPendingPreKeySession = O),
      (l.encryptSenderKeyMsgSignalProto = B),
      (l.processSenderKeyDistributionMsg = W),
      (l.decryptGroupSignalProto = q),
      (l.decryptGroupSignalProtoWithOneTimeSenderKey = U),
      (l.getSenderKeyDistributionKeyId = V),
      (l.getGroupSenderKeyInfo = z));
  },
  98,
);
