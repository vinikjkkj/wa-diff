__d(
  "WAWebMessageProcessPlaceholder",
  [
    "WALogger",
    "WAWebAck",
    "WAWebAdvHostedAccountTypeSystemMsg",
    "WAWebApiDeviceList",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBizCoexUtils",
    "WAWebCheckChatExistsOrCreate",
    "WAWebCurrentUser",
    "WAWebDBProcessMessage",
    "WAWebHandleMessageTcToken",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgTypes",
    "WAWebLimitSharingAcp2HideReceivedMsgs",
    "WAWebMessageDestinationChat",
    "WAWebMessageProcessorCache",
    "WAWebMessageQueueImpl",
    "WAWebMsgProcessingApiUtils",
    "WAWebMsgType",
    "WAWebProtobufsAdv.pb",
    "WAWebUserPrefsMultiDevice",
    "WAWebWamWorkerOfflineProcessReporter",
    "WAWebWidFactory",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      var a = t.msgInfo,
        i = a.chat;
      if (a.category === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer)
        return (
          o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[processPlaceHolderMessage] skip peer msg, id=",
                  "",
                ])),
              a.externalId,
            )
            .tags("messaging"),
          null
        );
      var l = a.offline != null,
        u = null;
      try {
        var c,
          p,
          g,
          h = [];
        if (
          i.isUser() &&
          (t.placeholderType === o("WAWebHandleMsgTypes").PlaceholderType.E2E ||
            t.placeholderType ===
              o("WAWebHandleMsgTypes").PlaceholderType.FANOUT)
        ) {
          var y,
            C =
              o("WAWebUserPrefsMultiDevice").getHaveProcessedCoexAdv() === !0
                ? await o("WAWebApiDeviceList").getDeviceRecord(a.author)
                : null;
          if (
            ((a.placeholderCreatedWhenAccountIsHosted =
              (C == null ? void 0 : C.advAccountType) ===
              o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED),
            (C == null ? void 0 : C.advAccountType) ===
              o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED &&
              (a == null || (y = a.chat) == null ? void 0 : y.isUser()) === !0)
          ) {
            var b = await o(
              "WAWebBizCoexUtils",
            ).shouldCreateFallbackHostedAdvSystemMsgOnPlaceholder(
              o("WAWebWidFactory")
                .asUserWidOrThrow(a == null ? void 0 : a.author)
                .toString(),
            );
            b &&
              !o("WAWebBizCoexUtils").shouldDedupInitialHostedSystemMsg(
                o("WAWebWidFactory").asUserWidOrThrow(
                  a == null ? void 0 : a.author,
                ),
              ) &&
              (h = [
                r("nullthrows")(
                  o(
                    "WAWebAdvHostedAccountTypeSystemMsg",
                  ).genAdvAccountTypeInitialSysMsg(
                    o("WAWebWidFactory").asUserWidOrThrow(
                      a == null ? void 0 : a.author,
                    ),
                    o("WAWebWidFactory").asUserWidOrThrow(
                      a == null ? void 0 : a.author,
                    ),
                  ),
                ),
              ]);
          }
        }
        var v = [];
        if (t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT) {
          var S = o("WAWebMsgProcessingApiUtils").generatePlaceholder(t);
          if (
            S == null ||
            (S.realType != null,
            a.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST
              ? (await _(S),
                a.bclParticipants != null &&
                  a.edit !== o("WAWebAck").EDIT_ATTR.SENDER_REVOKE &&
                  (v = await o("WAWebMsgProcessingApiUtils").generateBclMsgs(
                    S,
                    a.bclParticipants,
                  )))
              : (v = [S]),
            v.length === 0)
          )
            return null;
          h.length > 0 &&
            a.placeholderCreatedWhenAccountIsHosted === !0 &&
            (v = [].concat(h, v));
        } else
          v = [
            o("WAWebMsgProcessingApiUtils").genDebugPlaceholderMsg(
              a,
              t.nackReason,
            ),
          ];
        var R = v;
        if (R.length === 0) return null;
        if (t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT) {
          var L = await o(
            "WAWebLimitSharingAcp2HideReceivedMsgs",
          ).hideMsgsReceivedInAcp2RestrictedChat({
            messageType: a.type,
            msgs: R,
          });
          if (L.length === 0) return null;
        }
        if (t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT) {
          if (i.isUser()) {
            var E = R[0],
              k = o(
                "WAWebMessageDestinationChat",
              ).determineDestinationChatForIncomingMessage({
                chat: i,
                msg: E,
                msgInfo: a,
              });
            await o("WAWebCheckChatExistsOrCreate").checkChatExistsOrCreate({
              destinationChat: k,
              msgMeta: t.msgMeta,
              options: { firstIncomingMsg: E },
              chatOriginType: "createChatOnNewMsg",
            });
          }
        } else t.type;
        var I = f(
            (n == null || (c = n.callerHandles) == null
              ? void 0
              : c.has("flush")) === !0,
            l,
          ),
          T =
            (p = n == null ? void 0 : n.messageWriter) != null
              ? p
              : o("WAWebMessageProcessorCache").messageProcessorCache;
        t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
          o("WAWebHandleMessageTcToken").queueSenderTcToken(a, t.msgMeta, T);
        var D = T.addMessages(
            R.map(function (e) {
              return { msg: e };
            }),
            I.flushImmediately,
          ).then(function () {
            o(
              "WAWebWamWorkerOfflineProcessReporter",
            ).WorkerOfflineResumeReporter.updateProcessedMessageCount();
          }),
          x = R.filter(function (e) {
            return (
              e.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
              e.kind !== o("WAWebMsgType").MsgKind.PlaceholderAddon
            );
          }).map(function (e) {
            return e.id;
          });
        if (
          ((u = { msgKeys: x, written: D }),
          !o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd)
        )
          return { msgKeys: x, rendered: !1, written: D };
        if (
          (n == null || (g = n.callerHandles) == null
            ? void 0
            : g.has("ui")) === !0
        ) {
          var $ = m(R, i);
          return { msgKeys: x, rendered: $ != null, uiUpdate: $, written: D };
        }
        return {
          msgKeys: x,
          rendered: await d(R, i, D, I.awaited),
          written: D,
        };
      } catch (e) {
        var P;
        if (
          (o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "processPlaceholderMsg: msgId::",
                  ", failed with error: ",
                  "",
                ])),
              a.externalId,
              e,
            )
            .tags("messaging")
            .sendLogs("handle_msg: error storing/processing single message"),
          u == null &&
            (n == null || (P = n.callerHandles) == null
              ? void 0
              : P.has("errors")) === !0)
        )
          throw e;
        return u == null ? null : babelHelpers.extends({}, u, { rendered: !1 });
      }
    }
    async function c(e) {
      var t = e.msgInfo;
      if (
        t.category === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer ||
        !o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd
      )
        return !1;
      if (e.type === o("WAWebMsgType").MSG_TYPE.DEBUG_PLACEHOLDER)
        return p(
          o("WAWebMsgProcessingApiUtils").genDebugPlaceholderMsg(
            t,
            e.nackReason,
          ),
          t.chat,
        );
      var n = o("WAWebMsgProcessingApiUtils").generatePlaceholder(e);
      return n == null || !p(n, t.chat)
        ? !1
        : t.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST
          ? t.edit !== o("WAWebAck").EDIT_ATTR.SENDER_REVOKE &&
            t.bclParticipants != null &&
            t.bclParticipants.length > 0
          : !(await o(
              "WAWebLimitSharingAcp2HideReceivedMsgs",
            ).wouldHideMsgInAcp2RestrictedChat({
              chatWid: n.id.remote,
              messageType: t.type,
            }));
    }
    async function d(e, t, n, r) {
      r && (await n);
      var a = !1;
      return (
        await Promise.all(
          e.map(async function (e) {
            if (p(e, t)) {
              a = !0;
              var n = e.id.remote;
              await o("WAWebBackendApi").frontendSendAndReceive(
                "updateMessageUI",
                { chatId: n, msg: e },
              );
            }
          }),
        ),
        a
      );
    }
    function m(e, t) {
      var n = e.filter(function (e) {
        return p(e, t);
      });
      return n.length > 0 ? { kind: "placeholder", msgs: n } : null;
    }
    function p(e, t) {
      return (
        e.kind !== o("WAWebMsgType").MsgKind.PlaceholderAddon &&
        (!t.isStatus() || o("WAWebCurrentUser").isEmployee())
      );
    }
    async function _(e) {
      try {
        await o("WAWebDBProcessMessage").storeMessages([e], e.id.remote);
      } catch (e) {
        if (!(e instanceof o("WAWebDBProcessMessage").DuplicateMessageError))
          throw e;
      }
    }
    function f(e, t) {
      var n = o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd;
      return e
        ? { awaited: !1, flushImmediately: !1 }
        : {
            awaited: n,
            flushImmediately: o(
              "WAWebMessageQueueImpl",
            ).shouldFlushMessageImmediately(t, n),
          };
    }
    ((l.processPlaceholderMessage = u), (l.wouldRenderPlaceholder = c));
  },
  98,
);
