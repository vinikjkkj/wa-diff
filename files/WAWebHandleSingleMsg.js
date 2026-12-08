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
        S = t.replaceExistingViewMode,
        R = t.skipUI,
        L = R === void 0 ? !1 : R;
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
      var E =
          C !== o("WAWebHandleMsgTypes").MessageOverwriteOption.NO_OVERWRITE,
        k = C === o("WAWebHandleMsgTypes").MessageOverwriteOption.VOIP_CALL_LOG,
        I = {
          add: "after",
          update: E,
          isHistory: !1,
          replaceExistingViewMode: S,
        },
        T =
          a.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
          ["sender_revoke", "admin_revoke"].includes(a.subtype),
        D = a;
      if (!T) {
        var x = await o(
            "WAWebApiFilterAndReplaceMessages",
          ).filterAndReplaceMessages([D]),
          $ = x.newMsgs;
        if ($.length === 0) return;
        D = $[0];
      }
      var P = await o("WAWebHandleForMessageRange").handleForActiveMessageRange(
          n,
          D,
        ),
        N = i === "scheduledMsgReveal";
      if (
        !(
          !N &&
          P.has(
            o("WAWebHandleForMessageRangeEnums").ActiveRangeHandlerAction
              .DropMessage,
          )
        )
      ) {
        var M =
            L ||
            P.has(
              o("WAWebHandleForMessageRangeEnums").ActiveRangeHandlerAction
                .SkipUI,
            ),
          w = !1;
        try {
          (o("WAWebMsgGetters").getIsStatus(a) &&
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "handleStatusUpdate",
              { rawMsg: D, checksum: null, isMsgUpdate: !1 },
            )),
            await o("WAPromiseLoop").promiseLoop(
              async function (e, t, a) {
                var i = o("WAPromiseDelays").delayMs(
                  o("WABackoffUtils").expBackoff(a, 12e4, 1e3, 0.1),
                );
                try {
                  var l;
                  if (E)
                    try {
                      ((D = await o("WAWebDBProcessMessage").updateMessage(D)),
                        (l = !1));
                    } catch (e) {
                      if (
                        e instanceof
                          o("WAWebDBProcessMessage").NoMessageToUpdateError &&
                        k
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
                  if (!E || l === !0)
                    if (T) {
                      var p,
                        _ = r("nullthrows")(D.t, "revoke timestamp is null"),
                        f = r("nullthrows")(
                          D.protocolMessageKey,
                          "revoke target is null",
                        ),
                        g = await o(
                          "WAWebDBProcessRevokeMsgs",
                        ).processRevokeMsgsAndGetCleanupEligibleKeys([
                          {
                            revokeMsgKey: f,
                            newMsgKey: D.id,
                            timestamp: _,
                            subtype: D.subtype,
                            authenticatedSender:
                              (p = D.senderWithDevice) != null
                                ? p
                                : o("WAWebMsgGetters").getSender(D),
                            sender: D.author,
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
                        (await o("WAWebDBProcessMessage").storeMessages([D], n),
                          (w = !0),
                          D.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
                            o(
                              "WAWebHandlePlaceholderWam",
                            ).postPlaceholderActivityAddEvent([D]));
                      } catch (e) {
                        if (
                          e instanceof
                          o("WAWebDBProcessMessage").DuplicateMessageError
                        )
                          D.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT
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
                              (D = await o(
                                "WAWebDBProcessMessage",
                              ).updateMessage(D)),
                              (I.update = !0));
                        else throw e;
                      }
                  if (D.type === o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE) {
                    var y = D.id.toString();
                    await o(
                      "WAWebApiGroupInviteV4Store",
                    ).persistGroupInviteV4Msg(y, {
                      id: y,
                      from: D.from.toString(),
                      to: D.to.toString(),
                      groupId: D.inviteGrp,
                      expiration: parseInt(String(D.inviteCodeExp), 10),
                      expired:
                        o("WATimeUtils").unixTime() >=
                        parseInt(String(D.inviteCodeExp), 10),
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
                D.id.id,
                n.toLogString(),
                D.type,
                D.subtype,
                E,
                M,
              )
              .tags("messaging"));
          try {
            var A,
              F = ((A = D.threadIds) != null ? A : []).map(function (e) {
                return e.toString();
              });
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "checkOrphanMutations",
              {
                msgIds: [D.id.toString()],
                chatIds: [n.toString()],
                threadIds: F,
              },
            ),
              await o(
                "WAWebCheckUpdateOrphanReactions",
              ).checkUpdateForOrphanReactions([D.id.toString()]));
          } catch (e) {
            var O = r("getErrorSafe")(e);
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "handleSingleMsg: checkOrphanMutations failed msg=",
                    " chat=",
                    "",
                  ])),
                String(D.id),
                String(n),
              )
              .catching(O);
          }
          var B = !1;
          if (
            i === "createChat" &&
            D.type !== o("WAWebMsgType").MSG_TYPE.CHAT &&
            n.isRegularUser()
          ) {
            var W = await o("WAWebApiChatCommon").getChatRecord(n);
            W == null &&
              ((B = !0),
              o("WALogger").WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "handleSingleMsg: no chat for system msg chatId=",
                    "",
                  ])),
                n.toLogString(),
              ));
          }
          !M &&
            !B &&
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "processMultipleMessages",
              {
                chatId: n,
                msgObjs: [
                  babelHelpers.extends({}, D, {
                    recvFresh: !0,
                    isNewMsg: !0,
                    isNewlyStored: w,
                  }),
                ],
                meta: I,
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
              String(D.id),
              String(n),
            );
            return;
          }
          var q = r("getErrorSafe")(e);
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
                  String(D.id),
                  String(n),
                  q.name,
                  q.message,
                  q.stack,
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
                  String(D.id),
                  String(n),
                  q.name,
                  q.message,
                  q.stack,
                )
                .tags("messaging");
        }
      }
    }
    l.handleSingleMsgImpl = C;
  },
  98,
);
