__d(
  "WAWebSubscribePushManagerAction",
  [
    "$InternalEnum",
    "WABase64",
    "WAErrors",
    "WALogger",
    "WAWebDbErrors",
    "WAWebGetPushServerSettingsJob",
    "WAWebL10N",
    "WAWebNoop",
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
      L = (e = n("cr:37437")) != null ? e : {},
      E = L.Cmd,
      k = /^(?:Disconnected|Offline)\b|before startComms/,
      I = 2,
      T = n("$InternalEnum").Mirrored(["AcknowledgedPushPreferences"]),
      D = T.AcknowledgedPushPreferences,
      x = Promise.resolve(),
      $ = !1,
      P = !1,
      N = !1,
      M = 0,
      w = 0,
      A = Promise.resolve();
    function F() {
      if (
        o(
          "WAWebPushNotificationsGatingUtils",
        ).canSupportOfflineNotifications() &&
        "serviceWorker" in navigator
      ) {
        Q();
        var e = ++w;
        return O(function () {
          return B(e);
        });
      }
    }
    function O(e) {
      var t = A.then(
        function () {
          return e();
        },
        function () {
          return e();
        },
      );
      return ((A = t.then(r("WAWebNoop"), r("WAWebNoop"))), t);
    }
    async function B(e) {
      var t,
        r = n("cr:27584").isOfflineNotificationsEnabled(),
        o =
          (t = await n("cr:27584").shouldSubscribePushManager(r)) != null
            ? t
            : !1,
        a = !o && n("cr:27584").shouldSubscribeWithoutBackgroundSync(),
        i = await W();
      if (i != null) {
        var l = i.pushSubscription;
        await q(r, o, a, l, e);
      }
    }
    async function W() {
      var e,
        t,
        n = await ((e = window.navigator.serviceWorker) == null
          ? void 0
          : e.ready);
      if (n == null)
        return (
          await ue(),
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
          await ue(),
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] failed to get push manager",
              ])),
          ),
          null
        );
      var i = window.location.origin + window.location.pathname;
      if (n.scope !== i) return (await ue(), null);
      try {
        return { pushSubscription: await a };
      } catch (e) {
        return (
          await ue(),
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
    async function q(e, t, n, o, a) {
      if (U(e, t, o)) await le(!1, a);
      else if ((await ue(), r("WAWebL10N").off("locale_change", de), t))
        await H(e, a);
      else if (n) {
        await z(o, a);
        return;
      } else o != null && (await pe());
      o != null && t && (await J(o));
    }
    function U(e, t, n) {
      var r;
      return (
        e &&
        t &&
        ((r = window.Notification) == null ? void 0 : r.permission) ===
          "granted" &&
        n != null
      );
    }
    function V(e) {
      if (n("cr:27584").shouldSubscribeWithoutBackgroundSync()) {
        (e || n("cr:27584").preventBackgroundSyncAutoEnable(), F());
        return;
      }
      var t = ++w;
      O(async function () {
        e ? await H(!0, t) : await pe();
      });
    }
    async function H(e, t, n) {
      n === void 0 && (n = !1);
      var a = await ue();
      if (
        (r("WAWebL10N").off("locale_change", de),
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
          var u = await s.pushManager.getSubscription();
          if (u != null) return;
          var c = await o(
            "WAWebGetPushServerSettingsJob",
          ).getPushServerSettings();
          if (c.errorCode != null) {
            o("WALogger").WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] subscribe failed: settings err ",
                  "",
                ])),
              c.errorCode,
            );
            return;
          }
          var p = new Uint8Array(o("WABase64").decodeB64UrlSafe(String(c))),
            _ = { userVisibleOnly: !0, applicationServerKey: p },
            f = await s.pushManager.subscribe(_);
          if (n) {
            await j(f);
            return;
          }
          (await G(f),
            e &&
            ((l = window.Notification) == null ? void 0 : l.permission) ===
              "granted"
              ? await le(!0, t)
              : await se(!0),
            await J(f));
        } catch (e) {
          o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] subscribe failed: ",
                "",
              ])),
            e,
          );
        }
    }
    async function G(e) {
      var t = r("gkx")("15473") ? null : te();
      ie(e.endpoint, t, { acknowledged: !1 });
      try {
        var n = o("WAWebPushConfigLocale").getPushConfigLocale(),
          a = await (t == null
            ? o("WAWebSetPushConfigJob").setPushConfig(e, n)
            : o("WAWebSetPushConfigJob").setPushConfig(e, n, t));
        (a == null ? void 0 : a.errorCode) != null
          ? o("WALogger").WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] subscribe failed: server err ",
                  "",
                ])),
              a.errorText,
            )
          : ie(e.endpoint, t, { acknowledged: !0 });
      } catch (e) {
        o("WALogger").WARN(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[push-notification] subscribe config failed: ",
              "",
            ])),
          e,
        );
      }
    }
    async function z(e, t) {
      if (!(await ue())) {
        e != null && (await pe());
        return;
      }
      if (e == null) {
        await H(!1, t, !0);
        return;
      }
      await j(e);
    }
    async function j(e) {
      var t = n("cr:27584").getPushPreferences(!1);
      if (t == null) {
        await pe();
        return;
      }
      if (!(await J(e, t)) && !ne(e.endpoint, t)) {
        await pe();
        return;
      }
      (r("WAWebL10N").off("locale_change", de),
        r("WAWebL10N").on("locale_change", de),
        de(),
        await K());
    }
    async function K() {
      try {
        await o(
          "WAWebSetWorkerLocalStorage",
        ).setWorkerLocalStorageForOfflineResume();
      } catch (e) {
        e instanceof o("WAWebDbErrors").DbOnLogoutAbort ||
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] failed to store worker identity for a subscription without Background Sync",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("push-notification-no-sync-worker-identity-failed");
      }
    }
    function Q() {
      $ || (($ = !0), n("cr:27584").onPushPreferencesInputsChange(X));
    }
    function X() {
      P ||
        ((P = !0),
        O(async function () {
          P = !1;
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
              s != null ? await J(s) : te() != null && F();
              return;
            }
            await Y(s);
          } catch (e) {
            o("WALogger")
              .WARN(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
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
    async function Y(e) {
      n("cr:27584").shouldSubscribeWithoutBackgroundSync()
        ? await z(e, w)
        : e != null && re(e.endpoint) && (await pe());
    }
    async function J(e, t) {
      if ((t === void 0 && (t = te()), ne(e.endpoint, t))) return ((M = 0), !0);
      ie(e.endpoint, t, { acknowledged: !1 });
      try {
        var n = await o("WAWebSetPushConfigJob").setPushConfig(
          e,
          o("WAWebPushConfigLocale").getPushConfigLocale(),
          t,
        );
        if ((n == null ? void 0 : n.errorCode) != null)
          return (
            (M = 0),
            o("WALogger")
              .WARN(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] push preferences sync failed: server err ",
                    "",
                  ])),
                n.errorText,
              )
              .sendLogs("push-notification-preferences-sync-rejected"),
            !1
          );
      } catch (e) {
        return (Z(e), !1);
      }
      return ((M = 0), ie(e.endpoint, t, { acknowledged: !0 }), !0);
    }
    function Z(e) {
      var t = o("WALogger")
        .WARN(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "[push-notification] push preferences sync failed",
            ])),
        )
        .catching(r("getErrorSafe")(e));
      if (E == null || !ee(e)) {
        ((M = 0), t.sendLogs("push-notification-preferences-sync-failed"));
        return;
      }
      if (!N) {
        if (M >= I) {
          ((M = 0), t.sendLogs("push-notification-preferences-sync-failed"));
          return;
        }
        (M++,
          (N = !0),
          E.once("open_socket_stream_from_bridge", function () {
            ((N = !1), X());
          }));
      }
    }
    function ee(e) {
      return (
        e instanceof o("WAErrors").Disconnected ||
        (e instanceof Error && k.test(e.message))
      );
    }
    function te() {
      return n("cr:27584").getPushPreferences(r("gkx")("15473"));
    }
    function ne(e, t) {
      var n = oe();
      return n == null
        ? t == null
        : n.acknowledged &&
            n.endpoint === e &&
            n.pushPreferences === (t != null ? t : null);
    }
    function re(e) {
      var t = oe();
      return t != null && t.endpoint === e && t.pushPreferences != null;
    }
    function oe() {
      var e;
      return (e = o("WAWebPersistedPrefObject").readPersistedPrefObject(
        D,
        ae,
        "push-notification-acknowledged-preferences-malformed",
        { ignoreCache: !0 },
      )) != null
        ? e
        : o("WAWebPersistedPrefObject").readPersistedPrefObject(
            D,
            ae,
            "push-notification-acknowledged-preferences-malformed",
          );
    }
    function ae(e) {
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
    function ie(e, t, n) {
      var r = n.acknowledged;
      o("WAWebPersistedPrefObject").writePersistedPrefObject(D, {
        acknowledged: r,
        endpoint: e,
        pushPreferences: t != null ? t : null,
      });
    }
    async function le(e, t) {
      if ((await ue(), !r("gkx")("15473"))) {
        await se(e);
        return;
      }
      (r("WAWebL10N").off("locale_change", de),
        r("WAWebL10N").on("locale_change", de));
      var n = await ce(),
        a = await de();
      if (!(!n || !a || t !== w))
        try {
          await o(
            "WAWebSetWorkerLocalStorage",
          ).setWorkerLocalStorageForOfflineResume(!0);
        } catch (e) {
          e instanceof o("WAWebDbErrors").DbOnLogoutAbort ||
            o("WALogger")
              .WARN(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] failed to store offline resume treatment",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs(
                "push-notification-offline-resume-treatment-write-failed",
              );
        }
    }
    async function se(e) {
      (e && (await o("WAWebSetWorkerLocalStorage").setWorkerLocalStorage()),
        n("cr:27584").updateOfflineNotificationL10nStrings(),
        r("WAWebL10N").on("locale_change", function () {
          n("cr:27584").updateOfflineNotificationL10nStrings();
        }));
    }
    async function ue() {
      r("WAWebL10N").off("locale_change", de);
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
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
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
    async function ce() {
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
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] failed to refresh worker storage",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("push-notification-worker-storage-refresh-failed"),
          !1
        );
      }
    }
    async function de() {
      var e = !1;
      return (
        (x = x.then(async function () {
          try {
            (await n(
              "cr:27584",
            ).updateOfflineNotificationL10nStringsForOfflineResume(),
              (e = !0));
          } catch (e) {
            e instanceof o("WAWebDbErrors").DbOnLogoutAbort ||
              o("WALogger")
                .WARN(
                  S ||
                    (S = babelHelpers.taggedTemplateLiteralLoose([
                      "[push-notification] failed to refresh notification l10n",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("push-notification-l10n-refresh-failed");
          }
        })),
        await x,
        e
      );
    }
    function me() {
      return (++w, O(pe));
    }
    async function pe() {
      if (
        (await ue(),
        r("WAWebL10N").off("locale_change", de),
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
            R ||
              (R = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] unsubscribe failed: ",
                "",
              ])),
            e,
          ),
          !1
        );
      }
    }
    ((l.SubscribePushManagerUserPrefs = T),
      (l.updatePushManager = F),
      (l.handleOfflineNotifications = V),
      (l.syncCurrentPushPreferences = X),
      (l.unsubscribePushManager = me));
  },
  98,
);
