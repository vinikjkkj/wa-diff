__d(
  "WAWebMessageProcessRenderable",
  [
    "WALogger",
    "WAResolvable",
    "WAWebABProps",
    "WAWebApiChatCommon",
    "WAWebApiFilterAndReplaceMessages",
    "WAWebBackendEventBus",
    "WAWebBotBaseGating",
    "WAWebBotGroupGatingUtils",
    "WAWebBotIncomingInvokeSystemMsg",
    "WAWebBotSignatureVerificationPostProcessor",
    "WAWebCoexV2MessageAckProjection",
    "WAWebContactSystemMsg",
    "WAWebCurrentUser",
    "WAWebDisableAnsweredFormButton",
    "WAWebGetPrivacyModeWhenSent",
    "WAWebGroupHistoryNoticeHandler",
    "WAWebHandleBizBotMsgs",
    "WAWebHandleMessageTcToken",
    "WAWebHandleMsgProcessUtils",
    "WAWebHandleMsgTypes",
    "WAWebHandleMsgValidate",
    "WAWebHandlePrivacyModeChange",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingProtoUtils",
    "WAWebMaybeUpdateMessageThreadDetails",
    "WAWebMessageAssociation.flow",
    "WAWebMessagePostprocessRenderable",
    "WAWebMessageProcessDBPipeline",
    "WAWebMessageProcessorCache",
    "WAWebMessageQueueImpl",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebMsmsgMsgSecretCache",
    "WAWebOfflineHandler",
    "WAWebOfflineResumeCounters",
    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
    "WAWebOfflineResumeTypes",
    "WAWebPreProcessOrderEphemeralExemption",
    "WAWebProtobufsProtocol.pb",
    "WAWebSagaSystemMsg",
    "WAWebStatusDBMessageInfo",
    "WAWebSyncGroupBotSupportFields",
    "WAWebWamEnumPlaceholderPopulationType",
    "WAWebWid",
    "cr:37261",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = (e = n("cr:37261")) != null ? e : {},
      f = _.opusProcessChat;
    function g(e, t) {
      var n = r("WAWebMsgKey").from({
        fromMe: e.fromMe,
        id: e.id,
        participant: e.participant,
        remote: t,
      });
      return (
        o("WAWebCurrentUser").isEmployee() &&
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "processRenderableMessagesForLid: override msgKey: ",
                " --> ",
                "",
              ])),
            e.toString(),
            n.toString(),
          ),
        n
      );
    }
    function h(e) {
      var t = e.chat,
        n = e.messages,
        r = e.preMatChat;
      return r == null || !t.isRegularUser()
        ? n
        : n.map(function (e) {
            return o("WAWebMessageAssociation.flow").isAssociatedMsg(e)
              ? babelHelpers.extends({}, e, {
                  parentMsgKey: g(e.parentMsgKey, t),
                })
              : e;
          });
    }
    function y(e) {
      return (
        !!e.bizBotType &&
        !o("WAWebMsgGetters").getIsCAPISupport(e) &&
        !o("WAWebMsgGetters").getIsCoexV2Relay(e)
      );
    }
    function C(e, t, n, r) {
      return (
        n === void 0 && (n = !1),
        r === void 0 && (r = !1),
        !n &&
          !r &&
          e != null &&
          o("WAWebBotGroupGatingUtils").isGroupBotParticipantEnabled(e) &&
          (t == null ? void 0 : t.isLegacySingular) === !1 &&
          o("WAWebMsmsgMsgSecretCache").getBotGroupParticipantForResponse(
            t,
            e,
            !0,
          ) != null
      );
    }
    async function b(e, t, n, r) {
      var a = h({ chat: t.chat, messages: e, preMatChat: t.preMatChat }),
        i = await o("WAWebGetPrivacyModeWhenSent").getPrivacyModeWhenSent(t, n),
        l = k(r);
      (l != null &&
        (a = a.map(function (e) {
          return babelHelpers.extends({}, e, { placeholderPopulationType: l });
        })),
        (a =
          i == null
            ? a
            : a.map(function (e) {
                return babelHelpers.extends({}, e, { privacyModeWhenSent: i });
              })));
      var s = t.addressingMode;
      a =
        s == null
          ? a
          : a.map(function (e) {
              return babelHelpers.extends({}, e, { groupAddressingMode: s });
            });
      var u = n.decisionId,
        c = n.deliveryContextSourceType,
        d = n.sourceType,
        m = n.decisionSources;
      return (
        (u != null || c != null || d != null || m != null) &&
          (a = a.map(function (e) {
            return babelHelpers.extends({}, e, {
              deliveryContextSourceType: c,
              decisionId: u,
              sourceType: d,
              decisionSources: m,
            });
          })),
        (a = await o(
          "WAWebPreProcessOrderEphemeralExemption",
        ).preProcessOrderEphemeralExemption(a)),
        (a = a.map(function (e) {
          var t = v(e);
          return t != null
            ? babelHelpers.extends({}, e, { invokedBotWid: t })
            : e;
        })),
        (a = await o(
          "WAWebMaybeUpdateMessageThreadDetails",
        ).maybeUpdateMessageThreadDetails(a)),
        o("WAWebApiFilterAndReplaceMessages").filterAndReplaceMessages(a)
      );
    }
    function v(e) {
      var t;
      return e.messageSecret != null
        ? (t = e.mentionedJidList) == null
          ? void 0
          : t.find(function (e) {
              return e && r("WAWebWid").isWid(e) && e.isBot();
            })
        : null;
    }
    async function S(e, t, n, a, i, l, s, m) {
      var p = await o(
          "WAWebHandleMsgProcessUtils",
        ).withoutProcessedBrazilPaymentStateUpdate({
          messageWriter: m == null ? void 0 : m.messageWriter,
          msgs: e,
          msgInfo: t,
          msgMeta: i,
          reparsing: s,
        }),
        _ = p.msgs,
        f = p.staged;
      if (_.length === 0) return f;
      var g = null;
      try {
        var h,
          v,
          S,
          L,
          E,
          k = o(
            "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
          ).msgProcessReporter.startMarker(
            o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible")
              .msgProcessReporter.stage.PreProcessing,
          ),
          x = t.chat,
          $ = t.offline != null && !s,
          P = await b(_, t, a, l),
          N = P.newMsgs;
        k == null || k();
        var M = o(
          "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
        ).msgProcessReporter.startMarker(
          o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible")
            .msgProcessReporter.stage.ProcessReportingTokenInfo,
        );
        (await o("WAWebHandleMsgValidate").validateAndProcessReportingTokenInfo(
          {
            messageWriter: m == null ? void 0 : m.messageWriter,
            renderableMsgs: N,
            reparsing: s,
            validation: m == null ? void 0 : m.reportingTokenValidation,
          },
        ),
          M == null || M());
        var w = o(
          "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
        ).msgProcessReporter.startMarker(
          o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible")
            .msgProcessReporter.stage.Processing,
        );
        N.forEach(function (e) {
          e.id.fromMe &&
            o("WAWebMsgGetters").getIsStatus(e) &&
            o("WAWebStatusDBMessageInfo").updatePeerStatusReceiptInfo(
              e.id,
              $,
              t.statusSetting,
            );
        });
        for (var A = null, F = [], O = [], B = 0; B < N.length; B++) {
          var W,
            q,
            U,
            V = N[B],
            H = V.messageSecret,
            G =
              (W = (q = V.invokedBotWid) == null ? void 0 : q.isBot()) != null
                ? W
                : !1,
            z = V.botGroupParticipant,
            j = V.id.participant,
            K = o("WAWebMsmsgMsgSecretCache").createBotGroupGossipData(
              V.botGroupParticipants,
              z,
            ),
            Q = (U = K == null ? void 0 : K.participants) != null ? U : [];
          (O.push.apply(
            O,
            Q.filter(function (e) {
              return e instanceof r("WAWebWid");
            }),
          ),
            H && G && V.isForwarded !== !0 && (A = V),
            T(V),
            V.id.remote.isGroup() &&
              K != null &&
              C(j, K, $, s) &&
              F.push({
                groupWid: V.id.remote,
                participantWids: K.participants,
              }),
            (N[B] = await o(
              "WAWebBotSignatureVerificationPostProcessor",
            ).verifyForwardedBotMessage(V)));
        }
        if (
          (o("WAWebSyncGroupBotSupportFields")
            .maybeLazySyncGroupBotSupportFields(O, F, {
              sourceGroupWid: x.isGroup() ? x : void 0,
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "processRenderableMessage: failed to refresh group agent profiles",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("handle-msg-refresh-group-agent-profiles-error");
            }),
          A != null)
        ) {
          var X = await o(
            "WAWebBotIncomingInvokeSystemMsg",
          ).createSysMsgForIncomingBotInvoke(A);
          X && N.unshift(X);
        }
        var Y;
        if (
          (x.isUser() &&
            (Y = await o(
              "WAWebHandlePrivacyModeChange",
            ).handlePrivacyModeChangeAndCreateChat({
              msgs: N,
              chatWid: x,
              bizInfo: a,
              msgMeta: i,
              msgInfo: t,
            })),
          o("WAWebBotBaseGating").isBotEnabled())
        ) {
          var J = N.filter(y);
          if (J.length) {
            var Z = await o("WAWebHandleBizBotMsgs").handleBizBotMsgs(x, J);
            N.unshift.apply(N, Z);
          }
        }
        var ee = await I(N, x);
        if (
          (ee != null && N.unshift(ee),
          r("WAWebWid").isCAPISupportAccount(x) && !x.isSupportAgentBot())
        ) {
          var te = N.some(function (e) {
            return e.shouldShowSupportAISystemMessage === !0;
          });
          te === !0 &&
            (await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
              chatId: x,
              newMsg: o("WAWebSagaSystemMsg").genSagaInitSystemMsg(x),
              handleSingleMsgOrigin: "supportSagaInit",
            }));
        }
        var ne = {
            msgInfo: t,
            messageOverwriteOption: l,
            msgs: N,
            isOffline: $,
            latestPrivacyMode: (h = Y) == null ? void 0 : h.latestPrivacyMode,
            shouldQueryContactInfo:
              (v = (S = Y) == null ? void 0 : S.shouldQueryContactInfo) != null
                ? v
                : !1,
          },
          re = o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd,
          oe =
            (m == null || (L = m.callerHandles) == null
              ? void 0
              : L.has("flush")) === !0,
          ae = D(oe, $, re),
          ie = ae.flushImmediately;
        o("WAWebHandleMessageTcToken").queueSenderTcToken(
          t,
          i,
          (E = m == null ? void 0 : m.messageWriter) != null
            ? E
            : o("WAWebMessageProcessorCache").messageProcessorCache,
        );
        var le = R(
            N,
            {
              flushedByCaller: oe,
              flushImmediately: ie,
              isOfflineDeliveryEnd: re,
            },
            m == null ? void 0 : m.messageWriter,
          ),
          se = le.msgWritePromise,
          ue = le.uiNotified,
          ce = le.written;
        ((g = { written: ce }),
          se.then(function () {
            return o(
              "WAWebLimitSharingProtoUtils",
            ).applyLimitSharingHeldForStoredMsgs(N);
          }),
          se.then(function () {
            return o(
              "WAWebDisableAnsweredFormButton",
            ).disableFormsAnsweredOnOtherDevices(N);
          }));
        var de = Promise.resolve();
        try {
          if (
            (N.forEach(function (e) {
              return void o(
                "WAWebGroupHistoryNoticeHandler",
              ).maybeHandleGroupHistoryNotice(e);
            }),
            o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd || s)
          ) {
            var me;
            if (
              (w == null || w(),
              (m == null || (me = m.callerHandles) == null
                ? void 0
                : me.has("ui")) === !0)
            )
              return {
                uiUpdate: { kind: "renderable", params: ne },
                written: ce,
              };
            ae.awaited &&
              (o("WAWebOfflineResumeCounters").maybeLogAwaitUnflushedMsgWrite(
                !ie,
                o("WAWebMessageQueueImpl").getMessageQueueImpl(),
              ),
              await se);
            var pe = o(
                "WAWebMessagePostprocessRenderable",
              ).postprocessRenderableMessages(ne),
              _e = o(
                "WAWebCoexV2MessageAckProjection",
              ).reconcileCoexV2ReceiptAcksAfterMessagePersisted(N, se, pe, {
                deferUntilMessagePersisted: ae.deferReceiptReconciliation,
              });
            return $ &&
              o("WAWebOfflineHandler").OfflineMessageHandler.getResumeType() ===
                o("WAWebOfflineResumeTypes").ResumeType.NonBlocking
              ? ((de = Promise.all([pe, _e]).catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "processRenderableMessage: non-blocking message processing failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .tags("messaging")
                    .sendLogs(
                      "handle_msg: error storing/processing single message",
                    );
                })),
                g)
              : (await Promise.all([pe, _e]), g);
          }
          await o(
            "WAWebCoexV2MessageAckProjection",
          ).reconcileCoexV2ReceiptAcksAfterMessagePersisted(N, se, null, {
            deferUntilMessagePersisted: $ || oe,
          });
        } finally {
          de.then(function () {
            return ue.resolve(void 0);
          });
        }
      } catch (e) {
        var fe;
        if (
          (o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "processRenderableMessage: msgId:",
                  ", failed with error: ",
                  "",
                ])),
              t.externalId,
              e,
            )
            .tags("messaging")
            .sendLogs("handle_msg: error storing/processing single message"),
          g == null &&
            (m == null || (fe = m.callerHandles) == null
              ? void 0
              : fe.has("errors")) === !0)
        )
          throw e;
      }
      return g;
    }
    function R(e, t, n) {
      var r = new (o("WAResolvable").Resolvable)(),
        a = o("WAWebMessageProcessDBPipeline").processMsgDataDBPipeline(
          L(e, r, t),
          n,
        ),
        i = a.done,
        l = a.written;
      return { msgWritePromise: i, uiNotified: r, written: l };
    }
    function L(e, t, n) {
      var r = n.flushedByCaller,
        o = n.flushImmediately,
        a = n.isOfflineDeliveryEnd;
      return o
        ? { flushImmediatly: !0, msgData: e, uiNotified: t }
        : r
          ? { flushImmediatly: !1, callerReplaysOrphans: !0, msgData: e }
          : {
              flushImmediatly: !1,
              callerReplaysOrphans: !1,
              msgData: e,
              uiNotified: t,
              offlineDeliveryEnded: a,
            };
    }
    function E(e, t) {
      return e ? "reparsing" : t ? "offline" : "online";
    }
    function k(e) {
      return e ===
        o("WAWebHandleMsgTypes").MessageOverwriteOption.NO_OVERWRITE ||
        e === o("WAWebHandleMsgTypes").MessageOverwriteOption.FUTURE_PROOF ||
        e === o("WAWebHandleMsgTypes").MessageOverwriteOption.VOIP_CALL_LOG
        ? null
        : e === o("WAWebHandleMsgTypes").MessageOverwriteOption.RETRY
          ? o("WAWebWamEnumPlaceholderPopulationType")
              .PLACEHOLDER_POPULATION_TYPE.RETRY
          : e === o("WAWebHandleMsgTypes").MessageOverwriteOption.PEER_RETRY
            ? o("WAWebWamEnumPlaceholderPopulationType")
                .PLACEHOLDER_POPULATION_TYPE.PEER_MESSAGE
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    async function I(e, t) {
      if (!o("WAWebLimitSharingGatingUtils").isOpusFlagOn() || f == null)
        return null;
      var n = o("WAWebABProps").getABPropConfigValue("opus_t");
      if (n == null) return null;
      var r = e.some(function (e) {
        return (
          e.t != null &&
          e.t >= n &&
          !(
            e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
            (e.subtype === "sender_revoke" || e.subtype === "admin_revoke")
          )
        );
      });
      if (!r) return null;
      try {
        var a,
          i = await o("WAWebApiChatCommon").getChatRecord(t);
        return (i == null || (a = i.limitSharing) == null
          ? void 0
          : a.sharingLimited) !== !0
          ? null
          : (await f(t.toString(), {
              skipSystemMessage: !0,
              skipSharingLimitedCheck: !0,
            }),
            babelHelpers.extends(
              {},
              o("WAWebContactSystemMsg").genLimitSharingUpdateSystemMsg(t, {
                sharingLimited: !1,
                trigger: o("WAWebProtobufsProtocol.pb").LimitSharing$Trigger
                  .UNKNOWN,
              }),
              { t: n },
            ));
      } catch (e) {
        return (
          e instanceof Error
            ? o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[opus] incoming msg fallback failed",
                    ])),
                )
                .catching(e)
                .sendLogs("opus-incoming-fail")
            : o("WALogger")
                .ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[opus] incoming msg fallback failed",
                    ])),
                )
                .sendLogs("opus-incoming-fail"),
          null
        );
      }
    }
    function T(e) {
      var t,
        n = e.messageSecret,
        r = v(e) != null,
        a = o("WAWebMsmsgMsgSecretCache").createBotGroupGossipData(
          e.botGroupParticipants,
          e.botGroupParticipant,
        ),
        i = o("WAWebBotGroupGatingUtils").isGroupBotMessage({
          authorWid: e.id.participant,
          botGroupParticipant: e.botGroupParticipant,
          chatWid: e.id.remote,
          isBotInvoke: r,
        }),
        l = !!(n && (t = e.id.remote) != null && t.isBot());
      (n &&
        (l || r || i) &&
        e.isForwarded !== !0 &&
        o(
          "WAWebMsmsgMsgSecretCache",
        ).msmsgMsgSecretCache.addMsmsgMsgSecretToCache(e.id.toString(), n, e.t),
        i &&
          a != null &&
          o(
            "WAWebMsmsgMsgSecretCache",
          ).msmsgBotGroupGossipDataCache.addMsmsgBotGroupGossipDataToCache(
            e.id.toString(),
            a.participants,
            a.isLegacySingular,
          ));
    }
    function D(e, t, n) {
      return e
        ? { awaited: !1, deferReceiptReconciliation: !0, flushImmediately: !1 }
        : {
            awaited: n,
            deferReceiptReconciliation: t && !n,
            flushImmediately: o(
              "WAWebMessageQueueImpl",
            ).shouldFlushMessageImmediately(t, n),
          };
    }
    ((l.overrideParentKeyForAssociations = h),
      (l.isBizBotDisclosureMsg = y),
      (l.shouldCollectGroupAgentRosterGossip = C),
      (l.processRenderableMessages = S),
      (l.maybeCreateOpusSystemMsg = I),
      (l.cacheMsmsgDecryptData = T));
  },
  98,
);
