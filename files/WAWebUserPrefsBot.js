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
    var e, s;
    function u() {
      var e = r("WAWebUserPrefsStore").get(
          o("WAWebUserPrefsKeys").MD_KEYS.BOT_LIST_LAST_REQUESTED_TIMESTAMP,
        ),
        t = typeof e == "number" ? e : 0;
      return t;
    }
    function c(e) {
      r("WAWebUserPrefsStore").set(
        o("WAWebUserPrefsKeys").MD_KEYS.BOT_LIST_LAST_REQUESTED_TIMESTAMP,
        e,
      );
    }
    function d() {
      var e,
        t = o(
          "WAWebUserPrefsDeviceCapabilities",
        ).getPrimaryDeviceCapabilitiesFromLocalStorage();
      return (e = t.aiThread.supportLevel) != null
        ? e
        : o("WAWebProtobufsDeviceCapabilities.pb")
            .DeviceCapabilities$AiThread$SupportLevel.NONE;
    }
    function m() {
      return (
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
          o("WAWebUserPrefsKeys").KEYS.WA_WEB_HAS_EVER_HAD_META_AI_THREAD,
        ) === !0
      );
    }
    async function p() {
      return (
        await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.init(),
        m()
          ? !1
          : (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
              o("WAWebUserPrefsKeys").KEYS.WA_WEB_HAS_EVER_HAD_META_AI_THREAD,
              !0,
            ),
            !0)
      );
    }
    function _() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_THREAD_LIST_LAST_SYNC_TS,
      )) != null
        ? e
        : 0;
    }
    function f(e) {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_THREAD_LIST_LAST_SYNC_TS,
        e,
      );
    }
    function g() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_BOT_SESSION_LAST_CLEANUP_TS,
      )) != null
        ? e
        : 0;
    }
    function h(e) {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_BOT_SESSION_LAST_CLEANUP_TS,
        e,
      );
    }
    var y = "WAWebLoggedAiResponseViews",
      C = 2e3;
    function b(e) {
      return L().includes(e);
    }
    var v = Promise.resolve();
    function S(e) {
      var t = v.then(function () {
        return R(e);
      });
      return ((v = t.catch(r("WAWebNoop"))), t);
    }
    async function R(e) {
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.init();
      var t = L();
      if (!t.includes(e)) {
        var n = [].concat(t, [e]).slice(-C);
        await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.setOrThrow(y, n);
      }
    }
    function L() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(y)) !=
        null
        ? e
        : [];
    }
    function E() {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_SESSION_ID,
      );
    }
    function k(t) {
      var n = E();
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
          .catch(T),
        a
      );
    }
    function I() {
      return o("WAWebUserPrefsIndexedDBStorage")
        .userPrefsIdb.remove(
          o("WAWebUserPrefsKeys").KEYS.WA_WEB_META_AI_SESSION_ID,
        )
        .catch(T);
    }
    function T(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[meta ai session] failed to store the session ID",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("meta-ai-session-id-write-failed");
    }
    ((l.getBotListLastRequestedTimestamp = u),
      (l.setBotListLastRequestedTimestamp = c),
      (l.getPrimaryAiThreadSupportLevelFromLocalStorage = d),
      (l.hasEverHadMetaAiThread = m),
      (l.markHasEverHadMetaAiThread = p),
      (l.getMetaAiThreadListLastSyncTs = _),
      (l.setMetaAiThreadListLastSyncTs = f),
      (l.getMetaAiBotSessionLastCleanupTs = g),
      (l.setMetaAiBotSessionLastCleanupTs = h),
      (l.LOGGED_AI_RESPONSE_VIEWS_KEY = y),
      (l.hasLoggedAiResponseView = b),
      (l.recordLoggedAiResponseView = S),
      (l.getMetaAiSessionId = E),
      (l.getOrCreateMetaAiSessionId = k),
      (l.clearMetaAiSessionId = I));
  },
  98,
);
