__d(
  "WAHandleGroupMsg",
  [
    "WABuildMpsPayload",
    "WACryptoManagerUtils",
    "WADecodeIncomingMsg",
    "WAFranking",
    "WAGetPlatformFromStanzaId",
    "WAGlobals",
    "WAJids",
    "WAMPSFlushable",
    "WAMessageLoggingPublisher",
    "WAMsgLogger",
    "WAReportingMeta",
    "WAResultOrError",
    "WATagsLogger",
    "WAValidateRevokeEditLabel",
    "err",
    "getSafeQplErrorMessage",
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
      N = o("WATagsLogger").TAGS(["GroupMsgHandling"]);
    function M(t, n, r, a, i) {
      var l,
        s = o("WAGlobals").getConfig().isRevokeLabelDropEnabled(),
        u = ((l = t.edit) != null ? l : "").slice(0, 8);
      return (
        N.WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " group message with edit=",
              ": ",
              ", stanzaId: ",
              "",
            ])),
          s ? "Dropping" : "Would drop",
          u,
          n,
          t.stanzaId,
        ),
        o("WAValidateRevokeEditLabel").bumpRevokeEditLabelDropCount(!0, n, s),
        s
          ? (o("WAMsgLogger").logRevokeLabelDrop(i, n),
            o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
              id: r,
              type: "revoke-label-drop",
            }),
            o("WAMsgLogger").endWAMessageReceiveFailure(i, n),
            a())
          : null
      );
    }
    async function w(e, t, n, a, i, l, y, C, b, v) {
      var S = e;
      if (S.version === "v2")
        throw (
          N.ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Decoded not v3 protobuff",
              ])),
          ),
          r("err")("Decoded not v3 protobuff")
        );
      if (S.type === "error") {
        var R =
          "Decoding error " +
          S.error +
          ", groupMsgType: " +
          n.type +
          ", platform: " +
          o("WAGetPlatformFromStanzaId").getPlatformFromStanzaId(t.stanzaId);
        throw (
          N.WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "",
                ", stanzaId: ",
                "",
              ])),
            R,
            t.stanzaId,
          ),
          N.ERROR(
            c || (c = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
            R,
          ),
          r("err")("Decoding error " + S.error)
        );
      }
      if (S.type === "msgWithSKDM") {
        var L = S.skdm;
        if (L.type === "error")
          throw (
            N.WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "msgWithSKDM skdm decoding error, stanzaId: ",
                  "",
                ])),
              t.stanzaId,
            ),
            N.ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "msgWithSKDM skdm decoding error",
                ])),
            ),
            r("err")("msgWithSKDM skdm decoding error")
          );
        var E = S.msg;
        if (o("WAGlobals").getConfig().isRevokeLabelDropEnabled()) {
          var k = E.version === "v3" && E.type !== "error" ? E : null,
            I = o("WAValidateRevokeEditLabel").validateRevokeEditLabel(
              t.edit,
              !0,
              k,
            ),
            T = I == null ? null : M(t, I, a, i, v);
          if (T != null) return T;
        }
        return (
          await F(L, n.chat, n.from, b),
          w(S.msg, t, n, a, i, l, y, C, b, v)
        );
      }
      if (S.type === "empty")
        return (
          N.WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "Handling empty message from platform: ",
                ", groupMsgType: ",
                ", stanzaId: ",
                "",
              ])),
            o("WAGetPlatformFromStanzaId").getPlatformFromStanzaId(t.stanzaId),
            n.type,
            t.stanzaId,
          ),
          N.ERROR(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "Handling empty message from platform: ",
                ", groupMsgType: ",
                "",
              ])),
            o("WAGetPlatformFromStanzaId").getPlatformFromStanzaId(t.stanzaId),
            n.type,
          ),
          o("WAMsgLogger").logInvisibleMsg(v),
          o("WAMsgLogger").endWAMessageReceiveSuccess(v),
          o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
            id: a,
            type: "invisible-msg-done",
          }),
          i()
        );
      var D = o("WAValidateRevokeEditLabel").validateRevokeEditLabel(
          t.edit,
          !0,
          S,
        ),
        x = D == null ? null : M(t, D, a, i, v);
      if (x != null) return x;
      if (S.type === "skdm")
        return (
          await F(S, n.chat, n.from, b),
          o("WAMsgLogger").logInvisibleMsg(v),
          o("WAMsgLogger").endWAMessageReceiveSuccess(v),
          o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
            id: a,
            type: "invisible-msg-done",
          }),
          i()
        );
      if (S.type === "instamadillo")
        throw (
          N.ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "Unsupported type instamadillo",
              ])),
          ),
          r("err")("Unsupported type instamadillo")
        );
      var $ = await o("WAFranking").handleAndValidateFrankingFromIncomingMsg(
        S,
        o("WAReportingMeta").getReportingMeta(t),
      );
      if ($.decision === o("WAFranking").FrankingDecision.DROP)
        return (
          N.ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "Received message with invalid or missing franking tag",
              ])),
          ),
          o("WAMsgLogger").logFrankingDrop(v),
          o("WAMsgLogger").endWAMessageReceiveFailure(v, "franking-drop"),
          o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
            id: a,
            type: "franking-drop",
          }),
          i()
        );
      switch (S.type) {
        case "subprotocol":
        case "ephemeral":
        case "futureProof": {
          (v.addPoint("mps_flush_start"),
            o("WAMPSFlushable").mpsFlushable.enqueue(
              o("WABuildMpsPayload").buildMpsMessageFromIncomingMessage(t, n, {
                type: "message",
                applicationPayload: S.applicationPayload,
              }),
              function (e) {
                if (e != null) {
                  (v.addPoint("mps_flush_fail", {
                    string: {
                      mpsError: o(
                        "getSafeQplErrorMessage",
                      ).getSafeQPLErrorMessage(e),
                    },
                  }),
                    N.ERROR(
                      h ||
                        (h = babelHelpers.taggedTemplateLiteralLoose([
                          "Failed to save group msg: ",
                          "",
                        ])),
                      e,
                    ),
                    v.endFail("persistence-error"));
                  return;
                }
                (v.addPoint("mps_flush_end"), v.endSuccess());
              },
              "handle_group_decrypted_msg",
            ));
          break;
        }
        default:
      }
      return l({ chat: n.chat, from: n.from, stanzaId: t.stanzaId });
    }
    function A(e, t, n, r, a, i, l, s, u) {
      var c = o(
        "WAValidateRevokeEditLabel",
      ).hideDecryptionFailureForRevokeLabel(e);
      return (
        o("WAMsgLogger").logDecryptFailure(u, i),
        o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
          errorResult: i,
          id: n,
          type: "decrypt-fail",
        }),
        N.WARN(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "Decrypted msg with error ",
              ", stanzaId: ",
              "",
            ])),
          i.error,
          c.stanzaId,
        ),
        c.hideDecryptionFailure === !1 &&
          (u.addPoint("mps_flush_start"),
          o("WAMPSFlushable").mpsFlushable.enqueue(
            o("WABuildMpsPayload").buildMpsMessageFromIncomingMessage(c, t, {
              type: "ciphertext",
            }),
            function (e) {
              if (e != null) {
                var t;
                (u.addPoint("mps_flush_fail", {
                  string: {
                    mpsError:
                      (t = e == null ? void 0 : e.message) != null
                        ? t
                        : "unknown",
                  },
                }),
                  u.endFail("persistence-error"),
                  N.ERROR(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose([
                        "Failed to save group ciphertext msg: ",
                        "",
                      ])),
                    e,
                  ));
                return;
              }
              (u.addPoint("mps_flush_end"), u.endFail("decryption-failure"));
            },
            "handle_group_ciphertext_msg",
          )),
        i.error === "errDuplicateMsg"
          ? Promise.resolve(
              r({ chat: t.chat, from: t.from, stanzaId: c.stanzaId }),
            )
          : (o("WAMsgLogger").logRetryIssued(u),
            o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
              id: n,
              type: "issue-retry",
            }),
            c.hideDecryptionFailure === !0 &&
              o("WAMsgLogger").endWAMessageReceiveFailure(
                u,
                "decryption-failure",
              ),
            a(
              {
                author: t.author,
                chat: t.chat,
                deviceIdentity: null,
                error: i.error,
                from: t.from,
                retryCount: l,
                serverTs: c.serverTs,
                stanzaId: c.stanzaId,
              },
              s,
            ))
      );
    }
    async function F(e, t, n, a) {
      if (o("WAJids").toGroupJid(e.msg.groupId) !== t)
        throw (
          N.ERROR(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "Group mismatch ",
                " vs ",
                "",
              ])),
            e.msg.groupId,
            t,
          ),
          r("err")("group-mismatch")
        );
      var i = await o("WACryptoManagerUtils").saveSenderKeySession(
        t,
        n,
        new Uint8Array(e.msg.senderKey),
        a,
      );
      if (!i.success)
        throw (
          N.ERROR(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "Fail to save senderKeySession ",
                "",
              ])),
            i.error,
          ),
          r("err")("fail-to-save")
        );
    }
    async function O(e, t) {
      var n = e.senderKeyDistributionEnc,
        a;
      switch (n.encType) {
        case "skmsg":
          throw (
            N.ERROR(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "DualEnc cannot receive SKMSG first",
                ])),
            ),
            r("err")("DualEnc cannot receive SKMSG first")
          );
        case "pkmsg":
        case "msg": {
          a = await o("WACryptoManagerUtils").decryptMsg(
            n.encType,
            e.from,
            n.ciphertext,
            t,
          );
          break;
        }
        case "msmsg":
          throw (
            N.ERROR(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "Unsupported type ",
                  "",
                ])),
              n.encType,
            ),
            r("err")("Unsupported type " + n.encType)
          );
        default:
          throw (
            n.encType,
            N.ERROR(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "Unsupported type ",
                  "",
                ])),
              n.encType,
            ),
            r("err")("Unsupported type " + n.encType)
          );
      }
      if (a.success === !1) return o("WAResultOrError").makeError(a.error);
      if (a.value == null) return o("WAResultOrError").makeError("empty");
      var i = o("WADecodeIncomingMsg").decodeIncomingMsg(
        a.value.plaintext,
        "v3",
      );
      if (i.version !== "v3")
        return (
          N.ERROR(
            E ||
              (E = babelHelpers.taggedTemplateLiteralLoose([
                "Decoded not v3 protobuff",
              ])),
          ),
          o("WAResultOrError").makeError("not-v3")
        );
      if (i.type === "skdm") {
        if (o("WAJids").toGroupJid(i.msg.groupId) !== e.chat)
          return (
            N.ERROR(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "Group mismatch ",
                  " vs ",
                  "",
                ])),
              i.msg.groupId,
              e.chat,
            ),
            o("WAResultOrError").makeError("group-mismatch")
          );
        N.LOG(
          I ||
            (I = babelHelpers.taggedTemplateLiteralLoose([
              "Saving sender key session for ",
              "",
            ])),
          e.from,
        );
        var l = await o("WACryptoManagerUtils").saveSenderKeySession(
          e.chat,
          e.from,
          new Uint8Array(i.msg.senderKey),
          t,
        );
        return l.success
          ? (N.LOG(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "Sender key session is saved",
                ])),
            ),
            o("WAResultOrError").makeResult())
          : (N.ERROR(
              T ||
                (T = babelHelpers.taggedTemplateLiteralLoose([
                  "Fail to save senderKeySession ",
                  "",
                ])),
              l.error,
            ),
            o("WAResultOrError").makeError("fail-to-save"));
      } else
        return (
          N.ERROR(
            x ||
              (x = babelHelpers.taggedTemplateLiteralLoose([
                "Unsupported type ",
                "",
              ])),
            i.type,
          ),
          o("WAResultOrError").makeError("fail-to-save")
        );
    }
    async function B(e, t, n, a, i, l, s) {
      var u = o("WAMessageLoggingPublisher").getWAIncomingMsgLoggingId(
        e.stanzaId,
      );
      (o("WAMsgLogger").logStartDecryption(s, e.hideDecryptionFailure),
        o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
          commonMessageBase: e,
          id: u,
          msg: t,
          type: "new-message",
        }),
        o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
          commonMessageBase: e,
          id: u,
          msg: t,
          type: "decrypt-start",
        }));
      var c,
        d = 0;
      if (t.type === "DualEnc") {
        var m = await O(t, l);
        (o("WAMsgLogger").logSkdmDecryptionResult(s, m.success, m.error),
          o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
            id: u,
            result: m,
            type: "decrypt-skdm-done",
          }),
          (c = t.senderKeyMessageEnc));
      } else {
        var p;
        ((c = t.enc), (d = (p = t.enc.retryCount) != null ? p : 0));
      }
      var _;
      switch (c.encType) {
        case "skmsg": {
          _ = await o("WACryptoManagerUtils").decryptGroupMsg(
            t.chat,
            t.from,
            c.ciphertext,
            l,
          );
          break;
        }
        case "pkmsg":
        case "msg": {
          _ = await o("WACryptoManagerUtils").decryptMsg(
            c.encType,
            t.from,
            c.ciphertext,
            l,
          );
          break;
        }
        case "msmsg":
          throw (
            N.ERROR(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "Unsupported type ",
                  "",
                ])),
              c.encType,
            ),
            r("err")("Unsupported type " + c.encType)
          );
        default:
          throw (
            c.encType,
            N.ERROR(
              P ||
                (P = babelHelpers.taggedTemplateLiteralLoose([
                  "Unsupported type ",
                  "",
                ])),
              c.encType,
            ),
            r("err")("Unsupported type " + c.encType)
          );
      }
      if (_.success === !1) return A(e, t, u, a, i, _, d, l, s);
      if (_.value == null)
        return A(
          e,
          t,
          u,
          a,
          i,
          o("WAResultOrError").makeError("empty-content"),
          d,
          l,
          s,
        );
      var f = _.value,
        g = f.plaintext,
        h = f.remoteIdentity;
      return (
        o("WAMsgLogger").logDecryptEnd(s),
        o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
          id: u,
          type: "decrypt-end",
        }),
        w(
          o("WADecodeIncomingMsg").decodeIncomingMsg(g, "v3"),
          e,
          t,
          u,
          n,
          a,
          h,
          d,
          l,
          s,
        )
      );
    }
    l.handleGroupMsg = B;
  },
  98,
);
