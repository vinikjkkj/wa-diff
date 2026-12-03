__d(
  "WAWebOpenChatSocket",
  [
    "WABase64",
    "WABinary",
    "WACustomError",
    "WAFrameSocket",
    "WALogger",
    "WANoiseHandshake",
    "WAPromiseTimeout",
    "WAResultOrError",
    "WAWapDict",
    "WAWebABProps",
    "WAWebAppCommsCloseReason",
    "WAWebCommonSocketPlatformDetails",
    "WAWebCoreActionsODS",
    "WAWebCryptoCurve25519",
    "WAWebGetClientPayloadForLogin",
    "WAWebGetClientPayloadForRegistration",
    "WAWebNoiseInfoWorkerCompatible",
    "WAWebOfflineResumeHandshakeLogging",
    "WAWebOpenSocket",
    "WAWebPageLoadLogging",
    "WAWebParseCertificateChain",
    "WAWebProcessCertificate",
    "WAWebProtobufsWa6.pb",
    "WAWebSocketLogoutJob",
    "WAWebWamEnumWebcSocketConnectReasonType",
    "WAWebWebcSocketConnectWamEvent",
    "cr:17674",
    "decodeProtobuf",
    "encodeProtobuf",
    "err",
    "getErrorSafe",
    "nullthrows",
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
      x,
      $ = 1,
      P = 30,
      N = Math.pow(2, 31) - 1,
      M = 6,
      w = new Uint8Array([87, 65, M, o("WAWapDict").DICT_VERSION]),
      A = "Noise_XX_25519_AESGCM_SHA256\0\0\0\0",
      F = "Noise_IK_25519_AESGCM_SHA256\0\0\0\0",
      O = "Noise_XXfallback_25519_AESGCM_SHA256",
      B = { noise: null, screenLockEnabled: !1 };
    function W(e) {
      return o("WAWebOpenSocket").openWebSocket(e);
    }
    var q = (function () {
      function e(e, t) {
        ((this.$1 = self.performance.now()),
          (this.$2 = 0),
          (this.$3 = e),
          (this.$4 = t));
      }
      var t = e.prototype;
      return (
        (t.readNoiseInfo = async function () {
          if (this.$4 != null) return this.$4;
          var e = self.performance.now(),
            t = await o("WAWebNoiseInfoWorkerCompatible").getNoiseInfo();
          return (this.$3 && (this.$2 += self.performance.now() - e), t);
        }),
        (t.durationMs = function () {
          return Math.round(self.performance.now() - this.$1 - this.$2);
        }),
        e
      );
    })();
    async function U(e, t, n, r) {
      var a = ee(e),
        i = await r(),
        l = i ? i.edgeRouting : null,
        s = l ? o("WABase64").encodeB64UrlSafe(l) : null,
        u = await o("WAWebCryptoCurve25519").keyPair();
      return (
        o("WAWebPageLoadLogging").startPageLoadQplMeasure("socket_open"),
        W(s).then(async function (r) {
          var i,
            s = void 0;
          if (
            (o("WAWebPageLoadLogging").endPageLoadQplMeasure("socket_open"),
            t.markWebcSocketConnectDuration(),
            (t.webcSocketConnectReason = o(
              "WAWebPageLoadLogging",
            ).wasPageLoadQplLogged()
              ? o("WAWebWamEnumWebcSocketConnectReasonType")
                  .WEBC_SOCKET_CONNECT_REASON_TYPE.RECONNECT
              : o("WAWebWamEnumWebcSocketConnectReasonType")
                  .WEBC_SOCKET_CONNECT_REASON_TYPE.PAGE_LOAD),
            l)
          ) {
            var c = new (o("WABinary").Binary)();
            (c.write("ED", 0, 1),
              c.writeUint8(l.byteLength >> 16),
              c.writeUint16(l.byteLength & 65535),
              c.writeBuffer(l),
              (s = c.readByteArrayView()));
          }
          var d = s ? o("WABinary").Binary.build(s, w).readByteArrayView() : w,
            m = new (o("WAFrameSocket").FrameSocket)(r, d),
            p = (i = await a) != null ? i : B,
            _ = p.noise,
            f = p.screenLockEnabled,
            g = e && !f ? te(_, Y) : null;
          (o("WAWebPageLoadLogging").startPageLoadQplMeasure("auth_handshake"),
            t.startWebcAuthHandshakeDuration());
          var h = new q(f, _);
          if (g != null) {
            (o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
              handshake_path: "resume",
            }),
              o("WAWebPageLoadLogging").startPageLoadQplMeasure(
                "hs_noise_read",
              ));
            var y = await h.readNoiseInfo();
            o("WAWebPageLoadLogging").endPageLoadQplMeasure("hs_noise_read");
            var C = await H({
              authKeyPair: y == null ? void 0 : y.staticKeyPair,
              clientEphemeralKeyPair: u,
              handshakeTimer: h,
              isRegistered: e,
              serverKey: g,
              socket: m,
              socketOpenOptions: n,
            });
            return { handshakeTimer: h, noiseSocket: C };
          }
          o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
            handshake_path: "full",
          });
          var b = await V(m, u, e, n, h);
          return { handshakeTimer: h, noiseSocket: b };
        })
      );
    }
    function V(t, n, r, a, i) {
      var l = new (o("WANoiseHandshake").NoiseHandshake)(t);
      (l.start(A, w),
        o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[socket] doFullHandshake: openChatSocket send hello",
              ])),
          )
          .tags("handshake"),
        l.authenticate(n.pubKey));
      var s = { clientHello: { ephemeral: n.pubKey } };
      return G(l, t, s).then(function (e) {
        return K({
          clientEphemeralKeyPair: n,
          handshake: l,
          handshakeTimer: i,
          isRegistered: r,
          serverHello: e,
          socketOpenOptions: a,
        });
      });
    }
    function H(e) {
      var t = e.authKeyPair,
        n = e.clientEphemeralKeyPair,
        a = e.handshakeTimer,
        i = e.isRegistered,
        l = e.serverKey,
        v = e.socket,
        S = e.socketOpenOptions;
      if (t == null)
        return Promise.reject("resumeNoiseHandshake authKeyPair is null");
      var R = new (o("WANoiseHandshake").NoiseHandshake)(v);
      (o("WALogger")
        .LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[socket] resumeNoiseHandshake started",
            ])),
        )
        .tags("handshake"),
        R.start(F, w),
        o("WALogger")
          .LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[socket] resumeNoiseHandshake auth server static key",
              ])),
          )
          .tags("handshake"),
        R.authenticate(l),
        o("WALogger")
          .LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[socket] resumeNoiseHandshake auth client ephemeral key",
              ])),
          )
          .tags("handshake"),
        R.authenticate(n.pubKey),
        o("WALogger")
          .LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[socket] resumeNoiseHandshake EC Agreement 1",
              ])),
          )
          .tags("handshake"),
        R.mixIntoKey(o("WAWebCryptoCurve25519").sharedSecret(l, n.privKey)),
        o("WALogger")
          .LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[socket] resumeNoiseHandshake encrypt client static key",
              ])),
          )
          .tags("handshake"));
      var L = R.encrypt(Promise.resolve(t.pubKey)).catch(function (e) {
        return (
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "resumeNoiseHandshake failed to encrypt client static key",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          Promise.reject(e)
        );
      });
      (o("WALogger")
        .LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[socket] resumeNoiseHandshake EC Agreement 2",
            ])),
        )
        .tags("handshake"),
        R.mixIntoKey(o("WAWebCryptoCurve25519").sharedSecret(l, t.privKey)));
      var E = i
          ? o("WAWebGetClientPayloadForLogin").getClientPayloadForLogin(S)
          : o(
              "WAWebGetClientPayloadForRegistration",
            ).getClientPayloadForRegistration(S),
        k = R.encrypt(Promise.resolve(E)).catch(function (e) {
          return (
            o("WALogger")
              .ERROR(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "resumeNoiseHandshake failed to encrypt client login props",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            Promise.reject(e)
          );
        });
      return Promise.all([n.pubKey, k, L]).then(function (e) {
        var l,
          s = e[0],
          u = e[1],
          c = e[2];
        o("WALogger")
          .LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[socket] resumeNoiseHandshake send hello",
              ])),
          )
          .tags("handshake");
        var d = {
          clientHello: ((l = { ephemeral: s, payload: u }), (l.static = c), l),
        };
        return G(R, v, d).then(function (e) {
          o("WALogger")
            .LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[socket] resumeNoiseHandshake rcv hello",
                ])),
            )
            .tags("handshake");
          var l = o("decodeProtobuf").decodeProtobuf(
              o("WAWebProtobufsWa6.pb").HandshakeMessageSpec,
              e,
            ),
            s = l.serverHello,
            u = s || {},
            c = u.ephemeral,
            d = u.payload,
            m = u.static;
          if (m == null) {
            if (
              (o("WALogger")
                .LOG(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "[socket] resumeNoiseHandshake continuing resume handshake",
                    ])),
                )
                .tags("handshake"),
              !c)
            )
              throw r("err")("serverHello missing serverEphemeral");
            if (!d) throw r("err")("serverHello missing certificateCiphertext");
            return (
              R.authenticate(c),
              R.mixIntoKey(
                o("WAWebCryptoCurve25519").sharedSecret(c, n.privKey),
              ),
              R.mixIntoKey(
                o("WAWebCryptoCurve25519").sharedSecret(c, t.privKey),
              ),
              R.decrypt(d).then(function () {
                return (
                  o("WALogger")
                    .LOG(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "[socket] resumeNoiseHandshake deriving secrets",
                        ])),
                    )
                    .tags("handshake"),
                  R.finish()
                );
              })
            );
          }
          return (
            o("WALogger").LOG(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[socket] resumeNoiseHandshake failed: static ciphertext !null",
                ])),
            ),
            j({
              clientEphemeralKeyPair: n,
              handshakeTimer: a,
              isRegistered: i,
              serverHello: e,
              socket: v,
              socketOpenOptions: S,
            })
          );
        });
      });
    }
    function G(e, t, n) {
      var r = e.sendAndReceive(
        o("encodeProtobuf")
          .encodeProtobuf(o("WAWebProtobufsWa6.pb").HandshakeMessageSpec, n)
          .readByteArrayView(),
      );
      return o("WAWebABProps").getABPropConfigValue(
        "web_socket_handshake_timeout_enabled",
      )
        ? o("WAPromiseTimeout")
            .promiseTimeout(r, z())
            .catch(function (e) {
              return (
                e instanceof o("WACustomError").TimeoutError &&
                  t.close(
                    o("WAWebAppCommsCloseReason").AppCommsCloseReason
                      .HandshakeTimeout,
                  ),
                Promise.reject(e)
              );
            })
        : r;
    }
    function z() {
      var e =
        o("WAWebABProps").getABPropConfigValue(
          "web_socket_handshake_timeout_seconds",
        ) * 1e3;
      return Number.isFinite(e) && e > 0 && e <= N ? e : P * 1e3;
    }
    async function j(e) {
      var t = e.clientEphemeralKeyPair,
        n = e.handshakeTimer,
        r = e.isRegistered,
        a = e.serverHello,
        i = e.socket,
        l = e.socketOpenOptions,
        s = new (o("WANoiseHandshake").NoiseHandshake)(i);
      return (
        s.start(O, w),
        s.authenticate(t.pubKey),
        o("WALogger").LOG(
          v ||
            (v = babelHelpers.taggedTemplateLiteralLoose([
              "[socket] doFallbackHandshake continuing with server hello",
            ])),
        ),
        K({
          clientEphemeralKeyPair: t,
          handshake: s,
          handshakeTimer: n,
          isRegistered: r,
          serverHello: a,
          socketOpenOptions: l,
        })
      );
    }
    function K(e) {
      var t = e.clientEphemeralKeyPair,
        n = e.handshake,
        a = e.handshakeTimer,
        i = e.isRegistered,
        l = e.serverHello,
        s = e.socketOpenOptions;
      o("WALogger").LOG(
        S ||
          (S = babelHelpers.taggedTemplateLiteralLoose([
            "[socket] openChatSocket rcv hello",
          ])),
      );
      var u = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsWa6.pb").HandshakeMessageSpec,
          l,
        ),
        c = u.serverHello;
      if (!c) throw r("err")("ServerHello payload error");
      var d = c.ephemeral,
        m = c.payload,
        p = c.static;
      if (d == null || p == null || m == null)
        throw r("err")("Missing server Ephemeral");
      (n.authenticate(d),
        n.mixIntoKey(o("WAWebCryptoCurve25519").sharedSecret(d, t.privKey)));
      var _ = n.decrypt(p),
        f = _.then(function (e) {
          return o("WAWebCryptoCurve25519").sharedSecret(e, t.privKey);
        });
      return (
        n.mixIntoKey(f),
        Promise.all([_, n.decrypt(m), d]).then(function (e) {
          var t = e[0],
            r = e[1],
            o = e[2];
          return Q({
            certificate: r,
            handshake: n,
            handshakeTimer: a,
            isRegistered: i,
            options: s,
            serverEphemeral: o,
            serverStatic: t,
          });
        })
      );
    }
    async function Q(e) {
      var t = e.certificate,
        n = e.handshake,
        a = e.handshakeTimer,
        i = e.isRegistered,
        l = e.options,
        s = e.serverEphemeral,
        u = e.serverStatic;
      (await o("WAWebProcessCertificate").verifyAndProcessCertificate({
        certificate: t,
        serverStatic: u,
        isRegistered: i,
      }),
        await s);
      var c = i
        ? o("WAWebGetClientPayloadForLogin").getClientPayloadForLogin(l)
        : o(
            "WAWebGetClientPayloadForRegistration",
          ).getClientPayloadForRegistration(l);
      o("WAWebPageLoadLogging").startPageLoadQplMeasure("hs_noise_read");
      var d = await a.readNoiseInfo();
      (o("WAWebPageLoadLogging").endPageLoadQplMeasure("hs_noise_read"),
        d == null &&
          (o("WALogger")
            .LOG(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "[socket] Unable to decrypt noise data",
                ])),
            )
            .tags("launch-socket-chat", "handshake"),
          o("WAWebCoreActionsODS").logPageLoadErrorForcedLogout(),
          o("WAWebCoreActionsODS").logSessionForcedLogout(),
          await o("WAWebSocketLogoutJob").socketLogout(),
          r("nullthrows")(d, "Unexpected null: noiseData")));
      var m = r("nullthrows")(d).staticKeyPair;
      return Promise.all([X(m, n, s), n.encrypt(Promise.resolve(c))]).then(
        function (e) {
          var t = e[0],
            r = e[1],
            a = { clientFinish: { static: t, payload: r } };
          return (
            o("WALogger").LOG(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "[socket] continueFullHandshakeCore finish + derive secrets",
                ])),
            ),
            n.send(
              o("encodeProtobuf")
                .encodeProtobuf(
                  o("WAWebProtobufsWa6.pb").HandshakeMessageSpec,
                  a,
                )
                .readByteArrayView(),
            ),
            n.finish()
          );
        },
      );
    }
    function X(e, t, n) {
      var a = Promise.resolve(e.pubKey),
        i = t.encrypt(a);
      if (!n)
        return Promise.reject(
          r("err")("staticAgreement called before serverKeys"),
        );
      var l = o("WAWebCryptoCurve25519").sharedSecret(n, e.privKey);
      return (t.mixIntoKey(l), i);
    }
    var Y = 0,
      J = null;
    function Z() {
      return J;
    }
    function ee(e) {
      return e
        ? o("WAWebNoiseInfoWorkerCompatible").getNoiseInfoForLogin().catch(ne)
        : null;
    }
    function te(e, t) {
      if (t >= $)
        return (
          o("WALogger")
            .LOG(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "[socket] getCertificateChain failed ",
                  "x, fallback",
                ])),
              t,
            )
            .tags("handshake"),
          null
        );
      if (e == null)
        return (
          o("WALogger")
            .LOG(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "Unable to decrypt noise data for resume handshake",
                ])),
            )
            .tags("launch-socket-chat"),
          null
        );
      try {
        var n = e.certificateChainBuffer
          ? o("WAWebParseCertificateChain").parseCertificateChain(
              e.certificateChainBuffer,
            )
          : null;
        return o("WAWebCommonSocketPlatformDetails").makeServerInfoIfKnown(n);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              I ||
                (I = babelHelpers.taggedTemplateLiteralLoose([
                  "[socket][unified] getCertificateChain error",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("handshake"),
          null
        );
      }
    }
    function ne(e) {
      return (
        o("WALogger")
          .ERROR(
            T ||
              (T = babelHelpers.taggedTemplateLiteralLoose([
                "[socket] noise info for login failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("handshake"),
        null
      );
    }
    async function re(e, t, n) {
      try {
        var a = e || { passive: !1, pull: !0 },
          i = new (o(
            "WAWebWebcSocketConnectWamEvent",
          ).WebcSocketConnectWamEvent)(),
          l = await U(t, i, a, n),
          s = l.handshakeTimer,
          u = l.noiseSocket;
        return (
          o("WAWebPageLoadLogging").endPageLoadQplMeasure("auth_handshake"),
          i.markWebcAuthHandshakeDuration(),
          o("WAWebOfflineResumeHandshakeLogging").logOfflineResumeHandshakeT(
            s.durationMs(),
          ),
          i.commit(),
          (Y = 0),
          (J = null),
          o("WAResultOrError").makeResult(u)
        );
      } catch (e) {
        var c = r("getErrorSafe")(e);
        ((J = { error: c, atMs: Date.now() }),
          o("WAWebPageLoadLogging").incrementPageLoadQplSocketError());
        var d = oe();
        return (
          o("WALogger")
            .LOG(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "[socket][unified] handshake failed with ",
                  ", msg: ",
                  ", network: ",
                  "",
                ])),
              c.name,
              c.message,
              d,
            )
            .tags("handshake"),
          d &&
            (Y++,
            o("WALogger")
              .ERROR(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "[socket][unified] handshake failed. Retry count: ",
                    "",
                  ])),
                Y,
              )
              .tags("handshake")
              .sendLogs("handshake-error", { sampling: 0.01 })),
          o("WAResultOrError").makeError("disconnected")
        );
      }
    }
    function oe() {
      return self.navigator != null ? self.navigator.onLine : !0;
    }
    async function ae(e, t, n) {
      return re(e, t, n);
    }
    ((l.getLastChatSocketOpenError = Z), (l.openChatSocket = ae));
  },
  98,
);
