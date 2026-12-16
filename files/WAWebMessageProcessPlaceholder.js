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
      var l = d(a, n),
        u = null;
      try {
        var c,
          f,
          y,
          C = [];
        if (
          i.isUser() &&
          (t.placeholderType === o("WAWebHandleMsgTypes").PlaceholderType.E2E ||
            t.placeholderType ===
              o("WAWebHandleMsgTypes").PlaceholderType.FANOUT)
        ) {
          var b,
            v =
              o("WAWebUserPrefsMultiDevice").getHaveProcessedCoexAdv() === !0
                ? await o("WAWebApiDeviceList").getDeviceRecord(a.author)
                : null;
          if (
            ((a.placeholderCreatedWhenAccountIsHosted =
              (v == null ? void 0 : v.advAccountType) ===
              o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED),
            (v == null ? void 0 : v.advAccountType) ===
              o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED &&
              (a == null || (b = a.chat) == null ? void 0 : b.isUser()) === !0)
          ) {
            var S = await o(
              "WAWebBizCoexUtils",
            ).shouldCreateFallbackHostedAdvSystemMsgOnPlaceholder(
              o("WAWebWidFactory")
                .asUserWidOrThrow(a == null ? void 0 : a.author)
                .toString(),
            );
            S &&
              !o("WAWebBizCoexUtils").shouldDedupInitialHostedSystemMsg(
                o("WAWebWidFactory").asUserWidOrThrow(
                  a == null ? void 0 : a.author,
                ),
              ) &&
              (C = [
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
        var R = [];
        if (t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT) {
          var L = o("WAWebMsgProcessingApiUtils").generatePlaceholder(t);
          if (
            L == null ||
            (L.realType != null,
            a.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST
              ? (await g(L),
                a.bclParticipants != null &&
                  a.edit !== o("WAWebAck").EDIT_ATTR.SENDER_REVOKE &&
                  (R = await o("WAWebMsgProcessingApiUtils").generateBclMsgs(
                    L,
                    a.bclParticipants,
                  )))
              : (R = [L]),
            R.length === 0)
          )
            return null;
          C.length > 0 &&
            a.placeholderCreatedWhenAccountIsHosted === !0 &&
            (R = [].concat(C, R));
        } else
          R = [
            o("WAWebMsgProcessingApiUtils").genDebugPlaceholderMsg(
              a,
              t.nackReason,
            ),
          ];
        var E = R;
        if (E.length === 0) return null;
        if (t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT) {
          var k = await o(
            "WAWebLimitSharingAcp2HideReceivedMsgs",
          ).hideMsgsReceivedInAcp2RestrictedChat({
            messageType: a.type,
            msgs: E,
          });
          if (k.length === 0) return null;
        }
        if (t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT) {
          if (i.isUser()) {
            var I = E[0],
              T = o(
                "WAWebMessageDestinationChat",
              ).determineDestinationChatForIncomingMessage({
                chat: i,
                msg: I,
                msgInfo: a,
              });
            await o("WAWebCheckChatExistsOrCreate").checkChatExistsOrCreate({
              destinationChat: T,
              msgMeta: t.msgMeta,
              options: { firstIncomingMsg: I },
              chatOriginType: "createChatOnNewMsg",
            });
          }
        } else t.type;
        var D = h(
            (n == null || (c = n.callerHandles) == null
              ? void 0
              : c.has("flush")) === !0,
            l,
          ),
          x =
            (f = n == null ? void 0 : n.messageWriter) != null
              ? f
              : o("WAWebMessageProcessorCache").messageProcessorCache;
        t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
          o("WAWebHandleMessageTcToken").queueSenderTcToken(a, t.msgMeta, x);
        var $ = x
            .addMessages(
              E.map(function (e) {
                return { msg: e };
              }),
              D.flushImmediately,
            )
            .then(function () {
              o(
                "WAWebWamWorkerOfflineProcessReporter",
              ).WorkerOfflineResumeReporter.updateProcessedMessageCount();
            }),
          P = E.filter(function (e) {
            return (
              e.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
              e.kind !== o("WAWebMsgType").MsgKind.PlaceholderAddon
            );
          }).map(function (e) {
            return e.id;
          });
        if (((u = { msgKeys: P, written: $ }), m(n)))
          return { msgKeys: P, rendered: !1, written: $ };
        if (
          (n == null || (y = n.callerHandles) == null
            ? void 0
            : y.has("ui")) === !0
        ) {
          var N = _(E, i);
          return { msgKeys: P, rendered: N != null, uiUpdate: N, written: $ };
        }
        return {
          msgKeys: P,
          rendered: await p(E, i, $, D.awaited),
          written: $,
        };
      } catch (e) {
        var M;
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
            (n == null || (M = n.callerHandles) == null
              ? void 0
              : M.has("errors")) === !0)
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
        return f(
          o("WAWebMsgProcessingApiUtils").genDebugPlaceholderMsg(
            t,
            e.nackReason,
          ),
          t.chat,
        );
      var n = o("WAWebMsgProcessingApiUtils").generatePlaceholder(e);
      return n == null || !f(n, t.chat)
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
    function d(e, t) {
      return e.offline != null && (t == null ? void 0 : t.reparsing) !== !0;
    }
    function m(e) {
      return (
        !o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
        (e == null ? void 0 : e.reparsing) !== !0
      );
    }
    async function p(e, t, n, r) {
      r && (await n);
      var a = !1;
      return (
        await Promise.all(
          e.map(async function (e) {
            if (f(e, t)) {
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
    function _(e, t) {
      var n = e.filter(function (e) {
        return f(e, t);
      });
      return n.length > 0 ? { kind: "placeholder", msgs: n } : null;
    }
    function f(e, t) {
      return (
        e.kind !== o("WAWebMsgType").MsgKind.PlaceholderAddon &&
        (!t.isStatus() || o("WAWebCurrentUser").isEmployee())
      );
    }
    async function g(e) {
      try {
        await o("WAWebDBProcessMessage").storeMessages([e], e.id.remote);
      } catch (e) {
        if (!(e instanceof o("WAWebDBProcessMessage").DuplicateMessageError))
          throw e;
      }
    }
    function h(e, t) {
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
