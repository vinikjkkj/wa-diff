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
                C = Ee(i),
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
      if (Ee(a)) {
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
    async function K(e, t, n, a, i, l) {
      (a === void 0 && (a = !1),
        i === void 0 && (i = !1),
        l === void 0 && (l = !1));
      var s = e,
        u = o(
          "WAWebVoipCallLogOrderingAdmission",
        ).takeOrderingHiddenOriginalViewMode(t),
        c = o("WAWebVoipCallLogOrderingAdmission").takeOrderingPolicyContext(t),
        d = null,
        m = be(t),
        p = o("WAWebVoipPhaseTracker").beginPostCallWork();
      try {
        var _,
          f = await o("WAWebChatGetExistingBridge").getExisting(s);
        if (
          (f && f.ephemeralDuration != null
            ? (_ = babelHelpers.extends({}, t, {
                ephemeralDuration: f.ephemeralDuration,
              }))
            : (_ = t),
          o("WAWebVoipActivityTracker").trackUiActivity(
            o("WAWebVoipActivityTracker").VoipUiActivity.ICCE_WRITE_CALL_LOG,
          ),
          m != null && (await m.waitForPrevious),
          await ke(_, l))
        )
          return null;
        if ((m == null || m.release(), a && !n)) {
          var S = o(
              "WAWebVoipPendingCallLogOutcome",
            ).mergePendingCallLogOutcome(_),
            R = S.callLogMessage,
            L = S.pendingOutcome,
            E =
              f != null
                ? f
                : (
                    await o("WAWebFindChatAction").findOrCreateLatestChat(
                      s,
                      "voipCallLog",
                      {
                        buildFirstIncomingMsg: function (t) {
                          return o(
                            "WAWebVoipCallLogMessageTarget",
                          ).withCallLogChatId(R, t);
                        },
                      },
                    )
                  ).chat;
          if (
            ((s = E.id),
            (_ = o("WAWebVoipCallLogMessageTarget").withCallLogChatId(R, s)),
            Q(E, _.id))
          ) {
            var k = await ne(_, c);
            u != null || (u = k.originalViewMode);
            var I = await o(
                "WAWebVoipLiveRootCallLogState",
              ).withNativeLiveRootViewMode(await de(k.message)),
              T = o("WAWebMsgCollection").MsgCollection.add(
                babelHelpers.extends({}, I),
              )[0];
            if (T)
              return (
                o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
                  R.id,
                  L,
                ),
                o("WALogger").LOG(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "[voip] call log in-mem, async IDB persist scheduled",
                    ])),
                ),
                ve({
                  callLogMessage: I,
                  chat: E,
                  msg: T,
                  orderingHiddenOriginalViewMode: u,
                  orderingWriteContext: c,
                }),
                T
              );
          }
        }
        var D = new (o("WAResolvable").Resolvable)(),
          x = Date.now();
        o("WAWebMessageQueue")
          .onMessageQueue({
            chatWid: s,
            isOffline: n,
            msgCategory: null,
            skipOfflineWait: !0,
            action: async function () {
              var e = Date.now() - x;
              (o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "[voip-order] q ",
                    " ms=",
                    " off=",
                    " end=",
                    "",
                  ])),
                _.id.id,
                e,
                n,
                o("WAWebCmd").Cmd.isOfflineDeliveryEnd,
              ),
                o("WAWebVoipActivityTracker").trackUiActivity(
                  o("WAWebVoipActivityTracker").VoipUiActivity
                    .ICCE_WRITE_CALL_LOG_QUEUED,
                ));
              var t = P(_, f)
                .then(function (t) {
                  var n = Date.now() - x,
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
                    _.id.id,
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
                    D.resolve(t));
                })
                .catch(function (e) {
                  (o("WALogger")
                    .ERROR(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "[voip-order] fail ",
                          "",
                        ])),
                      _.id.id,
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("voip-callog-write-failed"),
                    D.resolve(null));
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
        var $ = await D.promise;
        return (oe(d), $);
      } finally {
        (m == null || m.release(),
          o("WAWebVoipPhaseTracker").endPostCallWork(p));
      }
      async function P(e, t) {
        n || (await o("WAWebReleaseToEventLoop").releaseToEventLoop());
        var a = o("WAWebVoipPendingCallLogOutcome").mergePendingCallLogOutcome(
            e,
          ),
          s = await o(
            "WAWebVoipBackendCallLogTargetResolver",
          ).resolveCallLogMessageTarget(a.callLogMessage),
          m = s.id.remote,
          p = await X(s.id, t);
        if (l && (await z(s.id)))
          return (
            p ||
              (await o(
                "WAWebVoipLiveRootCallLogState",
              ).reactivateExistingNativeRoot(s)),
            o("WALogger").LOG(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log create skipped; row exists for ",
                  "",
                ])),
              s.id.id,
            ),
            null
          );
        if (p)
          return (
            o("WALogger").LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[voip] call log create skipped; restricted chat for ",
                  "",
                ])),
              s.id.id,
            ),
            null
          );
        var _ = o("WAWebVoipPendingCallLogOutcome").mergePendingCallLogOutcome(
            s,
          ),
          f = _.callLogMessage,
          g = _.pendingOutcome;
        if (n)
          return (
            await ie({ callLogMessage: f, chatId: m, pendingOutcome: g }),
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
        var h = await ue({
            callLogMessage: f,
            chatId: m,
            pendingOutcome: g,
            skipIdbPersistForUpdate: i,
            orderingWriteContext: c,
          }),
          y = h.msg,
          C = h.originalViewMode,
          S = h.surface;
        if (
          (u != null || (u = C),
          (d = re(y, S, u)),
          y != null &&
            o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
              e.id,
              a.pendingOutcome,
            ),
          S === "promoted" || (S === "created" && !i))
        ) {
          var R, L;
          await o(
            "WAWebVoipActionSurfaceCallLogChat",
          ).maybeSurfaceCallLogChatInChatList(
            (R = y == null ? void 0 : y.id.remote) != null ? R : m,
            (L = y == null ? void 0 : y.toJSON()) != null ? L : f,
          );
        }
        return (
          r("WAWebVoipCallsTabPanelManager").trigger(
            "onWriteCallLogMessage",
            y,
          ),
          y
        );
      }
    }
    function Q(e, t) {
      return o("WAWebMsgCollection").MsgCollection.get(t) == null && !Z(e, t);
    }
    async function X(e, t) {
      return (await J(e, t)) && !(await Y(e));
    }
    async function Y(e) {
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
    async function J(e, t) {
      var n =
        (t == null ? void 0 : t.id.equals(e.remote)) === !0
          ? t
          : await o("WAWebChatGetExistingBridge").getExisting(e.remote);
      return n != null && Z(n, e);
    }
    function Z(e, t) {
      return (
        o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(e) && !ee(t)
      );
    }
    function ee(e) {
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
          (t.msg != null ? t.msg.id.equals(e) : te(t, e.remote))
        );
      });
    }
    function te(e, t) {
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
    async function ne(e, t) {
      return t == null
        ? { message: e }
        : t.policy.recheckStoredCallLogOrdering(e, t);
    }
    function re(e, t, n) {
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
    function oe(e) {
      e != null &&
        o(
          "WAWebVoipUnresolvedPlaceholderLoadable",
        ).scheduleOrderingHiddenCallLogAlertLoadable(e);
    }
    async function ae(e, t) {
      var n = be(e);
      try {
        return (await (n == null ? void 0 : n.waitForPrevious), await t());
      } finally {
        n == null || n.release();
      }
    }
    async function ie(e) {
      var t = e.callLogMessage,
        n = e.chatId,
        r = e.pendingOutcome;
      (await le(n, t, !1).stored,
        o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(t.id, r),
        await se(n, t));
    }
    function le(e, t, n) {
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
    async function se(e, t) {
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
    async function ue(e) {
      var t = e.callLogMessage,
        n = e.chatId,
        r = e.orderingWriteContext,
        a = e.pendingOutcome,
        i = e.skipIdbPersistForUpdate,
        l = await ne(t, r),
        s = l.message,
        u = o("WAWebMsgCollection").MsgCollection.get(s.id);
      if (u == null) {
        var c = await o("WAWebVoipAddCallLogMsgToChat").addVoipCallLogMsgToChat(
          n,
          await o("WAWebVoipLiveRootCallLogState").withNativeLiveRootViewMode(
            await de(l.message),
          ),
        );
        return (
          c != null &&
            (o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
              s.id,
              a,
            ),
            ce(c.id)),
          {
            msg: c,
            surface: c != null ? "created" : "none",
            originalViewMode: l.originalViewMode,
          }
        );
      }
      var d =
          u.viewMode ===
            o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME ||
          u.viewMode ===
            o("WAWebViewMode.flow").ViewModeType
              .CALL_LOG_OFFLINE_RESUME_PROMOTED,
        m = Ce(d, u.viewMode, s.viewMode),
        p = he(u.viewMode, s.viewMode),
        _ = await o("WAWebVoipLiveRootCallLogState").withNativeLiveRootViewMode(
          me(d, u, s),
        );
      ye(d, u.viewMode, _.viewMode);
      var f = Ie(
        u.t,
        o("WAWebVoipLiveRootCallLogState").preserveCallParticipants(
          u.callParticipants,
          De(u.screenedElsewhere, Te(u.callOutcome, _)),
        ),
      );
      return (
        i
          ? await u.applyUpdate(f)
          : await Promise.all([
              u.applyUpdate(f),
              await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
                chatId: n,
                newMsg: f,
                handleSingleMsgOrigin: "voipNotification",
                messageOverwriteOption: o("WAWebHandleMsgTypes")
                  .MessageOverwriteOption.VOIP_CALL_LOG,
              }),
            ]),
        o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(s.id, a),
        p &&
          o(
            "WAWebVoipUnresolvedPlaceholderLoadable",
          ).countShownPlaceholderAgainLoadable(s.id),
        { msg: u, surface: m ? "promoted" : "none" }
      );
    }
    async function ce(e) {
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
    async function de(e) {
      if (
        e.id.remote.isGroup() ||
        e.viewMode ===
          o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER
      )
        return e;
      var t = await o("WAWebDBMsgUtils").getMsgByMsgKey(e.id);
      return t == null ||
        t.viewMode !==
          o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER ||
        _e(null, t, e)
        ? e
        : babelHelpers.extends({}, e, {
            viewMode:
              o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER,
          });
    }
    function me(e, t, n) {
      if (pe(t, n))
        return babelHelpers.extends({}, n, {
          viewMode: o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER,
        });
      var r = fe(e, t.viewMode, n.viewMode);
      return r === n.viewMode
        ? n
        : babelHelpers.extends({}, n, { viewMode: r });
    }
    function pe(e, t) {
      return (
        e.viewMode ===
          o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER &&
        !_e(e, t, t)
      );
    }
    function _e(e, t, n) {
      return (
        n.callOutcome === o("WAWebCallLogMsgData.flow").CallOutcome.Ongoing &&
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          n.viewMode,
        ) &&
        j(e, t)
      );
    }
    function fe(e, t, n) {
      return e && n === o("WAWebViewMode.flow").ViewModeType.VISIBLE
        ? o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME_PROMOTED
        : t != null &&
            ge(t) &&
            !o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.CHAT,
              n,
            )
          ? t
          : n;
    }
    function ge(e) {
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
    function he(e, t) {
      return (
        e ===
          o("WAWebViewMode.flow").ViewModeType
            .CALL_LOG_OFFLINE_RESUME_UNCOUNTED &&
        t === o("WAWebViewMode.flow").ViewModeType.VISIBLE
      );
    }
    function ye(e, t, n) {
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
    function Ce(e, t, n) {
      return (
        n === o("WAWebViewMode.flow").ViewModeType.VISIBLE &&
        (e ||
          t ===
            o("WAWebViewMode.flow").ViewModeType
              .CALL_LOG_OFFLINE_RESUME_UNCOUNTED)
      );
    }
    function be(e) {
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
    async function ve(e) {
      var t = e.callLogMessage,
        n = e.chat,
        a = e.msg,
        i = e.orderingHiddenOriginalViewMode,
        l = e.orderingWriteContext,
        s = i,
        u = n.id,
        c = Date.now(),
        d = null,
        m = Re(a);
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
                p = await ne(t, l);
              (s != null || (s = p.originalViewMode),
                (i = await o(
                  "WAWebVoipLiveRootCallLogState",
                ).withNativeLiveRootViewMode(await de(p.message))),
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
                ce(a.id),
                await o(
                  "WAWebVoipLiveRootCallLogState",
                ).recoverSwitchEntryStateFromRow(a),
                n.msgs.add(a),
                (d = re(a, "created", s)),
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
              oe(d));
          }),
        })
        .catch(m.handleQueueError);
    }
    function Se(e) {
      var t = F.get(e.id);
      return t == null
        ? Promise.resolve()
        : t.then(function () {
            return Se(e);
          });
    }
    function Re(e) {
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
              Le(a));
          },
        }
      );
    }
    function Le(e) {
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
    function Ee(e) {
      return (
        o(
          "WAWebVoipCallLogPlaceholderTracker",
        ).isOfflineCallLogOrderingEnabled() &&
        o("WAWebVoipCallLogPlaceholderTracker").isPlaceholderPending(e.id)
      );
    }
    async function ke(e, t) {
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
            De(u, Te(s, l)),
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
    function Ie(e, t) {
      return e != null && t.t !== e ? babelHelpers.extends({}, t, { t: e }) : t;
    }
    function Te(e, t) {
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
    function De(e, t) {
      return e === !1 && t.kind === "callLog" && t.screenedElsewhere === !0
        ? babelHelpers.extends({}, t, { screenedElsewhere: !1 })
        : t;
    }
    ((l.markCallIdProcessed = O),
      (l.isCallIdAlreadyProcessed = B),
      (l.getOutOfOrderSafeCallLogViewMode = W),
      (l.updateVoipCallLogOutcomeImpl = V),
      (l.updateOngoingVoipCallLogImpl = H),
      (l.writeVoipCallLogMessageImpl = K),
      (l.isNewCallLogKeptOutOfRestrictedChat = X),
      (l.isCallLogKeptOutOfRestrictedChat = J),
      (l.withCallLogOrphanWriteTurn = ae),
      (l.cacheCallLogMessage = le),
      (l.replayDeferredCallLogOutcome = se),
      (l.waitForEagerCallLogPersist = Se));
  },
  98,
);
