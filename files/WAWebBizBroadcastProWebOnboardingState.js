__d(
  "WAWebBizBroadcastProWebOnboardingState",
  ["WAWebEventEmitter", "WAWebUserPrefsIndexedDBStorage"],
  function (t, n, r, o, a, i, l) {
    var e = "BBProWebOnboarding",
      s = 6e5,
      u = new (r("WAWebEventEmitter"))();
    function c() {
      var t = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(e);
      if (t == null || typeof t != "object") return null;
      var n = t.attempts,
        r = t.sessionID,
        a = t.startedAtMs,
        i = t.status;
      if (typeof a != "number" || typeof n != "number" || typeof r != "string")
        return null;
      var l =
        i === "in_progress"
          ? "in_progress"
          : i === "unconfirmed"
            ? "unconfirmed"
            : i === "failed"
              ? "failed"
              : i === "refused"
                ? "refused"
                : i === "phone_required"
                  ? "phone_required"
                  : i === "complete"
                    ? "complete"
                    : null;
      return l == null
        ? null
        : { attempts: n, sessionID: r, startedAtMs: a, status: l };
    }
    async function d(t) {
      (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.setOrThrow(e, t),
        u.trigger("change"));
    }
    async function m() {
      (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.removeOrThrow(e),
        u.trigger("change"));
    }
    function p(e) {
      return (
        u.on("change", e),
        function () {
          return u.off("change", e);
        }
      );
    }
    ((l.BB_PRO_WEB_SETUP_TIMEOUT_MS = s),
      (l.getBBProWebSetup = c),
      (l.saveBBProWebSetup = d),
      (l.clearBBProWebSetup = m),
      (l.subscribeToBBProWebSetup = p));
  },
  98,
);
