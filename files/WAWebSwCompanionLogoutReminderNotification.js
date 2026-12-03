__d(
  "WAWebSwCompanionLogoutReminderNotification",
  [
    "WAHashStringToNumber",
    "WALogger",
    "WATimeUtils",
    "WAWebNoop",
    "WAWebNotificationWorkerBackend",
    "WAWebPushNotificationsGatingUtils",
    "WAWebSwResources",
    "WAWebWamEnumLogType",
    "WAWebWamWorkerInterface",
    "WAWebWebcMinorEventLogWamEvent",
    "WAWebWorkerStorage",
    "err",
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
      y = "web_companion_logout_reminder",
      C = y + ":",
      b = 2e3,
      v = "companion-logout-reminder-last",
      S = 1,
      R = 20 * o("WATimeUtils").HOUR_MILLISECONDS,
      L = 0,
      E = Promise.resolve();
    function k(t) {
      if (t == null || typeof t != "object") return null;
      var n = t.body,
        r = t.category,
        a = t.title;
      return r !== y
        ? null
        : typeof a != "string" || a === "" || typeof n != "string" || n === ""
          ? (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[PushNotif] companion logout reminder push without title or body",
                ])),
            ),
            null)
          : { title: a, body: n };
    }
    function I() {
      try {
        return r("justknobx")._("7538") === !0;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[PushNotif] companion logout reminder disable knob read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("sw-companion-logout-reminder-disable-knob-read-failed"),
          !1
        );
      }
    }
    function T(e) {
      var t = E.then(function () {
        return D(e);
      });
      return ((E = t.then(r("WAWebNoop"), r("WAWebNoop"))), t);
    }
    async function D(e) {
      var t,
        n = e.body,
        a = e.title;
      if (
        !o(
          "WAWebPushNotificationsGatingUtils",
        ).isNotificationPermissionGranted()
      ) {
        (o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[PushNotif] skipped companion logout reminder, notification permission not granted",
            ])),
        ),
          await q("permission_skipped"));
        return;
      }
      var i = Date.now(),
        l = o("WAHashStringToNumber").hashStringToNumber(
          a +
            `
` +
            n,
        ),
        s = $(await P(), l, i),
        p = await B();
      if (
        s != null &&
        o("WAWebNotificationWorkerBackend").canSkipNotificationWhileOneIsUp() &&
        p.some(function (e) {
          return e.tag === s.tag;
        })
      ) {
        (o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[PushNotif] kept companion logout reminder ",
              " for a duplicate",
            ])),
          s.tag,
        ),
          await q("duplicate_kept"));
        return;
      }
      var _ = (t = s == null ? void 0 : s.tag) != null ? t : x(i);
      try {
        await self.registration.showNotification(a, {
          body: n,
          icon: r("WAWebSwResources").wa_default_notification_icon,
          tag: _,
          data: { type: y },
          silent: s != null,
        });
      } catch (e) {
        (o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[PushNotif] failed to show companion logout reminder",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("sw-companion-logout-reminder-show-failed"),
          await q("show_failed"));
        return;
      }
      (o("WALogger").LOG(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "[PushNotif] showed companion logout reminder ",
            "",
          ])),
        _,
      ),
        await M({ v: S, textHash: l, shownAt: i, tag: _ }),
        await W(
          p.filter(function (e) {
            return e.tag !== _;
          }),
        ),
        await q(s == null ? "shown" : "duplicate_replaced"));
    }
    function x(e) {
      return (L++, "" + C + e.toString(36) + "." + L.toString(36));
    }
    function $(e, t, n) {
      if (e == null || e.textHash !== t) return null;
      var r = n - e.shownAt;
      return r >= 0 && r < R ? e : null;
    }
    async function P() {
      try {
        await o("WAWebWorkerStorage").initialize();
        var e = await o("WAWebWorkerStorage").getLocalStorageTable().get(v);
        return e == null ? null : N(e.value);
      } catch (e) {
        return (w(e), null);
      }
    }
    function N(e) {
      var t = JSON.parse(e),
        n = t != null && typeof t == "object" ? t : {},
        o = n.shownAt,
        a = n.tag,
        i = n.textHash,
        l = n.v;
      if (
        l === S &&
        typeof i == "number" &&
        typeof o == "number" &&
        typeof a == "string"
      )
        return { v: S, textHash: i, shownAt: o, tag: a };
      throw r("err")("unreadable companion logout reminder record");
    }
    async function M(e) {
      try {
        (await o("WAWebWorkerStorage").initialize(),
          await o("WAWebWorkerStorage")
            .getLocalStorageTable()
            .bulkCreateOrReplace([{ key: v, value: JSON.stringify(e) }]));
      } catch (e) {
        w(e);
      }
    }
    function w(e) {
      o("WALogger")
        .WARN(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "[PushNotif] companion logout reminder record failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("sw-companion-logout-reminder-record-failed", {
          sampling: 0.01,
        });
    }
    function A(e) {
      return O(e, "clicked");
    }
    function F(e) {
      return O(e, "dismissed");
    }
    async function O(e, t) {
      var n = e.data;
      n == null || typeof n != "object" || n.type !== y || (await q(t));
    }
    async function B() {
      try {
        var e = await self.registration.getNotifications();
        return e.filter(function (e) {
          return e.tag.startsWith(C);
        });
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[PushNotif] failed to close older companion logout reminders",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("sw-companion-logout-reminder-close-failed"),
          []
        );
      }
    }
    async function W(e) {
      e.length !== 0 &&
        (o("WAWebNotificationWorkerBackend").closingCanHideNewNotification() &&
          (await new Promise(function (e) {
            return self.setTimeout(e, b);
          })),
        e.forEach(function (e) {
          return e.close();
        }),
        o("WALogger").LOG(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "[PushNotif] closed ",
              " older companion logout reminders",
            ])),
          e.length,
        ));
    }
    async function q(e) {
      if (U())
        try {
          await o("WAWebWamWorkerInterface").commit(
            new (o("WAWebWebcMinorEventLogWamEvent").WebcMinorEventLogWamEvent)(
              {
                logType: o("WAWebWamEnumLogType").LOG_TYPE.COUNTING_STAT,
                logReason: "sw-companion-logout-reminder",
                logContext: e,
                logCount: 1,
              },
            ),
          );
        } catch (e) {
          o("WALogger")
            .WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[PushNotif] companion logout reminder outcome not logged",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        }
    }
    function U() {
      try {
        return r("justknobx")._("7828") === !0;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[PushNotif] companion logout reminder logging knob read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    ((l.COMPANION_LOGOUT_REMINDER_TYPE = y),
      (l.parseCompanionLogoutReminderPushPayload = k),
      (l.isCompanionLogoutReminderDisabled = I),
      (l.showCompanionLogoutReminderNotification = T),
      (l.logCompanionLogoutReminderClick = A),
      (l.logCompanionLogoutReminderDismiss = F));
  },
  98,
);
