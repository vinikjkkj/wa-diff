__d(
  "WAWebVoipPendingCallLogOutcome",
  ["WAWebCallLogMsgData.flow", "WAWebVoipCallLogPlaceholderTracker"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 100,
      s = new Map();
    function u(t, n, r) {
      var a = t.toString();
      if (
        (r == null ? void 0 : r.keepAnyOutcome) !== !0 &&
        n !== o("WAWebCallLogMsgData.flow").CallOutcome.AcceptedElsewhere
      )
        return (s.delete(a), !1);
      var i = s.get(a),
        l = c(
          i == null ? void 0 : i.outcome.screenedElsewhere,
          r == null ? void 0 : r.screenedElsewhere,
        );
      return (
        ((i == null ? void 0 : i.outcome.callOutcome) === n &&
          (i == null ? void 0 : i.outcome.screenedElsewhere) === l) ||
          (i == null && s.size >= e && d(),
          s.set(a, {
            callId: t.id,
            outcome:
              l != null
                ? { callOutcome: n, screenedElsewhere: l }
                : { callOutcome: n },
          })),
        !0
      );
    }
    function c(e, t) {
      var n;
      return e === !1 ? !1 : (n = t != null ? t : e) != null ? n : void 0;
    }
    function d() {
      for (var e of s) {
        var t = e[0],
          n = e[1].callId;
        if (!o("WAWebVoipCallLogPlaceholderTracker").isPlaceholderPending(n)) {
          s.delete(t);
          return;
        }
      }
    }
    function m(e) {
      var t;
      return (t = s.get(e.toString())) == null ? void 0 : t.outcome;
    }
    function p(e) {
      var t = e.id;
      if (t == null || e.kind !== "callLog")
        return { callLogMessage: e, pendingOutcome: null };
      var n = m(t);
      if (n == null) return { callLogMessage: e, pendingOutcome: n };
      var r =
          e.callOutcome === o("WAWebCallLogMsgData.flow").CallOutcome.Missed ||
          e.callOutcome === o("WAWebCallLogMsgData.flow").CallOutcome.Unknown,
        a = n.screenedElsewhere === !1 && e.screenedElsewhere !== !1;
      if (!r && !a) return { callLogMessage: e, pendingOutcome: n };
      var i = r ? c(e.screenedElsewhere, n.screenedElsewhere) : !1;
      return {
        callLogMessage: babelHelpers.extends(
          {},
          e,
          { callOutcome: r ? n.callOutcome : e.callOutcome },
          i != null ? { screenedElsewhere: i } : null,
        ),
        pendingOutcome: n,
      };
    }
    function _(e, t) {
      var n;
      if (!(e == null || t == null)) {
        var r = e.toString();
        ((n = s.get(r)) == null ? void 0 : n.outcome) === t && s.delete(r);
      }
    }
    function f(e) {
      var t,
        n = e.existingCallOutcome,
        r = e.expectedPendingOutcome,
        a = e.msgKey,
        i = e.requestedCallOutcome,
        l = m(a);
      if (r != null) {
        if (l !== r) return { type: "skip", reason: "consumed" };
        if (
          n !== o("WAWebCallLogMsgData.flow").CallOutcome.Missed &&
          n !== o("WAWebCallLogMsgData.flow").CallOutcome.Unknown
        )
          return n != null && r.screenedElsewhere === !1
            ? { type: "apply", callOutcome: n, pendingOutcome: l }
            : (_(a, r), { type: "skip", reason: "terminal" });
      }
      return {
        type: "apply",
        callOutcome: (t = r == null ? void 0 : r.callOutcome) != null ? t : i,
        pendingOutcome: l,
      };
    }
    ((l.MAX_PENDING_CALL_LOG_OUTCOMES = e),
      (l.rememberPendingCallLogOutcome = u),
      (l.mergeScreenedElsewhere = c),
      (l.getPendingCallLogOutcome = m),
      (l.mergePendingCallLogOutcome = p),
      (l.clearPendingCallLogOutcome = _),
      (l.prepareCallLogOutcomeUpdate = f));
  },
  98,
);
