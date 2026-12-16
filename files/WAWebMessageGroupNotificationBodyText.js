__d(
  "WAWebMessageGroupNotificationBodyText",
  [
    "fbt",
    "WALogger",
    "WAWebBotGroupGatingUtils",
    "WAWebChatCommunityUtils",
    "WAWebChatGroupUtils",
    "WAWebContactCollection",
    "WAWebFormatAddNotification",
    "WAWebFormatAllowNonAdminSubGroupCreationNotification",
    "WAWebFormatAnnounceNotification",
    "WAWebFormatCommunityOwnerUpdateNotification",
    "WAWebFormatCreateNotification",
    "WAWebFormatCreatedSubgroupSuggestionNotification",
    "WAWebFormatDeleteNotification",
    "WAWebFormatDescriptionNotification",
    "WAWebFormatEphemeralSetting",
    "WAWebFormatLeaveNotification",
    "WAWebFormatLinkNotification",
    "WAWebFormatManyJoinedViaInviteNotification",
    "WAWebFormatMemberAddModeNotification",
    "WAWebFormatMemberLinkModeNotification",
    "WAWebFormatMembershipApprovalNotification",
    "WAWebFormatParticipantNames",
    "WAWebFormatPictureNotification",
    "WAWebFormatPromoteDemoteNotification",
    "WAWebFormatRemoveNotification",
    "WAWebFormatReportToAdminNotification",
    "WAWebFormatRestrictNotification",
    "WAWebFormatSubjectNotification",
    "WAWebFrontendMsgGetters",
    "WAWebGroupAgentAddAttribution",
    "WAWebGroupAgentProfileRouting",
    "WAWebGroupDefaultReactionsFormatSystemMessageText",
    "WAWebGroupMembershipFormSystemMessageBody",
    "WAWebGroupMetadataGetters",
    "WAWebMemberShareGroupHistoryModeFormatSystemMessageText",
    "WAWebMessageCommunityEmptySubgroupWelcome.react",
    "WAWebMessageCommunityEmptySubgroupWelcomeTitle.react",
    "WAWebMessageCommunityGeneralChatAutoAddDisabledNotification.react",
    "WAWebMessageCommunityGeneralChatWelcome.react",
    "WAWebMessageCommunityGeneralChatWelcomeTitle.react",
    "WAWebMessageCommunityLinkGroup.react",
    "WAWebMessageCommunityLinkGroupTitle.react",
    "WAWebMessageCommunitySubgroupWelcome.react",
    "WAWebMessageCommunitySubgroupWelcomeTitle.react",
    "WAWebMessageCommunityWelcomeAdmin.react",
    "WAWebMessageCommunityWelcomeAdminTitle.react",
    "WAWebMessageCommunityWelcomeMember.react",
    "WAWebMessageCommunityWelcomeMemberTitle.react",
    "WAWebMessageCommunityWelcomeSubgroup.react",
    "WAWebMsgModelUtils",
    "WAWebStateUtils",
    "WAWebSystemMessageGatingUtils",
    "WAWebSystemMessagesUtils",
    "WAWebWid",
    "WAWebWidFormat",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = o(
        "WAWebSystemMessageGatingUtils",
      ).systemMessageActionTextStylingEnabled();
    function p(e) {
      var t = e.chat,
        n = e.clickable,
        r = e.id;
      return (
        r &&
        n &&
        o("WAWebGroupAgentProfileRouting").getGroupAgentProfileDestination(
          r,
          t,
        ) == null &&
        (!r.isUser() ||
          !o("WAWebChatCommunityUtils").shouldMaskPhoneNumberForChat(
            t,
            o("WAWebContactCollection").ContactCollection.gadd(r),
          ))
      );
    }
    function _(t) {
      var n,
        a = t.clickable,
        i = t.isLastMsg,
        l = t.msg,
        c = l.author,
        _ = l.body,
        g = l.subtype,
        h = l.templateParams,
        y = ((n = l.recipients) != null ? n : []).filter(function (e) {
          return e instanceof r("WAWebWid");
        }),
        C = o("WAWebFrontendMsgGetters").getChat(l.unsafe()),
        b = o("WAWebMsgModelUtils").getMsgDisplayName(l.unsafe()),
        v = a ? "group_system_message" : void 0,
        S =
          c instanceof r("WAWebWid")
            ? o("WAWebFormatParticipantNames").getFormattedName({
                clickable: p({ chat: C, clickable: a, id: c }),
                jid: c,
                tabIndex: "0",
                unknownUserLogContext: v,
              })
            : null,
        R = y[0],
        L = R
          ? o("WAWebFormatParticipantNames").getFormattedName({
              clickable: p({ chat: C, clickable: a, id: R }),
              jid: R,
              tabIndex: "0",
              unknownUserLogContext: v,
            })
          : null,
        E = o("WAWebFormatParticipantNames").getFormattedNames(
          y,
          a &&
            y.length === 1 &&
            !(
              C.groupMetadata != null &&
              o("WAWebGroupMetadataGetters").getIsCag(C.groupMetadata)
            ) &&
            (!o(
              "WAWebBotGroupGatingUtils",
            ).isOpenGroupBotParticipantAddEnabled() ||
              !y[0].isBot()) &&
            o("WAWebGroupAgentProfileRouting").getGroupAgentProfileDestination(
              y[0],
              C,
            ) == null,
          void 0,
          "0",
          v,
        );
      switch (g) {
        case "add":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatAddNotification",
            ).formatAddNotification({
              author: c,
              authorClickable: S,
              museAgentAddAttribution: o(
                "WAWebGroupAgentAddAttribution",
              ).groupAgentAddAttributionFromBody(_),
              subject: R,
              subjectClickable: L,
              participantsClickable: E,
              recipients: y,
            }),
            isBodyTextClickable: !!S || !!L || !!E,
          };
        case "remove":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatRemoveNotification",
            ).formatRemoveNotification({
              author: c,
              authorClickable: S,
              subject: R,
              subjectClickable: L,
              participantsClickable: E,
            }),
          };
        case "leave":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatLeaveNotification",
            ).formatLeaveNotification({
              body: _,
              subject: R,
              participantsClickable: E,
            }),
          };
        case "picture":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatPictureNotification",
            ).formatPictureNotification({
              author: c,
              authorClickable: S,
              body: _,
            }),
          };
        case "subject": {
          var k = d.jsx(o("WAWebSystemMessagesUtils").FormattedText, {
            text: _,
          });
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatSubjectNotification",
            ).formatSubjectNotification({
              author: c,
              authorClickable: S,
              chat: C,
              subjectValue: k,
            }),
          };
        }
        case "modify": {
          var I = o("WAWebWidFormat").widToFormattedUser(c),
            T = o("WAWebWidFormat").widToFormattedUser(R);
          return I === b
            ? {
                l10nBodyTextInstance: s._(/*BTDS*/ "", [
                  s._param("name", b),
                  s._param("new_number", T),
                ]),
              }
            : { l10nBodyTextInstance: s._(/*BTDS*/ "", [s._param("name", b)]) };
        }
        case "create":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatCreateNotification",
            ).formatCreateNotification({
              chat: C,
              author: c,
              authorClickable: S,
              groupSubject: _,
              groupSubjectAsString: !1,
            }),
          };
        case "delete":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatDeleteNotification",
            ).formatDeleteNotification({ chat: C }),
          };
        case "promote":
        case "demote":
        case "linked_group_promote":
        case "linked_group_demote":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatPromoteDemoteNotification",
            ).formatPromoteDemoteNotification({
              subtype: g,
              subject: R,
              subjectClickable: L,
              participantsClickable: E,
              participantsCount: y.length,
            }),
          };
        case "invite":
          return {
            l10nBodyTextInstance: f({
              participantsClickable: E,
              recipients: y,
              subjectClickable: L,
            }),
          };
        case "revoke_invite":
          return o("WAWebSystemMessagesUtils").isMe(c)
            ? { l10nBodyTextInstance: m ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "") }
            : {
                l10nBodyTextInstance: m
                  ? s._(/*BTDS*/ "", [s._param("name", S)])
                  : s._(/*BTDS*/ "", [s._param("name", S)]),
              };
        case "description":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatDescriptionNotification",
            ).formatDescriptionNotification({ author: c, authorClickable: S }),
          };
        case "parent_group_description":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatDescriptionNotification",
            ).formatDescriptionNotification({
              author: c,
              authorClickable: S,
              isParentGroup: !0,
            }),
          };
        case "announce":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatAnnounceNotification",
            ).formatAnnounceNotification({
              author: c,
              authorClickable: S,
              body: _,
            }),
          };
        case "restrict":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatRestrictNotification",
            ).formatRestrictNotification({
              author: c,
              authorClickable: S,
              templateParams: h,
            }),
          };
        case "no_frequently_forwarded":
          return _ === "on"
            ? o("WAWebSystemMessagesUtils").isMe(c)
              ? { l10nBodyTextInstance: s._(/*BTDS*/ "") }
              : {
                  l10nBodyTextInstance: s._(/*BTDS*/ "", [s._param("name", S)]),
                }
            : o("WAWebSystemMessagesUtils").isMe(c)
              ? { l10nBodyTextInstance: s._(/*BTDS*/ "") }
              : {
                  l10nBodyTextInstance: s._(/*BTDS*/ "", [s._param("name", S)]),
                };
        case "announce_msg_bounce":
          return { l10nBodyTextInstance: s._(/*BTDS*/ "") };
        case "v4_add_invite_sent":
          return {
            l10nBodyTextInstance: s._(/*BTDS*/ "", [
              s._param("participants", E),
            ]),
          };
        case "v4_add_invite_join":
          return {
            l10nBodyTextInstance: s._(/*BTDS*/ "", [
              s._param("participants", E),
            ]),
          };
        case "ephemeral":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatEphemeralSetting",
            ).formatEphemeralSetting(o("WAWebStateUtils").unproxy(l.unsafe())),
          };
        case "initial_pHash_mismatch":
        case "default_sub_group_promote":
        case "default_sub_group_demote":
          return o("WAWebChatGroupUtils").isCommunityAnnouncementGroup(C)
            ? { l10nBodyTextInstance: m ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "") }
            : { l10nBodyTextInstance: m ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "") };
        case "growth_locked":
          return {
            l10nBodyTextInstance: m ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
          };
        case "growth_unlocked":
          return {
            l10nBodyTextInstance: m ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
          };
        case "linked_group_join":
        case "parent_group_link":
        case "sibling_group_link":
        case "sub_group_link":
        case "parent_group_unlink":
        case "sibling_group_unlink":
        case "delete_parent_group":
        case "delete_parent_group_unlink":
        case "sub_group_unlink":
        case "integrity_parent_group_unlink":
        case "auto_add":
        case "default_sub_group_admin_add":
        case "invite_auto_add":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatLinkNotification",
            ).formatLinkNotification({
              asString: !1,
              author: c,
              clickable: a,
              subject: R,
              subtype: g,
              templateParams: h,
            }),
          };
        case "community_create":
          return {
            l10nBodyTextInstance: i
              ? o(
                  "WAWebMessageCommunityWelcomeAdminTitle.react",
                ).communityWelcomeAdminTitle({
                  author: c,
                  groupMetadata: C.groupMetadata,
                  templateParams: h,
                })
              : d.jsx(
                  o("WAWebMessageCommunityWelcomeAdmin.react")
                    .MessageCommunityWelcomeAdmin,
                  { author: c, chatId: C.id, templateParams: h },
                ),
          };
        case "community_participant_add_rich":
        case "community_invite_rich":
        case "community_invite_auto_add_rich":
          return {
            l10nBodyTextInstance: i
              ? o(
                  "WAWebMessageCommunityWelcomeMemberTitle.react",
                ).communityWelcomeMemberTitle()
              : d.jsx(
                  o("WAWebMessageCommunityWelcomeMember.react")
                    .MessageCommunityWelcomeMember,
                  { templateParams: h, clickable: a, author: c, chatId: C.id },
                ),
          };
        case "subgroup_admin_triggered_auto_add":
        case "subgroup_admin_triggered_invite_auto_add":
          return {
            l10nBodyTextInstance: i
              ? o(
                  "WAWebMessageCommunityWelcomeMemberTitle.react",
                ).communityWelcomeMemberTitle()
              : d.jsx(r("WAWebMessageCommunityWelcomeSubgroup.react"), {
                  templateParams: h,
                }),
          };
        case "sub_group_participant_add_rich":
        case "sub_group_invite_rich":
          return {
            l10nBodyTextInstance: i
              ? o(
                  "WAWebMessageCommunitySubgroupWelcomeTitle.react",
                ).communitySubgroupWelcomeTitle({
                  templateParams: h,
                  clickable: a,
                  author: c,
                })
              : d.jsx(
                  o("WAWebMessageCommunitySubgroupWelcome.react")
                    .MessageCommunitySubgroupWelcome,
                  { chatId: C.id, author: c, templateParams: h, clickable: a },
                ),
          };
        case "community_link_parent_group_rich":
          return {
            l10nBodyTextInstance: i
              ? o(
                  "WAWebMessageCommunityLinkGroupTitle.react",
                ).communityLinkGroupTitle({
                  templateParams: h,
                  clickable: a,
                  author: c,
                })
              : d.jsx(
                  o("WAWebMessageCommunityLinkGroup.react")
                    .MessageCommunityLinkGroup,
                  { chatId: C.id, author: c, templateParams: h, clickable: a },
                ),
          };
        case "ephemeral_keep_in_chat":
          return {
            l10nBodyTextInstance: m ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
          };
        case "membership_approval_mode":
        case "membership_approval_request":
        case "created_membership_requests":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatMembershipApprovalNotification",
            ).formatMembershipApprovalNotification(g, c, h),
          };
        case "allow_admin_reports":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatReportToAdminNotification",
            ).formatReportToAdminNotification(c, h),
          };
        case "allow_non_admin_sub_group_creation":
          return {
            l10nBodyTextInstance: r(
              "WAWebFormatAllowNonAdminSubGroupCreationNotification",
            )(C, h),
          };
        case "empty_subgroup_create":
          return {
            l10nBodyTextInstance: i
              ? o(
                  "WAWebMessageCommunityEmptySubgroupWelcomeTitle.react",
                ).communityEmptySubgroupWelcomeTitle(C.formattedTitle)
              : d.jsx(r("WAWebMessageCommunityEmptySubgroupWelcome.react"), {
                  templateParams: h,
                  subgroupChatId: C.id,
                }),
          };
        case "member_add_mode": {
          var D,
            x = !!((D = C.groupMetadata) != null && D.participants.iAmAdmin());
          return {
            l10nBodyTextInstance: r("WAWebFormatMemberAddModeNotification")(
              c,
              x,
              h,
            ),
          };
        }
        case "member_link_mode": {
          var $,
            P = !!(($ = C.groupMetadata) != null && $.participants.iAmAdmin());
          return {
            l10nBodyTextInstance: r("WAWebFormatMemberLinkModeNotification")(
              c,
              P,
              h,
            ),
          };
        }
        case "join_flood_notification": {
          var N,
            M = !!((N = C.groupMetadata) != null && N.participants.iAmAdmin());
          return M
            ? { l10nBodyTextInstance: s._(/*BTDS*/ "") }
            : { l10nBodyTextInstance: null };
        }
        case "created_subgroup_suggestion":
          return {
            l10nBodyTextInstance: r(
              "WAWebFormatCreatedSubgroupSuggestionNotification",
            )(c, h, a),
          };
        case "general_chat_add":
          return {
            l10nBodyTextInstance: i
              ? o(
                  "WAWebMessageCommunityGeneralChatWelcomeTitle.react",
                ).communityGeneralChatWelcomeTitle(C.formattedTitle)
              : d.jsx(r("WAWebMessageCommunityGeneralChatWelcome.react"), {
                  templateParams: h,
                  subgroupChatId: C.id,
                  author: c,
                }),
          };
        case "general_chat_auto_add_disabled":
          return {
            l10nBodyTextInstance: o(
              "WAWebMessageCommunityGeneralChatAutoAddDisabledNotification.react",
            ).communityGeneralChatAutoAddDisabledNotification(
              C.formattedTitle,
              h,
            ),
          };
        case "community_owner_update":
          return {
            l10nBodyTextInstance: o(
              "WAWebFormatCommunityOwnerUpdateNotification",
            ).formatCommunityOwnerUpdateNotification({
              author: c,
              templateParams: h,
              clickable: a,
            }),
          };
        case "is_capi_hosted_group": {
          var w;
          if (((w = C.groupMetadata) == null ? void 0 : w.hasCapi) === !0)
            return {
              l10nBodyTextInstance: "Test capi notification for group chat",
            };
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "wa:groupNotification:not implemented yet",
              ])),
          );
          break;
        }
        case "hidden_group":
          return { l10nBodyTextInstance: s._(/*BTDS*/ "") };
        case "group_default_reactions":
          return {
            l10nBodyTextInstance: r(
              "WAWebGroupDefaultReactionsFormatSystemMessageText",
            )({ msg: l.unsafe(), options: {} }),
          };
        case "member_share_group_history_mode":
          return {
            l10nBodyTextInstance: r(
              "WAWebMemberShareGroupHistoryModeFormatSystemMessageText",
            )({ msg: l.unsafe(), options: {} }),
          };
        case "membership_form":
          return {
            l10nBodyTextInstance: o(
              "WAWebGroupMembershipFormSystemMessageBody",
            ).formatGroupMembershipFormSystemMessageText(l.unsafe(), {
              canShowChangeCta: a,
            }),
          };
        default:
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "wa:groupNotification:unknown message subtype: ",
                "",
              ])),
            g,
          );
          break;
      }
      return { l10nBodyTextInstance: null };
    }
    function f(e) {
      var t = e.participantsClickable,
        n = e.recipients,
        r = e.subjectClickable;
      return n.some(function (e) {
        return o("WAWebSystemMessagesUtils").isMe(e);
      })
        ? s._(/*BTDS*/ "")
        : n.length > 1
          ? o(
              "WAWebFormatManyJoinedViaInviteNotification",
            ).formatManyJoinedViaInviteNotification({
              participantsClickable: t,
              participantsCount: n.length,
            })
          : s._(/*BTDS*/ "", [s._param("name", r)]);
    }
    ((f.displayName = f.name + " [from " + i.id + "]"),
      (l.getMsgTypeAndGroupBodyText = _));
  },
  226,
);
