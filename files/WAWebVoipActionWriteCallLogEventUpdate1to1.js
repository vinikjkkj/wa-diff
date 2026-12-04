__d(
  "WAWebVoipActionWriteCallLogEventUpdate1to1",
  [
    "WALogger",
    "WAWebCallLogMsgData.flow",
    "WAWebCallNotificationBus",
    "WAWebEnvironment",
    "WAWebMsgKey",
    "WAWebNotificationHelpers",
    "WAWebVoipActionWriteCallLogImpl",
    "WAWebVoipBackendCallLogTargetResolver",
    "WAWebVoipGatingUtils",
    "WAWebVoipWaCallEnums",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return e === o("WAWebVoipWaCallEnums").CallLogResult.AcceptedElsewhere ||
        e === o("WAWebVoipWaCallEnums").CallLogResult.ScreenedElsewhere
        ? o("WAWebCallLogMsgData.flow").CallOutcome.AcceptedElsewhere
        : e === o("WAWebVoipWaCallEnums").CallLogResult.Rejected ||
            e === o("WAWebVoipWaCallEnums").CallLogResult.Unavailable ||
            e === o("WAWebVoipWaCallEnums").CallLogResult.Canceled ||
            e === o("WAWebVoipWaCallEnums").CallLogResult.Missed
          ? o("WAWebCallLogMsgData.flow").CallOutcome.Missed
          : e === o("WAWebVoipWaCallEnums").CallLogResult.Failed
            ? o("WAWebCallLogMsgData.flow").CallOutcome.Failed
            : o("WAWebCallLogMsgData.flow").CallOutcome.Completed;
    }
    function u(e) {
      return e === o("WAWebVoipWaCallEnums").CallLogResult.AcceptedElsewhere
        ? { screenedElsewhere: !1 }
        : e === o("WAWebVoipWaCallEnums").CallLogResult.ScreenedElsewhere
          ? { screenedElsewhere: !0 }
          : null;
    }
    function c(e, t) {
      o("WAWebNotificationHelpers").isOfflineResumeInProgress() ||
        (r("WAWebEnvironment").isWindows &&
          !o("WAWebVoipGatingUtils").isWinHybridPlusEnabled()) ||
        r("WAWebCallNotificationBus").trigger("screened_call", {
          wid: t,
          msgId: e,
          isVideo: !1,
          isGroup: !1,
          isSilenced: !1,
        });
    }
    async function d(t) {
      try {
        var n = t.CallId,
          a = t.PeerJid,
          i = t.Result;
        i === o("WAWebVoipWaCallEnums").CallLogResult.AcceptedElsewhere
          ? r("WAWebCallNotificationBus").trigger("screened_call_accepted", n)
          : i === o("WAWebVoipWaCallEnums").CallLogResult.ScreenedElsewhere &&
            c(n, a);
        var l = await o(
            "WAWebVoipBackendCallLogTargetResolver",
          ).getCallLogTargetDetails({
            callId: n,
            peerWid: a,
            groupJid: null,
            callCreatorWid: a,
          }),
          d = l.chatId,
          m = l.fromMe,
          p = l.msgKeyId,
          _ = l.participant,
          f = new (r("WAWebMsgKey"))({
            remote: d,
            participant: _,
            fromMe: m,
            id: p,
          });
        await o("WAWebVoipActionWriteCallLogImpl").updateVoipCallLogOutcomeImpl(
          babelHelpers.extends(
            { callOutcome: s(i), chatId: d, msgKey: f },
            u(i),
          ),
        );
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[generateCallLogFromEventUpdate1to1] call log gen failed ",
                "",
              ])),
            t,
          )
          .tags("nexus-voip")
          .sendLogs("generate-call-log-event=update-1to1");
      }
    }
    l.generateCallLogFromEventUpdate1to1 = d;
  },
  98,
);
