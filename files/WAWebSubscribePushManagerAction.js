__d(
  "WAWebSubscribePushManagerAction",
  [
    "$InternalEnum",
    "JSResourceForInteraction",
    "WABase64",
    "WAErrors",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBrokerGlobalAppState",
    "WAWebDbErrors",
    "WAWebGetPushServerSettingsJob",
    "WAWebL10N",
    "WAWebNoop",
    "WAWebODS",
    "WAWebPersistedPrefObject",
    "WAWebPushConfigLocale",
    "WAWebPushNotificationsGatingUtils",
    "WAWebSetPushConfigJob",
    "WAWebSetWorkerLocalStorage",
    "cr:27584",
    "cr:32948",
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
      x = (s = n("cr:32948")) != null ? s : {},
      $ = x.getLeftoverPushSubscriptionRemoval,
      P = x.getPendingLeftoverPushSubscriptionRemoval,
      N = /^(?:Disconnected|Offline)\b|before startComms/,
      M = 2,
      w = 1e4,
      A = null,
      F = n("$InternalEnum").Mirrored(["AcknowledgedPushPreferences"]),
      O = F.AcknowledgedPushPreferences,
      B = Promise.resolve(),
      W = !1,
      q = !1,
      U = !1,
      V = 0,
      H = 0,
      G = Promise.resolve();
    function z(e) {
      var t = e === void 0 ? {} : e,
        n = t.afterPairing,
        r = n === void 0 ? !1 : n;
      if (
        o(
          "WAWebPushNotificationsGatingUtils",
        ).canSupportOfflineNotifications() &&
        "serviceWorker" in navigator
      ) {
        se();
        var a = ++H;
        return j(function () {
          return K(a, r);
        });
      }
    }
    function j(e) {
      var t = G.then(
        function () {
          return e();
        },
        function () {
          return e();
        },
      );
      return ((G = t.then(r("WAWebNoop"), r("WAWebNoop"))), t);
    }
    async function K(e, t) {
      var o,
        a = n("cr:27584").isOfflineNotificationsEnabled(),
        i =
          (o = await n("cr:27584").shouldSubscribePushManager(a)) != null
            ? o
            : !1,
        l = !i && n("cr:27584").shouldSubscribeWithoutBackgroundSync(),
        s = await Q();
      if (s != null) {
        var u = s.pushSubscription;
        (t &&
          (r("WAWebODS").incr("web.push_subscription.pairing_checked"),
          u != null && ee(u.endpoint)),
          await Z(a, i, l, u, e));
      }
    }
    async function Q() {
      var e,
        t,
        n = await ((e = window.navigator.serviceWorker) == null
          ? void 0
          : e.ready);
      if (n == null)
        return (
          await Se(),
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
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
          await Se(),
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] failed to get push manager",
              ])),
          ),
          null
        );
      var i = window.location.origin + window.location.pathname;
      if (n.scope !== i) return (await Se(), null);
      try {
        return { pushSubscription: await X(n, await a) };
      } catch (e) {
        return (
          await Se(),
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] failed to read push subscription",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("push-notification-get-subscription-failed"),
          null
        );
      }
    }
    async function X(e, t) {
      if (($ == null ? void 0 : $()) == null) return t;
      var n = null;
      try {
        n = await o("WAPromiseTimeout").promiseTimeout(J(), w);
      } catch (e) {
        (r("WAWebODS").incr("web.push_subscription.leftover_drop_load_failed"),
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] leftover drop chunk not loaded",
                ])),
            )
            .catching(r("getErrorSafe")(e)));
      }
      return ($ == null ? void 0 : $()) == null
        ? e.pushManager.getSubscription()
        : n == null
          ? (Y(), t)
          : n.dropSubscriptionBeingRemoved(e, t, z);
    }
    function Y() {
      var e = P == null ? void 0 : P();
      e == null ||
        e === A ||
        ((A = e),
        r("WAWebODS").incr(
          "web.push_subscription.leftover_drop_load_failed_rerun",
        ),
        e
          .then(r("WAWebNoop"), r("WAWebNoop"))
          .then(function () {
            return r("WAWebBrokerGlobalAppState").isLogoutInProgress
              ? void 0
              : z();
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] update after a removal without the drop chunk failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }));
    }
    function J() {
      return r("JSResourceForInteraction")("WAWebLeftoverPushSubscriptionDrop")
        .__setRef("WAWebSubscribePushManagerAction")
        .load();
    }
    async function Z(e, t, n, o, a) {
      if (te(e, t, o)) await be(!1, a);
      else if ((await Se(), r("WAWebL10N").off("locale_change", Le), t))
        await re(e, a);
      else if (n) {
        await ae(o, a);
        return;
      } else o != null && (await ke());
      o != null && t && (await de(o));
    }
    function ee(e) {
      var t,
        n = (t = he()) == null ? void 0 : t.endpoint;
      return r("JSResourceForInteraction")("WAWebPushSubscriptionLeftAtPairing")
        .__setRef("WAWebSubscribePushManagerAction")
        .load()
        .then(function (t) {
          return t.countPushSubscriptionLeftAtPairing(e, n);
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] leftover subscription counter failed to load",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        });
    }
    function te(e, t, n) {
      var r;
      return (
        e &&
        t &&
        ((r = window.Notification) == null ? void 0 : r.permission) ===
          "granted" &&
        n != null
      );
    }
    function ne(e) {
      if (n("cr:27584").shouldSubscribeWithoutBackgroundSync()) {
        (e || n("cr:27584").preventBackgroundSyncAutoEnable(), z());
        return;
      }
      var t = ++H;
      j(async function () {
        e ? await re(!0, t) : await ke();
      });
    }
    async function re(e, t, n) {
      n === void 0 && (n = !1);
      var a = await Se();
      if (
        (r("WAWebL10N").off("locale_change", Le),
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
          var u = await X(s, await s.pushManager.getSubscription());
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
            await ie(p);
            return;
          }
          (await oe(p),
            e &&
            ((l = window.Notification) == null ? void 0 : l.permission) ===
              "granted"
              ? await be(!0, t)
              : await ve(!0),
            await de(p));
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
    async function oe(e) {
      var t = r("gkx")("15473") ? null : _e();
      Ce(e.endpoint, t, { acknowledged: !1 });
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
          : Ce(e.endpoint, t, { acknowledged: !0 });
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
    async function ae(e, t) {
      if (!(await Se())) {
        e != null && (await ke());
        return;
      }
      if (e == null) {
        await re(!1, t, !0);
        return;
      }
      await ie(e);
    }
    async function ie(e) {
      var t = n("cr:27584").getPushPreferences(!1);
      if (t == null) {
        await ke();
        return;
      }
      if (!(await de(e, t)) && !fe(e.endpoint, t)) {
        await ke();
        return;
      }
      (r("WAWebL10N").off("locale_change", Le),
        r("WAWebL10N").on("locale_change", Le),
        Le(),
        await le());
    }
    async function le() {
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
    function se() {
      W || ((W = !0), n("cr:27584").onPushPreferencesInputsChange(ue));
    }
    function ue() {
      q ||
        ((q = !0),
        j(async function () {
          q = !1;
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
              s != null ? await de(s) : _e() != null && z();
              return;
            }
            await ce(s);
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
    async function ce(e) {
      n("cr:27584").shouldSubscribeWithoutBackgroundSync()
        ? await ae(e, H)
        : e != null && ge(e.endpoint) && (await ke());
    }
    async function de(e, t) {
      if ((t === void 0 && (t = _e()), fe(e.endpoint, t))) return ((V = 0), !0);
      Ce(e.endpoint, t, { acknowledged: !1 });
      try {
        var n = await o("WAWebSetPushConfigJob").setPushConfig(
          e,
          o("WAWebPushConfigLocale").getPushConfigLocale(),
          t,
        );
        if ((n == null ? void 0 : n.errorCode) != null)
          return (
            (V = 0),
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
        return (me(e), !1);
      }
      return ((V = 0), Ce(e.endpoint, t, { acknowledged: !0 }), !0);
    }
    function me(e) {
      var t = o("WALogger")
        .WARN(
          S ||
            (S = babelHelpers.taggedTemplateLiteralLoose([
              "[push-notification] push preferences sync failed",
            ])),
        )
        .catching(r("getErrorSafe")(e));
      if (D == null || !pe(e)) {
        ((V = 0), t.sendLogs("push-notification-preferences-sync-failed"));
        return;
      }
      if (!U) {
        if (V >= M) {
          ((V = 0), t.sendLogs("push-notification-preferences-sync-failed"));
          return;
        }
        (V++,
          (U = !0),
          D.once("open_socket_stream_from_bridge", function () {
            ((U = !1), ue());
          }));
      }
    }
    function pe(e) {
      return (
        e instanceof o("WAErrors").Disconnected ||
        (e instanceof Error && N.test(e.message))
      );
    }
    function _e() {
      return n("cr:27584").getPushPreferences(r("gkx")("15473"));
    }
    function fe(e, t) {
      var n = he();
      return n == null
        ? t == null
        : n.acknowledged &&
            n.endpoint === e &&
            n.pushPreferences === (t != null ? t : null);
    }
    function ge(e) {
      var t = he();
      return t != null && t.endpoint === e && t.pushPreferences != null;
    }
    function he() {
      var e;
      return (e = o("WAWebPersistedPrefObject").readPersistedPrefObject(
        O,
        ye,
        "push-notification-acknowledged-preferences-malformed",
        { ignoreCache: !0 },
      )) != null
        ? e
        : o("WAWebPersistedPrefObject").readPersistedPrefObject(
            O,
            ye,
            "push-notification-acknowledged-preferences-malformed",
          );
    }
    function ye(e) {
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
    function Ce(e, t, n) {
      var r = n.acknowledged;
      o("WAWebPersistedPrefObject").writePersistedPrefObject(O, {
        acknowledged: r,
        endpoint: e,
        pushPreferences: t != null ? t : null,
      });
    }
    async function be(e, t) {
      if ((await Se(), !r("gkx")("15473"))) {
        await ve(e);
        return;
      }
      (r("WAWebL10N").off("locale_change", Le),
        r("WAWebL10N").on("locale_change", Le));
      var n = await Re(),
        a = await Le();
      if (!(!n || !a || t !== H))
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
    async function ve(e) {
      (e && (await o("WAWebSetWorkerLocalStorage").setWorkerLocalStorage()),
        n("cr:27584").updateOfflineNotificationL10nStrings(),
        r("WAWebL10N").on("locale_change", function () {
          n("cr:27584").updateOfflineNotificationL10nStrings();
        }));
    }
    async function Se() {
      r("WAWebL10N").off("locale_change", Le);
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
    async function Re() {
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
    async function Le() {
      var e = !1;
      return (
        (B = B.then(async function () {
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
        await B,
        e
      );
    }
    function Ee() {
      return (++H, j(ke));
    }
    async function ke() {
      if (
        (await Se(),
        r("WAWebL10N").off("locale_change", Le),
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
    ((l.SubscribePushManagerUserPrefs = F),
      (l.updatePushManager = z),
      (l.handleOfflineNotifications = ne),
      (l.syncCurrentPushPreferences = ue),
      (l.unsubscribePushManager = Ee));
  },
  98,
);
