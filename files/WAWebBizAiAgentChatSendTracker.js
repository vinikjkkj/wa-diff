__d(
  "WAWebBizAiAgentChatSendTracker",
  [
    "WATimeUtils",
    "WAWebAck",
    "WAWebBizAiFlowLogging",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebUIListener",
    "WAWebWamEnumEntryPoint",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
        entryPoint: o("WAWebWamEnumEntryPoint").ENTRY_POINT.CHAT_THREAD,
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE.GEN_AI_AI_HUB_CHAT,
      },
      s = ["change:ack", "change:isSendFailure"],
      u = (function () {
        function t() {
          var e = this;
          ((this.$1 = []),
            (this.$2 = new Map()),
            (this.$4 = function () {
              var t = document.visibilityState === "hidden";
              e.$1.forEach(function (n) {
                t ? e.$10(n) : e.$6(n);
              });
            }));
        }
        var n = t.prototype;
        return (
          (n.startSend = function (n, r) {
            var t = this;
            (this.$1
              .filter(function (e) {
                return e.chat === n && e.msg == null;
              })
              .forEach(function (e) {
                return t.$3(e, "displaced_by_resend");
              }),
              this.$1.length === 0 &&
                document.addEventListener("visibilitychange", this.$4));
            var a = {
              chat: n,
              flowId: o("WAWebBizAiFlowLogging").makeBizAiFlowId(),
              msg: null,
              sessionId: r,
              statusListeners: [],
              timeout: null,
              visibleMsLeft: o("WATimeUtils").MINUTE_MILLISECONDS,
            };
            (this.$1.push(a),
              this.$5(n),
              o("WAWebBizAiFlowLogging").logBizAiFlowStarted(
                "agent_chat_send",
                a.flowId,
                e,
                { agent_chat_session_id: r },
              ),
              this.$6(a));
          }),
          (n.$5 = function (t) {
            var e = this;
            if (!this.$2.has(t)) {
              var n = function (r) {
                return e.$7(t, r);
              };
              (this.$2.set(t, n), t.msgs.on("add", n));
            }
          }),
          (n.$8 = function (t) {
            var e = this.$2.get(t);
            e == null ||
              this.$1.some(function (e) {
                return e.chat === t && e.msg == null;
              }) ||
              (this.$2.delete(t), t.msgs.off("add", e));
          }),
          (n.$7 = function (n, r) {
            var t = this;
            if (c(r)) {
              var a = this.$1.find(function (e) {
                return e.chat === n && e.msg == null;
              });
              a != null &&
                ((a.msg = r),
                (a.statusListeners = s.map(function (e) {
                  return new (o("WAWebUIListener").Listener)(r, e, function () {
                    return t.$9(a);
                  });
                })),
                a.statusListeners.forEach(function (e) {
                  return e.engage();
                }),
                o("WAWebBizAiFlowLogging").logBizAiFlowEvent(
                  e,
                  "agent_chat_message_sent",
                  o("WAWebWamEnumSmbUserActionTypeEnum")
                    .SMB_USER_ACTION_TYPE_ENUM.VIEW,
                  { agent_chat_session_id: a.sessionId, flow_id: a.flowId },
                ),
                this.$8(n),
                this.$9(a));
            }
          }),
          (n.$9 = function (t) {
            var e,
              n = t.msg;
            n != null &&
              (o("WAWebMsgGetters").getIsFailed(n)
                ? this.$3(t, "send_error")
                : ((e = o("WAWebMsgGetters").getAck(n)) != null
                    ? e
                    : o("WAWebAck").ACK.CLOCK) >= o("WAWebAck").ACK.SENT &&
                  this.$3(t, null));
          }),
          (n.$6 = function (t) {
            var e = this;
            t.timeout != null ||
              document.visibilityState === "hidden" ||
              (t.timeout = {
                armedAt: o("WATimeUtils").monotonicTime(),
                id: window.setTimeout(function () {
                  return e.$3(t, "timeout");
                }, t.visibleMsLeft),
              });
          }),
          (n.$10 = function (t) {
            var e = t.timeout;
            e != null &&
              (window.clearTimeout(e.id),
              (t.timeout = null),
              (t.visibleMsLeft = Math.max(
                0,
                t.visibleMsLeft -
                  o("WATimeUtils").monotonicTimeSince(e.armedAt),
              )));
          }),
          (n.$3 = function (t, n) {
            var e = this.$1.indexOf(t);
            e !== -1 &&
              (this.$1.splice(e, 1),
              this.$10(t),
              t.statusListeners.forEach(function (e) {
                return e.disengage();
              }),
              this.$8(t.chat),
              this.$1.length === 0 &&
                document.removeEventListener("visibilitychange", this.$4),
              d(t, n));
          }),
          t
        );
      })();
    function c(e) {
      return (
        e.id.fromMe &&
        e.local === !0 &&
        o("WAWebMsgGetters").getIsNewMsg(e) &&
        o("WAWebMsgGetters").getType(e) === o("WAWebMsgType").MSG_TYPE.CHAT
      );
    }
    function d(t, n) {
      o("WAWebBizAiFlowLogging").logBizAiFlowTerminal(
        "agent_chat_send_result",
        t.flowId,
        n == null ? "success" : "fail",
        e,
        n == null
          ? { agent_chat_session_id: t.sessionId }
          : { agent_chat_session_id: t.sessionId, reason: n },
      );
    }
    l.default = u;
  },
  98,
);
