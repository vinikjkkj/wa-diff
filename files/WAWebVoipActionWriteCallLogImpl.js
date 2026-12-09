__d(
  "WAWebVoipActionWriteCallLogImpl",
  [
    "TaskSchedulerError",
    "WALogger",
    "WAResolvable",
    "WAWebCallCollection",
    "WAWebCallLogMsgData.flow",
    "WAWebChatCollection",
    "WAWebChatGetExistingBridge",
    "WAWebCmd",
    "WAWebDBGetByParentMsgKey",
    "WAWebDBMsgUtils",
    "WAWebDBStoreMessageOrphans",
    "WAWebFindChatAction",
    "WAWebGetMessageCache",
    "WAWebHandleMsgTypes",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebLimitSharingGatingUtils",
    "WAWebMessageQueue",
    "WAWebMessageQueueTimeout",
    "WAWebMsgCollection",
    "WAWebMsgType",
    "WAWebReleaseToEventLoop",
    "WAWebUpdateMessageUIAction",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebVoipActionSurfaceCallLogChat",
    "WAWebVoipActivityTracker",
    "WAWebVoipAddCallLogMsgToChat",
    "WAWebVoipBackendCallLogTargetResolver",
    "WAWebVoipCallLogMessageTarget",
    "WAWebVoipCallLogOrderingAdmission",
    "WAWebVoipCallLogPlaceholderTracker",
    "WAWebVoipCallsTabPanelManager",
    "WAWebVoipEnsureCallLogChatRow",
    "WAWebVoipLiveRootCallLogState",
    "WAWebVoipPendingCallLogOutcome",
    "WAWebVoipPhaseTracker",
    "WAWebVoipTransferredCallRegistry",
    "WAWebVoipUnresolvedPlaceholderLoadable",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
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
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M = new Set(),
      w = 100,
      A = new Map(),
      F = new Map();
    function O(e) {
      if (!M.has(e)) {
        if (M.size >= w) {
          var t = M.values().next().value;
          t != null && M.delete(t);
        }
        M.add(e);
      }
    }
    function B(e) {
      return M.has(e);
    }
    async function W(t) {
      var n = t.chatId,
        a = t.isNonTerminalCall,
        i = t.msgKey,
        l = t.notificationViewMode,
        s = t.preparedOrderingPolicy,
        u = t.t,
        c = t.viewMode;
      if (
        c !== o("WAWebViewMode.flow").ViewModeType.VISIBLE ||
        i.fromMe ||
        n.isGroup() ||
        o(
          "WAWebVoipCallLogPlaceholderTracker",
        ).isOfflineCallLogOrderingEnabled() ||
        a === !0
      )
        return c;
      o("WAWebVoipCallLogOrderingAdmission").rememberOrderingPolicyContext(
        i,
        s == null ? void 0 : s.policy,
        u,
        c,
        l,
      );
      var d = o("WAWebMsgCollection").MsgCollection.get(i);
      if (d != null) return U(d.viewMode, c);
      try {
        var m = await q(n, i, u, c, l, s);
        return (
          o(
            "WAWebVoipCallLogOrderingAdmission",
          ).rememberOrderingHiddenOriginalViewMode(
            i,
            m.originalNotificationViewMode,
          ),
          m.viewMode
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log order check failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          c
        );
      }
    }
    async function q(e, t, n, r, a, i) {
      var l =
        i != null
          ? i.policy
          : await o(
              "WAWebVoipUnresolvedPlaceholderLoadable",
            ).loadCallLogOrderingPolicy();
      return (
        o("WAWebVoipCallLogOrderingAdmission").rememberOrderingPolicyContext(
          t,
          l,
          n,
          r,
          a,
        ),
        l != null
          ? l.getStoredOrderSafeCallLogViewMode(e, t, n, r, a)
          : { viewMode: r }
      );
    }
    function U(e, t) {
      return e === o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER
        ? o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER
        : t;
    }
    async function V(e) {
      var t = e.callOutcome,
        n = e.chatId,
        a = e.expectedPendingOutcome,
        i = e.msgKey,
        l = e.screenedElsewhere,
        _ = o("WAWebVoipPhaseTracker").beginPostCallWork(),
        f = Date.now();
      o("WAWebVoipActivityTracker").trackUiActivity(
        o("WAWebVoipActivityTracker").VoipUiActivity.ICCE_WRITE_CALL_LOG,
      );
      try {
        await o("WAWebMessageQueue")
          .onMessageQueue({
            chatWid: n,
            isOffline: !1,
            msgCategory: null,
            skipOfflineWait: !0,
            action: async function () {
              var e,
                _,
                g,
                h = Date.now() - f;
              (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[voip] call log outcome update dequeued after ",
                    "ms",
                  ])),
                h,
              ),
                o("WAWebVoipActivityTracker").trackUiActivity(
                  o("WAWebVoipActivityTracker").VoipUiActivity
                    .ICCE_WRITE_CALL_LOG_QUEUED,
                ));
              var y = o("WAWebMsgCollection").MsgCollection.get(i),
                C = Ie(i),
                b = C
                  ? null
                  : (e = y == null ? void 0 : y.toJSON()) != null
                    ? e
                    : await o("WAWebDBMsgUtils").getMsgByMsgKey(i);
              if (b == null) {
                if (a != null) {
                  (o("WALogger").LOG(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[voip] deferred call log outcome skipped; row still missing for ",
                        "",
                      ])),
                    i.id,
                  ),
                    o("WAWebVoipActivityTracker").trackUiActivity(
                      o("WAWebVoipActivityTracker").VoipUiActivity
                        .ICCE_WRITE_CALL_LOG_COMPLETE,
                    ));
                  return;
                }
                (o(
                  "WAWebVoipPendingCallLogOutcome",
                ).rememberPendingCallLogOutcome(i, t, {
                  keepAnyOutcome: C,
                  screenedElsewhere: l,
                })
                  ? o("WALogger").LOG(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "[voip] call log outcome deferred; no row for ",
                          "",
                        ])),
                      i.id,
                    )
                  : o("WALogger").LOG(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "[voip] call log outcome update skipped; no row for ",
                          "",
                        ])),
                      i.id,
                    ),
                  o("WAWebVoipActivityTracker").trackUiActivity(
                    o("WAWebVoipActivityTracker").VoipUiActivity
                      .ICCE_WRITE_CALL_LOG_COMPLETE,
                  ));
                return;
              }
              if (
                y == null
                  ? b.kind !== "callLog"
                  : y.type !== o("WAWebMsgType").MSG_TYPE.CALL_LOG
              ) {
                (o("WALogger").LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[voip] call log outcome update skipped; row is not a call log for ",
                      "",
                    ])),
                  i.id,
                ),
                  o("WAWebVoipActivityTracker").trackUiActivity(
                    o("WAWebVoipActivityTracker").VoipUiActivity
                      .ICCE_WRITE_CALL_LOG_COMPLETE,
                  ));
                return;
              }
              var v = o(
                "WAWebVoipPendingCallLogOutcome",
              ).prepareCallLogOutcomeUpdate({
                existingCallOutcome:
                  (_ = y == null ? void 0 : y.callOutcome) != null
                    ? _
                    : b.kind === "callLog"
                      ? b.callOutcome
                      : null,
                expectedPendingOutcome: a,
                msgKey: i,
                requestedCallOutcome: t,
              });
              if (v.type === "skip") {
                (v.reason === "consumed" &&
                  o("WALogger").LOG(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "[voip] deferred call log outcome skipped; token was consumed for ",
                        "",
                      ])),
                    i.id,
                  ),
                  o("WAWebVoipActivityTracker").trackUiActivity(
                    o("WAWebVoipActivityTracker").VoipUiActivity
                      .ICCE_WRITE_CALL_LOG_COMPLETE,
                  ));
                return;
              }
              var S = o(
                  "WAWebVoipPendingCallLogOutcome",
                ).mergeScreenedElsewhere(
                  (g = y == null ? void 0 : y.screenedElsewhere) != null
                    ? g
                    : b.kind === "callLog"
                      ? b.screenedElsewhere
                      : null,
                  l != null ? l : a == null ? void 0 : a.screenedElsewhere,
                ),
                R = babelHelpers.extends(
                  {},
                  b,
                  { kind: "callLog", callOutcome: v.callOutcome },
                  S != null ? { screenedElsewhere: S } : null,
                );
              (y != null
                ? await Promise.all([
                    y.applyUpdate(R),
                    o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
                      chatId: n,
                      newMsg: R,
                      handleSingleMsgOrigin: "voipNotification",
                      messageOverwriteOption: o("WAWebHandleMsgTypes")
                        .MessageOverwriteOption.VOIP_CALL_LOG,
                    }),
                  ])
                : await o(
                    "WAWebHandleSingleMsgWorkerCompatible",
                  ).handleSingleMsg({
                    chatId: n,
                    newMsg: R,
                    handleSingleMsgOrigin: "voipNotification",
                    messageOverwriteOption: o("WAWebHandleMsgTypes")
                      .MessageOverwriteOption.VOIP_CALL_LOG,
                  }),
                o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
                  i,
                  v.pendingOutcome,
                ),
                r("WAWebVoipCallsTabPanelManager").trigger(
                  "onWriteCallLogMessage",
                  y,
                ),
                o("WAWebVoipActivityTracker").trackUiActivity(
                  o("WAWebVoipActivityTracker").VoipUiActivity
                    .ICCE_WRITE_CALL_LOG_COMPLETE,
                ));
            },
          })
          .catch(function (e) {
            return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
              e,
              "voip_call_log_outcome",
            );
          });
      } finally {
        o("WAWebVoipPhaseTracker").endPostCallWork(_);
      }
    }
    async function H(e) {
      var t = e.chatId,
        n = e.msgKey,
        r = e.update,
        a = o("WAWebVoipPhaseTracker").beginPostCallWork();
      o("WAWebVoipActivityTracker").trackUiActivity(
        o("WAWebVoipActivityTracker").VoipUiActivity.ICCE_WRITE_CALL_LOG,
      );
      try {
        await o("WAWebMessageQueue")
          .onMessageQueue({
            chatWid: t,
            isOffline: !1,
            msgCategory: null,
            skipOfflineWait: !0,
            action: async function () {
              var e;
              ((e = o("WAWebVoipActivityTracker")).trackUiActivity(
                e.VoipUiActivity.ICCE_WRITE_CALL_LOG_QUEUED,
              ),
                await G({ chatId: t, msgKey: n, update: r }),
                e.trackUiActivity(
                  e.VoipUiActivity.ICCE_WRITE_CALL_LOG_COMPLETE,
                ));
            },
          })
          .catch(function (e) {
            return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
              e,
              "voip_call_log_outcome",
            );
          });
      } finally {
        o("WAWebVoipPhaseTracker").endPostCallWork(a);
      }
    }
    async function G(e) {
      var t,
        n = e.chatId,
        a = e.msgKey,
        i = e.update;
      if (Ie(a)) {
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[voip] ongoing call log update skipped; placeholder awaiting merge for ",
              "",
            ])),
          a.id,
        );
        return;
      }
      var l = o("WAWebMsgCollection").MsgCollection.get(a),
        s =
          (t = l == null ? void 0 : l.toJSON()) != null
            ? t
            : await o("WAWebDBMsgUtils").getMsgByMsgKey(a);
      if (s == null || !j(l, s)) {
        o("WALogger").LOG(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "[voip] ongoing call log update skipped for ",
              "",
            ])),
          a.id,
        );
        return;
      }
      var u = babelHelpers.extends({}, s, { kind: "callLog" }, i);
      (await Promise.all([
        l == null ? void 0 : l.applyUpdate(u),
        o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
          chatId: n,
          newMsg: u,
          handleSingleMsgOrigin: "voipNotification",
          messageOverwriteOption: o("WAWebHandleMsgTypes")
            .MessageOverwriteOption.VOIP_CALL_LOG,
        }),
      ]),
        r("WAWebVoipCallsTabPanelManager").trigger("onWriteCallLogMessage", l));
    }
    async function z(e) {
      return (
        o("WAWebMsgCollection").MsgCollection.get(e) != null ||
        (await o("WAWebDBMsgUtils").getMsgByMsgKey(e)) != null
      );
    }
    function j(e, t) {
      return e != null
        ? e.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
            e.callOutcome ===
              o("WAWebCallLogMsgData.flow").CallOutcome.Ongoing &&
            e.finalCallOutcome !==
              o("WAWebCallLogMsgData.flow").CallOutcome.Completed
        : t.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
            t.callOutcome ===
              o("WAWebCallLogMsgData.flow").CallOutcome.Ongoing &&
            t.finalCallOutcome !==
              o("WAWebCallLogMsgData.flow").CallOutcome.Completed;
    }
    function K(e, t) {
      return Q(e, t, !1, !1, !1, !1, { fromHistorySync: !0 });
    }
    async function Q(e, t, n, a, i, l, s) {
      (a === void 0 && (a = !1),
        i === void 0 && (i = !1),
        l === void 0 && (l = !1));
      var u = e,
        c = o(
          "WAWebVoipCallLogOrderingAdmission",
        ).takeOrderingHiddenOriginalViewMode(t),
        d = o("WAWebVoipCallLogOrderingAdmission").takeOrderingPolicyContext(t),
        m = null,
        p = Se(t),
        _ = o("WAWebVoipPhaseTracker").beginPostCallWork();
      try {
        var f,
          S = await o("WAWebChatGetExistingBridge").getExisting(u);
        if (
          (S && S.ephemeralDuration != null
            ? (f = babelHelpers.extends({}, t, {
                ephemeralDuration: S.ephemeralDuration,
              }))
            : (f = t),
          o("WAWebVoipActivityTracker").trackUiActivity(
            o("WAWebVoipActivityTracker").VoipUiActivity.ICCE_WRITE_CALL_LOG,
          ),
          p != null && (await p.waitForPrevious),
          await Te(f, l))
        )
          return null;
        if ((p == null || p.release(), a && !n)) {
          var R = o(
              "WAWebVoipPendingCallLogOutcome",
            ).mergePendingCallLogOutcome(f),
            L = R.callLogMessage,
            E = R.pendingOutcome,
            k =
              S != null
                ? S
                : (
                    await o("WAWebFindChatAction").findOrCreateLatestChat(
                      u,
                      "voipCallLog",
                      {
                        buildFirstIncomingMsg: function (t) {
                          return o(
                            "WAWebVoipCallLogMessageTarget",
                          ).withCallLogChatId(L, t);
                        },
                      },
                    )
                  ).chat;
          if (
            ((u = k.id),
            (f = o("WAWebVoipCallLogMessageTarget").withCallLogChatId(L, u)),
            X(k, f.id))
          ) {
            var I = await re(f, d);
            c != null || (c = I.originalViewMode);
            var T = await o(
                "WAWebVoipLiveRootCallLogState",
              ).withNativeLiveRootViewMode(await me(I.message)),
              D = o("WAWebMsgCollection").MsgCollection.add(
                babelHelpers.extends({}, T),
              )[0];
            if (D)
              return (
                o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
                  L.id,
                  E,
                ),
                o("WALogger").LOG(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "[voip] call log in-mem, async IDB persist scheduled",
                    ])),
                ),
                Re({
                  callLogMessage: T,
                  chat: k,
                  msg: D,
                  orderingHiddenOriginalViewMode: c,
                  orderingWriteContext: d,
                }),
                D
              );
          }
        }
        var x = new (o("WAResolvable").Resolvable)(),
          $ = Date.now();
        o("WAWebMessageQueue")
          .onMessageQueue({
            chatWid: u,
            isOffline: n,
            msgCategory: null,
            skipOfflineWait: !0,
            action: async function () {
              var e = Date.now() - $;
              (o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "[voip-order] q ",
                    " ms=",
                    " off=",
                    " end=",
                    "",
                  ])),
                f.id.id,
                e,
                n,
                o("WAWebCmd").Cmd.isOfflineDeliveryEnd,
              ),
                o("WAWebVoipActivityTracker").trackUiActivity(
                  o("WAWebVoipActivityTracker").VoipUiActivity
                    .ICCE_WRITE_CALL_LOG_QUEUED,
                ));
              var t = N(f, S)
                .then(function (t) {
                  var n = Date.now() - $,
                    r = n - e;
                  (o("WALogger").LOG(
                    y ||
                      (y = babelHelpers.taggedTemplateLiteralLoose([
                        "[voip-order] done ",
                        " w=",
                        " all=",
                        " t=",
                        " v=",
                        " o=",
                        "",
                      ])),
                    f.id.id,
                    r,
                    n,
                    t == null ? void 0 : t.t,
                    t == null ? void 0 : t.viewMode,
                    t == null ? void 0 : t.callOutcome,
                  ),
                    o("WAWebVoipActivityTracker").trackUiActivity(
                      o("WAWebVoipActivityTracker").VoipUiActivity
                        .ICCE_WRITE_CALL_LOG_COMPLETE,
                    ),
                    x.resolve(t));
                })
                .catch(function (e) {
                  (o("WALogger")
                    .ERROR(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "[voip-order] fail ",
                          "",
                        ])),
                      f.id.id,
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("voip-callog-write-failed"),
                    x.resolve(null));
                });
              return n ? Promise.resolve() : t;
            },
          })
          .catch(function (e) {
            return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
              e,
              "voip_call_log_write",
            );
          });
        var P = await x.promise;
        return (ae(m), P);
      } finally {
        (p == null || p.release(),
          o("WAWebVoipPhaseTracker").endPostCallWork(_));
      }
      async function N(e, t) {
        n || (await o("WAWebReleaseToEventLoop").releaseToEventLoop());
        var a = o("WAWebVoipPendingCallLogOutcome").mergePendingCallLogOutcome(
            e,
          ),
          u = await o(
            "WAWebVoipBackendCallLogTargetResolver",
          ).resolveCallLogMessageTarget(a.callLogMessage),
          p = u.id.remote,
          _ = await Y(u.id, t);
        if (l && (await z(u.id)))
          return (
            _ ||
              (await o(
                "WAWebVoipLiveRootCallLogState",
              ).reactivateExistingNativeRoot(u)),
            o("WALogger").LOG(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log create skipped; row exists for ",
                  "",
                ])),
              u.id.id,
            ),
            null
          );
        if (_)
          return (
            o("WALogger").LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log create skipped; restricted chat for ",
                  "",
                ])),
              u.id.id,
            ),
            null
          );
        var f = o("WAWebVoipPendingCallLogOutcome").mergePendingCallLogOutcome(
            u,
          ),
          g = f.callLogMessage,
          h = f.pendingOutcome;
        if (n)
          return (
            await le({ callLogMessage: g, chatId: p, pendingOutcome: h }),
            o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
              e.id,
              a.pendingOutcome,
            ),
            r("WAWebVoipCallsTabPanelManager").trigger(
              "onWriteCallLogMessage",
              null,
            ),
            null
          );
        var y = await ce({
            callLogMessage: g,
            chatId: p,
            fromHistorySync: (s == null ? void 0 : s.fromHistorySync) === !0,
            pendingOutcome: h,
            skipIdbPersistForUpdate: i,
            orderingWriteContext: d,
          }),
          C = y.msg,
          S = y.originalViewMode,
          R = y.surface;
        if (
          (c != null || (c = S),
          (m = oe(C, R, c)),
          C != null &&
            o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
              e.id,
              a.pendingOutcome,
            ),
          R === "promoted" || (R === "created" && !i))
        ) {
          var L, E;
          await o(
            "WAWebVoipActionSurfaceCallLogChat",
          ).maybeSurfaceCallLogChatInChatList(
            (L = C == null ? void 0 : C.id.remote) != null ? L : p,
            (E = C == null ? void 0 : C.toJSON()) != null ? E : g,
          );
        }
        return (
          r("WAWebVoipCallsTabPanelManager").trigger(
            "onWriteCallLogMessage",
            C,
          ),
          C
        );
      }
    }
    function X(e, t) {
      return o("WAWebMsgCollection").MsgCollection.get(t) == null && !ee(e, t);
    }
    async function Y(e, t) {
      return (await Z(e, t)) && !(await J(e));
    }
    async function J(e) {
      var t,
        n =
          (t = o("WAWebMsgCollection").MsgCollection.get(e)) != null
            ? t
            : await o("WAWebDBMsgUtils").getMsgByMsgKey(e);
      return (
        n != null &&
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          n.viewMode,
        )
      );
    }
    async function Z(e, t) {
      var n =
        (t == null ? void 0 : t.id.equals(e.remote)) === !0
          ? t
          : await o("WAWebChatGetExistingBridge").getExisting(e.remote);
      return n != null && ee(n, e);
    }
    function ee(e, t) {
      return (
        o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(e) && !te(t)
      );
    }
    function te(e) {
      var t = r("WAWebCallCollection").activeCall,
        n = r("WAWebCallCollection").lastEndedCall;
      return [t, n].some(function (t) {
        var n;
        return (
          t != null &&
          (t.id === e.id ||
            ((n = o("WAWebVoipTransferredCallRegistry").getTransferredCallRoot(
              t.id,
            )) == null
              ? void 0
              : n.rootCallId) === e.id) &&
          (t.msg != null ? t.msg.id.equals(e) : ne(t, e.remote))
        );
      });
    }
    function ne(e, t) {
      var n,
        r,
        a = (n = e.groupJid) != null ? n : e.peerJid;
      return (
        a != null &&
        (a.equals(t) ||
          ((r = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(
            a,
          )) == null
            ? void 0
            : r.id.equals(t)) === !0)
      );
    }
    async function re(e, t) {
      return t == null
        ? { message: e }
        : t.policy.recheckStoredCallLogOrdering(e, t);
    }
    function oe(e, t, n) {
      return e == null || n == null || t !== "created"
        ? null
        : e.viewMode ===
              o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER &&
            e.isNewlyStored === !0 &&
            o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.NOTIFICATION,
              n,
            ) &&
            !o(
              "WAWebVoipCallLogPlaceholderTracker",
            ).isOfflineCallLogOrderingEnabled()
          ? { msg: e, originalViewMode: n }
          : null;
    }
    function ae(e) {
      e != null &&
        o(
          "WAWebVoipUnresolvedPlaceholderLoadable",
        ).scheduleOrderingHiddenCallLogAlertLoadable(e);
    }
    async function ie(e, t) {
      var n = Se(e);
      try {
        return (await (n == null ? void 0 : n.waitForPrevious), await t());
      } finally {
        n == null || n.release();
      }
    }
    async function le(e) {
      var t = e.callLogMessage,
        n = e.chatId,
        r = e.pendingOutcome;
      (await se(n, t, !1).stored,
        o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(t.id, r),
        await ue(n, t));
    }
    function se(e, t, n) {
      var a = o("WAWebCmd").Cmd.isMainStreamReadyMd
          ? o("WAWebUpdateMessageUIAction")
              .updateUI({ chatId: e, msg: t })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    S ||
                      (S = babelHelpers.taggedTemplateLiteralLoose([
                        "[voip] call log UI insert failed for callId=",
                        "",
                      ])),
                    t.id.id,
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("voip-call-log-ui-insert-fail");
              })
          : Promise.resolve(),
        i = o("WAWebGetMessageCache")
          .getMessageCache()
          .addMessages([{ msg: t }], n);
      return { shown: a, stored: i };
    }
    async function ue(e, t) {
      var n = o("WAWebVoipPendingCallLogOutcome").mergePendingCallLogOutcome(t),
        a = n.callLogMessage,
        i = n.pendingOutcome;
      if (i != null) {
        if (a === t) {
          o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
            t.id,
            i,
          );
          return;
        }
        try {
          await V({
            callOutcome: i.callOutcome,
            chatId: e,
            expectedPendingOutcome: i,
            msgKey: t.id,
          });
        } catch (e) {
          o("WALogger")
            .ERROR(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] deferred call log outcome replay failed for callId=",
                  "",
                ])),
              t.id.id,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-deferred-outcome-replay-fail");
        }
      }
    }
    async function ce(e) {
      var t = e.callLogMessage,
        n = e.chatId,
        r = e.fromHistorySync,
        a = e.orderingWriteContext,
        i = e.pendingOutcome,
        l = e.skipIdbPersistForUpdate,
        s = await re(t, a),
        u = s.message,
        c = o("WAWebMsgCollection").MsgCollection.get(u.id);
      if (c == null) {
        var d = await me(s.message, r),
          m =
            r &&
            s.message.viewMode ===
              o("WAWebViewMode.flow").ViewModeType.HISTORY_SYNCED_CALL_LOG &&
            o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.CHAT,
              d.viewMode,
            ),
          p = await o("WAWebVoipAddCallLogMsgToChat").addVoipCallLogMsgToChat(
            n,
            await o("WAWebVoipLiveRootCallLogState").withNativeLiveRootViewMode(
              d,
            ),
            { preserveStoredPosition: m },
          );
        return (
          p != null &&
            (o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
              u.id,
              i,
            ),
            de(p.id)),
          {
            msg: p,
            surface: p != null && !m ? "created" : "none",
            originalViewMode: s.originalViewMode,
          }
        );
      }
      var _ =
          c.viewMode ===
            o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME ||
          c.viewMode ===
            o("WAWebViewMode.flow").ViewModeType
              .CALL_LOG_OFFLINE_RESUME_PROMOTED,
        f = ve(_, c.viewMode, u.viewMode),
        g = Ce(c.viewMode, u.viewMode),
        h = await o("WAWebVoipLiveRootCallLogState").withNativeLiveRootViewMode(
          pe(_, c, u, r),
        );
      be(_, c.viewMode, h.viewMode);
      var y = De(
        c.t,
        o("WAWebVoipLiveRootCallLogState").preserveCallParticipants(
          c.callParticipants,
          $e(c.screenedElsewhere, xe(c.callOutcome, h)),
        ),
      );
      if (he(c.viewMode, u.viewMode, r) != null) {
        var C = await o("WAWebVoipAddCallLogMsgToChat").addVoipCallLogMsgToChat(
          n,
          y,
          { preserveStoredPosition: !0 },
        );
        return C == null
          ? { msg: null, surface: "none" }
          : (o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
              u.id,
              i,
            ),
            { msg: C, surface: "none" });
      }
      return (
        l
          ? await c.applyUpdate(y)
          : await Promise.all([
              c.applyUpdate(y),
              await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
                chatId: n,
                newMsg: y,
                handleSingleMsgOrigin: "voipNotification",
                messageOverwriteOption: o("WAWebHandleMsgTypes")
                  .MessageOverwriteOption.VOIP_CALL_LOG,
              }),
            ]),
        o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(u.id, i),
        g &&
          o(
            "WAWebVoipUnresolvedPlaceholderLoadable",
          ).countShownPlaceholderAgainLoadable(u.id),
        { msg: c, surface: f ? "promoted" : "none" }
      );
    }
    async function de(e) {
      var t;
      if (
        ((t = o("WAWebMsgCollection").MsgCollection.get(e)) == null
          ? void 0
          : t.isNewlyStored) == null
      )
        try {
          (await o("WAWebDBMsgUtils").getMsgByMsgKey(e)) == null &&
            o("WALogger")
              .WARN(
                L ||
                  (L = babelHelpers.taggedTemplateLiteralLoose([
                    "[voip] call log not stored for ",
                    "",
                  ])),
                e.id,
              )
              .sendLogs("voip-call-log-not-stored");
        } catch (t) {
          o("WALogger")
            .WARN(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log row not read for ",
                  "",
                ])),
              e.id,
            )
            .catching(r("getErrorSafe")(t));
        }
    }
    async function me(e, t) {
      if (
        (t === void 0 && (t = !1),
        (e.id.remote.isGroup() &&
          (!t ||
            e.viewMode !==
              o("WAWebViewMode.flow").ViewModeType.HISTORY_SYNCED_CALL_LOG)) ||
          e.viewMode ===
            o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER)
      )
        return e;
      var n = await o("WAWebDBMsgUtils").getMsgByMsgKey(e.id),
        r = he(
          (n == null ? void 0 : n.type) === o("WAWebMsgType").MSG_TYPE.CALL_LOG
            ? n == null
              ? void 0
              : n.viewMode
            : null,
          e.viewMode,
          t,
        );
      return r != null
        ? babelHelpers.extends({}, e, { viewMode: r })
        : e.id.remote.isGroup() ||
            n == null ||
            n.viewMode !==
              o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER ||
            fe(null, n, e)
          ? e
          : babelHelpers.extends({}, e, {
              viewMode:
                o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER,
            });
    }
    function pe(e, t, n, r) {
      var a;
      if (_e(t, n))
        return babelHelpers.extends({}, n, {
          viewMode: o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER,
        });
      var i =
        (a = he(t.viewMode, n.viewMode, r)) != null
          ? a
          : ge(e, t.viewMode, n.viewMode);
      return i === n.viewMode
        ? n
        : babelHelpers.extends({}, n, { viewMode: i });
    }
    function _e(e, t) {
      return (
        e.viewMode ===
          o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER &&
        !fe(e, t, t)
      );
    }
    function fe(e, t, n) {
      return (
        n.callOutcome === o("WAWebCallLogMsgData.flow").CallOutcome.Ongoing &&
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          n.viewMode,
        ) &&
        j(e, t)
      );
    }
    function ge(e, t, n) {
      return e && n === o("WAWebViewMode.flow").ViewModeType.VISIBLE
        ? o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME_PROMOTED
        : t != null &&
            ye(t) &&
            !o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.CHAT,
              n,
            )
          ? t
          : n;
    }
    function he(e, t, n) {
      return n &&
        t === o("WAWebViewMode.flow").ViewModeType.HISTORY_SYNCED_CALL_LOG &&
        e != null &&
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          e,
        )
        ? e
        : null;
    }
    function ye(e) {
      return (
        e ===
          o("WAWebViewMode.flow").ViewModeType
            .CALL_LOG_OFFLINE_RESUME_UNCOUNTED ||
        (e === o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME &&
          o(
            "WAWebVoipCallLogPlaceholderTracker",
          ).isOfflineCallLogOrderingEnabled())
      );
    }
    function Ce(e, t) {
      return (
        e ===
          o("WAWebViewMode.flow").ViewModeType
            .CALL_LOG_OFFLINE_RESUME_UNCOUNTED &&
        t === o("WAWebViewMode.flow").ViewModeType.VISIBLE
      );
    }
    function be(e, t, n) {
      e &&
        n !== o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME &&
        !o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          n,
        ) &&
        o("WALogger")
          .WARN(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "[writeVoipCallLogMessageImpl] placeholder ",
                " -> non-VISIBLE ",
                "",
              ])),
            String(t),
            n,
          )
          .tags("non-sad")
          .sendLogs("voip-callog-promote-non-visible");
    }
    function ve(e, t, n) {
      return (
        n === o("WAWebViewMode.flow").ViewModeType.VISIBLE &&
        (e ||
          t ===
            o("WAWebViewMode.flow").ViewModeType
              .CALL_LOG_OFFLINE_RESUME_UNCOUNTED)
      );
    }
    function Se(e) {
      var t, n;
      if (
        !o(
          "WAWebVoipCallLogPlaceholderTracker",
        ).isOfflineCallLogOrderingEnabled()
      )
        return null;
      var r = (t = e.id) == null ? void 0 : t.id;
      if (r == null) return null;
      var a = (n = A.get(r)) != null ? n : Promise.resolve(),
        i = new (o("WAResolvable").Resolvable)(),
        l = a.then(function () {
          return i.promise;
        });
      A.set(r, l);
      var s = !1;
      return {
        waitForPrevious: a,
        release: function () {
          s ||
            ((s = !0),
            i.resolve(),
            l.then(function () {
              A.get(r) === l && A.delete(r);
            }));
        },
      };
    }
    async function Re(e) {
      var t = e.callLogMessage,
        n = e.chat,
        a = e.msg,
        i = e.orderingHiddenOriginalViewMode,
        l = e.orderingWriteContext,
        s = i,
        u = n.id,
        c = Date.now(),
        d = null,
        m = Ee(a);
      o("WAWebMessageQueue")
        .onMessageQueue({
          chatWid: u,
          isOffline: !1,
          msgCategory: null,
          skipOfflineWait: !0,
          action: m.run(async function () {
            var e = Date.now() - c;
            (o("WALogger").LOG(
              I ||
                (I = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip-order] eager-q ",
                  " ms=",
                  " end=",
                  "",
                ])),
              a.id.id,
              e,
              o("WAWebCmd").Cmd.isOfflineDeliveryEnd,
            ),
              o("WAWebVoipActivityTracker").trackUiActivity(
                o("WAWebVoipActivityTracker").VoipUiActivity
                  .ICCE_WRITE_CALL_LOG_QUEUED,
              ),
              await o("WAWebReleaseToEventLoop").releaseToEventLoop());
            var i = t;
            try {
              var m,
                p = await re(t, l);
              (s != null || (s = p.originalViewMode),
                (i = await o(
                  "WAWebVoipLiveRootCallLogState",
                ).withNativeLiveRootViewMode(await me(p.message))),
                (i = await o(
                  "WAWebVoipEnsureCallLogChatRow",
                ).ensureCallLogChatRow(n, i)),
                (m = o("WAWebMsgCollection").MsgCollection.get(t.id)) == null ||
                  m.set({
                    viewMode: i.viewMode,
                    ephemeralDuration: i.ephemeralDuration,
                  }),
                await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg(
                  {
                    chatId: u,
                    newMsg: i,
                    handleSingleMsgOrigin: "voipNotification",
                  },
                ),
                de(a.id),
                await o(
                  "WAWebVoipLiveRootCallLogState",
                ).recoverSwitchEntryStateFromRow(a),
                n.msgs.add(a),
                (d = oe(a, "created", s)),
                o("WALogger").LOG(
                  T ||
                    (T = babelHelpers.taggedTemplateLiteralLoose([
                      "[voip-order] phase=eager-handled ",
                      " modelT=",
                      " modelView=",
                      " modelOutcome=",
                      "",
                    ])),
                  a.id.id,
                  a.t,
                  a.viewMode,
                  a.callOutcome,
                ));
            } catch (e) {
              (o("WALogger")
                .ERROR(
                  D ||
                    (D = babelHelpers.taggedTemplateLiteralLoose([
                      "[voip-order] eager-fail ",
                      "",
                    ])),
                  a.id.id,
                )
                .catching(r("getErrorSafe")(e))
                .tags("voip")
                .sendLogs("voip: persistCallLogAsync"),
                o("WAWebVoipActivityTracker").trackUiActivity(
                  o("WAWebVoipActivityTracker").VoipUiActivity
                    .ICCE_WRITE_CALL_LOG_FAILED,
                ),
                await o(
                  "WAWebVoipLiveRootCallLogState",
                ).recoverSwitchEntryStateFromRow(a));
              return;
            }
            (await o(
              "WAWebVoipActionSurfaceCallLogChat",
            ).maybeSurfaceCallLogChatInChatList(u, i),
              o("WAWebVoipActivityTracker").trackUiActivity(
                o("WAWebVoipActivityTracker").VoipUiActivity
                  .ICCE_WRITE_CALL_LOG_COMPLETE,
              ),
              r("WAWebVoipCallsTabPanelManager").trigger(
                "onWriteCallLogMessage",
                a,
              ),
              ae(d));
          }),
        })
        .catch(m.handleQueueError);
    }
    function Le(e) {
      var t = F.get(e.id);
      return t == null
        ? Promise.resolve()
        : t.then(function () {
            return Le(e);
          });
    }
    function Ee(e) {
      var t = e.id.id,
        n = new (o("WAResolvable").Resolvable)(),
        r = "queued",
        a = Promise.all([F.get(t), n.promise]);
      return (
        F.set(t, a),
        a.then(function () {
          F.get(t) === a && F.delete(t);
        }),
        {
          run: function (t) {
            return async function () {
              if (r !== "recovered") {
                r = "started";
                try {
                  await t();
                } finally {
                  n.resolve();
                }
              }
            };
          },
          handleQueueError: function (a) {
            (r === "queued" &&
              !(
                a instanceof o("TaskSchedulerError").TaskSchedulerTimeoutError
              ) &&
              ((r = "recovered"),
              o("WAWebVoipLiveRootCallLogState")
                .recoverSwitchEntryStateFromRow(e)
                .then(function () {
                  return n.resolve();
                })),
              ke(a));
          },
        }
      );
    }
    function ke(e) {
      try {
        o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
          e,
          "voip_call_log_persist",
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            x ||
              (x = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] call log IDB persist not queued",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("voip")
          .sendLogs("voip: persistCallLogAsync");
      }
    }
    function Ie(e) {
      return (
        o(
          "WAWebVoipCallLogPlaceholderTracker",
        ).isOfflineCallLogOrderingEnabled() &&
        o("WAWebVoipCallLogPlaceholderTracker").isPlaceholderPending(e.id)
      );
    }
    async function Te(e, t) {
      var n;
      if (
        !o(
          "WAWebVoipCallLogPlaceholderTracker",
        ).isOfflineCallLogOrderingEnabled()
      )
        return !1;
      var a = (n = e.id) == null ? void 0 : n.id;
      if (
        a == null ||
        !o("WAWebVoipCallLogPlaceholderTracker").isPlaceholderPending(a)
      )
        return !1;
      if (t)
        return (
          o("WALogger").LOG(
            $ ||
              ($ = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] call log create skipped; placeholder pending for callId=",
                "",
              ])),
            a,
          ),
          !0
        );
      try {
        var i = o("WAWebVoipPendingCallLogOutcome").mergePendingCallLogOutcome(
            e,
          ),
          l = await o(
            "WAWebVoipBackendCallLogTargetResolver",
          ).resolveCallLogMessageTarget(i.callLogMessage),
          s = null,
          u = null,
          c = null;
        if (l.kind === "callLog") {
          var d = await o(
            "WAWebDBGetByParentMsgKey",
          ).getMessageOrphansByParentMsgKey(l.id);
          for (var m of d) {
            var p = m.parsedMsgPayload;
            if (p.kind === "callLog") {
              ((s = p.callOutcome),
                (u = p.screenedElsewhere),
                (c = p.callParticipants));
              break;
            }
          }
        }
        var _ = o("WAWebVoipLiveRootCallLogState").preserveCallParticipants(
            c,
            $e(u, xe(s, l)),
          ),
          f = o("WAWebVoipPendingCallLogOutcome").mergePendingCallLogOutcome(_),
          g = f.callLogMessage,
          h = f.pendingOutcome;
        (await o("WAWebDBStoreMessageOrphans").storeMessageOrphans(
          [g],
          function (e) {
            return e.id;
          },
        ),
          o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
            g.id,
            h,
          ),
          o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
            e.id,
            i.pendingOutcome,
          ),
          o("WALogger").LOG(
            P ||
              (P = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] orphaned for placeholder callId=",
                "",
              ])),
            a,
          ));
      } catch (e) {
        o("WALogger")
          .ERROR(
            N ||
              (N = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] storeMessageOrphans failed for callId=",
                "",
              ])),
            a,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("voip-orphan-store-fail");
      }
      return !0;
    }
    function De(e, t) {
      return e != null && t.t !== e ? babelHelpers.extends({}, t, { t: e }) : t;
    }
    function xe(e, t) {
      return e ===
        o("WAWebCallLogMsgData.flow").CallOutcome.AcceptedElsewhere &&
        t.kind === "callLog" &&
        t.callOutcome === o("WAWebCallLogMsgData.flow").CallOutcome.Missed
        ? babelHelpers.extends({}, t, {
            callOutcome: o("WAWebCallLogMsgData.flow").CallOutcome
              .AcceptedElsewhere,
          })
        : t;
    }
    function $e(e, t) {
      return e === !1 && t.kind === "callLog" && t.screenedElsewhere === !0
        ? babelHelpers.extends({}, t, { screenedElsewhere: !1 })
        : t;
    }
    ((l.markCallIdProcessed = O),
      (l.isCallIdAlreadyProcessed = B),
      (l.getOutOfOrderSafeCallLogViewMode = W),
      (l.updateVoipCallLogOutcomeImpl = V),
      (l.updateOngoingVoipCallLogImpl = H),
      (l.writeHistorySyncVoipCallLogMessage = K),
      (l.writeVoipCallLogMessageImpl = Q),
      (l.isNewCallLogKeptOutOfRestrictedChat = Y),
      (l.isCallLogKeptOutOfRestrictedChat = Z),
      (l.withCallLogOrphanWriteTurn = ie),
      (l.cacheCallLogMessage = se),
      (l.replayDeferredCallLogOutcome = ue),
      (l.waitForEagerCallLogPersist = Le));
  },
  98,
);
