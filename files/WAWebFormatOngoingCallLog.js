__d(
  "WAWebFormatOngoingCallLog",
  [
    "fbt",
    "WAWebABProps",
    "WAWebCallLogMissedUtils",
    "WAWebCallLogMsgData.flow",
    "WAWebMsgGetters",
    "WAWebUserUtils",
    "WAWebVoipCallTransferEntryPointStore",
    "WAWebVoipWaCallEnums",
    "countWhere",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e, t) {
      return u(m(e), p(e), t);
    }
    function u(e, t, n) {
      return (
        (t != null && !e.isGroupCall) || (!e.isCallSilenced && _(e, n) != null)
      );
    }
    function c(e) {
      var t = p(e);
      return t == null || o("WAWebMsgGetters").getIsGroupCall(e)
        ? null
        : t.isVideoCall
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function d(e, t) {
      return _(m(e), t);
    }
    function m(e) {
      var t;
      return {
        callOutcome: (t = o("WAWebMsgGetters")).getCallOutcome(e),
        callParticipants: t.getCallParticipants(e),
        finalCallOutcome: t.getFinalCallOutcome(e),
        isAdHocGroupCall: t.getIsAdHocGroupCall(e),
        isCallSilenced: t.getIsCallSilenced(e),
        isGroupCall: t.getIsGroupCall(e),
        isSentByMe: t.getIsSentByMe(e),
        isVideoCall: t.getIsVideoCall(e),
      };
    }
    function p(e) {
      var t = o("WAWebMsgGetters").getCallId(e);
      return t == null ||
        o("WAWebABProps").getABPropConfigValue(
          "enable_1on1_call_transfer_entry_point",
        ) !== !0
        ? null
        : o(
            "WAWebVoipCallTransferEntryPointStore",
          ).WAWebVoipCallTransferEntryPointStore.getForRootCallId(t);
    }
    function _(e, t) {
      return e.callOutcome !==
        o("WAWebCallLogMsgData.flow").CallOutcome.Ongoing ||
        t !== !0 ||
        (e.finalCallOutcome ===
          o("WAWebCallLogMsgData.flow").CallOutcome.Completed &&
          !e.isGroupCall)
        ? null
        : f(e);
    }
    function f(e) {
      var t = e.callParticipants,
        n = e.finalCallOutcome,
        a = e.isAdHocGroupCall,
        i = e.isGroupCall,
        l = e.isSentByMe,
        s = e.isVideoCall,
        u = i && n === o("WAWebCallLogMsgData.flow").CallOutcome.Completed,
        c =
          t != null
            ? r("countWhere")(t, function (e) {
                var t = e.outcome,
                  n = e.participant;
                return (
                  t ===
                    o("WAWebVoipWaCallEnums").CallParticipantState.Connected &&
                  !(u && o("WAWebUserUtils").isMeAccount(n))
                );
              })
            : 0;
      if (!i) return c > 1 ? h(s) : y(s);
      var d = !u && o("WAWebCallLogMissedUtils").getIsSelfConnected(t);
      return a ? g(l, d, u) : d ? h(s) : c > 0 ? C(s, c) : null;
    }
    function g(e, t, n) {
      return t
        ? s._(/*BTDS*/ "")
        : n
          ? s._(/*BTDS*/ "")
          : e
            ? null
            : s._(/*BTDS*/ "");
    }
    function h(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function y(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function C(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "joined-count")])
        : s._(/*BTDS*/ "", [s._plural(t, "joined-count")]);
    }
    ((l.getIsOngoingCallLogPreview = e),
      (l.getIsOngoingCallLogPreviewForValues = u),
      (l.formatOngoingOnAnotherDevice = c),
      (l.formatLiveOngoingCallLog = d));
  },
  226,
);
