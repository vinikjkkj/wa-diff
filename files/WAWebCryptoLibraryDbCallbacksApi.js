__d(
  "WAWebCryptoLibraryDbCallbacksApi",
  [
    "WAByteArray",
    "WALogger",
    "WAResultOrError",
    "WASignalKeys",
    "WASignalLocalStorageProtocol.pb",
    "WASignalOther",
    "WAWebApiContact",
    "WAWebSchemaKyberLastResortKey",
    "WAWebSchemaKyberPrekey",
    "WAWebSessionScope",
    "WAWebSharedPrekeyBundleGating",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d(e, t) {
      return t === o("WAWebSessionScope").SessionScope.PQ
        ? e.loadSessionPqScope
        : t === o("WAWebSessionScope").SessionScope.STATUS
          ? e.loadSessionStatusScope
          : e.loadSession;
    }
    function m(e, t) {
      return t === o("WAWebSessionScope").SessionScope.PQ
        ? e.handleNewSessionPqScope
        : t === o("WAWebSessionScope").SessionScope.STATUS
          ? e.handleNewSessionStatusScope
          : e.handleNewSession;
    }
    function p() {
      var t = async function (t) {
          var e = o("WAWebWidFactory").createDeviceWidOrThrow(t);
          o("WAWebApiContact").checkPnToLidMapping(
            [e],
            o("WAWebApiContact").CheckPnToLidMappingCaller
              .WAWEB_CRYPTO_LIBRARY_DB_CALLBACK_API_LOAD_SESSION,
          );
          var n = o("WAWebSignalCommonUtils").createSignalAddress(e),
            r = await o("WAWebSignalProtocolStore")
              .getSignalProtocolStore()
              .loadSession(n);
          return r != null ? r : null;
        },
        n = async function (t, n, r, a, i, l) {
          l === void 0 && (l = !1);
          var e = o("WAWebWidFactory").createDeviceWidOrThrow(t);
          o("WAWebApiContact").checkPnToLidMapping(
            [e],
            o("WAWebApiContact").CheckPnToLidMappingCaller
              .WAWEB_CRYPTO_LIBRARY_DB_CALLBACK_API_HANDLE_NEW_SESSION,
          );
          var s = o("WAWebSignalCommonUtils").createSignalAddress(e),
            u = o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleAgent(e);
          return Promise.all([
            !l &&
              !u &&
              o("WAWebSignalProtocolStore")
                .getSignalProtocolStore()
                .storeSession(s, n),
            r &&
              !u &&
              o("WAWebSignalProtocolStore")
                .getSignalProtocolStore()
                .saveIdentity(s, o("WAByteArray").uint8ArrayToBuffer(r)),
            a != null &&
              o("WAWebSignalProtocolStore")
                .getSignalProtocolStore()
                .removePreKey(a),
          ]).then(function () {
            return o("WAResultOrError").makeResult();
          });
        },
        r = function (t, n) {
          var e = o("WAWebWidFactory").createDeviceWidOrThrow(n);
          o("WAWebApiContact").checkPnToLidMapping(
            [e],
            o("WAWebApiContact").CheckPnToLidMappingCaller
              .WAWEB_CRYPTO_LIBRARY_DB_CALLBACK_API_LOAD_SENDER_KEY_SESSION,
          );
          var r = o("WAWebSignalCommonUtils").createSignalLikeSenderKeyName(
            t,
            e,
          );
          return o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .loadSenderKey(r)
            .then(function (e) {
              if (e == null)
                return o("WAResultOrError").makeError(
                  "errLoadSenderKeySession",
                );
              var t = e;
              return o("WAResultOrError").makeResult(t);
            });
        },
        a = function (t) {
          var e = t.author,
            n = t.groupId,
            r = t.updated,
            a = o("WAWebWidFactory").createDeviceWidOrThrow(e);
          o("WAWebApiContact").checkPnToLidMapping(
            [a],
            o("WAWebApiContact").CheckPnToLidMappingCaller
              .WAWEB_CRYPTO_LIBRARY_DB_CALLBACK_API_SAVE_SENDER_KEY_SESSION,
          );
          var i = o("WAWebSignalCommonUtils").createSignalLikeSenderKeyName(
            n,
            a,
          );
          return o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .storeSenderKey(i, r);
        },
        i = async function (n) {
          var t = o("WAWebWidFactory").createDeviceWidOrThrow(n);
          o("WAWebApiContact").checkPnToLidMapping(
            [t],
            o("WAWebApiContact").CheckPnToLidMappingCaller
              .WAWEB_CRYPTO_LIBRARY_DB_CALLBACK_API_LOAD_SESSION,
          );
          var r = o("WAWebSignalCommonUtils").createSignalAddress(
            t,
            o("WAWebSessionScope").SessionScope.STATUS,
          );
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[status-session] loadSessionStatusScope",
              ])),
          );
          var a = await o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .loadSession(r);
          return a != null ? a : null;
        },
        l = async function (t, n, r, a, i, l) {
          l === void 0 && (l = !1);
          var e = o("WAWebWidFactory").createDeviceWidOrThrow(t);
          o("WAWebApiContact").checkPnToLidMapping(
            [e],
            o("WAWebApiContact").CheckPnToLidMappingCaller
              .WAWEB_CRYPTO_LIBRARY_DB_CALLBACK_API_HANDLE_NEW_SESSION,
          );
          var u = o("WAWebSignalCommonUtils").createSignalAddress(
              e,
              o("WAWebSessionScope").SessionScope.STATUS,
            ),
            c = o("WAWebSignalCommonUtils").createSignalAddress(e),
            d = o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleAgent(e);
          return (
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[status-session] handleNewSessionStatusScope",
                ])),
            ),
            Promise.all([
              !l &&
                !d &&
                o("WAWebSignalProtocolStore")
                  .getSignalProtocolStore()
                  .storeSession(u, n),
              r &&
                !d &&
                o("WAWebSignalProtocolStore")
                  .getSignalProtocolStore()
                  .saveIdentity(c, o("WAByteArray").uint8ArrayToBuffer(r)),
              a != null &&
                o("WAWebSignalProtocolStore")
                  .getSignalProtocolStore()
                  .removePreKey(a),
            ]).then(function () {
              return o("WAResultOrError").makeResult();
            })
          );
        },
        d = async function (t) {
          var e = o("WAWebWidFactory").createDeviceWidOrThrow(t);
          o("WAWebApiContact").checkPnToLidMapping(
            [e],
            o("WAWebApiContact").CheckPnToLidMappingCaller
              .WAWEB_CRYPTO_LIBRARY_DB_CALLBACK_API_LOAD_SESSION,
          );
          var n = o("WAWebSignalCommonUtils").createSignalAddress(
            e,
            o("WAWebSessionScope").SessionScope.PQ,
          );
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[pq-session] loadSessionPqScope",
              ])),
          );
          var r = await o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .loadSession(n);
          return r != null ? r : null;
        },
        m = async function (t, n, r, a, i, l) {
          l === void 0 && (l = !1);
          var e = o("WAWebWidFactory").createDeviceWidOrThrow(t);
          o("WAWebApiContact").checkPnToLidMapping(
            [e],
            o("WAWebApiContact").CheckPnToLidMappingCaller
              .WAWEB_CRYPTO_LIBRARY_DB_CALLBACK_API_HANDLE_NEW_SESSION,
          );
          var s = o("WAWebSignalCommonUtils").createSignalAddress(
              e,
              o("WAWebSessionScope").SessionScope.PQ,
            ),
            u = o("WAWebSignalCommonUtils").createSignalAddress(e),
            d = o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleAgent(e);
          return (
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[pq-session] handleNewSessionPqScope",
                ])),
            ),
            Promise.all([
              !l &&
                !d &&
                o("WAWebSignalProtocolStore")
                  .getSignalProtocolStore()
                  .storeSession(s, n),
              r &&
                !d &&
                o("WAWebSignalProtocolStore")
                  .getSignalProtocolStore()
                  .saveIdentity(u, o("WAByteArray").uint8ArrayToBuffer(r)),
              a != null &&
                o("WAWebSignalProtocolStore")
                  .getSignalProtocolStore()
                  .removePreKey(a),
            ]).then(function () {
              return o("WAResultOrError").makeResult();
            })
          );
        };
      return {
        loadSession: t,
        handleNewSession: n,
        loadSenderKeySession: r,
        saveSenderKeySession: a,
        loadSessionStatusScope: i,
        handleNewSessionStatusScope: l,
        loadSessionPqScope: d,
        handleNewSessionPqScope: m,
        loadSignedPreKey: function (t) {
          return o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .loadSignedPreKey(t)
            .then(function (e) {
              if (e == null) return null;
              var n = o("WASignalKeys").makeKeyPairFromArrayBuffers(
                  e.pubKey,
                  e.privKey,
                ),
                r = o("WASignalOther").encodeSignalProto(
                  o("WASignalLocalStorageProtocol.pb")
                    .SignedPreKeyRecordStructureSpec,
                  {
                    id: t,
                    publicKey: o("WASignalKeys").serializePubKey(n),
                    privateKey: n.privateKey,
                    signature: new Uint8Array(e.signature),
                    timestamp: 0,
                  },
                );
              return o("WASignalOther").castToByteEncoded(r);
            });
        },
        loadOneTimePreKey: function (t) {
          return o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .loadPreKey(t)
            .then(function (e) {
              if (e == null) return null;
              var n = o("WASignalKeys").makeKeyPairFromArrayBuffers(
                  e.pubKey,
                  e.privKey,
                ),
                r = o("WASignalOther").encodeSignalProto(
                  o("WASignalLocalStorageProtocol.pb")
                    .PreKeyRecordStructureSpec,
                  {
                    id: t,
                    publicKey: o("WASignalKeys").serializePubKey(n),
                    privateKey: n.privateKey,
                  },
                );
              return o("WASignalOther").castToByteEncoded(r);
            });
        },
        loadKyberPreKey: async function (t) {
          var e = await o("WAWebSchemaKyberPrekey").getTable().get(t);
          if (e != null)
            return {
              secretKey: new Uint8Array(e.keyPair.privKey),
              shouldDeleteAfterUse: !0,
            };
          var n = await o("WAWebSchemaKyberLastResortKey").getTable().get(t);
          return n == null
            ? null
            : {
                secretKey: new Uint8Array(n.keyPair.privKey),
                shouldDeleteAfterUse: !1,
              };
        },
        deleteKyberPreKey: async function (t) {
          await o("WAWebSchemaKyberPrekey").getTable().remove(t);
        },
        getRegistrationInfo: async function () {
          var e = await o("WAWebSignalProtocolStore")
              .getSignalProtocolStore()
              .getLocalRegistrationId(),
            t = await o("WAWebSignalProtocolStore")
              .getSignalProtocolStore()
              .getIdentityKeyPair();
          if (!(e == null || t == null) && e && t)
            return {
              regId: o("WASignalOther").castRegistrationId(e),
              staticKeyPair: o("WASignalKeys").makeKeyPairFromArrayBuffers(
                t.pubKey.slice(1),
                t.privKey,
              ),
            };
        },
      };
    }
    ((l.selectLoadSession = d),
      (l.selectHandleNewSession = m),
      (l.getCryptoDbCallbacks = p));
  },
  98,
);
