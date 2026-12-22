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
    "WAWebE2EProtoUtils",
    "WAWebGroupHistoryGating",
    "WAWebGroupHistoryReportingTokenDBUtils",
    "WAWebGroupHistoryReportingTokenUtils",
    "WAWebHandleMsgError",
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
        var r = B(e),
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
        o("WAWebWidToJid").widToJidWithType(B(e)),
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
    async function D(e, t, n, r) {
      if (
        (n === void 0 && (n = "send"),
        r === void 0 && (r = 0),
        !o(
          "WAWebMessagePluginGenerateReportingTokenContent",
        ).isMsgTypeReportingTokenCompatible(e.type, e.subtype) ||
          o("WAWebMsgKeyUtils").isNoteToSelf(e.id))
      )
        return null;
      var a = o("WAWebMessagingGatingUtils").getSenderReportingTokenVersion();
      if (a <= 0) return null;
      var i = I(e),
        l = i.jidType,
        s = i.remoteJid;
      if (l === "interopUser" || s == null) return null;
      var u = e.reportingTokenContentInfo;
      if (u == null) {
        if (b.has(e.type))
          return (
            new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
              name: "reporting_token_missing_content_at_send",
              context: N(e, n, r),
            }).commit(),
            null
          );
        var c = o("encodeProtobuf").encodeProtobuf(
            o("WAWebProtobufsE2E.pb").MessageSpec,
            t,
          ),
          d = c.readByteArrayView();
        u = w(d, a);
      }
      var m = u,
        p = m.content,
        f = m.version;
      if (p.length === 0) return null;
      var g = x(e, t);
      if (g == null)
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
            context: P(e, n, e.messageSecret != null),
          }).commit(),
          null
        );
      var h = await E({
          messageSecret: g,
          stanzaId: e.id.id,
          senderJid: o("WAWebWidToJid").widToUserJid(
            o("WAWebUserUtils").getMeLidUserOrThrow(),
          ),
          remoteJid: s,
        }),
        y = await o("WACryptoHmac").hmacSha256(
          new Uint8Array(h),
          p != null ? p : new Uint8Array(0),
          _,
        );
      return { version: f, reportingToken: new Uint8Array(y) };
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
    function $(e, t) {
      var n,
        r,
        o = e.local === !0 ? 1 : 0;
      return (
        "type=" +
        e.type +
        ";subtype=" +
        ((n = e.subtype) != null ? n : "") +
        ";origin=" +
        t +
        ";ack=" +
        ((r = e.ack) != null ? r : "") +
        ";local=" +
        o
      );
    }
    function P(e, t, n) {
      var r = $(e, t);
      return n ? "secret_not_in_proto;" + r : r;
    }
    function N(e, t, n) {
      var r = e.messageSecret != null ? 1 : 0;
      return (
        $(e, t) +
        ";count=" +
        n +
        ";secret=" +
        r +
        ";age=" +
        M(e.t) +
        ";chat=" +
        e.id.remote.server
      );
    }
    function M(e) {
      if (e == null) return "";
      var t = o("WATimeUtils").unixTime() - e;
      return t < o("WATimeUtils").MINUTE_SECONDS
        ? "lt1m"
        : t < o("WATimeUtils").HOUR_SECONDS
          ? "lt1h"
          : t < o("WATimeUtils").DAY_SECONDS
            ? "lt1d"
            : t < o("WATimeUtils").WEEK_SECONDS
              ? "lt7d"
              : "ge7d";
    }
    function w(e, t) {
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
    async function A(t, n, r, a) {
      (r === void 0 && (r = "send"), a === void 0 && (a = 0));
      try {
        var i;
        if (
          o("WAWebSendMsgCommonApi").getEditAttrValue(n, t.subtype) ===
          o("WAWebAck").EDIT_ATTR.SENDER_REVOKE
        )
          return null;
        var l = (i = await D(t, n, r, a)) != null ? i : {},
          s = l.reportingToken,
          u = l.version;
        return s == null || u == null
          ? null
          : o("WAWap").wap(
              "reporting",
              null,
              o("WAWap").wap(
                "reporting_token",
                { v: o("WAWap").CUSTOM_STRING(String(u)) },
                s,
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
    async function F(e, t, n, r, a) {
      var i;
      if (
        (r === void 0 && (r = "send"),
        a === void 0 && (a = 0),
        e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
          e.id.remote.isGroup() &&
          o("WAWebE2EProtoUtils").isGroupRootKeyProtocolType(
            (i = t.protocolMessage) == null ? void 0 : i.type,
          ))
      )
        return null;
      if (e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_BUNDLE) {
        if (
          o(
            "WAWebGroupHistoryGating",
          ).isGroupHistorySenderReportingTokenEnabled(
            o("WAWebMsgGetters").getRemote(e),
          )
        ) {
          var l = await o(
            "WAWebGroupHistoryReportingTokenDBUtils",
          ).getGroupHistoryReportingTokenInfosForBundle(n);
          if (l != null)
            return o(
              "WAWebGroupHistoryReportingTokenUtils",
            ).buildGroupHistoryReportingMessageStanza(l);
        }
        return null;
      }
      return A(e, t, r, a);
    }
    async function O(e, t, n) {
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
    function B(e) {
      var t = o("WAWebMsgGetters").getBroadcastId(e);
      if (t != null) return t;
      var n = e.id.remote;
      return n.isRegularUser()
        ? n.isLid()
          ? o("WAWebUserUtils").getMeLidUserOrThrow()
          : o("WAWebUserUtils").getMeUserOrThrow()
        : n;
    }
    async function W(e, t, n, a) {
      var i = a === void 0 ? {} : a,
        l = i.dropIfRejected,
        s = l === void 0 ? !1 : l;
      try {
        if (!o("WAWebMessagingGatingUtils").isReportingTokenReceivingEnabled())
          return {
            res: !0,
            reportingTokenContent: null,
            reportingTokenKey: null,
          };
        var p = e.reportingTokenInfo;
        if (p == null || r("isEmptyObject")(p))
          return {
            res: !0,
            reportingTokenContent: null,
            reportingTokenKey: null,
          };
        if (p.reportingTag == null)
          return {
            res: !0,
            reportingTokenContent: null,
            reportingTokenKey: null,
          };
        var _ = p.reportingToken,
          f = p.version,
          g = { msg: e, reportingTokenVersion: f };
        if (_ == null) {
          var h = await V(e, t, p.validationPolicy, s);
          return babelHelpers.extends(
            { res: !0, reportingTokenContent: null, reportingTokenKey: null },
            h != null && { failureReason: h },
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
        var b;
        if (
          (o("WAWebMsgGetters").getIsEdited(e) &&
            (b = n != null ? n : await Y(e.protocolMessageKey)),
          (b = b != null ? b : e.messageSecret),
          b == null)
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
          var v = o("WAWebWamEnumReportingTokenValidationFailureReason")
            .REPORTING_TOKEN_VALIDATION_FAILURE_REASON.MISSING_MESSAGE_SECRET;
          return (
            o(
              "WAWebWamReportingTokenMismatchReporter",
            ).logReportingTokenValidationEvent(
              babelHelpers.extends({}, g, { reason: v, rejected: G(e, v, s) }),
            ),
            {
              res: !1,
              reportingTokenContent: null,
              reportingTokenKey: null,
              failureReason: v,
            }
          );
        }
        var S =
          f == null
            ? new Uint8Array(0)
            : o("WAWebReportingTokenContent").calculateReportingTokenContent(
                t,
                f,
              );
        if (S.length === 0) {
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
          var R = Q(f)
            ? o("WAWebWamEnumReportingTokenValidationFailureReason")
                .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                .EMPTY_REPORTING_TOKEN_CONTENT
            : o("WAWebWamEnumReportingTokenValidationFailureReason")
                .REPORTING_TOKEN_VALIDATION_FAILURE_REASON.UNSUPPORTED_VERSION;
          return (
            o(
              "WAWebWamReportingTokenMismatchReporter",
            ).logReportingTokenValidationEvent(
              babelHelpers.extends({}, g, { reason: R, rejected: G(e, R, s) }),
            ),
            {
              res: !1,
              reportingTokenContent: null,
              reportingTokenKey: null,
              failureReason: R,
            }
          );
        }
        var L = await z({
          messageSecret: b,
          msg: e,
          receivedReportingToken: _,
          derivedReportingTokenContent: S,
        });
        if (L.res === !0) return L;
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
            f,
          )
          .tags("messaging", "wa-ice", "report-token")
          .sendLogs("report-token-mismatch", C);
        var E = Q(f)
          ? o("WAWebWamEnumReportingTokenValidationFailureReason")
              .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
              .MISMATCH_REPORTING_TOKEN
          : o("WAWebWamEnumReportingTokenValidationFailureReason")
              .REPORTING_TOKEN_VALIDATION_FAILURE_REASON.UNSUPPORTED_VERSION;
        return (
          o(
            "WAWebWamReportingTokenMismatchReporter",
          ).logReportingTokenValidationEvent({
            msg: e,
            reason: E,
            rejected: G(e, E, s),
            reportingTokenVersion: f,
          }),
          babelHelpers.extends({}, L, { failureReason: E })
        );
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
    function q(e, t) {
      return !U(e, t) || e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN
        ? !1
        : o(
            "WAWebMessagePluginGenerateReportingTokenContent",
          ).isMsgTypeReportingTokenCompatible(e.type, e.subtype);
    }
    function U(e, t) {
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
    async function V(e, t, n, r) {
      if (
        !q(e, n) ||
        !o(
          "WAWebMessagingGatingUtils",
        ).isMissingReportingTokenDetectionEnabled()
      )
        return null;
      var a = o(
          "WAWebReportingTokenContent",
        ).getLatestReportingTokenExclusionVersion(),
        i = o("WAWebReportingTokenContent").calculateReportingTokenContent(
          t,
          a,
        );
      if (i.length === 0) return null;
      var l = null;
      if (o("WAWebMsgGetters").getIsEdited(e)) {
        var s = await J(e.protocolMessageKey);
        if (s == null) return null;
        l = s.messageSecret;
      }
      var u = l != null ? l : e.messageSecret,
        c =
          u != null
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
          reason: c,
          rejected: G(e, c, r),
          reportingTokenVersion: a,
        }),
        c
      );
    }
    function H(e, t, n) {
      if (n === void 0) {
        var r;
        n = (r = e.reportingTokenInfo) == null ? void 0 : r.validationPolicy;
      }
      var a =
        t === void 0 ||
        t ===
          o("WAWebWamEnumReportingTokenValidationFailureReason")
            .REPORTING_TOKEN_VALIDATION_FAILURE_REASON.UNSUPPORTED_VERSION
          ? null
          : t ===
                o("WAWebWamEnumReportingTokenValidationFailureReason")
                  .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                  .MISSING_REPORTING_TOKEN ||
              t ===
                o("WAWebWamEnumReportingTokenValidationFailureReason")
                  .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                  .MISSING_REPORTING_TOKEN_SECRET
            ? o("WAWebHandleMsgError").ReportingTokenDropKind.Missing
            : o("WAWebHandleMsgError").ReportingTokenDropKind.Invalid;
      return a != null &&
        !e.id.fromMe &&
        n ===
          o("WAWebReportingTokenConstants").ReportingTokenValidationPolicy
            .Reject &&
        o("WAWebABProps").getABPropConfigValue("rt_message_drop_when_invalid")
        ? a
        : null;
    }
    function G(e, t, n) {
      return n && H(e, t) != null;
    }
    async function z(e) {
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
    function j(e) {
      return Q(e)
        ? o(
            "WAWebMessagingGatingUtils",
          ).isReportingTokenValidationFailureDebugPlaceholderEnabled()
        : !1;
    }
    function K(e, t) {
      var n;
      if (
        !(
          t !==
            o("WAWebWamEnumReportingTokenValidationFailureReason")
              .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
              .MISMATCH_REPORTING_TOKEN ||
          !j((n = e.reportingTokenInfo) == null ? void 0 : n.version)
        )
      ) {
        var r = X(e);
        o(
          "WAWebMessageInsertDebugPlaceholderWorkerCompatible",
        ).maybeInsertDebugPlaceholder({
          externalId: r.externalId,
          nackReason: o("WAWebCreateNackFromStanza").NackReason.ParsingError,
          msgInfo: r,
          offline: !1,
          additionalInfo:
            "reporting token validation failed for msg " + e.id.toString(),
        });
      }
    }
    function Q(e) {
      return e == null
        ? !1
        : e < o("WAWebReportingTokenConstants").REPORTING_TOKEN_VERSION.V3
          ? e <= o("WAWebMessagingGatingUtils").getSenderReportingTokenVersion()
          : e <=
            o(
              "WAWebReportingTokenContent",
            ).getLatestReportingTokenExclusionVersion();
    }
    function X(e) {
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
    async function Y(e) {
      var t = await J(e);
      return t == null ? void 0 : t.messageSecret;
    }
    async function J(e) {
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
      (l.calculateSenderReportingTokenContent = w),
      (l.genReportingTokenBody = A),
      (l.genReportingTokenBodyForStanza = F),
      (l.genClientReportingTokenMixinArgs = O),
      (l.validateReportingTokenInfo = W),
      (l.getReportingTokenDropKind = H),
      (l.showDebugPlaceholderForReportingTokenMismatch = j),
      (l.maybeInsertReportingTokenMismatchDebugPlaceholder = K),
      (l.isSupportedReceiveVersion = Q),
      (l.genDebugMsgInfo = X));
  },
  98,
);
