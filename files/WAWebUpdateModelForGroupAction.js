__d(
  "WAWebUpdateModelForGroupAction",
  [
    "JSResourceForInteraction",
    "Promise",
    "WALogger",
    "WATimeUtils",
    "WAWebAfterReadUtils",
    "WAWebApiContact",
    "WAWebBackendRuntime",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProfileCollection",
    "WAWebBotUtils",
    "WAWebChatCollection",
    "WAWebChatReadService",
    "WAWebChatSeenBridge",
    "WAWebCommunityActivityCollection",
    "WAWebCommunityActivityModel",
    "WAWebCommunitySubgroupSuggestionsUtils",
    "WAWebEphemeralityUtils",
    "WAWebGroupAgentMembershipRequests",
    "WAWebGroupGatingUtils",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipRequestsService",
    "WAWebGroupMetadataCollection",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
    "WAWebInvalidateEventsAction",
    "WAWebLeaveReasonType",
    "WAWebNux",
    "WAWebNuxAction",
    "WAWebPollsInvalidateChatPollMsgsAction",
    "WAWebRemoveFromFavoritesAction",
    "WAWebUpdateModelsForCommunityAction",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "compactMap",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormMemberTagAction",
      ).__setRef("WAWebUpdateModelForGroupAction"),
      h = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormRefreshAction",
      ).__setRef("WAWebUpdateModelForGroupAction");
    function y(t, a, i) {
      i === void 0 && (i = !1);
      var l = t.chatId,
        p = o("WAWebChatCollection").ChatCollection.get(l);
      if (!p) return (f || (f = n("Promise"))).resolve();
      var _ = r("nullthrows")(p.groupMetadata),
        h = t.author,
        y = t.ts;
      switch (a.actionType) {
        case o("WAWebGroupType").GROUP_ACTIONS.SUBJECT: {
          var S = { name: a.subject };
          (p.contact.set(S), _.set("subject", a.subject));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE: {
          if (!a.jid) break;
          var R = r("WAWebGroupMetadataCollection").assertGet(a.jid);
          if (R.participants.iAmAdmin()) {
            var L = a.participants.map(function (e) {
              var t = e.id;
              return { id: t, isAdmin: !1 };
            });
            R.participants.add(L, { merge: !0 });
          } else
            R.participants.remove(
              a.participants.map(function (e) {
                return e.id;
              }),
            );
          if (
            a.participants.find(function (e) {
              return o("WAWebUserUtils").isMeAccount(e.id);
            })
          ) {
            var E = R.participants
              .filter(function (e) {
                return !e.isAdmin;
              })
              .map(function (e) {
                return e.id;
              });
            R.participants.remove(E);
          }
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_PROMOTE: {
          if (!a.jid) break;
          var k = r("WAWebGroupMetadataCollection").assertGet(a.jid),
            I = a.participants.map(function (e) {
              var t = e.id;
              return { id: t, isAdmin: !0 };
            });
          k.participants.add(I, { merge: !0 });
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.ADD:
        case o("WAWebGroupType").GROUP_ACTIONS.PROMOTE:
        case o("WAWebGroupType").GROUP_ACTIONS.DEMOTE: {
          if (a.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD) {
            _.groupAdder == null && _.set("groupAdder", t.author);
            var T = a.participants.some(function (e) {
                return e.id.isLid();
              }),
              D = o("WAWebGroupMetadataGetters").getIsCag(_),
              x = !!_.isLidAddressingMode;
            if (
              o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() ||
              o("WAWebBotGroupGatingUtils").isTEEGroupBotParticipantAddEnabled()
            ) {
              var $ = o(
                "WAWebBotUtils",
              ).participantListIncludeOpenOrTeeGroupBotWid(a.participants);
              (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
                $.includeOpenMetabot &&
                (_.isOpenBotGroup = !0),
                o(
                  "WAWebBotGroupGatingUtils",
                ).isTEEGroupBotParticipantAddEnabled() &&
                  $.includeTeeMetabot &&
                  (_.isTeeBotGroup = !0));
            }
            if (T && !D && !x) break;
          }
          var P = [],
            N = new Set();
          _.participants.iAmAdmin() ||
          a.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD ||
          a.actionType === o("WAWebGroupType").GROUP_ACTIONS.PROMOTE
            ? ((P = a.participants.map(function (e) {
                var t = e.id;
                return t;
              })),
              a.participants.forEach(function (e) {
                var t = e.id,
                  n = e.isAdmin,
                  r = e.lid;
                (n && N.add(t.toString()),
                  !(r == null || t.isLid()) && _.participants.remove(r));
              }))
            : a.actionType === o("WAWebGroupType").GROUP_ACTIONS.DEMOTE &&
              ((P = a.participants.map(function (e) {
                var t = e.id,
                  n = e.lid;
                return n == null || t.isLid() ? t : n;
              })),
              a.participants.forEach(function (e) {
                var t = e.id,
                  n = e.lid;
                n == null || t.isLid() || _.participants.remove(t);
              }));
          var M = new Map(
              a.participants.map(function (e) {
                return [e.id.toString(), e.groupHistorySentState];
              }),
            ),
            w = new Map(
              a.participants.map(function (e) {
                return [e.id.toString(), e.joinTime];
              }),
            ),
            A = P.map(function (e) {
              var t = M.get(e.toString()),
                n = w.get(e.toString()),
                r = {};
              return (
                t != null && (r.groupHistorySentState = t),
                n != null && n > 0 && (r.joinTime = n),
                babelHelpers.extends(
                  {
                    id: e,
                    isAdmin:
                      a.actionType ===
                        o("WAWebGroupType").GROUP_ACTIONS.PROMOTE ||
                      (a.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD &&
                        N.has(e.toString())),
                  },
                  r,
                )
              );
            });
          (_.participants.add(A, { merge: !0 }),
            a.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD &&
              (P.forEach(function (e) {
                (_.pastParticipants.remove(e),
                  o("WAWebUserUtils").isMeAccount(e) &&
                    _.pastParticipants.reset());
              }),
              _.membershipApprovalMode &&
                P.forEach(function (e) {
                  _.membershipApprovalRequests.remove(e);
                }),
              P.forEach(function (e) {
                r("WAWebGroupMetadataCollection").trigger(
                  "group_participant_change_" + e.toString(),
                  { gid: p.id, collectionIsStale: !0 },
                );
              }),
              a.isParentGroup === !0 &&
                r("WAWebCommunityActivityCollection").add({
                  id: l.toString(),
                  communityId: l,
                  type: o("WAWebCommunityActivityModel").ActivityTypeType
                    .NEW_COMMUNITY,
                  timestamp: y != null ? y : o("WATimeUtils").unixTime(),
                })),
            P.find(function (e) {
              return o("WAWebUserUtils").isMeAccount(e);
            }) &&
              (a.actionType === o("WAWebGroupType").GROUP_ACTIONS.PROMOTE
                ? (C(_, i),
                  _.membershipApprovalMode &&
                    (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                      ? o("WAWebBackendRuntime").runtime(
                          o("WAWebGroupMembershipRequestsService")
                            .GroupMembershipRequestsService,
                        ).queryAndUpdateGroupMembershipApprovalRequests
                      : o("WAWebGroupGetMembershipApprovalRequestsJob")
                          .queryAndUpdateGroupMembershipApprovalRequests)(p.id)
                      .catch(function (t) {
                        o("WALogger")
                          .ERROR(
                            e ||
                              (e = babelHelpers.taggedTemplateLiteralLoose([
                                "[groups] queryAndUpdateGroupMembershipApprovalRequests failed on group action promote: ",
                                "",
                              ])),
                            t,
                          )
                          .sendLogs(
                            "group-action-promote-query-membership-approval-requests-failed",
                          );
                      })
                      .then(function () {
                        return b(p.id, _);
                      }))
                : a.actionType === o("WAWebGroupType").GROUP_ACTIONS.DEMOTE
                  ? (_.invalidateGroupInfoMetadataRequest(),
                    _.membershipApprovalRequests.reset(),
                    (_.membershipForm = null),
                    (_.membershipFormKeyId = null))
                  : v(a) &&
                    g
                      .load()
                      .then(function (e) {
                        var t = e.applyStoredGroupMembershipFormMemberTag;
                        return t(p);
                      })
                      .catch(function (e) {
                        o("WALogger")
                          .ERROR(
                            s ||
                              (s = babelHelpers.taggedTemplateLiteralLoose([
                                "[groups] applying the membership form member tag failed: ",
                                "",
                              ])),
                            e,
                          )
                          .sendLogs("group-action-add-apply-member-tag-failed");
                      })));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REMOVE: {
          var F,
            O = !1,
            B = [],
            W = [];
          if (
            (a.participants.forEach(function (e) {
              var n = e.id,
                r = e.isAdmin,
                a = e.lid,
                i = o("WAWebUserUtils").isMeAccount(n);
              (a != null && i && r === !0 && B.push(a),
                B.push(n),
                W.push({
                  id: n,
                  leaveTs: y,
                  leaveReason: n.equals(t.author)
                    ? o("WAWebLeaveReasonType").LeaveReason.Left
                    : o("WAWebLeaveReasonType").LeaveReason.Removed,
                }),
                i && (O = !0));
            }),
            _.participants.remove(B),
            _.pastParticipants.add(W),
            a.reason !==
              o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE)
          )
            try {
              _.membershipApprovalRequests.remove(
                o(
                  "WAWebGroupAgentMembershipRequests",
                ).selectMuseAgentRequestsOfRemovedMembers(
                  _.membershipApprovalRequests.toArray(),
                  a.participants.flatMap(function (e) {
                    var t = e.id,
                      n = e.lid;
                    return n == null ? [t] : [t, n];
                  }),
                  {
                    getAgentProfile: function (t) {
                      return o(
                        "WAWebBotProfileCollection",
                      ).BotProfileCollection.get(t);
                    },
                    getAlternateUserWid:
                      o("WAWebApiContact").getAlternateUserWid,
                  },
                ),
              );
            } catch (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[groups] remove Muse agent requests of removed members err ",
                      "",
                    ])),
                  e,
                )
                .sendLogs("group-action-remove-muse-agent-requests-failed");
            }
          if (
            o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() ||
            o("WAWebBotGroupGatingUtils").isTEEGroupBotParticipantAddEnabled()
          )
            try {
              var q = o(
                "WAWebBotUtils",
              ).participantListIncludeOpenOrTeeGroupBotWid(a.participants);
              if (
                (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
                  q.includeOpenMetabot &&
                  !_.participants.some(function (e) {
                    return (
                      (e == null ? void 0 : e.id) != null &&
                      o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(e.id)
                    );
                  }) &&
                  (_.isOpenBotGroup = !1),
                o(
                  "WAWebBotGroupGatingUtils",
                ).isTEEGroupBotParticipantAddEnabled() && q.includeTeeMetabot)
              ) {
                var U = _.participants.some(function (e) {
                  var t;
                  return (
                    (e == null || (t = e.id) == null ? void 0 : t.isBot()) ===
                    !0
                  );
                });
                U || (_.isTeeBotGroup = !1);
              }
            } catch (e) {
              o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[bot groups] prev participant state check err ",
                      "",
                    ])),
                  e,
                )
                .sendLogs("bot-groups-error-previous-participant-state");
            }
          (a.reason ===
            o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE &&
            _.participants.add(
              a.participants.map(function (e) {
                var t = e.id,
                  n = e.lid;
                return n == null || t.isLid() ? { id: t } : { id: n };
              }),
              { merge: !0 },
            ),
            a.participants.forEach(function (e) {
              r("WAWebGroupMetadataCollection").trigger(
                "group_participant_change_" + e.id.toString(),
                { gid: p.id },
              );
            }),
            O &&
              (_.invalidateGroupInfoMetadataRequest(),
              o(
                "WAWebPollsInvalidateChatPollMsgsAction",
              ).invalidateChatPollMsgs(p),
              o("WAWebInvalidateEventsAction").invalidateEventMsgsForChat(p),
              o("WAWebRemoveFromFavoritesAction").removeFromFavoritesAction(
                p.id,
                { suppressToast: !0 },
              )));
          var V =
            (F = _.getParentGroupChat()) == null ? void 0 : F.groupMetadata;
          (o("WAWebGroupMetadataGetters").getIsCag(_) &&
            (V == null || V.participants.remove(B),
            V == null || V.pastParticipants.add(W)),
            !_.isParentGroupParticipant() &&
              _.parentGroup &&
              (V == null || V.trigger("exitParentGroup"),
              o(
                "WAWebUpdateModelsForCommunityAction",
              ).updateModelsForExitedCommunity(_.parentGroup)));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MODIFY:
          if (h && a.participants && a.participants.length > 0) {
            var H = h,
              G = a.participants[0].id,
              z = _.participants.remove(H),
              j = !1,
              K = !1;
            z.length && z[0] && ((j = z[0].isAdmin), (K = z[0].isSuperAdmin));
            var Q = { id: G, isAdmin: j, isSuperAdmin: K };
            _.participants.add(Q);
          }
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.INVITE_CODE:
          a.code
            ? (_.inviteCode = a.code)
            : o("WALogger").WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "model:chat:handleGroupAction:invalid invite code: ",
                    " for ",
                    "",
                  ])),
                a.code,
                p.id.toString(),
              );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DESC_ADD:
          _.set({
            desc: a.desc,
            descId: a.descId,
            descTime: a.descTime,
            descOwner: h == null ? void 0 : h.toString(),
          });
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DESC_REMOVE:
          if (_.descId === a.descId) {
            _.set({
              desc: void 0,
              descId: void 0,
              descTime: void 0,
              descOwner: void 0,
            });
            break;
          }
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.RESTRICT:
          _.restrict = !!a.value;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUSPEND: {
          var X = !!a.value;
          (X &&
            !_.suspended &&
            o("WAWebGroupMetadataGetters").getGroupType(_) ===
              o("WAWebGroupType").GroupType.DEFAULT &&
            _.participants.iAmAdmin() &&
            o(
              "WAWebGroupGatingUtils",
            ).isGroupSuspensionAppealsRedesignEnabled() &&
            ((p.unreadCount = -1),
            (o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebChatReadService").ChatReadService,
                ).markConversationUnseen
              : o("WAWebChatSeenBridge").markConversationUnseen)(l)),
            (_.suspended = X),
            X && (_.suspendAppealApprovedSeen = !1),
            o(
              "WAWebUpdateModelsForCommunityAction",
            ).maybeUpdateModelsForCommunitySuspendedStatus(l, X));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.SUSPEND_APPEAL: {
          ((_.suspendAppealStatus = a.appealStatus),
            (_.suspendAppealUpdateTime = a.appealUpdateTime));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.ANNOUNCE:
          _.announce = !!a.value;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.NO_FORWARD:
          _.noFrequentlyForwarded = !!a.value;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.EPHEMERAL: {
          var Y =
            o("WAWebAfterReadUtils").isAfterReadEnabled() &&
            o("WAWebAfterReadUtils").isAfterReadDuration(a.duration);
          (Y
            ? ((_.ephemeralDuration = o(
                "WAWebAfterReadUtils",
              ).getAfterReadFallbackDuration()),
              (_.afterReadDuration = a.duration))
            : ((_.ephemeralDuration = a.duration),
              (_.afterReadDuration = null)),
            (_.disappearingModeTrigger = o(
              "WAWebEphemeralityUtils",
            ).getDisappearingModeTrigger(a.trigger)),
            (_.disappearingModeInitiatedByMe = a.initiatedByMe));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKE_INVITE: {
          var J = [];
          (a.participants.forEach(function (e) {
            var t = e.id;
            _.pendingParticipants.get(t) && J.push(t);
          }),
            _.pendingParticipants.remove(J));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.DELETE:
          a.reason === o("WAWebGroupType").DELETE_REASON.INTEGRITY_DELETE_PARENT
            ? o(
                "WAWebUpdateModelsForCommunityAction",
              ).updateModelsForIntegrityDeactivateCommunity(l)
            : a.reason === o("WAWebGroupType").DELETE_REASON.DELETE_PARENT
              ? o(
                  "WAWebUpdateModelsForCommunityAction",
                ).updateModelsForDeactivateCommunity(l)
              : (_.terminated = !0);
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.GROWTH_UNLOCKED:
          ((_.growthLockExpiration = void 0), (_.growthLockType = void 0));
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.GROWTH_LOCKED:
          a.type === "invite" &&
            ((_.growthLockExpiration = a.expiration),
            (_.growthLockType = a.type));
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.PARENT_GROUP_LINK:
          _.parentGroup = a.groupDatas[0].id;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUB_GROUP_LINK:
          o("WAWebUpdateModelsForCommunityAction").updateModelsForSubgroupLink({
            parentGroupId: p.id,
            subgroups: a.groupDatas,
            timestamp: y,
            author: t.author,
          });
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SIBLING_GROUP_LINK:
          _.parentGroup &&
            o(
              "WAWebUpdateModelsForCommunityAction",
            ).updateModelsForSubgroupLink({
              parentGroupId: _.parentGroup,
              subgroups: a.groupDatas,
              timestamp: y,
              author: t.author,
            });
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.PARENT_GROUP_UNLINK:
          _.parentGroup = void 0;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUB_GROUP_UNLINK:
          o(
            "WAWebUpdateModelsForCommunityAction",
          ).updateModelsForSubgroupUnlink(p.id, a.groupDatas);
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SIBLING_GROUP_UNLINK:
          _.parentGroup &&
            o(
              "WAWebUpdateModelsForCommunityAction",
            ).updateModelsForSubgroupUnlink(_.parentGroup, a.groupDatas);
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_APPROVAL_MODE:
          ((_.membershipApprovalMode = !!a.value),
            a.value || _.membershipApprovalRequests.reset());
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.ALLOW_ADMIN_REPORTS: {
          (_.set("reportToAdminMode", a.value),
            a.value || _.set("lastReportToAdminTimestamp", null));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.ADMIN_REPORT_RECEIVED: {
          _.set("lastReportToAdminTimestamp", a.value);
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_APPROVAL_REQUEST:
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.CREATED_MEMBERSHIP_REQUESTS: {
          var Z = a.requests.map(function (e) {
            return {
              id: e.wid,
              t: y,
              addedBy: r("nullthrows")(h),
              requestMethod: a.requestMethod,
              parentGroupId: a.parentGroupId,
            };
          });
          _.membershipApprovalRequests.add(Z);
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKED_MEMBERSHIP_REQUESTS:
          a.requests.forEach(function (e) {
            _.membershipApprovalRequests.remove(e);
          });
          break;
        case o("WAWebGroupType").GROUP_ACTIONS
          .ALLOW_NON_ADMIN_SUB_GROUP_CREATION:
          _.allowNonAdminSubGroupCreation = !!a.value;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.CREATED_SUBGROUP_SUGGESTION:
          _.subgroupSuggestions.add(
            {
              id: o(
                "WAWebCommunitySubgroupSuggestionsUtils",
              ).getSubgroupSuggestionId(a.id, a.owner),
              groupId: a.id,
              parentGroupId: a.parentGroupId,
              subject: a.subject,
              desc: a.description,
              owner: a.owner,
              t: a.t,
              isExistingGroup: a.isExistingGroup,
              participantCount: a.participantCount,
            },
            { merge: !0 },
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKED_SUB_GROUP_SUGGESTIONS:
          _.subgroupSuggestions.remove(
            a.subgroupSuggestions.map(function (e) {
              var t = e.id,
                n = e.owner;
              return o(
                "WAWebCommunitySubgroupSuggestionsUtils",
              ).getSubgroupSuggestionId(t, n);
            }),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS
          .SUBGROUP_SUGGESTIONS_CHANGE_NUMBER: {
          var ee = r("compactMap")(a.subgroupSuggestions, function (e) {
            return _.subgroupSuggestions.get(
              o(
                "WAWebCommunitySubgroupSuggestionsUtils",
              ).getSubgroupSuggestionId(e, a.oldOwner),
            );
          });
          (_.subgroupSuggestions.remove(ee),
            _.subgroupSuggestions.add(
              ee.map(function (e) {
                return {
                  id: o(
                    "WAWebCommunitySubgroupSuggestionsUtils",
                  ).getSubgroupSuggestionId(e.groupId, a.newOwner),
                  groupId: e.groupId,
                  parentGroupId: e.parentGroupId,
                  subject: e.subject,
                  desc: e.desc,
                  owner: a.newOwner,
                  t: e.t,
                  isExistingGroup: e.isExistingGroup,
                  participantCount: e.participantCount,
                };
              }),
              { merge: !0 },
            ));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBER_ADD_MODE: {
          _.memberAddMode = a.memberAddMode;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBER_LINK_MODE: {
          _.memberLinkMode = a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GENERAL_CHAT_AUTO_ADD_DISABLED: {
          _.generalChatAutoAddDisabled = !0;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.COMMUNITY_OWNER_UPDATE: {
          var te = a.newOwner,
            ne = a.oldOwner,
            re = new Set([te.toString()]),
            oe = o("WAWebApiContact").getAlternateUserWid(
              o("WAWebWidFactory").asUserWidOrThrow(te),
            );
          oe != null && re.add(oe.toString());
          var ae = new Set();
          if (ne) {
            ae.add(ne.toString());
            var ie = o("WAWebApiContact").getAlternateUserWid(
              o("WAWebWidFactory").asUserWidOrThrow(ne),
            );
            if (
              (ie && ae.add(ie.toString()), o("WAWebUserUtils").isMeAccount(ne))
            ) {
              var le = o("WAWebNux").getCommunityAdminPromotionNuxKey(
                _.id.toString(),
              );
              o("WAWebNuxAction").dismissNux(le);
            }
          }
          var se = [];
          (_.participants.forEach(function (e) {
            var t = e.id.toString();
            ae.has(t)
              ? se.push({ id: e.id, isAdmin: !0, isSuperAdmin: !1 })
              : re.has(t) &&
                se.push({ id: e.id, isAdmin: !0, isSuperAdmin: !0 });
          }),
            (_.owner = te),
            _.participants.add(se, { merge: !0 }));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.HIDDEN_GROUP: {
          _.hiddenSubgroup = !!a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROUP_SAFETY_CHECK: {
          _.groupSafetyCheck = !!a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROUP_REACTION_SETTINGS: {
          _.groupReactionSettings = a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS
          .MEMBER_SHARE_GROUP_HISTORY_MODE: {
          _.memberShareGroupHistoryMode = a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_FORM: {
          ((_.membershipForm = a.membershipForm),
            a.membershipFormKeyId !== void 0 &&
              (_.membershipFormKeyId = a.membershipFormKeyId));
          break;
        }
        default:
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "unhandled group notif action in handleGroupAction",
                ])),
            )
            .tags("groups");
          break;
      }
      return (f || (f = n("Promise"))).resolve();
    }
    function C(e, t) {
      if (
        (t && e.trigger("own_participant_promoted"),
        o("WAWebGroupMetadataGetters").getGroupType(e) ===
          o("WAWebGroupType").GroupType.COMMUNITY)
      ) {
        var n = o("WAWebNux").getCommunityAdminPromotionNuxKey(e.id.toString());
        o("WAWebNuxAction")
          .resetNux(n)
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[groups] resetNux failed on community admin promote: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("group-action-promote-reset-nux-failed");
          });
      }
    }
    function b(e, t) {
      !t.membershipApprovalMode ||
        !t.participants.iAmAdmin() ||
        h
          .load()
          .then(function (t) {
            var n = t.refreshGroupMembershipFormAfterPromotion;
            return n(o("WAWebWidFactory").asGroupWidOrThrow(e));
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[groups] membership form refresh failed on group action promote",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-action-promote-refresh-membership-form-failed");
          });
    }
    function v(e) {
      var t = e.actionType;
      return t === o("WAWebGroupType").GROUP_ACTIONS.ADD;
    }
    l.updateModelForGroupAction = y;
  },
  98,
);
