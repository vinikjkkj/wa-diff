__d(
  "WAWebGroupMetaConfigSyncJob",
  [
    "WALogger",
    "WAPromiseDelays",
    "WATimeUtils",
    "WAWebApiGroupMetaConfig",
    "WAWebGroupMetaConfigCache",
    "WAWebGroupMetaConfigConfigs",
    "WAWebGroupMetaConfigCredentials",
    "WAWebGroupMetaConfigEmergencyPush",
    "WAWebGroupMetaConfigFetchJob",
    "WAWebGroupMetaConfigGating",
    "WAWebGroupMetaConfigLoadFromStorage",
    "WAWebGroupMetaConfigUnit",
    "WAWebSchemaGroupMetaConfig",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v = 86400,
      S = 3600,
      R = 3,
      L = 5 * 1e3,
      E = 33,
      k = Math.pow(2, 32),
      I = 16,
      T = 0.01,
      D = 1e3,
      x = new Map(),
      $ = new WeakMap(),
      P = new Map();
    function N(t, n) {
      if (!o("WAWebGroupMetaConfigGating").isGroupMetaConfigEnabled())
        return Promise.resolve();
      var r = x.get(t);
      if (r != null && (n == null ? void 0 : n.force) !== !0)
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] joining the sync in flight",
              ])),
          ),
          r
        );
      var a = (r != null ? r : Promise.resolve())
        .then(function () {
          return O(t, n != null ? n : {});
        })
        .finally(function () {
          x.get(t) === a && x.delete(t);
        });
      return (x.set(t, a), a);
    }
    function M(e) {
      var t;
      return (t = x.get(e)) != null ? t : Promise.resolve();
    }
    function w(e) {
      P.delete(e);
    }
    async function A(e) {
      if (o("WAWebSchemaGroupMetaConfig").canUseGroupMetaConfigTable())
        return o("WAWebApiGroupMetaConfig").getGroupMetaConfigRow(e);
      var t = o("WAWebGroupMetaConfigCache").getCachedGroupMetaConfigValues(e);
      return t == null ? null : $.get(t);
    }
    function F(e) {
      for (var t = JSON.stringify(e), n = 0, r = 0; r < t.length; r++)
        n = (n * E + t.charCodeAt(r)) % k;
      return n.toString(I);
    }
    async function O(e, t) {
      var n = t.force,
        a = n === void 0 ? !1 : n,
        i = t.queries,
        l =
          i === void 0
            ? o("WAWebGroupMetaConfigConfigs").GROUP_META_CONFIG_QUERIES
            : i,
        d = o("WAWebGroupMetaConfigCache").getGroupMetaConfigCacheGeneration();
      try {
        if (
          (await o(
            "WAWebGroupMetaConfigLoadFromStorage",
          ).loadGroupMetaConfigFromStorage(e),
          l.length === 0)
        ) {
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] skipping sync: no generated queries",
              ])),
          );
          return;
        }
        var m = F(l),
          p = a ? "forced" : await B(e, m);
        if (p == null) return;
        (o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] syncing ",
              ": ",
              "",
            ])),
          o("WAWebGroupMetaConfigUnit").groupMetaConfigLogId(e),
          p,
        ),
          await o(
            "WAWebGroupMetaConfigCredentials",
          ).waitForGroupMetaConfigCredentials(),
          await W(e, l, m, d));
      } catch (t) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] sync failed for ",
                "",
              ])),
            o("WAWebGroupMetaConfigUnit").groupMetaConfigLogId(e),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("group-mc-sync-failed", { sampling: T });
      }
    }
    async function B(e, t) {
      var n = o("WATimeUtils").unixTime(),
        r = P.get(e);
      if (
        r != null &&
        n < r.notBeforeSec &&
        r.staleBeforeMs ===
          o(
            "WAWebGroupMetaConfigEmergencyPush",
          ).getGroupMetaConfigStaleBeforeMs()
      )
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] skipping sync: backing off until ",
                "",
              ])),
            r.notBeforeSec,
          ),
          null
        );
      var a = await A(e);
      if (a == null) return "no-stored-values";
      if (a.queryHash !== t) return "queries-changed";
      var i = o(
        "WAWebGroupMetaConfigEmergencyPush",
      ).getGroupMetaConfigStaleBeforeMs();
      return i != null && a.fetchedAtSec * D < i
        ? "emergency-push"
        : n - a.fetchedAtSec >= v
          ? "expired"
          : (o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-mc] skipping sync: stored values fetched at ",
                  " are fresh",
                ])),
              a.fetchedAtSec,
            ),
            null);
    }
    async function W(e, t, n, r, a, i) {
      if (
        (a === void 0 && (a = 1),
        i === void 0 && (i = !1),
        r !==
          o("WAWebGroupMetaConfigCache").getGroupMetaConfigCacheGeneration())
      ) {
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] stopping sync: the cache was reset",
            ])),
        );
        return;
      }
      var l = o("WATimeUtils").unixTimeMs(),
        s = await o("WAWebGroupMetaConfigFetchJob").fetchGroupMetaConfig(e, t);
      if (
        r !== o("WAWebGroupMetaConfigCache").getGroupMetaConfigCacheGeneration()
      ) {
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] dropping response: the cache was reset while the request was in flight",
            ])),
        );
        return;
      }
      if (s.success) {
        P.delete(e);
        var u = s.value.epVersion,
          c = o(
            "WAWebGroupMetaConfigEmergencyPush",
          ).noteGroupMetaConfigEpVersion(u);
        return c || q(l) || U(u) || (await H(e, s.value.values, n, r), q(l))
          ? V(e, t, n, r, a, i)
          : void 0;
      }
      var d = o("WAWebGroupMetaConfigUnit").groupMetaConfigLogId(e);
      if (
        (o("WALogger").WARN(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] fetch attempt ",
              "/",
              " failed for ",
              ": ",
              "",
            ])),
          a,
          R,
          d,
          s.error.kind,
        ),
        a < R)
      )
        return (
          await o("WAPromiseDelays").delayMs(L * a),
          W(e, t, n, r, a + 1, i)
        );
      (P.set(e, {
        notBeforeSec: o("WATimeUtils").unixTime() + S,
        staleBeforeMs: o(
          "WAWebGroupMetaConfigEmergencyPush",
        ).getGroupMetaConfigStaleBeforeMs(),
      }),
        o("WALogger")
          .ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] all ",
                " fetch attempts failed for ",
                "; next try in ",
                "s",
              ])),
            R,
            d,
            S,
          )
          .sendLogs("group-mc-fetch-failed", { sampling: T }));
    }
    function q(e) {
      var t = o(
        "WAWebGroupMetaConfigEmergencyPush",
      ).getGroupMetaConfigStaleBeforeMs();
      return t != null && e < t;
    }
    function U(e) {
      var t = o(
        "WAWebGroupMetaConfigEmergencyPush",
      ).getGroupMetaConfigEpVersion();
      return e != null && e > 0 && t != null && e < t;
    }
    function V(e, t, n, r, a, i) {
      return i
        ? (o("WALogger").WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] values may predate an emergency push; the next open fetches again",
              ])),
          ),
          Promise.resolve())
        : (o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] response for ",
                " may predate an emergency push; fetching again",
              ])),
            o("WAWebGroupMetaConfigUnit").groupMetaConfigLogId(e),
          ),
          W(e, t, n, r, a, !0));
    }
    async function H(e, t, n, r) {
      var a = { fetchedAtSec: o("WATimeUtils").unixTime(), queryHash: n };
      if (
        (o("WAWebSchemaGroupMetaConfig").canUseGroupMetaConfigTable()
          ? await o("WAWebApiGroupMetaConfig").putGroupMetaConfigRow(
              babelHelpers.extends(
                {
                  groupJid: e,
                  valuesJson: o(
                    "WAWebGroupMetaConfigCache",
                  ).encodeGroupMetaConfigValues(t),
                },
                a,
              ),
            )
          : $.set(t, a),
        r !==
          o("WAWebGroupMetaConfigCache").getGroupMetaConfigCacheGeneration())
      ) {
        o("WALogger").LOG(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] not caching values: the cache was reset while storing them",
            ])),
        );
        return;
      }
      (o("WAWebGroupMetaConfigCache").replaceGroupMetaConfigValues(e, t),
        o("WALogger").LOG(
          b ||
            (b = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] stored ",
              " values",
            ])),
          t.size,
        ));
    }
    ((l.syncGroupMetaConfigTask = N),
      (l.waitForGroupMetaConfigSync = M),
      (l.clearGroupMetaConfigRetryBackoff = w),
      (l.getGroupMetaConfigFetchInfo = A),
      (l.hashGroupMetaConfigQueries = F));
  },
  98,
);
