__d(
  "WAWebPttAudioPlayedStatus",
  [
    "WAWebAck",
    "WAWebFrontendMsgGetters",
    "WAWebMsgCasts",
    "WAWebMsgGetters",
    "WAWebPttAudioStatus.react",
    "react",
    "useWAWebMsgValues",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.msgKey,
        n = o("useWAWebMsgValues").useMsgValues(
          t,
          o("WAWebMsgCasts").castToAudioOrPttMsg,
          [
            o("WAWebMsgGetters").getAck,
            o("WAWebMsgGetters").getIsSentByMe,
            o("WAWebMsgGetters").getType,
            o("WAWebFrontendMsgGetters").getAsPttLike,
          ],
        ),
        a = n[0],
        i = n[1],
        l = n[2],
        u = n[3];
      return s.jsx(r("WAWebPttAudioStatus.react"), {
        isSentByMe: i,
        isVoice: l === "ptt" || u != null,
        played: a === o("WAWebAck").ACK.PLAYED,
      });
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);
