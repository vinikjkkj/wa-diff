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
      L = "message_edit",
      E = new Set([
        (v = o("WAWebMsgType")).MSG_TYPE.REACTION,
        v.MSG_TYPE.REACTION_ENC,
        v.MSG_TYPE.KEEP_IN_CHAT,
      ]),
      k = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebBrAddPixKeyOfferReceiptLogging",
        )
          .__setRef("WAWebHandleMsgValidate")
          .load();
      }, "BrAddPixKeyOfferReceiptLogging");
    async function I(t, n) {
      var r,
        a,
        i = (r = n.preMatChat) != null ? r : n.chat;
      if (!T({ encDestination: t, envelopeDestination: i }))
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
    function T(e) {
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
    async function D(e, t) {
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
        a = await o("WAWebPhashUtils").phashV2(r);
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
    async function x(e) {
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
    function $(e, t) {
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
    function P(e) {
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
    function N(e) {
      for (var t of Object.keys(e)) {
        var n = e[t];
        if (n != null && typeof n == "object" && "contextInfo" in n) {
          var r = n.contextInfo;
          if (r != null) return r;
        }
      }
      return null;
    }
    function M(e, t) {
      var n = N(e),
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
    function w(e, t) {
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
    function A(e) {
      var t = e.bizInfo,
        n = e.e2eInfo,
        a = e.hasParsedSenderKey,
        i = e.info,
        l = e.msgMeta,
        s = e.proto,
        u = e.renderableMsgs;
      if (u.length > 0 && !$(s, t))
        throw new (o("WAWebHandleMsgError").BizNodeValidationError)(
          "[messaging] Biz node validation failed due to absence of biz node in SMAX",
        );
      var c = u[0];
      if (c != null) {
        if (c.type === o("WAWebMsgType").MSG_TYPE.QUARANTINED) {
          H(l, n, s);
          return;
        }
        var d = W.find(function (e) {
          return e.isMarkedAs(l, n) && !e.carries(c);
        });
        if (
          (d == null ? void 0 : d.errorCode) ===
          o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
            .INVALID_APPDATA_STANZA
        )
          F(l == null ? void 0 : l.appdata, c.type, a);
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
            _ = q.find(function (e) {
              return U(e, p, n.encMediaType);
            });
          if (_ != null)
            throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
              _.errorCode,
            );
        }
        if (i.edit !== o("WAWebAck").EDIT_ATTR.NONE)
          if (i.edit === o("WAWebAck").EDIT_ATTR.PIN_IN_CHAT) {
            var f =
              c.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN &&
              c.futureproofType === o("WAWebMsgType").MSG_TYPE.PIN_MESSAGE;
            if (c.type !== o("WAWebMsgType").MSG_TYPE.PIN_MESSAGE && !f)
              throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
                o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                  .INVALID_PIN_IN_CHAT_STANZA,
              );
          } else if (i.edit === o("WAWebAck").EDIT_ATTR.MESSAGE_EDIT) {
            if (
              !(
                o("WAWebHandleMsgMetaUtils").isEventEditMsgMeta(l) ||
                o("WAWebHandleMsgMetaUtils").isPollEditMsgMeta(l) ||
                (o("WAWebHandleMsgMetaUtils").isMediaMsgMeta(l) &&
                  o("WAWebBotUtils").isMetaAiBot(i.author))
              )
            ) {
              var y =
                c.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN &&
                c.futureproofSubtype === L;
              if (c.subtype !== L && !y)
                throw new (o(
                  "WAWebHandleMsgError",
                ).MessageProtobufMismatchError)(
                  o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                    .INVALID_EDIT_STANZA,
                );
            }
          } else {
            if (i.edit === o("WAWebAck").EDIT_ATTR.NEWSLETTER_MSG_EDIT)
              throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
                o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                  .INVALID_NEWSLETTER_EDIT_STANZA,
              );
            i.edit === o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE ||
            i.edit === o("WAWebAck").EDIT_ATTR.SENDER_REVOKE
              ? J(c, i.edit)
              : o("WALogger")
                  .WARN(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "RenderableMessagesValidation: Unvalidated edit attribute ",
                        "",
                      ])),
                    i.edit,
                  )
                  .sendLogs("unvalidated-edit-attribute");
          }
        if (r("gkx")("26259")) {
          var C = o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(s);
          C !== (l == null ? void 0 : l.type) &&
            o("WALogger")
              .ERROR(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "Type in stanza [",
                    "] is different from the one derived from protobuf [",
                    "]. Message type: ",
                    "",
                  ])),
                l == null ? void 0 : l.type,
                C,
                c.type,
              )
              .tags("messaging")
              .sendLogs("report-token-stanza-protobuf-type-mismatched", {
                sampling: 0.01,
              });
        }
        (w(l, c), M(s, c), P(c));
      }
    }
    function F(e, t, n) {
      if (
        (o("WALogger")
          .WARN(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "appdata ",
                " does not match payload ",
                "; hasParsedSenderKey=",
                "",
              ])),
            e != null ? e : "",
            t,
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
    var O = new Set([
        v.MsgKind.CommentEncrypted,
        v.MsgKind.CommentDecrypted,
        v.MsgKind.RevokedAddon,
        v.MsgKind.ProtocolRevoke,
        v.MsgKind.NewsletterQuestionResponse,
      ]),
      B = 3,
      W = [
        {
          isMarkedAs: (S = o("WAWebHandleMsgMetaUtils")).isReactionMsgMeta,
          carries: function (t) {
            return (
              t.type === o("WAWebMsgType").MSG_TYPE.REACTION ||
              t.type === o("WAWebMsgType").MSG_TYPE.REACTION_ENC
            );
          },
          errorCode: (R = o("WAWebHandleMsgError"))
            .MessageProtobufMismatchErrorCode.INVALID_REACTION_STANZA,
        },
        {
          isMarkedAs: S.isPollVoteMsgMeta,
          carries: function (t) {
            return (
              V(t, o("WAWebMsgType").MSG_TYPE.POLL_UPDATE) ||
              (t.type === o("WAWebMsgType").MSG_TYPE.POLL_UPDATE &&
                t.subtype === "poll_vote")
            );
          },
          errorCode:
            R.MessageProtobufMismatchErrorCode.INVALID_POLL_UPDATE_STANZA,
        },
        {
          isMarkedAs: S.isCommentMsgMeta,
          carries: function (t) {
            return V(t, o("WAWebMsgType").MSG_TYPE.COMMENT) || O.has(t.kind);
          },
          errorCode: R.MessageProtobufMismatchErrorCode.INVALID_COMMENT_STANZA,
        },
        {
          isMarkedAs: S.isEventResponseMsgMeta,
          carries: function (t) {
            return (
              V(t, o("WAWebMsgType").MSG_TYPE.EVENT_RESPONSE) ||
              t.type === o("WAWebMsgType").MSG_TYPE.EVENT_RESPONSE
            );
          },
          errorCode:
            R.MessageProtobufMismatchErrorCode.INVALID_EVENT_RESPONSE_STANZA,
        },
        {
          isMarkedAs: S.isEventEditMsgMeta,
          carries: function (t) {
            return (
              V(t, o("WAWebMsgType").MSG_TYPE.EVENT_EDIT_ENCRYPTED) ||
              t.type === o("WAWebMsgType").MSG_TYPE.EVENT_EDIT_ENCRYPTED
            );
          },
          errorCode:
            R.MessageProtobufMismatchErrorCode.INVALID_EVENT_EDIT_STANZA,
        },
        {
          isMarkedAs: S.isPollEditMsgMeta,
          carries: function (t) {
            return (
              V(t, o("WAWebMsgType").MSG_TYPE.POLL_EDIT_ENCRYPTED) ||
              t.type === o("WAWebMsgType").MSG_TYPE.POLL_EDIT_ENCRYPTED
            );
          },
          errorCode:
            R.MessageProtobufMismatchErrorCode.INVALID_POLL_EDIT_STANZA,
        },
        {
          isMarkedAs: S.isMemberTagMsgMeta,
          carries: function (t) {
            return (
              (V(t, o("WAWebMsgType").MSG_TYPE.PROTOCOL) &&
                t.futureproofSubtype === "member_label") ||
              (t.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                t.subtype === "member_label")
            );
          },
          errorCode:
            R.MessageProtobufMismatchErrorCode.INVALID_MEMBER_TAG_STANZA,
        },
        {
          isMarkedAs: function (t) {
            return (
              o("WAWebHandleMsgMetaUtils").isGroupHistoryNoticeMsgMeta(t) && Q()
            );
          },
          carries: X,
          errorCode:
            R.MessageProtobufMismatchErrorCode
              .INVALID_GROUP_HISTORY_NOTICE_STANZA,
        },
        {
          isMarkedAs: function (t, n) {
            return j(t, n) && Q();
          },
          carries: Y,
          errorCode:
            R.MessageProtobufMismatchErrorCode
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
                      .BotMemuOnboarding))
            );
          },
          errorCode: R.MessageProtobufMismatchErrorCode.INVALID_APPDATA_STANZA,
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
          errorCode: R.MessageProtobufMismatchErrorCode.INVALID_APPDATA_STANZA,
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
          errorCode: R.MessageProtobufMismatchErrorCode.INVALID_APPDATA_STANZA,
        },
      ],
      q = [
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
            R.MessageProtobufMismatchErrorCode.INVALID_INSTANT_IMAGE_STANZA,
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
            R.MessageProtobufMismatchErrorCode.INVALID_INSTANT_VIDEO_STANZA,
        },
      ];
    function U(e, t, n) {
      var r = n === e.encMediaType,
        o = e.carries(t);
      return (!r && !o) || !e.isReceiverEnabled()
        ? !1
        : r !== o || !e.isAllowedBody(t);
    }
    function V(e, t) {
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN && e.futureproofType === t
      );
    }
    function H(e, t, n) {
      var r;
      if (!G(e, t, n)) {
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
          F(a, o("WAWebMsgType").MSG_TYPE.QUARANTINED);
      }
    }
    function G(e, t, n) {
      var r,
        a = o("WAWebHandleMsgMetaUtils").isGroupHistoryNoticeMsgMeta(e),
        i = j(e, t);
      if ((!a && !i) || !Q()) return !1;
      var l = K(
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
    function z(e, t) {
      var n = o("WAWebHandleMsgMetaUtils").isGroupHistoryNoticeMsgMeta(e);
      if (!((!n && !j(e, t)) || !Q()))
        throw new (o("WAWebHandleMsgError").MessageProtobufMismatchError)(
          n
            ? o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                .INVALID_GROUP_HISTORY_NOTICE_STANZA
            : o("WAWebHandleMsgError").MessageProtobufMismatchErrorCode
                .INVALID_GROUP_HISTORY_BUNDLE_STANZA,
        );
    }
    function j(e, t) {
      return (
        (e == null ? void 0 : e.hasGroupHistoryMediaLabel) === !0 ||
        o("WAWebHandleMsgMetaUtils").isGroupHistoryEncMediaType(
          t == null ? void 0 : t.encMediaType,
        )
      );
    }
    function K(e, t) {
      var n;
      if ((t === void 0 && (t = 0), e.messageHistoryNotice != null))
        return "notice";
      if (e.messageHistoryBundle != null) return "bundle";
      var r =
        (n = o("WAWebFutureproofProtoUtils").maybeGetFutureproofMessage(e)) ==
        null
          ? void 0
          : n.message;
      return r != null && t < B ? K(r, t + 1) : null;
    }
    function Q() {
      return r("justknobx")._("1149");
    }
    function X(e) {
      return (
        V(e, o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_NOTICE) ||
        e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_NOTICE
      );
    }
    function Y(e) {
      return (
        V(e, o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_BUNDLE) ||
        e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_BUNDLE
      );
    }
    function J(e, t) {
      var n =
        t === o("WAWebAck").EDIT_ATTR.ADMIN_REVOKE
          ? "admin_revoke"
          : "sender_revoke";
      if (
        !(
          e.kind === o("WAWebMsgType").MsgKind.ProtocolRevoke && e.subtype === n
        ) &&
        !(t === o("WAWebAck").EDIT_ATTR.SENDER_REVOKE && Z(e))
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
    function Z(e) {
      return (
        E.has(e.type) ||
        (e.kind === o("WAWebMsgType").MsgKind.Protocol &&
          e.subtype ===
            o("WAWebCommonMsgSubtypeTypes").MsgSubtype
              .ScheduledMessageUnschedule)
      );
    }
    function ee(e) {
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
        : k()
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
    function te(e) {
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
    async function ne(e) {
      var t,
        n,
        r,
        a = e.forceDualEncryptedValidation,
        i = a === void 0 ? !1 : a,
        l = e.messageWriter,
        s = e.renderableMsgs,
        u = e.reparsing,
        c = u === void 0 ? !1 : u;
      if (o("WAWebMessagingGatingUtils").isReportingTokenReceivingEnabled()) {
        var d = s[0];
        if (
          !(
            d == null ||
            d.plainProtobufBytes == null ||
            d.reportingTokenInfo == null
          )
        ) {
          var m = d.plainProtobufBytes,
            p = d.reportingTokenInfo,
            _ = p.reportingTag,
            f = p.reportingToken,
            g = p.version;
          if (_ != null) {
            var h = (t = d.protocolMessageKey) == null ? void 0 : t.toString(),
              y = {
                msgKey: re(d),
                stanzaId: d.id.id,
                reportingTag: _,
                receivedTs: o("WATimeUtils").unixTimeMs(),
                msgTs: (n = (r = p.stanzaTs) != null ? r : d.t) != null ? n : 0,
              };
            if (oe(d)) {
              if (c) return;
              (l != null
                ? l
                : o("WAWebGetMessageCache").getMessageCache()
              ).addAdditionalInfo(
                {
                  type: o("WAWebHandleMessageTypes").MsgAdditionalInfoType
                    .ReportingInfo,
                  data: babelHelpers.extends({}, y),
                },
                h != null,
              );
              return;
            }
            if (
              !(
                (d.kind === o("WAWebMsgType").MsgKind.CommentEncrypted ||
                  d.kind === o("WAWebMsgType").MsgKind.EventEditEncrypted ||
                  d.kind === o("WAWebMsgType").MsgKind.MessageEditEncrypted ||
                  d.kind === o("WAWebMsgType").MsgKind.PollEditEncrypted ||
                  d.kind ===
                    o("WAWebMsgType").MsgKind.PollAddOptionEncrypted) &&
                i === !1
              )
            ) {
              var C = await o(
                  "WAWebReportingTokenUtils",
                ).validateReportingTokenInfo(d, m),
                b = C.reportingTokenContent,
                v = C.reportingTokenKey,
                S = C.res,
                R =
                  f != null
                    ? babelHelpers.extends(
                        {
                          reportingToken:
                            f == null
                              ? void 0
                              : f.slice(
                                  0,
                                  S
                                    ? o("WAWebReportingTokenUtils")
                                        .REPORTING_TOKEN_STORAGE_SIZE
                                    : o("WAWebReportingTokenUtils")
                                        .REPORTING_TOKEN_INVALID_STORAGE_SIZE,
                                ),
                          reportingTokenContentOpaqueData: b,
                          version: g,
                        },
                        v != null && { reportingTokenKey: v },
                      )
                    : null;
              (l != null
                ? l
                : o("WAWebGetMessageCache").getMessageCache()
              ).addAdditionalInfo(
                {
                  type: o("WAWebHandleMessageTypes").MsgAdditionalInfoType
                    .ReportingInfo,
                  data: babelHelpers.extends({}, y, R),
                },
                h != null || i === !0,
              );
            }
          }
        }
      }
    }
    function re(e) {
      var t, n;
      return e.kind === o("WAWebMsgType").MsgKind.PollAddOptionDecrypted
        ? e.id.toString()
        : (t = (n = e.protocolMessageKey) == null ? void 0 : n.toString()) !=
            null
          ? t
          : e.id.toString();
    }
    function oe(e) {
      return (
        e.kind === o("WAWebMsgType").MsgKind.Unknown ||
        e.kind === o("WAWebMsgType").MsgKind.AssociatedUnknown
      );
    }
    ((l.validateMsgDestination = I),
      (l.validateBclHash = D),
      (l.isFromKnownDevice = x),
      (l.validateBizNode = $),
      (l.renderableMessagesValidation = A),
      (l.rejectAppdataMismatch = F),
      (l.validateConditionalRevealGroupHistoryLabel = z),
      (l.logAddPixKeyOfferReceipt = ee),
      (l.validateAddPixKeyOfferSender = te),
      (l.validateAndProcessReportingTokenInfo = ne));
  },
  98,
);
