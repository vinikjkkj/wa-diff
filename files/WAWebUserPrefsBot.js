__d(
  "WAWebUserPrefsBot",
  [
    "WALogger",
    "WAWebNoop",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebProtobufsDeviceCapabilities.pb",
    "WAWebUserPrefsDeviceCapabilities",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsStore",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c() {
      var e = r("WAWebUserPrefsStore").get(
          o("WAWebUserPrefsKeys").MD_KEYS.BOT_LIST_LAST_REQUESTED_TIMESTAMP,
        ),
        t = typeof e == "number" ? e : 0;
      return t;
    }
    function d(e) {
      r("WAWebUserPrefsStore").set(
        o("WAWebUserPrefsKeys").MD_KEYS.BOT_LIST_LAST_REQUESTED_TIMESTAMP,
        e,
      );
    }
    function m() {
      var e,
        t = o(
          "WAWebUserPrefsDeviceCapabilities",
        ).getPrimaryDeviceCapabilitiesFromLocalStorage();
      return (e = t.aiThread.supportLevel) != null
        ? e
        : o("WAWebProtobufsDeviceCapabilities.pb")
            .DeviceCapabilities$AiThread$SupportLevel.NONE;
    }
    function p() {
      return (
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").KEYS.WA_WEB_HAS_EVER_HAD_META_AI_THREAD,
        ) === !0
      );
    }
    async function _() {
      return (
        await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.init(),
        p()
          ? !1
          : (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
              o("WAWebUserPrefsKeys").KEYS.WA_WEB_HAS_EVER_HAD_META_AI_THREAD,
              !0,
            ),
            !0)
      );
    }
    function f() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_THREAD_LIST_LAST_SYNC_TS,
      )) != null
        ? e
        : 0;
    }
    function g(e) {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_THREAD_LIST_LAST_SYNC_TS,
        e,
      );
    }
    function h() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_BOT_SESSION_LAST_CLEANUP_TS,
      )) != null
        ? e
        : 0;
    }
    function y(e) {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_BOT_SESSION_LAST_CLEANUP_TS,
        e,
      );
    }
    var C = "WAWebLoggedAiResponseViews",
      b = 2e3;
    function v(e) {
      return k().includes(e);
    }
    var S = Promise.resolve();
    function R(e) {
      return L([e]);
    }
    function L(e) {
      var t = S.then(function () {
        return E(e);
      });
      return ((S = t.catch(r("WAWebNoop"))), t);
    }
    async function E(e) {
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.init();
      var t = k();
      if (
        !e.every(function (e) {
          return t.includes(e);
        })
      ) {
        var n =
            e.length === 1
              ? t
              : t.filter(function (t) {
                  return !e.includes(t);
                }),
          r = [].concat(n, Array.from(new Set(e))).slice(-b);
        await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.setOrThrow(C, r);
      }
    }
    function k() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(C)) !=
        null
        ? e
        : [];
    }
    function I() {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_SESSION_ID,
      );
    }
    function T(t) {
      var n = I();
      if (n != null) return n;
      t !== "meta_ai_entry" &&
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[meta ai session] ",
                " found no session and started one",
              ])),
            t,
          )
          .sendLogs("meta-ai-session-started-outside-entry");
      var a = r("WAWebPonyfillsCryptoRandomUUID")();
      return (
        o("WAWebUserPrefsIndexedDBStorage")
          .userPrefsIdb.set(
            o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_SESSION_ID,
            a,
          )
          .catch(w),
        a
      );
    }
    function D(e) {
      return P().get(e.toString());
    }
    function x(e, t) {
      (o("WAWebUserPrefsIndexedDBStorage")
        .userPrefsIdb.set(
          o("WAWebUserPrefsKeys").KEYS.WA_WEB_BOT_METRICS_ENTRY_POINTS_BY_CHAT,
          new Map(P()).set(e.toString(), t),
        )
        .catch(M),
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").KEYS.WA_WEB_LAST_BOT_METRICS_ENTRY_POINT,
        ) != null &&
          o("WAWebUserPrefsIndexedDBStorage")
            .userPrefsIdb.remove(
              o("WAWebUserPrefsKeys").KEYS.WA_WEB_LAST_BOT_METRICS_ENTRY_POINT,
            )
            .catch(M));
    }
    function $(e) {
      var t = P(),
        n = e.toString();
      if (t.has(n)) {
        var r = new Map(t);
        (r.delete(n),
          o("WAWebUserPrefsIndexedDBStorage")
            .userPrefsIdb.set(
              o("WAWebUserPrefsKeys").KEYS
                .WA_WEB_BOT_METRICS_ENTRY_POINTS_BY_CHAT,
              r,
            )
            .catch(M));
      }
    }
    function P() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_BOT_METRICS_ENTRY_POINTS_BY_CHAT,
      )) != null
        ? e
        : new Map();
    }
    function N() {
      return o("WAWebUserPrefsIndexedDBStorage")
        .userPrefsIdb.remove(
          o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_SESSION_ID,
        )
        .catch(w);
    }
    function M(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[bot entry point] failed to store the last entry point",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("bot-last-entry-point-write-failed");
    }
    function w(e) {
      o("WALogger")
        .WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[meta ai session] failed to store the session ID",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("meta-ai-session-id-write-failed");
    }
    ((l.getBotListLastRequestedTimestamp = c),
      (l.setBotListLastRequestedTimestamp = d),
      (l.getPrimaryAiThreadSupportLevelFromLocalStorage = m),
      (l.hasEverHadMetaAiThread = p),
      (l.markHasEverHadMetaAiThread = _),
      (l.getMetaAiThreadListLastSyncTs = f),
      (l.setMetaAiThreadListLastSyncTs = g),
      (l.getMetaAiBotSessionLastCleanupTs = h),
      (l.setMetaAiBotSessionLastCleanupTs = y),
      (l.LOGGED_AI_RESPONSE_VIEWS_KEY = C),
      (l.hasLoggedAiResponseView = v),
      (l.recordLoggedAiResponseView = R),
      (l.recordLoggedAiResponseViewKeys = L),
      (l.getMetaAiSessionId = I),
      (l.getOrCreateMetaAiSessionId = T),
      (l.getStoredBotMetricsEntryPoint = D),
      (l.storeBotMetricsEntryPoint = x),
      (l.removeStoredBotMetricsEntryPoint = $),
      (l.clearMetaAiSessionId = N));
  },
  98,
);
