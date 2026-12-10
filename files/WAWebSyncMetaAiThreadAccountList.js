__d(
  "WAWebSyncMetaAiThreadAccountList",
  [
    "$InternalEnum",
    "WALogger",
    "WATimeUtils",
    "WAWebBotGating",
    "WAWebBotProduct",
    "WAWebCanonicalGating",
    "WAWebCanonicalUtils",
    "WAWebFetchMetaAiThreadServerListGQL",
    "WAWebPersistBotProfiles",
    "WAWebSyncBotProfilePhoto",
    "WAWebUserPrefsBot",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = n("$InternalEnum")({
        RequestFailed: "request-failed",
        MissingList: "missing-list",
        AllIdsInvalid: "all-ids-invalid",
        Threw: "threw",
        PicNotStored: "pic-not-stored",
      }),
      d = 15 * o("WATimeUtils").MINUTE_MILLISECONDS,
      m = 3,
      p = null,
      _ = null,
      f = 0,
      g = !1;
    function h() {
      return p != null
        ? p
        : y()
          ? o("WAWebCanonicalGating").isCanonicalEnabled() &&
            !o("WAWebCanonicalUtils").isCanonicalPresent()
            ? (C(), Promise.resolve())
            : ((p = b().finally(function () {
                p = null;
              })),
              p)
          : Promise.resolve();
    }
    function y() {
      if (!o("WAWebBotGating").isMetaAiThreadAccountListSyncEnabled() || f >= m)
        return !1;
      var e = o("WATimeUtils").unixTimeMs();
      return _ != null && e - _ < d
        ? !1
        : e - o("WAWebUserPrefsBot").getMetaAiThreadListLastSyncTs() >=
            o("WATimeUtils").DAY_MILLISECONDS;
    }
    function C() {
      g ||
        ((g = !0),
        o("WAWebCanonicalUtils")
          .waitForCanonicalPresent()
          .then(
            function () {
              ((g = !1), h());
            },
            function () {
              ((g = !1),
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[bot] Meta AI thread list sync could not wait for canonical credentials",
                      ])),
                  )
                  .sendLogs("meta-ai-thread-list-sync-canonical-wait-failed", {
                    sampling: 0.01,
                  }));
            },
          ));
    }
    async function b() {
      var e = o("WATimeUtils").unixTimeMs();
      try {
        var t = await o(
          "WAWebFetchMetaAiThreadServerListGQL",
        ).fetchMetaAiThreadServerListGQL();
        if (t.type === "unavailable") {
          await o("WAWebUserPrefsBot").setMetaAiThreadListLastSyncTs(
            o("WATimeUtils").unixTimeMs(),
          );
          return;
        }
        if (t.type !== "success") {
          R(t.reason === "missing-list" ? c.MissingList : c.RequestFailed);
          return;
        }
        var n = o("WATimeUtils").unixTimeMs(),
          r = t.threads.flatMap(function (e) {
            var t = v(e);
            return t == null ? [] : [{ wid: t, thread: e }];
          });
        if (t.threads.length > 0 && r.length === 0) {
          R(c.AllIdsInvalid);
          return;
        }
        await o("WAWebPersistBotProfiles").mergeBotSupportFieldsBatch(
          r.map(function (e) {
            var t = e.thread,
              r = e.wid;
            return { wid: r, fields: S(t, n) };
          }),
        );
        var a = await Promise.allSettled(
          r.map(function (t) {
            var n = t.thread,
              r = t.wid;
            return o("WAWebSyncBotProfilePhoto").syncBotProfilePhoto(r, n, e);
          }),
        );
        if (
          a.some(function (e) {
            return e.status === "rejected";
          })
        ) {
          R(c.PicNotStored);
          return;
        }
        ((_ = null),
          (f = 0),
          await o("WAWebUserPrefsBot").setMetaAiThreadListLastSyncTs(
            o("WATimeUtils").unixTimeMs(),
          ));
      } catch (e) {
        R(c.Threw);
      }
    }
    function v(e) {
      try {
        return o("WAWebWidFactory").createUserWidOrThrow(e.botFbid + "@bot");
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[bot] Meta AI thread list sync skipped a malformed id",
                ])),
            )
            .sendLogs("meta-ai-thread-list-sync-bad-id", { sampling: 0.01 }),
          null
        );
      }
    }
    function S(e, t) {
      var n = {
        generatedEmoji: e.generatedEmoji,
        isDeleted: !1,
        lastFetchedTimeMs: t,
        name: e.name,
        product: o("WAWebBotProduct").BotProduct.META_AI_THREAD.valueOf(),
      };
      return e.isDeprecated == null
        ? n
        : babelHelpers.extends({}, n, { isDeprecated: e.isDeprecated });
    }
    function R(e) {
      ((_ = o("WATimeUtils").unixTimeMs()),
        f++,
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[bot] Meta AI thread list sync failed",
              ])),
          )
          .tags(e)
          .sendLogs("meta-ai-thread-list-sync-failed", { sampling: 0.01 }));
    }
    l.maybeSyncMetaAiThreadAccountList = h;
  },
  98,
);
