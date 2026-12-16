__d(
  "WAWebHandleMsgValidate",
  [
    "JSResourceForInteraction",
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebAck",
    "WAWebApiContact",
    "WAWebApiDeviceList",
    "WAWebBackendJobs.flow",
    "WAWebBoolFunc",
    "WAWebBotUtils",
    "WAWebBrAddPixKeyOfferReceipt",
    "WAWebBroadcastInvalidChannelsContextSourceMessageDropWamEvent",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebDeviceSentMessageProtoUtils",
    "WAWebE2EProtoUtils",
    "WAWebFutureproofProtoUtils",
    "WAWebGetMessageCache",
    "WAWebHandleMessageTypes",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgError",
    "WAWebHandleMsgMetaUtils",
    "WAWebHandleMsgTypes",
    "WAWebInstantMsgTypes",
    "WAWebLazyLoadedRetriable",
    "WAWebMaibaWASSMigration",
    "WAWebMessagingGatingUtils",
    "WAWebMobilePlatforms",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebPhashUtils",
    "WAWebReportingTokenUtils",
    "WAWebSimpleSignalPNToFBIDMigration",
    "WAWebUserUtils",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWid",
    "getErrorSafe",
    "gkx",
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
      E,
      k = "message_edit",
      I = new Set([
        (R = o("WAWebMsgType")).MSG_TYPE.REACTION,
        R.MSG_TYPE.REACTION_ENC,
        R.MSG_TYPE.KEEP_IN_CHAT,
      ]),
      T = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebBrAddPixKeyOfferReceiptLogging",
        )
          .__setRef("WAWebHandleMsgValidate")
          .load();
      }, "BrAddPixKeyOfferReceiptLogging"),
      D = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")("WAWebStatusReportingTokenDrop")
          .__setRef("WAWebHandleMsgValidate")
          .load();
      }, "StatusReportingTokenDrop");
    async function x(t, n) {
      var r,
        a,
        i = (r = n.preMatChat) != null ? r : n.chat;
      if (!$({ encDestination: t, envelopeDestination: i }))
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "encDestination: ",
                  ", destination: ",
                  ", type: ",
                  "",
                ])),
              t.toString(),
              i.toString(),
              n.type,
            )
            .sendLogs(
              "validateMsgDestination: drop due to the deviceSentMessage meta mismatch.",
            ),
          !1
        );
      var l = n.author;
      if (!o("WAWebUserUtils").isMeAccount(l))
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose(["sender: ", ""])),
              l.toString(),
            )
            .sendLogs(
              "validateMsgDestination: drop due to msg is not sent from your own device.",
            ),
          !1
        );
      var c = await o("WAWebApiDeviceList").hasDevice(
        l,
        (a = l.device) != null ? a : 0,
      );
      return (
        c ||
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "no record found for sender: ",
                  "",
                ])),
              l.toString(),
            )
            .sendLogs("validateMsgDestination:drop due to invalid device"),
        c
      );
    }
    function $(e) {
      var t = e.encDestination,
        n = e.envelopeDestination;
      if (t.equals(n)) return !0;
      var a = o(
        "WAWebSimpleSignalPNToFBIDMigration",
      ).getDeprecatedPnChatForFbidThread(t);
      if (r("WAWebWid").equals(a, n)) return !0;
      var i = o("WAWebMaibaWASSMigration").getMaibaAiHubLidForFbidThread(t);
      if (r("WAWebWid").equals(i, n)) return !0;
      if (
        t.isUser() &&
        r("WAWebWid").equals(o("WAWebApiContact").getAlternateUserWid(t), n)
      ) {
        var l = n.toLogString(),
          s = t.toLogString();
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "validateMsgDestination: match but addressing mode mismatch: envelope: ",
                  ", enc: ",
                  "",
                ])),
              l,
              s,
            )
            .sendLogs("validateMsgDestination-addressing-mode-mismatch"),
          !0
        );
      }
      return !1;
    }
    async function P(e, t) {
      var n,
        r =
          t.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST
            ? t.bclParticipants.map(function (e) {
                var t;
                return (t = e.preMatWid) != null ? t : e.wid;
              })
            : (n = t.directPeerStatusBclParticipants) != null
              ? n
              : [],
        a = e.startsWith("3:")
          ? await o("WAWebPhashUtils").phashV3(r)
          : await o("WAWebPhashUtils").phashV2(r);
      return a !== e
        ? (o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "received: ",
                  " from peer, computed: ",
                  "",
                ])),
              e,
              a,
            )
            .sendLogs("validateBclHash: drop due to invalid hash."),
          !1)
        : ((t.bclHashValidated = !0), !0);
    }
    async function N(e) {
      var t = e.device == null ? o("WAJids").DEFAULT_DEVICE_ID : e.device;
      if (t === o("WAJids").DEFAULT_DEVICE_ID) return !0;
      var n = await o("WAWebApiDeviceList").getDeviceIds([e]),
        r = n[0];
      return (
        r != null &&
        r.devices.some(function (e) {
          return e.id === t;
        })
      );
    }
    function M(e, t) {
      var n = e.buttonsMessage,
        r = e.highlyStructuredMessage,
        a = e.listMessage,
        i = e.templateMessage;
      if (a && (t == null ? void 0 : t.verifiedListEnvelope) !== !0)
        return (
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "no biz node found in list message",
                ])),
            )
            .sendLogs(
              "validateBizNode:drop due to missing biz node in invalid SMAX in list message",
              { sampling: 0.01 },
            ),
          !1
        );
      if (n) {
        var l,
          s,
          u =
            (t == null ? void 0 : t.verifiedButtonsEnvelope) === !0 ||
            (t == null ? void 0 : t.nativeFlowName) != null ||
            (((l = n.contextInfo) == null ? void 0 : l.isForwarded) === !0 &&
              (n == null || (s = n.buttons) == null ? void 0 : s.length) === 0);
        return (
          u ||
            o("WALogger")
              .ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "button message is invalid",
                  ])),
              )
              .sendLogs(
                "validateBizNode:drop due to invalid SMAX for buttons message",
              ),
          u
        );
      }
      return (r || i) && (t == null ? void 0 : t.verifiedHsmEnvelope) !== !0
        ? (o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "no biz node found in HSM",
                ])),
            )
            .sendLogs(
              "validateBizNode:drop due to missing biz node in invalid SMAX in HSM",
            ),
          !1)
        : !0;
    }
    function w(e) {
      var t,
        n = (t = e.ctwaContext) == null ? void 0 : t.alwaysShowAdAttribution;
      if (
        !o("WAWebMobilePlatforms").isSMB() &&
        !o("WAWebUserUtils").isMeAccount(o("WAWebMsgGetters").getSender(e)) &&
        n === !0
      )
        throw new (o("WAWebHandleMsgError").MessageValidationError)(
          "This is a spam message sent to consumer number with 'Message Via Ad' header",
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
    }
    function A(e) {
      for (var t of Object.keys(e)) {
        var n = e[t];
        if (n != null && typeof n == "object" && "contextInfo" in n) {
          var r = n.contextInfo;
          if (r != null) return r;
        }
      }
      return null;
    }
    function F(e, t) {
      var n = A(e),
        r = n == null ? void 0 : n.externalAdReply;
      if (
        !o("WAWebMobilePlatforms").isSMB() &&
        !o("WAWebMsgGetters").getIsSentByMe(t) &&
        r != null &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_suppress_message_with_external_ad_reply_consumer_db_level_enabled",
        )
      )
        throw new (o("WAWebHandleMsgError").MessageValidationError)(
          "This is a spam message sent to consumer number with externalAdReply",
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
          { sendLogs: 0 },
        );
    }
    function O(e, t) {
      var n =
        (e == null ? void 0 : e.context_source) ===
        o("WAWebHandleMsgCommon").CONTEXT_SOURCE;
      if (
        n &&
        t.type !== o("WAWebMsgType").MSG_TYPE.NEWSLETTER_FOLLOWER_INVITE &&
        o(
          "WAWebNewsletterGatingUtils",
        ).isChannelInviteContactsToFollowInvalidDroppingEnabled()
      ) {
        var r;
        throw (
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "Dropping NEWSLETTER_FOLLOWER_INVITE message without valid context_source. Message type: ",
                  ", Context source: ",
                  "",
                ])),
              t.type,
              (r = e == null ? void 0 : e.context_source) != null ? r : "null",
            )
            .sendLogs("newsletter-follower-invite-invalid-context-source"),
          new (o(
            "WAWebBroadcastInvalidChannelsContextSourceMessageDropWamEvent",
          ).BroadcastInvalidChannelsContextSourceMessageDropWamEvent)({
            wasDropped: !0,
          }).commit(),
          new (o("WAWebHandleMsgError").MessageValidationError)(
            "NEWSLETTER_FOLLOWER_INVITE message without valid context_source",
            o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .INVALID_MESSAGE,
          )
        );
      }
    }
    function B(e) {
      var t = e.bizInfo,
        n = e.e2eInfo,
        a = e.hasParsedSenderKey,
        i = e.info,
        l = e.msgMeta,
        s = e.proto,
        u = e.renderableMsgs;
      if (u.length > 0 && !M(s, t))
        throw new (o("WAWebHandleMsgError").BizNodeValidationError)(
          "[messaging] Biz node validation failed due to absence of biz node in SMAX",
        );
      var c = u[0];
      if (c != null) {
        if (c.type === o("WAWebMsgType").MSG_TYPE.QUARANTINED) {
          Q(l, n, s);
          return;
        }
        var d = G.find(function (e) {
          return e.isMarkedAs(l, n) && !e.carries(c);
        });
        if (
          (d == null ? void 0 : d.errorCode) ===
          o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
            .INVALID_APPDATA_STANZA
        )
          U({
            appdata: l == null ? void 0 : l.appdata,
            msgType: c.type,
            msgSubtype: c.subtype,
            hasParsedSenderKey: a,
          });
        else if (d != null)
          throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
            d.errorCode,
          );
        if (n != null) {
          var m,
            p =
              (m = o(
                "WAWebDeviceSentMessageProtoUtils",
              ).unwrapDeviceSentMessage(s)) != null
                ? m
                : s,
            _ = z.find(function (e) {
              return j(e, p, n.encMediaType);
            });
          if (_ != null)
            throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
              _.errorCode,
            );
        }
        if ((q(c, l, i), r("gkx")("26259"))) {
          var f = o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(s);
          f !== (l == null ? void 0 : l.type) &&
            o("WALogger")
              .ERROR(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "Type in stanza [",
                    "] is different from the one derived from protobuf [",
                    "]. Message type: ",
                    "",
                  ])),
                l == null ? void 0 : l.type,
                f,
                c.type,
              )
              .tags("messaging")
              .sendLogs("report-token-stanza-protobuf-type-mismatched", {
                sampling: 0.01,
              });
        }
        (O(l, c), F(s, c), w(c));
      }
    }
    var W = Object.keys(o("WAWebAck").EDIT_ATTR).map(function (e) {
      return o("WAWebAck").EDIT_ATTR[e];
    });
    function q(e, t, n) {
      var r = W.find(function (e) {
        return e === n.edit;
      });
      e: {
        if (r === o("WAWebAck").EDIT_ATTR.NONE) return;
        if (r === o("WAWebAck").EDIT_ATTR.PIN_IN_CHAT) {
          var a =
            e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN &&
            e.futureproofType === o("WAWebMsgType").MSG_TYPE.PIN_MESSAGE;
          if (e.type !== o("WAWebMsgType").MSG_TYPE.PIN_MESSAGE && !a)
            throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
              o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                .INVALID_PIN_IN_CHAT_STANZA,
            );
          break e;
        }
        if (r === o("WAWebAck").EDIT_ATTR.MESSAGE_EDIT) {
          if (
            !(
              o("WAWebHandleMsgMetaUtils").isEventEditMsgMeta(t) ||
              o("WAWebHandleMsgMetaUtils").isPollEditMsgMeta(t) ||
              (o("WAWebHandleMsgMetaUtils").isMediaMsgMeta(t) &&
                o("WAWebBotUtils").isMetaAiBot(n.author))
            )
          ) {
            var i =
              e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN &&
              e.futureproofSubtype === k;
            if (e.subtype !== k && !i)
              throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
                o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                  .INVALID_EDIT_STANZA,
              );
          }
          break e;
        }
        if (r === o("WAWebAck").EDIT_ATTR.NEWSLETTER_MSG_EDIT)
          throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
            o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
              .INVALID_NEWSLETTER_EDIT_STANZA,
          );
        if (r === o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE) {
          re(e, o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE);
          break e;
        }
        if (r === o("WAWebAck").EDIT_ATTR.SENDER_REVOKE) {
          re(e, o("WAWebAck").EDIT_ATTR.SENDER_REVOKE);
          break e;
        }
        if (r === void 0) {
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "RenderableMessagesValidation: Unvalidated edit attribute ",
                  "",
                ])),
              n.edit,
            )
            .sendLogs("unvalidated-edit-attribute");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    function U(e) {
      var t = e.appdata,
        n = e.hasParsedSenderKey,
        a = e.msgSubtype,
        i = e.msgType;
      if (
        (o("WALogger")
          .WARN(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "appdata ",
                " does not match payload ",
                "; subtype=",
                "; hasParsedSenderKey=",
                "",
              ])),
            t != null ? t : "",
            i,
            a != null ? a : "none",
            n != null ? n : "unknown",
          )
          .sendLogs("appdata-mismatch", { sampling: 0.01 }),
        !!r("justknobx")._("9036"))
      )
        throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
          o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
            .INVALID_APPDATA_STANZA,
        );
    }
    var V = new Set([
        R.MsgKind.CommentEncrypted,
        R.MsgKind.CommentDecrypted,
        R.MsgKind.RevokedAddon,
        R.MsgKind.ProtocolRevoke,
        R.MsgKind.NewsletterQuestionResponse,
      ]),
      H = 3,
      G = [
        {
          isMarkedAs: (L = o("WAWebHandleMsgMetaUtils")).isReactionMsgMeta,
          carries: function (t) {
            return (
              t.type === o("WAWebMsgType").MSG_TYPE.REACTION ||
              t.type === o("WAWebMsgType").MSG_TYPE.REACTION_ENC
            );
          },
          errorCode: (E = o("WAWebHandleMsgError"))
            .MessageProtobufMismatchErrorCode.INVALID_REACTION_STANZA,
        },
        {
          isMarkedAs: L.isPollVoteMsgMeta,
          carries: function (t) {
            return (
              K(t, o("WAWebMsgType").MSG_TYPE.POLL_UPDATE) ||
              (t.type === o("WAWebMsgType").MSG_TYPE.POLL_UPDATE &&
                t.subtype === "poll_vote")
            );
          },
          errorCode:
            E.MessageProtobufMismatchErrorCode.INVALID_POLL_UPDATE_STANZA,
        },
        {
          isMarkedAs: L.isCommentMsgMeta,
          carries: function (t) {
            return K(t, o("WAWebMsgType").MSG_TYPE.COMMENT) || V.has(t.kind);
          },
          errorCode: E.MessageProtobufMismatchErrorCode.INVALID_COMMENT_STANZA,
        },
        {
          isMarkedAs: L.isEventResponseMsgMeta,
          carries: function (t) {
            return (
              K(t, o("WAWebMsgType").MSG_TYPE.EVENT_RESPONSE) ||
              t.type === o("WAWebMsgType").MSG_TYPE.EVENT_RESPONSE
            );
          },
          errorCode:
            E.MessageProtobufMismatchErrorCode.INVALID_EVENT_RESPONSE_STANZA,
        },
        {
          isMarkedAs: L.isEventEditMsgMeta,
          carries: function (t) {
            return (
              K(t, o("WAWebMsgType").MSG_TYPE.EVENT_EDIT_ENCRYPTED) ||
              t.type === o("WAWebMsgType").MSG_TYPE.EVENT_EDIT_ENCRYPTED
            );
          },
          errorCode:
            E.MessageProtobufMismatchErrorCode.INVALID_EVENT_EDIT_STANZA,
        },
        {
          isMarkedAs: L.isPollEditMsgMeta,
          carries: function (t) {
            return (
              K(t, o("WAWebMsgType").MSG_TYPE.POLL_EDIT_ENCRYPTED) ||
              t.type === o("WAWebMsgType").MSG_TYPE.POLL_EDIT_ENCRYPTED
            );
          },
          errorCode:
            E.MessageProtobufMismatchErrorCode.INVALID_POLL_EDIT_STANZA,
        },
        {
          isMarkedAs: L.isMemberTagMsgMeta,
          carries: function (t) {
            return (
              (K(t, o("WAWebMsgType").MSG_TYPE.PROTOCOL) &&
                t.futureproofSubtype === "member_label") ||
              (t.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                t.subtype === "member_label")
            );
          },
          errorCode:
            E.MessageProtobufMismatchErrorCode.INVALID_MEMBER_TAG_STANZA,
        },
        {
          isMarkedAs: function (t) {
            return (
              o("WAWebHandleMsgMetaUtils").isGroupHistoryNoticeMsgMeta(t) &&
              ee()
            );
          },
          carries: te,
          errorCode:
            E.MessageProtobufMismatchErrorCode
              .INVALID_GROUP_HISTORY_NOTICE_STANZA,
        },
        {
          isMarkedAs: function (t, n) {
            return J(t, n) && ee();
          },
          carries: ne,
          errorCode:
            E.MessageProtobufMismatchErrorCode
              .INVALID_GROUP_HISTORY_BUNDLE_STANZA,
        },
        {
          isMarkedAs: function (t) {
            return (
              (t == null ? void 0 : t.appdata) ===
              o("WAWebHandleMsgCommon").APPDATA.default
            );
          },
          carries: function (t) {
            return (
              t.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN ||
              (t.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                (t.subtype ===
                  o("WAWebCommonMsgSubtypeTypes").MsgSubtype
                    .EphemeralSyncResponse ||
                  t.subtype ===
                    o("WAWebCommonMsgSubtypeTypes").MsgSubtype
                      .BotMemuOnboarding ||
                  t.subtype ===
                    o("WAWebCommonMsgSubtypeTypes").MsgSubtype
                      .HatchMetadataSync ||
                  t.subtype ===
                    o("WAWebCommonMsgSubtypeTypes").MsgSubtype
                      .BizAIMetadataSync))
            );
          },
          errorCode: E.MessageProtobufMismatchErrorCode.INVALID_APPDATA_STANZA,
        },
        {
          isMarkedAs: function (t) {
            return (
              (t == null ? void 0 : t.appdata) ===
              o("WAWebHandleMsgCommon").APPDATA.group_history
            );
          },
          carries: function (t) {
            return (
              t.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN ||
              t.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_NOTICE
            );
          },
          errorCode: E.MessageProtobufMismatchErrorCode.INVALID_APPDATA_STANZA,
        },
        {
          isMarkedAs: function (t) {
            return (
              (t == null ? void 0 : t.appdata) ===
              o("WAWebHandleMsgCommon").APPDATA.group_root_key_share
            );
          },
          carries: function (t) {
            return t.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN;
          },
          errorCode: E.MessageProtobufMismatchErrorCode.INVALID_APPDATA_STANZA,
        },
      ],
      z = [
        {
          encMediaType: o("WAWebBackendJobs.flow").EncMediaType.InstantImage,
          carries: function (t) {
            return t.instantImageMessage != null;
          },
          isAllowedBody: function (t) {
            var e;
            return (
              ((e = t.instantImageMessage) == null ? void 0 : e.viewOnce) !== !0
            );
          },
          isReceiverEnabled: function () {
            return o("WAWebABProps").getABPropConfigValue(
              "instants_receiver_enabled",
            );
          },
          errorCode:
            E.MessageProtobufMismatchErrorCode.INVALID_INSTANT_IMAGE_STANZA,
        },
        {
          encMediaType: o("WAWebBackendJobs.flow").EncMediaType.InstantVideo,
          carries: function (t) {
            return t.instantVideoMessage != null;
          },
          isAllowedBody: o("WAWebBoolFunc").returnTrue,
          isReceiverEnabled: function () {
            return o("WAWebInstantMsgTypes").isInstantTypeReceiverEnabled(
              o("WAWebMsgType").MSG_TYPE.INSTANT_VIDEO,
            );
          },
          errorCode:
            E.MessageProtobufMismatchErrorCode.INVALID_INSTANT_VIDEO_STANZA,
        },
      ];
    function j(e, t, n) {
      var r = n === e.encMediaType,
        o = e.carries(t);
      return (!r && !o) || !e.isReceiverEnabled()
        ? !1
        : r !== o || !e.isAllowedBody(t);
    }
    function K(e, t) {
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN && e.futureproofType === t
      );
    }
    function Q(e, t, n) {
      var r;
      if (!X(e, t, n)) {
        var a = e == null ? void 0 : e.appdata;
        a != null &&
          !(
            a === o("WAWebHandleMsgCommon").APPDATA.group_history &&
            ((r = o("WAWebDeviceSentMessageProtoUtils").unwrapDeviceSentMessage(
              n,
            )) != null
              ? r
              : n
            ).messageHistoryNotice != null
          ) &&
          U({
            appdata: a,
            msgType: o("WAWebMsgType").MSG_TYPE.QUARANTINED,
            msgSubtype: null,
            hasParsedSenderKey: null,
          });
      }
    }
    function X(e, t, n) {
      var r,
        a = o("WAWebHandleMsgMetaUtils").isGroupHistoryNoticeMsgMeta(e),
        i = J(e, t);
      if ((!a && !i) || !ee()) return !1;
      var l = Z(
        (r = o("WAWebDeviceSentMessageProtoUtils").unwrapDeviceSentMessage(
          n,
        )) != null
          ? r
          : n,
      );
      if (a && l !== "notice")
        throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
          o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
            .INVALID_GROUP_HISTORY_NOTICE_STANZA,
        );
      if (i && l !== "bundle")
        throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
          o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
            .INVALID_GROUP_HISTORY_BUNDLE_STANZA,
        );
      return a;
    }
    function Y(e, t) {
      var n = o("WAWebHandleMsgMetaUtils").isGroupHistoryNoticeMsgMeta(e);
      if (!((!n && !J(e, t)) || !ee()))
        throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
          n
            ? o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                .INVALID_GROUP_HISTORY_NOTICE_STANZA
            : o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                .INVALID_GROUP_HISTORY_BUNDLE_STANZA,
        );
    }
    function J(e, t) {
      return (
        (e == null ? void 0 : e.hasGroupHistoryMediaLabel) === !0 ||
        o("WAWebHandleMsgMetaUtils").isGroupHistoryEncMediaType(
          t == null ? void 0 : t.encMediaType,
        )
      );
    }
    function Z(e, t) {
      var n;
      if ((t === void 0 && (t = 0), e.messageHistoryNotice != null))
        return "notice";
      if (e.messageHistoryBundle != null) return "bundle";
      var r =
        (n = o("WAWebFutureproofProtoUtils").maybeGetFutureproofMessage(e)) ==
        null
          ? void 0
          : n.message;
      return r != null && t < H ? Z(r, t + 1) : null;
    }
    function ee() {
      return r("justknobx")._("1149");
    }
    function te(e) {
      return (
        K(e, o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_NOTICE) ||
        e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_NOTICE
      );
    }
    function ne(e) {
      return (
        K(e, o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_BUNDLE) ||
        e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_BUNDLE
      );
    }
    function re(e, t) {
      var n =
        t === o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE
          ? "admin_revoke"
          : "sender_revoke";
      if (
        !(
          e.kind === o("WAWebMsgType").MsgKind.ProtocolRevoke && e.subtype === n
        ) &&
        !(t === o("WAWebAck").EDIT_ATTR.SENDER_REVOKE && oe(e))
      )
        throw (
          r("gkx")("26259") &&
            o("WALogger")
              .ERROR(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "RenderableMessagesValidation: msg.type: ",
                    "",
                  ])),
                e.type,
              )
              .sendLogs(
                t === o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE
                  ? "invalid-edit-attribute-admin-revoke"
                  : "invalid-edit-attribute-sender-revoke",
              ),
          new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
            o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
              .INVALID_EDIT_STANZA,
          )
        );
    }
    function oe(e) {
      return (
        I.has(e.type) ||
        (e.kind === o("WAWebMsgType").MsgKind.Protocol &&
          e.subtype ===
            o("WAWebCommonMsgSubtypeTypes").MsgSubtype
              .ScheduledMessageUnschedule)
      );
    }
    function ae(e) {
      var t = e.info,
        n = e.isFirstReceipt,
        a = e.isQuarantined,
        i = e.proto,
        l = e.renderableMsgs;
      return !n ||
        a ||
        l.some(function (e) {
          return e.id.fromMe;
        }) ||
        !o("WAWebBrAddPixKeyOfferReceipt").isAddPixKeyOfferForThisAccount(i)
        ? Promise.resolve()
        : T()
            .then(function (e) {
              return e.logAddPixKeyOfferReceived({
                msg: l[0],
                senders: [t.author, t.senderPn, t.senderLid],
              });
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "[add-pix-key] receipt row not logged",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("br-add-pix-key-offer-receipt-failed");
            });
    }
    function ie(e) {
      var t = e.info,
        n = e.proto,
        r = e.renderableMsgs;
      if (
        o("WAWebBrAddPixKeyOfferReceipt").shouldDropAddPixKeyOffer({
          fromMe: r.some(function (e) {
            return e.id.fromMe;
          }),
          proto: n,
          senders: [t.author, t.senderPn, t.senderLid],
        })
      )
        throw new (o("WAWebHandleMsgError").MessageValidationError)(
          "offer_payment_account from a sender no Pix key partner claims",
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
          { sendLogs: 0 },
        );
    }
    async function le(e) {
      var t = e[0],
        n = t == null ? null : await ce(t, { dropIfRejected: !0 }),
        r = n == null ? void 0 : n.dropKind;
      if (t != null && r != null) {
        var a;
        throw (
          de({
            failureReason:
              n == null || (a = n.result) == null ? void 0 : a.failureReason,
            msg: t,
          }),
          new (o("WAWebHandleMsgError").ReportingTokenDropError)(r)
        );
      }
      return n;
    }
    function se(e) {
      var t,
        n,
        r,
        a = e.flushImmediately,
        i = a === void 0 ? !1 : a,
        l = e.messageWriter,
        s = e.msg,
        u = e.reparsing,
        c = u === void 0 ? !1 : u,
        d = e.validation,
        m = s.reportingTokenInfo;
      if (
        !(
          !o("WAWebMessagingGatingUtils").isReportingTokenReceivingEnabled() ||
          d == null ||
          (m == null ? void 0 : m.reportingTag) == null
        )
      ) {
        var p = m.reportingTag,
          _ = m.reportingToken,
          f = m.version,
          g = (t = s.protocolMessageKey) == null ? void 0 : t.toString(),
          h = {
            msgKey: me(s),
            stanzaId: s.id.id,
            reportingTag: p,
            receivedTs: o("WATimeUtils").unixTimeMs(),
            msgTs: (n = (r = m.stanzaTs) != null ? r : s.t) != null ? n : 0,
          };
        if (d.result == null) {
          if (c) return;
          (l != null
            ? l
            : o("WAWebGetMessageCache").getMessageCache()
          ).addAdditionalInfo(
            {
              type: o("WAWebHandleMessageTypes").MsgAdditionalInfoType
                .ReportingInfo,
              data: babelHelpers.extends({}, h),
            },
            g != null,
          );
          return;
        }
        var y = d.result,
          C = y.reportingTokenContent,
          b = y.reportingTokenKey,
          v = y.res,
          S =
            _ != null
              ? babelHelpers.extends(
                  {
                    reportingToken:
                      _ == null
                        ? void 0
                        : _.slice(
                            0,
                            v
                              ? o("WAWebReportingTokenUtils")
                                  .REPORTING_TOKEN_STORAGE_SIZE
                              : o("WAWebReportingTokenUtils")
                                  .REPORTING_TOKEN_INVALID_STORAGE_SIZE,
                          ),
                    reportingTokenContentOpaqueData: C,
                    version: f,
                  },
                  b != null && { reportingTokenKey: b },
                )
              : null;
        (l != null
          ? l
          : o("WAWebGetMessageCache").getMessageCache()
        ).addAdditionalInfo(
          {
            type: o("WAWebHandleMessageTypes").MsgAdditionalInfoType
              .ReportingInfo,
            data: babelHelpers.extends({}, h, S),
          },
          g != null || i,
        );
      }
    }
    async function ue(e) {
      var t = await ce(e, {
        dropIfRejected: !0,
        forceDualEncryptedValidation: !0,
      });
      if ((t == null ? void 0 : t.dropKind) != null)
        throw (
          o("WALogger")
            .WARN(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "validateAndProcessAddonReportingTokenInfo: dropping ",
                  " ",
                  " for its reporting token",
                ])),
              e.type,
              e.id.id,
            )
            .tags("messaging", "report-token"),
          new (o("WAWebHandleMsgError").ReportingTokenDropError)(
            o("WAWebHandleMsgError").ReportingTokenDropKind.Invalid,
          )
        );
      se({ flushImmediately: !0, msg: e, validation: t });
    }
    async function ce(e, t) {
      var n = t.dropIfRejected,
        r = t.forceDualEncryptedValidation,
        a = r === void 0 ? !1 : r,
        i = t.parentMessageSecret,
        l = e.plainProtobufBytes,
        s = e.reportingTokenInfo;
      if (
        !o("WAWebMessagingGatingUtils").isReportingTokenReceivingEnabled() ||
        l == null ||
        (s == null ? void 0 : s.reportingTag) == null
      )
        return null;
      var u = e.id.toString();
      if (pe(e)) return { msgKey: u, result: null, dropKind: null };
      if (
        (e.kind === o("WAWebMsgType").MsgKind.CommentEncrypted ||
          e.kind === o("WAWebMsgType").MsgKind.EventEditEncrypted ||
          e.kind === o("WAWebMsgType").MsgKind.MessageEditEncrypted ||
          e.kind === o("WAWebMsgType").MsgKind.PollEditEncrypted ||
          e.kind === o("WAWebMsgType").MsgKind.PollAddOptionEncrypted) &&
        a === !1
      )
        return null;
      var c = await o("WAWebReportingTokenUtils").validateReportingTokenInfo(
          e,
          l,
          i,
          { dropIfRejected: n },
        ),
        d = o("WAWebReportingTokenUtils").getReportingTokenDropKind(
          e,
          c.failureReason,
        );
      return (
        (d == null || !n) &&
          o(
            "WAWebReportingTokenUtils",
          ).maybeInsertReportingTokenMismatchDebugPlaceholder(
            e,
            c.failureReason,
          ),
        { msgKey: u, result: c, dropKind: d }
      );
    }
    async function de(e) {
      var t = e.failureReason,
        n = e.msg;
      if (o("WAWebMsgGetters").getIsStatus(n))
        try {
          var a = await D(),
            i = a.maybeInsertStatusDropPlaceholder,
            l = a.removeDecryptionFailurePlaceholder;
          (await l(n.id), t != null && (await i({ failureReason: t, msg: n })));
        } catch (e) {
          o("WALogger")
            .WARN(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "cleanUpAfterStatusDrop failed",
                ])),
            )
            .tags("messaging", "report-token")
            .catching(r("getErrorSafe")(e))
            .sendLogs("status-rt-drop-cleanup-failed");
        }
    }
    function me(e) {
      var t, n;
      return e.kind === o("WAWebMsgType").MsgKind.PollAddOptionDecrypted
        ? e.id.toString()
        : (t = (n = e.protocolMessageKey) == null ? void 0 : n.toString()) !=
            null
          ? t
          : e.id.toString();
    }
    function pe(e) {
      return (
        e.kind === o("WAWebMsgType").MsgKind.Unknown ||
        e.kind === o("WAWebMsgType").MsgKind.AssociatedUnknown
      );
    }
    ((l.validateMsgDestination = x),
      (l.validateBclHash = P),
      (l.isFromKnownDevice = N),
      (l.validateBizNode = M),
      (l.renderableMessagesValidation = B),
      (l.rejectAppdataMismatch = U),
      (l.validateConditionalRevealGroupHistoryLabel = Y),
      (l.logAddPixKeyOfferReceipt = ae),
      (l.validateAddPixKeyOfferSender = ie),
      (l.validateReportingTokenBeforeReceipt = le),
      (l.maybeStoreReportingTokenInfo = se),
      (l.validateAndProcessAddonReportingTokenInfo = ue),
      (l.validateReportingToken = ce),
      (l.cleanUpAfterStatusDrop = de));
  },
  98,
);
