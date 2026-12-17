__d(
  "WAWebGroupRootKeyRetry",
  [
    "WACryptoUtils",
    "WAJids",
    "WALogger",
    "WAPromiseQueue",
    "WASignalKeys",
    "WAWebApiContact",
    "WAWebApiDeviceList",
    "WAWebBackendApi",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyRetryPayload",
    "WAWebGroupRootKeyRetryStore",
    "WAWebLidMigrationUtils",
    "WAWebManageE2ESessionsJob",
    "WAWebMessageQueue",
    "WAWebMessageQueueTimeout",
    "WAWebMessageReceiptBatcher",
    "WAWebMsgKey",
    "WAWebPostMessageHighRetryCountMetric",
    "WAWebProcessRetryKeyBundle",
    "WAWebRunInBatches",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSchemaGroupRootKeyState",
    "WAWebSchemaMessageInfo",
    "WAWebSendMsgQueueMap",
    "WAWebSessionScope",
    "WAWebSignal",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUpdateLocalSignalSession",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 8,
      m = new (o("WAPromiseQueue").PromiseQueueMap)();
    async function p(t, n, r, a) {
      r === void 0 && (r = _);
      var i = (a == null ? void 0 : a.needsFreshSession) === !0,
        l = n.participant;
      if (!h(t, n, l) || l == null) return null;
      var s = n.originalMsgId,
        u = n.regId,
        c = n.retryCount,
        d = await o("WAWebGroupRootKeyRetryStore").readGroupRootKeySend(t, s);
      if (d == null) return null;
      var p = {
          count: c,
          registrationId: u,
          needsFreshSession:
            i || n.requestNewSession === !0 || n.keyBundle != null,
        },
        f = o("WAWebWidToJid").widToDeviceJid(l),
        g = { group: t, stanzaId: s, deviceJid: f, attempt: p };
      if ((await y(d, l, n, g)) == null) return {};
      var b = function (t, n) {
        return o("WAWebGroupRootKeyRetryStore").updateGroupRootKeyRetryAttempt(
          babelHelpers.extends({}, g, {
            attempt: babelHelpers.extends(
              {},
              p,
              n ? { sessionRepaired: n } : {},
            ),
            completed: t,
          }),
        );
      };
      return a == null && !(await b(!1))
        ? {}
        : (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] admitted ",
                " retry ",
                " for ",
                " from ",
                "",
              ])),
            d.payload.kind,
            c,
            t.toLogString(),
            l.toLogString(),
          ),
          {
            run: function () {
              return m.enqueue(t.toString(), async function () {
                var e;
                if (h(t, n, l)) {
                  await o(
                    "WAWebMessageReceiptBatcher",
                  ).receiptBatcher.runActiveBatches();
                  var d = await o(
                      "WAWebGroupRootKeyRetryStore",
                    ).readGroupRootKeySend(t, s),
                    m =
                      d == null ||
                      (e = d.targets.find(function (e) {
                        return e.deviceJid === f;
                      })) == null
                        ? void 0
                        : e.pending;
                  if (
                    !(
                      d == null ||
                      m == null ||
                      m.count !== c ||
                      m.registrationId !== u
                    )
                  ) {
                    var p = await y(d, l, n, g);
                    if (p != null) {
                      var _ = i || (a != null && m.needsFreshSession === !0);
                      (await C(t, l, n, p, {
                        requirePreKey: _ || n.requestNewSession === !0,
                        sessionRepaired: a != null && m.sessionRepaired === !0,
                        repair: function () {
                          return r(t, n, l, _);
                        },
                        recordRepair: function () {
                          return b(!1, !0);
                        },
                      })) && (await b(!0));
                    }
                  }
                }
              });
            },
          });
    }
    async function _(e, t, n, r) {
      var a = o("WAWebSessionScope").SessionScope.DEFAULT,
        i = e.toString(),
        l = o("WAWebSendMsgQueueMap").sendMsgQueueMap.waitIfPending(i) != null,
        s = await o("WAWebSendMsgQueueMap").sendMsgQueueMap.enqueue(
          i,
          async function () {
            return (
              await o("WAWebUpdateLocalSignalSession").updateLocalSignalSession(
                e,
                t,
                a,
                !0,
              ),
              r ||
              ((t.requestNewSession === !0 || t.retryCount >= 3) &&
                !(await o("WAWebSignal").Session.hasUnacknowledgedPreKey(n, a)))
                ? (await o("WAWebSignal").Session.deleteRemoteSession(n, a), !1)
                : (await o("WAWebSignal").Session.getRemoteRegId(n, a)) != null
            );
          },
        );
      return s
        ? l
        : (await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
            options: { skipOfflineDeliveryWait: !0 },
            sessionScope: a,
            wids: [n],
          }),
          !0);
    }
    async function f() {
      await g(async function (e, t) {
        var n = e.from,
          r,
          a = await o("WAWebMessageQueue")
            .onMessageQueue({
              chatWid: n,
              isOffline: !1,
              msgCategory: null,
              action: function () {
                var a = o("WAWebProcessRetryKeyBundle")
                  .loadGroupSentMessage(n, e.originalMsgId)
                  .then(function (r) {
                    return r == null
                      ? p(n, e, _, { needsFreshSession: t })
                      : null;
                  });
                return ((r = a), a);
              },
            })
            .catch(function (e) {
              return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
                e,
                "retry_request",
              );
            }),
          i = a != null ? a : await r;
        await (i == null || i.run == null ? void 0 : i.run());
      });
    }
    async function g(e) {
      o("WAWebRuntimeEnvironmentUtils").isServiceWorker() ||
        !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
        (await o("WAWebGroupRootKeyRetryStore").pruneGroupRootKeyRetrySends(
          Date.now(),
        ),
        o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
          (await o("WAWebRunInBatches").runInBatches(
            await o(
              "WAWebGroupRootKeyRetryStore",
            ).readPendingGroupRootKeyRetries(),
            async function (t) {
              await Promise.all(
                t.map(async function (t) {
                  var n = t.attempt,
                    a = t.deviceJid,
                    i = t.groupJid,
                    l = t.stanzaId;
                  try {
                    await e(
                      {
                        type: "retry",
                        stanzaId: l,
                        originalMsgId: l,
                        retryCount: n.count,
                        regId: n.registrationId,
                        from: o("WAWebWidFactory").asGroupWidOrThrow(
                          o("WAWebWidFactory").createWid(i),
                        ),
                        participant:
                          o("WAWebWidFactory").createDeviceWidOrThrow(a),
                        recipient: null,
                        offline: !0,
                        ts: null,
                        keyBundle: null,
                      },
                      n.needsFreshSession === !0,
                    );
                  } catch (e) {
                    o("WALogger")
                      .WARN(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "[group-root-key] pending protocol retry replay failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("group-root-key-protocol-retry-failed", {
                        sampling: 0.01,
                      });
                  }
                }),
              );
            },
            { batchSize: d },
          )));
    }
    function h(e, t, n) {
      return (
        t.type === "retry" &&
        t.from.equals(e) &&
        e.isGroup() &&
        t.recipient == null &&
        n != null &&
        n.isRegularUser() &&
        !n.isHosted() &&
        Number.isInteger(t.retryCount) &&
        t.retryCount > 0 &&
        t.retryCount < o("WAWebPostMessageHighRetryCountMetric").MAX_RETRY &&
        !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
        o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()
      );
    }
    async function y(e, t, n, r) {
      var a,
        i,
        l,
        s,
        u,
        c = e.targets.find(function (e) {
          return e.deviceJid === r.deviceJid;
        });
      if (
        c == null ||
        !o("WAWebGroupRootKeyRetryPayload").isRetryPayloadEnabled(e.payload) ||
        !o("WAWebGroupRootKeyRetryStore").isRetrySendFresh(e) ||
        ((a = c.lastCompletedCount) != null ? a : 0) >= n.retryCount ||
        ((i = (l = c.pending) == null ? void 0 : l.count) != null ? i : 0) >
          n.retryCount
      )
        return null;
      var d = await Promise.all([
          R(t),
          S(e.msgKey, t),
          o("WAWebApiDeviceList").hasDevice(
            t,
            (s = t.device) != null ? s : o("WAJids").DEFAULT_DEVICE_ID,
          ),
        ]),
        m = d[0],
        p = d[1],
        _ = d[2];
      if (
        p === "delivered" ||
        (m != null &&
          (await o("WAWebGroupRootKeyRetryStore").hashRetryIdentity(m)) !==
            c.identityHash)
      )
        return (
          await o("WAWebGroupRootKeyRetryStore").clearGroupRootKeyRetryAttempt(
            r,
          ),
          null
        );
      if (m == null || p !== "pending" || !_) return null;
      var f = (u = n.keyBundle) == null ? void 0 : u.identity;
      return f != null &&
        (await o("WAWebGroupRootKeyRetryStore").hashRetryIdentity(
          o("WASignalKeys").serializeIdentity(f),
        )) !== c.identityHash
        ? null
        : { send: e, identity: m };
    }
    async function C(e, t, n, r, a) {
      var i = r.identity,
        l = r.send,
        s = a.recordRepair,
        c = a.repair,
        d = a.requirePreKey,
        m = a.sessionRepaired,
        p = { group: e, requester: t, payload: l.payload },
        _ = await o("WAWebGroupRootKeyRetryPayload").rebuildGroupRootKeyRetry(
          p,
        );
      if (_ == null) return !0;
      var f = d || n.retryCount >= 3,
        g = m && n.keyBundle == null && (await v(t, n.regId, f));
      if (
        !g &&
        (await c()) &&
        ((_ = await o("WAWebGroupRootKeyRetryPayload").rebuildGroupRootKeyRetry(
          p,
        )),
        _ == null)
      )
        return !0;
      var h = await R(t);
      return h == null
        ? !1
        : o("WACryptoUtils").uint8ArraysEqual(h, i)
          ? !(await v(t, n.regId, f)) ||
            (!g &&
              (await o("WAWebSignalProtocolStore")
                .getPersistSignalProtocolStore()
                .flushBufferToDiskIfNotMemOnlyMode(),
              !(await s())))
            ? !1
            : b(t, n, l, i, { protocolMessage: _, requirePreKey: d })
          : (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] skipped ",
                  " retry for ",
                  ": recipient identity changed before resend",
                ])),
              l.payload.kind,
              e.toLogString(),
            ),
            !0);
    }
    async function b(e, t, n, r, a) {
      var i = a.protocolMessage,
        l = a.requirePreKey;
      await o("WAWebMessageReceiptBatcher").receiptBatcher.runActiveBatches();
      var s = await S(n.msgKey, e);
      if (s !== "pending") return s === "delivered";
      if (
        !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
        !o("WAWebGroupRootKeyRetryStore").isRetrySendFresh(n)
      )
        return !1;
      var u =
        (await o("WAWebBackendApi").frontendSendAndReceive(
          "resendTransientGroupRootKeyMsg",
          babelHelpers.extends(
            {
              msgKey: n.msgKey,
              requester: e,
              retryCount: t.retryCount,
              protocolMessage: i,
              expectedIdentityKey: r,
            },
            l ? { requirePreKey: !0 } : {},
          ),
        )) === !0;
      return (
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] ",
              " retry ",
              " for ",
              " to ",
              ": accepted=",
              "",
            ])),
          n.payload.kind,
          t.retryCount,
          t.from.toLogString(),
          e.toLogString(),
          u,
        ),
        u
      );
    }
    async function v(e, t, n) {
      var r = o("WAWebSessionScope").SessionScope.DEFAULT;
      return (
        (await o("WAWebSignal").Session.getRemoteRegId(e, r)) === t &&
        (!n || (await o("WAWebSignal").Session.hasUnacknowledgedPreKey(e, r)))
      );
    }
    async function S(e, t) {
      var n,
        a = r("WAWebMsgKey").fromString(e),
        i = o("WAWebWidFactory").asUserWidOrThrow(t),
        l = (n = t.device) != null ? n : o("WAJids").DEFAULT_DEVICE_ID,
        s = o("WAWebLidMigrationUtils").getAlternateMsgKey(a),
        u = o("WAWebApiContact").getAlternateUserWid(i),
        c = s == null ? [a] : [a, s],
        d = u == null ? [i] : [i, u],
        m = await o("WAWebSchemaMessageInfo")
          .getMessageInfoTable()
          .bulkGet(
            c.flatMap(function (e) {
              return d.map(function (t) {
                return [String(e), String(t)];
              });
            }),
          ),
        p = m[0],
        _ = babelHelpers.arrayLikeToArray(m).slice(1);
      return [p].concat(_).some(function (e) {
        return e == null ? void 0 : e.deviceDelivered.includes(l);
      })
        ? "delivered"
        : (p == null ? void 0 : p.deviceNotDelivered.includes(l)) === !0
          ? "pending"
          : "unknown";
    }
    async function R(e) {
      var t = await o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .loadIdentityKey(o("WAWebSignalCommonUtils").createSignalAddress(e));
      if (t == null) return null;
      var n = new Uint8Array(o("WAWebSignalCommonUtils").strToBuffer(t));
      return n.length === 32 ? o("WASignalKeys").serializeIdentity(n) : n;
    }
    ((l.admitGroupRootKeyRetry = p),
      (l.preparePairwiseRetrySession = _),
      (l.replayAfterOfflineDelivery = f),
      (l.replayGroupRootKeyRetries = g));
  },
  98,
);
