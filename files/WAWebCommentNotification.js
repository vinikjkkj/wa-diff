__d(
  "WAWebCommentNotification",
  [
    "fbt",
    "WAWebBaseNotification",
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebFrontendMsgGetters",
    "WAWebGetNotificationStrings",
    "WAWebMsgCollection",
    "WAWebNotificationHelpers",
    "WAWebNotificationIconUtils",
    "WAWebNotificationMuteReason",
    "WAWebWamEnumNotificationTypeEnum",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = (function (e) {
      function t(t) {
        var n,
          r = t.commentMsg;
        ((n = e.call(this) || this), (n.commentMsg = r));
        var a = o("WAWebMsgCollection").MsgCollection.get(
          n.commentMsg.parentMsgKey,
        );
        return (a != null && (n.parentMsg = a), n);
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.shouldMute = function (t) {
          return this.parentMsg == null
            ? r("WAWebNotificationMuteReason").ParentMsgMissing
            : o("WAWebNotificationHelpers").shouldMuteDueToAppState(t)
              ? r("WAWebNotificationMuteReason").AppState
              : o("WAWebNotificationHelpers").isMutedAndNotMentioned(
                    this.parentMsg,
                  )
                ? r("WAWebNotificationMuteReason").MutedChat
                : o("WAWebNotificationHelpers").isArchivedAndNotMentioned(
                      this.parentMsg,
                    )
                  ? r("WAWebNotificationMuteReason").ArchivedChat
                  : o("WAWebNotificationHelpers").isOfflineResumeInProgress()
                    ? r("WAWebNotificationMuteReason").OfflineResumeInProgress
                    : null;
        }),
        (n.shouldPlaySound = function () {
          if (!e.prototype.shouldPlaySound.call(this)) return !1;
          var t = o("WAWebFrontendMsgGetters").getChat(this.commentMsg);
          return (
            o("WAWebNotificationHelpers").shouldPlaySoundGranular(t) &&
            !o("WAWebNotificationHelpers").shouldSquelch(t, !1)
          );
        }),
        (n.shouldShowBanner = function () {
          if (!e.prototype.shouldShowBanner.call(this)) return !1;
          var t = o("WAWebFrontendMsgGetters").getChat(this.commentMsg);
          return o("WAWebNotificationHelpers").shouldEnableNotificationGranular(
            t,
          );
        }),
        (n.getBannerOptions = function () {
          var e = o("WAWebFrontendMsgGetters").getChat(this.commentMsg);
          return {
            wid: e.id,
            title: o("WAWebNotificationHelpers").getNotificationTitle(e),
            body: o("WAWebGetNotificationStrings").getNotificationBody(
              babelHelpers.extends({}, u(this.commentMsg)),
            ),
          };
        }),
        (n.buildKey = function () {
          return "comment:" + this.commentMsg.id.toString();
        }),
        (n.getIcon = async function () {
          var e = o("WAWebFrontendMsgGetters").getChat(this.commentMsg);
          return o("WAWebNotificationIconUtils").getChatNotificationIcon(
            e,
            this.abortController.signal,
          );
        }),
        (n.getNotificationDeliveryWamEventData = async function () {
          return {
            uiNotificationType: o("WAWebWamEnumNotificationTypeEnum")
              .NOTIFICATION_TYPE_ENUM.OTHER,
            triggeredByOfflineMessage: this.commentMsg.isOffline === !0,
          };
        }),
        t
      );
    })(o("WAWebBaseNotification").WABaseNotification);
    function u(e) {
      var t = o("WAWebFrontendMsgGetters").getChat(e);
      if (t.isLocked)
        return o("WAWebGetNotificationStrings").getLockedChatNotificationParts(
          t,
        );
      var n = o("WAWebContactCollection").ContactCollection.get(
          r("nullthrows")(e.author, "comment author cannot be null"),
        ),
        a = n ? o("WAWebFrontendContactGetters").getFormattedUser(n) : "",
        i = s._(/*BTDS*/ "", [s._param("name", a)]);
      return { body: i.toString() };
    }
    l.WACommentNotification = e;
  },
  226,
);
