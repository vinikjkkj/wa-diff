__d(
  "WAWebVerifyProtobufMsgObjectKeys",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebCurrentUser",
    "WAWebHandleMsgError",
    "WAWebMsgType",
    "WAWebProtobufsE2E.pb",
    "err",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 3,
      c = n("$InternalEnum")({
        Buttons: 1,
        Template: 2,
        SenderKeyDistribution: 3,
        UnknownMessageKey: 4,
        RootSecretDistribute: 5,
      });
    function d(e, t) {
      var n, r, a, i;
      return e === "$$unknownFieldCount"
        ? t[e] === 0
          ? null
          : o("WAWebMsgType").MSG_TYPE.UNKNOWN
        : e === "messageContextInfo" || e === "statusLinkPreviewMetadata"
          ? null
          : e === "contactMessage"
            ? o("WAWebMsgType").MSG_TYPE.VCARD
            : e === "contactsArrayMessage"
              ? o("WAWebMsgType").MSG_TYPE.MULTI_VCARD
              : e === "conversation" || e === "extendedTextMessage"
                ? o("WAWebMsgType").MSG_TYPE.CHAT
                : e === "imageMessage"
                  ? o("WAWebMsgType").MSG_TYPE.IMAGE
                  : e === "locationMessage" || e === "liveLocationMessage"
                    ? o("WAWebMsgType").MSG_TYPE.LOCATION
                    : e === "documentMessage"
                      ? o("WAWebMsgType").MSG_TYPE.DOCUMENT
                      : e === "audioMessage"
                        ? o("WAWebMsgType").MSG_TYPE.AUDIO
                        : e === "videoMessage"
                          ? o("WAWebMsgType").MSG_TYPE.VIDEO
                          : e === "protocolMessage" ||
                              e === "highlyStructuredMessage"
                            ? o("WAWebMsgType").MSG_TYPE.PROTOCOL
                            : e === "statusNotificationMessage"
                              ? o("WAWebMsgType").MSG_TYPE.STATUS_NOTIFICATION
                              : e === "sendPaymentMessage" ||
                                  e === "requestPaymentMessage" ||
                                  e === "paymentInviteMessage"
                                ? o("WAWebMsgType").MSG_TYPE.PAYMENT
                                : e === "declinePaymentRequestMessage" ||
                                    e === "cancelPaymentRequestMessage"
                                  ? o("WAWebMsgType").MSG_TYPE.UNKNOWN
                                  : e === "stickerMessage"
                                    ? o("WAWebMsgType").MSG_TYPE.STICKER
                                    : e === "groupInviteMessage"
                                      ? o("WAWebMsgType").MSG_TYPE
                                          .GROUPS_V4_INVITE
                                      : e === "templateButtonReplyMessage"
                                        ? o("WAWebMsgType").MSG_TYPE
                                            .TEMPLATE_BUTTON_REPLY
                                        : e === "productMessage"
                                          ? o("WAWebMsgType").MSG_TYPE.PRODUCT
                                          : e === "listMessage"
                                            ? o("WAWebMsgType").MSG_TYPE.LIST
                                            : e === "orderMessage"
                                              ? o("WAWebMsgType").MSG_TYPE.ORDER
                                              : e === "listResponseMessage"
                                                ? o("WAWebMsgType").MSG_TYPE
                                                    .LIST_RESPONSE
                                                : e === "buttonsResponseMessage"
                                                  ? o("WAWebMsgType").MSG_TYPE
                                                      .BUTTONS_RESPONSE
                                                  : e === "interactiveMessage"
                                                    ? o("WAWebMsgType").MSG_TYPE
                                                        .INTERACTIVE
                                                    : e ===
                                                        "interactiveResponseMessage"
                                                      ? o("WAWebMsgType")
                                                          .MSG_TYPE
                                                          .INTERACTIVE_RESPONSE
                                                      : e === "reactionMessage"
                                                        ? o("WAWebMsgType")
                                                            .MSG_TYPE.REACTION
                                                        : e ===
                                                            "encReactionMessage"
                                                          ? o("WAWebMsgType")
                                                              .MSG_TYPE
                                                              .REACTION_ENC
                                                          : e ===
                                                              "encCommentMessage"
                                                            ? o("WAWebMsgType")
                                                                .MSG_TYPE
                                                                .COMMENT
                                                            : e ===
                                                                "pinInChatMessage"
                                                              ? o(
                                                                  "WAWebMsgType",
                                                                ).MSG_TYPE
                                                                  .PIN_MESSAGE
                                                              : e ===
                                                                    "pollCreationMessage" ||
                                                                  e ===
                                                                    "pollCreationMessageV2" ||
                                                                  e ===
                                                                    "pollCreationMessageV3" ||
                                                                  e ===
                                                                    "pollCreationMessageV5" ||
                                                                  e ===
                                                                    "pollCreationMessageV6"
                                                                ? o(
                                                                    "WAWebMsgType",
                                                                  ).MSG_TYPE
                                                                    .POLL_CREATION
                                                                : e ===
                                                                    "pollUpdateMessage"
                                                                  ? o(
                                                                      "WAWebMsgType",
                                                                    ).MSG_TYPE
                                                                      .POLL_UPDATE
                                                                  : e ===
                                                                      "pollAddOptionMessage"
                                                                    ? o(
                                                                        "WAWebMsgType",
                                                                      ).MSG_TYPE
                                                                        .POLL_ADD_OPTION_DECRYPTED
                                                                    : e ===
                                                                        "keepInChatMessage"
                                                                      ? o(
                                                                          "WAWebMsgType",
                                                                        )
                                                                          .MSG_TYPE
                                                                          .KEEP_IN_CHAT
                                                                      : e ===
                                                                          "requestPhoneNumberMessage"
                                                                        ? o(
                                                                            "WAWebMsgType",
                                                                          )
                                                                            .MSG_TYPE
                                                                            .REQUEST_PHONE_NUMBER
                                                                        : e ===
                                                                            "ptvMessage"
                                                                          ? o(
                                                                              "WAWebMsgType",
                                                                            )
                                                                              .MSG_TYPE
                                                                              .PTV
                                                                          : e ===
                                                                              "callLogMesssage"
                                                                            ? o(
                                                                                "WAWebMsgType",
                                                                              )
                                                                                .MSG_TYPE
                                                                                .CALL_LOG
                                                                            : e ===
                                                                                "buttonsMessage"
                                                                              ? c.Buttons
                                                                              : e ===
                                                                                  "templateMessage"
                                                                                ? c.Template
                                                                                : e ===
                                                                                      "senderKeyDistributionMessage" ||
                                                                                    e ===
                                                                                      "fastRatchetKeySenderKeyDistributionMessage"
                                                                                  ? c.SenderKeyDistribution
                                                                                  : e ===
                                                                                      "newsletterAdminInviteMessage"
                                                                                    ? o(
                                                                                        "WAWebMsgType",
                                                                                      )
                                                                                        .MSG_TYPE
                                                                                        .NEWSLETTER_ADMIN_INVITE
                                                                                    : e ===
                                                                                        "newsletterFollowerInviteMessageV2"
                                                                                      ? o(
                                                                                          "WAWebMsgType",
                                                                                        )
                                                                                          .MSG_TYPE
                                                                                          .NEWSLETTER_FOLLOWER_INVITE
                                                                                      : e ===
                                                                                          "eventMessage"
                                                                                        ? o(
                                                                                            "WAWebMsgType",
                                                                                          )
                                                                                            .MSG_TYPE
                                                                                            .EVENT_CREATION
                                                                                        : e ===
                                                                                            "eventInviteMessage"
                                                                                          ? o(
                                                                                              "WAWebMsgType",
                                                                                            )
                                                                                              .MSG_TYPE
                                                                                              .SHARABLE_EVENT_INVITE
                                                                                          : e ===
                                                                                              "encEventResponseMessage"
                                                                                            ? o(
                                                                                                "WAWebMsgType",
                                                                                              )
                                                                                                .MSG_TYPE
                                                                                                .EVENT_RESPONSE
                                                                                            : e ===
                                                                                                  "secretEncryptedMessage" &&
                                                                                                ((n =
                                                                                                  t[
                                                                                                    e
                                                                                                  ]) ==
                                                                                                null
                                                                                                  ? void 0
                                                                                                  : n.secretEncType) ===
                                                                                                  o(
                                                                                                    "WAWebProtobufsE2E.pb",
                                                                                                  )
                                                                                                    .Message$SecretEncryptedMessage$SecretEncType
                                                                                                    .EVENT_EDIT
                                                                                              ? o(
                                                                                                  "WAWebMsgType",
                                                                                                )
                                                                                                  .MSG_TYPE
                                                                                                  .EVENT_EDIT_ENCRYPTED
                                                                                              : e ===
                                                                                                    "secretEncryptedMessage" &&
                                                                                                  ((r =
                                                                                                    t[
                                                                                                      e
                                                                                                    ]) ==
                                                                                                  null
                                                                                                    ? void 0
                                                                                                    : r.secretEncType) ===
                                                                                                    o(
                                                                                                      "WAWebProtobufsE2E.pb",
                                                                                                    )
                                                                                                      .Message$SecretEncryptedMessage$SecretEncType
                                                                                                      .MESSAGE_EDIT
                                                                                                ? o(
                                                                                                    "WAWebMsgType",
                                                                                                  )
                                                                                                    .MSG_TYPE
                                                                                                    .MESSAGE_EDIT_ENCRYPTED
                                                                                                : e ===
                                                                                                      "secretEncryptedMessage" &&
                                                                                                    ((a =
                                                                                                      t[
                                                                                                        e
                                                                                                      ]) ==
                                                                                                    null
                                                                                                      ? void 0
                                                                                                      : a.secretEncType) ===
                                                                                                      o(
                                                                                                        "WAWebProtobufsE2E.pb",
                                                                                                      )
                                                                                                        .Message$SecretEncryptedMessage$SecretEncType
                                                                                                        .POLL_EDIT
                                                                                                  ? o(
                                                                                                      "WAWebMsgType",
                                                                                                    )
                                                                                                      .MSG_TYPE
                                                                                                      .POLL_EDIT_ENCRYPTED
                                                                                                  : e ===
                                                                                                        "secretEncryptedMessage" &&
                                                                                                      ((i =
                                                                                                        t[
                                                                                                          e
                                                                                                        ]) ==
                                                                                                      null
                                                                                                        ? void 0
                                                                                                        : i.secretEncType) ===
                                                                                                        o(
                                                                                                          "WAWebProtobufsE2E.pb",
                                                                                                        )
                                                                                                          .Message$SecretEncryptedMessage$SecretEncType
                                                                                                          .POLL_ADD_OPTION
                                                                                                    ? o(
                                                                                                        "WAWebMsgType",
                                                                                                      )
                                                                                                        .MSG_TYPE
                                                                                                        .POLL_ADD_OPTION_ENCRYPTED
                                                                                                    : e ===
                                                                                                        "albumMessage"
                                                                                                      ? o(
                                                                                                          "WAWebMsgType",
                                                                                                        )
                                                                                                          .MSG_TYPE
                                                                                                          .ALBUM
                                                                                                      : e ===
                                                                                                          "musicMessage"
                                                                                                        ? o(
                                                                                                            "WAWebMsgType",
                                                                                                          )
                                                                                                            .MSG_TYPE
                                                                                                            .MUSIC
                                                                                                        : e ===
                                                                                                            "instantImageMessage"
                                                                                                          ? o(
                                                                                                              "WAWebMsgType",
                                                                                                            )
                                                                                                              .MSG_TYPE
                                                                                                              .INSTANT_IMAGE
                                                                                                          : e ===
                                                                                                              "instantVideoMessage"
                                                                                                            ? o(
                                                                                                                "WAWebMsgType",
                                                                                                              )
                                                                                                                .MSG_TYPE
                                                                                                                .INSTANT_VIDEO
                                                                                                            : e ===
                                                                                                                "stickerPackMessage"
                                                                                                              ? o(
                                                                                                                  "WAWebMsgType",
                                                                                                                )
                                                                                                                  .MSG_TYPE
                                                                                                                  .STICKER_PACK
                                                                                                              : e ===
                                                                                                                    "pollResultSnapshotMessage" ||
                                                                                                                  e ===
                                                                                                                    "pollResultSnapshotMessageV3"
                                                                                                                ? o(
                                                                                                                    "WAWebMsgType",
                                                                                                                  )
                                                                                                                    .MSG_TYPE
                                                                                                                    .POLL_RESULT_SNAPSHOT
                                                                                                                : e ===
                                                                                                                    "richResponseMessage"
                                                                                                                  ? o(
                                                                                                                      "WAWebMsgType",
                                                                                                                    )
                                                                                                                      .MSG_TYPE
                                                                                                                      .RICH_RESPONSE
                                                                                                                  : e ===
                                                                                                                      "messageHistoryBundle"
                                                                                                                    ? o(
                                                                                                                        "WAWebMsgType",
                                                                                                                      )
                                                                                                                        .MSG_TYPE
                                                                                                                        .MESSAGE_HISTORY_BUNDLE
                                                                                                                    : e ===
                                                                                                                        "messageHistoryNotice"
                                                                                                                      ? o(
                                                                                                                          "WAWebMsgType",
                                                                                                                        )
                                                                                                                          .MSG_TYPE
                                                                                                                          .MESSAGE_HISTORY_NOTICE
                                                                                                                      : e ===
                                                                                                                            "acp2SettingMessage" ||
                                                                                                                          e ===
                                                                                                                            "associatedChildMessage" ||
                                                                                                                          e ===
                                                                                                                            "audioStickerMessage" ||
                                                                                                                          e ===
                                                                                                                            "audioStickerPackMessage" ||
                                                                                                                          e ===
                                                                                                                            "bcallMessage" ||
                                                                                                                          e ===
                                                                                                                            "botForwardedMessage" ||
                                                                                                                          e ===
                                                                                                                            "botGroupParticipantMessage" ||
                                                                                                                          e ===
                                                                                                                            "botInvokeMessage" ||
                                                                                                                          e ===
                                                                                                                            "botPlatformRegistrationSuccessMessage" ||
                                                                                                                          e ===
                                                                                                                            "botTaskMessage" ||
                                                                                                                          e ===
                                                                                                                            "call" ||
                                                                                                                          e ===
                                                                                                                            "chat" ||
                                                                                                                          e ===
                                                                                                                            "commentMessage" ||
                                                                                                                          e ===
                                                                                                                            "conditionalRevealMessage" ||
                                                                                                                          e ===
                                                                                                                            "deviceSentMessage" ||
                                                                                                                          e ===
                                                                                                                            "documentWithCaptionMessage" ||
                                                                                                                          e ===
                                                                                                                            "editedMessage" ||
                                                                                                                          e ===
                                                                                                                            "ephemeralMessage" ||
                                                                                                                          e ===
                                                                                                                            "eventCoverImage" ||
                                                                                                                          e ===
                                                                                                                            "forwardedInteractiveA2UiMessage" ||
                                                                                                                          e ===
                                                                                                                            "groupMentionedMessage" ||
                                                                                                                          e ===
                                                                                                                            "groupStatusMentionMessage" ||
                                                                                                                          e ===
                                                                                                                            "groupStatusMessage" ||
                                                                                                                          e ===
                                                                                                                            "groupStatusMessageV2" ||
                                                                                                                          e ===
                                                                                                                            "invoiceMessage" ||
                                                                                                                          e ===
                                                                                                                            "lottieStickerMessage" ||
                                                                                                                          e ===
                                                                                                                            "newsletterAdminProfileMessage" ||
                                                                                                                          e ===
                                                                                                                            "newsletterAdminProfileStatusMessage" ||
                                                                                                                          e ===
                                                                                                                            "newsletterScheduledMessage" ||
                                                                                                                          e ===
                                                                                                                            "placeholderMessage" ||
                                                                                                                          e ===
                                                                                                                            "pollCreationMessageV4" ||
                                                                                                                          e ===
                                                                                                                            "pollCreationOptionImageMessage" ||
                                                                                                                          e ===
                                                                                                                            "requestLocationMessage" ||
                                                                                                                          e ===
                                                                                                                            "requestLocationUpdateMessage" ||
                                                                                                                          e ===
                                                                                                                            "scheduledCallCreationMessage" ||
                                                                                                                          e ===
                                                                                                                            "scheduledCallEditMessage" ||
                                                                                                                          e ===
                                                                                                                            "secretEncryptedMessage" ||
                                                                                                                          e ===
                                                                                                                            "spoilerMessage" ||
                                                                                                                          e ===
                                                                                                                            "statusAddYours" ||
                                                                                                                          e ===
                                                                                                                            "statusMentionMessage" ||
                                                                                                                          e ===
                                                                                                                            "statusQuotedMessage" ||
                                                                                                                          e ===
                                                                                                                            "statusStickerInteractionMessage" ||
                                                                                                                          e ===
                                                                                                                            "stickerSyncRmrMessage" ||
                                                                                                                          e ===
                                                                                                                            "viewOnceMessage" ||
                                                                                                                          e ===
                                                                                                                            "viewOnceMessageV2" ||
                                                                                                                          e ===
                                                                                                                            "viewOnceMessageV2Extension" ||
                                                                                                                          e ===
                                                                                                                            "limitSharingMessage" ||
                                                                                                                          e ===
                                                                                                                            "questionMessage" ||
                                                                                                                          e ===
                                                                                                                            "statusQuestionAnswerMessage" ||
                                                                                                                          e ===
                                                                                                                            "questionResponseMessage" ||
                                                                                                                          e ===
                                                                                                                            "questionReplyMessage" ||
                                                                                                                          e ===
                                                                                                                            "groupRootKeyShare" ||
                                                                                                                          e ===
                                                                                                                            "paymentDetailsMessage" ||
                                                                                                                          e ===
                                                                                                                            "paymentReminderMessage" ||
                                                                                                                          e ===
                                                                                                                            "splitPaymentMessage" ||
                                                                                                                          e ===
                                                                                                                            "splitPaymentUpdateMessage" ||
                                                                                                                          e ===
                                                                                                                            "upiQrImageMessage" ||
                                                                                                                          e ===
                                                                                                                            "vpcRequestMessage"
                                                                                                                        ? c.UnknownMessageKey
                                                                                                                        : e ===
                                                                                                                            "rootSecretDistributeMessage"
                                                                                                                          ? c.RootSecretDistribute
                                                                                                                          : (function () {
                                                                                                                              throw Error(
                                                                                                                                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                                                                                                                  e,
                                                                                                                              );
                                                                                                                            })();
    }
    function m(e) {
      if (e != null && typeof e == "object" && "message" in e) {
        var t = e.message;
        if (t != null && typeof t == "object") return t;
      }
      return null;
    }
    function p(e) {
      g(e);
      var t;
      for (var n of Object.keys(e)) {
        var r = m(e[n]);
        if (r != null) {
          var o = _(r);
          for (var a of o) {
            var i = a[0],
              l = a[1];
            typeof i != "number" && (t = r);
          }
        } else {
          var s = d(n, e);
          s != null && (t = e);
        }
        if (t != null) break;
      }
      return t;
    }
    function _(t, n) {
      n === void 0 && (n = 0);
      var a = [];
      if (r("justknobx")._("2451") && n >= u)
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[getProtobufMessageTypesToKeys] nesting depth > ",
                  "",
                ])),
              u,
            )
            .tags("messaging")
            .sendLogs("protobuf-msg-keys-max-depth"),
          []
        );
      for (var i of Object.keys(t)) {
        var l = m(t[i]);
        if (l != null) {
          var s = _(l, n + 1);
          s.length === 0
            ? a.push([o("WAWebMsgType").MSG_TYPE.UNKNOWN, i])
            : a.push.apply(a, _(l, n + 1));
        } else {
          var c = d(i, t);
          c != null && a.push([c, i]);
        }
      }
      return a;
    }
    function f(e) {
      return !!e.find(function (e) {
        var t = e[0];
        return typeof t == "number" && t === c.SenderKeyDistribution;
      });
    }
    function g(e) {
      var t = _(e),
        n = t.length === 1 || (t.length === 2 && f(t));
      if (!n)
        throw (
          o("WAWebCurrentUser").isEmployee() &&
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "Protobuf message keys validation failed: ",
                    "",
                  ])),
                t.join(),
              )
              .sendLogs("protobuf-msg-keys-validation-failed-intern"),
          new (o("WAWebHandleMsgError").MessageProtobufInvalidMessageTypes)(
            t.map(function (e) {
              var t = e[0],
                n = e[1];
              return n;
            }),
          )
        );
    }
    function h(e) {
      var t = new Set();
      for (var n of _(e)) {
        var o = n[0],
          a = n[1];
        if (typeof o != "number") t.add(o);
        else if (c.cast(o) != null && (o === c.Buttons || o === c.Template))
          throw r("err")("Undeclared message types");
      }
      return t;
    }
    ((l.UndeclaredMessageType = c),
      (l.getWrappedMessage = m),
      (l.getUnwrappedProtobufMessage = p),
      (l.getProtobufMessageTypesToKeys = _),
      (l.verifyProtobufMessageObjectKeys = g),
      (l.getProtobufMessageTypesSet = h));
  },
  98,
);
