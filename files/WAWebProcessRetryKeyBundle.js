__d(
  "WAWebProcessRetryKeyBundle",
  [
    "WAJids",
    "WALogger",
    "WAWebAddonRetryRequestUtils",
    "WAWebAeaAccountState",
    "WAWebAeaModuleLoadObserver",
    "WAWebApiContact",
    "WAWebApiMessageInfoStore",
    "WAWebCoexV2RetryAuthorization",
    "WAWebDBMessageSerialization",
    "WAWebE2eRetryRejectWamEvent",
    "WAWebIdentityCutoffCounters",
    "WAWebLidMigrationUtils",
    "WAWebManageE2ESessionsJob",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebPQGatingUtils",
    "WAWebProcessKeyBundle",
    "WAWebQueuedSendGate",
    "WAWebSchemaMessage",
    "WAWebSendIdentityCutoff",
    "WAWebSendMsgTypes",
    "WAWebSessionScope",
    "WAWebSessionScopeWamUtils",
    "WAWebSignal",
    "WAWebUserUtils",
    "WAWebWamEnumDeviceType",
    "WAWebWamEnumEncryptionTypeCode",
    "WAWebWamEnumPqFallbackReason",
    "WAWebWamEnumRetryRejectReason",
    "WAWebWamMsgUtils",
    "WAWebWidFactory",
    "WAWebWorkCopyRetry",
    "cr:17732",
    "cr:510",
    "gkx",
    "justknobx",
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
      b,
      v = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "IdentityChangeBaseline",
        function () {
          return n("cr:17732");
        },
      ),
      S = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "KeyResponseMonitor",
        function () {
          return n("cr:510");
        },
      );
    async function R(e, t) {
      var n,
        a = new (r("WAWebMsgKey"))({
          id: t,
          remote: e,
          fromMe: !0,
          participant: e.isUser()
            ? void 0
            : o("WAWebUserUtils").getMeLidUserOrThrow(),
        }),
        i = o("WAWebLidMigrationUtils").getAlternateMsgKey(a),
        l =
          (n = await o("WAWebAddonRetryRequestUtils").getSentAddonMsgRecord(
            a,
          )) != null
            ? n
            : i != null
              ? await o("WAWebAddonRetryRequestUtils").getSentAddonMsgRecord(i)
              : null;
      if (l != null)
        return {
          msgKey: a,
          messageRowId: l.selfMsgRow.rowId,
          msgRecord: {
            type: o("WAWebSendMsgTypes").SendMessageRecordType.Addon,
            data: l.msgData,
          },
        };
      var s = await o("WAWebSchemaMessage").getMessageTable().get(String(a));
      return (
        s == null &&
          i != null &&
          (s = await o("WAWebSchemaMessage").getMessageTable().get(String(i))),
        s == null
          ? null
          : {
              msgKey: a,
              messageRowId:
                s.type === o("WAWebMsgType").MSG_TYPE.REVOKED
                  ? s.protocolMessageRowId
                  : s.rowId,
              msgRecord: {
                type: o("WAWebSendMsgTypes").SendMessageRecordType.Message,
                data: new (o("WAWebMsgModel").Msg)(
                  o("WAWebDBMessageSerialization").messageFromDbRow(s),
                ),
              },
            }
      );
    }
    async function L(e, t) {
      return e.isGroup() ? R(e, t) : null;
    }
    async function E(t) {
      var n,
        r = t.accountLid,
        a = t.chat,
        i = t.identity,
        l = t.isAlternateRequester,
        c = t.isPq,
        d = t.loadedSentMessage,
        m = t.originalMsgId,
        p = t.requester,
        _ = t.retryCount,
        f = t.sessionScope,
        g = d != null ? d : await R(a, m);
      if (g == null)
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "getMsgIfAuthorized: can not find msg ",
                ".",
              ])),
            m,
          ),
          null
        );
      var h = g.messageRowId,
        y = g.msgKey,
        C = g.msgRecord,
        b =
          C.type === o("WAWebSendMsgTypes").SendMessageRecordType.Addon
            ? i == null
              ? void 0
              : i.sentAddonRowId
            : i == null
              ? void 0
              : i.rowId;
      if (h == null)
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "getMsgIfAuthorized: msg missing rowId ",
                ".",
              ])),
            y.toString(),
          ),
          null
        );
      var v = await ((n = o(
          "WAWebCoexV2RetryAuthorization",
        ).getCoexV2RelayRetryEligibility(p, m)) != null
          ? n
          : o("WAWebWorkCopyRetry").getWorkCopyRetryEligibility(
              p,
              C.data.id,
              r,
            )),
        S =
          v != null
            ? {
                hasAdditionalRetryTargets: !1,
                primaryWithoutDelivery: !1,
                retryEligibility: v,
              }
            : await o(
                "WAWebApiMessageInfoStore",
              ).getRetryEligibilityWithMetadata({
                identityRowId: b,
                messageRowId: h,
                msgKey: y,
                receiver: p,
              }),
        L = S.hasAdditionalRetryTargets,
        E = S.primaryWithoutDelivery,
        I = S.retryEligibility,
        T =
          I ===
          o("WAWebApiMessageInfoStore").RetryEligibilityResult
            .INELIGIBLE_RECORD_MISSING,
        D = T
          ? o("WAWebApiContact").getAlternateDeviceWid(
              o("WAWebWidFactory").createDeviceWidFromWidOrThrow(p),
            )
          : null;
      if (D) {
        var x = await o(
          "WAWebApiMessageInfoStore",
        ).getRetryEligibilityWithMetadata({
          identityRowId: b,
          messageRowId: h,
          msgKey: y,
          receiver: D,
        });
        ((L = x.hasAdditionalRetryTargets),
          (E = x.primaryWithoutDelivery),
          (I = x.retryEligibility));
      }
      (C.type === o("WAWebSendMsgTypes").SendMessageRecordType.Message &&
        (await C.data.waitForPrep()),
        (I = k(I, C)));
      var $;
      if (I === o("WAWebApiMessageInfoStore").RetryEligibilityResult.ELIGIBLE) {
        var P,
          N = await o("WAWebSendIdentityCutoff").decideRetryIdentity(
            a,
            p,
            i == null ? void 0 : i.identityKey,
            {
              kind:
                C.type === o("WAWebSendMsgTypes").SendMessageRecordType.Addon
                  ? "addon"
                  : "message",
              rowId:
                (P =
                  C.type ===
                  o("WAWebSendMsgTypes").SendMessageRecordType.Message
                    ? o("WAWebQueuedSendGate").getClickRowId(String(C.data.id))
                    : null) != null
                  ? P
                  : h,
            },
          );
        (N.refused &&
          (l !== !0 &&
            o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
              "web.e2e.identity_cutoff.retry_refused",
            ),
          (I = o("WAWebApiMessageInfoStore").RetryEligibilityResult
            .INELIGIBLE_CHANGED_IDENTITY)),
          ($ = N.identityPin));
      }
      o("WALogger")
        .LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "getMsgIfAuthorized: ",
              ", ",
              " retry eligibility ",
              "",
            ])),
          m,
          String(p),
          I,
        )
        .tags("messaging");
      var M = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON.OTHER,
        w = !1;
      switch (
        (C.data.type === o("WAWebMsgType").MSG_TYPE.REVOKED &&
          ((w = !0),
          (C.data.type = "protocol"),
          (C.data.subtype =
            C.data.subtype === "admin" ? "admin_revoke" : "sender_revoke")),
        I)
      ) {
        case o("WAWebApiMessageInfoStore").RetryEligibilityResult.ELIGIBLE:
          return babelHelpers.extends(
            {
              msgRecord: C,
              retryContext: { hasAdditionalRetryTargets: L },
              primaryWithoutDelivery: E,
              isIdentityChangedSinceSend: v == null && (b == null || h < b),
            },
            $ != null ? { identityPin: $ } : null,
          );
        case o("WAWebApiMessageInfoStore").RetryEligibilityResult
          .INELIGIBLE_ALREADY_DELIVERED:
          M = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON
            .DOUBLE_CHECKMARK;
          break;
        case o("WAWebApiMessageInfoStore").RetryEligibilityResult
          .INELIGIBLE_CHANGED_IDENTITY:
          M = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON
            .IDENTITY_CHANGE;
          break;
        case o("WAWebApiMessageInfoStore").RetryEligibilityResult
          .INELIGIBLE_NOT_SENDING_DEVICE:
          M = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON
            .DEVICE_NOT_RECIPIENT;
          break;
        default:
          M = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON.OTHER;
          break;
      }
      var A = new (o("WAWebE2eRetryRejectWamEvent").E2eRetryRejectWamEvent)({
          isPq: c === !0,
          pqFallbackReason:
            c === !1
              ? o("WAWebWamEnumPqFallbackReason").PQ_FALLBACK_REASON
                  .PQ_NO_SESSION_REGULAR_FALLBACK
              : void 0,
          senderDeviceType: p.isCompanion()
            ? o("WAWebWamEnumDeviceType").DEVICE_TYPE.COMPANION
            : o("WAWebWamEnumDeviceType").DEVICE_TYPE.PRIMARY,
          messageType: o("WAWebWamMsgUtils").getWamMessageType(C.data),
          msgRetryCount: _,
          retryRevoke: w,
          retryRejectReason: M,
          sessionScope: o("WAWebSessionScopeWamUtils").sessionScopeToWamType(f),
        }),
        F = o("WAWebWamMsgUtils").getWamE2eSenderType(p);
      return (
        F != null && (A.e2eSenderType = F),
        p.isHosted() &&
          (A.encryptionType = o(
            "WAWebWamEnumEncryptionTypeCode",
          ).ENCRYPTION_TYPE_CODE.COEX),
        A.commit(),
        null
      );
    }
    function k(e, t) {
      return e ===
        o("WAWebApiMessageInfoStore").RetryEligibilityResult.ELIGIBLE &&
        t.type === o("WAWebSendMsgTypes").SendMessageRecordType.Message &&
        t.data.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        o("WAWebMsgGetters").getIsStatus(t.data) &&
        t.data.local !== !0 &&
        r("justknobx")._("7583")
        ? o("WAWebApiMessageInfoStore").RetryEligibilityResult
            .INELIGIBLE_NOT_SENDING_DEVICE
        : e;
    }
    async function I(e) {
      var t,
        n = e.allowPendingPreKeyReuse,
        r = n === void 0 ? !0 : n,
        a = e.allowPqPendingPreKeyReuse,
        i = a === void 0 ? !0 : a,
        l = e.is1on1,
        s = e.keyBundle,
        u = e.offline,
        g = e.remoteRegId,
        h = e.requester,
        y = e.savedRegId,
        C = e.sessionScope;
      if (g == null || !s || (s.type === "regular_retry" && !s.key))
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "processKeyBundle: skip due to missing key bundle",
              ])),
          ),
          !1
        );
      if (u) {
        if (y == null)
          return (
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "processKeyBundle: missing session for retry",
                ])),
            ),
            await P(h),
            !1
          );
        if (y !== g)
          return (
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "processKeyBundle: del session, reg mismatch saved=",
                  " recv=",
                  "",
                ])),
              y,
              g,
            ),
            await P(h),
            !1
          );
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "processKeyBundle: update session w/ retry bundle (offline)",
            ])),
        );
      } else
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "processKeyBundle: update session w/ retry bundle",
            ])),
        );
      var b = await D(h, s);
      return ((t = S()) == null ? void 0 : t.shouldRejectAeaKeyResponse(b)) ===
        !0
        ? (o("WALogger").LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] rejected retry key bundle for ",
                "",
              ])),
            h.toLogString(),
          ),
          !1)
        : (await T({
            allowReuse: r,
            keyBundle: s,
            regId: g,
            requester: h,
            sessionScope: C,
          }),
          await o("WAWebProcessKeyBundle").commitAeaKeyResponse(b, {
            source: "retry",
          }),
          x({ is1on1: l, requester: h, sessionScope: C }) &&
            (await $({ allowReuse: i, keyBundle: s, regId: g, requester: h })),
          !0);
    }
    async function T(e) {
      var t = e.allowReuse,
        n = e.keyBundle,
        r = e.regId,
        a = e.requester,
        i = e.sessionScope;
      if (
        t &&
        (await M({
          identity: n.identity,
          regId: r,
          requester: a,
          sessionScope: i,
          signedPreKeyId: n.skey.id,
        }))
      ) {
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "processKeyBundle: reuse pending-prekey session",
            ])),
        );
        return;
      }
      await o("WAWebSignal").Session.createSignalSession(
        {
          wid: a,
          regId: r,
          identity: n.identity,
          deviceIdentity: n.deviceIdentity,
          key: n.key,
          skey: n.skey,
        },
        i,
      );
    }
    async function D(e, t) {
      var n = t.aeaEvidence,
        r = t.identity;
      if ((n == null ? void 0 : n.signedClaim) == null) return null;
      var a = await o("WAWebProcessKeyBundle").prepareAeaKeyResponses([
          { wid: e, identity: r, aeaEvidence: n },
        ]),
        i = a[0],
        l = i == null ? void 0 : i.evaluation.decision;
      return (l == null ? void 0 : l.kind) === "store" &&
        l.accountState === o("WAWebAeaAccountState").AeaAccountState.E2EE
        ? null
        : i;
    }
    function x(e) {
      var t = e.is1on1,
        n = e.requester,
        r = e.sessionScope;
      return (
        t === !0 &&
        (r == null || r === o("WAWebSessionScope").SessionScope.DEFAULT) &&
        !n.isBot() &&
        !n.isFbidBot() &&
        !n.isHosted() &&
        o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
      );
    }
    async function $(e) {
      var t = e.allowReuse,
        n = e.keyBundle,
        r = e.regId,
        a = e.requester,
        i = n.kyberKey;
      try {
        if (await N({ allowReuse: t, keyBundle: n, regId: r, requester: a })) {
          o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "processKeyBundle: reuse pending-prekey PQXDH session",
              ])),
          );
          return;
        }
        var l = await o("WAWebManageE2ESessionsJob").getSignalSessionWids([a]),
          s = l.pq;
        if (
          (s.length > 0 &&
            (await o("WAWebSignal").Session.deleteRemoteSession(
              a,
              o("WAWebSessionScope").SessionScope.PQ,
            ),
            o("WALogger").LOG(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "processKeyBundle: dropped PQ session, retry bundle has PQ prekey: ",
                  "",
                ])),
              String(i != null),
            )),
          i == null)
        )
          return;
        (await o("WAWebSignal").Session.createSignalSession(
          {
            wid: a,
            regId: r,
            identity: n.identity,
            deviceIdentity: n.deviceIdentity,
            key: n.key,
            skey: n.skey,
            kyberKey: i,
          },
          o("WAWebSessionScope").SessionScope.PQ,
        ),
          o("WALogger").LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "processKeyBundle: established PQXDH session from retry bundle",
              ])),
          ));
      } catch (e) {
        o("WALogger")
          .WARN(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "processKeyBundle: failed to build PQXDH session from retry bundle: ",
                "",
              ])),
            e,
          )
          .sendLogs("retry-pqxdh-session-fail");
      }
    }
    async function P(e) {
      if (!A()) {
        var t;
        if (
          ((t = e.device) != null ? t : o("WAJids").DEFAULT_DEVICE_ID) ===
          o("WAJids").DEFAULT_DEVICE_ID
        ) {
          var n;
          await ((n = v()) == null
            ? void 0
            : n.saveAeaIdentityChangeBaseline(e));
        }
        await o("WAWebSignal").Session.deleteRemoteInfo(e);
        return;
      }
      await o("WAWebSignal").Session.deleteRemoteSession(e);
    }
    function N(e) {
      var t = e.allowReuse,
        n = e.keyBundle,
        r = e.regId,
        a = e.requester;
      return !t || n.kyberKey == null
        ? Promise.resolve(!1)
        : M({
            identity: n.identity,
            regId: r,
            requester: a,
            sessionScope: o("WAWebSessionScope").SessionScope.PQ,
            signedPreKeyId: n.skey.id,
          });
    }
    async function M(e) {
      var t = e.identity,
        n = e.regId,
        r = e.requester,
        a = e.sessionScope,
        i = e.signedPreKeyId;
      if (r.isBot() || r.isFbidBot() || r.isHosted()) return !1;
      var l = await o("WAWebSignal").Session.hasPendingPreKeySession(
        r,
        n,
        t,
        i,
        a,
      );
      return l && w();
    }
    function w() {
      return r("gkx")("24945");
    }
    function A() {
      try {
        return r("justknobx")._("8916");
      } catch (e) {
        return !0;
      }
    }
    ((l.loadGroupSentMessage = L),
      (l.getMsgIfAuthorized = E),
      (l.processKeyBundle = I),
      (l.isReusePendingPreKeySessionOnRetryOn = w),
      (l.isKeepIdentityOnRetryResetOn = A));
  },
  98,
);
