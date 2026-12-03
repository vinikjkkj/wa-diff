__d(
  "WAWebPQSessionUpgradeJob",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebApiVerifiedBusinessName",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebKyberPreKeyStore",
    "WAWebPQSessionUpgradeAttemptLogger",
    "WAWebPQSessionUpgradeSessionEstablisher",
    "WAWebPrivacyModeSystemMsg",
    "WAWebSchemaSession",
    "WAWebSessionScope",
    "WAWebSignalCommonUtils",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsKeys",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 500,
      c = 4,
      d = 15 * o("WATimeUtils").MINUTE_SECONDS,
      m = "\uFFFE",
      p = "\uFFFF",
      _ = 30 * o("WATimeUtils").DAY_SECONDS;
    async function f(t) {
      var n,
        a = t.maxDevices,
        i = t.periodDays,
        l = "" + p + i + ":" + a,
        s = l + ":",
        c =
          (n = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
            o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.PQ_SESSION_UPGRADE_CURSOR,
          )) != null
            ? n
            : "";
      if (c === l)
        return (
          await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
            o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.PQ_SESSION_UPGRADE_CURSOR,
            "" + s + o("WATimeUtils").unixTime(),
          ),
          o("WATimeUtils").DAY_SECONDS
        );
      if (g(c, s)) return o("WATimeUtils").DAY_SECONDS;
      if (
        (await o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd(),
        !(await o("WAWebKyberPreKeyStore").isPQMigrated()))
      )
        return d;
      var _ = c.startsWith(m),
        f = v(c),
        y = await h(Math.min(a, u), f, "" + s + o("WATimeUtils").unixTime()),
        C = y.cursor,
        b = y.wids;
      if (
        (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.PQ_SESSION_UPGRADE_CURSOR,
          b.length === 0 || _ ? C : "" + m + f,
        ),
        b.length === 0)
      )
        return o("WATimeUtils").DAY_SECONDS;
      try {
        var S = await o(
          "WAWebPQSessionUpgradeSessionEstablisher",
        ).establishPQSessionUpgrades(b);
        o("WAWebPQSessionUpgradeAttemptLogger").logPQSessionUpgradeAttempt(
          b.length,
          S,
        );
      } catch (t) {
        return (
          o("WAWebPQSessionUpgradeAttemptLogger").logPQSessionUpgradeFailure(
            b.length,
            t,
          ),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "PQ session upgrade failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("pq-session-upgrade-failed"),
          i * o("WATimeUtils").DAY_SECONDS
        );
      }
      return (
        await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.PQ_SESSION_UPGRADE_CURSOR,
          C,
        ),
        i * o("WATimeUtils").DAY_SECONDS
      );
    }
    function g(e, t) {
      if (!e.startsWith(t)) return !1;
      var n = o("WATimeUtils").unixTime() - Number(e.slice(t.length));
      return n >= 0 && n < _;
    }
    async function h(e, t, n) {
      var r = e * c,
        a = await o("WAWebSchemaSession")
          .getTable()
          .betweenKeys(["address"], t, p, {
            limit: r,
            returnKeyType: "primary_key",
          }),
        i = (await b(await C(a.flatMap(y)))).slice(0, e);
      return i.length === e
        ? {
            wids: i,
            cursor: o("WAWebSignalCommonUtils").createSignalAddress(i[e - 1]),
          }
        : { wids: i, cursor: a.length === r ? a[r - 1] : n };
    }
    function y(e) {
      if (!e.endsWith("@lid.0")) return [];
      try {
        return [o("WAWebWidFactory").createDeviceWidOrThrow(e.slice(0, -2))];
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "PQ session upgrade skipped an invalid session address",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("pq-session-upgrade-invalid-address", { sampling: 0.01 }),
          []
        );
      }
    }
    async function C(e) {
      var t = await o(
        "WAWebApiVerifiedBusinessName",
      ).bulkGetVerifiedBusinessNameRecordsLidAware(
        e.map(o("WAWebWidFactory").asUserLidOrThrow),
      );
      return e.filter(function (e, n) {
        var r,
          a = (r = t[n]) == null ? void 0 : r.privacyMode;
        return (
          a == null ||
          o("WAWebPrivacyModeSystemMsg").getReducedPrivacyMode(
            o("WAWebApiVerifiedBusinessName").convertPrivacyModeFromStorageType(
              a,
            ),
          ) === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.E2EE
        );
      });
    }
    async function b(e) {
      var t = e.map(function (e) {
          return o("WAWebSignalCommonUtils").createSignalAddress(
            e,
            o("WAWebSessionScope").SessionScope.PQ,
          );
        }),
        n = new Set(
          await o("WAWebSchemaSession")
            .getTable()
            .anyOfPrimaryKeys(["address"], t),
        );
      return e.filter(function (e, r) {
        return !n.has(t[r]);
      });
    }
    function v(e) {
      var t = e.startsWith(m) ? e.slice(m.length) : e;
      return t.startsWith(p) ? "" : t;
    }
    l.runPQSessionUpgradeJob = f;
  },
  98,
);
