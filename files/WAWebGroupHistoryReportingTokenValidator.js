__d(
  "WAWebGroupHistoryReportingTokenValidator",
  [
    "WACryptoUtils",
    "WALogger",
    "WATimeUtils",
    "WAWebGroupHistoryGating",
    "WAWebGroupHistoryReportingTokenDBUtils",
    "WAWebGroupHistoryReportingTokenGenerator",
    "WAWebMessagingGatingUtils",
    "WAWebMsgType",
    "WAWebProtobufsGroupHistory.pb",
    "WAWebReportingTokenConstants",
    "WAWebReportingTokenContent",
    "WAWebReportingTokenUtils",
    "WAWebWamEnumReportingTokenValidationFailureReason",
    "WAWebWamReportingTokenMismatchReporter",
    "WAWebWidToJid",
    "decodeProtobuf",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m;
    function p(e) {
      return e.type === "revoked" && e.protocolMessageKey != null
        ? e.protocolMessageKey.id
        : e.id.id;
    }
    function _(e) {
      return e.type === "revoked" && e.protocolMessageKey != null
        ? e.protocolMessageKey.toString()
        : e.id.toString();
    }
    async function f(t) {
      var n,
        r = t.bundleMessageSecret,
        a = t.bundleMsgId,
        i = t.bundleMsgTimestamp,
        l = t.bundleSenderWid,
        u = t.bundleSenderWithDevice,
        c = t.groupWid,
        d = t.inflatedBytes,
        m = a.toString(),
        p = a.id;
      if (
        !o(
          "WAWebGroupHistoryGating",
        ).isGroupHistoryReceiverReportingTokenEnabled()
      )
        return null;
      if (l == null)
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-history] Missing bundle sender for ",
                "",
              ])),
            m,
          ),
          null
        );
      var _ = await o(
        "WAWebGroupHistoryReportingTokenDBUtils",
      ).getGroupHistoryReportingTokenInfosForBundle(m);
      if (_ == null || _.length === 0)
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-history] No stored reporting tokens found for bundle ",
                "",
              ])),
            m,
          ),
          null
        );
      var f = new Map();
      for (var g of _) {
        var h,
          y = (h = f.get(g.stanzaId)) != null ? h : [];
        (y.push(g), f.set(g.stanzaId, y));
      }
      var C = o("decodeProtobuf").decodeProtobuf(
        o("WAWebProtobufsGroupHistory.pb").GroupHistoryWithMessageBytesSpec,
        d,
      );
      return {
        receivedTokenMap: f,
        messageBytesArray: [].concat(
          C.messages,
          (n = C.outOfWindowPinnedMessages) != null ? n : [],
        ),
        bundleMessageSecret: r,
        senderJid: o("WAWebWidToJid").widToUserJid(l),
        bundleSenderWithDevice: u != null ? u : l,
        groupJid: o("WAWebWidToJid").widToGroupJid(c),
        bundleMsgKey: m,
        bundleMsgStanzaId: p,
        bundleMsgTimestamp: i,
      };
    }
    async function g(e, t, n) {
      var r,
        a = p(e),
        i = n.receivedTokenMap.get(a);
      if (i == null || i.length === 0)
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-history] msg ",
                  " missing from public stanza",
                ])),
              a,
            )
            .tags("messaging"),
          y(
            e,
            n,
            o("WAWebWamEnumReportingTokenValidationFailureReason")
              .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
              .GROUP_HISTORY_MESSAGE_MISSING_FROM_PUBLIC_STANZA,
            null,
            null,
            o(
              "WAWebGroupHistoryGating",
            ).isGroupHistoryMissingFromPublicStanzaDropEnabled(),
          )
        );
      var l =
          (r = i.reduce(function (e, t) {
            return e != null ? e : t.version;
          }, null)) != null
            ? r
            : o("WAWebMessagingGatingUtils").getSenderReportingTokenVersion(),
        s = await C(t, n, a, l, i);
      if (!h(s == null ? void 0 : s.match)) {
        var m = v(e, t, i, n);
        if (m != null)
          return {
            row: b({ ctx: n, parsedMsg: e, receivedInfo: m, stanzaId: a }),
            failureReason: null,
          };
      }
      if (s == null) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[group-history] Missing message secret for message ",
                "",
              ])),
            a,
          )
          .tags("messaging");
        var _ = o("WAWebWamEnumReportingTokenValidationFailureReason")
            .REPORTING_TOKEN_VALIDATION_FAILURE_REASON.MISSING_MESSAGE_SECRET,
          f = i[0].validationPolicy;
        return y(
          e,
          n,
          _,
          l,
          f,
          o("WAWebReportingTokenUtils").getReportingTokenDropKind(e, _, f) !=
            null,
        );
      }
      var g = s.computedInfo,
        S = s.match,
        R = S.failureReason,
        L = S.isValid,
        E = S.receivedInfo;
      if (E == null) return { row: null, failureReason: R };
      var k =
        R != null &&
        o("WAWebReportingTokenUtils").getReportingTokenDropKind(
          e,
          R,
          E.validationPolicy,
        ) != null;
      return (
        R != null &&
          (o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-history] token validation failed for msg ",
                  "",
                ])),
              a,
            )
            .tags("messaging"),
          o(
            "WAWebWamReportingTokenMismatchReporter",
          ).logReportingTokenValidationEvent({
            msg: e,
            reason: R,
            reportingTokenVersion: l,
            isPartOfGroupHistory: !0,
            groupHistoryBundleMessageId: n.bundleMsgStanzaId,
            senderOverride: n.bundleSenderWithDevice,
            rejected: k,
            validationPolicy: E.validationPolicy,
          })),
        {
          row: b({
            computedInfo: g,
            ctx: n,
            isValid: L,
            parsedMsg: e,
            receivedInfo: E,
            stanzaId: a,
          }),
          failureReason: R,
          rejected: k,
        }
      );
    }
    function h(e) {
      var t;
      return (
        (e == null ? void 0 : e.isValid) === !0 &&
        ((t = e.receivedInfo) == null ? void 0 : t.reportingToken) != null
      );
    }
    function y(e, t, n, r, a, i) {
      return (
        i === void 0 && (i = !1),
        o(
          "WAWebWamReportingTokenMismatchReporter",
        ).logReportingTokenValidationEvent({
          msg: e,
          reason: n,
          reportingTokenVersion: r,
          isPartOfGroupHistory: !0,
          groupHistoryBundleMessageId: t.bundleMsgStanzaId,
          senderOverride: t.bundleSenderWithDevice,
          rejected: i,
          validationPolicy: a,
        }),
        { row: null, failureReason: n, rejected: i }
      );
    }
    async function C(e, t, n, r, a) {
      if (t.bundleMessageSecret == null) return null;
      var i = await o(
          "WAWebGroupHistoryReportingTokenGenerator",
        ).computeReportingTokenForMessage({
          bundleMessageSecret: t.bundleMessageSecret,
          groupJid: t.groupJid,
          msgInfo: e,
          reportingTokenVersion: r,
          senderJid: t.senderJid,
          stanzaId: n,
        }),
        l = i.info,
        s = i.isSupportedReceiveVersion,
        u = R(l, a);
      return u.failureReason != null && !s
        ? {
            computedInfo: l,
            match: babelHelpers.extends({}, u, {
              failureReason: o(
                "WAWebWamEnumReportingTokenValidationFailureReason",
              ).REPORTING_TOKEN_VALIDATION_FAILURE_REASON.UNSUPPORTED_VERSION,
            }),
          }
        : { computedInfo: l, match: u };
    }
    function b(e) {
      var t = e.computedInfo,
        n = t === void 0 ? null : t,
        r = e.ctx,
        a = e.isValid,
        i = a === void 0 ? !0 : a,
        l = e.parsedMsg,
        s = e.receivedInfo,
        u = e.stanzaId,
        c = s.reportingTag;
      if (c == null) return null;
      var d = {
        msgKey: _(l),
        stanzaId: u,
        reportingTag: c,
        msgTs: r.bundleMsgTimestamp,
        receivedTs: o("WATimeUtils").unixTimeMs(),
        reportingTagParticipant: r.senderJid,
      };
      return (
        s.reportingToken != null &&
          ((d.reportingToken = s.reportingToken.slice(
            0,
            i
              ? o("WAWebReportingTokenUtils").REPORTING_TOKEN_STORAGE_SIZE
              : o("WAWebReportingTokenUtils")
                  .REPORTING_TOKEN_INVALID_STORAGE_SIZE,
          )),
          (d.version = s.version),
          (n == null ? void 0 : n.reportingTokenContent) != null &&
            (d.reportingTokenContentOpaqueData = n.reportingTokenContent),
          (n == null ? void 0 : n.reportingTokenKey) != null &&
            (d.reportingTokenKey = n.reportingTokenKey)),
        d
      );
    }
    function v(e, t, n, r) {
      var a = n.find(function (e) {
        return (
          e.reportingToken == null &&
          e.reportingTag != null &&
          e.validationPolicy ===
            o("WAWebReportingTokenConstants").ReportingTokenValidationPolicy
              .LogMissingReportingToken
        );
      });
      if (
        a == null ||
        e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN ||
        !o(
          "WAWebMessagingGatingUtils",
        ).isMissingReportingTokenDetectionEnabled()
      )
        return null;
      var i = S(t);
      return i == null
        ? null
        : (o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-history] msg ",
                  " has no reporting token",
                ])),
              a.stanzaId,
            )
            .tags("messaging"),
          o(
            "WAWebWamReportingTokenMismatchReporter",
          ).logReportingTokenValidationEvent({
            msg: e,
            reason:
              r.bundleMessageSecret != null
                ? o("WAWebWamEnumReportingTokenValidationFailureReason")
                    .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                    .MISSING_REPORTING_TOKEN
                : o("WAWebWamEnumReportingTokenValidationFailureReason")
                    .REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                    .MISSING_REPORTING_TOKEN_SECRET,
            reportingTokenVersion: i,
            isPartOfGroupHistory: !0,
            groupHistoryBundleMessageId: r.bundleMsgStanzaId,
            senderOverride: r.bundleSenderWithDevice,
            rejected: !1,
            validationPolicy: a.validationPolicy,
          }),
          a);
    }
    function S(e) {
      var t;
      return (t = o(
        "WAWebGroupHistoryReportingTokenGenerator",
      ).deriveReportingTokenContent({
        messageBytes: e.messageBytes,
        promoteEmptyContentToV3: !1,
        reportingTokenVersion: o(
          "WAWebReportingTokenContent",
        ).getLatestReportingTokenExclusionVersion(),
      })) == null
        ? void 0
        : t.version;
    }
    function R(e, t) {
      var n;
      if (
        (e == null ? void 0 : e.reportingToken) == null ||
        t.every(function (e) {
          return e.reportingToken == null;
        })
      ) {
        var r,
          a = t.find(function (e) {
            return e.reportingToken == null;
          });
        return a != null
          ? { receivedInfo: a, isValid: !0, failureReason: null }
          : {
              receivedInfo: (r = t[0]) != null ? r : null,
              isValid: !1,
              failureReason: o(
                "WAWebWamEnumReportingTokenValidationFailureReason",
              ).REPORTING_TOKEN_VALIDATION_FAILURE_REASON
                .EMPTY_REPORTING_TOKEN_CONTENT,
            };
      }
      var i = e.reportingToken,
        l = t.find(function (e) {
          return (
            e.reportingToken != null &&
            o("WACryptoUtils").uint8ArraysEqual(e.reportingToken, i)
          );
        });
      return l != null
        ? { receivedInfo: l, isValid: !0, failureReason: null }
        : {
            receivedInfo: (n = t[0]) != null ? n : null,
            isValid: !1,
            failureReason: o(
              "WAWebWamEnumReportingTokenValidationFailureReason",
            ).REPORTING_TOKEN_VALIDATION_FAILURE_REASON
              .MISMATCH_REPORTING_TOKEN,
          };
    }
    ((l.prepareValidationContext = f),
      (l.validateAndBuildReportingInfoRow = g));
  },
  98,
);
