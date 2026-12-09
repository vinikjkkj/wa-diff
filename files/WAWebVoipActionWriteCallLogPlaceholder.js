__d(
  "WAWebVoipActionWriteCallLogPlaceholder",
  [
    "JSResourceForInteraction",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebCallLogMsgData.flow",
    "WAWebCmd",
    "WAWebDBGetByParentMsgKey",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebGetMessageCache",
    "WAWebHandleMsgTypes",
    "WAWebLazyLoadedRetriable",
    "WAWebMsgCollection",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebNullFunc",
    "WAWebPromiseQueue",
    "WAWebRegionReadinessSignals",
    "WAWebReleaseToEventLoop",
    "WAWebSchemaMessageOrphans",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebVoipActionSurfaceCallLogChat",
    "WAWebVoipActionWriteCallLogImpl",
    "WAWebVoipAddCallLogMsgToChat",
    "WAWebVoipBackendCallLogPlaceholderTargetResolver",
    "WAWebVoipBackendCallLogTargetResolver",
    "WAWebVoipCallLogPlaceholderTracker",
    "WAWebVoipCallsTabPanelManager",
    "WAWebVoipPendingCallLogOutcome",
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
      h = !1,
      y = null,
      C = new (o("WAWebPromiseQueue").PromiseQueue)(),
      b = 30 * 1e3,
      v = 500,
      S = 30 * 1e3,
      R = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebVoipActionPrefetchCallOfferPlaceholderTarget",
        )
          .__setRef("WAWebVoipActionWriteCallLogPlaceholder")
          .load();
      }, "VoipPrefetchCallOfferPlaceholderTarget"),
      L = null,
      E = new Set();
    function k(e) {
      return (
        E.add(e.callId),
        R().then(
          function (t) {
            var n = t.prefetchCallOfferPlaceholderTarget,
              r = t.takePrefetchedPlaceholderTarget;
            ((L = r), E.delete(e.callId) && n(e));
          },
          function () {
            E.delete(e.callId);
          },
        )
      );
    }
    async function I(t) {
      E.delete(t.callId);
      var n = L == null ? void 0 : L(t.callId),
        r = N(t);
      if (n == null || (await D(n.target, r ? 0 : v))) {
        await x(t, T(t, n == null ? void 0 : n.target));
        return;
      }
      if (r) {
        (n.abandon(), await x(t, P(t)));
        return;
      }
      (o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[voip] placeholder ",
              ": chat lookup still running after ",
              "ms, cached once it finishes",
            ])),
          t.callId,
          v,
        )
        .tags("non-sad")
        .sendLogs("voip-placeholder-target-slow", { sampling: 0.01 }),
        x(t, T(t, n.target, F)));
    }
    async function T(e, t, n) {
      var r =
        t == null
          ? null
          : await o("WAPromiseTimeout")
              .promiseTimeout(t, S)
              .catch(o("WAWebNullFunc").returnNull);
      return r != null ? r : (await (n == null ? void 0 : n()), P(e));
    }
    async function D(e, t) {
      try {
        return (await o("WAPromiseTimeout").promiseTimeout(e, t), !0);
      } catch (e) {
        return !(e instanceof o("WACustomError").TimeoutError);
      }
    }
    async function x(e, t) {
      var n = e.callCreator,
        a = e.callId,
        i = e.groupJid,
        l = e.isVideoCall,
        c = e.t,
        d = a;
      try {
        var m = await t,
          p = m.chatId,
          _ = m.fromMe,
          f = m.msgKeyId,
          g = m.participant;
        d = $(a, f);
        var h = i != null ? i : p,
          y = {
            type: o("WAWebMsgType").MSG_TYPE.CALL_LOG,
            kind: o("WAWebMsgType").MsgKind.CallLog,
            viewMode:
              o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME,
            callOutcome: o("WAWebCallLogMsgData.flow").CallOutcome.Unknown,
            isVideoCall: l,
            callCreator: n,
            from: n,
            t: c,
            id: new (r("WAWebMsgKey"))({
              remote: h,
              fromMe: _,
              id: f,
              participant: g,
            }),
            to: h,
          },
          C = await o(
            "WAWebVoipBackendCallLogTargetResolver",
          ).resolveCallLogMessageTarget(y),
          b = C.id.remote,
          v = o("WAWebMsgCollection").MsgCollection.get(C.id);
        if (v != null) {
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] placeholder ",
                ": ICCE exists, skip",
              ])),
            a,
          ),
            o("WAWebVoipCallLogPlaceholderTracker").markPlaceholderResolved(d),
            v.viewMode ===
              o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME &&
              o(
                "WAWebVoipUnresolvedPlaceholderLoadable",
              ).scheduleUnresolvedPlaceholderCheckLoadable(C.id),
            o("WAWebVoipActionWriteCallLogImpl").replayDeferredCallLogOutcome(
              b,
              C,
            ));
          return;
        }
        if (
          await o(
            "WAWebVoipActionWriteCallLogImpl",
          ).isCallLogKeptOutOfRestrictedChat(C.id)
        ) {
          (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] placeholder ",
                ": restricted chat, skip",
              ])),
            a,
          ),
            o("WAWebVoipCallLogPlaceholderTracker").markPlaceholderResolved(d),
            o("WAWebVoipActionWriteCallLogImpl")
              .withCallLogOrphanWriteTurn(C, function () {
                return V(C.id);
              })
              .catch(function (e) {
                return H(a, e);
              }));
          return;
        }
        M(d, b, C);
      } catch (e) {
        (o("WAWebVoipCallLogPlaceholderTracker").markPlaceholderResolved(d),
          H(a, e));
      }
    }
    function $(e, t) {
      return (
        t !== e &&
          (o("WAWebVoipCallLogPlaceholderTracker").markPlaceholderPending(t),
          o("WAWebVoipCallLogPlaceholderTracker").markPlaceholderResolved(e)),
        t
      );
    }
    async function P(e) {
      var t = e.callCreator,
        n = e.callId,
        r = e.groupJid,
        a = N(e)
          ? await o(
              "WAWebVoipBackendCallLogPlaceholderTargetResolver",
            ).getCallLogPlaceholderTargetDetails({
              callCreatorWid: t,
              callId: n,
              groupJid: r,
            })
          : null;
      return a != null
        ? a
        : await o(
            "WAWebVoipBackendCallLogTargetResolver",
          ).getCallLogTargetDetails({
            callCreatorWid: t,
            callId: n,
            groupJid: r,
          });
    }
    function N(e) {
      var t = e.callId,
        n = e.groupJid;
      return (
        n != null &&
        o("WAWebVoipTransferredCallRegistry").getTransferredCallRoot(t) == null
      );
    }
    function M(e, t, n) {
      var a = o("WAWebCmd").Cmd.isOfflineDeliveryEnd,
        i = F();
      a || B(i);
      var l = o("WAWebVoipActionWriteCallLogImpl").cacheCallLogMessage(t, n, a),
        s = l.shown,
        u = l.stored;
      u.catch(function (t) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] placeholder cache write failed for callId=",
                "",
              ])),
            e,
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("voip-placeholder-cache-write-fail");
      })
        .then(function () {
          return s;
        })
        .then(function () {
          return i;
        })
        .then(function () {
          return w(function () {
            return W(e, t, n);
          });
        })
        .then(function () {
          return o(
            "WAWebVoipActionWriteCallLogImpl",
          ).replayDeferredCallLogOutcome(t, n);
        })
        .catch(function (t) {
          (o("WAWebVoipCallLogPlaceholderTracker").markPlaceholderResolved(e),
            H(e, t));
        });
    }
    function w(e) {
      var t = Promise.resolve();
      return C.enqueue(function () {
        return (
          (t = o("WAWebReleaseToEventLoop").releaseToEventLoop().then(e)),
          o("WAPromiseTimeout").promiseTimeout(t, b).catch(A)
        );
      }).then(function () {
        return t;
      });
    }
    function A(e) {
      e instanceof o("WACustomError").TimeoutError &&
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] placeholder merge still running after ",
                "ms",
              ])),
            b,
          )
          .tags("non-sad")
          .sendLogs("voip-placeholder-merge-turn-timeout");
    }
    function F() {
      return o("WAWebCmd").Cmd.isOfflineDeliveryEnd
        ? Promise.resolve()
        : (y == null &&
            (y = O().finally(function () {
              y = null;
            })),
          y);
    }
    function O() {
      var e = new AbortController();
      return o("WAPromiseTimeout")
        .promiseTimeout(
          o("WAWebRegionReadinessSignals")
            .waitForOfflineDeliveryEnd(e.signal)
            .catch(r("WAWebNoop")),
          o("WAWebEventsWaitForOfflineDeliveryEnd").OFFLINE_RESUME_WAIT_TIMEOUT,
        )
        .then(r("WAWebNoop"), function () {
          (e.abort(),
            o("WALogger")
              .WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[voip] offline delivery end not reported after ",
                    "ms",
                  ])),
                o("WAWebEventsWaitForOfflineDeliveryEnd")
                  .OFFLINE_RESUME_WAIT_TIMEOUT,
              )
              .tags("non-sad")
              .sendLogs("voip-placeholder-delivery-end-timeout", {
                sampling: 0.01,
              }));
        });
    }
    function B(e) {
      h ||
        ((h = !0),
        e.then(function () {
          ((h = !1),
            o("WAWebGetMessageCache").getMessageCache().createSnapshot());
        }));
    }
    async function W(e, t, n) {
      var r = !1,
        a = !1;
      try {
        await o("WAWebVoipActionWriteCallLogImpl").withCallLogOrphanWriteTurn(
          n,
          async function () {
            try {
              ((a = await o(
                "WAWebVoipActionWriteCallLogImpl",
              ).isNewCallLogKeptOutOfRestrictedChat(n.id)),
                a
                  ? (o("WALogger").LOG(
                      p ||
                        (p = babelHelpers.taggedTemplateLiteralLoose([
                          "[voip] placeholder ",
                          ": restricted chat, merge skipped",
                        ])),
                      e,
                    ),
                    await V(n.id))
                  : (r = await q(t, n)));
            } finally {
              o("WAWebVoipCallLogPlaceholderTracker").markPlaceholderResolved(
                e,
              );
            }
          },
        );
      } catch (t) {
        (o("WAWebVoipCallLogPlaceholderTracker").markPlaceholderResolved(e),
          H(e, t));
      }
      a
        ? o(
            "WAWebVoipUnresolvedPlaceholderLoadable",
          ).uncountUnresolvedPlaceholderNowLoadable(n.id)
        : r ||
          o(
            "WAWebVoipUnresolvedPlaceholderLoadable",
          ).scheduleUnresolvedPlaceholderCheckLoadable(n.id);
    }
    async function q(e, t) {
      var n = t.id.id,
        a = await o("WAWebDBGetByParentMsgKey").getMessageOrphansByParentMsgKey(
          t.id,
        ),
        i;
      a.length > 0
        ? ((i = U(
            babelHelpers.extends({}, a[0].parsedMsgPayload, {
              id: t.id,
              t: t.t,
            }),
          )),
          o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] placeholder ",
                ": merged with orphan",
              ])),
            n,
          ))
        : ((i = t),
          o("WALogger").LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] placeholder ",
                ": writing hidden ICCE",
              ])),
            n,
          ));
      var l = o("WAWebVoipPendingCallLogOutcome").mergePendingCallLogOutcome(i),
        s = l.callLogMessage,
        u = l.pendingOutcome,
        c = await o("WAWebVoipAddCallLogMsgToChat").addVoipCallLogMsgToChat(
          e,
          s,
          {
            messageOverwriteOption: o("WAWebHandleMsgTypes")
              .MessageOverwriteOption.VOIP_CALL_LOG,
          },
        );
      return (
        c != null &&
          u != null &&
          s.id != null &&
          o("WAWebVoipPendingCallLogOutcome").clearPendingCallLogOutcome(
            s.id,
            u,
          ),
        a.length > 0 &&
          (await o("WAWebSchemaMessageOrphans")
            .getMessageOrphanTable()
            .bulkRemove(
              a.map(function (e) {
                return e.msgKey;
              }),
            )),
        c != null &&
          (await o(
            "WAWebVoipActionSurfaceCallLogChat",
          ).maybeSurfaceCallLogChatInChatList(e, s)),
        r("WAWebVoipCallsTabPanelManager").trigger("onWriteCallLogMessage", c),
        c != null &&
          o("WAWebViewModeUtils").isViewModeVisibleInSurface(
            o("WAWebViewMode.flow").ViewModeSurface.CHAT,
            s.viewMode,
          )
      );
    }
    function U(e) {
      return e.viewMode === o("WAWebViewMode.flow").ViewModeType.VISIBLE
        ? babelHelpers.extends({}, e, {
            viewMode:
              o("WAWebViewMode.flow").ViewModeType
                .CALL_LOG_OFFLINE_RESUME_PROMOTED,
          })
        : o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.CHAT,
              e.viewMode,
            )
          ? e
          : babelHelpers.extends({}, e, {
              viewMode:
                o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OFFLINE_RESUME,
            });
    }
    async function V(e) {
      var t = await o(
        "WAWebDBGetByParentMsgKey",
      ).getMessageOrphansByParentMsgKey(e);
      t.length > 0 &&
        (await o("WAWebSchemaMessageOrphans")
          .getMessageOrphanTable()
          .bulkRemove(
            t.map(function (e) {
              return e.msgKey;
            }),
          ));
    }
    function H(e, t) {
      o("WALogger")
        .ERROR(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "[voip] placeholder resolve failed for callId=",
              "",
            ])),
          e,
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("voip-placeholder-resolve-fail");
    }
    ((l.PLACEHOLDER_TARGET_SLOT_WAIT_MS = v),
      (l.MAX_PLACEHOLDER_TARGET_WAIT_MS = S),
      (l.prefetchCallOfferPlaceholderTargetLoadable = k),
      (l.writeCallOfferPlaceholder = I));
  },
  98,
);
