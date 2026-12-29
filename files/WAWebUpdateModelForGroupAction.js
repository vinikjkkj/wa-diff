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
        m = o("WAWebChatCollection").ChatCollection.get(l);
      if (!m) return (f || (f = n("Promise"))).resolve();
      var p = r("nullthrows")(m.groupMetadata),
        _ = t.author,
        h = t.ts;
      switch (a.actionType) {
        case o("WAWebGroupType").GROUP_ACTIONS.SUBJECT: {
          var y = { name: a.subject };
          (m.contact.set(y), p.set("subject", a.subject));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE: {
          if (!a.jid) break;
          var v = r("WAWebGroupMetadataCollection").assertGet(a.jid);
          if (v.participants.iAmAdmin()) {
            var R = a.participants.map(function (e) {
              var t = e.id;
              return { id: t, isAdmin: !1 };
            });
            v.participants.add(R, { merge: !0 });
          } else
            v.participants.remove(
              a.participants.map(function (e) {
                return e.id;
              }),
            );
          if (
            a.participants.find(function (e) {
              return o("WAWebUserUtils").isMeAccount(e.id);
            })
          ) {
            var L = v.participants
              .filter(function (e) {
                return !e.isAdmin;
              })
              .map(function (e) {
                return e.id;
              });
            v.participants.remove(L);
          }
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_PROMOTE: {
          if (!a.jid) break;
          var E = r("WAWebGroupMetadataCollection").assertGet(a.jid),
            k = a.participants.map(function (e) {
              var t = e.id;
              return { id: t, isAdmin: !0 };
            });
          E.participants.add(k, { merge: !0 });
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.ADD:
        case o("WAWebGroupType").GROUP_ACTIONS.PROMOTE:
        case o("WAWebGroupType").GROUP_ACTIONS.DEMOTE: {
          if (a.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD) {
            p.groupAdder == null && p.set("groupAdder", t.author);
            var I = a.participants.some(function (e) {
                return e.id.isLid();
              }),
              T = o("WAWebGroupMetadataGetters").getIsCag(p),
              D = !!p.isLidAddressingMode;
            if (
              o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() ||
              o("WAWebBotGroupGatingUtils").isTEEGroupBotParticipantAddEnabled()
            ) {
              var x = o(
                "WAWebBotUtils",
              ).participantListIncludeOpenOrTeeGroupBotWid(a.participants);
              (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
                x.includeOpenMetabot &&
                (p.isOpenBotGroup = !0),
                o(
                  "WAWebBotGroupGatingUtils",
                ).isTEEGroupBotParticipantAddEnabled() &&
                  x.includeTeeMetabot &&
                  (p.isTeeBotGroup = !0));
            }
            if (I && !T && !D) break;
          }
          var $ = [],
            P = new Set();
          p.participants.iAmAdmin() ||
          a.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD ||
          a.actionType === o("WAWebGroupType").GROUP_ACTIONS.PROMOTE
            ? (($ = a.participants.map(function (e) {
                var t = e.id;
                return t;
              })),
              a.participants.forEach(function (e) {
                var t = e.id,
                  n = e.isAdmin,
                  r = e.lid;
                (n && P.add(t.toString()),
                  !(r == null || t.isLid()) && p.participants.remove(r));
              }))
            : a.actionType === o("WAWebGroupType").GROUP_ACTIONS.DEMOTE &&
              (($ = a.participants.map(function (e) {
                var t = e.id,
                  n = e.lid;
                return n == null || t.isLid() ? t : n;
              })),
              a.participants.forEach(function (e) {
                var t = e.id,
                  n = e.lid;
                n == null || t.isLid() || p.participants.remove(t);
              }));
          var N = new Map(
              a.participants.map(function (e) {
                return [e.id.toString(), e.groupHistorySentState];
              }),
            ),
            M = new Map(
              a.participants.map(function (e) {
                return [e.id.toString(), e.joinTime];
              }),
            ),
            w = $.map(function (e) {
              var t = N.get(e.toString()),
                n = M.get(e.toString()),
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
                        P.has(e.toString())),
                  },
                  r,
                )
              );
            });
          (p.participants.add(w, { merge: !0 }),
            a.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD &&
              ($.forEach(function (e) {
                (p.pastParticipants.remove(e),
                  o("WAWebUserUtils").isMeAccount(e) &&
                    p.pastParticipants.reset());
              }),
              p.membershipApprovalMode &&
                $.forEach(function (e) {
                  p.membershipApprovalRequests.remove(e);
                }),
              $.forEach(function (e) {
                r("WAWebGroupMetadataCollection").trigger(
                  "group_participant_change_" + e.toString(),
                  { gid: m.id, collectionIsStale: !0 },
                );
              }),
              a.isParentGroup === !0 &&
                r("WAWebCommunityActivityCollection").add({
                  id: l.toString(),
                  communityId: l,
                  type: o("WAWebCommunityActivityModel").ActivityTypeType
                    .NEW_COMMUNITY,
                  timestamp: h != null ? h : o("WATimeUtils").unixTime(),
                })),
            $.find(function (e) {
              return o("WAWebUserUtils").isMeAccount(e);
            }) &&
              (a.actionType === o("WAWebGroupType").GROUP_ACTIONS.PROMOTE
                ? (C(p, i), b(m.id, p))
                : a.actionType === o("WAWebGroupType").GROUP_ACTIONS.DEMOTE
                  ? (p.invalidateGroupInfoMetadataRequest(),
                    p.membershipApprovalRequests.reset(),
                    (p.membershipForm = null),
                    (p.membershipFormKeyId = null))
                  : S(a) &&
                    g
                      .load()
                      .then(function (e) {
                        var t = e.applyStoredGroupMembershipFormMemberTag;
                        return t(m);
                      })
                      .catch(function (t) {
                        o("WALogger")
                          .ERROR(
                            e ||
                              (e = babelHelpers.taggedTemplateLiteralLoose([
                                "[groups] applying the membership form member tag failed: ",
                                "",
                              ])),
                            t,
                          )
                          .sendLogs("group-action-add-apply-member-tag-failed");
                      })));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REMOVE: {
          var A,
            F = !1,
            O = [],
            B = [];
          if (
            (a.participants.forEach(function (e) {
              var n = e.id,
                r = e.isAdmin,
                a = e.lid,
                i = o("WAWebUserUtils").isMeAccount(n);
              (a != null && i && r === !0 && O.push(a),
                O.push(n),
                B.push({
                  id: n,
                  leaveTs: h,
                  leaveReason: n.equals(t.author)
                    ? o("WAWebLeaveReasonType").LeaveReason.Left
                    : o("WAWebLeaveReasonType").LeaveReason.Removed,
                }),
                i && (F = !0));
            }),
            p.participants.remove(O),
            p.pastParticipants.add(B),
            a.reason !==
              o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE)
          )
            try {
              p.membershipApprovalRequests.remove(
                o(
                  "WAWebGroupAgentMembershipRequests",
                ).selectMuseAgentRequestsOfRemovedMembers(
                  p.membershipApprovalRequests.toArray(),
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
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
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
              var W = o(
                "WAWebBotUtils",
              ).participantListIncludeOpenOrTeeGroupBotWid(a.participants);
              if (
                (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
                  W.includeOpenMetabot &&
                  !p.participants.some(function (e) {
                    return (
                      (e == null ? void 0 : e.id) != null &&
                      o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(e.id)
                    );
                  }) &&
                  (p.isOpenBotGroup = !1),
                o(
                  "WAWebBotGroupGatingUtils",
                ).isTEEGroupBotParticipantAddEnabled() && W.includeTeeMetabot)
              ) {
                var q = p.participants.some(function (e) {
                  var t;
                  return (
                    (e == null || (t = e.id) == null ? void 0 : t.isBot()) ===
                    !0
                  );
                });
                q || (p.isTeeBotGroup = !1);
              }
            } catch (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[bot groups] prev participant state check err ",
                      "",
                    ])),
                  e,
                )
                .sendLogs("bot-groups-error-previous-participant-state");
            }
          (a.reason ===
            o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE &&
            p.participants.add(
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
                { gid: m.id },
              );
            }),
            F &&
              (p.invalidateGroupInfoMetadataRequest(),
              o(
                "WAWebPollsInvalidateChatPollMsgsAction",
              ).invalidateChatPollMsgs(m),
              o("WAWebInvalidateEventsAction").invalidateEventMsgsForChat(m),
              o("WAWebRemoveFromFavoritesAction").removeFromFavoritesAction(
                m.id,
                { suppressToast: !0 },
              )));
          var U =
            (A = p.getParentGroupChat()) == null ? void 0 : A.groupMetadata;
          (o("WAWebGroupMetadataGetters").getIsCag(p) &&
            (U == null || U.participants.remove(O),
            U == null || U.pastParticipants.add(B)),
            !p.isParentGroupParticipant() &&
              p.parentGroup &&
              (U == null || U.trigger("exitParentGroup"),
              o(
                "WAWebUpdateModelsForCommunityAction",
              ).updateModelsForExitedCommunity(p.parentGroup)));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MODIFY:
          if (_ && a.participants && a.participants.length > 0) {
            var V = _,
              H = a.participants[0].id,
              G = p.participants.remove(V),
              z = !1,
              j = !1;
            G.length && G[0] && ((z = G[0].isAdmin), (j = G[0].isSuperAdmin));
            var K = { id: H, isAdmin: z, isSuperAdmin: j };
            p.participants.add(K);
          }
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.INVITE_CODE:
          a.code
            ? (p.inviteCode = a.code)
            : o("WALogger").WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "model:chat:handleGroupAction:invalid invite code: ",
                    " for ",
                    "",
                  ])),
                a.code,
                m.id.toString(),
              );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DESC_ADD:
          p.set({
            desc: a.desc,
            descId: a.descId,
            descTime: a.descTime,
            descOwner: _ == null ? void 0 : _.toString(),
          });
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DESC_REMOVE:
          if (p.descId === a.descId) {
            p.set({
              desc: void 0,
              descId: void 0,
              descTime: void 0,
              descOwner: void 0,
            });
            break;
          }
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.RESTRICT:
          p.restrict = !!a.value;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUSPEND: {
          var Q = !!a.value;
          (Q &&
            !p.suspended &&
            o("WAWebGroupMetadataGetters").getGroupType(p) ===
              o("WAWebGroupType").GroupType.DEFAULT &&
            p.participants.iAmAdmin() &&
            o(
              "WAWebGroupGatingUtils",
            ).isGroupSuspensionAppealsRedesignEnabled() &&
            ((m.unreadCount = -1),
            (o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebChatReadService").ChatReadService,
                ).markConversationUnseen
              : o("WAWebChatSeenBridge").markConversationUnseen)(l)),
            (p.suspended = Q),
            Q && (p.suspendAppealApprovedSeen = !1),
            o(
              "WAWebUpdateModelsForCommunityAction",
            ).maybeUpdateModelsForCommunitySuspendedStatus(l, Q));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.SUSPEND_APPEAL: {
          ((p.suspendAppealStatus = a.appealStatus),
            (p.suspendAppealUpdateTime = a.appealUpdateTime));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.ANNOUNCE:
          p.announce = !!a.value;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.NO_FORWARD:
          p.noFrequentlyForwarded = !!a.value;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.EPHEMERAL: {
          var X =
            o("WAWebAfterReadUtils").isAfterReadEnabled() &&
            o("WAWebAfterReadUtils").isAfterReadDuration(a.duration);
          (X
            ? ((p.ephemeralDuration = o(
                "WAWebAfterReadUtils",
              ).getAfterReadFallbackDuration()),
              (p.afterReadDuration = a.duration))
            : ((p.ephemeralDuration = a.duration),
              (p.afterReadDuration = null)),
            (p.disappearingModeTrigger = o(
              "WAWebEphemeralityUtils",
            ).getDisappearingModeTrigger(a.trigger)),
            (p.disappearingModeInitiatedByMe = a.initiatedByMe));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKE_INVITE: {
          var Y = [];
          (a.participants.forEach(function (e) {
            var t = e.id;
            p.pendingParticipants.get(t) && Y.push(t);
          }),
            p.pendingParticipants.remove(Y));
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
              : (p.terminated = !0);
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.GROWTH_UNLOCKED:
          ((p.growthLockExpiration = void 0), (p.growthLockType = void 0));
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.GROWTH_LOCKED:
          a.type === "invite" &&
            ((p.growthLockExpiration = a.expiration),
            (p.growthLockType = a.type));
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.PARENT_GROUP_LINK:
          p.parentGroup = a.groupDatas[0].id;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUB_GROUP_LINK:
          o("WAWebUpdateModelsForCommunityAction").updateModelsForSubgroupLink({
            parentGroupId: m.id,
            subgroups: a.groupDatas,
            timestamp: h,
            author: t.author,
          });
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SIBLING_GROUP_LINK:
          p.parentGroup &&
            o(
              "WAWebUpdateModelsForCommunityAction",
            ).updateModelsForSubgroupLink({
              parentGroupId: p.parentGroup,
              subgroups: a.groupDatas,
              timestamp: h,
              author: t.author,
            });
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.PARENT_GROUP_UNLINK:
          p.parentGroup = void 0;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUB_GROUP_UNLINK:
          o(
            "WAWebUpdateModelsForCommunityAction",
          ).updateModelsForSubgroupUnlink(m.id, a.groupDatas);
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SIBLING_GROUP_UNLINK:
          p.parentGroup &&
            o(
              "WAWebUpdateModelsForCommunityAction",
            ).updateModelsForSubgroupUnlink(p.parentGroup, a.groupDatas);
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_APPROVAL_MODE:
          ((p.membershipApprovalMode = !!a.value),
            a.value || p.membershipApprovalRequests.reset());
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.ALLOW_ADMIN_REPORTS: {
          (p.set("reportToAdminMode", a.value),
            a.value || p.set("lastReportToAdminTimestamp", null));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.ADMIN_REPORT_RECEIVED: {
          p.set("lastReportToAdminTimestamp", a.value);
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_APPROVAL_REQUEST:
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.CREATED_MEMBERSHIP_REQUESTS: {
          var J = a.requests.map(function (e) {
            return {
              id: e.wid,
              t: h,
              addedBy: r("nullthrows")(_),
              requestMethod: a.requestMethod,
              parentGroupId: a.parentGroupId,
            };
          });
          p.membershipApprovalRequests.add(J);
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKED_MEMBERSHIP_REQUESTS:
          a.requests.forEach(function (e) {
            p.membershipApprovalRequests.remove(e);
          });
          break;
        case o("WAWebGroupType").GROUP_ACTIONS
          .ALLOW_NON_ADMIN_SUB_GROUP_CREATION:
          p.allowNonAdminSubGroupCreation = !!a.value;
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.CREATED_SUBGROUP_SUGGESTION:
          p.subgroupSuggestions.add(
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
          p.subgroupSuggestions.remove(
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
          var Z = r("compactMap")(a.subgroupSuggestions, function (e) {
            return p.subgroupSuggestions.get(
              o(
                "WAWebCommunitySubgroupSuggestionsUtils",
              ).getSubgroupSuggestionId(e, a.oldOwner),
            );
          });
          (p.subgroupSuggestions.remove(Z),
            p.subgroupSuggestions.add(
              Z.map(function (e) {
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
          p.memberAddMode = a.memberAddMode;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBER_LINK_MODE: {
          p.memberLinkMode = a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GENERAL_CHAT_AUTO_ADD_DISABLED: {
          p.generalChatAutoAddDisabled = !0;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.COMMUNITY_OWNER_UPDATE: {
          var ee = a.newOwner,
            te = a.oldOwner,
            ne = new Set([ee.toString()]),
            re = o("WAWebApiContact").getAlternateUserWid(
              o("WAWebWidFactory").asUserWidOrThrow(ee),
            );
          re != null && ne.add(re.toString());
          var oe = new Set();
          if (te) {
            oe.add(te.toString());
            var ae = o("WAWebApiContact").getAlternateUserWid(
              o("WAWebWidFactory").asUserWidOrThrow(te),
            );
            if (
              (ae && oe.add(ae.toString()), o("WAWebUserUtils").isMeAccount(te))
            ) {
              var ie = o("WAWebNux").getCommunityAdminPromotionNuxKey(
                p.id.toString(),
              );
              o("WAWebNuxAction").dismissNux(ie);
            }
          }
          var le = [];
          (p.participants.forEach(function (e) {
            var t = e.id.toString();
            oe.has(t)
              ? le.push({ id: e.id, isAdmin: !0, isSuperAdmin: !1 })
              : ne.has(t) &&
                le.push({ id: e.id, isAdmin: !0, isSuperAdmin: !0 });
          }),
            (p.owner = ee),
            p.participants.add(le, { merge: !0 }));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.HIDDEN_GROUP: {
          p.hiddenSubgroup = !!a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROUP_SAFETY_CHECK: {
          p.groupSafetyCheck = !!a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROUP_REACTION_SETTINGS: {
          p.groupReactionSettings = a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS
          .MEMBER_SHARE_GROUP_HISTORY_MODE: {
          p.memberShareGroupHistoryMode = a.value;
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_FORM: {
          ((p.membershipForm = a.membershipForm),
            a.membershipFormKeyId !== void 0 &&
              (p.membershipFormKeyId = a.membershipFormKeyId));
          break;
        }
        default:
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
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
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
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
      t.membershipApprovalMode &&
        (o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupMembershipRequestsService")
                .GroupMembershipRequestsService,
            ).queryAndUpdateGroupMembershipApprovalRequests
          : o("WAWebGroupGetMembershipApprovalRequestsJob")
              .queryAndUpdateGroupMembershipApprovalRequests)(e)
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[groups] queryAndUpdateGroupMembershipApprovalRequests failed on group action promote: ",
                    "",
                  ])),
                e,
              )
              .sendLogs(
                "group-action-promote-query-membership-approval-requests-failed",
              );
          })
          .then(function () {
            return v(e, t);
          });
    }
    function v(e, t) {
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
    function S(e) {
      var t = e.actionType;
      return t === o("WAWebGroupType").GROUP_ACTIONS.ADD;
    }
    l.updateModelForGroupAction = y;
  },
  98,
);
