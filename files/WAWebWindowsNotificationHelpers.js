__d(
  "WAWebWindowsNotificationHelpers",
  [
    "fbt",
    "WAAbortError",
    "WALogger",
    "WAWebABProps",
    "WAWebBannerContextMenuActions",
    "WAWebChatGetters",
    "WAWebEnvironment",
    "WAWebFrontendMsgGetters",
    "WAWebMsgGetters",
    "WAWebMsgNotificationPreview",
    "WAWebMuteCollection",
    "WAWebMuteUtils",
    "WAWebNotificationHelpers",
    "WAWebWindowsBackgroundRun",
    "WAWebWindowsHybridBridgeFactory",
    "WAWebWindowsHybridBridgeInitiator",
    "WAWebWindowsNotificationSettingsHelpers",
    "WAWebWindowsNotificationToneOption",
    "WAWebWindowsShowNotificationBannerOption",
    "WAWebWindowsUserPrefsNotifications",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d, m, p, _, f, g, h, y, C, b, v, S, R, L, E;
    function k(e) {
      return (
        r("WAWebEnvironment").isWindows &&
        o("WAWebMsgGetters").getIsGroupMsg(e) &&
        o("WAWebNotificationHelpers").isMeUserMentionedOrQuoted(e)
      );
    }
    function I(e, t) {
      var n;
      if (r("WAWebEnvironment").isWindows) {
        var a =
          (n = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebWindowsNotificationHelpers,
          )) == null
            ? void 0
            : n.systemIntegrationsBridge;
        a != null && a.closeMessageNotification(e, t);
      }
    }
    function T() {
      if (!r("WAWebEnvironment").isWindows) return !1;
      var e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
        r("WAWebWindowsHybridBridgeInitiator").WAWebWindowsNotificationHelpers,
      );
      if ((e == null ? void 0 : e.systemIntegrationsBridge) == null) return !1;
      var t = o(
        "WAWebWindowsUserPrefsNotifications",
      ).getNotificationBannerSetting();
      if (
        t ===
        o("WAWebWindowsShowNotificationBannerOption")
          .ShowNotificationBannerOption.Never
      )
        return !1;
      if (
        t ===
        o("WAWebWindowsShowNotificationBannerOption")
          .ShowNotificationBannerOption.OnlyWhenAppIsOpen
      ) {
        var n;
        return (
          ((n = e.nativeAppStateBridge) == null
            ? void 0
            : n.isMinimizedToTray()) === !1
        );
      }
      return !0;
    }
    function D(t) {
      var n;
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[showMessageNotification] start key=",
              "",
            ])),
          t.key,
        ),
        !r("WAWebEnvironment").isWindows)
      ) {
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[showMessageNotification] skip - not Windows",
            ])),
        );
        return;
      }
      var a = t.body,
        i = t.contextMenuItems,
        l = t.footer,
        C = t.icon,
        b = t.isReplyable,
        v = t.key,
        S = t.suppressBanner,
        R = t.tag,
        L = t.title;
      o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "[showMessageNotification] key=",
            " tag=",
            " reply=",
            " suppress=",
            "",
          ])),
        v,
        R != null ? R : "null",
        b,
        S,
      );
      var E = null,
        k = null;
      b &&
        (o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "showMessageNotification: Setting up reply functionality",
            ])),
        ),
        (E = s._(/*BTDS*/ "").toString()),
        (k = s._(/*BTDS*/ "").toString()));
      var I = [];
      (i == null ||
        i.forEach(function (e) {
          I.push([e.content, e.action]);
        }),
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "showMessageNotification: Context menu items count: ",
              "",
            ])),
          I.length,
        ));
      var T = o(
        "WAWebWindowsUserPrefsNotifications",
      ).getNotificationBannerSetting();
      if (
        (o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "showMessageNotification: Banner notification setting: ",
              "",
            ])),
          T,
        ),
        T ===
          o("WAWebWindowsShowNotificationBannerOption")
            .ShowNotificationBannerOption.Never)
      )
        throw (
          o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[showMessageNotification] abort - banner notif disabled",
              ])),
          ),
          new (o("WAAbortError").AbortError)(
            "Notification muted due to show banner notification config",
          )
        );
      var D =
        T ===
        o("WAWebWindowsShowNotificationBannerOption")
          .ShowNotificationBannerOption.OnlyWhenAppIsOpen;
      o("WALogger").LOG(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose([
            "[showMessageNotification] suppressOnClose=",
            "",
          ])),
        D,
      );
      var x =
        (n = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
          r("WAWebWindowsHybridBridgeInitiator")
            .WAWebWindowsNotificationHelpers,
        )) == null
          ? void 0
          : n.systemIntegrationsBridge;
      if (x != null) {
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "[showMessageNotification] using HybridBridge",
            ])),
        );
        try {
          var $ = A(t);
          (x.showMessageNotification(
            v,
            R,
            L,
            a,
            C,
            l,
            I.map(function (e) {
              return e[0];
            }),
            I.map(function (e) {
              return e[1];
            }),
            E,
            k,
            S,
            Number($),
          ),
            o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[showMessageNotification] hybrid bridge notif +",
                ])),
            ));
        } catch (e) {
          throw (
            o("WALogger").ERROR(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "showMessageNotification: Hybrid bridge error: ",
                  "",
                ])),
              e,
            ),
            e
          );
        }
        return;
      }
    }
    function x(e) {
      var t;
      if (!r("WAWebEnvironment").isWindows) {
        o("WALogger").LOG(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "playTone: Skipping playing tone - not Windows environment",
            ])),
        );
        return;
      }
      var n =
        (t = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
          r("WAWebWindowsHybridBridgeInitiator")
            .WAWebWindowsNotificationHelpers,
        )) == null
          ? void 0
          : t.systemIntegrationsBridge;
      if (n == null) {
        o("WALogger").LOG(
          b ||
            (b = babelHelpers.taggedTemplateLiteralLoose([
              "playTone: unsupported bridge for playing tone",
            ])),
        );
        return;
      }
      (o("WALogger").LOG(
        v || (v = babelHelpers.taggedTemplateLiteralLoose(["playTone: ", ""])),
        e,
      ),
        n.playTone(Number(e)));
    }
    function $(e) {
      if (
        !r("WAWebEnvironment").isWindows ||
        !o("WAWebMsgNotificationPreview").shouldShowMsgNotificationPreview(e)
      )
        return !1;
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return t != null && t.canSend;
    }
    function P(e) {
      if (!r("WAWebEnvironment").isWindows) return [];
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      if (t == null) return [];
      var n = [];
      return (
        o("WAWebMuteUtils").canMute(t.mute) &&
          n.push.apply(n, [
            {
              content: s._(/*BTDS*/ "").toString(),
              action: r("WAWebBannerContextMenuActions").MuteChatForEightHours,
            },
            {
              content: s._(/*BTDS*/ "").toString(),
              action: r("WAWebBannerContextMenuActions").MuteChatForOneWeek,
            },
            {
              content: s._(/*BTDS*/ "").toString(),
              action: r("WAWebBannerContextMenuActions").MuteChat,
            },
          ]),
        n.push(N()),
        n
      );
    }
    function N() {
      return o("WAWebWindowsBackgroundRun").isWindowsBackgroundRun()
        ? {
            content: s._(/*BTDS*/ "").toString(),
            action: r("WAWebBannerContextMenuActions").OpenNotificationSettings,
          }
        : {
            content: s._(/*BTDS*/ "").toString(),
            action: r("WAWebBannerContextMenuActions").DisableNotifications,
          };
    }
    async function M() {
      var e;
      o("WALogger").LOG(
        S ||
          (S = babelHelpers.taggedTemplateLiteralLoose([
            "[IsNotificationsEnabledInSystem] checking status",
          ])),
      );
      var t =
        (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
          r("WAWebWindowsHybridBridgeInitiator")
            .WAWebWindowsNotificationHelpers,
        )) == null
          ? void 0
          : e.systemIntegrationsBridge;
      if (t != null) {
        o("WALogger").LOG(
          R ||
            (R = babelHelpers.taggedTemplateLiteralLoose([
              "[IsNotificationsEnabledInSystem] using HybridBridge",
            ])),
        );
        var n = await t.isNotificationEnabledInSystem();
        return (
          o("WALogger").LOG(
            L ||
              (L = babelHelpers.taggedTemplateLiteralLoose([
                "IsNotificationsEnabledInSystem: Result from hybrid bridge: ",
                "",
              ])),
            n,
          ),
          n
        );
      }
      return !1;
    }
    function w() {
      window.open("ms-settings:notifications");
    }
    function A(e) {
      return e.silent === !0
        ? o("WAWebWindowsNotificationToneOption").NotificationToneOption.None
        : F(e.chat, e.key);
    }
    function F(e, t) {
      var n = o("WAWebABProps").getABPropConfigValue(
        "wa_web_enable_granular_notifications",
      );
      if (!n && !o("WAWebMuteCollection").MuteCollection.getGlobalSounds())
        return o("WAWebWindowsNotificationToneOption").NotificationToneOption
          .None;
      if (
        !o(
          "WAWebWindowsNotificationSettingsHelpers",
        ).isCustomNotificationTonesEnabled()
      )
        return o("WAWebWindowsNotificationToneOption").NotificationToneOption
          .Default;
      if (e != null && e.toneId != null) {
        var r = o(
          "WAWebWindowsNotificationToneOption",
        ).NotificationToneOption.cast(e.toneId);
        if (r != null) return r;
        o("WALogger").LOG(
          E ||
            (E = babelHelpers.taggedTemplateLiteralLoose([
              "selectNotificationTone: Invalid toneId: ",
              "",
            ])),
          e.toneId,
        );
      }
      return t.startsWith("status-msg:") || t.startsWith("status-reaction:")
        ? o(
            "WAWebWindowsUserPrefsNotifications",
          ).getNotificationToneStatusSetting()
        : e != null && o("WAWebChatGetters").getIsGroup(e)
          ? o(
              "WAWebWindowsUserPrefsNotifications",
            ).getNotificationToneGroupSetting()
          : o(
              "WAWebWindowsUserPrefsNotifications",
            ).getNotificationToneSetting();
    }
    ((l.shouldIgnoreSquelchForGroupMention = k),
      (l.closeMessageNotification = I),
      (l.canShowMessageNotificationBanner = T),
      (l.showMessageNotification = D),
      (l.playTone = x),
      (l.isReplyable = $),
      (l.getContextMenuItems = P),
      (l.IsNotificationsEnabledInSystem = M),
      (l.OpenSystemNotificationsSettings = w));
  },
  226,
);
