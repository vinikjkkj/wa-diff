__d(
  "WAWebHandleRetryRequest",
  [
    "WAJids",
    "WALogger",
    "WAWebAeaModuleLoadObserver",
    "WAWebAeaRollout",
    "WAWebApiContact",
    "WAWebApiDeviceList",
    "WAWebCoexV2BotWid",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebHandleRetryRequestNonMigratedLog",
    "WAWebManageE2ESessionsJob",
    "WAWebMdRetryFromUnknownDeviceWamEvent",
    "WAWebMessageQueue",
    "WAWebMessageQueueTimeout",
    "WAWebMsgGetters",
    "WAWebOutgoingMessage",
    "WAWebPQGatingUtils",
    "WAWebPostMessageHighRetryCountMetric",
    "WAWebProcessRetryKeyBundle",
    "WAWebRetryRequestChatResolution",
    "WAWebSendFailureError",
    "WAWebSendMsgQueueMap",
    "WAWebSendRetryMsgJob",
    "WAWebSessionScope",
    "WAWebSharedPrekeyBundle",
    "WAWebSharedPrekeyBundleGating",
    "WAWebSignal",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebStatusSessionGatingUtils",
    "WAWebUpdateLocalSignalSession",
    "WAWebUserUtils",
    "WAWebVoipCallKeySessionScope",
    "WAWebVoipStackInterface",
    "WAWebWamEnumDeviceType",
    "WAWebWidFactory",
    "WAWebWorkCopyRetry",
    "WAWebWorkTransportBot",
    "cr:10198",
    "cr:17732",
    "cr:17733",
    "cr:627",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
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
      b = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "AccountCategory",
        function () {
          return n("cr:17733");
        },
      ),
      v = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "IdentityChangeBaseline",
        function () {
          return n("cr:17732");
        },
      ),
      S = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "SendReconciler",
        function () {
          return n("cr:627");
        },
      );
    async function R(t, a) {
      var i = await o("WAWebRetryRequestChatResolution").getActualChatInfo(t);
      if (i.error) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "handleMessageRetryRequest: no chat info found for incoming retry request. error: ",
                "",
              ])),
            i.error,
          )
          .sendLogs(
            await o(
              "WAWebHandleRetryRequestNonMigratedLog",
            ).buildNoChatInfoSendLogsArg(t),
          );
        return;
      }
      var l = i.accountLid,
        c = i.chat,
        d = i.from,
        m = i.lidOrigin,
        p = t.from;
      t.from = d;
      var _ = t.participant,
        f = t.recipient,
        g = t.retryCount,
        h = t.type,
        y,
        C = await o("WAWebMessageQueue")
          .onMessageQueue({
            chatWid: c,
            isOffline: !1,
            msgCategory: null,
            action: async function () {
              var e = !1;
              try {
                var i = p.isStatus() || c.isStatus(),
                  C = T(t, i),
                  b = C
                    ? o("WAWebProcessRetryKeyBundle").loadGroupSentMessage(
                        c,
                        t.originalMsgId,
                      )
                    : Promise.resolve(null);
                if (C) {
                  var v;
                  y =
                    (v = o(
                      "WAWebGroupRootKeyEntryPoints",
                    ).maybeAdmitGroupProtocolRetry(c, b, t)) == null
                      ? void 0
                      : v.catch(function (e) {
                          throw (L(e), e);
                        });
                }
                var S = await b,
                  R =
                    (S == null ? void 0 : S.msgRecord.data.isGroupStatus) ===
                    !0,
                  k = i || R,
                  I = k
                    ? o("WAWebStatusSessionGatingUtils").getStatusSessionScope()
                    : a != null
                      ? a
                      : await o(
                          "WAWebVoipCallKeySessionScope",
                        ).resolveCallRetrySessionScope(t),
                  D = k ? I : void 0;
                (o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "handleRetryRequest: receivedFrom=",
                      " chat=",
                      " sessionScope=",
                      "",
                    ])),
                  p.toLogString(),
                  c.toLogString(),
                  I,
                ),
                  (e = !0));
                var $ = await y;
                if (((e = !1), $ != null)) return $;
                var P = await x(c, t, I);
                if (P == null) return;
                var N = P.originalMsgId,
                  M = P.requester;
                r("gkx")("26258") ||
                  n("cr:10198") == null ||
                  n("cr:10198").injectDebug(
                    c,
                    "RetryReceiptReceived",
                    "originalMsgId:" + N + " - requester:" + M.toString(),
                  );
                e: {
                  if (h === "enc_rekey_retry") {
                    var w = await o(
                      "WAWebVoipStackInterface",
                    ).getVoipStackInterface();
                    await (w == null
                      ? void 0
                      : w.resendEncRekeyRetry(d.toString({ legacy: !0 }), g));
                    break e;
                  }
                  if (h === "voip_1x1_retry") return;
                  if (h === "retry") {
                    await E({
                      accountLid: l,
                      chat: c,
                      groupSentMessage: S,
                      lidOrigin: m,
                      participant: _,
                      receivedFrom: p,
                      recipient: f,
                      retryCount: g,
                      retryResult: P,
                      sessionScope: I,
                      wamSessionScope: D,
                    });
                    break e;
                  }
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      h,
                  );
                }
              } catch (t) {
                var A;
                if (e) throw t;
                (o("WALogger").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "handleMessageRetryRequest error: ",
                      "",
                    ])),
                  t,
                ),
                  (A = o("WAWebSendFailureError").getSendPreconditionFailure(
                    t,
                  )) == null ||
                    A.error.logPreconditionFailure({
                      isManualRetry: !1,
                      path: p.equals(
                        o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID,
                      )
                        ? "coex_retry"
                        : "retry",
                    }));
              }
            },
          })
          .catch(function (e) {
            return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
              e,
              "retry_request",
            );
          }),
        b = C != null ? C : await y;
      if (
        (b == null || b.run == null || b.run().catch(L), C == null && b == null)
      )
        return C;
    }
    function L(e) {
      o("WALogger")
        .WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] outgoing protocol retry did not complete",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("group-root-key-protocol-retry-failed", { sampling: 0.01 });
    }
    async function E(e) {
      var t,
        n = e.accountLid,
        r = e.chat,
        a = e.groupSentMessage,
        i = e.lidOrigin,
        l = e.participant,
        s = e.receivedFrom,
        u = e.recipient,
        c = e.retryCount,
        m = e.retryResult,
        p = e.sessionScope,
        _ = e.wamSessionScope,
        f = m.identity,
        g = m.isLidBot,
        h = m.isPq,
        y = m.originalMsgId,
        C = m.previousIdentityKey,
        v = m.requester,
        S = n != null ? n : o("WAWebWorkCopyRetry").getWorkCopyRetryLid(v, r),
        R = await o("WAWebProcessRetryKeyBundle").getMsgIfAuthorized({
          accountLid: S,
          chat: r,
          identity: f,
          isPq: h,
          loadedSentMessage: a != null ? a : void 0,
          originalMsgId: y,
          requester: v,
          retryCount: c,
          sessionScope: _,
        }),
        L =
          R == null
            ? o("WAWebApiContact").getAlternateDeviceWid(
                o("WAWebWidFactory").createDeviceWidFromWidOrThrow(v),
              )
            : null;
      if (
        (L &&
          (R = await o("WAWebProcessRetryKeyBundle").getMsgIfAuthorized({
            chat: r,
            identity: f,
            isAlternateRequester: !0,
            isPq: h,
            originalMsgId: y,
            requester: L,
            retryCount: c,
            sessionScope: _,
          })),
        R == null)
      ) {
        o("WALogger").WARN(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "handleMessageRetryRequest retry not authorized",
            ])),
        );
        return;
      }
      var E = R,
        I = E.msgRecord,
        T = E.retryContext,
        x = k(v, C, f, R.isIdentityChangedSinceSend);
      if (
        !(await D(
          ((t = b()) == null ? void 0 : t.isAeaBotAccount(r)) === !0
            ? o("WAWebWidFactory").asUserWidOrThrow(v)
            : S != null
              ? S
              : r,
          v,
          I,
          x,
          f == null ? void 0 : f.identityKey,
          R.primaryWithoutDelivery === !0
            ? {
                keyBeforePreparation: C,
                rangeIndicatesKeyChange: R.isIdentityChangedSinceSend,
              }
            : void 0,
        ))
      ) {
        var $ = {
          to: s,
          participant: l,
          msgRecord: I,
          retryContext: T,
          retryCount: c,
          isLidBot: g,
          sessionScope: p,
        };
        (u && ($.recipient = u),
          i && ($.lidOrigin = i),
          S && ($.accountLid = S),
          R.identityPin != null && ($.identityKey = R.identityPin),
          await o("WAWebSendRetryMsgJob").sendRetry($));
      }
    }
    function k(e, t, n, r) {
      return I(e)
        ? !1
        : t == null || t !== (n == null ? void 0 : n.identityKey) || r;
    }
    function I(e) {
      return (
        e.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID) ||
        e.equals(o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID) ||
        o("WAWebSharedPrekeyBundle").shouldEncryptWithSharedPrekeyBundle(e)
      );
    }
    function T(e, t) {
      var n = e.retryCount,
        r = e.type;
      return (
        !t &&
        n < o("WAWebPostMessageHighRetryCountMetric").MAX_RETRY &&
        r !== "enc_rekey_retry" &&
        r !== "voip_1x1_retry"
      );
    }
    async function D(e, t, n, a, i, l) {
      var s,
        u = S();
      if (
        u == null ||
        ((s = b()) == null ? void 0 : s.isRegularUserOrAeaBot(e)) !== !0 ||
        o("WAWebUserUtils").isMeAccount(t)
      )
        return !1;
      try {
        var c = await u.isAeaRetryBlocked(
          babelHelpers.extends(
            {
              recipient: e,
              message: o("WAWebOutgoingMessage").createOutgoingMessageProtobuf(
                o("WAWebOutgoingMessage").OutgoingMessageOriginType.Retry,
                n,
              ),
              isBotFeedbackMessage: o(
                "WAWebMsgGetters",
              ).getIsBotFeedbackMessage(n.data),
              isIdentityChangedSinceSend: a,
              requester: t,
              authorizedIdentityKey: i,
            },
            l != null ? { primaryRetryObservation: l } : null,
          ),
        );
        return (
          c &&
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] retry blocked for ",
                  "",
                ])),
              t.toLogString(),
            ),
          c
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] retry check failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-retry-check-fail"),
          o("WAWebAeaRollout").isAeaEnforcementEnabled()
        );
      }
    }
    async function x(e, t, n) {
      var r = t.isLid,
        a = r === void 0 ? !1 : r,
        i = t.offline,
        l = t.originalMsgId,
        s = t.retryCount,
        u = $(e, t);
      if (u.type !== "candidate") {
        e: {
          if (u.type === "cap_exhausted") {
            o("WALogger")
              .LOG(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "handleRetryRequest refusing retry attempt #",
                    " for ",
                    "",
                  ])),
                s,
                e.toLogString(),
              )
              .sendLogs("retry-request-cap-exhausted", { sampling: 0.01 });
            break e;
          }
          if (u.type === "missing_requester") {
            o("WALogger").WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "handleRetryRequest: no requester found for incoming retry request.",
                ])),
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              u.type,
          );
        }
        return;
      }
      var c = u.requester,
        d = c.device || 0;
      try {
        var m = await o("WAWebApiDeviceList").hasDevice(c, d);
        if (!m) {
          (o("WALogger").WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "handleRetryRequest: device ",
                " not found for ",
                "",
              ])),
            d,
            c.user,
          ),
            o("WALogger")
              .WARN(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "handleRetryRequest: no device found for isUser:",
                    " lid:",
                    " isLidBot:",
                    "",
                  ])),
                e.isUser(),
                c.isLid(),
                a,
              )
              .sendLogs("no-device-found-for-retry-request", {
                sampling: 0.001,
              }),
            new (o(
              "WAWebMdRetryFromUnknownDeviceWamEvent",
            ).MdRetryFromUnknownDeviceWamEvent)({
              offline: i,
              senderType:
                d === o("WAJids").DEFAULT_DEVICE_ID
                  ? o("WAWebWamEnumDeviceType").DEVICE_TYPE.PRIMARY
                  : o("WAWebWamEnumDeviceType").DEVICE_TYPE.COMPANION,
            }).commit());
          return;
        }
        return await o("WAWebSendMsgQueueMap").sendMsgQueueMap.enqueue(
          e.toString(),
          async function () {
            var r,
              i,
              s,
              u = await o("WAWebSignalProtocolStore")
                .getPersistSignalProtocolStore()
                .getIdentityWithRowId(
                  o("WAWebSignalCommonUtils").createSignalAddress(c),
                ),
              d =
                (r = u == null ? void 0 : u.identityKey) != null
                  ? r
                  : (i = v()) == null
                    ? void 0
                    : i.readAeaIdentityChangeBaselineKey(c),
              m = await N(e, c, n);
            (await P(e, t, c, n),
              await ((s = v()) == null
                ? void 0
                : s.restoreAeaIdentityChangeBaseline(c)));
            var p = await o("WAWebSignalProtocolStore")
              .getPersistSignalProtocolStore()
              .getIdentityWithRowId(
                o("WAWebSignalCommonUtils").createSignalAddress(c),
              );
            return {
              originalMsgId: l,
              chat: e,
              requester: c,
              isLidBot: a,
              identity: p,
              previousIdentityKey: d,
              isPq: m,
            };
          },
        );
      } catch (e) {
        o("WALogger").WARN(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "handleRetryRequest error: ",
              "",
            ])),
          e,
        );
      }
    }
    function $(e, t) {
      var n = t.from,
        r = t.participant,
        a = t.retryCount;
      if (a >= o("WAWebPostMessageHighRetryCountMetric").MAX_RETRY)
        return { type: "cap_exhausted" };
      var i = e.isUser() ? n : r;
      return i == null
        ? { type: "missing_requester" }
        : { type: "candidate", requester: i };
    }
    async function P(e, t, n, r) {
      var a;
      if (o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleAgent(n)) {
        await o(
          "WAWebSharedPrekeyBundle",
        ).applyRetryReceiptToSharedPrekeyBundle(t);
        return;
      }
      if (!I(n)) {
        await o("WAWebUpdateLocalSignalSession").updateLocalSignalSession(
          e,
          t,
          r,
        );
        var i =
            t.retryCount >=
              o("WAWebUpdateLocalSignalSession").RETRY_VALIDATE_OLD_SESSION &&
            !n.isBot() &&
            !n.isFbidBot() &&
            !n.isHosted(),
          l =
            i &&
            ((a = await o("WAWebSignal").Session.hasSignalSessions([n], r)) ==
            null
              ? void 0
              : a[0]) === !0;
        (await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
          identityChanged: !1,
          sessionScope: r,
          wids: [n],
        }),
          i &&
            !l &&
            o(
              "WAWebProcessRetryKeyBundle",
            ).isReusePendingPreKeySessionOnRetryOn() &&
            (await o("WAWebSignal").Session.saveSessionBaseKey(
              n,
              t.originalMsgId,
              r,
              { overwrite: !0 },
            )));
      }
    }
    async function N(e, t, n) {
      try {
        if (!M(e, t, n)) return null;
        var r = await o("WAWebManageE2ESessionsJob").getSignalSessionWids([t]),
          a = r.pq;
        return a.length > 0;
      } catch (e) {
        return (
          o("WALogger").WARN(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "handleRetryRequest: failed to read PQ session: ",
                "",
              ])),
            e,
          ),
          null
        );
      }
    }
    function M(e, t, n) {
      return (
        e.isUser() &&
        n === o("WAWebSessionScope").SessionScope.DEFAULT &&
        !o("WAWebUserUtils").isMeAccount(t) &&
        !t.isBot() &&
        !t.isFbidBot() &&
        !t.isHosted() &&
        o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
      );
    }
    l.handleRetryRequest = R;
  },
  98,
);
