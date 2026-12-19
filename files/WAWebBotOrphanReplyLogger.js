__d(
  "WAWebBotOrphanReplyLogger",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBotTypes",
    "WAWebBotUtils",
    "WAWebMsgKey",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 0.1,
      d = [
        [10 * 1e3, "lt_10s"],
        [60 * 1e3, "10s_60s"],
        [600 * 1e3, "1m_10m"],
        [3600 * 1e3, "10m_1h"],
        [1440 * 60 * 1e3, "1h_24h"],
      ];
    function m(t) {
      var n = t.deferReason,
        r = t.editType,
        a = t.msgKey;
      try {
        if (!g(r)) return;
        var i = h(a);
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[bot-orphan] reply parked: reason=",
                " bot=",
                "",
              ])),
            n != null ? n : "unknown",
            i,
          )
          .tags("messaging")
          .sendLogs("bot-orphan-reply-parked", { sampling: c });
      } catch (e) {
        y(e);
      }
    }
    function p(e) {
      var t = e.orphan,
        n = e.outcome;
      try {
        var a = t.parsedMsgPayload;
        if (a == null || !g(a.botEditType)) return;
        var i = h(r("WAWebMsgKey").fromString(t.msgKey)),
          l = _({
            nowMs: o("WATimeUtils").unixTimeMs(),
            parkedMs: f(a.clientReceivedTsMillis, t.t),
          });
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[bot-orphan] reply replayed: outcome=",
                " age=",
                " bot=",
                "",
              ])),
            n,
            l,
            i,
          )
          .tags("messaging")
          .sendLogs("bot-orphan-reply-replayed", { sampling: c });
      } catch (e) {
        y(e);
      }
    }
    function _(e) {
      var t,
        n,
        r = e.nowMs,
        o = e.parkedMs;
      if (o == null || !Number.isFinite(o) || r < o) return "unknown";
      var a = r - o;
      return (t =
        (n = d.find(function (e) {
          var t = e[0];
          return a < t;
        })) == null
          ? void 0
          : n[1]) != null
        ? t
        : "gt_24h";
    }
    function f(e, t) {
      return e != null && e > 0 ? e : t != null && t > 0 ? t * 1e3 : null;
    }
    function g(e) {
      if (e == null) return !0;
      var t =
        typeof e == "string" ? o("WAWebBotTypes").BotMsgEditType.cast(e) : null;
      return (
        t === o("WAWebBotTypes").BotMsgEditType.FIRST ||
        t === o("WAWebBotTypes").BotMsgEditType.FULL
      );
    }
    function h(e) {
      var t = e.remote.isGroup() ? e.participant : e.remote;
      return t != null && o("WAWebBotUtils").isHatchBot(t) ? "hatch" : "other";
    }
    function y(e) {
      o("WALogger")
        .WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[bot-orphan] reply park/replay log failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("bot-orphan-reply-log-failed", { sampling: 0.01 });
    }
    ((l.logBotOrphanReplyParked = m),
      (l.logBotOrphanReplyReplayed = p),
      (l.getBotOrphanReplayAgeBucket = _));
  },
  98,
);
