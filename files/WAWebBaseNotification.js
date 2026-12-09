__d(
  "WAWebBaseNotification",
  [
    "WAAbortError",
    "WALogger",
    "WAWebBuildConstants",
    "WAWebCmd",
    "WAWebEnvironment",
    "WAWebInboundMsgQueueGating",
    "WAWebNotificationBanner",
    "WAWebNotificationConstants",
    "WAWebNotificationDeliveryWamEvent",
    "WAWebNotificationHelpers",
    "WAWebNotificationMuteReason",
    "WAWebNotificationTone",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebWamEnumNotificationActionType",
    "cr:27442",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (function () {
        function t() {
          var t = this;
          ((this.creationAt = Date.now()),
            (this.isBannerSuppressed = !1),
            (this.alertedDuringResume = !1),
            (this.$1 = null),
            (this.$2 = r("WAWebPonyfillsCryptoRandomUUID")()),
            (this.closeBanner = function () {
              t.notificationBanner != null &&
                (o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "WABaseNotification:_closeNotification()",
                    ])),
                ),
                t.notificationBanner.close());
            }));
        }
        var a = t.prototype;
        return (
          (a.shouldPlaySound = function () {
            return r("WAWebEnvironment").isWindows &&
              Number(o("WAWebBuildConstants").WINDOWS_BUILD) >= 257300
              ? !1
              : o("WAWebNotificationHelpers").shouldPlaySoundGranular();
          }),
          (a.playsSoundBeforeBanner = function () {
            return !1;
          }),
          (a.shouldMute = function (t) {
            return null;
          }),
          (a.shouldShowBanner = function () {
            return o(
              "WAWebNotificationHelpers",
            ).shouldEnableNotificationGranular();
          }),
          (a.shouldSquelch = function () {
            return null;
          }),
          (a.getAlertType = function () {
            return "messages";
          }),
          (a.isSilencedOutsideWorkHours = function () {
            var e = this.getAlertType();
            return (
              e != null &&
              (n("cr:27442") == null
                ? void 0
                : n("cr:27442").isSilencedOutsideWorkHours(e)) === !0
            );
          }),
          (a.shouldSuppressBanner = function (t) {
            return (
              t === r("WAWebNotificationMuteReason").GroupFlood ||
              t === r("WAWebNotificationMuteReason").OfflineResumeInProgress
            );
          }),
          (a.buildKey = function () {
            throw r("err")(
              "WABaseNotification: must implement `buildKey` method",
            );
          }),
          (a.getBannerOptions = function () {
            throw r("err")(
              "WABaseNotification: must implement `getBannerOptions` method",
            );
          }),
          (a.getIcon = async function () {
            throw r("err")(
              "WABaseNotification: must implement `getIcon` method",
            );
          }),
          (a.matchesChat = function (t) {
            return !1;
          }),
          (a.beforeBannerShown = function () {
            return Promise.resolve();
          }),
          (a.afterBannerShown = function (t) {}),
          (a.getChatKind = function () {
            throw r("err")(
              "WABaseNotification: must implement `getChatKind` method",
            );
          }),
          (a.getNotificationDeliveryWamEventData = function () {
            return null;
          }),
          (a.performLogging = async function (t) {
            var e = await this.getNotificationDeliveryWamEventData();
            ((this.$1 = e),
              e != null &&
                new (o(
                  "WAWebNotificationDeliveryWamEvent",
                ).NotificationDeliveryWamEvent)({
                  uiNotificationType: e.uiNotificationType,
                  notificationId: this.$2,
                  notificationAction: o("WAWebWamEnumNotificationActionType")
                    .NOTIFICATION_ACTION_TYPE.SHOW,
                  isSilenced: t,
                  triggeredByOfflineMessage: e.triggeredByOfflineMessage,
                }).commit());
          }),
          (a.performClickLogging = async function (t) {
            var e,
              n =
                (e = this.$1) != null
                  ? e
                  : await this.getNotificationDeliveryWamEventData();
            n != null &&
              new (o(
                "WAWebNotificationDeliveryWamEvent",
              ).NotificationDeliveryWamEvent)({
                uiNotificationType: n.uiNotificationType,
                notificationId: this.$2,
                notificationAction: o("WAWebWamEnumNotificationActionType")
                  .NOTIFICATION_ACTION_TYPE.CLICK,
                isSilenced: t,
                triggeredByOfflineMessage: n.triggeredByOfflineMessage,
              }).commit();
          }),
          (a.isReplyable = function () {
            return !1;
          }),
          (a.triggerNotification = async function (t) {
            var e = this.isBannerSuppressed,
              n = await this.shouldMute(t);
            (n || (n = await this.shouldSquelch()),
              n || (n = this.$3()),
              n &&
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "WABaseNotification:triggerNotification muteReason ",
                      "",
                    ])),
                  n,
                ));
            var a = e;
            if (n)
              if (this.shouldSuppressBanner(n)) a = !0;
              else
                throw new (o("WAAbortError").AbortError)(
                  "Notification mute/squelched " + n,
                );
            else this.$4(e);
            var i =
              !n &&
              this.playsSoundBeforeBanner() &&
              (await this.shouldPlaySound());
            i && this.playSound();
            var l;
            return (
              (await this.shouldShowBanner()) &&
                ((r("WAWebEnvironment").isWindows || !a) &&
                  (await this.beforeBannerShown(),
                  (l = await this.showBanner(a)),
                  this.afterBannerShown(l)),
                await this.performLogging(a)),
              !n && !i && (await this.shouldPlaySound()) && this.playSound(),
              l
            );
          }),
          (a.$3 = function () {
            return this.isSilencedOutsideWorkHours()
              ? r("WAWebNotificationMuteReason").OutsideWorkHours
              : null;
          }),
          (a.$4 = function (t) {
            !t &&
              !o("WAWebCmd").Cmd.isOfflineDeliveryEnd &&
              o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled() &&
              (this.alertedDuringResume = !0);
          }),
          (a.showBanner = async function (t) {
            var e = this;
            (t === void 0 && (t = !1),
              (this.abortController = new AbortController()));
            var n = this.getBannerOptions(),
              a = await this.getIcon();
            if (this.abortController.signal.aborted)
              throw new (o("WAAbortError").AbortError)(
                "Aborted through abortController",
              );
            if (
              !r("WAWebEnvironment").isWindows &&
              window.Notification.permission !==
                o("WAWebNotificationConstants").PERMISSION_ALLOWED
            )
              throw new (o("WAAbortError").AbortError)("Permission Denied");
            var i = new (r("WAWebNotificationBanner"))(
              babelHelpers.extends({}, n, {
                onClick: function () {
                  try {
                    n.onClick == null || n.onClick();
                  } finally {
                    e.performClickLogging(t).catch(function (e) {
                      o("WALogger")
                        .ERROR(
                          u ||
                            (u = babelHelpers.taggedTemplateLiteralLoose([
                              "Notification click logging failed",
                            ])),
                        )
                        .catching(r("getErrorSafe")(e))
                        .sendLogs("notification-click-log-fail");
                    });
                  }
                },
                icon: a,
                key: this.buildKey(),
                isReplyable: this.isReplyable(),
                suppressBanner: t,
              }),
            );
            return ((this.notificationBanner = i), i);
          }),
          (a.playSound = function () {
            o("WAWebNotificationTone").playNotification();
          }),
          t
        );
      })();
    l.WABaseNotification = c;
  },
  98,
);
