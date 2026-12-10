__d(
  "WAWebVoipBridgeNotificationHandlers",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebCallAcceptedElsewhereNotificationDeferral",
    "WAWebCallBusyTone",
    "WAWebCallCollection",
    "WAWebCallLogUtils",
    "WAWebGroupMetadataCollection",
    "WAWebMsgGetters",
    "WAWebNotificationBackend",
    "WAWebNotificationsCallNotification",
    "WAWebNotificationsMissedCallTracker",
    "WAWebParticipantListUtils",
    "WAWebUserUtils",
    "WAWebVoipCallSurveyState",
    "WAWebVoipGatingUtils",
    "WAWebVoipLinkPreviewCallLink",
    "WAWebVoipNackHandlers",
    "WAWebVoipOngoingCallCollection",
    "WAWebVoipScreeningPrompt",
    "WAWebVoipStartCall",
    "WAWebVoipWaCallEnums",
    "WAWebWamEnumLobbyEntryPointType",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d, m, p, _, f, g, h, y;
    function C(t, n) {
      var a = s._(/*BTDS*/ "").toString();
      try {
        if (t != null) {
          var i = r("WAWebGroupMetadataCollection").get(t);
          if ((i == null ? void 0 : i.subject) != null && i.subject !== "")
            return i.subject;
        }
        if (n.length === 0) return a;
        var l = o("WAWebCallLogUtils").sortParticipantWidsByPriority(n);
        return o(
          "WAWebParticipantListUtils",
        ).formatParticipantWidsPreserveOrder(l, !0);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: computeGroupCallTitle failed, using fallback title",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("voip-compute-group-call-title-failed"),
          a
        );
      }
    }
    function b(e, t) {
      if (
        t === o("WAWebVoipWaCallEnums").CallLogResult.AcceptedElsewhere &&
        e.isGroup &&
        o("WAWebVoipGatingUtils").isDeviceSwitchingEnabled() &&
        o("WAWebABProps").getABPropConfigValue(
          "enable_call_transfer_notification",
        )
      ) {
        var n = e.id;
        if (n != null) {
          var r,
            a = (r = e.groupCallParticipants) != null ? r : [],
            i = C(e.groupJid, a),
            l = {
              callId: n,
              groupJid: e.groupJid,
              isVideo: e.isVideo,
              onJoinCall: function () {
                o("WAWebVoipStartCall").joinOngoingCallByCallId(n);
              },
              participantWids: a,
              title: i,
            };
          (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: routing call-accepted-elsewhere notification for group call ",
                " through foreground deferral",
              ])),
            n,
          ),
            o(
              "WAWebCallAcceptedElsewhereNotificationDeferral",
            ).deferCallAcceptedElsewhereNotificationUntilForeground(l));
        }
      }
    }
    function v(e) {
      if (!(e.isLightweight && !e.isVideoCall)) {
        var t = e.participants
          .map(function (e) {
            return o("WAWebWidFactory").createUserWidOrThrow(
              e.jid.user,
              e.jid.server,
            );
          })
          .filter(function (e) {
            return !o("WAWebUserUtils").isMeAccount(e);
          });
        if (t.length !== 0) {
          var n = e.callId;
          o(
            "WAWebVoipOngoingCallCollection",
          ).WAWebVoipOngoingCallCollection.getByCallId(n) != null &&
            (S(n),
            o("WAWebNotificationBackend")
              .showGroupCallReminderNotification({
                callId: n,
                isVideo: e.isVideoCall,
                participantWids: t,
                onJoinCall: function () {
                  o("WAWebVoipStartCall")
                    .joinOngoingCallByCallId(
                      n,
                      o("WAWebWamEnumLobbyEntryPointType")
                        .LOBBY_ENTRY_POINT_TYPE.SECOND_NOTIFICATION,
                      !1,
                    )
                    .catch(function (e) {
                      o("WALogger")
                        .ERROR(
                          c ||
                            (c = babelHelpers.taggedTemplateLiteralLoose([
                              "voip: failed to join ongoing call from group call reminder",
                            ])),
                        )
                        .catching(r("getErrorSafe")(e))
                        .sendLogs("voip-group-call-reminder-join-failed");
                    });
                },
              })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: failed to show ongoing group call reminder notification",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("voip-group-call-reminder-notification-failed");
              }));
        }
      }
    }
    function S(e) {
      function t() {
        (o("WAWebVoipOngoingCallCollection").WAWebVoipOngoingCallCollection.off(
          "remove",
          n,
        ),
          o(
            "WAWebVoipOngoingCallCollection",
          ).WAWebVoipOngoingCallCollection.off(
            "change:selfOtherDeviceConnected",
            n,
          ),
          r("WAWebCallCollection").off("change:activeCall", a),
          o("WAWebNotificationBackend").removeGroupCallReminderNotification(e));
      }
      function n() {
        var n = o(
          "WAWebVoipOngoingCallCollection",
        ).WAWebVoipOngoingCallCollection.getByCallId(e);
        (n == null ||
          o("WAWebMsgGetters").getSelfOtherDeviceConnected(n) === !0) &&
          t();
      }
      function a(n) {
        (n == null ? void 0 : n.id) === e && t();
      }
      (o("WAWebVoipOngoingCallCollection").WAWebVoipOngoingCallCollection.on(
        "remove",
        n,
      ),
        o("WAWebVoipOngoingCallCollection").WAWebVoipOngoingCallCollection.on(
          "change:selfOtherDeviceConnected",
          n,
        ),
        r("WAWebCallCollection").on("change:activeCall", a));
    }
    var R = {
      cancelCallNotification: function (t) {
        var e = t.wid;
        o("WAWebNotificationsCallNotification").cancelCallNotification(e);
      },
      handleCallEndingForSurvey: function (t) {
        var e = t.callLogResult,
          n = t.connectTime,
          a = t.userRatingInterval;
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "voip: handleCallEndingForSurvey - connectTime: ",
              ", userRatingInterval: ",
              ", callLogResult: ",
              "",
            ])),
          n,
          a,
          e,
        );
        var i = r("WAWebCallCollection").lastActiveCall;
        (o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "voip: handleCallEndingForSurvey - lastActiveCall exists: ",
              ", callLogResult value: ",
              "",
            ])),
          i != null,
          e,
        ),
          i != null &&
            e != null &&
            ((i.callLogResult = e),
            o("WALogger").LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: handleCallEndingForSurvey - stored callLogResult: ",
                  " on lastActiveCall",
                ])),
              e,
            ),
            b(i, e)),
          e === o("WAWebVoipWaCallEnums").CallLogResult.Missed &&
            document.hidden &&
            o("WAWebNotificationsMissedCallTracker").markCallMissedWhileHidden(
              o("WATimeUtils").unixTime(),
            ),
          o("WAWebVoipCallSurveyState").shouldShowSurveyBasedOnInterval(a)
            ? (o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: Showing post-call survey based on call ending event (fallback)",
                  ])),
              ),
              r(
                "WAWebCallCollection",
              ).setShouldShowPostCallSurveyOnLastActiveCall(!0))
            : a >= 0 && L());
      },
      handleGroupCallReminder: function (t) {
        if (
          t.reminderType === o("WAWebVoipWaCallEnums").ServerReminderType.Legacy
        ) {
          v(t);
          return;
        }
        var e = t.linkToken;
        if (e != null) {
          if (
            t.reminderType ===
              o("WAWebVoipWaCallEnums").ServerReminderType
                .CallLinkJoinedCreator ||
            t.reminderType ===
              o("WAWebVoipWaCallEnums").ServerReminderType
                .CallLinkCreatorCallConnected
          ) {
            var n = t.participants.map(function (e) {
              return o("WAWebWidFactory").createUserWidOrThrow(
                e.jid.user,
                e.jid.server,
              );
            });
            o("WAWebNotificationBackend").showCallLinkJoinedNotification({
              callId: t.callId,
              linkToken: e,
              participantWids: n,
              onJoinCall: function () {
                var n =
                  t.reminderType ===
                  o("WAWebVoipWaCallEnums").ServerReminderType
                    .CallLinkCreatorCallConnected
                    ? o("WAWebWamEnumLobbyEntryPointType")
                        .LOBBY_ENTRY_POINT_TYPE
                        .LINK_CREATOR_CALL_CONNECTED_PUSH_NOTIFICATION
                    : o("WAWebWamEnumLobbyEntryPointType")
                        .LOBBY_ENTRY_POINT_TYPE
                        .CALL_LINK_CREATOR_PUSH_NOTIFICATION;
                o("WAWebVoipLinkPreviewCallLink").handleClickCallLink(
                  {
                    resultType: "CALL_LINK",
                    data: {
                      token: e,
                      callType: t.isVideoCall ? "video" : "audio",
                    },
                  },
                  n,
                );
              },
            });
            return;
          }
          if (
            t.reminderType ===
              o("WAWebVoipWaCallEnums").ServerReminderType.WaitingRoomJoined ||
            t.reminderType ===
              o("WAWebVoipWaCallEnums").ServerReminderType
                .WaitingRoomMultipleJoined
          ) {
            o("WAWebNotificationBackend").showWaitingRoomNotification({
              callId: t.callId,
              linkToken: e,
              waitingRoomUserWids: t.waitingRoomUsers,
              onOpenWaitingRoom: function () {
                var n =
                  t.reminderType ===
                  o("WAWebVoipWaCallEnums").ServerReminderType
                    .WaitingRoomMultipleJoined
                    ? o("WAWebWamEnumLobbyEntryPointType")
                        .LOBBY_ENTRY_POINT_TYPE
                        .WAITING_ROOM_MULTIPLE_JOINED_PUSH_NOTIFICATION
                    : o("WAWebWamEnumLobbyEntryPointType")
                        .LOBBY_ENTRY_POINT_TYPE
                        .WAITING_ROOM_JOINED_PUSH_NOTIFICATION;
                o("WAWebVoipLinkPreviewCallLink").handleClickCallLink(
                  {
                    resultType: "CALL_LINK",
                    data: {
                      token: e,
                      callType: t.isVideoCall ? "video" : "audio",
                    },
                  },
                  n,
                );
              },
            });
            return;
          }
        }
      },
      showVoiceChatWaveNotification: function (t) {
        o("WAWebNotificationBackend")
          .showVoiceChatWaveNotification(
            babelHelpers.extends({}, t, {
              onJoinCall: function () {
                o("WAWebVoipStartCall")
                  .joinOngoingCallByCallId(t.callId)
                  .catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: failed to join ongoing call from wave notification",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("voip-wave-join-call-failed");
                  });
              },
            }),
          )
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: failed to show voice chat wave notification",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("voip-wave-notification-failed");
          });
      },
      showUserRemovedDialog: function (t) {
        var e = t.removerJid;
        o("WAWebVoipNackHandlers").showUserRemovedDialog(e);
      },
      showParticipantRemovedToast: function (t) {
        var e = t.removeeJid;
        o("WAWebVoipNackHandlers").showParticipantRemovedToast(e);
      },
      playBusyTone: function () {
        o("WAWebCallBusyTone").playBusyTone();
      },
      stopBusyTone: function () {
        o("WAWebCallBusyTone").stopBusyTone();
      },
      playScreeningPrompt: function () {
        return o("WAWebVoipScreeningPrompt").playScreeningPrompt();
      },
      stopScreeningPrompt: function () {
        o("WAWebVoipScreeningPrompt").stopScreeningPrompt();
      },
      setPeerBusy: function () {
        var e;
        (e = r("WAWebCallCollection").activeCall) == null || e.markPeerBusy();
      },
    };
    function L() {
      r("JSResourceForInteraction")(
        "WAWebVoipHandleNativeCallEventFieldstatsHandlers",
      )
        .__setRef("WAWebVoipBridgeNotificationHandlers")
        .load()
        .then(
          function (e) {
            var t = e.requestStoredFieldstatsSend;
            return t();
          },
          function (e) {
            o("WALogger")
              .WARN(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [Fieldstats] send module not loaded",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          },
        );
    }
    l.VoipBridgeNotificationHandlers = R;
  },
  226,
);
