__d(
  "WAWebWasaHatchOutboundWrapper",
  [
    "WACryptoAesGcm",
    "WALogger",
    "WATimeUtils",
    "WAWebBotMessageSecret",
    "WAWebBotUtils",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebProtobufsE2E.pb",
    "WAWebSendFailureError",
    "WAWebUserPrefsMultiDevice",
    "WAWebUserUtils",
    "WAWebWasaGenerateSecretEncryptedMessageProto",
    "WAWebWasaHatchSendKeyFailure",
    "WAWebWasaRootSecretDb",
    "WAWebWasaRootSecretWriter",
    "WAWebWasaUserPrefs",
    "WAWebWidToJid",
    "encodeProtobuf",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 12,
      u = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this, t) || this),
            (r.name = "WAWebWasaHatchWrapError"),
            n != null && (r.cause = n),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAWebSendFailureError").WAWebSendFailureError),
      c = (function (e) {
        function t(t) {
          var n, r;
          return (
            (r =
              e.call(
                this,
                "WASA Hatch outbound wrap: not paired (no target_message_key/root_secret)",
              ) || this),
            (r.name = "WAWebWasaHatchNotPairedError"),
            (r.pairingAgeBucket =
              (n = t == null ? void 0 : t.pairingAgeBucket) != null
                ? n
                : "unknown"),
            (r.reason = t == null ? void 0 : t.reason),
            (r.recoveryReason = t == null ? void 0 : t.recoveryReason),
            (r.trigger = t == null ? void 0 : t.trigger),
            r
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getPreconditionFailReason = function () {
            return "wasa_hatch_not_paired";
          }),
          (n.logPreconditionFailure = function (t) {
            var e = t.isManualRetry,
              n = t.path;
            o("WAWebWasaHatchSendKeyFailure").logWasaHatchSendKeyFailure({
              error: this,
              isManualRetry: e,
              path: n,
            });
          }),
          t
        );
      })(u);
    function d(e, t, n) {
      return (
        o("WAWebBotUtils").isHatchBot(e) &&
        !o("WAWebUserUtils").isMeAccount(t) &&
        n !== o("WAWebCommonMsgSubtypeTypes").MsgSubtype.BotRequestWelcome
      );
    }
    async function m(e) {
      var t = e.currentStanzaId,
        n = e.innerMessage,
        a = await p();
      if (a.type === "failure") throw new c(a.failure);
      var i = a.rootSecret,
        l = a.targetId,
        u = o("WAWebWidToJid").widToUserJid(
          o("WAWebUserUtils").getMeLidUserOrThrow(),
        ),
        d = o("WAWebWidToJid").widToUserJid(
          o("WAWebBotUtils").HATCH_BOT_FBID_WID,
        ),
        m = await o("WAWebBotMessageSecret").genBotMsgSecretFromMsgSecret(i),
        _ = await o("WAWebBotMessageSecret").genBotDecryptionKey({
          decryptSecret: m,
          messageSecretOriginalUserJid: u,
          senderJid: d,
          stanzaId: t,
        }),
        f = self.crypto.getRandomValues(new Uint8Array(s)),
        g = o("encodeProtobuf")
          .encodeProtobuf(o("WAWebProtobufsE2E.pb").MessageSpec, n)
          .readByteArrayView(),
        h = t + "\0" + u,
        y = await o("WACryptoAesGcm").gcmEncrypt(_, f, g, h);
      return r("WAWebWasaGenerateSecretEncryptedMessageProto")({
        targetMsgKey: o("WAWebWasaRootSecretDb").getWasaRootSecretMsgKeyForId(
          o("WAWebBotUtils").HATCH_BOT_FBID_WID,
          l,
        ),
        encPayload: y,
        encIv: f,
      });
    }
    async function p() {
      var e = o("WAWebWasaUserPrefs").getWasaActiveTargetId(
        o("WAWebBotUtils").HATCH_BOT_FBID_WID.user,
      );
      if (e == null) return _("no-active-target");
      var t = await o("WAWebWasaRootSecretDb").getWasaRootSecretForId(
        o("WAWebBotUtils").HATCH_BOT_FBID_WID,
        e,
      );
      return t == null
        ? _("no-root-secret-row")
        : { type: "key", rootSecret: t, targetId: e };
    }
    async function _(t) {
      var n = await o(
          "WAWebWasaRootSecretWriter",
        ).maybeRecoverWasaActiveTargetFromStore(
          o("WAWebBotUtils").HATCH_BOT_FBID_WID,
        ),
        r = n.reason,
        a = n.stanzaId,
        i =
          a != null
            ? await o("WAWebWasaRootSecretDb").getWasaRootSecretForId(
                o("WAWebBotUtils").HATCH_BOT_FBID_WID,
                a,
              )
            : null,
        l = o("WAWebWasaHatchSendKeyFailure").getWasaHatchPairingAgeBucket({
          nowSec: o("WATimeUtils").unixTime(),
          pairingSec: o("WAWebUserPrefsMultiDevice").getPairingTimestamp(),
        });
      return a != null && i != null
        ? (o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[wasa] Hatch send key rebuilt from syncd after ",
                  ": pairing_age=",
                  "",
                ])),
              t,
              l,
            )
            .sendLogs("wasa-hatch-send-key-rebuilt", { sampling: 0.1 }),
          { type: "key", rootSecret: i, targetId: a })
        : {
            type: "failure",
            failure: {
              pairingAgeBucket: l,
              reason: o(
                "WAWebWasaHatchSendKeyFailure",
              ).toWasaHatchSendKeyFailureReason({
                recoveredTargetId: a,
                recoveryReason: r,
              }),
              recoveryReason: r,
              trigger: t,
            },
          };
    }
    ((l.WAWebWasaHatchWrapError = u),
      (l.WAWebWasaHatchNotPairedError = c),
      (l.shouldWrapHatchOutbound = d),
      (l.wrapHatchOutboundMessage = m));
  },
  98,
);
