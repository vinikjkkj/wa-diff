__d(
  "WAWebPollsVoteNotification",
  [
    "fbt",
    "WAWebBaseNotification",
    "WAWebFrontendChatGetters",
    "WAWebFrontendMsgGetters",
    "WAWebGetNotificationStrings",
    "WAWebMuteCollection",
    "WAWebNotificationController",
    "WAWebNotificationHelpers",
    "WAWebNotificationIconUtils",
    "WAWebNotificationMuteReason",
    "WAWebPollsPollVoteCollection",
    "WAWebWamEnumNotificationTypeEnum",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = (function (e) {
      function t(t) {
        var n,
          r = t.creationMsg;
        return (
          (n = e.call(this) || this),
          (n.$PollVoteNotification$p_3 = function () {
            n.$PollVoteNotification$p_2.getUnreadCount() === 0 &&
              n.closeBanner();
          }),
          (n.$PollVoteNotification$p_1 = r),
          (n.$PollVoteNotification$p_2 = o(
            "WAWebPollsPollVoteCollection",
          ).PollVoteCollection.getForParentAddressingModeInsensitive([
            r.id,
          ])[0]),
          (n.bodyText = u({
            unreadCount: n.$PollVoteNotification$p_2.getUnreadCount(),
            pollName: n.$PollVoteNotification$p_1.pollName,
          })),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.shouldPlaySound = function () {
          if (!e.prototype.shouldPlaySound.call(this)) return !1;
          var t = o("WAWebFrontendMsgGetters").getChat(
            this.$PollVoteNotification$p_1.unsafe(),
          );
          return (
            o("WAWebNotificationHelpers").shouldPlaySoundGranular(t) &&
            !o("WAWebNotificationHelpers").shouldSquelch(t, !1)
          );
        }),
        (n.shouldShowBanner = function () {
          if (!e.prototype.shouldShowBanner.call(this)) return !1;
          var t = o("WAWebFrontendMsgGetters").getChat(
            this.$PollVoteNotification$p_1.unsafe(),
          );
          return o("WAWebNotificationHelpers").shouldEnableNotificationGranular(
            t,
          );
        }),
        (n.shouldMute = function (t) {
          return o("WAWebNotificationHelpers").shouldMuteDueToAppState(t)
            ? r("WAWebNotificationMuteReason").AppState
            : o("WAWebNotificationHelpers").isMutedAndNotMentioned(
                  this.$PollVoteNotification$p_1.unsafe(),
                )
              ? r("WAWebNotificationMuteReason").MutedChat
              : o("WAWebNotificationHelpers").isArchivedAndNotMentioned(
                    this.$PollVoteNotification$p_1.unsafe(),
                  )
                ? r("WAWebNotificationMuteReason").ArchivedChat
                : !r("gkx")("26258") &&
                    o("WAWebNotificationHelpers").shouldIgnoreGroupMsg(
                      this.$PollVoteNotification$p_1.unsafe(),
                    )
                  ? r("WAWebNotificationMuteReason").IgnoreGroupMsg
                  : o("WAWebNotificationHelpers").isOfflineResumeInProgress()
                    ? r("WAWebNotificationMuteReason").OfflineResumeInProgress
                    : null;
        }),
        (n.shouldSquelch = function () {
          if (
            o(
              "WAWebNotificationController",
            ).WANotificationController.notificationExists(this.buildKey())
          )
            return null;
          var e = o("WAWebFrontendMsgGetters").getChat(
            this.$PollVoteNotification$p_1.unsafe(),
          );
          return o("WAWebNotificationHelpers").shouldSquelch(e, !1)
            ? r("WAWebNotificationMuteReason").GroupFlood
            : null;
        }),
        (n.afterBannerShown = function (t) {
          var e = this;
          (this.$PollVoteNotification$p_2.on(
            "change",
            this.$PollVoteNotification$p_3,
          ),
            this.$PollVoteNotification$p_2.on(
              "add",
              this.$PollVoteNotification$p_3,
            ),
            this.$PollVoteNotification$p_2.on(
              "remove",
              this.$PollVoteNotification$p_3,
            ),
            this.$PollVoteNotification$p_2.on(
              "reset",
              this.$PollVoteNotification$p_3,
            ),
            t.waitForClose().then(function () {
              (e.$PollVoteNotification$p_2.off(
                "change",
                e.$PollVoteNotification$p_3,
              ),
                e.$PollVoteNotification$p_2.off(
                  "add",
                  e.$PollVoteNotification$p_3,
                ),
                e.$PollVoteNotification$p_2.off(
                  "remove",
                  e.$PollVoteNotification$p_3,
                ),
                e.$PollVoteNotification$p_2.off(
                  "reset",
                  e.$PollVoteNotification$p_3,
                ));
            }));
        }),
        (n.buildKey = function () {
          return "vote:" + this.$PollVoteNotification$p_1.id.toString();
        }),
        (n.matchesChat = function (t) {
          return o("WAWebFrontendMsgGetters")
            .getChat(this.$PollVoteNotification$p_1.unsafe())
            .equals(t);
        }),
        (n.getChatKind = function () {
          return o("WAWebFrontendChatGetters").getKind(
            o("WAWebFrontendMsgGetters").getChat(
              this.$PollVoteNotification$p_1.unsafe(),
            ),
          );
        }),
        (n.getIcon = async function () {
          var e = o("WAWebFrontendMsgGetters").getChat(
            this.$PollVoteNotification$p_1.unsafe(),
          );
          return o("WAWebNotificationIconUtils").getChatNotificationIcon(
            e,
            this.abortController.signal,
          );
        }),
        (n.getBannerOptions = function () {
          var e = this.$PollVoteNotification$p_1.unsafe(),
            t = o("WAWebFrontendMsgGetters").getChat(e);
          return {
            wid: t.id,
            msgId: e.id.toString(),
            tag: this.buildKey(),
            title: o("WAWebNotificationHelpers").getNotificationTitle(t),
            body: o("WAWebGetNotificationStrings").getNotificationBody(
              babelHelpers.extends({}, this.$PollVoteNotification$p_4(), {
                msgDir: o("WAWebFrontendMsgGetters").getDir(e),
              }),
            ),
          };
        }),
        (n.$PollVoteNotification$p_4 = function () {
          var e = o("WAWebFrontendMsgGetters").getChat(
            this.$PollVoteNotification$p_1.unsafe(),
          );
          return e.isLocked
            ? o("WAWebGetNotificationStrings").getLockedChatNotificationParts(e)
            : o("WAWebMuteCollection").MuteCollection.getGlobalPreviews()
              ? { body: this.bodyText }
              : { body: c(this.$PollVoteNotification$p_2.getUnreadCount()) };
        }),
        (n.getNotificationDeliveryWamEventData = async function () {
          return {
            uiNotificationType: o("WAWebWamEnumNotificationTypeEnum")
              .NOTIFICATION_TYPE_ENUM.POLL_MESSAGE,
          };
        }),
        t
      );
    })(o("WAWebBaseNotification").WABaseNotification);
    function u(e) {
      var t = e.pollName,
        n = e.unreadCount;
      return s
        ._(/*BTDS*/ "", [
          s._plural(n, "number_of_votes"),
          s._param("pollName", t),
        ])
        .toString();
    }
    function c(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number_of_votes")]).toString();
    }
    l.PollVoteNotification = e;
  },
  226,
);
