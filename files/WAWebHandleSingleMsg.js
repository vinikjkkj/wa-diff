__d(
  "WAWebHandleSingleMsg",
  [
    "WABackoffUtils",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseLoop",
    "WATimeUtils",
    "WAWebApiChatCommon",
    "WAWebApiFilterAndReplaceMessages",
    "WAWebApiGroupInviteV4Store",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebCheckUpdateOrphanReactions",
    "WAWebDBProcessMessage",
    "WAWebDBProcessRevokeMsgs",
    "WAWebHandleForMessageRange",
    "WAWebHandleForMessageRangeEnums",
    "WAWebHandleMsgTypes",
    "WAWebHandlePlaceholderWam",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebReactionUiService",
    "WAWebRequestDeleteAddOns",
    "WAWebUiRuntime",
    "getErrorSafe",
    "gkx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y;
    async function C(t) {
      var n = t.chatId,
        a = t.newMsg,
        i = t.handleSingleMsgOrigin,
        l = t.messageOverwriteOption,
        C =
          l === void 0
            ? o("WAWebHandleMsgTypes").MessageOverwriteOption.NO_OVERWRITE
            : l,
        b = t.preserveOrder,
        v = b === void 0 ? !0 : b,
        S = t.replaceExistingViewMode;
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "handleSingleMsg: called with msgId::",
              ", chat id::",
              " type::",
              ",",
              "",
            ])),
          a.id.id,
          n.toLogString(),
          a.type,
          a.subtype,
        )
        .tags("messaging");
      var R =
          C !== o("WAWebHandleMsgTypes").MessageOverwriteOption.NO_OVERWRITE,
        L = C === o("WAWebHandleMsgTypes").MessageOverwriteOption.VOIP_CALL_LOG,
        E = {
          add: "after",
          update: R,
          isHistory: !1,
          replaceExistingViewMode: S,
        },
        k =
          a.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
          ["sender_revoke", "admin_revoke"].includes(a.subtype),
        I = a;
      if (!k) {
        var T = await o(
            "WAWebApiFilterAndReplaceMessages",
          ).filterAndReplaceMessages([I]),
          D = T.newMsgs;
        if (D.length === 0) return;
        I = D[0];
      }
      var x = await o("WAWebHandleForMessageRange").handleForActiveMessageRange(
          n,
          I,
        ),
        $ = i === "scheduledMsgReveal";
      if (
        !(
          !$ &&
          x.has(
            o("WAWebHandleForMessageRangeEnums").ActiveRangeHandlerAction
              .DropMessage,
          )
        )
      ) {
        var P = x.has(
            o("WAWebHandleForMessageRangeEnums").ActiveRangeHandlerAction
              .SkipUI,
          ),
          N = !1;
        try {
          (o("WAWebMsgGetters").getIsStatus(a) &&
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "handleStatusUpdate",
              { rawMsg: I, checksum: null, isMsgUpdate: !1 },
            )),
            await o("WAPromiseLoop").promiseLoop(
              async function (e, t, a) {
                var i = o("WAPromiseDelays").delayMs(
                  o("WABackoffUtils").expBackoff(a, 12e4, 1e3, 0.1),
                );
                try {
                  var l;
                  if (R)
                    try {
                      ((I = await o("WAWebDBProcessMessage").updateMessage(I)),
                        (l = !1));
                    } catch (e) {
                      if (
                        e instanceof
                          o("WAWebDBProcessMessage").NoMessageToUpdateError &&
                        L
                      )
                        ((l = !0),
                          o("WALogger").LOG(
                            s ||
                              (s = babelHelpers.taggedTemplateLiteralLoose([
                                "Msg overwrite failed, will fall back to creation",
                              ])),
                          ));
                      else throw e;
                    }
                  if (!R || l === !0)
                    if (k) {
                      var p,
                        _ = r("nullthrows")(I.t, "revoke timestamp is null"),
                        f = r("nullthrows")(
                          I.protocolMessageKey,
                          "revoke target is null",
                        ),
                        g = await o(
                          "WAWebDBProcessRevokeMsgs",
                        ).processRevokeMsgsAndGetCleanupEligibleKeys([
                          {
                            revokeMsgKey: f,
                            newMsgKey: I.id,
                            timestamp: _,
                            subtype: I.subtype,
                            authenticatedSender:
                              (p = I.senderWithDevice) != null
                                ? p
                                : o("WAWebMsgGetters").getSender(I),
                            sender: I.author,
                            revokeTimestamp: _,
                          },
                        ]),
                        h = g.get(f.toString());
                      h != null &&
                        (o("WAWebUiRuntime").isWebDiUiEnabled()
                          ? o("WAWebUiRuntime")
                              .uiRuntime(
                                o("WAWebReactionUiService").ReactionUiService,
                              )
                              .deleteModelsForLastAddOnPreview([h])
                          : o("WAWebBackendApi").frontendFireAndForget(
                              "deleteModelsForLastAddOnPreview",
                              { messagesIds: [h] },
                            ),
                        await o("WAWebRequestDeleteAddOns").requestDeleteAddOns(
                          n.toString(),
                          [h],
                        ));
                    } else
                      try {
                        (await o("WAWebDBProcessMessage").storeMessages([I], n),
                          (N = !0),
                          I.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
                            o(
                              "WAWebHandlePlaceholderWam",
                            ).postPlaceholderActivityAddEvent([I]));
                      } catch (e) {
                        if (
                          e instanceof
                          o("WAWebDBProcessMessage").DuplicateMessageError
                        )
                          I.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT
                            ? o("WALogger").LOG(
                                u ||
                                  (u = babelHelpers.taggedTemplateLiteralLoose([
                                    "processPlaceholderMsg: skip creating duplicate placeholder",
                                  ])),
                              )
                            : (o("WALogger").LOG(
                                c ||
                                  (c = babelHelpers.taggedTemplateLiteralLoose([
                                    "storeMessages loop: detect resend message",
                                  ])),
                              ),
                              (I = await o(
                                "WAWebDBProcessMessage",
                              ).updateMessage(I)),
                              (E.update = !0));
                        else throw e;
                      }
                  if (I.type === o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE) {
                    var y = I.id.toString();
                    await o(
                      "WAWebApiGroupInviteV4Store",
                    ).persistGroupInviteV4Msg(y, {
                      id: y,
                      from: I.from.toString(),
                      to: I.to.toString(),
                      groupId: I.inviteGrp,
                      expiration: parseInt(String(I.inviteCodeExp), 10),
                      expired:
                        o("WATimeUtils").unixTime() >=
                        parseInt(String(I.inviteCodeExp), 10),
                    });
                  }
                  e();
                } catch (e) {
                  return (
                    o("WALogger")
                      .LOG(
                        d ||
                          (d = babelHelpers.taggedTemplateLiteralLoose([
                            "storeMessages loop: failed with error ",
                            ".",
                          ])),
                        e,
                      )
                      .tags("handleSingleMsg"),
                    a > 3
                      ? (o("WALogger").WARN(
                          m ||
                            (m = babelHelpers.taggedTemplateLiteralLoose([
                              "storeMessages loop: Gave up after ",
                              " tries",
                            ])),
                          a,
                        ),
                        Promise.reject(e))
                      : i
                  );
                }
              },
              void 0,
            ),
            o("WALogger")
              .LOG(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "handleSingleMsg: msgId=",
                    " chatId=",
                    " type=",
                    ",",
                    " db+ overwrite=",
                    " skipUI=",
                    "",
                  ])),
                I.id.id,
                n.toLogString(),
                I.type,
                I.subtype,
                R,
                P,
              )
              .tags("messaging"));
          try {
            var M,
              w = ((M = I.threadIds) != null ? M : []).map(function (e) {
                return e.toString();
              });
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "checkOrphanMutations",
              {
                msgIds: [I.id.toString()],
                chatIds: [n.toString()],
                threadIds: w,
              },
            ),
              await o(
                "WAWebCheckUpdateOrphanReactions",
              ).checkUpdateForOrphanReactions([I.id.toString()]));
          } catch (e) {
            var A = r("getErrorSafe")(e);
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "handleSingleMsg: checkOrphanMutations failed msg=",
                    " chat=",
                    "",
                  ])),
                String(I.id),
                String(n),
              )
              .catching(A);
          }
          var F = !1;
          if (
            i === "createChat" &&
            I.type !== o("WAWebMsgType").MSG_TYPE.CHAT &&
            n.isRegularUser()
          ) {
            var O = await o("WAWebApiChatCommon").getChatRecord(n);
            O == null &&
              ((F = !0),
              o("WALogger").WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "handleSingleMsg: no chat for system msg chatId=",
                    "",
                  ])),
                n.toLogString(),
              ));
          }
          !P &&
            !F &&
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "processMultipleMessages",
              {
                chatId: n,
                msgObjs: [
                  babelHelpers.extends({}, I, {
                    recvFresh: !0,
                    isNewMsg: !0,
                    isNewlyStored: N,
                  }),
                ],
                meta: E,
                processMessagesOrigin: i,
                chatMsgsCollection: null,
                preserveOrder: v,
              },
            ));
        } catch (e) {
          if (e instanceof o("WAWebBackendErrors").LogoutDrop) return;
          if (
            e instanceof o("WAWebDBProcessMessage").PreviousMsgNotUpdatableError
          ) {
            o("WALogger").WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "Msg: ",
                  " chat: ",
                  " Error: PreviousMsgNotUpdatableError",
                ])),
              String(I.id),
              String(n),
            );
            return;
          }
          var B = r("getErrorSafe")(e);
          r("gkx")("9092")
            ? o("WALogger")
                .WARN(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "Msg: ",
                      " chat: ",
                      " Error: ",
                      ", message: ",
                      ", stack: ",
                      "",
                    ])),
                  String(I.id),
                  String(n),
                  B.name,
                  B.message,
                  B.stack,
                )
                .tags("messaging")
                .sendLogs(
                  "msg_handler: error storing/processing single message",
                )
            : o("WALogger")
                .WARN(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "Msg: ",
                      " chat: ",
                      " Error: ",
                      ", message: ",
                      ", stack: ",
                      "",
                    ])),
                  String(I.id),
                  String(n),
                  B.name,
                  B.message,
                  B.stack,
                )
                .tags("messaging");
        }
      }
    }
    l.handleSingleMsgImpl = C;
  },
  98,
);
