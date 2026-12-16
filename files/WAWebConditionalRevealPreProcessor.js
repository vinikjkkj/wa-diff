__d(
  "WAWebConditionalRevealPreProcessor",
  [
    "WAJids",
    "WALogger",
    "WAProtoEntryLimitError",
    "WATimeUtils",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactSystemMsg",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgError",
    "WAWebHandleSingleMsg",
    "WAWebMsgType",
    "WAWebProtobufsE2E.pb",
    "WAWebScheduledMsgCrypto",
    "WAWebScheduledMsgOrphanRevealKeyStore",
    "WAWebScheduledMsgOutgoingMsgKey",
    "WAWebScheduledMsgRevealKeyStore",
    "WAWebScheduledMsgStore",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "decodeProtobuf",
    "getErrorSafe",
    "justknobx",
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
      E = {
        decryptedProto: null,
        decryptedProtoBytes: null,
        isRevealPending: !1,
        revealKeyId: null,
        viewMode: null,
      },
      k = new Set([
        o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.text,
        o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.media,
      ]);
    function I(e) {
      if (e != null && !k.has(e))
        throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
          o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
            .INVALID_SCHEDULED_MESSAGE_STANZA,
        );
    }
    function T(e) {
      var t = e.bareMsgId,
        n = e.chatId,
        r = e.senderJid,
        a = o("WAWebWidFactory").createWid(n);
      return r != null
        ? o("WAWebScheduledMsgOutgoingMsgKey")
            .buildScheduledMsgIncomingMsgKey(t, a, r)
            .toString()
        : o("WAWebScheduledMsgOutgoingMsgKey")
            .buildScheduledMsgOutgoingMsgKey(
              t,
              a,
              o("WAWebUserUtils").getMeLidUserOrThrow(),
            )
            .toString();
    }
    async function D(t) {
      var n = t.chatId,
        a = t.encIv,
        i = t.encPayload,
        l = t.msgId,
        d = t.outerMessageSecret,
        m = t.revealKeyId,
        p = t.stanzaScheduledMsgMeta;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[scheduled_msg] inline reveal key present in stanza meta, persisting encrypted payload",
          ])),
      );
      var _ = T({ bareMsgId: l, chatId: n, senderJid: null });
      try {
        var f = await o("WAWebScheduledMsgStore").storeScheduledMessage({
          msgId: _,
          chatId: n,
          revealKeyId: m,
          revealKey: p.revealKey,
          scheduledTimestampS: o("WATimeUtils").castToUnixTime(
            p.scheduledTimestampS,
          ),
          encPayload: new Uint8Array(i),
          encIv: new Uint8Array(a),
          outerMessageSecret: x(d),
        });
        f
          ? (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] stored phone-scheduled message in scheduled list",
                ])),
            ),
            await $(n))
          : o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] phone-scheduled message dropped: per-chat limit reached",
                ])),
            );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] Failed to store phone-scheduled message in list",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("scheduled-msg-store-fail"),
          null
        );
      }
      return {
        decryptedProto: null,
        decryptedProtoBytes: null,
        isRevealPending: !0,
        revealKeyId: m,
        viewMode: o("WAWebViewMode.flow").ViewModeType.SCHEDULED_MESSAGE,
      };
    }
    function x(e) {
      return e == null ? null : new Uint8Array(e);
    }
    async function $(e) {
      try {
        var t = o("WAWebWidFactory").createWid(e),
          n = o("WAWebContactSystemMsg").genNotificationMsg(t, {
            type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION,
            kind: o("WAWebMsgType").MsgKind.Notification,
            subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
              .ScheduledMessageCreated,
            viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
          });
        (await o("WAWebHandleSingleMsg").handleSingleMsgImpl({
          chatId: t,
          newMsg: n,
          handleSingleMsgOrigin: "scheduledMsgInline",
        }),
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] inserted ScheduledMessageCreated system bubble",
              ])),
          ));
      } catch (e) {
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] Failed to insert ScheduledMessageCreated system bubble",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("scheduled-msg-sysbubble-fail");
      }
    }
    async function P(e, t, n) {
      var a = null;
      try {
        ((a = await o(
          "WAWebScheduledMsgOrphanRevealKeyStore",
        ).getOrphanRevealKeyByRevealKeyId(n)),
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] orphan key lookup completed",
              ])),
          ));
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] Failed to query orphan keys (DB may not be ready), will still store reveal-pending record",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
      if (a == null) return null;
      o("WALogger").LOG(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose([
            "[scheduled_msg] Found orphan RevealKey, decrypting immediately",
          ])),
      );
      try {
        var i = await o("WAWebScheduledMsgCrypto").decryptWithRevealKey(
            e,
            t,
            a.revealKey,
          ),
          l = new Uint8Array(i),
          s = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufsE2E.pb").MessageSpec,
            l,
          );
        return (
          await o(
            "WAWebScheduledMsgOrphanRevealKeyStore",
          ).deleteOrphanRevealKey(a.revealKeyId),
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] orphan key decryption succeeded",
              ])),
          ),
          { proto: s, protoBytes: l }
        );
      } catch (e) {
        if (
          e instanceof o("WAProtoEntryLimitError").ProtobufEntryLimitError &&
          r("justknobx")._("7544")
        )
          throw e;
        return (
          o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] Failed to decrypt with orphan RevealKey, will store as reveal-pending",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    async function N(e) {
      var t = e.chatId,
        n = e.encIv,
        a = e.encPayload,
        i = e.msgId,
        l = e.outerMessageSecret,
        s = e.reportingTokenInfo,
        u = e.revealKeyId,
        c = e.senderJid,
        d = e.stanzaScheduledMsgMeta,
        m = T({ bareMsgId: i, chatId: t, senderJid: c });
      try {
        return (
          await o("WAWebScheduledMsgRevealKeyStore").storeRevealKey({
            msgId: m,
            chatId: t,
            revealKeyId: u,
            revealKey: new Uint8Array(0),
            encPayload: new Uint8Array(a),
            encIv: new Uint8Array(n),
            scheduledTimestampS:
              d != null
                ? o("WATimeUtils").castToUnixTime(d.scheduledTimestampS)
                : o("WATimeUtils").castToUnixTime(0),
            status: "PENDING",
            createdAt: o("WATimeUtils").unixTime(),
            senderJid: c != null ? c : null,
            reportingTag: s == null ? void 0 : s.reportingTag,
            reportingToken: s == null ? void 0 : s.reportingToken,
            reportingTokenVersion: s == null ? void 0 : s.version,
            reportingStanzaId:
              (s == null ? void 0 : s.reportingTag) != null ? i : null,
            reportingStanzaTs:
              (s == null ? void 0 : s.stanzaTs) != null
                ? o("WATimeUtils").castToUnixTime(s.stanzaTs)
                : null,
            reportingValidationPolicy: s == null ? void 0 : s.validationPolicy,
            outerMessageSecret: l != null ? new Uint8Array(l) : null,
          }),
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] stored reveal-pending record",
              ])),
          ),
          !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] Failed to store reveal key (DB may not be ready)",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    async function M(e, t, n, r, a, i, l) {
      var s = o("WAWebScheduledMsgCrypto").parseConditionalRevealMessage(e);
      if (s == null) return E;
      var u = s.encIv,
        c = s.encPayload,
        d = s.revealKeyId;
      o("WALogger").LOG(
        b ||
          (b = babelHelpers.taggedTemplateLiteralLoose([
            "[scheduled_msg] ConditionalRevealMessage detected",
          ])),
      );
      var m = a != null && a.revealKeyId === d ? a : null;
      if (m != null) {
        var p = await D({
          stanzaScheduledMsgMeta: m,
          encIv: u,
          encPayload: c,
          revealKeyId: d,
          msgId: t,
          chatId: n,
          outerMessageSecret: l,
        });
        if (p != null) return p;
      }
      var _ = await P(c, u, d);
      if (_ != null)
        return {
          decryptedProto: w(_.proto, l),
          decryptedProtoBytes: _.protoBytes,
          isRevealPending: !1,
          revealKeyId: d,
          viewMode: null,
        };
      o("WALogger").LOG(
        v ||
          (v = babelHelpers.taggedTemplateLiteralLoose([
            "[scheduled_msg] storing as reveal-pending",
          ])),
      );
      var f = await N({
        chatId: n,
        encIv: u,
        encPayload: c,
        msgId: t,
        outerMessageSecret: l,
        reportingTokenInfo: i,
        revealKeyId: d,
        senderJid: r,
        stanzaScheduledMsgMeta: m,
      });
      return f
        ? {
            decryptedProto: null,
            decryptedProtoBytes: null,
            isRevealPending: !0,
            revealKeyId: d,
            viewMode: o("WAWebViewMode.flow").ViewModeType.SCHEDULED_MESSAGE,
          }
        : E;
    }
    function w(e, t) {
      var n;
      return t == null ||
        ((n = e.messageContextInfo) == null ? void 0 : n.messageSecret) != null
        ? e
        : babelHelpers.extends({}, e, {
            messageContextInfo: babelHelpers.extends(
              { threadId: [] },
              e.messageContextInfo,
              { messageSecret: t },
            ),
          });
    }
    async function A(e) {
      var t = e.conditionalRevealMessage,
        n = e.msgId,
        a = e.outerMessageContextInfo,
        i = e.rawChatJid,
        l = e.reportingTokenInfo,
        s = e.senderJid,
        u = e.stanzaScheduledMsgMeta;
      try {
        var c = F(i);
        if (c != null) {
          var d = await M(
              t,
              n,
              c,
              s,
              u,
              l,
              a == null ? void 0 : a.messageSecret,
            ),
            m = d.isRevealPending === !0;
          return {
            proto: d.decryptedProto,
            protoBytes: d.decryptedProtoBytes,
            isRevealPending: m,
            scheduledMsgViewMode: m ? d.viewMode : null,
          };
        }
        o("WALogger").ERROR(
          S ||
            (S = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg] ConditionalReveal pre-processing skipped: invalid chat JID",
            ])),
        );
      } catch (e) {
        if (
          e instanceof o("WAProtoEntryLimitError").ProtobufEntryLimitError &&
          r("justknobx")._("7544")
        )
          throw e;
        o("WALogger")
          .ERROR(
            R ||
              (R = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] ConditionalReveal pre-processing failed, continuing with original proto",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
      return {
        proto: null,
        protoBytes: null,
        isRevealPending: !1,
        scheduledMsgViewMode: null,
      };
    }
    function F(e) {
      var t = o("WAJids").validateChatJid(e);
      if (t != null) return t;
      try {
        return o("WAWebWidToJid").widToChatJid(
          o("WAWebWidFactory").createWid(e),
        );
      } catch (e) {
        return null;
      }
    }
    function O(e, t) {
      if (t == null) return e;
      var n = e.map(function (e) {
        return babelHelpers.extends({}, e, { viewMode: t });
      });
      return (
        o("WALogger").LOG(
          L ||
            (L = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg] applied viewMode=",
              " to ",
              " msgs",
            ])),
          t,
          String(n.length),
        ),
        n
      );
    }
    ((l.assertScheduledMsgStanzaType = I),
      (l.preProcessConditionalRevealMessage = M),
      (l.maybePreProcessConditionalRevealForReceive = A),
      (l.applyScheduledMsgViewMode = O));
  },
  98,
);
