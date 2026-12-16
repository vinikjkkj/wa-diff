__d(
  "WAWebRenderCallLogPreviewIcon",
  [
    "WAWebCallLogIcon.react",
    "WAWebCallLogUtils",
    "WAWebFlex.react",
    "WAWebFormatOngoingCallLog",
    "WAWebMsgGetters",
    "react",
    "useWAWebIsCallLogLive",
    "useWAWebMsgValues",
    "useWAWebVoipCallTransferEntryPointForCall",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = {
        container: { height: "x5yr21d", $$css: !0 },
        paddingEnd2: { paddingInlineEnd: "x1j8ymqv", $$css: !0 },
      };
    function c(e) {
      var t,
        n = e.msg,
        a = o("useWAWebMsgValues").useMsgValues(n.id, [
          (t = o("WAWebMsgGetters")).getIsVideoCall,
          t.getIsMissedCall,
          t.getIsSentByMe,
          t.getIsCallLink,
          t.getCallOutcome,
          t.getFinalCallOutcome,
          t.getCallParticipants,
          t.getCallId,
          t.getIsCallSilenced,
          t.getIsGroupCall,
          t.getIsAdHocGroupCall,
        ]),
        i = a[0],
        l = a[1],
        c = a[2],
        d = a[3],
        m = a[4],
        p = a[5],
        _ = a[6],
        f = a[7],
        g = a[8],
        h = a[9],
        y = a[10],
        C = r("useWAWebVoipCallTransferEntryPointForCall")(f),
        b = r("useWAWebIsCallLogLive")(n),
        v = o("WAWebFormatOngoingCallLog").getIsOngoingCallLogPreviewForValues(
          {
            callOutcome: m,
            callParticipants: _,
            finalCallOutcome: p,
            isAdHocGroupCall: y,
            isCallSilenced: g,
            isGroupCall: h,
            isSentByMe: c,
            isVideoCall: i,
          },
          C,
          b,
        ),
        S = o("WAWebCallLogUtils").getIsSelfConnected(_),
        R =
          !o("WAWebCallLogUtils").getIsOngoingCallOutcome(m, p) &&
          o("WAWebCallLogUtils").getIsMissedCallOrNotConnected({
            callOutcome: m,
            finalCallOutcome: p,
            isMissedCall: l,
            isSelfConnected: S,
            isSentByMe: c,
          });
      return s.jsx(o("WAWebFlex.react").FlexColumn, {
        xstyle: [u.container, u.paddingEnd2],
        align: "center",
        justify: "center",
        children: s.jsx(o("WAWebCallLogIcon.react").CallLogIcon, {
          iconHeight: 16,
          isMissedCall: R,
          isVideoCall: i,
          isFromMe: c,
          isCallLink: d != null ? d : !1,
          isOngoingCall: v,
        }),
      });
    }
    ((c.displayName = c.name + " [from " + i.id + "]"), (l.default = c));
  },
  98,
);
