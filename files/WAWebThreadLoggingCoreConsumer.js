__d(
  "WAWebThreadLoggingCoreConsumer",
  [
    "WALogger",
    "WAWebGroupType",
    "WAWebThreadLoggingFalco",
    "WAWebWamEnumChatMutedType",
    "WamThreadInteractionDataCoreConsumerFalcoEvent",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      try {
        await Promise.all(t.map(u));
      } catch (t) {
        var n = t instanceof Error ? t : r("err")(String(t));
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "ctlv2: error uploading Core Consumer Falco event",
              ])),
          )
          .catching(n)
          .sendLogs("thread-logging-core-consumer-upload-failure");
      }
    }
    function u(e) {
      var t = c(e);
      return o("WAWebThreadLoggingFalco").logThreadInteractionFalcoEvent(
        r("WamThreadInteractionDataCoreConsumerFalcoEvent"),
        function () {
          return t;
        },
      );
    }
    function c(e) {
      var t,
        n = e.event,
        r = e.threadDs,
        a = e.threadId,
        i = n.contactInfo;
      return {
        thread_ds: r,
        thread_id: a,
        messages_sent: n.msgsSent,
        messages_received: n.msgsReceived,
        messages_read: n.msgsRead,
        messages_unread: n.messagesUnread,
        is_message_yourself: n.isMessageYourself,
        thread_type: n.threadType,
        chat_type_ind: n.chatTypeInd,
        is_a_group: i.isAGroup,
        is_a_contact: i.isAGroup ? void 0 : i.isAContact,
        group_size: i.isAGroup ? i.groupSize : void 0,
        type_of_group:
          i.groupType != null
            ? o("WAWebGroupType").groupTypeToWamEnum(i.groupType)
            : void 0,
        is_archived: n.isArchived,
        is_pinned: n.isPinned,
        chat_muted: n.isMuted
          ? o("WAWebWamEnumChatMutedType").CHAT_MUTED_TYPE
              .MUTED_NO_NOTIFICATIONS
          : o("WAWebWamEnumChatMutedType").CHAT_MUTED_TYPE.NOT_MUTED,
        is_pnh_enabled_chat: n.isPnhEnabledChat,
        group_status_likes_others_to_others:
          n.eventGroupStatusLikeOthersToOthers,
        group_status_likes_others_to_own: n.eventGroupStatusLikeOthersToOwn,
        group_status_likes_own_to_others: n.eventGroupStatusLikeOwnToOthers,
        group_status_likes_own_to_own: n.eventGroupStatusLikeOwnToOwn,
        group_status_replies_others_to_others:
          n.eventGroupStatusReplyOthersToOthers,
        group_status_replies_others_to_own: n.eventGroupStatusReplyOthersToOwn,
        group_status_replies_own_to_others: n.eventGroupStatusReplyOwnToOthers,
        group_status_replies_own_to_own: n.eventGroupStatusReplyOwnToOwn,
        has_username: n.hasUsername,
        has_username_pin: n.hasUsernamePin,
        opposite_visible_identification:
          n.oppositeVisibleIdentification != null
            ? n.oppositeVisibleIdentification
            : void 0,
        shares_common_group: n.sharesCommonGroup,
        is_org_co_member_thread: n.isOrgCoMemberThread,
        is_username_thread: n.isUsernameThread,
        is_username_thread_at_creation: n.isUsernameThreadAtCreation,
        has_replied_1_on_1: n.hasReplied1On1,
        opposite_party_has_profile_photo: n.oppositePartyHasProfilePhoto,
        reactions_sent: n.reactionsSent,
        reactions_received: n.reactionsReceived,
        status_reactions_sent: n.statusReactionsSent,
        status_reactions_received: n.statusReactionsReceived,
        forward_messages_sent: n.forwardMessagesSent,
        forward_messages_received: n.forwardMessagesReceived,
        edited_msgs_sent: n.editedMsgsSent,
        view_once_messages_sent: n.viewOnceMsgsSent,
        view_once_messages_received: n.viewOnceMsgsReceived,
        view_once_messages_opened: n.viewOnceMessagesOpened,
        comments_received: n.commentsReceived,
        event_creation_messages_sent: n.eventCreationMessagesSent,
        event_creation_messages_received: n.eventCreationMessagesReceived,
        event_response_messages_sent: n.eventResponseMessagesSent,
        event_response_messages_received: n.eventResponseMessagesReceived,
        profile_views: n.profileViews,
        profile_replies: n.profileReplies,
        status_views: n.statusViews,
        status_replies: n.statusReplies,
        group_membership_replies: n.groupMembershipReplies,
        group_private_replies: n.groupPrivateReplies,
        chat_overflow_clicks: n.chatOverflowClicks,
        replies_sent: n.repliesSent,
        after_read_duration: (t = n.afterReadDuration) != null ? t : void 0,
        after_read_messages_sent: n.afterReadMessagesSent,
        after_read_messages_received: n.afterReadMessagesReceived,
        after_read_messages_expired: n.afterReadMessagesExpired,
        after_read_messages_unread_expired: n.afterReadMessagesUnreadExpired,
        after_read_turned_on: n.afterReadTurnedOn ? !0 : void 0,
        after_read_turned_off: n.afterReadTurnedOff ? !0 : void 0,
      };
    }
    l.logThreadInteractionCoreConsumerEvents = s;
  },
  98,
);
