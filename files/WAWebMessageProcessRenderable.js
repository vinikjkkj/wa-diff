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
    "WAWebMuseSharedHistoryPrivacyNoticeTriggers",
    "WAWebNoop",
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
    "WAWebWorkerOnlineMessageAdmission",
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
        o("WAWebApiFilterAndReplaceMessages").filterAndReplaceMessages(
          a,
          void 0,
          void 0,
          {
            retainOrphanRevokes:
              o("WAWebWorkerOnlineMessageAdmission")
                .workerOnlineMessageAdmission.queue != null,
          },
        )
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
          ),
          w = N[0];
        if (w != null) {
          var A = m == null ? void 0 : m.reportingTokenValidation;
          o("WAWebHandleMsgValidate").maybeStoreReportingTokenInfo({
            messageWriter: m == null ? void 0 : m.messageWriter,
            msg: w,
            reparsing: s,
            validation:
              (A == null ? void 0 : A.msgKey) === w.id.toString()
                ? A
                : await o("WAWebHandleMsgValidate").validateReportingToken(w, {
                    dropIfRejected: !1,
                  }),
          });
        }
        M == null || M();
        var F = o(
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
        for (var O = null, B = [], W = [], q = 0; q < N.length; q++) {
          var U,
            V,
            H,
            G = N[q],
            z = G.messageSecret,
            j =
              (U = (V = G.invokedBotWid) == null ? void 0 : V.isBot()) != null
                ? U
                : !1,
            K = G.botGroupParticipant,
            Q = G.id.participant,
            X = o("WAWebMsmsgMsgSecretCache").createBotGroupGossipData(
              G.botGroupParticipants,
              K,
            ),
            Y = (H = X == null ? void 0 : X.participants) != null ? H : [];
          (W.push.apply(
            W,
            Y.filter(function (e) {
              return e instanceof r("WAWebWid");
            }),
          ),
            z && j && G.isForwarded !== !0 && (O = G),
            T(G),
            G.id.remote.isGroup() &&
              X != null &&
              C(Q, X, $, s) &&
              B.push({
                groupWid: G.id.remote,
                participantWids: X.participants,
              }),
            (N[q] = await o(
              "WAWebBotSignatureVerificationPostProcessor",
            ).verifyForwardedBotMessage(G)));
        }
        if (
          (o("WAWebSyncGroupBotSupportFields")
            .maybeLazySyncGroupBotSupportFields(W, B, {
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
          O != null)
        ) {
          var J = await o(
            "WAWebBotIncomingInvokeSystemMsg",
          ).createSysMsgForIncomingBotInvoke(O);
          J && N.unshift(J);
        }
        var Z;
        if (
          (x.isUser() &&
            (Z = await o(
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
          var ee = N.filter(y);
          if (ee.length) {
            var te = await o("WAWebHandleBizBotMsgs").handleBizBotMsgs(x, ee);
            N.unshift.apply(N, te);
          }
        }
        var ne = await I(N, x);
        if (
          (ne != null && N.unshift(ne),
          r("WAWebWid").isCAPISupportAccount(x) && !x.isSupportAgentBot())
        ) {
          var re = N.some(function (e) {
            return e.shouldShowSupportAISystemMessage === !0;
          });
          re === !0 &&
            (await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
              chatId: x,
              newMsg: o("WAWebSagaSystemMsg").genSagaInitSystemMsg(x),
              handleSingleMsgOrigin: "supportSagaInit",
            }));
        }
        var oe = {
            msgInfo: t,
            messageOverwriteOption: l,
            msgs: N,
            isOffline: $,
            latestPrivacyMode: (h = Z) == null ? void 0 : h.latestPrivacyMode,
            shouldQueryContactInfo:
              (v = (S = Z) == null ? void 0 : S.shouldQueryContactInfo) != null
                ? v
                : !1,
          },
          ae = o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd,
          ie =
            (m == null || (L = m.callerHandles) == null
              ? void 0
              : L.has("flush")) === !0,
          le = D(ie, $, ae),
          se = le.flushImmediately;
        o("WAWebHandleMessageTcToken").queueSenderTcToken(
          t,
          i,
          (E = m == null ? void 0 : m.messageWriter) != null
            ? E
            : o("WAWebMessageProcessorCache").messageProcessorCache,
        );
        var ue = R(
            N,
            {
              flushedByCaller: ie,
              flushImmediately: se,
              isOfflineDeliveryEnd: ae,
            },
            m == null ? void 0 : m.messageWriter,
          ),
          ce = ue.msgWritePromise,
          de = ue.uiNotified,
          me = ue.written;
        ((g = { written: me }),
          ce.then(function () {
            return o(
              "WAWebLimitSharingProtoUtils",
            ).applyLimitSharingHeldForStoredMsgs(N);
          }),
          ce.then(function () {
            return o(
              "WAWebDisableAnsweredFormButton",
            ).disableFormsAnsweredOnOtherDevices(N);
          }),
          me.then(function () {
            return o(
              "WAWebMuseSharedHistoryPrivacyNoticeTriggers",
            ).insertMuseSharedHistoryPrivacyNotices(N);
          }, r("WAWebNoop")));
        var pe = Promise.resolve();
        try {
          if (
            (N.forEach(function (e) {
              return void o(
                "WAWebGroupHistoryNoticeHandler",
              ).maybeHandleGroupHistoryNotice(e);
            }),
            o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd || s)
          ) {
            var _e;
            if (
              (F == null || F(),
              (m == null || (_e = m.callerHandles) == null
                ? void 0
                : _e.has("ui")) === !0)
            )
              return {
                uiUpdate: { kind: "renderable", params: oe },
                written: me,
              };
            le.awaited &&
              (o("WAWebOfflineResumeCounters").maybeLogAwaitUnflushedMsgWrite(
                !se,
                o("WAWebMessageQueueImpl").getMessageQueueImpl(),
              ),
              await ce);
            var fe = o(
                "WAWebMessagePostprocessRenderable",
              ).postprocessRenderableMessages(oe),
              ge = o(
                "WAWebCoexV2MessageAckProjection",
              ).reconcileCoexV2ReceiptAcksAfterMessagePersisted(N, ce, fe, {
                deferUntilMessagePersisted: le.deferReceiptReconciliation,
              });
            return $ &&
              o("WAWebOfflineHandler").OfflineMessageHandler.getResumeType() ===
                o("WAWebOfflineResumeTypes").ResumeType.NonBlocking
              ? ((pe = Promise.all([fe, ge]).catch(function (e) {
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
              : (await Promise.all([fe, ge]), g);
          }
          await o(
            "WAWebCoexV2MessageAckProjection",
          ).reconcileCoexV2ReceiptAcksAfterMessagePersisted(N, ce, null, {
            deferUntilMessagePersisted: $ || ie,
          });
        } finally {
          pe.then(function () {
            return de.resolve(void 0);
          });
        }
      } catch (e) {
        var he;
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
            (m == null || (he = m.callerHandles) == null
              ? void 0
              : he.has("errors")) === !0)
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
