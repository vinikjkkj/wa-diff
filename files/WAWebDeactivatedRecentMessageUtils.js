__d(
  "WAWebDeactivatedRecentMessageUtils",
  [
    "WATimeUtils",
    "WAWebAck",
    "WAWebCommonMsgUtils",
    "WAWebMsgDataUtils",
    "WAWebStateUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "change:t",
      s =
        "add bulk_add remove reset change:ack change:type change:isSendFailure",
      u = 7,
      c = u * o("WATimeUtils").DAY_SECONDS;
    function d(e) {
      var t = o("WAWebStateUtils").unproxy(e),
        n = t.msgs;
      if (n != null && n.length > 0) {
        var r,
          a = m(n);
        if (a != null) return f(a);
        if (((r = n.msgLoadState) == null ? void 0 : r.noEarlierMsgs) === !0)
          return !1;
        var i = t.t;
        return i == null || p(n, i) ? !1 : f(i);
      }
      var l = t.t;
      return l != null && f(l);
    }
    function m(e) {
      for (var t = e.length - 1; t >= 0; t--) {
        var n = e.at(t);
        if (n != null && n.t != null && _(n)) return n.t;
      }
      return null;
    }
    function p(e, t) {
      for (var n = e.length - 1; n >= 0; n--) {
        var r = e.at(n);
        if (r != null && r.t != null && r.t >= t && !_(r)) return !0;
      }
      return !1;
    }
    function _(e) {
      return (
        o("WAWebMsgDataUtils").eventTypeFromMsgType(e) !==
          o("WAWebCommonMsgUtils").EventType.IGNORE &&
        e.ack !== o("WAWebAck").ACK.FAILED &&
        e.isSendFailure !== !0
      );
    }
    function f(e) {
      return e <= 0 ? !1 : o("WATimeUtils").unixTime() - e < c;
    }
    ((l.DEACTIVATED_CHAT_ACTIVITY_CHAT_EVENTS = e),
      (l.DEACTIVATED_CHAT_ACTIVITY_MSG_EVENTS = s),
      (l.DEACTIVATED_RECENT_MESSAGE_WINDOW_DAYS = u),
      (l.DEACTIVATED_RECENT_MESSAGE_WINDOW_SECONDS = c),
      (l.hasRecentDeactivatedChatMessage = d));
  },
  98,
);
