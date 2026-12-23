__d(
  "WAWebSendRetryMsgJob",
  [
    "invariant",
    "WALogger",
    "WAWebABPropsSaga",
    "WAWebBotMessageSecret",
    "WAWebCommsAckParser",
    "WAWebDeprecatedSendIqWorkerCompatible",
    "WAWebE2EProtoGenerator",
    "WAWebOutgoingMessage",
    "WAWebResendBroadcastMsg",
    "WAWebResendStatusMsg",
    "WAWebSendCoexV2RetryMsgJob",
    "WAWebSendMsgCreateDeviceStanza",
    "WAWebStatusGatingUtils",
    "WAWebWid",
    "WAWebWorkCopyRetry",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e, u;
    async function c(t) {
      var n,
        r = t.msgRecord,
        a = t.participant,
        i = t.recipient,
        l = t.retryContext,
        c = t.retryCount,
        p = t.to,
        _ = r.data.id.id,
        f = a || p;
      if (
        (o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "sendRetry: id ",
                " to ",
                ", requester: ",
                ", count: ",
                "",
              ])),
            _,
            p.toString(),
            f.toString(),
            c,
          )
          .tags("messaging"),
        p.isStatus() &&
          o("WAWebStatusGatingUtils").isStatusPublishViaSmaxEnabled())
      )
        return d(t);
      var g,
        h = "message",
        y,
        C =
          (n = o("WAWebSendCoexV2RetryMsgJob").getCoexV2RetryDispatch({
            msgRecord: r,
            recipient: i,
            retryContext: l,
            retryCount: c,
            to: p,
          })) != null
            ? n
            : o("WAWebWorkCopyRetry").getWorkCopyRetryDispatch(t);
      e: {
        var b = C;
        if (
          ((typeof b == "object" && b !== null) || typeof b == "function") &&
          b.kind === "applicable" &&
          "result" in b
        ) {
          var v = b.result;
          if (((y = await v), y == null)) return;
          break e;
        }
        if (
          ((typeof b == "object" && b !== null) || typeof b == "function") &&
          b.kind === "fallback" &&
          "result" in b
        ) {
          var S = b.result;
          y = await S;
          break e;
        }
        if (b == null) {
          y = null;
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            b,
        );
      }
      if (y != null) g = y;
      else {
        var R = await m(t);
        ((g = R.stanza), (h = R.statusStanzaClass));
      }
      o("WALogger")
        .LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "sendRetry: sending ",
              " to ",
              "",
            ])),
          _,
          p.toString(),
        )
        .tags("messaging");
      var L = p.isStatus() ? null : a,
        E = p;
      return (
        p.isBot() &&
          i != null &&
          !(i != null && i.isBot()) &&
          ((L = p), i != null || s(0, 75958), (E = i)),
        o(
          "WAWebDeprecatedSendIqWorkerCompatible",
        ).deprecatedSendStanzaAndWaitForAck(
          g,
          o("WAWebCommsAckParser").toCoreAckTemplate({
            id: _,
            class: p.isStatus() ? h : "message",
            from: E,
            participant: L,
          }),
        )
      );
    }
    async function d(e) {
      var t = e.msgRecord,
        n = e.participant,
        r = e.retryCount,
        a = e.sessionScope,
        i = e.to;
      return (
        n != null || s(0, 111426),
        o("WAWebResendStatusMsg").sendStatusRetryMsgViaSmax({
          deviceMsgType: {
            type: o("WAWebSendMsgCreateDeviceStanza").MsgType.Retry,
            retryCount: r,
          },
          msgProtobuf: o("WAWebOutgoingMessage").createOutgoingMessageProtobuf(
            o("WAWebOutgoingMessage").OutgoingMessageOriginType.Retry,
            t,
          ),
          msgRecord: t,
          participant: n,
          sessionScope: a,
          to: i,
        })
      );
    }
    async function m(e) {
      var t,
        n = e.accountLid,
        a = e.identityKey,
        i = e.isLidBot,
        l = e.lidOrigin,
        u = e.msgRecord,
        c = e.participant,
        d = e.recipient,
        m = e.retryCount,
        p = e.sessionScope,
        _ = e.to,
        f = u == null || (t = u.data) == null ? void 0 : t.messageSecret,
        g = f
          ? new Uint8Array(
              await o("WAWebBotMessageSecret").genBotMsgSecretFromMsgSecret(f),
            )
          : null,
        h = o("WAWebOutgoingMessage").createOutgoingMessageProtobuf(
          o("WAWebOutgoingMessage").OutgoingMessageOriginType.Retry,
          u,
        ),
        y = {
          type: o("WAWebSendMsgCreateDeviceStanza").MsgType.Retry,
          retryCount: m,
        },
        C = { to: _, option: y, botMessageSecret: g };
      if (
        (r("WAWebWid").isCAPISupportAccount(_) &&
          o("WAWebABPropsSaga").getIsSagaV1Enabled() &&
          o("WAWebABPropsSaga").getIsSagaV1ReengagementEnabled() &&
          (await o("WAWebE2EProtoGenerator").addDebugInfoSupportPayload(h)),
        _.isUser())
      )
        return {
          stanza: await o(
            "WAWebSendMsgCreateDeviceStanza",
          ).createUserDeviceMsgStanza(
            u,
            h,
            babelHelpers.extends({}, C, { recipient: d, peerRecipientLid: n }),
            l,
          ),
          statusStanzaClass: "message",
        };
      if (_.isStatus()) {
        c != null || s(0, 111426);
        var b = await o("WAWebResendStatusMsg").createStatusDeviceMsgStanza({
          to: _,
          participant: c,
          msgRecord: u,
          msgProtobuf: h,
          deviceMsgType: y,
          sessionScope: p,
        });
        return { stanza: b.stanza, statusStanzaClass: b.stanzaClass };
      }
      if (_.isBroadcastList())
        return (
          c != null || s(0, 141738),
          {
            stanza: await o(
              "WAWebResendBroadcastMsg",
            ).createBroadcastDeviceMsgStanza({
              to: _,
              participant: c,
              msgRecord: u,
              msgProtobuf: h,
              deviceMsgType: y,
            }),
            statusStanzaClass: "message",
          }
        );
      c != null || s(0, 56263);
      var v = u.data.isGroupStatus === !0 ? p : void 0;
      return {
        stanza: await o(
          "WAWebSendMsgCreateDeviceStanza",
        ).createGroupDeviceMsgStanza({
          msgProtobuf: h,
          msgRecord: u,
          params: babelHelpers.extends(
            {},
            C,
            { isLidBot: i, participant: c, sessionScope: v },
            a != null ? { identityKey: a } : null,
          ),
        }),
        statusStanzaClass: "message",
      };
    }
    l.sendRetry = c;
  },
  98,
);
