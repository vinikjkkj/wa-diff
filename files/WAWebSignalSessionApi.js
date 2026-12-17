__d(
  "WAWebSignalSessionApi",
  [
    "WAJids",
    "WALogger",
    "WAWebABProps",
    "WAWebAdvSignatureApi",
    "WAWebApiContact",
    "WAWebCryptoCurve25519",
    "WAWebCryptoLibrary",
    "WAWebCryptoLibraryDbCallbacksApi",
    "WAWebCryptoLibrarySessionApi",
    "WAWebCryptoLibraryUtilsApi",
    "WAWebSessionScope",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebSignalStoreApi",
    "WAWebWidFactory",
    "err",
    "gkx",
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
      C = 32,
      b = [
        o("WAWebSessionScope").SessionScope.DEFAULT,
        o("WAWebSessionScope").SessionScope.STATUS,
        o("WAWebSessionScope").SessionScope.PQ,
      ];
    async function v(t, n, a) {
      var i = t.deviceIdentity,
        l = t.identity,
        u = t.wid;
      if (
        (r("gkx")("9092")
          ? o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Signal::createSignalSession with ",
                  " sessionScope=",
                  "",
                ])),
              u.toString({ legacy: !0 }),
              n != null ? n : "default",
            )
          : o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Signal::createSignalSession sessionScope=",
                  "",
                ])),
              n != null ? n : "default",
            ),
        u.device != null && u.device !== o("WAJids").DEFAULT_DEVICE_ID)
      ) {
        if (!i)
          throw r("err")(
            "Signal::createSignalSession: expected device-identity in keyBundle for companion device",
          );
        var c = await o("WAWebAdvSignatureApi").validateADVwithIdentityKey(
          u,
          i,
          l,
        );
        if (!c)
          throw r("err")(
            "Signal::createSignalSession: invalid identityKey fetched",
          );
      }
      return o("WAWebCryptoLibrarySessionApi").createSignalSession(
        S(t),
        u,
        n,
        a,
      );
    }
    function S(e) {
      var t, n, r;
      try {
        t = o("WAWebCryptoCurve25519").toSignalCurvePubKey(
          e.identity.slice().buffer,
        );
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "Assertion failed!",
                ])),
            )
            .sendLogs(
              "Signal::createSignalSession: invalid identityKey fetched",
            ),
          e
        );
      }
      try {
        n = o("WAWebCryptoCurve25519").toSignalCurvePubKey(
          e.skey.pubkey.slice().buffer,
        );
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "Assertion failed!",
                ])),
            )
            .sendLogs(
              "Signal::createSignalSession: invalid signedPreKey fetched",
            ),
          e
        );
      }
      if (e.key)
        try {
          r = o("WAWebCryptoCurve25519").toSignalCurvePubKey(
            e.key.pubkey.slice().buffer,
          );
        } catch (e) {
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "Assertion failed!",
                ])),
            )
            .sendLogs("Signal::createSignalSession: invalid preKey fetched");
        }
      var a = {
        registrationId: e.regId,
        identityKey: t,
        signedPreKey: {
          keyId: e.skey.id,
          publicKey: n,
          signature: e.skey.signature.slice().buffer,
        },
      };
      e.key && r && (a.preKey = { keyId: e.key.id, publicKey: r });
      var i = e.kyberKey;
      return (
        i != null &&
          (a.kyberKey = {
            keyId: i.id,
            publicKey: new Uint8Array(i.publicKey).buffer,
            signature: new Uint8Array(i.signature).buffer,
          }),
        a
      );
    }
    function R(e, t) {
      return (
        o("WAWebApiContact").checkPnToLidMapping(
          e,
          o("WAWebApiContact").CheckPnToLidMappingCaller
            .WAWEB_SIGNAL_SESSION_HAS_SIGNAL_SESSIONS,
        ),
        o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .containSessions(
            e.map(function (e) {
              return o("WAWebSignalCommonUtils")
                .createSignalAddress(e, t)
                .toString();
            }),
          )
      );
    }
    async function L(e, t) {
      var n = await o("WAWebCryptoLibrarySessionApi").getRemoteRegId(e, t);
      return n != null || t === o("WAWebSessionScope").SessionScope.DEFAULT
        ? n
        : o("WAWebCryptoLibrarySessionApi").getRemoteRegId(
            e,
            o("WAWebSessionScope").SessionScope.DEFAULT,
          );
    }
    function E(e, t, n, r, a) {
      if (n.byteLength !== C) return Promise.resolve(!1);
      var i = new Uint8Array(
        o("WAWebCryptoCurve25519").toSignalCurvePubKey(n.slice().buffer),
      );
      return o("WAWebCryptoLibrarySessionApi").hasPendingPreKeySession(
        e,
        t,
        i,
        r,
        a != null ? a : o("WAWebSessionScope").SessionScope.DEFAULT,
      );
    }
    async function k(e, t) {
      var n = o("WAWebCryptoLibraryDbCallbacksApi").selectLoadSession(
          o("WAWebCryptoLibraryDbCallbacksApi").getCryptoDbCallbacks(),
          t,
        ),
        r = await n(o("WAJids").unsafeCoerceToDeviceJid(e.toJid()));
      return (r == null ? void 0 : r.initialExchangeInfo) != null;
    }
    async function I(e) {
      o("WAWebApiContact").checkPnToLidMapping(
        [e],
        o("WAWebApiContact").CheckPnToLidMappingCaller
          .WAWEB_SIGNAL_SESSION_DELETE_REMOTE_INFO,
      );
      var t = o("WAWebSignalCommonUtils").createSignalAddress(e).toString();
      o("WALogger").LOG(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "[session] deleteRemoteInfo",
          ])),
      );
      var n = [
        o("WAWebSignalProtocolStore")
          .getSignalProtocolStore()
          .removeIdentity(t),
      ].concat(
        b.map(function (t) {
          return o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .removeSession(
              o("WAWebSignalCommonUtils").createSignalAddress(e, t).toString(),
            );
        }),
      );
      await Promise.all(n);
    }
    async function T(e, t) {
      o("WAWebApiContact").checkPnToLidMapping(
        [e],
        o("WAWebApiContact").CheckPnToLidMappingCaller
          .WAWEB_SIGNAL_SESSION_DELETE_REMOTE_SESSION,
      );
      var n = t != null ? [t] : b;
      (o("WALogger").LOG(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose([
            "[session] deleteRemoteSession scope=",
            "",
          ])),
        t != null ? t : "all",
      ),
        await Promise.all(
          n.map(function (t) {
            return o("WAWebSignalProtocolStore")
              .getSignalProtocolStore()
              .removeSession(
                o("WAWebSignalCommonUtils")
                  .createSignalAddress(e, t)
                  .toString(),
              );
          }),
        ));
    }
    function D(e, t) {
      var n = o("WAWebSignalCommonUtils").createSignalAddress(e, t).toString();
      return o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .maybeCleanUpUnconvertedSession(n);
    }
    async function x(e, t) {
      var n = o("WAWebCryptoLibraryDbCallbacksApi").getCryptoDbCallbacks(),
        a = o("WAJids").unsafeCoerceToDeviceJid(e.toJid()),
        i = await r("WAWebCryptoLibraryUtilsApi").getSessionAliceBaseKey(
          a,
          o("WAWebCryptoLibraryDbCallbacksApi").selectLoadSession(n, t),
        );
      return i.success === !0 ? i.value : null;
    }
    async function $(e, t, n, r) {
      o("WAWebApiContact").checkPnToLidMapping(
        [e],
        o("WAWebApiContact").CheckPnToLidMappingCaller
          .WAWEB_SIGNAL_SESSION_SAVE_SESSION_BASE_KEY,
      );
      var a = o("WAWebSignalCommonUtils").createSignalAddress(e, n),
        i = await x(e, n);
      i
        ? await o("WAWebSignalStoreApi").waSignalStore.saveBaseKey(
            a.toString(),
            t,
            i,
            r == null ? void 0 : r.overwrite,
          )
        : o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "saveSessionBaseKey: for ",
                ", no basekey provided",
              ])),
            t,
          );
    }
    async function P(e, t, n, r) {
      o("WAWebApiContact").checkPnToLidMapping(
        [e],
        o("WAWebApiContact").CheckPnToLidMappingCaller
          .WAWEB_SIGNAL_SESSION_HAS_SAME_BASE_KEY,
      );
      var a = o("WAWebSignalCommonUtils").createSignalAddress(e, n),
        i = await Promise.all([
          x(e, n),
          o("WAWebSignalStoreApi").waSignalStore.loadBaseKey(
            a.toString(),
            t,
            r == null ? void 0 : r.useLatest,
          ),
        ]),
        l = i[0],
        s = i[1];
      return s
        ? l
          ? o("WAWebSignalCommonUtils").bufferEqual(s, l)
            ? (o("WALogger").LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "hasSameBaseKey: ",
                    ", baseKey match",
                  ])),
                t,
              ),
              !0)
            : (o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "hasSameBaseKey: ",
                    ", baseKey mismatch",
                  ])),
                t,
              ),
              !1)
          : (o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "hasSameBaseKey: ",
                  ", no saved session",
                ])),
              t,
            ),
            !1)
        : (o("WALogger").LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "hasSameBaseKey: ",
                ", no saved baseKey",
              ])),
            t,
          ),
          !1);
    }
    async function N(e, t, n) {
      var r = o("WAWebSignalCommonUtils").createSignalAddress(e, n),
        a = await o("WAWebSignalStoreApi").waSignalStore.loadBaseKey(
          r.toString(),
          t,
        );
      return a != null;
    }
    var M = new Map();
    async function w(e, t, n) {
      var r,
        a = o("WAWebWidFactory").createWid(t),
        i = O(a, e);
      M.set(i, ((r = M.get(i)) != null ? r : 0) + 1);
      try {
        return await o(
          "WAWebCryptoLibrarySessionApi",
        ).createGroupSenderSignalSession(a, e, n);
      } finally {
        F(i);
      }
    }
    function A(e, t) {
      return M.has(O(e, t));
    }
    function F(e) {
      var t,
        n = (t = M.get(e)) != null ? t : 0;
      n > 1 ? M.set(e, n - 1) : M.delete(e);
    }
    function O(e, t) {
      return e.toString({ legacy: !0 }) + "::" + t.toString();
    }
    async function B(e, t) {
      return o("WAWebCryptoLibrary").getGroupSenderKeyInfo(e, t);
    }
    function W(e, t) {
      return o("WAWebABProps").getABPropConfigValue(
        "web_sender_key_rotation_fix_enabled",
      )
        ? q(e, t)
        : o("WAWebSignalStoreApi").waSignalStore.removeSenderKey(U(e, t));
    }
    function q(e, t) {
      return o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .removeOwnSenderKey(U(e, t));
    }
    function U(e, t) {
      o("WAWebApiContact").checkPnToLidMapping(
        [t],
        o("WAWebApiContact").CheckPnToLidMappingCaller
          .WAWEB_SIGNAL_SESSION_DELETE_GROUP_SENDER_KEY_INFO,
      );
      var n = o("WAWebSignalCommonUtils").createSignalAddress(t);
      return e.toString({ legacy: !0 }) + "::" + n.toString();
    }
    function V(e) {
      o("WAWebApiContact").checkPnToLidMapping(
        [e],
        o("WAWebApiContact").CheckPnToLidMappingCaller
          .WAWEB_SIGNAL_SESSION_DELETE_DEVICE_SENDER_KEY,
      );
      var t = String(o("WAWebSignalCommonUtils").createSignalAddress(e));
      return o("WAWebSignalStoreApi").waSignalStore.removeSenderKeyBySenderId(
        t,
      );
    }
    ((l.createSignalSession = v),
      (l.toSignalPrekeyBundle = S),
      (l.hasSignalSessions = R),
      (l.getRemoteRegId = L),
      (l.hasPendingPreKeySession = E),
      (l.hasUnacknowledgedPreKey = k),
      (l.deleteRemoteInfo = I),
      (l.deleteRemoteSession = T),
      (l.maybeDeleteUnconvertedSession = D),
      (l.saveSessionBaseKey = $),
      (l.hasSameBaseKey = P),
      (l.hasSavedBaseKey = N),
      (l.createGroupSignalSession = w),
      (l.isGroupSenderKeyInstallPending = A),
      (l.getGroupSenderKeyInfo = B),
      (l.deleteGroupSenderKeyInfo = W),
      (l.deleteOwnSenderKey = q),
      (l.deleteDeviceSenderKey = V));
  },
  98,
);
