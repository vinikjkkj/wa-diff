__d(
  "WAWebSwNotificationClickHandler",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBoolFunc",
    "WAWebCallNotificationActions",
    "WAWebCompanionLogoutReminderOpenSource",
    "WAWebModelStorage",
    "WAWebNotificationWorkerBackend",
    "WAWebSWBusActions",
    "WAWebSwCallNotificationTag",
    "WAWebSwCompanionLogoutReminderNotification",
    "WAWebSwFeature",
    "WAWebSwNotificationClick",
    "WAWebSwWindowClients",
    "WAWebUA",
    "WAWebUserPrefsGeneral",
    "WAWebVoipClosedTabCallRings",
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
      g = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.matchNotificationClick = o("WAWebBoolFunc").returnTrue),
            (t.onNotificationClick = function (e) {
              var t = e.action,
                n = L(e.notification),
                r = C(e.notification),
                a = h(e.notification);
              e.notification.close();
              var i = T();
              if (
                (e.waitUntil(i),
                n != null &&
                  (t === o("WAWebCallNotificationActions").ACCEPT_CALL_ACTION ||
                    t ===
                      o("WAWebCallNotificationActions").DECLINE_CALL_ACTION))
              ) {
                e.waitUntil(v(t, n, r, i));
                return;
              }
              e.waitUntil(
                Promise.all([
                  R(t, r, i, b(e.notification)),
                  a != null ? y(a, "clicked") : null,
                  o(
                    "WAWebSwCompanionLogoutReminderNotification",
                  ).logCompanionLogoutReminderClick(e.notification),
                ]),
              );
            }),
            (t.matchNotificationClose = o("WAWebBoolFunc").returnTrue),
            (t.onNotificationClose = function (e) {
              e.waitUntil(T());
              var t = C(e.notification);
              t != null && e.waitUntil(S(t, !0));
              var n = h(e.notification);
              (n != null && e.waitUntil(y(n, "dismissed")),
                e.waitUntil(
                  o(
                    "WAWebSwCompanionLogoutReminderNotification",
                  ).logCompanionLogoutReminderDismiss(e.notification),
                ),
                t == null && n == null && e.waitUntil(I()));
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAWebSwFeature").SWFeature);
    function h(e) {
      var t = e.tag;
      return C(e) != null ||
        typeof t != "string" ||
        !t.startsWith(
          o("WAWebSwCallNotificationTag").CALL_NOTIFICATION_TAG_PREFIX,
        )
        ? null
        : t.slice(
            o("WAWebSwCallNotificationTag").CALL_NOTIFICATION_TAG_PREFIX.length,
          ) || null;
    }
    async function y(t, n) {
      var a = await o("WAWebSwWindowClients").broadcastToClaimant(
          r("WAWebSWBusActions").CALL_NOTIFICATION_INTERACTION,
          { callId: t, interaction: n },
        ),
        i = a.claimant;
      if (i == null)
        try {
          await o("WAWebVoipClosedTabCallRings").recordClosedTabCallRingOutcome(
            t,
            n,
          );
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sw] failed to settle a closed tab call ring: ",
                  "",
                ])),
              t,
            )
            .sendLogs("sw-closed-tab-call-ring-settle-failed");
        }
    }
    function C(e) {
      var t,
        n = (t = e.data) == null ? void 0 : t.notificationBannerKey;
      return typeof n == "string" ? n : null;
    }
    function b(e) {
      var t;
      return ((t = e.data) == null ? void 0 : t.type) ===
        o("WAWebSwCompanionLogoutReminderNotification")
          .COMPANION_LOGOUT_REMINDER_TYPE
        ? o("WAWebCompanionLogoutReminderOpenSource")
            .COMPANION_LOGOUT_REMINDER_OPEN_SOURCE
        : null;
    }
    async function v(e, t, n, r) {
      var o = await E(e, t, r);
      o || n == null || (await S(n));
    }
    async function S(e, t) {
      t === void 0 && (t = !1);
      var n = await o("WAWebSwWindowClients").broadcastToClaimant(
          r("WAWebSWBusActions").NOTIFICATION_BANNER_CLOSED,
          { bannerKey: e, isUserClose: t },
        ),
        a = n.claimant;
      a == null &&
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[sw] no client handled the close for banner ",
                "",
              ])),
            e,
          )
          .sendLogs("sw-notification-banner-close-unhandled");
    }
    async function R(e, t, n, a) {
      var i = await o("WAWebSwNotificationClick").getNotificationClickConfig(),
        l =
          t != null
            ? (
                await o("WAWebSwWindowClients").broadcastToClaimant(
                  r("WAWebSWBusActions").NOTIFICATION_BANNER_CLICKED,
                  { bannerKey: t },
                  i.raiseOpenTab,
                )
              ).claimant
            : null;
      if (l == null) {
        await k(e, i, n, a);
        return;
      }
      try {
        var s = await l.focus();
        await o("WAWebSwNotificationClick").logNotificationClickOutcome(
          i,
          x(s.focused, "claimed_tab_focused"),
        );
      } catch (e) {
        (o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[sw] focus denied forwarding notification banner click: ",
              "",
            ])),
          e,
        ),
          await o("WAWebSwNotificationClick").logNotificationClickOutcome(
            i,
            "claimed_tab_focus_failed",
          ));
      }
    }
    function L(e) {
      var t,
        n = (t = e.data) == null ? void 0 : t.callId;
      return typeof n == "string" ? n : null;
    }
    async function E(e, t, n) {
      var a = e === o("WAWebCallNotificationActions").ACCEPT_CALL_ACTION,
        i = await o("WAWebSwWindowClients").broadcastToClaimant(
          a
            ? r("WAWebSWBusActions").ACCEPT_CALL_FROM_NOTIFICATION
            : r("WAWebSWBusActions").DECLINE_CALL_FROM_NOTIFICATION,
          { callId: t },
        ),
        l = i.claimant,
        s = i.clients;
      if (s.length === 0)
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[sw] ",
                " from notification with no open client, call ",
                "",
              ])),
            e,
            t,
          ),
          a && (await n, await self.clients.openWindow(self.location.origin)),
          !1
        );
      if (
        (l == null &&
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[sw] no client handled ",
                  " for call ",
                  "",
                ])),
              e,
              t,
            )
            .sendLogs("sw-call-notification-action-unhandled"),
        !a)
      )
        return l != null;
      try {
        await (l != null ? l : s[0]).focus();
      } catch (t) {
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[sw] focus denied handling call notification action ",
              ": ",
              "",
            ])),
          e,
          t,
        );
      }
      return l != null;
    }
    async function k(e, t, n, r) {
      var a = await o("WAWebSwWindowClients").findWindowClient(t.raiseOpenTab);
      if (a != null) {
        var i,
          l = I(t.raiseOpenTab, r);
        try {
          i = (await a.focus()).focused;
        } catch (e) {
          throw (
            await o("WAWebSwNotificationClick").logNotificationClickOutcome(
              t,
              "existing_tab_focus_failed",
            ),
            e
          );
        } finally {
          await l;
        }
        await o("WAWebSwNotificationClick").logNotificationClickOutcome(
          t,
          x(
            i,
            o("WAWebSwWindowClients").isMainAppWindow(a)
              ? "existing_tab_focused"
              : "other_window_focused",
          ),
        );
        return;
      }
      try {
        (await o("WAWebModelStorage").initialize(), await $());
      } catch (e) {
        o("WALogger")
          .ERROR(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "Failed to log offline notification click engagement, error: ",
                "",
              ])),
            e,
          )
          .sendLogs("log-offline-notifications-click-failed");
      }
      var s = self.location.origin;
      (r ===
      o("WAWebCompanionLogoutReminderOpenSource")
        .COMPANION_LOGOUT_REMINDER_OPEN_SOURCE
        ? (s +=
            "/?" +
            o("WAWebCompanionLogoutReminderOpenSource")
              .COMPANION_LOGOUT_REMINDER_OPEN_PARAM +
            "=1")
        : e ===
            o("WAWebNotificationWorkerBackend")
              .OPEN_NOTIFICATIONS_SETTING_ACTION &&
          o("WAWebUA").UA.os !== o("WAWebUA").OS_TYPE.WINDOWS &&
          (s += "/?ns=1"),
        await n,
        await D(s, t));
    }
    async function I(e, t) {
      try {
        await o("WAWebSwWindowClients").broadcastToClaimant(
          r("WAWebSWBusActions").NOTIFICATION_INTERACTION,
          t != null ? { source: t } : null,
          e,
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[sw] could not report a notification interaction to open tabs",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("sw-report-notification-interaction-failed");
      }
    }
    async function T() {
      try {
        (await o("WAWebModelStorage").initialize(),
          await o("WAWebUserPrefsGeneral").setWorkerNotificationInteractionTime(
            o("WATimeUtils").unixTimeWithoutClockSkewCorrection(),
          ));
      } catch (e) {
        o("WALogger")
          .ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[sw] failed to save a notification interaction",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("sw-save-notification-interaction-failed");
      }
    }
    async function D(e, t) {
      var n = t.loggingEnabled
        ? await o("WAWebSwWindowClients").hasOpenAppWindow()
        : null;
      try {
        var r = await self.clients.openWindow(e);
        await o("WAWebSwNotificationClick").logNotificationClickOutcome(
          t,
          r == null
            ? "open_returned_no_window"
            : n === !0
              ? "opened_with_existing_app"
              : n === !1
                ? "opened_without_existing_app"
                : n === null
                  ? "opened_existing_app_unknown"
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          n,
                      );
                    })(),
        );
      } catch (e) {
        throw (
          await o("WAWebSwNotificationClick").logNotificationClickOutcome(
            t,
            "open_failed",
          ),
          e
        );
      }
    }
    function x(e, t) {
      return e ? t : "focus_resolved_unfocused";
    }
    async function $() {
      var e,
        t,
        n = await o("WAWebUserPrefsGeneral").getOfflineNotificationEngagement();
      o("WAWebUserPrefsGeneral").setOfflineNotificationContentEngagement({
        totalNotifShown:
          (e = n == null ? void 0 : n.totalNotifShown) != null ? e : 0,
        totalNotifTapToOpen:
          ((t = n == null ? void 0 : n.totalNotifTapToOpen) != null ? t : 0) +
          1,
      });
    }
    l.default = g;
  },
  98,
);
