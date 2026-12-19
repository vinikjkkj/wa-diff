__d(
  "WAWebBizBroadcastStatusSuggestedAudiences",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBizBroadcastStatusAudienceBridge",
    "WAWebBlocklistMigration",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebUserPrefsGeneral",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new WeakMap();
    function u(e) {
      var t,
        n = (t = s.get(e)) != null ? t : d(e);
      return (s.set(e, n), n);
    }
    async function c(e) {
      var t = e.statusSourceKey;
      if (t == null) return { kind: "unavailable", reason: "no_source" };
      var n = await m(t);
      return (
        (e.statusResult = n),
        (e.statusResultAtMs = Date.now()),
        (e.statusResultStartMs = self.performance.now()),
        n
      );
    }
    async function d(e) {
      if (
        !o(
          "WAWebBusinessBroadcastsGatingUtils",
        ).isBizBroadcastStatusSuggestedAudiencesEnabled()
      )
        return { kind: "unavailable", reason: "gate_off" };
      if (
        o("WAWebUserPrefsGeneral").getUserPrivacySettings().readReceipts !==
        "all"
      )
        return { kind: "unavailable", reason: "read_receipts_off" };
      if (!o("WAWebBlocklistMigration").isBlocklistMigrated())
        return { kind: "unavailable", reason: "data_unavailable" };
      var t;
      try {
        t = await o(
          "WAWebBizBroadcastStatusAudienceBridge",
        ).queryLatestWebPostedStatus(o("WATimeUtils").unixTime());
      } catch (e) {
        return (p(e), { kind: "unavailable", reason: "data_unavailable" });
      }
      return t == null
        ? { kind: "unavailable", reason: "no_source" }
        : ((e.statusSourceKey = t.key), c(e));
    }
    async function m(e) {
      if (
        o("WAWebUserPrefsGeneral").getUserPrivacySettings().readReceipts !==
        "all"
      )
        return { kind: "unavailable", reason: "read_receipts_off" };
      try {
        return await o(
          "WAWebBizBroadcastStatusAudienceBridge",
        ).queryStatusCohorts(e);
      } catch (e) {
        return (p(e), { kind: "unavailable", reason: "data_unavailable" });
      }
    }
    function p(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[bb-status-audience] worker query failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("bb-status-audience-query-failed", {
          sampling: 0,
          sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
          skipFBLoggerReporting: !0,
        });
    }
    ((l.deriveStatusSuggestedAudiences = u), (l.deriveStatusCohorts = c));
  },
  98,
);
