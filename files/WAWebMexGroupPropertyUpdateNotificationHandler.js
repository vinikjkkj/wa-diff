__d(
  "WAWebMexGroupPropertyUpdateNotificationHandler",
  [
    "WABase64",
    "WALogger",
    "WATimeUtils",
    "WAWebGroupHistoryShareMode",
    "WAWebGroupMemberLinkMode",
    "WAWebGroupReactionSettings",
    "WAWebGroupType",
    "WAWebHandleParsedGroupNotification",
    "WAWebSuspendAppealStatusType",
    "WAWebWidFactory",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      var a,
        i,
        l,
        u,
        d = n.xwa2_notify_group_on_prop_change,
        m = d.id,
        p = d.properties,
        _ = d.update_time,
        f = d.updated_by,
        g = f.id,
        h = f.notify_name,
        y = f.pn,
        C;
      switch (t.OperationName) {
        case "NotificationGroupPropertyUpdate": {
          p.allow_non_admin_sub_group_creation != null &&
            (C = {
              actionType:
                o("WAWebGroupType").GROUP_ACTIONS
                  .ALLOW_NON_ADMIN_SUB_GROUP_CREATION,
              value: p.allow_non_admin_sub_group_creation,
            });
          break;
        }
        case "NotificationGroupHiddenPropertyUpdate":
          C = {
            actionType: o("WAWebGroupType").GROUP_ACTIONS.HIDDEN_GROUP,
            value: (a = p.hidden_group) != null ? a : !1,
          };
          break;
        case "NotificationGroupSafetyCheckPropertyUpdate":
          C = {
            actionType: o("WAWebGroupType").GROUP_ACTIONS.GROUP_SAFETY_CHECK,
            value: (i = p.group_safety_check) != null ? i : !1,
          };
          break;
        case "NotificationGroupMemberLinkPropertyUpdate":
          C = {
            actionType: o("WAWebGroupType").GROUP_ACTIONS.MEMBER_LINK_MODE,
            value: o("WAWebGroupMemberLinkMode").getMemberLinkModeFromMexType(
              p.member_link_mode,
            ),
          };
          break;
        case "NotificationGroupMemberShareGroupHistoryModePropertyUpdate":
          C = {
            actionType:
              o("WAWebGroupType").GROUP_ACTIONS.MEMBER_SHARE_GROUP_HISTORY_MODE,
            value: o(
              "WAWebGroupHistoryShareMode",
            ).getMemberShareGroupHistoryModeFromMexType(
              p.member_share_group_history_mode,
            ),
          };
          break;
        case "NotificationGroupCustomReactionsPropertyUpdate":
          if (!r("justknobx")._("7606") || !("group_custom_reactions" in p))
            return;
          C = {
            actionType:
              o("WAWebGroupType").GROUP_ACTIONS.GROUP_REACTION_SETTINGS,
            value: o(
              "WAWebGroupReactionSettings",
            ).getGroupReactionSettingsFromMex(
              (l = p.group_custom_reactions) == null
                ? void 0
                : l.default_reactions,
            ),
          };
          break;
        case "NotificationGroupMembershipFormPropertyUpdate": {
          var b;
          try {
            var v;
            b = c((v = p.membership_form) == null ? void 0 : v.questions);
          } catch (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[mex][group-prop-update] invalid membership form bytes",
                  ])),
              )
              .tags("mex")
              .catching(r("getErrorSafe")(t))
              .sendLogs("mex-group-property-update-notification-fail");
            return;
          }
          C = {
            actionType: o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_FORM,
            membershipForm: b,
          };
          break;
        }
        case "NotificationGroupAppealStatusUpdate":
          C = {
            actionType: o("WAWebGroupType").GROUP_ACTIONS.SUSPEND_APPEAL,
            appealStatus: o(
              "WAWebSuspendAppealStatusType",
            ).toSuspendAppealStatus(p.appeal_status),
            appealUpdateTime: (u = p.appeal_update_time) != null ? u : null,
          };
          break;
      }
      if (C != null) {
        var S = {
          chatId: o("WAWebWidFactory").createWid(m),
          ts: o("WATimeUtils").castMilliSecondsToUnixTime(Number(_)),
          actions: [C],
          author: g != null ? o("WAWebWidFactory").createWid(g) : null,
          authorPhoneNumber:
            y != null ? o("WAWebWidFactory").createWid(y) : null,
          pushname: h,
          externalId: t.stanzaId,
          offline: t.offline,
          hasIncompleteParticipantInformation: !1,
        };
        try {
          await o(
            "WAWebHandleParsedGroupNotification",
          ).handleParsedGroupNotification(S);
        } catch (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[mex][group-prop-update] update failed",
                ])),
            )
            .tags("mex")
            .sendLogs("mex-group-property-update-notification-fail");
        }
      }
    }
    function c(e) {
      return e == null || e === "" ? null : o("WABase64").decodeB64(e);
    }
    l.mexHandleGroupPropertyUpdate = u;
  },
  98,
);
