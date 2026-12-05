__d(
  "WAWebSubscribePushManagerAction",
  [
    "$InternalEnum",
    "WABase64",
    "WAErrors",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseTimeout",
    "WAWebDbErrors",
    "WAWebGetPushServerSettingsJob",
    "WAWebL10N",
    "WAWebLeftoverPushSubscriptionRemovalMark",
    "WAWebNoop",
    "WAWebODS",
    "WAWebPersistedPrefObject",
    "WAWebPushConfigLocale",
    "WAWebPushNotificationsGatingUtils",
    "WAWebSetPushConfigJob",
    "WAWebSetWorkerLocalStorage",
    "cr:27584",
    "cr:37437",
    "getErrorSafe",
    "gkx",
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
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T = (e = n("cr:37437")) != null ? e : {},
      D = T.Cmd,
      x = /^(?:Disconnected|Offline)\b|before startComms/,
      $ = 2,
      P = 1e4,
      N = 2e4,
      M = null,
      w = n("$InternalEnum").Mirrored(["AcknowledgedPushPreferences"]),
      A = w.AcknowledgedPushPreferences,
      F = Promise.resolve(),
      O = !1,
      B = !1,
      W = !1,
      q = 0,
      U = 0,
      V = Promise.resolve();
    function H() {
      if (
        o(
          "WAWebPushNotificationsGatingUtils",
        ).canSupportOfflineNotifications() &&
        "serviceWorker" in navigator
      ) {
        ae();
        var e = ++U;
        return G(function () {
          return z(e);
        });
      }
    }
    function G(e) {
      var t = V.then(
        function () {
          return e();
        },
        function () {
          return e();
        },
      );
      return ((V = t.then(r("WAWebNoop"), r("WAWebNoop"))), t);
    }
    async function z(e) {
      var t,
        r = n("cr:27584").isOfflineNotificationsEnabled(),
        o =
          (t = await n("cr:27584").shouldSubscribePushManager(r)) != null
            ? t
            : !1,
        a = !o && n("cr:27584").shouldSubscribeWithoutBackgroundSync(),
        i = await j();
      if (i != null) {
        var l = i.pushSubscription;
        await Y(r, o, a, l, e);
      }
    }
    async function j() {
      var e,
        t,
        n = await ((e = window.navigator.serviceWorker) == null
          ? void 0
          : e.ready);
      if (n == null)
        return (
          await Ce(),
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] update failed: no SW registration",
              ])),
          ),
          null
        );
      var a =
        (t = n.pushManager) == null || t.getSubscription == null
          ? void 0
          : t.getSubscription();
      if (a == null)
        return (
          await Ce(),
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] failed to get push manager",
              ])),
          ),
          null
        );
      var i = window.location.origin + window.location.pathname;
      if (n.scope !== i) return (await Ce(), null);
      try {
        return { pushSubscription: await K(n, await a) };
      } catch (e) {
        return (
          await Ce(),
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] failed to read push subscription",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("push-notification-get-subscription-failed"),
          null
        );
      }
    }
    async function K(e, t) {
      var n = o(
        "WAWebLeftoverPushSubscriptionRemovalMark",
      ).getLeftoverPushSubscriptionRemoval();
      if (n == null) return t;
      o(
        "WAWebLeftoverPushSubscriptionRemovalMark",
      ).getPendingLeftoverPushSubscriptionRemoval() == null && Q(n);
      var a = (t == null ? void 0 : t.endpoint) === n;
      await X();
      var i = await e.pushManager.getSubscription();
      if (i == null || i.endpoint !== n)
        return (
          o(
            "WAWebLeftoverPushSubscriptionRemovalMark",
          ).clearLeftoverPushSubscriptionRemoval(),
          a &&
            i == null &&
            r("WAWebODS").incr("web.push_subscription.leftover_dropped"),
          i
        );
      try {
        var l;
        if (
          !(await i.unsubscribe()) &&
          ((l = await e.pushManager.getSubscription()) == null
            ? void 0
            : l.endpoint) === n
        )
          return (
            r("WAWebODS").incr("web.push_subscription.leftover_drop_failed"),
            o("WALogger").WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] subscription left for removal still there",
                ])),
            ),
            i
          );
      } catch (e) {
        return (
          r("WAWebODS").incr("web.push_subscription.leftover_drop_failed"),
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] subscription left for removal not removed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          i
        );
      }
      return (
        o(
          "WAWebLeftoverPushSubscriptionRemovalMark",
        ).clearLeftoverPushSubscriptionRemoval(),
        r("WAWebODS").incr("web.push_subscription.leftover_dropped"),
        null
      );
    }
    function Q(e) {
      M !== e &&
        ((M = e),
        r("WAWebODS").incr("web.push_subscription.leftover_cross_page_recheck"),
        o("WAPromiseDelays")
          .delayMs(N)
          .then(function () {
            return H();
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] update after a removal on another page failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }));
    }
    async function X() {
      var e = o(
        "WAWebLeftoverPushSubscriptionRemovalMark",
      ).getPendingLeftoverPushSubscriptionRemoval();
      if (e != null) {
        var t = e.then(
          function () {
            return !0;
          },
          function () {
            return !0;
          },
        );
        (await o("WAPromiseTimeout")
          .promiseTimeout(t, P)
          .catch(function () {
            return !1;
          })) ||
          (r("WAWebODS").incr(
            "web.push_subscription.leftover_drop_wait_timeout",
          ),
          t
            .then(function () {
              return H();
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "[push-notification] update after a late leftover removal failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }));
      }
    }
    async function Y(e, t, n, o, a) {
      if (J(e, t, o)) await he(!1, a);
      else if ((await Ce(), r("WAWebL10N").off("locale_change", ve), t))
        await ee(e, a);
      else if (n) {
        await ne(o, a);
        return;
      } else o != null && (await Re());
      o != null && t && (await se(o));
    }
    function J(e, t, n) {
      var r;
      return (
        e &&
        t &&
        ((r = window.Notification) == null ? void 0 : r.permission) ===
          "granted" &&
        n != null
      );
    }
    function Z(e) {
      if (n("cr:27584").shouldSubscribeWithoutBackgroundSync()) {
        (e || n("cr:27584").preventBackgroundSyncAutoEnable(), H());
        return;
      }
      var t = ++U;
      G(async function () {
        e ? await ee(!0, t) : await Re();
      });
    }
    async function ee(e, t, n) {
      n === void 0 && (n = !1);
      var a = await Ce();
      if (
        (r("WAWebL10N").off("locale_change", ve),
        !(n && !a) &&
          o(
            "WAWebPushNotificationsGatingUtils",
          ).canEnableOfflineNotifications())
      )
        try {
          var i, l;
          if (!("serviceWorker" in navigator)) return;
          var s = await ((i = window.navigator.serviceWorker) == null
            ? void 0
            : i.ready);
          if (s == null) return;
          var u = await K(s, await s.pushManager.getSubscription());
          if (u != null) return;
          var c = await o(
            "WAWebGetPushServerSettingsJob",
          ).getPushServerSettings();
          if (c.errorCode != null) {
            o("WALogger").WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] subscribe failed: settings err ",
                  "",
                ])),
              c.errorCode,
            );
            return;
          }
          var d = new Uint8Array(o("WABase64").decodeB64UrlSafe(String(c))),
            m = { userVisibleOnly: !0, applicationServerKey: d },
            p = await s.pushManager.subscribe(m);
          if (n) {
            await re(p);
            return;
          }
          (await te(p),
            e &&
            ((l = window.Notification) == null ? void 0 : l.permission) ===
              "granted"
              ? await he(!0, t)
              : await ye(!0),
            await se(p));
        } catch (e) {
          o("WALogger").WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] subscribe failed: ",
                "",
              ])),
            e,
          );
        }
    }
    async function te(e) {
      var t = r("gkx")("15473") ? null : de();
      ge(e.endpoint, t, { acknowledged: !1 });
      try {
        var n = o("WAWebPushConfigLocale").getPushConfigLocale(),
          a = await (t == null
            ? o("WAWebSetPushConfigJob").setPushConfig(e, n)
            : o("WAWebSetPushConfigJob").setPushConfig(e, n, t));
        (a == null ? void 0 : a.errorCode) != null
          ? o("WALogger").WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] subscribe failed: server err ",
                  "",
                ])),
              a.errorText,
            )
          : ge(e.endpoint, t, { acknowledged: !0 });
      } catch (e) {
        o("WALogger").WARN(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "[push-notification] subscribe config failed: ",
              "",
            ])),
          e,
        );
      }
    }
    async function ne(e, t) {
      if (!(await Ce())) {
        e != null && (await Re());
        return;
      }
      if (e == null) {
        await ee(!1, t, !0);
        return;
      }
      await re(e);
    }
    async function re(e) {
      var t = n("cr:27584").getPushPreferences(!1);
      if (t == null) {
        await Re();
        return;
      }
      if (!(await se(e, t)) && !me(e.endpoint, t)) {
        await Re();
        return;
      }
      (r("WAWebL10N").off("locale_change", ve),
        r("WAWebL10N").on("locale_change", ve),
        ve(),
        await oe());
    }
    async function oe() {
      try {
        await o(
          "WAWebSetWorkerLocalStorage",
        ).setWorkerLocalStorageForOfflineResume();
      } catch (e) {
        e instanceof o("WAWebDbErrors").DbOnLogoutAbort ||
          o("WALogger")
            .WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] failed to store worker identity for a subscription without Background Sync",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("push-notification-no-sync-worker-identity-failed");
      }
    }
    function ae() {
      O || ((O = !0), n("cr:27584").onPushPreferencesInputsChange(ie));
    }
    function ie() {
      B ||
        ((B = !0),
        G(async function () {
          B = !1;
          try {
            var e,
              t,
              a,
              i =
                (e = await n("cr:27584").shouldSubscribePushManager(
                  n("cr:27584").getOfflineNotificationsSetting(),
                )) != null
                  ? e
                  : !1,
              l = await ((t = window.navigator.serviceWorker) == null
                ? void 0
                : t.ready);
            if (
              (l == null ? void 0 : l.scope) !==
              window.location.origin + window.location.pathname
            )
              return;
            var s = await (l == null ||
            (a = l.pushManager) == null ||
            a.getSubscription == null
              ? void 0
              : a.getSubscription());
            if (i) {
              s != null ? await se(s) : de() != null && H();
              return;
            }
            await le(s);
          } catch (e) {
            o("WALogger")
              .WARN(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] push subscription read for preferences sync failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs(
                "push-notification-preferences-sync-subscription-failed",
              );
          }
        }));
    }
    async function le(e) {
      n("cr:27584").shouldSubscribeWithoutBackgroundSync()
        ? await ne(e, U)
        : e != null && pe(e.endpoint) && (await Re());
    }
    async function se(e, t) {
      if ((t === void 0 && (t = de()), me(e.endpoint, t))) return ((q = 0), !0);
      ge(e.endpoint, t, { acknowledged: !1 });
      try {
        var n = await o("WAWebSetPushConfigJob").setPushConfig(
          e,
          o("WAWebPushConfigLocale").getPushConfigLocale(),
          t,
        );
        if ((n == null ? void 0 : n.errorCode) != null)
          return (
            (q = 0),
            o("WALogger")
              .WARN(
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] push preferences sync failed: server err ",
                    "",
                  ])),
                n.errorText,
              )
              .sendLogs("push-notification-preferences-sync-rejected"),
            !1
          );
      } catch (e) {
        return (ue(e), !1);
      }
      return ((q = 0), ge(e.endpoint, t, { acknowledged: !0 }), !0);
    }
    function ue(e) {
      var t = o("WALogger")
        .WARN(
          S ||
            (S = babelHelpers.taggedTemplateLiteralLoose([
              "[push-notification] push preferences sync failed",
            ])),
        )
        .catching(r("getErrorSafe")(e));
      if (D == null || !ce(e)) {
        ((q = 0), t.sendLogs("push-notification-preferences-sync-failed"));
        return;
      }
      if (!W) {
        if (q >= $) {
          ((q = 0), t.sendLogs("push-notification-preferences-sync-failed"));
          return;
        }
        (q++,
          (W = !0),
          D.once("open_socket_stream_from_bridge", function () {
            ((W = !1), ie());
          }));
      }
    }
    function ce(e) {
      return (
        e instanceof o("WAErrors").Disconnected ||
        (e instanceof Error && x.test(e.message))
      );
    }
    function de() {
      return n("cr:27584").getPushPreferences(r("gkx")("15473"));
    }
    function me(e, t) {
      var n = _e();
      return n == null
        ? t == null
        : n.acknowledged &&
            n.endpoint === e &&
            n.pushPreferences === (t != null ? t : null);
    }
    function pe(e) {
      var t = _e();
      return t != null && t.endpoint === e && t.pushPreferences != null;
    }
    function _e() {
      var e;
      return (e = o("WAWebPersistedPrefObject").readPersistedPrefObject(
        A,
        fe,
        "push-notification-acknowledged-preferences-malformed",
        { ignoreCache: !0 },
      )) != null
        ? e
        : o("WAWebPersistedPrefObject").readPersistedPrefObject(
            A,
            fe,
            "push-notification-acknowledged-preferences-malformed",
          );
    }
    function fe(e) {
      var t = e.acknowledged,
        n = e.endpoint,
        r = e.pushPreferences;
      return typeof n != "string" || (r != null && typeof r != "number")
        ? null
        : {
            acknowledged: t === !0,
            endpoint: n,
            pushPreferences: r != null ? r : null,
          };
    }
    function ge(e, t, n) {
      var r = n.acknowledged;
      o("WAWebPersistedPrefObject").writePersistedPrefObject(A, {
        acknowledged: r,
        endpoint: e,
        pushPreferences: t != null ? t : null,
      });
    }
    async function he(e, t) {
      if ((await Ce(), !r("gkx")("15473"))) {
        await ye(e);
        return;
      }
      (r("WAWebL10N").off("locale_change", ve),
        r("WAWebL10N").on("locale_change", ve));
      var n = await be(),
        a = await ve();
      if (!(!n || !a || t !== U))
        try {
          await o(
            "WAWebSetWorkerLocalStorage",
          ).setWorkerLocalStorageForOfflineResume(!0);
        } catch (e) {
          e instanceof o("WAWebDbErrors").DbOnLogoutAbort ||
            o("WALogger")
              .WARN(
                R ||
                  (R = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] failed to store offline resume treatment",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs(
                "push-notification-offline-resume-treatment-write-failed",
              );
        }
    }
    async function ye(e) {
      (e && (await o("WAWebSetWorkerLocalStorage").setWorkerLocalStorage()),
        n("cr:27584").updateOfflineNotificationL10nStrings(),
        r("WAWebL10N").on("locale_change", function () {
          n("cr:27584").updateOfflineNotificationL10nStrings();
        }));
    }
    async function Ce() {
      r("WAWebL10N").off("locale_change", ve);
      try {
        return (
          await o(
            "WAWebSetWorkerLocalStorage",
          ).clearWorkerPushOfflineResumeTreatment(),
          !0
        );
      } catch (e) {
        return (
          e instanceof o("WAWebDbErrors").DbOnLogoutAbort ||
            o("WALogger")
              .WARN(
                L ||
                  (L = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] failed to clear offline resume treatment",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs(
                "push-notification-offline-resume-treatment-clear-failed",
              ),
          !1
        );
      }
    }
    async function be() {
      try {
        return (
          await o(
            "WAWebSetWorkerLocalStorage",
          ).setWorkerLocalStorageForOfflineResume(),
          !0
        );
      } catch (e) {
        return (
          e instanceof o("WAWebDbErrors").DbOnLogoutAbort ||
            o("WALogger")
              .WARN(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] failed to refresh worker storage",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("push-notification-worker-storage-refresh-failed"),
          !1
        );
      }
    }
    async function ve() {
      var e = !1;
      return (
        (F = F.then(async function () {
          try {
            (await n(
              "cr:27584",
            ).updateOfflineNotificationL10nStringsForOfflineResume(),
              (e = !0));
          } catch (e) {
            e instanceof o("WAWebDbErrors").DbOnLogoutAbort ||
              o("WALogger")
                .WARN(
                  k ||
                    (k = babelHelpers.taggedTemplateLiteralLoose([
                      "[push-notification] failed to refresh notification l10n",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("push-notification-l10n-refresh-failed");
          }
        })),
        await F,
        e
      );
    }
    function Se() {
      return (++U, G(Re));
    }
    async function Re() {
      if (
        (await Ce(),
        r("WAWebL10N").off("locale_change", ve),
        !o(
          "WAWebPushNotificationsGatingUtils",
        ).canSupportOfflineNotifications())
      )
        return !1;
      try {
        var e;
        if (!("serviceWorker" in navigator)) return !1;
        var t = await ((e = window.navigator.serviceWorker) == null
          ? void 0
          : e.ready);
        if (t == null) return !1;
        var n = await t.pushManager.getSubscription();
        if (n == null) return !1;
        var a = await n.unsubscribe();
        return (
          await o("WAWebSetWorkerLocalStorage")
            .clearWorkerLocalStorage()
            .catch(function (e) {
              if (!(e instanceof o("WAWebDbErrors").DbOnLogoutAbort)) throw e;
            }),
          a
        );
      } catch (e) {
        return (
          o("WALogger").WARN(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] unsubscribe failed: ",
                "",
              ])),
            e,
          ),
          !1
        );
      }
    }
    ((l.SubscribePushManagerUserPrefs = w),
      (l.updatePushManager = H),
      (l.handleOfflineNotifications = Z),
      (l.syncCurrentPushPreferences = ie),
      (l.unsubscribePushManager = Se));
  },
  98,
);
