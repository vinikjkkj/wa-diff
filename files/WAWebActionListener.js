__d(
  "WAWebActionListener",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAAbortError",
    "WALogger",
    "WAPromiseDelays",
    "WAWebABProps",
    "WAWebAIAgentAIReplyUtils",
    "WAWebActionListenerHelpers",
    "WAWebActionToast.react",
    "WAWebAddToFavoritesAction",
    "WAWebAiChatActionLogger",
    "WAWebAiResponseUserJourneyMenuActionLogger",
    "WAWebBizAiAgentStatusUtils",
    "WAWebBizAiRepliesControlPopup.react",
    "WAWebBizChatAssignmentAiRepliesModal.react",
    "WAWebBizChatAssignmentModal.react",
    "WAWebBizMerchantDetailsEntityTypePopup.react",
    "WAWebBusinessMuteWamEvent",
    "WAWebBusinessUnmuteWamEvent",
    "WAWebChatAssignmentLogEvents.flow",
    "WAWebChatAssignmentUtils",
    "WAWebChatEphemerality",
    "WAWebChatGetters",
    "WAWebChatMuteLogger",
    "WAWebChatSendMessages",
    "WAWebClearChatPopup.react",
    "WAWebClearSelectedChatsPopupLoadable",
    "WAWebCmd",
    "WAWebCommandPalette.react",
    "WAWebConfirmPopup.react",
    "WAWebCountrySelectorPopup.react",
    "WAWebDeleteChatDialogV2.react",
    "WAWebDeleteSelectedChatsPopup.react",
    "WAWebDrawerManager",
    "WAWebEventInfoFlowLoadable",
    "WAWebFbtCommon",
    "WAWebGroupsV4InviteFlowLoadable",
    "WAWebHeaderInfoPanelActions",
    "WAWebKeyboardTabUtils",
    "WAWebLazyLoadedRetriable",
    "WAWebMMUserControlsLogger",
    "WAWebMarketingMessagesUserFeedbackGatingUtils",
    "WAWebMessageAssociationUIUtils",
    "WAWebMiscErrors",
    "WAWebMmSignalSharingLoggingEvents",
    "WAWebModalManager",
    "WAWebMsgActionCapability",
    "WAWebMsgGetters",
    "WAWebMsgModelUtils",
    "WAWebMsgType",
    "WAWebMuteCollection",
    "WAWebMuteExpirations",
    "WAWebMutePopup.react",
    "WAWebNewsletterRevokeMsgAction",
    "WAWebNoop",
    "WAWebProductCatalogProductImageViewFlowLoadable",
    "WAWebQbmThreadLevelActionLogEventLazy",
    "WAWebQplFlowWrapper",
    "WAWebRemoveFromFavoritesAction",
    "WAWebSendMsgResultAction",
    "WAWebSendProductModalLoadable",
    "WAWebSetArchiveChatAction",
    "WAWebSetPinChatAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebUpdateUnreadChatAction",
    "WAWebUserPrefsGeneral",
    "WAWebWamChatPSALogger",
    "WAWebWamEnumChatActionType",
    "WAWebWamEnumMmUserControlsAction",
    "WAWebWamEnumMmUserControlsEntryPoint",
    "WAWebWamEnumMuteEntryPoint",
    "WAWebWamEnumProfileEntryPoint",
    "WDSDialogBridge",
    "WDSIconIcNotificationsOff.react",
    "WDSToast.react",
    "countWhere",
    "err",
    "getErrorSafe",
    "gkx",
    "isStringNullOrEmpty",
    "qpl",
    "react",
    "useWAWebBotActionListeners",
    "useWAWebCommunityActionListeners",
    "useWAWebCustomerManagerActionListeners",
    "useWAWebListener",
    "useWAWebNewsletterActionListeners",
    "useWAWebUIM",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p,
      _ = p || (p = o("react")),
      f = r("qpl")._(701183376, "3423"),
      g = new Map([
        [
          o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT.CONTACT_INFO,
          o("WAWebWamEnumMmUserControlsEntryPoint").MM_USER_CONTROLS_ENTRY_POINT
            .BUSINESS_PROFILE,
        ],
        [
          o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT.CONVERSATION_SCREEN,
          o("WAWebWamEnumMmUserControlsEntryPoint").MM_USER_CONTROLS_ENTRY_POINT
            .BOTTOM_SHEET,
        ],
      ]);
    function h(e) {
      var t = e.chat,
        n = e.muteEntryPoint,
        r = e.shouldMute,
        a = g.get(n);
      if (a != null) {
        var i = t.contact;
        if (i != null) {
          var l = o(
            "WAWebMarketingMessagesUserFeedbackGatingUtils",
          ).isMMUserControlsEligible({
            id: i.id,
            isEverOptedOutOfMarketingMessages:
              i.isEverOptedOutOfMarketingMessages,
            isMarketingMessageThread: i.isMarketingMessageThread,
          });
          !l ||
            !o(
              "WAWebMarketingMessagesUserFeedbackGatingUtils",
            ).isSimplifiedManageMessagesLoggingSymmetryEnabled() ||
            o(
              "WAWebMMUserControlsLogger",
            ).logMarketingMessageUserControlsJourney({
              action: r
                ? o("WAWebWamEnumMmUserControlsAction").MM_USER_CONTROLS_ACTION
                    .MUTE
                : o("WAWebWamEnumMmUserControlsAction").MM_USER_CONTROLS_ACTION
                    .UNMUTE,
              entryPoint: a,
              isSuccess: !0,
            });
        }
      }
    }
    function y(t) {
      var n,
        a,
        i = t.activeNavBarItem,
        l = t.updateActiveNavBarItem,
        c = r("useWAWebUIM")(),
        d = o("WDSToast.react").useWDSToast(),
        m = d.showToast,
        p = function (t) {
          var e = t.onSend,
            n = t.product;
          o("WAWebModalManager").ModalManager.open(
            _.jsx(o("WAWebSendProductModalLoadable").SendProductModalLoadable, {
              product: n,
              onSend: e,
            }),
            { transition: "modal-flow", uim: c },
          );
        },
        g = function (t, n) {
          o("WAWebModalManager").ModalManager.openMedia(
            _.jsx(
              o("WAWebProductCatalogProductImageViewFlowLoadable")
                .ProductCatalogProductImageViewFlowLoadable,
              {
                activeProductImage: t.activeProductImage,
                productImageCollection: t.productImageCollection,
                getZoomNode: t.getZoomNode,
                product: t.product,
                sessionId: n,
              },
            ),
            { transition: "media-viewer", uim: c },
          );
        },
        y = function (t, n, r, a, i) {
          o("WAWebModalManager").ModalManager.open(
            _.jsx(
              o("WAWebGroupsV4InviteFlowLoadable").GroupsV4InviteFlowLoadable,
              {
                participantNeedInvite: t,
                groupGid: n,
                subject: r,
                groupDesc: a,
                onFinish: i,
              },
            ),
          );
        },
        v = function (t) {
          o("WAWebHeaderInfoPanelActions").openInfoPanel({
            chat: t,
            profileEntryPoint: o("WAWebWamEnumProfileEntryPoint")
              .PROFILE_ENTRY_POINT.NOTIFICATION_BLOCK_ACTION,
            uim: c,
          });
        },
        S = function (t, n, a, i, l, u, d) {
          if ((i === void 0 && (i = !0), l === void 0 && (l = !0), n)) {
            var e = function (n, r, i) {
              var e = C(d),
                s =
                  i === 1
                    ? o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT
                        .CHAT_LIST_SCREEN
                    : i === 2
                      ? o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT
                          .CONTACT_INFO
                      : o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT
                          .CONVERSATION_SCREEN,
                u = r === 1 / 0 ? -1 : r;
              (o("WAWebChatGetters").getIsPSA(t) && a !== 0
                ? o("WAWebWamChatPSALogger").logChatPSAMute(s, u)
                : !o("WAWebChatGetters").getIsPSA(t) &&
                  !o("WAWebChatGetters").getIsNewsletter(t) &&
                  o("WAWebChatMuteLogger").logChatMute(t, s, u),
                t.pendingAction++);
              var c = t.mute
                .mute({ expiration: n, sendDevice: !0, showToast: l })
                .finally(function () {
                  t.pendingAction--;
                });
              ((t.isBusinessGroup() || t.contact.isBusiness) &&
                new (o(
                  "WAWebBusinessMuteWamEvent",
                ).BusinessMuteWamEvent)().commit(),
                o(
                  "WAWebMmSignalSharingLoggingEvents",
                ).logMmSignalSharingUserMuteEvent({ chat: t }),
                h({ chat: t, muteEntryPoint: s, shouldMute: !0 }),
                b({
                  chat: t,
                  mutePromise: c,
                  muteWamEntryPoint: s,
                  settleQbmAttribution: e,
                }));
            };
            if (u != null)
              (o("WAWebUserPrefsGeneral").setLastChatMuteDuration(u),
                e(o("WAWebMuteExpirations").calculateMuteExpiration(u), u, a));
            else if (i) {
              var m = s._(/*BTDS*/ "");
              o("WAWebModalManager").ModalManager.open(
                _.jsx(r("WAWebMutePopup.react"), {
                  title: m,
                  mute: t.mute,
                  onMute: e,
                  entryPoint: a,
                  children: s._(/*BTDS*/ ""),
                }),
                { transition: "modal", uim: c },
              );
            } else {
              var p = Number.POSITIVE_INFINITY,
                f = o("WAWebMuteExpirations").calculateMuteExpiration(p);
              e(f, p, a != null ? a : 0);
            }
          } else {
            (t.pendingAction++,
              t.mute
                .unmute({ sendDevice: !0, showToast: l })
                .finally(function () {
                  t.pendingAction--;
                }));
            var g =
              a === 1
                ? o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT
                    .CHAT_LIST_SCREEN
                : a === 2
                  ? o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT
                      .CONTACT_INFO
                  : o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT
                      .CONVERSATION_SCREEN;
            (o("WAWebChatGetters").getIsPSA(t) && a !== 0
              ? o("WAWebWamChatPSALogger").logChatPSAUnmute(g)
              : !o("WAWebChatGetters").getIsPSA(t) &&
                !o("WAWebChatGetters").getIsNewsletter(t) &&
                o("WAWebChatMuteLogger").logChatUnmute(t, g),
              (t.isBusinessGroup() || t.contact.isBusiness) &&
                new (o(
                  "WAWebBusinessUnmuteWamEvent",
                ).BusinessUnmuteWamEvent)().commit(),
              h({ chat: t, muteEntryPoint: g, shouldMute: !1 }),
              o(
                "WAWebQbmThreadLevelActionLogEventLazy",
              ).logQbmThreadLevelAction({
                chat: t,
                threadActionEntryPoint: o(
                  "WAWebQbmThreadLevelActionLogEventLazy",
                ).threadActionEntryPointFromMuteEntryPoint(g),
                threadLevelAction: "UNMUTE",
              }));
          }
        },
        R = function (t, n, a) {
          if (t) {
            var e = s._(/*BTDS*/ "", [s._plural(t.length)]);
            if (n) {
              var i = function (n, r, i) {
                (t.forEach(function (e) {
                  (o(
                    "WAWebQbmThreadLevelActionLogEventLazy",
                  ).logBulkThreadAction(e, "MUTE"),
                    e.pendingAction++,
                    e.mute
                      .mute({
                        expiration: n,
                        sendDevice: !0,
                        fromMultiselect: !0,
                      })
                      .finally(function () {
                        e.pendingAction--;
                      }));
                }),
                  a());
              };
              o("WAWebModalManager").ModalManager.open(
                _.jsx(r("WAWebMutePopup.react"), {
                  title: e,
                  mute: t[0].mute,
                  onMute: i,
                }),
                { transition: "modal", uim: c },
              );
            } else
              (t.forEach(function (e) {
                (o("WAWebQbmThreadLevelActionLogEventLazy").logBulkThreadAction(
                  e,
                  "UNMUTE",
                ),
                  e.pendingAction++,
                  e.mute
                    .unmute({ sendDevice: !0, fromMultiselect: !0 })
                    .finally(function () {
                      e.pendingAction--;
                    }));
              }),
                a());
          }
        },
        L = function (t, n, r, o) {
          return S(t, n, 0, r, o);
        },
        E = function (t, n, r) {
          var e = o("WAWebMuteExpirations").calculateMuteExpiration(n);
          (o("WAWebUserPrefsGeneral").setLastChatMuteDuration(n),
            t.pendingAction++,
            t.mute.mute({ expiration: e, sendDevice: !0 }).finally(function () {
              t.pendingAction--;
            }),
            (t.isBusinessGroup() || t.contact.isBusiness) &&
              new (o(
                "WAWebBusinessMuteWamEvent",
              ).BusinessMuteWamEvent)().commit(),
            o(
              "WAWebMmSignalSharingLoggingEvents",
            ).logMmSignalSharingUserMuteEvent({ chat: t }),
            h({ chat: t, muteEntryPoint: r, shouldMute: !0 }),
            o("WAWebQbmThreadLevelActionLogEventLazy").logQbmThreadLevelAction({
              chat: t,
              threadActionEntryPoint: o(
                "WAWebQbmThreadLevelActionLogEventLazy",
              ).threadActionEntryPointFromMuteEntryPoint(r),
              threadLevelAction: "MUTE",
            }));
        },
        k = function (t) {
          var e = o("WAWebABProps").getABPropConfigValue(
            "wa_web_enable_granular_notifications",
          );
          e ||
            (o(
              "WAWebMuteCollection",
            ).MuteCollection.setGlobalNotificationReactionsEnabled(t),
            o(
              "WAWebMuteCollection",
            ).MuteCollection.setGlobalGroupNotificationReactionsEnabled(t),
            o(
              "WAWebMuteCollection",
            ).MuteCollection.setGlobalStatusNotificationReactionsEnabled(t));
        },
        I = function (t, n, a) {
          a === void 0 && (a = !1);
          var e = s._(/*BTDS*/ ""),
            i = s._(/*BTDS*/ ""),
            l = s._(/*BTDS*/ "");
          if (n) {
            var u = function (n, a) {
              (t.mute({ expiration: n }),
                k(!1),
                m({
                  testid: "toast-body",
                  align: "start",
                  type: "default",
                  Icon: r("WDSIconIcNotificationsOff.react"),
                  message: o(
                    "WAWebActionListenerHelpers",
                  ).getMuteAllDurationLabel(a),
                  dedupId: o("WAWebToast.react").genId(),
                }));
            };
            o("WAWebModalManager").ModalManager.open(
              _.jsx(r("WAWebMutePopup.react"), {
                mute: t,
                title: e,
                onMute: u,
              }),
              { transition: "modal", uim: c },
            );
          } else {
            if (a) {
              (t.unmute(), k(!0));
              return;
            }
            var d = function () {
              (t.unmute(),
                k(!0),
                o("WAWebModalManager").ModalManager.close(),
                o("WAWebToastManager").ToastManager.open(
                  _.jsx(o("WAWebToast.react").Toast, {
                    msg: i,
                    id: o("WAWebToast.react").genId(),
                  }),
                ));
            };
            o("WAWebModalManager").ModalManager.open(
              _.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
                onOK: d,
                okText: s._(/*BTDS*/ ""),
                onCancel: o("WAWebModalManager").closeModalManager,
                cancelText: r("WAWebFbtCommon")("Cancel"),
                children: l,
              }),
            );
          }
        },
        T = function (t, n) {
          var e = n.entryPoint,
            a = n.loggingParams,
            i = function (r) {
              if (
                (o("WAWebAiChatActionLogger").logAiChatListAction(
                  t.id,
                  o("WAWebWamEnumChatActionType").CHAT_ACTION_TYPE.DELETE,
                  a,
                ),
                t.pendingAction++,
                o("WAWebChatGetters").getIsPSA(t) && e !== 0)
              ) {
                var n = t.msgs.last();
                o("WAWebWamChatPSALogger").logChatPSARemove(n, 6, e);
              }
              (o(
                "WAWebQbmThreadLevelActionLogEventLazy",
              ).logQbmThreadLevelAction({
                chat: t,
                threadActionEntryPoint: o(
                  "WAWebQbmThreadLevelActionLogEventLazy",
                ).threadActionEntryPointFromPsaRemoveEntryPoint(e),
                threadLevelAction: "DELETE",
              }),
                r.finally(function () {
                  t.pendingAction--;
                }));
            };
          o("WDSDialogBridge").openWDSDialog(
            _.jsx(r("WAWebDeleteChatDialogV2.react"), {
              chatId: t.id,
              onDeleteOrExit: i,
            }),
          );
        },
        D = function (t) {
          T(t, { entryPoint: 0 });
        },
        x = function (t, n) {
          (t.pendingAction++,
            o("WAWebSetPinChatAction")
              .setPin(t, n)
              .catch(r("WAWebNoop"))
              .finally(function () {
                t.pendingAction--;
              }));
        },
        $ = function (t, n, a) {
          (t.pendingAction++,
            n
              ? o("WAWebAddToFavoritesAction")
                  .addToFavoritesAction([t.id], { entryPoint: a })
                  .catch(r("WAWebNoop"))
                  .finally(function () {
                    t.pendingAction--;
                  })
              : o("WAWebRemoveFromFavoritesAction")
                  .removeFromFavoritesAction(t.id, { entryPoint: a })
                  .catch(r("WAWebNoop"))
                  .finally(function () {
                    t.pendingAction--;
                  }));
        },
        P = function (t, n) {
          var e = function () {
            o("WAWebAiChatActionLogger").logAiChatListAction(
              t.id,
              o("WAWebWamEnumChatActionType").CHAT_ACTION_TYPE.CLEAR,
              n == null ? void 0 : n.loggingParams,
            );
          };
          o("WDSDialogBridge").openWDSDialog(
            _.jsx(r("WAWebClearChatPopup.react"), {
              chatId: t.id,
              onConfirm: e,
            }),
          );
        },
        N = function (t, n) {
          o("WDSDialogBridge").openWDSDialog(
            _.jsx(
              o("WAWebClearSelectedChatsPopupLoadable")
                .ClearSelectedChatsPopupLoadable,
              { chats: t, onComplete: n },
            ),
          );
        },
        M = function (t, n) {
          o("WDSDialogBridge").openWDSDialog(
            _.jsx(r("WAWebDeleteSelectedChatsPopup.react"), {
              chats: t,
              onComplete: n,
            }),
          );
        },
        w = function (t) {
          var e = t.archive,
            n = t.chat,
            a = t.entryPoint,
            i = t.isBulkAction,
            l = i === void 0 ? !1 : i,
            s = t.showToast;
          if (
            o("WAWebChatGetters").getIsPSA(n) &&
            a !== 0 &&
            n.msgs.length > 0
          ) {
            var u = n.msgs.last();
            o("WAWebWamChatPSALogger").logChatPSARemove(u, e ? 3 : 4, a);
          }
          (n.archive !== e &&
            o("WAWebQbmThreadLevelActionLogEventLazy").logQbmThreadLevelAction({
              chat: n,
              isBulkAction: l,
              threadActionEntryPoint: l
                ? "CHATLIST"
                : o(
                    "WAWebQbmThreadLevelActionLogEventLazy",
                  ).threadActionEntryPointFromPsaRemoveEntryPoint(a),
              threadLevelAction: e ? "ARCHIVE" : "UNARCHIVE",
            }),
            n.pendingAction++,
            o("WAWebSetArchiveChatAction")
              .setArchive(n, e, s)
              .catch(r("WAWebNoop"))
              .finally(function () {
                n.pendingAction--;
              }));
        },
        A = function (t) {
          var e = t.archive,
            n = t.chat,
            r = t.entryPoint,
            o = r === void 0 ? 0 : r,
            a = t.isBulkAction,
            i = t.showToast;
          w({
            archive: e,
            chat: n,
            entryPoint: o,
            isBulkAction: a,
            showToast: i,
          });
        },
        F = function (t, n) {
          (n ||
            o("WAWebQbmThreadLevelActionLogEventLazy").logQbmThreadLevelAction({
              chat: t,
              threadActionEntryPoint: "CHATLIST",
              threadLevelAction: "MARK_AS_READ",
            }),
            t.pendingAction++,
            o("WAWebUpdateUnreadChatAction")
              .markUnread(t, { unread: n })
              .finally(function () {
                t.pendingAction--;
              }));
        },
        O = function (t, n) {
          if (
            !t ||
            t.some(function (e) {
              return !e.id;
            })
          )
            throw new (o("WAWebMiscErrors").ActionError)();
          var e = r("isStringNullOrEmpty")(n)
            ? o("WAWebActionToast.react").genId()
            : n;
          o("WAWebToastManager").ToastManager.open(
            _.jsx(o("WAWebToast.react").Toast, {
              id: e,
              msg: s._(/*BTDS*/ "", [s._plural(t.length)]),
            }),
          );
        },
        B = function (t, n) {
          if (o("WAWebChatAssignmentUtils").canAssignChat(t) === !1) {
            o("WAWebModalManager").ModalManager.open(
              _.jsx(r("WAWebBizChatAssignmentAiRepliesModal.react"), {
                chatId: t.id,
              }),
            );
            return;
          }
          var e = o(
            "WAWebChatAssignmentLogEvents.flow",
          ).ChatAssignmentEntryPointType.getName(n);
          (o("WAWebQplFlowWrapper").QPL.markerStart(f, {
            annotations: { string: { CHAT_ASSIGNMENT_ENTRY_POINT: e } },
          }),
            o("WAWebModalManager").ModalManager.open(
              _.jsx(r("WAWebBizChatAssignmentModal.react"), {
                chatIds: [t.id],
                entryPoint: n,
              }),
            ));
        },
        W = function (t, n) {
          o("WAWebBizAiAgentStatusUtils").canChangeAiReplyStatus(t) &&
            (n
              ? o("WAWebModalManager").ModalManager.open(
                  _.jsx(r("WAWebBizAiRepliesControlPopup.react"), { chat: t }),
                )
              : o("WAWebAIAgentAIReplyUtils").mutateAiReplyStatus(t));
        },
        q = function (n, a, i, l, u, c) {
          u === void 0 && (u = "LEFT");
          var t = a.list;
          if (
            !t ||
            t.some(function (e) {
              return !e.id;
            })
          )
            return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
          var d = r("isStringNullOrEmpty")(l)
              ? o("WAWebActionToast.react").genId()
              : l,
            m = t.length,
            p = new AbortController(),
            f = p.signal,
            g;
          if (a.type !== "addon") {
            (o("WAWebActionListenerHelpers").logSnackbarDeleteUndoMetric(
              n,
              a,
              "shown",
            ),
              a.list.forEach(function (e) {
                ((e.pendingDeleteForMe = !0),
                  o("WAWebMsgModelUtils").hideParentMessageInChat(e, {
                    duringDetach: !1,
                  }));
                var t = o("WAWebMsgGetters").getBotPluginSearchProvider(e),
                  n = !!(
                    t == null && o("WAWebMsgGetters").getBotPluginMaybeParent(e)
                  ),
                  r = o("WAWebMsgGetters").getBotResponseTargetId(e);
                (n || (t != null && r != null)) &&
                  o("WAWebCmd").Cmd.botTogglePluginSearchDetailsToggle(r, !1);
              }),
              (n.pendingDeleteForMeCount += a.list.length));
            var h = s._(/*BTDS*/ "", [s._plural(m, "number_of_messages")]),
              y =
                m === 1
                  ? s._(/*BTDS*/ "")
                  : s._(/*BTDS*/ "", [s._plural(m, "number_of_messages")]),
              C = c === "mediaHub" ? h : y;
            g = new (o("WAWebActionToast.react").ActionType)(C, {
              actionText: s._(/*BTDS*/ ""),
              testid: "chat_thread_delete_msg_undo_button",
              actionHandler: async function () {
                (p.abort(),
                  a.list.forEach(function (e) {
                    e.pendingDeleteForMe = !1;
                  }),
                  o(
                    "WAWebMessageAssociationUIUtils",
                  ).makeParentMessagesVisibleInChat(a.list),
                  (n.pendingDeleteForMeCount -= a.list.length),
                  o("WAWebActionListenerHelpers").logSnackbarDeleteUndoMetric(
                    n,
                    a,
                    "undo",
                  ),
                  await O(a.list, d));
              },
            });
          } else
            g = new (o("WAWebActionToast.react").ActionType)(
              s._(/*BTDS*/ "", [s._plural(m)]),
            );
          var b = Promise.resolve();
          a.type !== "addon" &&
            (b = b.then(function () {
              return o("WAPromiseDelays").delayMs(
                o("WAWebActionListenerHelpers").MESSAGE_DELETE_DELAY_DURATION,
              );
            }));
          var v = !1;
          return (
            (b = b
              .then(function () {
                if (f.aborted) throw new (o("WAAbortError").AbortError)();
                return (
                  (v = n.promises.sendDeleteMsgs != null),
                  o("WAWebChatSendMessages").sendDeleteMsgs({
                    chat_: n,
                    clearMedia: i,
                    record: a,
                  })
                );
              })
              .then(function (e) {
                if (((n.pendingDeleteForMeCount -= e), e === m))
                  return (
                    o(
                      "WAWebActionListenerHelpers",
                    ).logMessageDeleteActionsMetric(n, a, !1),
                    a.type === "message" &&
                      !v &&
                      o(
                        "WAWebAiResponseUserJourneyMenuActionLogger",
                      ).logAiResponseDeleteSuccess(a.list),
                    a.type !== "addon"
                      ? null
                      : new (o("WAWebActionToast.react").ActionType)(
                          s._(/*BTDS*/ "", [s._plural(m, "count")]),
                        )
                  );
                var t = m - e;
                return new (o("WAWebActionToast.react").ActionType)(
                  s._(/*BTDS*/ "", [s._plural(t)]),
                );
              })
              .catch(o("WAAbortError").catchAbort(r("WAWebNoop")))
              .catch(function (t) {
                return (
                  o("WALogger").WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "chatAction:sendDeleteMsgs dropped",
                      ])),
                  ),
                  new (o("WAWebActionToast.react").ActionType)(
                    s._(/*BTDS*/ "", [s._plural(m)]),
                    {
                      actionText: s._(/*BTDS*/ ""),
                      testid: "chat_thread_delete_msg_retry_button",
                      actionHandler: function () {
                        return q(n, a, !1, d, u);
                      },
                    },
                  )
                );
              })),
            o("WAWebToastManager").ToastManager.open(
              _.jsx(o("WAWebActionToast.react").ActionToast, {
                id: d,
                toastPosition: u,
                initialAction: g,
                pendingAction: b,
              }),
            ),
            b
          );
        },
        U = function (t, n) {
          throw r("err")("This call is not supported");
        },
        V = function (t, n, a) {
          var e,
            i,
            l = a.clearMedia,
            c =
              (e = a.toastId) != null ? e : o("WAWebActionToast.react").genId(),
            d = (i = a.toastPosition) != null ? i : "LEFT",
            m = n.list;
          if (!m)
            return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
          var p = m.reduce(
              function (e, t) {
                var n =
                    o("WAWebMsgActionCapability").canSenderRevokeMsg(t) ||
                    o("WAWebMsgActionCapability").canAdminRevokeMsg(t) ||
                    o(
                      "WAWebMsgActionCapability",
                    ).canBotResponseBeRevokeByInvoker(t),
                  r =
                    t.type === o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE &&
                    !o("WAWebMsgGetters").getIsGroupsV4InviteExpired(t)
                      ? t
                      : null;
                return [e[0] || !n, e[1] || r];
              },
              [!1, null],
            ),
            f = p[0],
            g = p[1];
          if (f)
            return Promise.reject(new (o("WAWebMiscErrors").ActionError)());
          g && U(t, g);
          var h = m.length,
            y = new (o("WAWebActionToast.react").ActionType)(
              o("WAWebChatGetters").getIsNewsletter(t)
                ? s._(/*BTDS*/ "", [s._plural(h)])
                : s._(/*BTDS*/ "", [s._plural(h)]),
            ),
            C,
            b = t.promises.sendRevokeMsgs != null;
          n.type === "addon"
            ? (C = o("WAWebChatSendMessages").sendRevokeMsgs(t, n, l))
            : o("WAWebChatGetters").getIsNewsletter(t)
              ? (C = o(
                  "WAWebNewsletterRevokeMsgAction",
                ).sendNewsletterRevokeMsgs(t, n.list, l))
              : (C = o("WAWebChatSendMessages").sendRevokeMsgs(t, n, l));
          var v = C.then(function (e) {
            var a = r("countWhere")(e, function (e) {
              return (
                e.messageSendResult !==
                o("WAWebSendMsgResultAction").SendMsgResult.OK
              );
            });
            if (a > 0) throw r("err")(a + " / " + e.length + " dropped");
            return (
              o("WAWebActionListenerHelpers").logMessageDeleteActionsMetric(
                t,
                n,
                !0,
              ),
              n.type === "message" &&
                !b &&
                o(
                  "WAWebAiResponseUserJourneyMenuActionLogger",
                ).logAiResponseDeleteSuccess(n.list),
              new (o("WAWebActionToast.react").ActionType)(
                o("WAWebChatGetters").getIsNewsletter(t)
                  ? s._(/*BTDS*/ "", [s._plural(h, "number_of_updates")])
                  : s._(/*BTDS*/ "", [s._plural(h, "count")]),
              )
            );
          }).catch(function (e) {
            return (
              o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "chatAction:sendRevokeMsgs fail",
                  ])),
              ),
              o("WAWebChatEphemerality").isEphemeralSettingOn(t)
                ? new (o("WAWebActionToast.react").ActionType)(
                    s._(/*BTDS*/ "", [s._plural(h, "count")]),
                  )
                : new (o("WAWebActionToast.react").ActionType)(
                    o("WAWebChatGetters").getIsNewsletter(t)
                      ? s._(/*BTDS*/ "", [s._plural(h, "number_of_updates")])
                      : s._(/*BTDS*/ "", [s._plural(h)]),
                  )
            );
          });
          return (
            o("WAWebToastManager").ToastManager.open(
              _.jsx(o("WAWebActionToast.react").ActionToast, {
                id: c,
                toastPosition: d,
                initialAction: y,
                pendingAction: v,
              }),
            ),
            v
          );
        },
        H = function (t, n) {
          o("WAWebModalManager").ModalManager.open(
            _.jsx(r("WAWebBizMerchantDetailsEntityTypePopup.react"), {
              legalEntityDetails: t,
              onSave: n,
            }),
            { transition: "modal", uim: c },
          );
        },
        G = function (t, n, a, i, l, s, u) {
          o("WAWebModalManager").ModalManager.open(
            _.jsx(r("WAWebCountrySelectorPopup.react"), {
              title: t,
              description: n,
              countryCode: a,
              lastUsedCountryCode: i,
              countries: l,
              onSave: s,
              surface: u,
            }),
            { transition: "modal", uim: c },
          );
        },
        z = function () {
          o("WAWebModalManager").ModalManager.open(
            _.jsx(o("WAWebCommandPalette.react").CommandPaletteModal, {}),
            { transition: "modal", uim: c },
          );
        },
        j = function (t) {
          var e = t === void 0 ? {} : t,
            n = e.options,
            o = e.prefilledDescription,
            a = e.prefilledTitle;
          r("gkx")("9092") &&
            r("WAWebLazyLoadedRetriable")(async function () {
              var e = await r("JSResourceForInteraction")(
                "WAWebBugnubV2Popup.react",
              )
                .__setRef("WAWebActionListener")
                .load();
              return e.openBugNubV2Popup;
            }, "bugnub_v2_popup")().then(function (e) {
              e({ options: n, prefilledDescription: o, prefilledTitle: a });
            });
        },
        K = function (t, n, r, a) {
          o("WAWebDrawerManager").DrawerManager.openDrawerRight(
            _.jsx(
              o("WAWebEventInfoFlowLoadable").EventInfoFlowLoadable,
              { chat: t, msg: n, onBack: r, onEnd: a },
              "event-info-drawer-" + n.id.toString(),
            ),
            { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
          );
        };
      return (
        (n = o("useWAWebListener")).useListener(
          (a = o("WAWebCmd")).Cmd,
          ["mute_all_reactions"],
          I,
        ),
        n.useListener(a.Cmd, ["mute_chat"], L),
        n.useListener(a.Cmd, ["mute_chat_multiselect"], R),
        n.useListener(a.Cmd, ["mute_chat_with_duration"], E),
        n.useListener(a.Cmd, ["mute_chat_from_entrypoint"], S),
        n.useListener(a.Cmd, ["archive_chat"], A),
        n.useListener(a.Cmd, ["archive_chat_from_entrypoint"], w),
        n.useListener(a.Cmd, ["clear_chat"], P),
        n.useListener(a.Cmd, ["clear_selected_chats"], N),
        n.useListener(a.Cmd, ["delete_selected_chats"], M),
        n.useListener(a.Cmd, ["mark_chat_unread"], F),
        n.useListener(a.Cmd, ["pin_chat"], x),
        n.useListener(a.Cmd, ["assign_chat"], B),
        n.useListener(a.Cmd, ["favorite_chat"], $),
        n.useListener(
          a.Cmd,
          ["send_star_msgs"],
          o("WAWebActionListenerHelpers").handleSendStarMsgs,
        ),
        n.useListener(
          a.Cmd,
          ["send_unstar_msgs"],
          o("WAWebActionListenerHelpers").handleSendUnstarMsgs,
        ),
        n.useListener(a.Cmd, ["send_delete_msgs"], q),
        n.useListener(a.Cmd, ["send_revoke_msgs"], V),
        n.useListener(a.Cmd, ["delete_or_exit_chat"], D),
        n.useListener(a.Cmd, ["delete_or_exit_chat_from_entrypoint"], T),
        n.useListener(a.Cmd, ["product_image_viewer_modal"], g),
        n.useListener(a.Cmd, ["mute_all_reactions"], I),
        n.useListener(a.Cmd, ["attach_product"], p),
        n.useListener(a.Cmd, ["show_country_selector_popup"], G),
        n.useListener(a.Cmd, "show_merchant_details_entity_type_popup", H),
        n.useListener(a.Cmd, ["open_groups_v4_invite_request_flow"], y),
        n.useListener(a.Cmd, ["open_profile"], v),
        n.useListener(a.Cmd, ["open_command_palette"], z),
        r("useWAWebBotActionListeners")(i, l),
        r("useWAWebCustomerManagerActionListeners")(i, l),
        r("useWAWebCommunityActionListeners")(),
        r("useWAWebNewsletterActionListeners")(),
        n.useListener(a.Cmd, ["trigger_bugreport_v2"], j),
        n.useListener(a.Cmd, ["open_event_info_drawer"], K),
        n.useListener(a.Cmd, ["change_ai_reply_status"], W),
        null
      );
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      try {
        return e == null ? void 0 : e();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[qbm] mute attribution claim failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("qbm-mute-attribution-claim-failed"),
          null
        );
      }
    }
    function b(e) {
      var t = e.chat,
        n = e.mutePromise,
        a = e.muteWamEntryPoint,
        i = e.settleQbmAttribution,
        l = {
          chat: t,
          threadActionEntryPoint: o(
            "WAWebQbmThreadLevelActionLogEventLazy",
          ).threadActionEntryPointFromMuteEntryPoint(a),
          threadLevelAction: "MUTE",
        };
      if (i == null) {
        o("WAWebQbmThreadLevelActionLogEventLazy").logQbmThreadLevelAction(l);
        return;
      }
      n.then(
        function (e) {
          return (e == null ? void 0 : e.status) === 200;
        },
        function (e) {
          return (
            o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[qbm] attributed mute failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("qbm-attributed-mute-failed"),
            !1
          );
        },
      )
        .then(function (e) {
          o("WAWebQbmThreadLevelActionLogEventLazy").logQbmThreadLevelAction(
            babelHelpers.extends({}, l, i(e)),
          );
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[qbm] mute row settle failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("qbm-mute-row-settle-failed");
        });
    }
    l.default = y;
  },
  226,
);
