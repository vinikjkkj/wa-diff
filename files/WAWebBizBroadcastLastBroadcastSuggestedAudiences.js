__d(
  "WAWebBizBroadcastLastBroadcastSuggestedAudiences",
  [
    "WALogger",
    "WAWebBizBroadcastLastBroadcastAudienceBridge",
    "WAWebBlocklistMigration",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebUserPrefsGeneral",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new WeakMap();
    function c(e) {
      var t,
        n = (t = u.get(e)) != null ? t : d(e);
      return (u.set(e, n), n);
    }
    async function d(t) {
      var n = await m().catch(function (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[bb-second-send-audience] derivation failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-second-send-audience-derivation-failed", {
              sampling: 0,
              sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
              skipFBLoggerReporting: !0,
            }),
          { kind: "unavailable", reason: "query_failed" }
        );
      });
      return ((t.lastBroadcastResult = n), n);
    }
    async function m() {
      if (
        !o(
          "WAWebBusinessBroadcastsGatingUtils",
        ).isBizBroadcastSecondSendSuggestedAudiencesEnabled()
      )
        return { kind: "unavailable", reason: "gate_off" };
      if (!o("WAWebBlocklistMigration").isBlocklistMigrated())
        return { kind: "unavailable", reason: "data_unavailable" };
      var e = await o(
        "WAWebBizBroadcastLastBroadcastAudienceBridge",
      ).queryLastBroadcastAnchor(Date.now());
      if (e == null) return { kind: "unavailable", reason: "no_anchor" };
      var t = await p(e);
      if (t == null) return { kind: "unavailable", reason: "query_failed" };
      if (t.kind === "unavailable")
        return { kind: "unavailable", reason: t.reason };
      var n = new Set(t.repliedLids);
      return {
        kind: "available",
        readNoReply:
          o("WAWebUserPrefsGeneral").getUserPrivacySettings().readReceipts ===
          "all"
            ? t.readLids.filter(function (e) {
                return !n.has(e);
              })
            : null,
        replied: t.repliedLids,
        sentAtMs: e.sentAtMs,
      };
    }
    async function p(e) {
      try {
        return await o(
          "WAWebBizBroadcastLastBroadcastAudienceBridge",
        ).queryLastBroadcastEngagement({
          anchorStanzaId: e.stanzaId,
          recipients: _(e),
          sentAtS: Math.floor(e.sentAtMs / 1e3),
        });
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[bb-second-send-audience] engagement query failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bb-second-send-audience-query-failed", {
              sampling: 0,
              sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
              skipFBLoggerReporting: !0,
            }),
          null
        );
      }
    }
    function _(e) {
      var t = new Set();
      return e.recipients.filter(function (e) {
        var n = e.lid;
        return o("WAWebUserUtils").isMeAccount(n) || t.has(n)
          ? !1
          : (t.add(n), !0);
      });
    }
    l.deriveLastBroadcastSuggestedAudiences = c;
  },
  98,
);
