__d(
  "WAWebUpdateDbForGroupActionApi",
  [
    "JSResourceForInteraction",
    "WAFilteredCatch",
    "WALogger",
    "WATimeUtils",
    "WAWebAfterReadUtils",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebApiParticipantStore",
    "WAWebApiSubgroupSuggestionStore",
    "WAWebBackendApi",
    "WAWebBotGroupGatingUtils",
    "WAWebBotUtils",
    "WAWebDBCommunity",
    "WAWebDBCommunityTypes",
    "WAWebDBGroupsGroupMetadata",
    "WAWebDBParticipantTypes",
    "WAWebDBRevokeInviteV4",
    "WAWebEphemeralityUtils",
    "WAWebGroupDatabaseJob",
    "WAWebGroupHistoryParticipantJob",
    "WAWebGroupMembershipApprovalRequestsJob",
    "WAWebGroupMetadataGetters",
    "WAWebGroupParticipantsJob",
    "WAWebGroupQueryBridge",
    "WAWebGroupType",
    "WAWebGroupsParticipantsApi",
    "WAWebHandlePushnameUpdate",
    "WAWebIncompatibleAgentRequestsRejectTriggers",
    "WAWebLidMigrationUtils",
    "WAWebNux",
    "WAWebQueryAndUpdateSubgroupSuggestionsJob",
    "WAWebRemoveStoredMuseAgentRequests",
    "WAWebSubgroupSuggestionsJob",
    "WAWebSyncGroupBotSupportFields",
    "WAWebUpdateDbForCommunityAction",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebWidFactory",
    "getErrorSafe",
    "isStringNullOrEmpty",
    "justknobx",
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
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormAnswersJob",
      ).__setRef("WAWebUpdateDbForGroupActionApi");
    async function D(t, n, a) {
      (a === void 0 && (a = !1),
        o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "inside _handleGroupActionMD",
              ])),
          )
          .tags("groups"));
      var i = t.chatId,
        l = t.author,
        k = t.pushname,
        I = t.ts,
        D = I === void 0 ? Date.now() / 1e3 : I;
      (l &&
        !r("isStringNullOrEmpty")(k) &&
        o("WAWebHandlePushnameUpdate")
          .updatePushname(l, k, a)
          .catch(function (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "updateDBForGroupAction: updatePushname failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }),
        r("justknobx")._("3188") && x(i, a));
      var w = [];
      switch (n.actionType) {
        case o("WAWebGroupType").GROUP_ACTIONS.ADD:
          if (
            (w.push(
              o("WAWebGroupParticipantsJob")
                .addParticipantsJob({
                  group: i,
                  isOffline: a,
                  participants: n.participants,
                  reason: n.reason,
                })
                .catch(
                  o("WAFilteredCatch").filteredCatch(
                    o("WAWebDBParticipantTypes").GroupUnSyncedError,
                    function () {
                      (o("WALogger").WARN(
                        u ||
                          (u = babelHelpers.taggedTemplateLiteralLoose([
                            "addParticipants: out-of-sync group notification",
                          ])),
                      ),
                        N(i, a));
                    },
                  ),
                ),
            ),
            w.push(
              o(
                "WAWebGroupMembershipApprovalRequestsJob",
              ).removeMembershipApprovalRequestsJob(
                i,
                n.participants.map(function (e) {
                  return e.id;
                }),
                a,
              ),
            ),
            w.push(
              o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(i, {
                groupAdder: l == null ? void 0 : l.toString(),
              }),
            ),
            w.push(
              o(
                "WAWebGroupHistoryParticipantJob",
              ).updateGroupHistoryParticipantMetadataOnJoin(i, n.participants),
            ),
            o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() ||
              o(
                "WAWebBotGroupGatingUtils",
              ).isTEEGroupBotParticipantAddEnabled())
          ) {
            var A = o(
              "WAWebBotUtils",
            ).participantListIncludeOpenOrTeeGroupBotWid(n.participants);
            (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
              A.includeOpenMetabot &&
              w.push(
                o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                  i,
                  { isOpenBotGroup: !0 },
                  a,
                ),
              ),
              o(
                "WAWebBotGroupGatingUtils",
              ).isTEEGroupBotParticipantAddEnabled() &&
                A.includeTeeMetabot &&
                w.push(
                  o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                    i,
                    { isTeeBotGroup: !0 },
                    a,
                  ),
                ));
          }
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.REMOVE: {
          var F = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(i);
          if (F == null) break;
          var O =
              n.reason !==
                o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE &&
              n.participants.some(function (e) {
                var t = e.id;
                return o("WAWebUserUtils").isMeAccount(t);
              }) &&
              (await o("WAWebDBCommunity").isLastJoinedSubgroup(F)),
            B = function (r, i) {
              return o("WAWebGroupParticipantsJob")
                .removeParticipantsJob(
                  r,
                  n.participants,
                  D,
                  t.author,
                  n.reason,
                  i,
                  a,
                )
                .catch(
                  o("WAFilteredCatch").filteredCatch(
                    o("WAWebDBParticipantTypes").GroupUnSyncedError,
                    function () {
                      (o("WALogger").WARN(
                        c ||
                          (c = babelHelpers.taggedTemplateLiteralLoose([
                            "removeParticipants: out-of-sync group notification",
                          ])),
                      ),
                        N(r, a));
                    },
                  ),
                );
            };
          if (
            (w.push(B(i, F)),
            n.reason !==
              o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE &&
              w.push(
                o(
                  "WAWebRemoveStoredMuseAgentRequests",
                ).removeStoredMuseAgentRequestsOfRemovedMembers(
                  i,
                  n.participants.flatMap(function (e) {
                    var t = e.id,
                      n = e.lid;
                    return n == null ? [t] : [t, n];
                  }),
                  a,
                ),
              ),
            o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
              o("WAWebBotUtils").participantListIncludeOpenOrTeeGroupBotWid(
                n.participants,
              ).includeOpenMetabot &&
              w.push(
                o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                  i,
                  { isOpenBotGroup: !1 },
                  a,
                ),
              ),
            w.push(
              o(
                "WAWebGroupHistoryParticipantJob",
              ).clearGroupHistoryParticipantStateOnRemove(i, n.participants),
            ),
            F.defaultSubgroup === !0 && F.parentGroup != null)
          ) {
            var W = o("WAWebWidFactory").createWid(F.parentGroup),
              q = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(W);
            q && w.push(B(W, q));
          }
          if (
            n.participants.find(function (e) {
              var t = e.id;
              return o("WAWebUserUtils").isMeAccount(t);
            })
          ) {
            var U = await o(
              "WAWebUpdateDbForCommunityAction",
            ).databaseUpdatesForSelfRemovedFromGroup(
              i,
              F == null ? void 0 : F.parentGroup,
              O,
            );
            w.push.apply(w, U);
          }
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.DEMOTE: {
          var V = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(i);
          if (V == null) break;
          (n.participants.find(function (e) {
            var t = e.id;
            return o("WAWebUserUtils").isMeAccount(t);
          }) &&
            (o("WAWebApiParticipantStore").setAdminshipCache(i.toString(), !1),
            w.push(
              o(
                "WAWebApiMembershipApprovalRequestStore",
              ).removeAllMembershipApprovalRequests(i),
            ),
            w.push(
              o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                i,
                { membershipForm: null, membershipFormKeyId: null },
                a,
              ),
            ),
            await P(V, i)),
            w.push(
              o("WAWebGroupParticipantsJob")
                .demoteParticipantsJob({
                  group: i,
                  groupMetadata: V,
                  isOffline: a,
                  participants: n.participants,
                })
                .catch(
                  o("WAFilteredCatch").filteredCatch(
                    o("WAWebDBParticipantTypes").GroupUnSyncedError,
                    function () {
                      (o("WALogger").WARN(
                        d ||
                          (d = babelHelpers.taggedTemplateLiteralLoose([
                            "removeParticipants: out-of-sync group notification",
                          ])),
                      ),
                        N(i, a));
                    },
                  ),
                ),
            ));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.PROMOTE: {
          var H = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(i);
          if (H == null) break;
          if (
            n.participants.find(function (e) {
              var t = e.id;
              return o("WAWebUserUtils").isMeAccount(t);
            })
          ) {
            if (
              H != null &&
              o("WAWebGroupMetadataGetters").getGroupType(H) ===
                o("WAWebGroupType").GroupType.COMMUNITY
            ) {
              var G = o("WAWebNux").getCommunityAdminPromotionNuxKey(
                H.id.toString(),
              );
              M(G);
            }
            (o("WAWebApiParticipantStore").setAdminshipCache(i.toString(), !0),
              await P(H, i));
          }
          w.push(
            o("WAWebGroupParticipantsJob")
              .promoteParticipantsJob(i, n.participants, H, a)
              .catch(
                o("WAFilteredCatch").filteredCatch(
                  o("WAWebDBParticipantTypes").GroupUnSyncedError,
                  function () {
                    (o("WALogger").WARN(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "removeParticipants: out-of-sync group notification",
                        ])),
                    ),
                      N(i, a));
                  },
                ),
              ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_PROMOTE: {
          if (!n.jid) break;
          var z = n.jid,
            j = await o("WAWebApiParticipantStore").isCurrentUserGroupAdmin(
              z.toString(),
            );
          j ||
            w.push(
              o("WAWebGroupParticipantsJob")
                .promoteCommunityParticipantsJob(z, n.participants, a)
                .catch(
                  o("WAFilteredCatch").filteredCatch(
                    o("WAWebDBParticipantTypes").GroupUnSyncedError,
                    function () {
                      (o("WALogger").WARN(
                        p ||
                          (p = babelHelpers.taggedTemplateLiteralLoose([
                            "linkedGroupPromote: out-of-sync group notification",
                          ])),
                      ),
                        N(z, a));
                    },
                  ),
                ),
            );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE: {
          if (!n.jid) break;
          var K = n.jid,
            Q = await o("WAWebApiParticipantStore").isCurrentUserGroupAdmin(
              K.toString(),
            );
          Q ||
            w.push(
              o("WAWebGroupParticipantsJob")
                .demoteCommunityParticipantsJob({
                  group: K,
                  isOffline: a,
                  participants: n.participants,
                })
                .catch(
                  o("WAFilteredCatch").filteredCatch(
                    o("WAWebDBParticipantTypes").GroupUnSyncedError,
                    function () {
                      (o("WALogger").WARN(
                        _ ||
                          (_ = babelHelpers.taggedTemplateLiteralLoose([
                            "linkedGroupDemote: out-of-sync group notification",
                          ])),
                      ),
                        N(K, a));
                    },
                  ),
                ),
            );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKE_INVITE: {
          var X = o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
            Y = o("WAWebUserUtils").getMeLidUserOrThrow().toString(),
            J = l == null ? void 0 : l.toString();
          if (r("isStringNullOrEmpty")(J) || l == null) {
            o("WALogger").WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "Received revoke without an admin jid ",
                  "",
                ])),
              n,
            );
            return;
          }
          var Z = o("WAWebUserUtils").isMeAccount(l),
            ee = [];
          if (Z)
            ee = n.participants.map(function (e) {
              return {
                from: J,
                to: e.id.toString(),
                groupId: i.toString(),
                expiration: e.expiration,
              };
            });
          else {
            var te,
              ne,
              re = n.participants.find(function (e) {
                return o("WAWebUserUtils").isMeAccount(e.id);
              });
            if (!re) {
              o("WALogger")
                .ERROR(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-invites] revoke from ",
                      ", user not in list",
                    ])),
                  J,
                )
                .sendLogs("bad-revoke");
              return;
            }
            var oe = o("WAWebWidFactory").asUserWidOrThrow(l),
              ae =
                (te = o("WAWebLidMigrationUtils").toPn(oe)) == null
                  ? void 0
                  : te.toString(),
              ie =
                (ne = o("WAWebLidMigrationUtils").toLid(oe)) == null
                  ? void 0
                  : ne.toString();
            if (r("isStringNullOrEmpty")(ie)) {
              o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-invites] revoke from other user",
                  ])),
              );
              var le =
                "[group-invites] failed to get lid mapping for *incoming* group invite *revoke*";
              o("WALogger")
                .ERROR(
                  y || (y = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                  le,
                )
                .sendLogs(le);
            }
            ((ee = [
              {
                from: ie != null ? ie : "",
                to: Y,
                groupId: i.toString(),
                expiration: re.expiration,
              },
            ]),
              X != null &&
                ee.push({
                  from: ae != null ? ae : "",
                  to: X.toString(),
                  groupId: i.toString(),
                  expiration: re.expiration,
                }));
          }
          (await Promise.all(
            ee.map(function (e) {
              return o("WAWebDBRevokeInviteV4").revokeGroupInviteV4({
                expiration: e.expiration,
                from: e.from,
                groupId: e.groupId,
                to: e.to,
              });
            }),
          ),
            Z &&
              o("WAWebBackendApi").frontendFireAndForget(
                "msgCollectionTrigger",
                { name: "group_invite_v4_revoked" },
              ));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MODIFY:
          if (n.participants.length !== 1) {
            o("WALogger").WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "_handleGroupActionMD: expected 1 participant, got ",
                  "",
                ])),
              n.participants.length,
            );
            break;
          }
          w.push(
            o("WAWebGroupDatabaseJob")
              .modifyGroupParticipantJob(
                i,
                r("nullthrows")(l),
                n.participants[0].id,
              )
              .catch(
                o("WAFilteredCatch").filteredCatch(
                  o("WAWebDBParticipantTypes").GroupUnSyncedError,
                  function () {
                    (o("WALogger").WARN(
                      b ||
                        (b = babelHelpers.taggedTemplateLiteralLoose([
                          "modifyGroupParticipant: out-of-sync group notification",
                        ])),
                    ),
                      N(i, a));
                  },
                ),
              ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUBJECT:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { subject: n.subject },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DESC_ADD:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              {
                desc: n.desc,
                descId: n.descId,
                descTime: n.descTime,
                descOwner: l == null ? void 0 : l.toString(),
              },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DESC_REMOVE:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              {
                desc: void 0,
                descId: void 0,
                descTime: void 0,
                descOwner: void 0,
              },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.RESTRICT:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { restrict: !!n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUSPEND: {
          var se = !!n.value;
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              babelHelpers.extends(
                { suspended: se },
                se ? { suspendAppealApprovedSeen: !1 } : null,
              ),
              a,
            ),
          );
          var ue = await o(
            "WAWebUpdateDbForCommunityAction",
          ).maybeUpdateCommunitySuspendedStatus(i, se, a);
          w.push.apply(w, ue);
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.SUSPEND_APPEAL: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              {
                suspendAppealStatus: n.appealStatus,
                suspendAppealUpdateTime: n.appealUpdateTime,
              },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.ANNOUNCE:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { announce: !!n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.NO_FORWARD:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { noFrequentlyForwarded: !!n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.EPHEMERAL: {
          var ce =
              o("WAWebAfterReadUtils").isAfterReadEnabled() &&
              o("WAWebAfterReadUtils").isAfterReadDuration(n.duration),
            de = ce
              ? o("WAWebAfterReadUtils").getAfterReadFallbackDuration()
              : n.duration,
            me = ce ? n.duration : null,
            pe = o("WAWebEphemeralityUtils").getDisappearingModeTrigger(
              n.trigger,
            );
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              {
                ephemeralDuration: de,
                afterReadDuration: me,
                disappearingModeTrigger: pe != null ? pe : void 0,
                disappearingModeInitiatedByMe: n.initiatedByMe,
              },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.INVITE_CODE:
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DELETE_PARENT_GROUP_UNLINK:
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DELETE:
          if (
            n.reason ===
            o("WAWebGroupType").DELETE_REASON.INTEGRITY_DELETE_PARENT
          ) {
            var _e = await o(
              "WAWebUpdateDbForCommunityAction",
            ).databaseUpdatesForIntegrityDeactivateCommunity(i, a);
            w.push.apply(w, _e);
          } else if (
            n.reason === o("WAWebGroupType").DELETE_REASON.DELETE_PARENT
          ) {
            var fe = await o(
              "WAWebUpdateDbForCommunityAction",
            ).databaseUpdatesForDeactivateCommunity(i, a);
            w.push.apply(w, fe);
          } else
            w.push(
              o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                i,
                { terminated: !0 },
                a,
              ),
            );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.GROWTH_UNLOCKED:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { growthLockExpiration: void 0, growthLockType: void 0 },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.GROWTH_LOCKED:
          n.type === "invite" &&
            w.push(
              o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                i,
                { growthLockExpiration: n.expiration, growthLockType: n.type },
                a,
              ),
            );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.PARENT_GROUP_LINK: {
          var ge = n.groupDatas[0].id;
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { parentGroup: ge.toString() },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.SUB_GROUP_LINK:
          w.push(
            o("WAWebDBCommunity").persistCommunityLink({
              action: o("WAWebDBCommunityTypes").CommunityLinkOperation
                .SubGroupLink,
              chatId: i,
              isOffline: a,
              subgroups: n.groupDatas,
            }),
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { lastActivityTimestamp: o("WATimeUtils").unixTime() },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SIBLING_GROUP_LINK:
          w.push(
            o("WAWebDBCommunity").persistCommunityLink({
              action: o("WAWebDBCommunityTypes").CommunityLinkOperation
                .SiblingGroupLink,
              chatId: i,
              isOffline: a,
              subgroups: n.groupDatas,
            }),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.PARENT_GROUP_UNLINK:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { parentGroup: void 0 },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUB_GROUP_UNLINK:
          w.push(
            o("WAWebDBCommunity").persistCommunityLink({
              action: o("WAWebDBCommunityTypes").CommunityLinkOperation
                .SubGroupUnlink,
              chatId: i,
              isOffline: a,
              subgroups: n.groupDatas,
            }),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SIBLING_GROUP_UNLINK:
          w.push(
            o("WAWebDBCommunity").persistCommunityLink({
              action: o("WAWebDBCommunityTypes").CommunityLinkOperation
                .SiblingGroupUnlink,
              chatId: i,
              isOffline: a,
              subgroups: n.groupDatas,
            }),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_APPROVAL_MODE:
          (w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { membershipApprovalMode: n.value },
              a,
            ),
          ),
            n.value ||
              w.push(
                o(
                  "WAWebApiMembershipApprovalRequestStore",
                ).removeAllMembershipApprovalRequests(i),
              ));
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_APPROVAL_REQUEST:
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.ALLOW_ADMIN_REPORTS:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              babelHelpers.extends(
                { reportToAdminMode: n.value },
                !n.value && { lastReportToAdminTimestamp: null },
              ),
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.ADMIN_REPORT_RECEIVED:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { lastReportToAdminTimestamp: n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.CREATED_MEMBERSHIP_REQUESTS:
          {
            w.push(
              o(
                "WAWebApiMembershipApprovalRequestStore",
              ).addMembershipApprovalRequests(
                i,
                n.requests.map(function (e) {
                  var t = e.wid;
                  return {
                    id: t,
                    t: D,
                    addedBy: r("nullthrows")(l),
                    requestMethod: n.requestMethod,
                    parentGroupId: n.parentGroupId,
                  };
                }),
              ),
            );
            var he = o("WAWebNux").getMembershipApprovalRequestsBannerNuxKey(
              i.toString(),
            );
            M(he);
          }
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKED_MEMBERSHIP_REQUESTS:
          w.push(
            o(
              "WAWebGroupMembershipApprovalRequestsJob",
            ).removeMembershipApprovalRequestsJob(i, n.requests, a),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS
          .ALLOW_NON_ADMIN_SUB_GROUP_CREATION:
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { allowNonAdminSubGroupCreation: !!n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.CREATED_SUBGROUP_SUGGESTION: {
          var ye;
          w.push(
            o("WAWebApiSubgroupSuggestionStore").addSubgroupSuggestions(i, [
              {
                id: n.id,
                parentGroupId: n.parentGroupId,
                subject: n.subject,
                desc: n.description,
                owner: n.owner,
                t: n.t,
                isExistingGroup: (ye = n.isExistingGroup) != null ? ye : !1,
                participantCount: n.participantCount,
                hiddenSubgroup: n.hiddenSubgroup,
              },
            ]),
          );
          var Ce = o("WAWebNux").getSubgroupSuggestionsBannerNuxKey(
            i.toString(),
          );
          M(Ce);
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKED_SUB_GROUP_SUGGESTIONS:
          w.push(
            o("WAWebSubgroupSuggestionsJob").removeSubgroupSuggestionsJob(
              n.subgroupSuggestions.map(function (e) {
                var t = e.id,
                  r = e.owner;
                return { parentGroupId: n.parentGroupId, id: t, owner: r };
              }),
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS
          .SUBGROUP_SUGGESTIONS_CHANGE_NUMBER:
          w.push(
            o(
              "WAWebApiSubgroupSuggestionStore",
            ).updateOwnerInSubgroupSuggestions({
              newOwner: n.newOwner,
              oldOwner: n.oldOwner,
              parentGroupId: n.parentGroupId,
              subgroupSuggestions: n.subgroupSuggestions,
            }),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBER_ADD_MODE: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { memberAddMode: n.memberAddMode },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBER_LINK_MODE: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { memberLinkMode: n.value },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GENERAL_CHAT_AUTO_ADD_DISABLED: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { generalChatAutoAddDisabled: !0 },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.COMMUNITY_OWNER_UPDATE: {
          w.push(
            o("WAWebGroupParticipantsJob")
              .setGroupSuperAdminJob(i, n.newOwner)
              .catch(
                o("WAFilteredCatch").filteredCatch(
                  o("WAWebDBParticipantTypes").GroupUnSyncedError,
                  function () {
                    (o("WALogger").WARN(
                      v ||
                        (v = babelHelpers.taggedTemplateLiteralLoose([
                          "communityOwnerUpdate: out-of-sync group notification",
                        ])),
                    ),
                      N(i, a));
                  },
                ),
              ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.HIDDEN_GROUP: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(i, {
              hiddenSubgroup: !!n.value,
            }),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROUP_SAFETY_CHECK: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(i, {
              groupSafetyCheck: !!n.value,
            }),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROUP_REACTION_SETTINGS: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { groupReactionSettings: n.value },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS
          .MEMBER_SHARE_GROUP_HISTORY_MODE: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { memberShareGroupHistoryMode: n.value },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_FORM: {
          w.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              n.membershipFormKeyId !== void 0
                ? {
                    membershipForm: n.membershipForm,
                    membershipFormKeyId: n.membershipFormKeyId,
                  }
                : { membershipForm: n.membershipForm },
              a,
            ),
          );
          break;
        }
        default:
          o("WALogger")
            .ERROR(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "[handleGroupActionMD] unhandled action ",
                  "",
                ])),
              JSON.stringify(n),
            )
            .tags("groups");
          break;
      }
      (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
        t.hasIncompleteParticipantInformation === !0 &&
        w.push(
          o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
            i,
            { hasIncompleteParticipantInformation: !0 },
            a,
          ),
        ),
        await Promise.all(w),
        n.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD &&
          ($(i, n.participants)
            .then(function (e) {
              return o(
                "WAWebSyncGroupBotSupportFields",
              ).maybeLazySyncGroupBotSupportFields(e, [], {
                endFetchPause: !0,
                sourceGroupWid: i,
              });
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  R ||
                    (R = babelHelpers.taggedTemplateLiteralLoose([
                      "updateDBForGroupAction: failed to refresh added agent profiles",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-action-refresh-agent-profiles-error");
            }),
          o(
            "WAWebIncompatibleAgentRequestsRejectTriggers",
          ).startIncompatibleAgentRequestRejectsAfterAddNotification(
            i,
            n.participants.map(function (e) {
              var t = e.id;
              return t;
            }),
          )),
        n.actionType ===
          o("WAWebGroupType").GROUP_ACTIONS.CREATED_MEMBERSHIP_REQUESTS &&
          T.load()
            .then(function (e) {
              return e.scheduleGroupMembershipFormAnswersRefetch(i, {
                debounced: !0,
              });
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  L ||
                    (L = babelHelpers.taggedTemplateLiteralLoose([
                      "[GMF] membership form answers refetch failed to start",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("gmf-answers-refetch-load-failed");
            }),
        o("WALogger")
          .LOG(
            E ||
              (E = babelHelpers.taggedTemplateLiteralLoose([
                "finished all storageTasks",
              ])),
          )
          .tags("groups"));
    }
    function x(e, t) {
      o("WAWebDBGroupsGroupMetadata")
        .getGroupMetadata(e)
        .then(function (n) {
          if (
            !(
              (n == null ? void 0 : n.isParentGroup) !== !0 ||
              n.isLidAddressingMode === !0
            )
          )
            return t
              ? o("WAWebGroupDatabaseJob").markGroupParticipantStaleJob(e)
              : o("WAWebGroupQueryBridge").sendQueryGroup(e);
        })
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "[parent-group] stale community re-query failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("parent-group-stale-requery-failed");
        });
    }
    async function $(e, t) {
      var n,
        r = t.map(function (e) {
          var t = e.id;
          return t;
        });
      if (!r.some(o("WAWebUserUtils").isMeAccount)) return r;
      var a = await o("WAWebGroupsParticipantsApi").getParticipants(e),
        i = ((n = a == null ? void 0 : a.participants) != null ? n : [])
          .map(function (e) {
            return o("WAWebWidFactory").createWid(e);
          })
          .filter(function (e) {
            return !r.some(function (t) {
              return t.equals(e);
            });
          });
      return [].concat(r, i);
    }
    async function P(e, t) {
      if (e.isParentGroup === !0 && e.allowNonAdminSubGroupCreation !== !0) {
        var n = await o("WAWebDBCommunity").getJoinedSubgroups(t);
        n[0] &&
          o(
            "WAWebQueryAndUpdateSubgroupSuggestionsJob",
          ).queryAndUpdateSubgroupSuggestions(t, n[0]);
      }
    }
    async function N(e, t) {
      try {
        t === !0
          ? await o("WAWebGroupDatabaseJob").markGroupParticipantStaleJob(e)
          : await o("WAWebGroupQueryBridge").sendQueryGroup(e);
      } catch (e) {
        o("WALogger").WARN(
          I ||
            (I = babelHelpers.taggedTemplateLiteralLoose([
              "handleGroupUnsyncedError: failed: ",
              "",
            ])),
          e,
        );
      }
    }
    function M(e) {
      o("WAWebBackendApi").frontendFireAndForget("resetNux", { key: e });
    }
    async function w(e, t) {
      var n = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
      return (
        n != null &&
          ((n.disappearingModeTrigger = t),
          await o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(e, {
            disappearingModeTrigger: t,
          })),
        Promise.resolve()
      );
    }
    ((l.updateDBForGroupAction = D), (l.syncDisappearingModeTriggerToDB = w));
  },
  98,
);
