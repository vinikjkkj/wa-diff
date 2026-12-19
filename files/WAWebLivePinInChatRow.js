__d(
  "WAWebLivePinInChatRow",
  ["WATimeUtils", "WAWebPinMsgConstants", "WAWebPinMsgGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.pinExpiryDuration,
        n = e.pinType,
        r = e.senderTimestampMs,
        a = e.t;
      return n !== o("WAWebPinMsgConstants").PIN_STATE.PIN
        ? !1
        : t == null ||
            r == null ||
            (t === 0 &&
              o(
                "WAWebPinMsgGatingUtils",
              ).isPinnedMessagesInfiniteReceiverEnabled())
          ? !0
          : u(a, r, t) >= o("WATimeUtils").unixTime();
    }
    function s(e) {
      var t = e.pinExpiryDuration,
        n = e.pinType,
        r = e.senderTimestampMs,
        a = e.t;
      return n !== o("WAWebPinMsgConstants").PIN_STATE.PIN ||
        t == null ||
        r == null
        ? !1
        : t === 0 || u(a, r, t) < o("WATimeUtils").unixTime();
    }
    function u(e, t, n) {
      return (e != null ? e : Math.floor(t / 1e3)) + n;
    }
    ((l.isLivePinInChatRow = e), (l.isPossiblyExpiredPinInChatRow = s));
  },
  98,
);
