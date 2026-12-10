__d(
  "WAWebGroupCallReminderNotification",
  [
    "fbt",
    "WAWebBaseNotification",
    "WAWebCallCollection",
    "WAWebCallLogUtils",
    "WAWebChatCollection",
    "WAWebChatFlowTypes",
    "WAWebFbtCommon",
    "WAWebGroupMetadataCollection",
    "WAWebMsgGetters",
    "WAWebMuteCollection",
    "WAWebMuteGetters",
    "WAWebNotificationIconUtils",
    "WAWebNotificationMuteReason",
    "WAWebParticipantListUtils",
    "WAWebVoipOngoingCallCollection",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = (function (e) {
      function t(t) {
        var n,
          r = t.callId,
          o = t.isVideo,
          a = t.onJoinCall,
          i = t.participantWids;
        return (
          (n = e.call(this) || this),
          (n.callId = r),
          (n.isVideo = o),
          (n.onJoinCall = a),
          (n.participantWids = i),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.shouldMute = function (t) {
          var e;
          if (
            ((e = r("WAWebCallCollection").activeCall) == null
              ? void 0
              : e.id) === this.callId
          )
            return r("WAWebNotificationMuteReason").AppState;
          var n = o(
              "WAWebVoipOngoingCallCollection",
            ).WAWebVoipOngoingCallCollection.getByCallId(this.callId),
            a = n == null ? void 0 : n.to;
          if (n == null || a == null)
            return r("WAWebNotificationMuteReason").ParentMsgMissing;
          if (o("WAWebMsgGetters").getSelfOtherDeviceConnected(n) === !0)
            return r("WAWebNotificationMuteReason").AppState;
          var i = o("WAWebMuteCollection").MuteCollection.get(a);
          return i != null && o("WAWebMuteGetters").getIsCallMuted(i)
            ? r("WAWebNotificationMuteReason").MutedChat
            : null;
        }),
        (n.shouldShowBanner = function () {
          return (
            e.prototype.shouldShowBanner.call(this) &&
            o("WAWebMuteCollection").MuteCollection.getGlobalCallNotifications()
          );
        }),
        (n.shouldPlaySound = function () {
          return (
            e.prototype.shouldPlaySound.call(this) &&
            o("WAWebMuteCollection").MuteCollection.getGlobalCallNotifications()
          );
        }),
        (n.buildKey = function () {
          return "group-call-reminder:" + this.callId;
        }),
        (n.getAlertType = function () {
          return "calls";
        }),
        (n.getChatKind = function () {
          return o("WAWebChatFlowTypes").ChatKindType.Group;
        }),
        (n.getIcon = async function () {
          if (this.$WAGroupCallReminderNotification$p_1())
            return o("WAWebNotificationIconUtils").WHATSAPP_DEFAULT_ICON;
          var e = this.$WAGroupCallReminderNotification$p_2();
          if (e != null)
            return o("WAWebNotificationIconUtils").getChatNotificationIcon(
              e,
              this.abortController.signal,
            );
          var t = this.participantWids[0];
          return t != null
            ? o("WAWebNotificationIconUtils").getNotificationIconByWid(
                t,
                this.abortController.signal,
                o("WAWebNotificationIconUtils").USER_DEFAULT_ICON,
              )
            : o("WAWebNotificationIconUtils").USER_DEFAULT_ICON;
        }),
        (n.getBannerOptions = function () {
          var e,
            t =
              (e = this.$WAGroupCallReminderNotification$p_3()) != null
                ? e
                : this.participantWids[0];
          return {
            wid: t,
            title: this.$WAGroupCallReminderNotification$p_1()
              ? r("WAWebFbtCommon")("WhatsApp").toString()
              : o(
                  "WAWebParticipantListUtils",
                ).formatParticipantWidsPreserveOrder(
                  o("WAWebCallLogUtils").sortParticipantWidsByPriority(
                    this.participantWids,
                  ),
                ),
            body: this.$WAGroupCallReminderNotification$p_4(),
            onClick: this.onJoinCall,
            doNotOpenChat: !0,
            tag: this.buildKey(),
          };
        }),
        (n.$WAGroupCallReminderNotification$p_3 = function () {
          var e,
            t =
              (e = o(
                "WAWebVoipOngoingCallCollection",
              ).WAWebVoipOngoingCallCollection.getByCallId(this.callId)) == null
                ? void 0
                : e.to;
          return (t == null ? void 0 : t.isGroup()) === !0 ? t : null;
        }),
        (n.$WAGroupCallReminderNotification$p_1 = function () {
          var e,
            t,
            n =
              (e = o(
                "WAWebVoipOngoingCallCollection",
              ).WAWebVoipOngoingCallCollection.getByCallId(this.callId)) == null
                ? void 0
                : e.to;
          return (
            n != null &&
            ((t = o("WAWebChatCollection").ChatCollection.get(n)) == null
              ? void 0
              : t.isLocked) === !0
          );
        }),
        (n.$WAGroupCallReminderNotification$p_2 = function () {
          var e = this.$WAGroupCallReminderNotification$p_3();
          return e != null
            ? o("WAWebChatCollection").ChatCollection.get(e)
            : null;
        }),
        (n.$WAGroupCallReminderNotification$p_5 = function () {
          var e,
            t = this.$WAGroupCallReminderNotification$p_2();
          if (t == null || t.isLocked) return null;
          var n =
            (e = r("WAWebGroupMetadataCollection").get(t.id)) == null
              ? void 0
              : e.subject;
          return n != null && n !== "" ? n : null;
        }),
        (n.$WAGroupCallReminderNotification$p_4 = function () {
          var e = this.participantWids.length,
            t = this.isVideo
              ? s._(/*BTDS*/ "", [s._plural(e, "count")]).toString()
              : s._(/*BTDS*/ "", [s._plural(e, "count")]).toString(),
            n = this.$WAGroupCallReminderNotification$p_5();
          return n != null
            ? n +
                `
` +
                t
            : t;
        }),
        t
      );
    })(o("WAWebBaseNotification").WABaseNotification);
    l.WAGroupCallReminderNotification = e;
  },
  226,
);
