__d(
  "WAWebSendGroupRootKeyProtocolMsgAction",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WATimeUtils",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMsgSendUtils",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebMessageSendReporterFrontendDeps",
    "WAWebMsgFanoutTypes",
    "WAWebMsgKey",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebProtobufsE2E.pb",
    "WAWebSendDirectMsgToDeviceList",
    "WAWebSendMsgCommonApi",
    "WAWebSendMsgCreateDeviceStanza",
    "WAWebSendMsgMetricReporter",
    "WAWebSendMsgQueueMap",
    "WAWebSendMsgTypes",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 5e3;
    async function c(e) {
      var t = e.devices,
        n = e.groupWid,
        a = e.isLidAddressingMode,
        i = e.protocolMessage,
        l = e.retryPayload,
        s = a
          ? o("WAWebUserUtils").getMeLidUserOrThrow()
          : o("WAWebUserUtils").getMeUserOrThrow(),
        u = p(
          new (r("WAWebMsgKey"))({
            id: await r("WAWebMsgKey").newId(),
            remote: n,
            fromMe: !0,
            participant: s,
          }),
        ),
        c = o("WAWebSendMsgMetricReporter").createMsgModelMetricReporter(
          u,
          o("WAWebMessageSendReporterFrontendDeps")
            .MAIN_WEB_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
        ),
        d = {
          type: o("WAWebSendMsgTypes").SendMessageRecordType.Message,
          data: u,
        },
        m = n.toString();
      return o("WAWebSendMsgQueueMap").sendMsgQueueMap.enqueue(
        m,
        async function () {
          var e = await o("WAWebGroupMsgSendUtils").getParticipantRecord(m),
            n = await o("WAWebGroupMsgSendUtils").getGroupData(m, e, d),
            r =
              l != null &&
              o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled(),
            a = [],
            s = await o(
              "WAWebSendDirectMsgToDeviceList",
            ).sendDirectMsgToDeviceList({
              beforeSend: async function (t) {
                ((a = Array.from(t.keys())),
                  r && l != null && (await f(u.id, l, t)));
              },
              deviceList: t,
              groupData: n,
              metricReporter: c,
              msgProtobuf: { protocolMessage: i },
              msgRecord: d,
              option: {
                deviceFanout: !1,
                fanoutType: o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
              },
            });
          return (
            s.error != null && r && (await g(u.id)),
            s.error == null
              ? { accepted: !0, devices: a }
              : { accepted: !1, devices: [] }
          );
        },
      );
    }
    async function d(e) {
      var t = e.expectedIdentityKey,
        n = e.msgKey,
        a = e.protocolMessage,
        i = e.requester,
        l = e.requirePreKey,
        s = e.retryCount;
      if (
        !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
        (a.type ===
          o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
            .MEMBERSHIP_FORM_KEY_FINGERPRINT_VERIFICATION &&
          !o("WAWebGroupMembershipFormGating").isPostJoinVerificationEnabled())
      )
        return !1;
      var u = r("WAWebMsgKey").fromString(n);
      return m({
        msgProtobuf: { protocolMessage: a },
        msgRecord: {
          type: o("WAWebSendMsgTypes").SendMessageRecordType.Message,
          data: p(u),
        },
        participant: i,
        requirePreKey: l,
        retryCount: s,
        expectedIdentityKey: t,
      });
    }
    async function m(e) {
      var t = e.expectedIdentityKey,
        n = e.msgProtobuf,
        r = e.msgRecord,
        a = e.participant,
        i = e.requirePreKey,
        l = e.retryCount,
        s = r.data.id,
        c = s.id,
        d = s.remote,
        m = await o(
          "WAWebSendMsgCreateDeviceStanza",
        ).createGroupDeviceMsgStanza({
          msgProtobuf: n,
          msgRecord: r,
          params: {
            to: d,
            participant: a,
            isLidBot: !1,
            option: {
              type: o("WAWebSendMsgCreateDeviceStanza").MsgType.Retry,
              retryCount: l,
            },
            expectedIdentityKey: t,
            requirePreKey: i,
          },
        }),
        p = await o("WAWebSendDirectMsgToDeviceList").sendGroupDirectStanza({
          stanza: m,
          id: c,
          groupId: d,
          participant: a,
          socketDeadlineMs: Date.now() + u,
        }),
        _ = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(p);
      return _.success != null && _.success.error == null;
    }
    function p(e) {
      var t = r("nullthrows")(e.participant);
      return new (o("WAWebMsgModel").Msg)({
        id: e,
        from: t,
        to: e.remote,
        author: t,
        t: o("WATimeUtils").unixTime(),
        type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
        kind: o("WAWebMsgType").MsgKind.Protocol,
        local: !0,
        viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
        isNewMsg: !0,
      });
    }
    var _ = r("JSResourceForInteraction")(
      "WAWebGroupRootKeyRetryStore",
    ).__setRef("WAWebSendGroupRootKeyProtocolMsgAction");
    async function f(t, n, a) {
      try {
        await (await _.load()).recordGroupRootKeySend(t, n, a);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] could not record outgoing protocol retry metadata",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    async function g(e) {
      try {
        await (await _.load()).discardGroupRootKeySend(e.remote, e.id);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] could not discard rejected protocol send metadata",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    ((l.sendTransientGroupRootKeyMsg = c),
      (l.resendTransientGroupRootKeyMsg = d));
  },
  98,
);
