__d(
  "WAWebNotificationBackend",
  [
    "JSResourceForInteraction",
    "WAWebAiHandoffNotification",
    "WAWebAppScreenTypes",
    "WAWebCallAcceptedElsewhereNotification",
    "WAWebCallLinkJoinedNotification",
    "WAWebCommentNotification",
    "WAWebMsgGetters",
    "WAWebMsgNotification",
    "WAWebNotificationController",
    "WAWebNotificationsDeviceSwitchNotification",
    "WAWebNotificationsReactionNotification",
    "WAWebNotificationsStatusReactionNotification",
    "WAWebNotificationsTestNotification",
    "WAWebPollsVoteNotification",
    "WAWebStatusNotification",
    "WAWebVoiceChatWaveNotification",
    "WAWebWaitingRoomNotification",
    "cr:17638",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = n("cr:17638")) != null ? e : {},
      u = s.isWindowsBackgroundRun;
    function c(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o("WAWebMsgNotification").WAMsgNotification)({ msg: e }),
      );
    }
    function d(e) {
      return o("WAWebMsgGetters").getIsStatus(e)
        ? o(
            "WAWebNotificationController",
          ).WANotificationController.triggerNotification(
            new (o(
              "WAWebNotificationsStatusReactionNotification",
            ).WAStatusReactionNotification)({ reactionMsg: e }),
          )
        : o(
            "WAWebNotificationController",
          ).WANotificationController.triggerNotification(
            new (o(
              "WAWebNotificationsReactionNotification",
            ).WAReactionNotification)({ reactionMsg: e }),
          );
    }
    function m(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o("WAWebCommentNotification").WACommentNotification)({
          commentMsg: e,
        }),
      );
    }
    function p(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.closeOrCancelNotification(
        "comment:" + e.toString(),
      );
    }
    function _(e) {
      var t = new (o("WAWebPollsVoteNotification").PollVoteNotification)({
          creationMsg: e,
        }),
        n = o(
          "WAWebNotificationController",
        ).WANotificationController.getNotification(t.buildKey());
      return n instanceof
        o("WAWebPollsVoteNotification").PollVoteNotification &&
        n.bodyText === t.bodyText
        ? Promise.resolve(void 0)
        : o(
            "WAWebNotificationController",
          ).WANotificationController.triggerNotification(t);
    }
    function f(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o(
          "WAWebNotificationsDeviceSwitchNotification",
        ).WADeviceSwitchNotification)(e),
      );
    }
    function g(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o("WAWebNotificationsTestNotification").WATestNotification)({
          onClick: e,
        }),
      );
    }
    function h(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o(
          "WAWebCallAcceptedElsewhereNotification",
        ).WACallAcceptedElsewhereNotification)(e),
      );
    }
    function y(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o("WAWebCallLinkJoinedNotification").WACallLinkJoinedNotification)(
          e,
        ),
      );
    }
    function C(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o("WAWebWaitingRoomNotification").WAWaitingRoomNotification)(e),
      );
    }
    async function b(e) {
      var t = await r("JSResourceForInteraction")(
          "WAWebGroupCallReminderNotification",
        )
          .__setRef("WAWebNotificationBackend")
          .load(),
        n = t.WAGroupCallReminderNotification;
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(new n(e));
    }
    function v(e) {
      o(
        "WAWebNotificationController",
      ).WANotificationController.closeOrCancelNotification(
        "group-call-reminder:" + e,
      );
    }
    function S(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o("WAWebVoiceChatWaveNotification").WAVoiceChatWaveNotification)(
          e,
        ),
      );
    }
    function R(e) {
      var t = new (o("WAWebAiHandoffNotification").AiHandoffNotification)({
        chat: e,
      });
      return (
        t.logDelivered(),
        o(
          "WAWebNotificationController",
        ).WANotificationController.triggerNotification(t)
      );
    }
    var L = new Set([
      o("WAWebAppScreenTypes").AppScreen.STARTUP,
      o("WAWebAppScreenTypes").AppScreen.SYNCING,
      o("WAWebAppScreenTypes").AppScreen.MAIN,
    ]);
    function E(e) {
      ((u == null ? void 0 : u()) === !0 && L.has(e)) ||
        o(
          "WAWebNotificationController",
        ).WANotificationController.closeOrCancelAllNotifications();
    }
    function k(e) {
      o(
        "WAWebNotificationController",
      ).WANotificationController.closeOrCancelNotificationsForChat(e);
    }
    function I(e) {
      return o(
        "WAWebNotificationController",
      ).WANotificationController.triggerNotification(
        new (o("WAWebStatusNotification").WAStatusNotification)({ msg: e }),
      );
    }
    function T(e) {
      o("WAWebNotificationController").WANotificationController.setAppContext(
        e,
      );
    }
    ((l.showMsgNotification = c),
      (l.showReactionNotification = d),
      (l.showCommentNotification = m),
      (l.removeCommentNotification = p),
      (l.showPollVoteNotification = _),
      (l.showDeviceSwitchNotification = f),
      (l.showTestNotification = g),
      (l.showCallAcceptedElsewhereNotification = h),
      (l.showCallLinkJoinedNotification = y),
      (l.showWaitingRoomNotification = C),
      (l.showGroupCallReminderNotification = b),
      (l.removeGroupCallReminderNotification = v),
      (l.showVoiceChatWaveNotification = S),
      (l.showAiHandoffNotification = R),
      (l.shutdownAsNeeded = E),
      (l.closeNotifications = k),
      (l.showStatusNotification = I),
      (l.setAppContext = T));
  },
  98,
);
