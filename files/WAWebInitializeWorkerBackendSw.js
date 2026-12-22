__d(
  "WAWebInitializeWorkerBackendSw",
  [
    "WALogger",
    "WAWebABPropsCache",
    "WAWebABPropsUpdateFromStorage",
    "WAWebBuildConstants",
    "WAWebDbRolloutUtil",
    "WAWebFtsStorage",
    "WAWebInitializeWorkerBackend",
    "WAWebModelStorage",
    "WAWebNotificationWorkerBackend",
    "WAWebOffdStorage",
    "WAWebPushSubscriptionLifecycleLogger",
    "WAWebSignalStorage",
    "WAWebUpdaterVersion",
    "WAWebUserPrefsGeneral",
    "WAWebWorkerEncKeyHelper",
    "WAWebWorkerResumeManager",
    "WAWebWorkerStorage",
    "getErrorSafe",
    "justknobx",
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
      v = 9,
      S = new Set([
        "offline_push_limit",
        "sw_version_behind",
        "main_app_version_missing",
      ]);
    async function R() {
      await o("WAWebWorkerStorage").initialize({
        clearPushOfflineResumeTreatment: !0,
      });
    }
    async function L() {
      try {
        return (
          await o("WAWebDbRolloutUtil").loadSchemaVersions(),
          await Promise.all([
            o("WAWebSignalStorage").initialize(),
            o("WAWebModelStorage").initialize(),
            o("WAWebWorkerStorage").initialize(),
            o("WAWebOffdStorage").initialize(),
            o("WAWebFtsStorage").initialize(),
          ]),
          !0
        );
      } catch (n) {
        var t = r("getErrorSafe")(n);
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] db init failed",
                ])),
            )
            .catching(t)
            .sendLogs("push-notification-db-init-error"),
          await E(t),
          !1
        );
      }
    }
    async function E(e) {
      if (
        e.name === "VersionError" &&
        o("WAWebDbRolloutUtil").isServiceWorkerLocalVersionCapEnabled()
      ) {
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[push-notification] keep push subscription after a db version change",
            ])),
        );
        return;
      }
      try {
        var t = r("justknobx")._("1050");
        if (t === !1) {
          var n, a;
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] unsubscribe push mgr (db fail)",
              ])),
          );
          var i = await ((n = await ((a = self.registration) == null ||
          (a = a.pushManager) == null ||
          a.getSubscription == null
            ? void 0
            : a.getSubscription())) == null || n.unsubscribe == null
            ? void 0
            : n.unsubscribe());
          i === !0
            ? (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] unsubscribed from push mgr +",
                  ])),
              ),
              o("WAWebPushSubscriptionLifecycleLogger").logSwPushUnsubscribe(
                "db_init_failed",
              ))
            : o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] Failed to unsubscribe from push manager",
                  ])),
              );
        }
      } catch (e) {
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] Failed to unsubscribe from push manager",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    async function k(e, t, n) {
      var a = n === void 0 ? {} : n,
        i = a.keepPushSubscriptionOnSkip,
        l = i === void 0 ? !1 : i;
      try {
        var s = await Promise.all([
            x(),
            D(),
            o("WAWebUserPrefsGeneral").getOfflinePushDisabled(),
          ]),
          u = s[0],
          c = s[1],
          d = s[2];
        if ((e == null ? void 0 : e.aborted) === !0) return;
        var m = T(u, c, d);
        if (m != null) {
          await I(m, l, d);
          return;
        }
        if (
          (await o("WAWebWorkerEncKeyHelper").initEncSalt(),
          (e == null ? void 0 : e.aborted) === !0)
        )
          return;
        await o("WAWebInitializeWorkerBackend").startBackendWorker(
          babelHelpers.extends({}, t, { signal: e }),
        );
      } catch (e) {
        if (
          e instanceof
          o("WAWebWorkerResumeManager").OfflineWorkerResumeInterruptedError
        ) {
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] backend interrupted",
              ])),
          );
          return;
        }
        o("WALogger")
          .ERROR(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] backend start failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("push-notification-init-error");
      }
    }
    async function I(e, t, n) {
      if (t && n !== !0 && S.has(e)) {
        o("WALogger").LOG(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "[push-notification] skip backend, keep push subscription: ",
              "",
            ])),
          e,
        );
        return;
      }
      var r = $(e);
      try {
        await o(
          "WAWebNotificationWorkerBackend",
        ).showPushNotificationSyncCompleteMessage();
      } finally {
        await r;
      }
    }
    function T(e, t, n) {
      return e != null
        ? e
        : n === !0
          ? "offline_push_disabled"
          : t
            ? "offline_push_limit"
            : null;
    }
    async function D() {
      var e,
        t =
          (e = await o("WAWebUserPrefsGeneral").getOfflinePushCount()) != null
            ? e
            : 0;
      return (
        o("WAWebUserPrefsGeneral")
          .setOfflinePushCount(t + 1)
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] failed to update offline push count",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }),
        t > v
          ? (o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] offline push limit exceeded",
                ])),
            ),
            !0)
          : !1
      );
    }
    async function x() {
      var e = await o("WAWebUserPrefsGeneral").getAppVersionBase();
      if (e == null) return "main_app_version_missing";
      var t = new (o("WAWebUpdaterVersion").Version)(e),
        n = new (o("WAWebUpdaterVersion").Version)(
          o("WAWebBuildConstants").VERSION_BASE,
        );
      return n.lt(t)
        ? (o("WALogger")
            .ERROR(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "Service worker (",
                  ") version is less than main app (",
                  ") version",
                ])),
              o("WAWebBuildConstants").VERSION_BASE,
              t,
            )
            .sendLogs("service-worker-lt-main-page-version"),
          "sw_version_behind")
        : null;
    }
    async function $(e) {
      try {
        var t;
        (o("WAWebABPropsCache").initializeABPropsCache(),
          await o("WAWebABPropsUpdateFromStorage").updateABPropsFromStorage());
        var n = await ((t = self.registration) == null ||
        (t = t.pushManager) == null ||
        t.getSubscription == null
          ? void 0
          : t.getSubscription());
        if (n) {
          var a = await (n.unsubscribe == null ? void 0 : n.unsubscribe());
          (o("WALogger").LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "Push subscription unsubscribed ",
                ".",
              ])),
            a ? "successfully" : "unsuccessfully",
          ),
            a === !0 &&
              (await o(
                "WAWebPushSubscriptionLifecycleLogger",
              ).logSwPushUnsubscribe(e)));
        }
      } catch (e) {
        var i = r("getErrorSafe")(e);
        o("WALogger")
          .ERROR(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "unsubscribe-push-subscription-failure",
              ])),
          )
          .catching(i)
          .sendLogs("unsubscribe-push-subscription-failure");
      }
    }
    ((l.hasPushOfflineResumeTreatment =
      o("WAWebWorkerStorage").hasPushOfflineResumeTreatment),
      (l.clearWorkerPushOfflineResumeTreatment = R),
      (l.initializeDb = L),
      (l.handlePushNotification = k));
  },
  98,
);
