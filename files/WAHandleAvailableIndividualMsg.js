__d(
  "WAHandleAvailableIndividualMsg",
  [
    "WABuildMpsPayload",
    "WACryptoManagerUtils",
    "WADecodeIncomingMsg",
    "WAFranking",
    "WAGetPlatformFromStanzaId",
    "WAGlobals",
    "WALRUMap",
    "WAMPSFlushable",
    "WAMessageLoggingPublisher",
    "WAMsgLogger",
    "WAReportingMeta",
    "WAResultOrError",
    "WATagsLogger",
    "WAValidateRevokeEditLabel",
    "err",
    "getSafeQplErrorMessage",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["author", "chat", "from", "retryCount", "stanzaId"],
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
      R = o("WATagsLogger").TAGS(["AvailableIndividualMsgHandling"]);
    function L(e, t, n) {
      o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
        commonMessageBase: e,
        id: n,
        msg: t,
        type: "decrypt-start",
      });
    }
    async function E(e, t, n, a, i, l, v) {
      if (
        (o("WAMsgLogger").logDecryptEnd(v),
        o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
          id: n,
          type: "decrypt-end",
        }),
        t.encVersion !== "3")
      )
        throw (
          R.ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Received not v3 protobuff",
              ])),
          ),
          r("err")("Received not v3 protobuff")
        );
      var S = e.internalTestConfig === "armadillo_express",
        L = o("WADecodeIncomingMsg").decodeIncomingMsg(
          l.plaintext,
          "v3",
          null,
          S,
        );
      if (L.version === "v2")
        throw (
          R.ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Decoded not v3 protobuff",
              ])),
          ),
          r("err")("Decoded not v3 protobuff")
        );
      if (L.type === "error")
        throw (
          R.WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "Decoding error ",
                ", stanzaId: ",
                "",
              ])),
            L.error,
            e.stanzaId,
          ),
          R.ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "Decoding error ",
                "",
              ])),
            L.error,
          ),
          r("err")("Decoding error " + L.error)
        );
      if (L.type === "empty")
        return (
          R.WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "Handling empty message from platform: ",
                ", msgType: Individual, stanzaId: ",
                "",
              ])),
            o("WAGetPlatformFromStanzaId").getPlatformFromStanzaId(e.stanzaId),
            e.stanzaId,
          ),
          R.ERROR(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "Handling empty message from platform: ",
                ", msgType: Individual",
              ])),
            o("WAGetPlatformFromStanzaId").getPlatformFromStanzaId(e.stanzaId),
          ),
          o("WAMsgLogger").endWAMessageReceiveSuccess(v),
          a()
        );
      if (L.type === "msgWithSKDM" || L.type === "skdm")
        throw (
          R.WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "Unsupported type ",
                ", stanzaId: ",
                "",
              ])),
            L.type,
            e.stanzaId,
          ),
          R.ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "Unsupported type ",
                "",
              ])),
            L.type,
          ),
          r("err")("Unsupported type " + L.type)
        );
      var E = o("WAValidateRevokeEditLabel").validateRevokeEditLabel(
        e.edit,
        !1,
        L,
      );
      if (E != null) {
        var k,
          I = o("WAGlobals").getConfig().isRevokeLabelDropEnabled(),
          T = ((k = e.edit) != null ? k : "").slice(0, 8);
        if (
          (R.WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " message with edit=",
                ": ",
                ", stanzaId: ",
                "",
              ])),
            I ? "Dropping" : "Would drop",
            T,
            E,
            e.stanzaId,
          ),
          o("WAValidateRevokeEditLabel").bumpRevokeEditLabelDropCount(!1, E, I),
          I)
        )
          return (
            o("WAMsgLogger").logRevokeLabelDrop(v, E),
            o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
              id: n,
              type: "revoke-label-drop",
            }),
            o("WAMsgLogger").endWAMessageReceiveFailure(v, E),
            a()
          );
      }
      var D = await o("WAFranking").handleAndValidateFrankingFromIncomingMsg(
        L,
        o("WAReportingMeta").getReportingMeta(e),
      );
      if (D.decision === o("WAFranking").FrankingDecision.DROP)
        return (
          R.WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "Received message with invalid or missing franking tag, stanzaId: ",
                "",
              ])),
            e.stanzaId,
          ),
          R.ERROR(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "Received message with invalid or missing franking tag",
              ])),
          ),
          o("WAMsgLogger").logFrankingDrop(v),
          o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
            id: n,
            type: "franking-drop",
          }),
          o("WAMsgLogger").endWAMessageReceiveFailure(v, "franking-drop"),
          a()
        );
      if (
        t.groupInviteTarget != null &&
        o("WAGlobals").getConfig().skipProcessingGroupInvite() === !0
      )
        return (
          R.LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "Skipping processing group invite - stanzaId: ",
                "",
              ])),
            e.stanzaId,
          ),
          a()
        );
      if (L.type !== "instamadillo")
        switch (L.type) {
          case "subprotocol":
          case "ephemeral":
          case "futureProof": {
            var x = o("WABuildMpsPayload").buildMpsMessageFromIncomingMessage(
              e,
              t,
              { type: "message", applicationPayload: L.applicationPayload },
            );
            if (o("WAGlobals").getConfig().isWaiMpsWriteSuppressed()) {
              o("WAMsgLogger").endWAMessageReceiveSuccess(v);
              break;
            }
            (v.addPoint("mps_flush_start"),
              o("WAMPSFlushable").mpsFlushable.enqueue(
                x,
                function (e) {
                  if (e != null) {
                    (v.addPoint("mps_flush_fail", {
                      string: {
                        errorDescription: o(
                          "getSafeQplErrorMessage",
                        ).getSafeQPLErrorMessage(e),
                      },
                    }),
                      R.ERROR(
                        b ||
                          (b = babelHelpers.taggedTemplateLiteralLoose([
                            "Failed to save msg: ",
                            "",
                          ])),
                        e,
                      ),
                      v.endFail("persistence-error"));
                    return;
                  }
                  (v.addPoint("mps_flush_end"), v.endSuccess());
                },
                "handle_decrypted_msg",
              ));
            break;
          }
          default:
        }
      return i({ chat: t.chat, from: t.from, stanzaId: e.stanzaId });
    }
    function k(e, t, n, r, a, i, l, s) {
      var u = o(
        "WAValidateRevokeEditLabel",
      ).hideDecryptionFailureForRevokeLabel(e);
      return (
        o("WAMsgLogger").logDecryptFailure(s, i),
        o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
          errorResult: i,
          id: n,
          type: "decrypt-fail",
        }),
        R.WARN(
          v ||
            (v = babelHelpers.taggedTemplateLiteralLoose([
              "Decrypted msg with error ",
              ", stanzaId: ",
              "",
            ])),
          i.error,
          u.stanzaId,
        ),
        s.addPoint("mps_flush_start"),
        o("WAMPSFlushable").mpsFlushable.enqueue(
          o("WABuildMpsPayload").buildMpsMessageFromIncomingMessage(u, t, {
            type: "ciphertext",
          }),
          function (e) {
            if (e != null) {
              (s.addPoint("mps_flush_fail", {
                string: {
                  errorDescription: o(
                    "getSafeQplErrorMessage",
                  ).getSafeQPLErrorMessage(e),
                },
              }),
                s.endFail("persistence-error"),
                R.ERROR(
                  S ||
                    (S = babelHelpers.taggedTemplateLiteralLoose([
                      "Failed to save 1:1 ciphertext msg: ",
                      "",
                    ])),
                  e,
                ));
              return;
            }
            (s.addPoint("mps_flush_end"), s.endFail("decryption-failure"));
          },
          "handle_cyphertext_msg",
        ),
        i.error === "errDuplicateMsg"
          ? Promise.resolve(
              r({ chat: t.chat, from: t.from, stanzaId: u.stanzaId }),
            )
          : (o("WAMsgLogger").logRetryIssued(s),
            o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
              id: n,
              type: "issue-retry",
            }),
            a(
              {
                author: t.author,
                chat: t.chat,
                deviceIdentity: null,
                error: i.error,
                from: t.from,
                retryCount: t.retryCount,
                serverTs: u.serverTs,
                stanzaId: u.stanzaId,
              },
              l,
            ))
      );
    }
    var I = new (o("WALRUMap").LRUMap)({ max: 500 });
    function T(e) {
      return I.has(e) ? !0 : (I.set(e, !0), !1);
    }
    async function D(t, n, a, i, l, s, u) {
      var c = function (t) {
          var e = t.chat,
            n = t.from,
            r = t.stanzaId,
            o = "delivery-" + e + "-" + n + "-" + r;
          return (
            u.addAnnotations({
              bool: { duplicatedReceipt: T(o) },
              string: { duplicatedReceiptType: "delivery" },
            }),
            i({ chat: e, from: n, stanzaId: r })
          );
        },
        d = function (n, r) {
          var t = n.author,
            o = n.chat,
            a = n.from,
            i = n.retryCount,
            s = n.stanzaId,
            c = babelHelpers.objectWithoutPropertiesLoose(n, e),
            d = "retry-" + o + "-" + a + "-" + s + "-" + t + "-" + i;
          return (
            u.addAnnotations({
              bool: { duplicatedReceipt: T(d) },
              string: { duplicatedReceiptType: "retry" },
            }),
            l(
              babelHelpers.extends(
                { stanzaId: s, retryCount: i, author: t, from: a, chat: o },
                c,
              ),
              r,
            )
          );
        },
        m = o("WAMessageLoggingPublisher").getWAIncomingMsgLoggingId(
          t.stanzaId,
        );
      (o("WAMsgLogger").logStartDecryption(u, t.hideDecryptionFailure),
        o("WAMessageLoggingPublisher").messageLoggingPublisher.publish({
          commonMessageBase: t,
          id: m,
          msg: n,
          type: "new-message",
        }),
        L(t, n, m));
      var p =
        r("gkx")("16990") && n.retryCount < 3
          ? o("WAResultOrError").makeError(
              "errInvalidMacWithDecryptedPlaintext",
            )
          : await o("WACryptoManagerUtils").decryptMsg(
              n.encType,
              n.from,
              n.ciphertext,
              s,
            );
      return p.success === !1
        ? k(t, n, m, c, d, p, s, u)
        : p.value == null
          ? k(
              t,
              n,
              m,
              c,
              d,
              o("WAResultOrError").makeError("empty-content"),
              s,
              u,
            )
          : E(t, n, m, a, c, p.value, u);
    }
    l.handleIndividualMsg = D;
  },
  98,
);
