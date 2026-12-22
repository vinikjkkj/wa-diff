__d(
  "WAWebBaseNotificationBanner",
  [
    "WALogger",
    "WAResolvable",
    "WATypeUtils",
    "WAWebBannerContextMenuActions",
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebChatMessageSearch",
    "WAWebCmd",
    "WAWebComposeBoxActions",
    "WAWebDrawerManager",
    "WAWebEnvironment",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupType",
    "WAWebL10N",
    "WAWebModalManager",
    "WAWebMsgCollection",
    "WAWebMsgType",
    "WAWebMuteCollection",
    "WAWebMuteExpirations",
    "WAWebNewsletterCollection",
    "WAWebNoop",
    "WAWebOpenLastActiveChatAction",
    "WAWebRecordNotificationInteraction",
    "WAWebSendTextMsgChatAction",
    "WAWebSwNotificationBannerRegistry",
    "WAWebUpdateUnreadChatAction",
    "WAWebUserPrefsGeneral",
    "cr:3133",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
        "actions",
        "contextMenuItems",
        "footer",
        "isReplyable",
        "notification",
        "renotify",
        "showViaServiceWorker",
        "silent",
        "suppressBanner",
        "title",
      ],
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
      y = (s = n("cr:3133")) != null ? s : {},
      C = y.closeMessageNotification,
      b = y.showMessageNotification,
      v = (function () {
        function t(e) {
          var t = this,
            n,
            a = e.key,
            i = e.msgId,
            l = e.options,
            s = e.tag,
            c = e.wid;
          ((this.$4 = !1),
            (this.isReplyable = !1),
            (this.$5 = null),
            (this.$6 = null),
            (this.close = function () {
              ((t.$4 = !0),
                t
                  .$8()
                  .then(function () {
                    (t.notification &&
                      o("WATypeUtils").isFunction(t.notification.close) &&
                      t.notification.close(),
                      t.$5 != null && (t.$9(), t.$10()),
                      C == null || C(t.key, t.tag));
                  })
                  .catch(r("WAWebNoop")));
            }),
            (this.$10 = function () {
              (t.waitingPromise.resolver(),
                window.removeEventListener("beforeunload", t.close),
                o(
                  "WAWebSwNotificationBannerRegistry",
                ).unregisterSwNotificationBanner(t.$5),
                (t.$5 = null));
              var e = t.notification;
              (e &&
                (e.removeEventListener("click", t.$11),
                e.removeEventListener("close", t.$12),
                e.removeEventListener("close", t.$10)),
                t.msg && t.msg.off("change:type", t.$13));
            }),
            (this.$11 = function () {
              (o(
                "WAWebRecordNotificationInteraction",
              ).recordNotificationInteraction(),
                t.$1 == null || t.$1(),
                window.focus());
              var e = t.chat,
                n = t.msg,
                a = t.doNotOpenChat == null ? !1 : t.doNotOpenChat;
              if (e) {
                if (!a) {
                  var i,
                    l =
                      n && (t.alwaysHighlightMsg || n !== e.msgs.last())
                        ? o("WAWebChatMessageSearch").getSearchContext({
                            chat: e,
                            msgKey: n.id,
                          })
                        : void 0;
                  if (
                    o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(
                      e.groupMetadata,
                    ) ===
                      o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP &&
                    (i = e.groupMetadata) != null &&
                    i.parentGroup &&
                    n != null &&
                    (n.subtype ===
                      o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_PROMOTE ||
                      n.subtype ===
                        o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE)
                  ) {
                    var s;
                    o("WAWebCmd").Cmd.openCommunityHome(
                      (s = e.groupMetadata) == null ? void 0 : s.parentGroup,
                    );
                  } else {
                    (o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
                      o(
                        "WAWebOpenLastActiveChatAction",
                      ).cancelPendingLastActiveChatRestore());
                    var u =
                      !r("WAWebEnvironment").isWindows || t.alwaysHighlightMsg
                        ? o("WAWebCmd").Cmd.openChatAt({
                            chat: e,
                            msgContext: l,
                            chatEntryPoint: o("WAWebChatEntryPoint")
                              .ChatEntryPoint.Notification,
                            fromSystemNotification: !0,
                            skipSurfaceInterceptor: !0,
                          })
                        : o("WAWebCmd").Cmd.openChatFromUnread({
                            chat: e,
                            chatEntryPoint: o("WAWebChatEntryPoint")
                              .ChatEntryPoint.Notification,
                            fromSystemNotification: !0,
                            skipSurfaceInterceptor: !0,
                          });
                    u.then(function (t) {
                      t &&
                        o("WAWebComposeBoxActions").ComposeBoxActions.focus(e);
                    });
                  }
                }
                (o("WAWebModalManager").ModalManager.closeMedia(),
                  t.increaseNotificationEngagement({ isClick: !0 }),
                  t.close());
              }
            }),
            (this.$13 = function () {
              !t.msg ||
                t.msg.type !== o("WAWebMsgType").MSG_TYPE.REVOKED ||
                t.close();
            }),
            (this.$16 = function (e) {
              (e && t.$12(), t.$10());
            }),
            (this.$12 = function () {
              t.$4 || t.$2 == null || t.$2();
            }),
            (this.msg =
              i != null ? o("WAWebMsgCollection").MsgCollection.get(i) : null),
            (this.chat =
              (n = o("WAWebChatCollection").ChatCollection.get(c)) != null
                ? n
                : r("WAWebNewsletterCollection").get(c)),
            (this.tag = s),
            (this.key = a),
            (this.$1 = l.onClick),
            (this.$2 = l.onDismiss),
            (this.$3 = l.onError),
            (this.alwaysHighlightMsg = l.alwaysHighlightMsg === !0),
            (this.canBlock = l.canBlock),
            (this.doNotOpenChat = l.doNotOpenChat),
            (this.isReplyable = l.isReplyable));
          var d = new (o("WAResolvable").Resolvable)();
          this.waitingPromise = {
            resolver: function (t) {
              return d.resolve(t);
            },
            promise: d.promise,
          };
          try {
            this.$7(a, s, l);
          } catch (e) {
            var m,
              p = r("getErrorSafe")(e);
            (o("WALogger")
              .LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to create notification",
                  ])),
              )
              .catching(p),
              (m = this.$3) == null || m.call(this),
              this.waitingPromise.resolver());
          }
        }
        var n = t.prototype;
        return (
          (n.$8 = function () {
            return Promise.resolve();
          }),
          (n.waitForClose = function () {
            return this.waitingPromise.promise;
          }),
          (n.detach = function () {
            this.$10();
          }),
          (n.click = function () {
            this.$11();
          }),
          (n.quickReply = async function (t) {
            var e = this.chat;
            (e &&
              e.isReadOnly !== !0 &&
              this.isReplyable &&
              (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "quickReply inside WAWebBaseNotificationBanner",
                  ])),
              ),
              await o("WAWebSendTextMsgChatAction").sendTextMsgToChat(e, t),
              await o("WAWebUpdateUnreadChatAction")
                .sendSeen({ chat: e, afterAvailable: !1 })
                .catch(function (e) {
                  o("WALogger").WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "quickReply: sendSeen failed: ",
                        "",
                      ])),
                    String(e),
                  );
                })),
              this.$10());
          }),
          (n.$7 = function (n, o, a) {
            var t = a.actions,
              i = a.contextMenuItems,
              l = a.footer,
              s = a.isReplyable,
              u = a.notification,
              c = a.renotify,
              d = a.showViaServiceWorker,
              m = a.silent,
              p = a.suppressBanner,
              _ = a.title,
              f = babelHelpers.objectWithoutPropertiesLoose(a, e);
            f.body && f.body.charCodeAt(0) >= 128 && (f.body = " " + f.body);
            var g = babelHelpers.extends(
              {
                tag: o,
                renotify: c != null ? c : !!o,
                dir: "auto",
                lang: r("WAWebL10N").getNormalizedLocale(),
                silent: !0,
              },
              f,
            );
            if (b)
              b({
                key: n,
                tag: o,
                title: _,
                body: g.body,
                icon: g.icon,
                footer: l,
                contextMenuItems: i,
                isReplyable: s,
                suppressBanner: p,
                silent: m,
                chat: this.chat,
              });
            else if (d === !0)
              this.$14(babelHelpers.extends({}, g, { actions: t }), _);
            else if (u != null) this.$15(u, _, g);
            else throw r("err")("Notifications API is unavailable");
            (this.msg && this.msg.on("change:type", this.$13),
              window.addEventListener("beforeunload", this.close),
              this.increaseNotificationEngagement({ isShow: !0 }));
          }),
          (n.$15 = function (t, n, r) {
            var e,
              a = this,
              i,
              l,
              s,
              u;
            ((this.notification = new t(n, r)),
              (e = this.notification) == null ||
                e.addEventListener("error", function (e) {
                  (o("WALogger").LOG(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "native notification error",
                      ])),
                  ),
                    a.$3 == null || a.$3());
                }),
              (i = this.notification) == null ||
                i.addEventListener("close", function (e) {
                  o("WALogger").LOG(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "native notification close",
                      ])),
                  );
                }),
              (l = this.notification) == null ||
                l.addEventListener("click", this.$11),
              (s = this.notification) == null ||
                s.addEventListener("close", this.$12),
              (u = this.notification) == null ||
                u.addEventListener("close", this.$10));
          }),
          (n.$14 = function (t, n) {
            var e = this,
              a = o(
                "WAWebSwNotificationBannerRegistry",
              ).registerSwNotificationBanner({
                onClick: this.$11,
                onClose: this.$16,
              });
            this.$5 = a;
            var i = this.$17(a, t, n);
            ((this.$6 = i),
              i.catch(function (t) {
                (o("WALogger")
                  .ERROR(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
                        "service worker notification failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("sw-show-notification-failed"),
                  e.$3 == null || e.$3(),
                  e.$10());
              }));
          }),
          (n.$17 = async function (t, n, r) {
            var e,
              a = await ((e = navigator.serviceWorker) == null
                ? void 0
                : e.ready);
            if ((a == null ? void 0 : a.showNotification) == null) {
              (o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "no service worker available to show notification",
                  ])),
              ),
                this.$10());
              return;
            }
            await a.showNotification(
              r,
              babelHelpers.extends({}, n, {
                data: babelHelpers.extends({}, n.data, {
                  notificationBannerKey: t,
                }),
              }),
            );
          }),
          (n.$9 = function () {
            var e = this.$5,
              t = this.tag;
            Promise.resolve(this.$6)
              .catch(r("WAWebNoop"))
              .then(function () {
                var e;
                return (e = navigator.serviceWorker) == null ? void 0 : e.ready;
              })
              .then(function (e) {
                return e == null || e.getNotifications == null
                  ? void 0
                  : e.getNotifications(t != null ? { tag: t } : void 0);
              })
              .then(function (t) {
                t == null ||
                  t
                    .filter(function (t) {
                      var n;
                      return (
                        ((n = t.data) == null
                          ? void 0
                          : n.notificationBannerKey) === e
                      );
                    })
                    .forEach(function (e) {
                      return e.close();
                    });
              })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "sw close notification failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("sw-close-notification-failed");
              });
          }),
          (n.contextMenuClick = function (t) {
            var e = this.chat;
            if (e) {
              switch (t) {
                case r("WAWebBannerContextMenuActions").MuteChatForEightHours:
                  this.$18(
                    e,
                    o("WAWebMuteExpirations").ALL_MUTE_DURATIONS[0].duration,
                  );
                  break;
                case r("WAWebBannerContextMenuActions").MuteChatForOneWeek:
                  this.$18(
                    e,
                    o("WAWebMuteExpirations").ALL_MUTE_DURATIONS[1].duration,
                  );
                  break;
                case r("WAWebBannerContextMenuActions").MuteChat:
                  this.$18(
                    e,
                    o("WAWebMuteExpirations").ALL_MUTE_DURATIONS[2].duration,
                  );
                  break;
                case r("WAWebBannerContextMenuActions").DisableNotifications:
                  o(
                    "WAWebMuteCollection",
                  ).MuteCollection.setAllNotificationsAndReactions(!1);
                  break;
                case r("WAWebBannerContextMenuActions")
                  .OpenNotificationSettings:
                case r("WAWebBannerContextMenuActions").None:
                  break;
              }
              this.$10();
            }
          }),
          (n.$18 = function (t, n) {
            t.mute
              .mute({
                expiration: o("WAWebMuteExpirations").calculateMuteExpiration(
                  n,
                ),
                sendDevice: !0,
              })
              .catch(function (e) {
                o("WALogger")
                  .LOG(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "mute failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e));
              });
          }),
          (n.increaseNotificationEngagement = async function (t) {
            var e = t === void 0 ? {} : t,
              n = e.isClick,
              r = n === void 0 ? !1 : n,
              a = e.isShow,
              i = a === void 0 ? !1 : a;
            await o("WAWebUserPrefsGeneral").addToNotificationEngagement({
              totalNotifShown: i ? 1 : 0,
              totalNotifTapToOpen: r ? 1 : 0,
            });
          }),
          t
        );
      })();
    l.default = v;
  },
  98,
);
