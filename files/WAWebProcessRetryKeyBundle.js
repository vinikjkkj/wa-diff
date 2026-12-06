__d(
  "WAWebProcessRetryKeyBundle",
  [
    "WAJids",
    "WALogger",
    "WAWebAddonRetryRequestUtils",
    "WAWebAeaAccountState",
    "WAWebApiContact",
    "WAWebApiMessageInfoStore",
    "WAWebCoexV2RetryAuthorization",
    "WAWebDBMessageSerialization",
    "WAWebE2eRetryRejectWamEvent",
    "WAWebLidMigrationUtils",
    "WAWebManageE2ESessionsJob",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebPQGatingUtils",
    "WAWebProcessKeyBundle",
    "WAWebSchemaMessage",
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
    "cr:17732",
    "cr:510",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b;
    async function v(e, t) {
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
    async function S(e, t) {
      return e.isGroup() ? v(e, t) : null;
    }
    async function R(t) {
      var n = t.chat,
        r = t.identity,
        a = t.isPq,
        i = t.loadedSentMessage,
        l = t.originalMsgId,
        c = t.requester,
        d = t.retryCount,
        m = t.sessionScope,
        p = i != null ? i : await v(n, l);
      if (p == null)
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "getMsgIfAuthorized: can not find msg ",
                ".",
              ])),
            l,
          ),
          null
        );
      var _ = p.messageRowId,
        f = p.msgKey,
        g = p.msgRecord,
        h =
          g.type === o("WAWebSendMsgTypes").SendMessageRecordType.Addon
            ? r == null
              ? void 0
              : r.sentAddonRowId
            : r == null
              ? void 0
              : r.rowId;
      if (_ == null)
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "getMsgIfAuthorized: msg missing rowId ",
                ".",
              ])),
            f.toString(),
          ),
          null
        );
      var y = await o(
          "WAWebCoexV2RetryAuthorization",
        ).getCoexV2RelayRetryEligibility(c, l),
        C =
          y != null
            ? { hasAdditionalRetryTargets: !1, retryEligibility: y }
            : await o(
                "WAWebApiMessageInfoStore",
              ).getRetryEligibilityWithMetadata({
                identityRowId: h,
                messageRowId: _,
                msgKey: f,
                receiver: c,
              }),
        b = C.hasAdditionalRetryTargets,
        S = C.retryEligibility,
        R =
          S ===
          o("WAWebApiMessageInfoStore").RetryEligibilityResult
            .INELIGIBLE_RECORD_MISSING,
        E = R
          ? o("WAWebApiContact").getAlternateDeviceWid(
              o("WAWebWidFactory").createDeviceWidFromWidOrThrow(c),
            )
          : null;
      if (E) {
        var k = await o(
          "WAWebApiMessageInfoStore",
        ).getRetryEligibilityWithMetadata({
          identityRowId: h,
          messageRowId: _,
          msgKey: f,
          receiver: E,
        });
        ((b = k.hasAdditionalRetryTargets), (S = k.retryEligibility));
      }
      (g.type === o("WAWebSendMsgTypes").SendMessageRecordType.Message &&
        (await g.data.waitForPrep()),
        (S = L(S, g)),
        o("WALogger")
          .LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "getMsgIfAuthorized: ",
                ", ",
                " retry eligibility ",
                "",
              ])),
            l,
            String(c),
            S,
          )
          .tags("messaging"));
      var I = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON.OTHER,
        T = !1;
      switch (
        (g.data.type === o("WAWebMsgType").MSG_TYPE.REVOKED &&
          ((T = !0),
          (g.data.type = "protocol"),
          (g.data.subtype =
            g.data.subtype === "admin" ? "admin_revoke" : "sender_revoke")),
        S)
      ) {
        case o("WAWebApiMessageInfoStore").RetryEligibilityResult.ELIGIBLE:
          return {
            msgRecord: g,
            retryContext: { hasAdditionalRetryTargets: b },
            isIdentityChangedSinceSend: y == null && (h == null || _ < h),
          };
        case o("WAWebApiMessageInfoStore").RetryEligibilityResult
          .INELIGIBLE_ALREADY_DELIVERED:
          I = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON
            .DOUBLE_CHECKMARK;
          break;
        case o("WAWebApiMessageInfoStore").RetryEligibilityResult
          .INELIGIBLE_CHANGED_IDENTITY:
          I = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON
            .IDENTITY_CHANGE;
          break;
        case o("WAWebApiMessageInfoStore").RetryEligibilityResult
          .INELIGIBLE_NOT_SENDING_DEVICE:
          I = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON
            .DEVICE_NOT_RECIPIENT;
          break;
        default:
          I = o("WAWebWamEnumRetryRejectReason").RETRY_REJECT_REASON.OTHER;
          break;
      }
      var D = new (o("WAWebE2eRetryRejectWamEvent").E2eRetryRejectWamEvent)({
          isPq: a === !0,
          pqFallbackReason:
            a === !1
              ? o("WAWebWamEnumPqFallbackReason").PQ_FALLBACK_REASON
                  .PQ_NO_SESSION_REGULAR_FALLBACK
              : void 0,
          senderDeviceType: c.isCompanion()
            ? o("WAWebWamEnumDeviceType").DEVICE_TYPE.COMPANION
            : o("WAWebWamEnumDeviceType").DEVICE_TYPE.PRIMARY,
          messageType: o("WAWebWamMsgUtils").getWamMessageType(g.data),
          msgRetryCount: d,
          retryRevoke: T,
          retryRejectReason: I,
          sessionScope: o("WAWebSessionScopeWamUtils").sessionScopeToWamType(m),
        }),
        x = o("WAWebWamMsgUtils").getWamE2eSenderType(c);
      return (
        x != null && (D.e2eSenderType = x),
        c.isHosted() &&
          (D.encryptionType = o(
            "WAWebWamEnumEncryptionTypeCode",
          ).ENCRYPTION_TYPE_CODE.COEX),
        D.commit(),
        null
      );
    }
    function L(e, t) {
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
    async function E(e) {
      var t = e.allowPendingPreKeyReuse,
        r = t === void 0 ? !0 : t,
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
            await x(h),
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
            await x(h),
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
      var b = await I(h, s);
      return (n("cr:510") == null
        ? void 0
        : n("cr:510").shouldRejectAeaKeyResponse(b)) === !0
        ? (o("WALogger").LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] rejected retry key bundle for ",
                "",
              ])),
            h.toLogString(),
          ),
          !1)
        : (await k({
            allowReuse: r,
            keyBundle: s,
            regId: g,
            requester: h,
            sessionScope: C,
          }),
          await o("WAWebProcessKeyBundle").commitAeaKeyResponse(b),
          T({ is1on1: l, requester: h, sessionScope: C }) &&
            (await D({ allowReuse: i, keyBundle: s, regId: g, requester: h })),
          !0);
    }
    async function k(e) {
      var t = e.allowReuse,
        n = e.keyBundle,
        r = e.regId,
        a = e.requester,
        i = e.sessionScope;
      if (
        t &&
        (await P({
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
    async function I(e, t) {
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
    function T(e) {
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
    async function D(e) {
      var t = e.allowReuse,
        n = e.keyBundle,
        r = e.regId,
        a = e.requester,
        i = n.kyberKey;
      try {
        if (await $({ allowReuse: t, keyBundle: n, regId: r, requester: a })) {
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
    async function x(e) {
      if (!M()) {
        var t;
        (((t = e.device) != null ? t : o("WAJids").DEFAULT_DEVICE_ID) ===
          o("WAJids").DEFAULT_DEVICE_ID &&
          (await (n("cr:17732") == null
            ? void 0
            : n("cr:17732").saveAeaIdentityChangeBaseline(e))),
          await o("WAWebSignal").Session.deleteRemoteInfo(e));
        return;
      }
      await o("WAWebSignal").Session.deleteRemoteSession(e);
    }
    function $(e) {
      var t = e.allowReuse,
        n = e.keyBundle,
        r = e.regId,
        a = e.requester;
      return !t || n.kyberKey == null
        ? Promise.resolve(!1)
        : P({
            identity: n.identity,
            regId: r,
            requester: a,
            sessionScope: o("WAWebSessionScope").SessionScope.PQ,
            signedPreKeyId: n.skey.id,
          });
    }
    async function P(e) {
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
      return l && N();
    }
    function N() {
      return r("gkx")("24945");
    }
    function M() {
      try {
        return r("justknobx")._("8916");
      } catch (e) {
        return !0;
      }
    }
    ((l.loadGroupSentMessage = S),
      (l.getMsgIfAuthorized = R),
      (l.processKeyBundle = E),
      (l.isReusePendingPreKeySessionOnRetryOn = N));
  },
  98,
);
