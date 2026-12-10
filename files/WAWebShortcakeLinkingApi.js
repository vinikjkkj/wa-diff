__d(
  "WAWebShortcakeLinkingApi",
  [
    "invariant",
    "$InternalEnum",
    "WALogger",
    "WAWebBackendApi",
    "WAWebODS",
    "WAWebProtobufsCompanionReg.pb",
    "WAWebShortcakeLinkingAlgorithm",
    "WAWebShortcakeLinkingHandoffProof",
    "WAWebShortcakeLinkingIq",
    "decodeProtobuf",
    "encodeProtobuf",
    "err",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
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
      x,
      $,
      P,
      N,
      M,
      w = n("$InternalEnum").Mirrored([
        "NotStarted",
        "Initialized",
        "WaitingForPrimaryIdentity",
        "WaitingForVerificationCodeConfirmation",
        "WaitingForPairingCompletion",
      ]),
      A = 12e4,
      F = (function () {
        function e() {
          ((this.epoch = 0),
            (this.stage = w.NotStarted),
            (this.keypair = null),
            (this.companionNonce = null),
            (this.deviceType = null),
            (this.ref = null),
            (this.encryptionKey = null),
            (this.verificationCode = null),
            (this.prologuePayloadBytes = null),
            (this.skipHandoffUx = !1),
            (this.timeoutId = null),
            (this.pqOffer = null),
            (this.pqSession = null),
            (this.pqSessionKey = null),
            (this.pqHandoffSkipApplied = !1),
            (this.handoffSalt = null));
        }
        var t = e.prototype;
        return (
          (t.wipePqKeys = function () {
            var e, t;
            ((e = this.pqSessionKey) == null || e.fill(0),
              (this.pqSessionKey = null),
              (t = this.handoffSalt) == null || t.fill(0),
              (this.handoffSalt = null));
          }),
          (t.clear = function () {
            var e;
            (this.epoch++,
              this.timeoutId != null && self.clearTimeout(this.timeoutId),
              (this.stage = w.NotStarted),
              (this.keypair = null),
              (this.companionNonce = null),
              (this.deviceType = null),
              (this.ref = null),
              (this.encryptionKey = null),
              (this.verificationCode = null),
              (this.prologuePayloadBytes = null),
              (this.skipHandoffUx = !1),
              (this.timeoutId = null),
              (e = this.pqSession) == null || e.free(),
              (this.pqSession = null),
              (this.pqOffer = null),
              (this.pqHandoffSkipApplied = !1),
              this.wipePqKeys());
          }),
          e
        );
      })(),
      O = new F();
    function B() {
      return O.stage;
    }
    function W() {
      O.skipHandoffUx = !0;
    }
    function q(e) {
      O.handoffSalt = e;
    }
    async function U(t, n, r) {
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "Shortcake: initializing",
            ])),
        ),
        O.clear(),
        r != null)
      )
        return V(t, n, r);
      var a = await o(
        "WAWebShortcakeLinkingAlgorithm",
      ).generateCompanionEphemeralKeypair(t, n);
      return (
        (O.keypair = a.keypair),
        (O.companionNonce = a.companionNonce),
        (O.deviceType = n),
        (O.ref = t),
        (O.prologuePayloadBytes = a.prologuePayloadBytes),
        (O.stage = w.Initialized),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "Shortcake: initialized, prologue payload ready",
            ])),
        ),
        a.prologuePayloadBytes
      );
    }
    async function V(e, t, n) {
      var a,
        i,
        l = n.initiator,
        s = n.offer,
        u = O.epoch,
        m = await o(
          "WAWebShortcakeLinkingAlgorithm",
        ).generateCompanionPqPrologue(e, t, s, function (e) {
          if (O.epoch !== u) throw r("err")("Shortcake: cancelled");
          var t = l.start(e);
          return ((O.pqSession = t), t.message1);
        });
      if (O.epoch !== u)
        throw (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake: cancelled in initializeShortcakeLinking",
              ])),
          ),
          r("err")("Shortcake: cancelled")
        );
      return (
        (O.pqOffer = s),
        (O.keypair = (a = m.keypair) != null ? a : null),
        (O.companionNonce = (i = m.companionNonce) != null ? i : null),
        (O.deviceType = t),
        (O.ref = e),
        (O.prologuePayloadBytes = m.prologuePayloadBytes),
        (O.stage = w.Initialized),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "Shortcake: initialized, PQ prologue payload ready",
            ])),
        ),
        m.prologuePayloadBytes
      );
    }
    function H() {
      (O.stage === w.Initialized || s(0, 152465, String(O.stage)),
        (O.stage = w.WaitingForPrimaryIdentity),
        (O.timeoutId = self.setTimeout(function () {
          (o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake: timed out waiting for PrimaryEphemeralIdentity",
              ])),
          ),
            O.clear(),
            o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
              reason: "timeout",
            }));
        }, A)),
        o("WAWebBackendApi").frontendFireAndForget("shortcakePrologueSent", {}),
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "Shortcake: prologue sent, awaiting PrimaryEphemeralIdentity",
            ])),
        ));
    }
    function G(e) {
      e: {
        if (e === "pq") {
          r("WAWebODS").incr("web.shortcake.pq.reply.pq");
          break e;
        }
        if (e === "classic") {
          r("WAWebODS").incr("web.shortcake.pq.reply.classic");
          break e;
        }
        if (e === "invalid") {
          r("WAWebODS").incr("web.shortcake.pq.reply.invalid");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    async function z(e) {
      (o("WALogger").LOG(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose([
            "Shortcake: received PrimaryEphemeralIdentity",
          ])),
      ),
        O.stage === w.WaitingForPrimaryIdentity ||
          s(0, 152467, String(O.stage)));
      var t = O.pqOffer;
      if (t != null) {
        var n,
          a,
          i,
          l,
          u = o("WAWebShortcakeLinkingAlgorithm").classifyPrimaryReply(e);
        if ((G(u), u === "pq")) return j(e);
        if (u === "invalid" || t === "pq_only")
          throw (
            O.clear(),
            o("WALogger").ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: reply does not match the PQ offer",
                ])),
            ),
            o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
              reason: "server_error",
            }),
            r("err")("Shortcake: reply does not match the PQ offer")
          );
        var c = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufsCompanionReg.pb").PrimaryEphemeralIdentitySpec,
            e,
          ),
          d = ((n = c.publicKey) == null ? void 0 : n.byteLength) === 32;
        if (!d || ((a = c.nonce) == null ? void 0 : a.byteLength) !== 32)
          throw (
            O.clear(),
            o("WALogger").ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: classic reply to a Dual offer has a bad key or nonce",
                ])),
            ),
            o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
              reason: "server_error",
            }),
            r("err")(
              d
                ? "Shortcake: PrimaryEphemeralIdentity.nonce must be 32 bytes"
                : "Shortcake: PrimaryEphemeralIdentity.publicKey must be 32 bytes",
            )
          );
        ((i = O.pqSession) == null || i.free(),
          (O.pqSession = null),
          (O.pqOffer = null),
          (l = O.handoffSalt) == null || l.fill(0),
          (O.handoffSalt = null));
      }
      var m = O.companionNonce,
        p = O.keypair,
        S = O.deviceType,
        R = O.ref;
      if (m == null || p == null || S == null || R == null)
        throw r("err")(
          "Shortcake: missing state for handlePrimaryEphemeralIdentity",
        );
      var L = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsCompanionReg.pb").PrimaryEphemeralIdentitySpec,
          e,
        ),
        E = L.publicKey;
      if (E == null || E.byteLength !== 32)
        throw r("err")(
          "Shortcake: PrimaryEphemeralIdentity.publicKey must be 32 bytes",
        );
      (O.timeoutId != null &&
        (self.clearTimeout(O.timeoutId), (O.timeoutId = null)),
        (O.stage = w.WaitingForVerificationCodeConfirmation));
      var k = O.epoch;
      try {
        (await o("WAWebShortcakeLinkingIq").sendCompanionNonce(m),
          o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake: CompanionNonce sent",
              ])),
          ));
        var I = await o(
            "WAWebShortcakeLinkingAlgorithm",
          ).deriveVerificationCode(m, L),
          T = await o("WAWebShortcakeLinkingAlgorithm").deriveEncryptionKey({
            companionEphemeralPrivateKey: p.privKey,
            deviceType: S,
            primaryPublicKey: E,
            ref: R,
          });
        if (O.epoch !== k)
          throw (
            o("WALogger").LOG(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: cancelled in handlePrimaryEphemeralIdentity",
                ])),
            ),
            r("err")("Shortcake: cancelled")
          );
        return (
          (O.encryptionKey = T),
          (O.verificationCode = I),
          (O.timeoutId = self.setTimeout(function () {
            (o("WALogger").WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: timeout awaiting verification code",
                ])),
            ),
              O.clear(),
              o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
                reason: "timeout",
              }));
          }, A)),
          o("WAWebBackendApi").frontendFireAndForget(
            "shortcakeVerificationCodeReady",
            { verificationCode: I, skipHandoffUx: O.skipHandoffUx },
          ),
          o("WALogger").LOG(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake: verification code ready, awaiting user",
              ])),
          ),
          I
        );
      } catch (e) {
        throw (
          O.epoch === k &&
            (O.clear(),
            o("WALogger").ERROR(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: handlePrimaryEphemeralIdentity failed",
                ])),
            ),
            o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
              reason: "server_error",
            })),
          e
        );
      }
    }
    async function j(e) {
      (O.timeoutId != null &&
        (self.clearTimeout(O.timeoutId), (O.timeoutId = null)),
        (O.stage = w.WaitingForVerificationCodeConfirmation));
      var t = O.epoch;
      try {
        var n = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufsCompanionReg.pb").PrimaryPayloadSpec,
            e,
          ),
          a = r("nullthrows")(n.primaryEphemeralIdentity),
          i = r("nullthrows")(n.shortcakeMessage2),
          l = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufsCompanionReg.pb").PrimaryEphemeralIdentitySpec,
            a,
          );
        if (
          l.selectedSuite !==
            o("WAWebProtobufsCompanionReg.pb").ShortcakeSuite.XWING ||
          l.publicKey != null ||
          l.nonce != null
        )
          throw r("err")(
            "Shortcake: invalid PrimaryEphemeralIdentity in a PQ reply",
          );
        var s = l.handoffSkip === !0;
        if (s && !O.skipHandoffUx)
          throw r("err")("Shortcake: handoff_skip without a handoff proof");
        if (s && O.handoffSalt == null)
          throw r("err")("Shortcake: handoff_skip without a handoff salt");
        var u = r("nullthrows")(O.pqSession);
        O.pqSession = null;
        var c = u.finish(new Uint8Array(i), new Uint8Array(a)),
          d = c.message3,
          m = c.sas,
          p = c.sessionKey;
        ((O.pqSessionKey = p),
          (O.pqHandoffSkipApplied = s),
          (O.keypair = null),
          (O.companionNonce = null),
          await o("WAWebShortcakeLinkingIq").sendCompanionNonce(d),
          o("WALogger").LOG(
            S ||
              (S = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake: message 3 sent",
              ])),
          ));
        var _ = o("WAWebShortcakeLinkingAlgorithm").derivePqVerificationCode(m);
        if (O.epoch !== t)
          throw (
            o("WALogger").LOG(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: cancelled in handlePrimaryEphemeralIdentity",
                ])),
            ),
            r("err")("Shortcake: cancelled")
          );
        return (
          (O.verificationCode = _),
          (O.timeoutId = self.setTimeout(function () {
            (o("WALogger").WARN(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: timeout awaiting verification code",
                ])),
            ),
              O.clear(),
              o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
                reason: "timeout",
              }));
          }, A)),
          o("WAWebBackendApi").frontendFireAndForget(
            "shortcakeVerificationCodeReady",
            { verificationCode: _, skipHandoffUx: O.skipHandoffUx && s },
          ),
          o("WALogger").LOG(
            E ||
              (E = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake: PQ verification code ready, awaiting user",
              ])),
          ),
          _
        );
      } catch (e) {
        throw (
          O.epoch === t &&
            (O.clear(),
            o("WALogger").ERROR(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: handlePrimaryEphemeralIdentity failed",
                ])),
            ),
            o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
              reason: "server_error",
            })),
          e
        );
      }
    }
    async function K(e) {
      var t, n;
      (o("WALogger").LOG(
        I ||
          (I = babelHelpers.taggedTemplateLiteralLoose([
            "Shortcake: user confirmed verification code",
          ])),
      ),
        O.stage === w.WaitingForVerificationCodeConfirmation ||
          s(0, 152466, String(O.stage)));
      var a = O.encryptionKey,
        i = (t = O.pqSessionKey) == null ? void 0 : t.slice();
      if (a == null && i == null)
        throw r("err")("Shortcake: missing encryption key");
      var l = O.pqHandoffSkipApplied
        ? (n = O.handoffSalt) == null
          ? void 0
          : n.slice()
        : null;
      (O.timeoutId != null &&
        (self.clearTimeout(O.timeoutId), (O.timeoutId = null)),
        (O.stage = w.WaitingForPairingCompletion));
      var u = O.epoch;
      try {
        var c =
          i == null
            ? r("nullthrows")(a)
            : await o("WAWebShortcakeLinkingAlgorithm").derivePqEncryptionKey(
                i,
                l,
              );
        if (i != null && O.epoch !== u)
          throw (
            o("WALogger").LOG(
              T ||
                (T = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: cancelled in confirmVerificationCode",
                ])),
            ),
            r("err")("Shortcake: cancelled")
          );
        var d = await o("WAWebShortcakeLinkingAlgorithm").encryptPairingRequest(
            e,
            c,
          ),
          m = d.encryptedPayload,
          p = d.iv,
          _ = o("encodeProtobuf")
            .encodeProtobuf(
              o("WAWebProtobufsCompanionReg.pb").EncryptedPairingRequestSpec,
              { encryptedPayload: m, iv: p },
            )
            .readBuffer();
        if (i != null && O.epoch !== u)
          throw (
            o("WALogger").LOG(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: cancelled in confirmVerificationCode",
                ])),
            ),
            r("err")("Shortcake: cancelled")
          );
        if (
          (await o("WAWebShortcakeLinkingIq").sendEncryptedPairingRequest(
            new Uint8Array(_),
          ),
          O.epoch !== u)
        )
          throw (
            o("WALogger").LOG(
              x ||
                (x = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: cancelled in confirmVerificationCode",
                ])),
            ),
            r("err")("Shortcake: cancelled")
          );
        ((O.keypair = null),
          (O.companionNonce = null),
          (O.encryptionKey = null),
          O.wipePqKeys(),
          (O.timeoutId = self.setTimeout(function () {
            (o("WALogger").WARN(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: timed out waiting for pairing completion",
                ])),
            ),
              O.clear(),
              o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
                reason: "timeout",
              }));
          }, A)),
          o("WALogger").LOG(
            P ||
              (P = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake: EncryptedPairingRequest sent, awaiting pairing",
              ])),
          ));
      } catch (e) {
        throw (
          O.epoch === u &&
            (O.clear(),
            o("WALogger").ERROR(
              N ||
                (N = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake: confirmVerificationCode failed",
                ])),
            ),
            o("WAWebBackendApi").frontendFireAndForget("shortcakeError", {
              reason: "server_error",
            })),
          e
        );
      } finally {
        (i == null || i.fill(0), l == null || l.fill(0));
      }
    }
    function Q() {
      (o("WALogger").LOG(
        M ||
          (M = babelHelpers.taggedTemplateLiteralLoose([
            "Shortcake: cancelling",
          ])),
      ),
        o("WAWebShortcakeLinkingHandoffProof").getHandoffKeyHolder().clear(),
        O.clear());
    }
    ((l.ShortcakeLinkingStage = w),
      (l.getShortcakeLinkingStage = B),
      (l.setSkipHandoffUx = W),
      (l.setPairingHandoffSalt = q),
      (l.initializeShortcakeLinking = U),
      (l.markPrologueSent = H),
      (l.handlePrimaryEphemeralIdentity = z),
      (l.confirmVerificationCode = K),
      (l.cancelShortcakeLinking = Q));
  },
  98,
);
