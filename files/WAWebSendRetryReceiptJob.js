__d(
  "WAWebSendRetryReceiptJob",
  [
    "$InternalEnum",
    "WALogger",
    "WAWap",
    "WAWebAdvSignatureApi",
    "WAWebCoexV2BotWid",
    "WAWebCoexV2GatingUtils",
    "WAWebCoexV2ReceiptRecipient",
    "WAWebCommsAckParser",
    "WAWebCommsWapMd",
    "WAWebCryptoCurve25519",
    "WAWebDeprecatedSendIqWorkerCompatible",
    "WAWebEphemeralDecodeBroadcastSetting",
    "WAWebGroupAgentReceipts",
    "WAWebHandleMsgError",
    "WAWebKyberPreKeyStore",
    "WAWebPQGatingUtils",
    "WAWebSelfLidReceiptUtils",
    "WAWebSendReceiptJobCommon",
    "WAWebSignalCommonErrors",
    "WAWebSignalConst",
    "WAWebSignalKeyApi",
    "WAWebSignalProtocolStore",
    "WAWebSignalStoreApi",
    "WAWebSignalUtilsApi",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "cr:10198",
    "cr:17674",
    "err",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 2,
      d = n("$InternalEnum")({
        UnknownError: 0,
        SignalErrorNoSession: 1,
        SignalErrorInvalidKey: 2,
        SignalErrorInvalidKeyId: 3,
        SignalErrorInvalidMessage: 4,
        SignalErrorInvalidSignature: 5,
        SignalErrorFutureMessage: 6,
        SignalErrorBadMac: 7,
        SignalErrorInvalidSession: 8,
        SignalErrorInvalidMsgKey: 9,
        BadBroadcastEphemeralSetting: 10,
        UnknownCompanionNoPrekey: 11,
        AdvFailure: 12,
        StatusRevokeDelay: 13,
      });
    async function m(t) {
      var a = t.externalId,
        i = t.failedEncType,
        l = t.isPeer,
        u = l === void 0 ? !1 : l,
        c = t.isStateless,
        d = c === void 0 ? !1 : c,
        m = t.omitKeys,
        f = m === void 0 ? !1 : m,
        g = t.onStanzaDispatched,
        h = t.participant,
        y = t.rawTs,
        C = t.receiptModeBitmask,
        b = t.recipient,
        v = t.retryCount,
        S = t.retryReason,
        R = t.to;
      r("gkx")("16539") &&
        (n("cr:10198") == null ||
          n("cr:10198").injectDebug(R, "RetryReceiptSent", "externalId:" + a));
      var L = p(g);
      if (r("gkx")("16539")) {
        var E =
          n("cr:17674") == null
            ? void 0
            : n("cr:17674").getDebugDoNotSendRetryReceipt();
        if (E != null && E > 0)
          return (
            n("cr:17674") == null ||
              n("cr:17674").setDebugDoNotSendRetryReceipt(E - 1),
            L(!1),
            Promise.resolve()
          );
      }
      try {
        var k = o("WAWebSignalProtocolStore").getSignalProtocolStore(),
          I = await Promise.all([
            k.getLocalRegistrationId(),
            k.getIdentityKeyPair(),
          ]),
          T = I[0],
          D = I[1];
        if (T == null || D == null)
          throw r("err")("No registration info found");
        var x =
            R.isUser() &&
            !R.isBot() &&
            !o("WAWebUserUtils").isMeAccount(
              o("WAWebWidFactory").asUserWidOrThrow(R),
            ),
          $;
        try {
          $ = await _({
            identityKeyPair: o("WAWebCryptoCurve25519").toCurveKeyPair(D),
            is1on1: x,
            isStateless: d,
            omitKeys: f,
            retryCount: v,
          });
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose(["error: ", ""])),
              t,
            )
            .sendLogs(
              "sendRetryReceipt: error while creating key section in retry receipt",
            );
        }
        var P = !R.isBot() && !!(h != null && h.isBot());
        if (
          P &&
          !o("WAWebGroupAgentReceipts").shouldSendGroupAgentRetryReceipt(
            R,
            h,
            i,
          )
        )
          return;
        var N = o("WAWap").DROP_ATTR,
          M = o("WAWap").DROP_ATTR,
          w = o("WAWap").DROP_ATTR,
          A,
          F = R,
          O = !1;
        if (
          R.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID) &&
          o("WAWebCoexV2GatingUtils").isCoexV2RecvEnabled()
        ) {
          A = o("WAWebCommsWapMd").USER_JID(R);
          var B =
            b != null
              ? o("WAWebCoexV2ReceiptRecipient").toCoexV2ReceiptRecipient(b)
              : null;
          B != null && (M = o("WAWebCommsWapMd").USER_JID(B));
        } else if (R.isUser()) {
          var W = o("WAWebSelfLidReceiptUtils").resolveSelfLidReceiptWids(
              R,
              u ? null : b,
            ),
            q = W.recipient,
            U = W.to;
          if (
            ((A = o("WAWebCommsWapMd").DEVICE_JID(U)),
            (F = U),
            o("WAWebUserUtils").isMeAccount(
              o("WAWebWidFactory").asUserWidOrThrow(R),
            ))
          )
            if (u) ((N = "peer"), (O = !0));
            else if (q) M = o("WAWebCommsWapMd").USER_JID(q);
            else
              return Promise.reject(
                r("err")(
                  "sendRetryReceipt: send retry to peer device without recipient",
                ),
              );
        } else
          ((A = o("WAWebCommsWapMd").CHAT_JID(R)),
            (w = h
              ? o("WAWebCommsWapMd").DEVICE_JID(h)
              : o("WAWap").DROP_ATTR));
        var V = O
            ? null
            : o("WAWebSendReceiptJobCommon").genReceiptMetaModeNode(
                C != null ? C : 0,
              ),
          H = o("WAWap").wap(
            "receipt",
            {
              id: o("WAWap").CUSTOM_STRING(a),
              to: A,
              participant: w,
              recipient: M,
              type: "retry",
              category: N,
            },
            o("WAWap").wap("retry", {
              v: "1",
              count: o("WAWap").INT(v),
              id: o("WAWap").CUSTOM_STRING(a),
              t: o("WAWap").CUSTOM_STRING(y),
              error: S != null ? o("WAWap").INT(S) : o("WAWap").DROP_ATTR,
            }),
            o("WAWap").wap(
              "registration",
              null,
              o("WAWap").BIG_ENDIAN_CONTENT(T),
            ),
            $,
            V,
          ),
          G = o(
            "WAWebDeprecatedSendIqWorkerCompatible",
          ).deprecatedSendStanzaAndWaitForAck(
            H,
            o("WAWebCommsAckParser").toCoreAckTemplate({
              id: a,
              class: "receipt",
              from: F,
              participant: h,
              type: "retry",
            }),
          );
        return (L(!!$), G);
      } catch (e) {
        o("WALogger")
          .ERROR(
            s || (s = babelHelpers.taggedTemplateLiteralLoose(["error: ", ""])),
            e,
          )
          .sendLogs(
            "sendRetryReceipt: error while creating or sending the retry message",
          );
      } finally {
        L(!1);
      }
    }
    function p(e) {
      var t = !1;
      return function (n) {
        t || ((t = !0), e == null || e(n));
      };
    }
    async function _(e) {
      var t = e.identityKeyPair,
        n = e.is1on1,
        r = n === void 0 ? !1 : n,
        a = e.isStateless,
        i = a === void 0 ? !1 : a,
        l = e.omitKeys,
        s = l === void 0 ? !1 : l,
        u = e.retryCount,
        c = await f({
          identityKeyPair: t,
          is1on1: r,
          isStateless: i,
          omitKeys: s,
          retryCount: u,
        }),
        d = c[0],
        m = c[1];
      return (
        m &&
          (await o("WAWebSignalStoreApi").waSignalStore.markKeyAsUploaded(
            m.keyId,
          ),
          await o(
            "WAWebSignalStoreApi",
          ).waSignalStore.markPreKeyAsDirectDistribution(m.keyId)),
        d
      );
    }
    async function f(e) {
      var t = e.identityKeyPair,
        n = e.is1on1,
        a = n === void 0 ? !1 : n,
        i = e.isStateless,
        l = i === void 0 ? !1 : i,
        s = e.omitKeys,
        d = s === void 0 ? !1 : s,
        m = e.retryCount,
        p = l || (!d && m >= c);
      if (!p) return Promise.resolve([null, null]);
      try {
        var _ = await Promise.all([
            o("WAWebSignalStoreApi").waSignalStore.getSignedPreKey(),
            o("WAWebSignalStoreApi").waSignalStore.getOrGenSinglePreKey(
              o("WAWebSignalKeyApi").generatePreKeyPair,
            ),
            o("WAWebAdvSignatureApi")
              .getADVEncodedIdentity()
              .then(function (e) {
                return (
                  (e == null || e.byteLength === 0) &&
                    o("WALogger")
                      .ERROR(
                        u ||
                          (u = babelHelpers.taggedTemplateLiteralLoose([
                            "getADVEncodedIdentity: sending empty device-identity",
                          ])),
                      )
                      .sendLogs(
                        "sending-retry-response-with-empty-device-identity",
                        { sampling: r("gkx")("9092") ? 1 : 0.1 },
                      ),
                  o("WAWap").wap("device-identity", null, e)
                );
              }),
          ]),
          f = _[0],
          g = _[1],
          h = _[2];
        if (!f) throw r("err")("Signed pre key is not available");
        var y = null;
        if (
          a &&
          o("WAWebPQGatingUtils").isPq1on1MessageEnabled() &&
          (await o("WAWebKyberPreKeyStore").isPQMigrated())
        ) {
          var C = await o(
            "WAWebKyberPreKeyStore",
          ).loadLatestKyberLastResortKey();
          C != null && (y = o("WAWebSignalUtilsApi").xmppPqPreKey(C));
        }
        var b = o("WAWap").wap(
          "keys",
          null,
          o("WAWap").wap("type", null, o("WAWebSignalConst").KEY_BUNDLE_TYPE),
          o("WAWap").wap("identity", null, t.pubKey),
          o("WAWebSignalUtilsApi").xmppPreKey(g),
          o("WAWebSignalUtilsApi").xmppSignedPreKey(f),
          y,
          h,
        );
        return [b, g];
      } catch (e) {
        throw r("err")("Could not create keys section for retry");
      }
    }
    function g(e) {
      if (e instanceof o("WAWebHandleMsgError").UnknownDeviceMessageError)
        return d.UnknownCompanionNoPrekey;
      if (e instanceof o("WAWebSignalCommonErrors").SignalDecryptionError)
        return e.message === "errSignalNoSession" ||
          e.message === "errLoadSenderKeySession"
          ? d.SignalErrorNoSession
          : e.message === "errSignalInvalidMsg"
            ? d.SignalErrorInvalidMessage
            : e.message === "errSignalInvalidKey"
              ? d.SignalErrorInvalidKey
              : e.message === "errSignalTooManyMessagesInFuture" ||
                  e.message === "errSignalGrpTooManyMessagesInFuture"
                ? d.SignalErrorFutureMessage
                : e.message === "errInvalidMacWithDecryptedPlaintext" ||
                    e.message === "errInvalidMacInvalidCipherKey" ||
                    e.message === "errInvalidMacInvalidCipherKeyNewChain"
                  ? d.SignalErrorBadMac
                  : void 0;
      if (
        e instanceof
        o("WAWebEphemeralDecodeBroadcastSetting").BroadcastEphSettingsError
      )
        return d.BadBroadcastEphemeralSetting;
    }
    ((l.RetryReason = d),
      (l.sendRetryReceipt = m),
      (l.getRetryReasonFromError = g));
  },
  98,
);
