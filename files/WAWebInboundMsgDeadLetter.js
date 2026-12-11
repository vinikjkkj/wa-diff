__d(
  "WAWebInboundMsgDeadLetter",
  [
    "WALogger",
    "WATimeUtils",
    "WAWap",
    "WAWebABProps",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgParser",
    "WAWebHandleMsgTypes",
    "WAWebInboundMsgMessageWriter",
    "WAWebInboundMsgQueueODS",
    "WAWebInboundMsgRowCodec",
    "WAWebInboundMsgRowPlaceholder",
    "WAWebMessageProcessPlaceholder",
    "WAWebMsgType",
    "WAWebProcessMsgInfoForLid",
    "WAWebProtobufsE2E.pb",
    "WAWebSendNonMessageDataRequest",
    "WAWebWamEnumPlaceholderReasonType",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = 0.01,
      f = 32,
      g = [];
    async function h(t, n, r, a) {
      var i,
        l,
        s,
        u = n < 2 * r.maxAttempts ? await y(t) : null;
      if (u != null && !(await v(u, t.placeholder, r))) return !1;
      var c = (i = a == null ? void 0 : a.chatType) != null ? i : "other",
        d = (l = a == null ? void 0 : a.errorName) != null ? l : "unknown",
        m = ((s = globalThis.document) == null ? void 0 : s.hidden) === !0;
      return (
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] dead-lettered a row after ",
                " attempts (chatType=",
                ", errorName=",
                ", preset=",
                ", hidden=",
                ")",
              ])),
            n,
            c,
            d,
            String(t.placeholder != null),
            String(m),
          )
          .tags("messaging")
          .sendLogs("inbound-msg-dead-letter"),
        !0
      );
    }
    async function y(e) {
      var t,
        n = (t = await C(e)) != null ? t : await b(e);
      if (n == null)
        return (
          o("WAWebInboundMsgQueueODS").logInboundMsgDeadLetterUndecodable(),
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dropping a row that cannot be decoded",
                ])),
            )
            .tags("messaging")
            .sendLogs("inbound-msg-dead-letter-undecodable"),
          null
        );
      try {
        await o("WAWebProcessMsgInfoForLid").maybeProcessMsgInfoForLid({
          entryPoint: "pq-handle-message",
          msgInfo: n.msgInfo,
          msgMeta: n.msgMeta,
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[inbound-msg-queue] could not resolve the chat of a dead-lettered row",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("messaging");
      }
      return n;
    }
    async function C(e) {
      try {
        var t = await o("WAWebInboundMsgRowCodec").decodeInboundMsgRow(e),
          n = t.input;
        return { msgInfo: n.msgInfo, msgMeta: n.msgMeta };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dead-lettered row no longer parses",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          null
        );
      }
    }
    async function b(e) {
      try {
        var t,
          n,
          a,
          i = await o("WAWap").decodeStanza(e.stanza.slice(), function () {
            return Promise.reject(r("err")("persisted stanza is compressed"));
          }),
          l = o("WAWebHandleMsgParser").incomingMsgParserForAckOnly.parse(i),
          s = (t = l.success) == null ? void 0 : t.msgInfo;
        if (s == null) return null;
        o("WAWebInboundMsgRowCodec").applyInboundMsgIntakeState(s, e.intake);
        var u = {
          appdata: null,
          isUnavailable: !1,
          origin: null,
          pollType: null,
          rawTs: String(s.ts),
          type:
            (n = (a = l.success) == null ? void 0 : a.type) != null
              ? n
              : o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.text,
          urlNumber: !1,
          urlText: !1,
        };
        return (
          e.isGroupStatusStanza && (u.isGroupStatus = !0),
          e.isStatusStanza && (u.isStatusStanza = !0),
          { msgInfo: s, msgMeta: u }
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] dead-lettered row has no readable stanza",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          null
        );
      }
    }
    async function v(e, t, n) {
      var a = e.msgInfo,
        i = e.msgMeta,
        l = null;
      try {
        var s = n.toDrainWrite(a, !1),
          u = s.flushedByCaller,
          c = s.info,
          d = await o(
            "WAWebMessageProcessPlaceholder",
          ).processPlaceholderMessage(
            t == null
              ? {
                  msgInfo: c,
                  msgMeta: i,
                  placeholderAddReason: o("WAWebWamEnumPlaceholderReasonType")
                    .PLACEHOLDER_REASON_TYPE.OTHER,
                  placeholderType: o("WAWebHandleMsgTypes").PlaceholderType.E2E,
                  type: o("WAWebMsgType").MSG_TYPE.CIPHERTEXT,
                }
              : o("WAWebInboundMsgRowPlaceholder").toPlaceholderParams(t, c, i),
            {
              callerHandles: n.toCallerHandles(u, !1),
              messageWriter: o("WAWebInboundMsgMessageWriter")
                .drainMessageWriter,
            },
          );
        (await n.confirmWrites(d == null ? [] : [d.written]),
          (l = d == null ? void 0 : d.msgKeys));
      } catch (e) {
        if (n.isStorageFull(e)) throw e;
        return (
          o(
            "WAWebInboundMsgQueueODS",
          ).logInboundMsgDeadLetterPlaceholderFailed(),
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] the placeholder of a dead-lettered row failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging")
            .sendLogs("inbound-msg-dead-letter-placeholder-failed", {
              sampling: _,
            }),
          !1
        );
      }
      return (
        !n.isStopped() && t == null && l != null && l.length > 0 && L(a, l),
        !0
      );
    }
    function S() {
      g.length = 0;
    }
    function R() {
      for (; g.length > 0; ) E(g.splice(0, f));
    }
    function L(e, t) {
      if (!e.chat.isBroadcast()) {
        var n =
          o("WAWebABProps").getABPropConfigValue(
            "placeholder_message_resend_maximum_days_limit",
          ) * o("WATimeUtils").DAY_SECONDS;
        if (!(o("WATimeUtils").unixTime() - e.ts > n))
          for (g.push.apply(g, t); g.length >= f; ) E(g.splice(0, f));
      }
    }
    function E(e) {
      o("WAWebSendNonMessageDataRequest")
        .sendPeerDataOperationRequest(
          o("WAWebProtobufsE2E.pb").Message$PeerDataOperationRequestType
            .PLACEHOLDER_MESSAGE_RESEND,
          { msgKeys: e },
        )
        .catch(function (e) {
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] proactive placeholder resend request failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging")
            .sendLogs("inbound-msg-dead-letter-proactive-resend-failed");
        });
    }
    ((l.replaceWithPlaceholder = h),
      (l.clearPendingPlaceholderResends = S),
      (l.flushPendingPlaceholderResends = R));
  },
  98,
);
