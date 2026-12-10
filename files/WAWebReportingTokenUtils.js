__d(
  "WAWebReportingTokenUtils",
  [
    "WABase64",
    "WABinary",
    "WACryptoHkdf",
    "WACryptoHmac",
    "WACryptoUtils",
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAUseCaseSecret",
    "WAWap",
    "WAWebABProps",
    "WAWebAck",
    "WAWebAddonQueryUtils",
    "WAWebApiContact",
    "WAWebCreateNackFromStanza",
    "WAWebCriticalEventWamEvent",
    "WAWebGroupHistoryGating",
    "WAWebGroupHistoryReportingTokenDBUtils",
    "WAWebGroupHistoryReportingTokenUtils",
    "WAWebHandleMsgTypes",
    "WAWebLidMigrationUtils",
    "WAWebMessageInsertDebugPlaceholderWorkerCompatible",
    "WAWebMessagePluginGenerateReportingTokenContent",
    "WAWebMessageSecretErrorsWamEvent",
    "WAWebMessagingGatingUtils",
    "WAWebMsgGetters",
    "WAWebMsgKeyUtils",
    "WAWebMsgType",
    "WAWebProtobufsE2E.pb",
    "WAWebReportingTokenConstants",
    "WAWebReportingTokenContent",
    "WAWebSendMsgCommonApi",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebWamEnumMessageSecretAllowedType",
    "WAWebWamEnumMessageSecretErrorType",
    "WAWebWamEnumReportingTokenValidationFailureReason",
    "WAWebWamMsgUtils",
    "WAWebWamReportingTokenMismatchReporter",
    "WAWebWid",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "encodeProtobuf",
    "isEmptyObject",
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
      _ = 16,
      f = 32,
      g = 6,
      h = 7,
      y = { sampling: 0.01 },
      C = { sampling: 1 },
      b = new Set([
        (p = o("WAWebMsgType")).MSG_TYPE.COMMENT,
        p.MSG_TYPE.EVENT_EDIT_ENCRYPTED,
        p.MSG_TYPE.EVENT_RESPONSE,
        p.MSG_TYPE.MESSAGE_EDIT_ENCRYPTED,
        p.MSG_TYPE.POLL_ADD_OPTION_ENCRYPTED,
        p.MSG_TYPE.POLL_EDIT_ENCRYPTED,
        p.MSG_TYPE.POLL_UPDATE,
        p.MSG_TYPE.REACTION,
        p.MSG_TYPE.REACTION_ENC,
      ]);
    function v(e) {
      return o("WAWebMsgGetters").getIsGroupStatus(e)
        ? o("WAWebMsgGetters").getAuthor(e)
        : o("WAWebMsgGetters").getSender(e);
    }
    function S(e) {
      var t = v(e);
      return t == null
        ? null
        : t.isLid()
          ? o("WAWebLidMigrationUtils").toPn(t)
          : t;
    }
    function R(e) {
      var t = v(e);
      if (t == null) return null;
      if (t.isLid()) return t;
      if (e.preMatChat != null) return e.preMatChat;
      var n = o("WAWebApiContact").getCurrentLid(
        o("WAWebWidFactory").asUserWidOrThrow(t),
      );
      return n != null ? o("WAWebWidFactory").createWid(n.toString()) : null;
    }
    function L(e) {
      var t = v(e);
      if (t == null) return [];
      var n = e.id.remote.isRegularUser();
      if (!n || o("WAWebMsgGetters").getBroadcastId(e) != null) {
        var r = A(e),
          a = S(e),
          i = R(e);
        return [
          { senderWid: t, receiverWid: r },
          { senderWid: t.isLid() ? a : i, receiverWid: r },
        ];
      }
      var l = S(e),
        s = R(e),
        u = o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
        c = o("WAWebUserUtils").getMeLidUserOrThrow(),
        d = t.isLid()
          ? [
              { senderWid: s, receiverWid: c },
              { senderWid: l, receiverWid: u },
            ]
          : [
              { senderWid: l, receiverWid: u },
              { senderWid: s, receiverWid: c },
            ];
      return (
        o("WAWebABProps").getABPropConfigValue(
          "rt_swapped_fallback_validation",
        ) &&
          d.push(
            { senderWid: s, receiverWid: u },
            { senderWid: l, receiverWid: c },
          ),
        d
      );
    }
    async function E(e) {
      var t = e.messageSecret,
        n = e.remoteJid,
        r = e.senderJid,
        a = e.stanzaId,
        i = o("WABinary")
          .Binary.build(
            a,
            r,
            n,
            o("WAUseCaseSecret").UseCaseSecretModificationType.REPORT_TOKEN,
          )
          .readBuffer();
      return o("WACryptoHkdf").extractAndExpand(
        t instanceof ArrayBuffer ? new Uint8Array(t) : t,
        i,
        f,
      );
    }
    function k(e) {
      return o("WAJids").extractFromJid(
        o("WAWebWidToJid").widToJidWithType(A(e)),
      );
    }
    function I(e) {
      var t = e.id.remote;
      t.isRegularUser() && !t.isLid() && e.to.isLid() && (t = e.to);
      var n = o("WAWebWidToJid").widToJidWithType(t);
      return { jidType: n.jidType, remoteJid: o("WAJids").extractFromJid(n) };
    }
    function T(e) {
      var t, n;
      if (e.encFilehash == null && e.caption == null) return null;
      var r = new Uint8Array(
          o("WABase64").decodeB64((t = e.encFilehash) != null ? t : ""),
        ),
        a = new TextEncoder().encode((n = e.caption) != null ? n : ""),
        i = new Uint8Array(r.length + a.length);
      return (
        i.set(r),
        i.set(a, r.length),
        self.crypto.getRandomValues(new Uint8Array(i.length))
      );
    }
    async function D(e, t, n) {
      if (
        (n === void 0 && (n = "send"),
        !o(
          "WAWebMessagePluginGenerateReportingTokenContent",
        ).isMsgTypeReportingTokenCompatible(e.type, e.subtype) ||
          o("WAWebMsgKeyUtils").isNoteToSelf(e.id))
      )
        return null;
      var r = o("WAWebMessagingGatingUtils").getSenderReportingTokenVersion();
      if (r <= 0) return null;
      var a = I(e),
        i = a.jidType,
        l = a.remoteJid;
      if (i === "interopUser" || l == null) return null;
      var s = e.reportingTokenContentInfo;
      if (s == null) {
        if (b.has(e.type)) return null;
        var u = o("encodeProtobuf").encodeProtobuf(
            o("WAWebProtobufsE2E.pb").MessageSpec,
            t,
          ),
          c = u.readByteArrayView();
        s = P(c, r);
      }
      var d = s,
        m = d.content,
        p = d.version;
      if (m.length === 0) return null;
      var f = x(e, t);
      if (f == null)
        return (
          new (o(
            "WAWebMessageSecretErrorsWamEvent",
          ).MessageSecretErrorsWamEvent)({
            messageSecretAllowedList: o("WAWebWamEnumMessageSecretAllowedType")
              .MESSAGE_SECRET_ALLOWED_TYPE.MESSAGE_REPORTING_TOKEN,
            messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(e),
            messageSecretError: o("WAWebWamEnumMessageSecretErrorType")
              .MESSAGE_SECRET_ERROR_TYPE.MISSING_MESSAGE_SECRET,
          }).commit(),
          new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
            name: "reporting_token_missing_fk_at_send",
            context: $(e, n, e.messageSecret != null),
          }).commit(),
          null
        );
      var g = await E({
          messageSecret: f,
          stanzaId: e.id.id,
          senderJid: o("WAWebWidToJid").widToUserJid(
            o("WAWebUserUtils").getMeLidUserOrThrow(),
          ),
          remoteJid: l,
        }),
        h = await o("WACryptoHmac").hmacSha256(
          new Uint8Array(g),
          m != null ? m : new Uint8Array(0),
          _,
        );
      return { version: p, reportingToken: new Uint8Array(h) };
    }
    function x(e, t) {
      var n,
        o,
        a = (n = t.messageContextInfo) == null ? void 0 : n.messageSecret;
      return e.reportingTokenContentInfo == null && r("justknobx")._("8516")
        ? a
        : (o = e.messageSecret) != null
          ? o
          : a;
    }
    function $(e, t, n) {
      var r,
        o,
        a = e.local === !0 ? 1 : 0,
        i =
          "type=" +
          e.type +
          ";subtype=" +
          ((r = e.subtype) != null ? r : "") +
          ";origin=" +
          t +
          ";ack=" +
          ((o = e.ack) != null ? o : "") +
          ";local=" +
          a;
      return n ? "secret_not_in_proto;" + i : i;
    }
    function P(e, t) {
      var n = o("WAWebReportingTokenContent").calculateReportingTokenContent(
        e,
        t,
      );
      return t < o("WAWebReportingTokenConstants").REPORTING_TOKEN_VERSION.V3 &&
        n.length === 0 &&
        o("WAWebMessagingGatingUtils").isReportingTokenV3HybridSendingEnabled()
        ? {
            content: o(
              "WAWebReportingTokenContent",
            ).calculateReportingTokenContent(
              e,
              o("WAWebReportingTokenConstants").REPORTING_TOKEN_VERSION.V3,
            ),
            version: o("WAWebReportingTokenConstants").REPORTING_TOKEN_VERSION
              .V3,
          }
        : { content: n, version: t };
    }
    async function N(t, n, r) {
      r === void 0 && (r = "send");
      try {
        var a;
        if (
          o("WAWebSendMsgCommonApi").getEditAttrValue(n, t.subtype) ===
          o("WAWebAck").EDIT_ATTR.SENDER_REVOKE
        )
          return null;
        var i = (a = await D(t, n, r)) != null ? a : {},
          l = i.reportingToken,
          s = i.version;
        return l == null || s == null
          ? null
          : o("WAWap").wap(
              "reporting",
              null,
              o("WAWap").wap(
                "reporting_token",
                { v: o("WAWap").CUSTOM_STRING(String(s)) },
                l,
              ),
            );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "unexpected exception in generating reporting token body: ",
                  "",
                ])),
              t,
            )
            .tags("messaging", "wa-ice", "report-token")
            .sendLogs("report-token-unexpected-exception", y),
          null
        );
      }
    }
    async function M(e, t, n, r) {
      if (
        (r === void 0 && (r = "send"),
        e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_BUNDLE)
      ) {
        if (
          o(
            "WAWebGroupHistoryGating",
          ).isGroupHistorySenderReportingTokenEnabled(
            o("WAWebMsgGetters").getRemote(e),
          )
        ) {
          var a = await o(
            "WAWebGroupHistoryReportingTokenDBUtils",
          ).getGroupHistoryReportingTokenInfosForBundle(n);
          if (a != null)
            return o(
              "WAWebGroupHistoryReportingTokenUtils",
            ).buildGroupHistoryReportingMessageStanza(a);
        }
        return null;
      }
      return N(e, t, r);
    }
    async function w(e, t, n) {
      n === void 0 && (n = "send");
      try {
        var r,
          a = (r = await D(e, t, n)) != null ? r : {},
          i = a.reportingToken,
          l = a.version;
        return i == null || l == null
          ? null
          : { reportingTokenV: l, reportingTokenElementValue: i };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "unexpected exception in generating reporting token mixin args: ",
                  "",
                ])),
              e,
            )
            .tags("messaging", "wa-ice", "report-token")
            .sendLogs("report-token-unexpected-exception", y),
          null
        );
      }
    }
    function A(e) {
      var t = o("WAWebMsgGetters").getBroadcastId(e);
      if (t != null) return t;
      var n = e.id.remote;
      return n.isRegularUser()
        ? n.isLid()
          ? o("WAWebUserUtils").getMeLidUserOrThrow()
          : o("WAWebUserUtils").getMeUserOrThrow()
        : n;
    }
    async function F(e, t) {
      try {
        if (!o("WAWebMessagingGatingUtils").isReportingTokenReceivingEnabled())
          return {
            res: !0,
            reportingTokenContent: null,
            reportingTokenKey: null,
          };
        var n = e.reportingTokenInfo;
        if (n == null || r("isEmptyObject")(n))
          return {
            res: !0,
            reportingTokenContent: null,
            reportingTokenKey: null,
          };
        if (n.reportingTag == null)
          return {
            res: !0,
            reportingTokenContent: null,
            reportingTokenKey: null,
          };
        var a = n.reportingToken,
          i = n.version,
          l = { msg: e, reportingTokenVersion: i };
        if (a == null) {
          var s = await W(e, t, n.validationPolicy);
          return babelHelpers.extends(
            { res: !0, reportingTokenContent: null, reportingTokenKey: null },
            s != null && { failureReason: s },
          );
        }
        if (
          !o(
            "WAWebMessagePluginGenerateReportingTokenContent",
          ).isMsgTypeReportingTokenCompatible(e.type, e.subtype)
        )
          return {
            res: !0,
            reportingTokenContent: null,
            reportingTokenKey: null,
          };
        var p;
        if (
          (o("WAWebMsgGetters").getIsEdited(e) &&
            (p = await G(e.protocolMessageKey)),
          (p = p != null ? p : e.messageSecret),
          p == null)
        ) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "message secret cannot be null for validating reporting token info: ",
                  "-",
                  "",
                ])),
              e.type,
              e.subtype,
            )
            .tags("messaging", "wa-ice", "report-token")
            .sendLogs("report-token-null-message-secret", C);
          var _ = o("WAWebWamEnumReportingTokenValidationFailureReason")
            .REPORTING_TOKEN_VALIDATION_FAILURE_REASON.MISSING_MESSAGE_SECRET;
          return (
            o(
              "WAWebWamReportingTokenMismatchReporter",
            ).logReportingTokenValidationEvent(
              babelHelpers.extends({}, l, { reason: _ }),
            ),
            {
              res: !1,
              reportingTokenContent: null,
              reportingTokenKey: null,
              failureReason: _,
            }
          );
        }
        var f =
          i == null
            ? new Uint8Array(0)
            : o("WAWebReportingTokenContent").calculateReportingTokenContent(
                t,
                i,
              );
        if (f.length === 0) {
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "reporting token content cannot be empty for validating reporting token info. Message: ",
                  "-",
                  "",
                ])),
              e.type,
              e.subtype,
            )
            .tags("messaging", "wa-ice", "report-token")
            .sendLogs("report-token-empty-reporting-token-content", C);
          var g = V(i)
            ? o("WAWebWamEnumReportingTokenValidationFailureReason")
                .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                .EMPTY_REPORTING_TOKEN_CONTENT
            : o("WAWebWamEnumReportingTokenValidationFailureReason")
                .REPORTING_TOKEN_VALIDATION_FAILURE_REASON.UNSUPPORTED_VERSION;
          return (
            o(
              "WAWebWamReportingTokenMismatchReporter",
            ).logReportingTokenValidationEvent(
              babelHelpers.extends({}, l, { reason: g }),
            ),
            {
              res: !1,
              reportingTokenContent: null,
              reportingTokenKey: null,
              failureReason: g,
            }
          );
        }
        var h = await q({
          messageSecret: p,
          msg: e,
          receivedReportingToken: a,
          derivedReportingTokenContent: f,
        });
        if (h.res === !0) return h;
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "Franking tag doesn't match for message ",
                ": ",
                "-",
                ". Received version: ",
                "",
              ])),
            e.id.toString(),
            e.type,
            e.subtype,
            i,
          )
          .tags("messaging", "wa-ice", "report-token")
          .sendLogs("report-token-mismatch", C);
        var b = V(i)
          ? o("WAWebWamEnumReportingTokenValidationFailureReason")
              .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
              .MISMATCH_REPORTING_TOKEN
          : o("WAWebWamEnumReportingTokenValidationFailureReason")
              .REPORTING_TOKEN_VALIDATION_FAILURE_REASON.UNSUPPORTED_VERSION;
        if (
          (o(
            "WAWebWamReportingTokenMismatchReporter",
          ).logReportingTokenValidationEvent({
            msg: e,
            reason: b,
            reportingTokenVersion: i,
          }),
          U(i))
        ) {
          var v = H(e);
          o(
            "WAWebMessageInsertDebugPlaceholderWorkerCompatible",
          ).maybeInsertDebugPlaceholder({
            externalId: v.externalId,
            nackReason: o("WAWebCreateNackFromStanza").NackReason.ParsingError,
            msgInfo: v,
            offline: !1,
            additionalInfo:
              "reporting token validation failed for msg " + e.id.toString(),
          });
        }
        return babelHelpers.extends({}, h, { failureReason: b });
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "unexpected exception in validating reporting token info: ",
                  "",
                ])),
              e,
            )
            .tags("messaging", "wa-ice", "report-token")
            .sendLogs("report-token-unexpected-exception", y),
          { res: !1, reportingTokenContent: null, reportingTokenKey: null }
        );
      }
    }
    function O(e, t) {
      return !B(e, t) || e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN
        ? !1
        : o(
            "WAWebMessagePluginGenerateReportingTokenContent",
          ).isMsgTypeReportingTokenCompatible(e.type, e.subtype);
    }
    function B(e, t) {
      return (
        t ===
          o("WAWebReportingTokenConstants").ReportingTokenValidationPolicy
            .LogMissingReportingToken ||
        (t ===
          o("WAWebReportingTokenConstants").ReportingTokenValidationPolicy
            .Reject &&
          o("WAWebMsgGetters").getIsStatus(e))
      );
    }
    async function W(e, t, n) {
      if (
        !O(e, n) ||
        !o(
          "WAWebMessagingGatingUtils",
        ).isMissingReportingTokenDetectionEnabled()
      )
        return null;
      var r = o(
          "WAWebReportingTokenContent",
        ).getLatestReportingTokenExclusionVersion(),
        a = o("WAWebReportingTokenContent").calculateReportingTokenContent(
          t,
          r,
        );
      if (a.length === 0) return null;
      var i = null;
      if (o("WAWebMsgGetters").getIsEdited(e)) {
        var l = await z(e.protocolMessageKey);
        if (l == null) return null;
        i = l.messageSecret;
      }
      var s = i != null ? i : e.messageSecret,
        u =
          s != null
            ? o("WAWebWamEnumReportingTokenValidationFailureReason")
                .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                .MISSING_REPORTING_TOKEN
            : o("WAWebWamEnumReportingTokenValidationFailureReason")
                .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                .MISSING_REPORTING_TOKEN_SECRET;
      return (
        o(
          "WAWebWamReportingTokenMismatchReporter",
        ).logReportingTokenValidationEvent({
          msg: e,
          reason: u,
          reportingTokenVersion: r,
        }),
        u
      );
    }
    async function q(e) {
      var t = e.derivedReportingTokenContent,
        n = e.messageSecret,
        r = e.msg,
        a = e.receivedReportingToken,
        i = L(r);
      if (i.length === 0)
        return {
          res: !1,
          reportingTokenContent: null,
          reportingTokenKey: null,
        };
      var l = null;
      for (var s of i) {
        var u,
          c = s.receiverWid,
          d = s.senderWid;
        if (!(d == null || c == null)) {
          var m = o("WAJids").extractFromJid(
              o("WAWebWidToJid").widToJidWithType(c),
            ),
            p = o("WAWebWidToJid").widToUserJid(d),
            f = new Uint8Array(
              await E({
                messageSecret: n,
                stanzaId: r.id.id,
                senderJid: p,
                remoteJid: m,
              }),
            );
          l = f;
          var g = new Uint8Array(await o("WACryptoHmac").hmacSha256(f, t, _)),
            h = o("WACryptoUtils").uint8ArraysEqual(
              g,
              (u = a.subarray(0, 32)) != null ? u : new Uint8Array(0),
            );
          if (h)
            return { res: !0, reportingTokenContent: t, reportingTokenKey: f };
        }
      }
      return { res: !1, reportingTokenContent: t, reportingTokenKey: l };
    }
    function U(e) {
      return V(e)
        ? o(
            "WAWebMessagingGatingUtils",
          ).isReportingTokenValidationFailureDebugPlaceholderEnabled()
        : !1;
    }
    function V(e) {
      return e == null
        ? !1
        : e < o("WAWebReportingTokenConstants").REPORTING_TOKEN_VERSION.V3
          ? e <= o("WAWebMessagingGatingUtils").getSenderReportingTokenVersion()
          : e <=
            o(
              "WAWebReportingTokenContent",
            ).getLatestReportingTokenExclusionVersion();
    }
    function H(e) {
      var t,
        n,
        a = e.id.id + "DEBUG",
        i = e.id.remote,
        l = {
          author: (t = v(e)) != null ? t : e.from,
          chat: i,
          count: null,
          edit: -1,
          isHsm: !1,
          externalId: a,
          pushname: "Debug",
          ts: o("WATimeUtils").castToUnixTime(((n = e.t) != null ? n : 0) + 1),
        };
      return r("WAWebWid").isGroup(i)
        ? babelHelpers.extends({}, l, {
            type: o("WAWebHandleMsgTypes").MESSAGE_TYPE.GROUP,
            isDirect: !1,
          })
        : babelHelpers.extends({}, l, {
            type: o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT,
          });
    }
    async function G(e) {
      var t = await z(e);
      return t == null ? void 0 : t.messageSecret;
    }
    async function z(e) {
      if (e == null) return null;
      var t = await o("WAWebAddonQueryUtils").getParentMsgsByMsgKey([e]);
      return t.get(e.toString());
    }
    ((l.REPORTING_TOKEN_SIZE = _),
      (l.REPORTING_TOKEN_KEY_SIZE = f),
      (l.REPORTING_TOKEN_STORAGE_SIZE = g),
      (l.REPORTING_TOKEN_INVALID_STORAGE_SIZE = h),
      (l.genReportingTokenKeyFromMessageSecret = E),
      (l.getRemoteJidOnReceiverSide = k),
      (l.getMediaReportingTokenContent = T),
      (l.genReportingToken = D),
      (l.calculateSenderReportingTokenContent = P),
      (l.genReportingTokenBody = N),
      (l.genReportingTokenBodyForStanza = M),
      (l.genClientReportingTokenMixinArgs = w),
      (l.validateReportingTokenInfo = F),
      (l.showDebugPlaceholderForReportingTokenMismatch = U),
      (l.isSupportedReceiveVersion = V),
      (l.genDebugMsgInfo = H));
  },
  98,
);
