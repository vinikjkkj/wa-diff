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
    "WAWebGroupDataEpoch",
    "WAWebGroupDatabaseJob",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupHistoryParticipantJob",
    "WAWebGroupMembershipApprovalRequestsJob",
    "WAWebGroupMembershipFormCleanupEntryPoints",
    "WAWebGroupMembershipFormMemberAnswersEntryPoints",
    "WAWebGroupMetadataGetters",
    "WAWebGroupParticipantsJob",
    "WAWebGroupQueryBridge",
    "WAWebGroupRootKeyEntryPoints",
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
      T,
      D = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormAnswersJob",
      ).__setRef("WAWebUpdateDbForGroupActionApi");
    async function x(t, n, a) {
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
        I = t.pushname,
        T = t.ts,
        x = T === void 0 ? Date.now() / 1e3 : T;
      (l &&
        !r("isStringNullOrEmpty")(I) &&
        o("WAWebHandlePushnameUpdate")
          .updatePushname(l, I, a)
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
        r("justknobx")._("3188") && $(i, a));
      var A = [];
      switch (n.actionType) {
        case o("WAWebGroupType").GROUP_ACTIONS.ADD: {
          var O = n.participants.some(function (e) {
            var t = e.id;
            return o("WAWebUserUtils").isMeAccount(t);
          });
          if (
            (O &&
              (o("WAWebGroupDataEpoch").beginGroupJoin(i),
              o(
                "WAWebGroupMembershipFormCleanupEntryPoints",
              ).deleteAllGroupMembershipFormMemberAnswers(i)),
            A.push(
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
                        M(i, a));
                    },
                  ),
                )
                .finally(function () {
                  O && o("WAWebGroupDataEpoch").endGroupJoin(i);
                }),
            ),
            A.push(
              o("WAWebGroupMembershipFormMemberAnswersEntryPoints")
                .keepGroupMembershipFormAnswersOfNewMembers(
                  i,
                  n.participants.filter(function (e) {
                    var t = e.id;
                    return !o("WAWebUserUtils").isMeAccount(t);
                  }),
                )
                .then(function () {
                  return o(
                    "WAWebGroupMembershipApprovalRequestsJob",
                  ).removeMembershipApprovalRequestsJob(
                    i,
                    n.participants.map(function (e) {
                      return e.id;
                    }),
                    a,
                  );
                }),
            ),
            A.push(
              o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(i, {
                groupAdder: l == null ? void 0 : l.toString(),
              }),
            ),
            A.push(
              o(
                "WAWebGroupHistoryParticipantJob",
              ).updateGroupHistoryParticipantMetadataOnJoin(i, n.participants),
            ),
            o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() ||
              o(
                "WAWebBotGroupGatingUtils",
              ).isTEEGroupBotParticipantAddEnabled())
          ) {
            var B = o(
              "WAWebBotUtils",
            ).participantListIncludeOpenOrTeeGroupBotWid(n.participants);
            (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
              B.includeOpenMetabot &&
              A.push(
                o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                  i,
                  { isOpenBotGroup: !0 },
                  a,
                ),
              ),
              o(
                "WAWebBotGroupGatingUtils",
              ).isTEEGroupBotParticipantAddEnabled() &&
                B.includeTeeMetabot &&
                A.push(
                  o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                    i,
                    { isTeeBotGroup: !0 },
                    a,
                  ),
                ));
          }
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REMOVE: {
          var W,
            q = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(i);
          if (q == null) break;
          var U = n.participants.some(function (e) {
              var t = e.id;
              return o("WAWebUserUtils").isMeAccount(t);
            }),
            V =
              U &&
              n.reason !==
                o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE,
            H = V && (await o("WAWebDBCommunity").isLastJoinedSubgroup(q)),
            G =
              (W = t.ts) != null
                ? W
                : o("WAWebUpdateDbForCommunityAction").UNDATED_REMOVAL,
            z = function (r, i) {
              return o("WAWebGroupParticipantsJob")
                .removeParticipantsJob(
                  r,
                  n.participants,
                  x,
                  t.author,
                  n.reason,
                  i,
                  a,
                )
                .then(function () {
                  if (
                    !U &&
                    n.reason !==
                      o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE
                  ) {
                    var e = n.participants.map(function (e) {
                      var t = e.id,
                        n = e.lid;
                      return n != null ? n : t;
                    });
                    (o(
                      "WAWebGroupMembershipFormCleanupEntryPoints",
                    ).deleteGroupMembershipFormIdentityRecords(r, e, G),
                      o(
                        "WAWebGroupMembershipFormCleanupEntryPoints",
                      ).deleteGroupMembershipFormMemberAnswers(r, e, t.ts));
                  }
                })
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
                        M(r, a));
                    },
                  ),
                );
            },
            j = V
              ? await o("WAWebGroupsParticipantsApi")
                  .getParticipants(i)
                  .catch(function (e) {
                    return (
                      o("WALogger")
                        .WARN(
                          d ||
                            (d = babelHelpers.taggedTemplateLiteralLoose([
                              "[group-root-key] couldn't read the roster before removal",
                            ])),
                        )
                        .catching(r("getErrorSafe")(e)),
                      null
                    );
                  })
              : null,
            K = z(i, q);
          if (
            (A.push(K),
            n.reason !==
              o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE &&
              (U &&
                o(
                  "WAWebUpdateDbForCommunityAction",
                ).deleteLeftGroupEncryptionData(i, K, G, void 0, j),
              A.push(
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
              )),
            o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
              o("WAWebBotUtils").participantListIncludeOpenOrTeeGroupBotWid(
                n.participants,
              ).includeOpenMetabot &&
              A.push(
                o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                  i,
                  { isOpenBotGroup: !1 },
                  a,
                ),
              ),
            A.push(
              o(
                "WAWebGroupHistoryParticipantJob",
              ).clearGroupHistoryParticipantStateOnRemove(i, n.participants),
            ),
            q.defaultSubgroup === !0 && q.parentGroup != null)
          ) {
            var Q = o("WAWebWidFactory").createWid(q.parentGroup),
              X = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(Q);
            X && A.push(z(Q, X));
          }
          if (U) {
            var Y = await o(
              "WAWebUpdateDbForCommunityAction",
            ).databaseUpdatesForSelfRemovedFromGroup(
              i,
              q == null ? void 0 : q.parentGroup,
              H,
              G,
            );
            A.push.apply(A, Y);
          }
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.DEMOTE: {
          var J = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(i);
          if (J == null) break;
          (n.participants.find(function (e) {
            var t = e.id;
            return o("WAWebUserUtils").isMeAccount(t);
          }) &&
            (o("WAWebApiParticipantStore").setAdminshipCache(i.toString(), !1),
            o("WAWebGroupDataEpoch").bumpGroupDataEpoch(i),
            A.push(
              o(
                "WAWebGroupGetMembershipApprovalRequestsJob",
              ).removeAllMembershipApprovalRequestsAfterWrites(i),
            ),
            o(
              "WAWebGroupMembershipFormCleanupEntryPoints",
            ).deleteAllGroupMembershipFormMemberAnswers(i),
            A.push(
              o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                i,
                { membershipForm: null, membershipFormKeyId: null },
                a,
              ),
            ),
            await N(J, i)),
            A.push(
              o("WAWebGroupParticipantsJob")
                .demoteParticipantsJob({
                  group: i,
                  groupMetadata: J,
                  isOffline: a,
                  participants: n.participants,
                })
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
                        M(i, a));
                    },
                  ),
                ),
            ));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.PROMOTE: {
          var Z = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(i);
          if (Z == null) break;
          if (
            n.participants.find(function (e) {
              var t = e.id;
              return o("WAWebUserUtils").isMeAccount(t);
            })
          ) {
            if (
              Z != null &&
              o("WAWebGroupMetadataGetters").getGroupType(Z) ===
                o("WAWebGroupType").GroupType.COMMUNITY
            ) {
              var ee = o("WAWebNux").getCommunityAdminPromotionNuxKey(
                Z.id.toString(),
              );
              w(ee);
            }
            (o("WAWebApiParticipantStore").setAdminshipCache(i.toString(), !0),
              await N(Z, i));
          }
          A.push(
            o("WAWebGroupParticipantsJob")
              .promoteParticipantsJob(i, n.participants, Z, a)
              .catch(
                o("WAFilteredCatch").filteredCatch(
                  o("WAWebDBParticipantTypes").GroupUnSyncedError,
                  function () {
                    (o("WALogger").WARN(
                      p ||
                        (p = babelHelpers.taggedTemplateLiteralLoose([
                          "removeParticipants: out-of-sync group notification",
                        ])),
                    ),
                      M(i, a));
                  },
                ),
              ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_PROMOTE: {
          if (!n.jid) break;
          var te = n.jid,
            ne = await o("WAWebApiParticipantStore").isCurrentUserGroupAdmin(
              te.toString(),
            );
          ne ||
            A.push(
              o("WAWebGroupParticipantsJob")
                .promoteCommunityParticipantsJob(te, n.participants, a)
                .catch(
                  o("WAFilteredCatch").filteredCatch(
                    o("WAWebDBParticipantTypes").GroupUnSyncedError,
                    function () {
                      (o("WALogger").WARN(
                        _ ||
                          (_ = babelHelpers.taggedTemplateLiteralLoose([
                            "linkedGroupPromote: out-of-sync group notification",
                          ])),
                      ),
                        M(te, a));
                    },
                  ),
                ),
            );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE: {
          if (!n.jid) break;
          var re = n.jid,
            oe = await o("WAWebApiParticipantStore").isCurrentUserGroupAdmin(
              re.toString(),
            );
          oe ||
            A.push(
              o("WAWebGroupParticipantsJob")
                .demoteCommunityParticipantsJob({
                  group: re,
                  isOffline: a,
                  participants: n.participants,
                })
                .catch(
                  o("WAFilteredCatch").filteredCatch(
                    o("WAWebDBParticipantTypes").GroupUnSyncedError,
                    function () {
                      (o("WALogger").WARN(
                        f ||
                          (f = babelHelpers.taggedTemplateLiteralLoose([
                            "linkedGroupDemote: out-of-sync group notification",
                          ])),
                      ),
                        M(re, a));
                    },
                  ),
                ),
            );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKE_INVITE: {
          var ae = o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
            ie = o("WAWebUserUtils").getMeLidUserOrThrow().toString(),
            le = l == null ? void 0 : l.toString();
          if (r("isStringNullOrEmpty")(le) || l == null) {
            o("WALogger").WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "Received revoke without an admin jid ",
                  "",
                ])),
              n,
            );
            return;
          }
          var se = o("WAWebUserUtils").isMeAccount(l),
            ue = [];
          if (se)
            ue = n.participants.map(function (e) {
              return {
                from: le,
                to: e.id.toString(),
                groupId: i.toString(),
                expiration: e.expiration,
              };
            });
          else {
            var ce,
              de,
              me = n.participants.find(function (e) {
                return o("WAWebUserUtils").isMeAccount(e.id);
              });
            if (!me) {
              o("WALogger")
                .ERROR(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-invites] revoke from ",
                      ", user not in list",
                    ])),
                  le,
                )
                .sendLogs("bad-revoke");
              return;
            }
            var pe = o("WAWebWidFactory").asUserWidOrThrow(l),
              _e =
                (ce = o("WAWebLidMigrationUtils").toPn(pe)) == null
                  ? void 0
                  : ce.toString(),
              fe =
                (de = o("WAWebLidMigrationUtils").toLid(pe)) == null
                  ? void 0
                  : de.toString();
            if (r("isStringNullOrEmpty")(fe)) {
              o("WALogger").LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-invites] revoke from other user",
                  ])),
              );
              var ge =
                "[group-invites] failed to get lid mapping for *incoming* group invite *revoke*";
              o("WALogger")
                .ERROR(
                  C || (C = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                  ge,
                )
                .sendLogs(ge);
            }
            ((ue = [
              {
                from: fe != null ? fe : "",
                to: ie,
                groupId: i.toString(),
                expiration: me.expiration,
              },
            ]),
              ae != null &&
                ue.push({
                  from: _e != null ? _e : "",
                  to: ae.toString(),
                  groupId: i.toString(),
                  expiration: me.expiration,
                }));
          }
          (await Promise.all(
            ue.map(function (e) {
              return o("WAWebDBRevokeInviteV4").revokeGroupInviteV4({
                expiration: e.expiration,
                from: e.from,
                groupId: e.groupId,
                to: e.to,
              });
            }),
          ),
            se &&
              o("WAWebBackendApi").frontendFireAndForget(
                "msgCollectionTrigger",
                { name: "group_invite_v4_revoked" },
              ));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MODIFY:
          if (n.participants.length !== 1) {
            o("WALogger").WARN(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "_handleGroupActionMD: expected 1 participant, got ",
                  "",
                ])),
              n.participants.length,
            );
            break;
          }
          A.push(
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
                      v ||
                        (v = babelHelpers.taggedTemplateLiteralLoose([
                          "modifyGroupParticipant: out-of-sync group notification",
                        ])),
                    ),
                      M(i, a));
                  },
                ),
              ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUBJECT:
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { subject: n.subject },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.DESC_ADD:
          A.push(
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
          A.push(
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
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { restrict: !!n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUSPEND: {
          var he = !!n.value;
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              babelHelpers.extends(
                { suspended: he },
                he ? { suspendAppealApprovedSeen: !1 } : null,
              ),
              a,
            ),
          );
          var ye = await o(
            "WAWebUpdateDbForCommunityAction",
          ).maybeUpdateCommunitySuspendedStatus(i, he, a);
          A.push.apply(A, ye);
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.SUSPEND_APPEAL: {
          A.push(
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
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { announce: !!n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.NO_FORWARD:
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { noFrequentlyForwarded: !!n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.EPHEMERAL: {
          var Ce =
              o("WAWebAfterReadUtils").isAfterReadEnabled() &&
              o("WAWebAfterReadUtils").isAfterReadDuration(n.duration),
            be = Ce
              ? o("WAWebAfterReadUtils").getAfterReadFallbackDuration()
              : n.duration,
            ve = Ce ? n.duration : null,
            Se = o("WAWebEphemeralityUtils").getDisappearingModeTrigger(
              n.trigger,
            );
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              {
                ephemeralDuration: be,
                afterReadDuration: ve,
                disappearingModeTrigger: Se != null ? Se : void 0,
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
        case o("WAWebGroupType").GROUP_ACTIONS.DELETE: {
          var Re = F(i, n.reason, a);
          (n.reason !==
            o("WAWebGroupType").DELETE_REASON.INTEGRITY_DELETE_PARENT &&
            o("WAWebUpdateDbForCommunityAction").deleteGroupEncryptionDataAfter(
              i,
              null,
              [
                Re.then(function (e) {
                  return Promise.allSettled(e);
                }),
              ],
            ),
            A.push.apply(A, await Re));
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROWTH_UNLOCKED:
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { growthLockExpiration: void 0, growthLockType: void 0 },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.GROWTH_LOCKED:
          n.type === "invite" &&
            A.push(
              o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                i,
                { growthLockExpiration: n.expiration, growthLockType: n.type },
                a,
              ),
            );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.PARENT_GROUP_LINK: {
          var Le = n.groupDatas[0].id;
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { parentGroup: Le.toString() },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.SUB_GROUP_LINK:
          A.push(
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
          A.push(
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
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { parentGroup: void 0 },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.SUB_GROUP_UNLINK:
          A.push(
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
          A.push(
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
          (A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { membershipApprovalMode: n.value },
              a,
            ),
          ),
            n.value ||
              A.push(
                o(
                  "WAWebApiMembershipApprovalRequestStore",
                ).removeAllMembershipApprovalRequests(i),
              ));
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_APPROVAL_REQUEST:
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.ALLOW_ADMIN_REPORTS:
          A.push(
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
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { lastReportToAdminTimestamp: n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.CREATED_MEMBERSHIP_REQUESTS:
          {
            A.push(
              o(
                "WAWebApiMembershipApprovalRequestStore",
              ).addMembershipApprovalRequests(
                i,
                n.requests.map(function (e) {
                  var t = e.wid;
                  return {
                    id: t,
                    t: x,
                    addedBy: r("nullthrows")(l),
                    requestMethod: n.requestMethod,
                    parentGroupId: n.parentGroupId,
                  };
                }),
              ),
            );
            var Ee = o("WAWebNux").getMembershipApprovalRequestsBannerNuxKey(
              i.toString(),
            );
            w(Ee);
          }
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKED_MEMBERSHIP_REQUESTS:
          A.push(
            o("WAWebGroupMembershipApprovalRequestsJob")
              .removeMembershipApprovalRequestsJob(i, n.requests, a)
              .then(function () {
                (o(
                  "WAWebGroupMembershipFormCleanupEntryPoints",
                ).deleteGroupMembershipFormIdentityRecords(i, n.requests),
                  o(
                    "WAWebGroupMembershipFormCleanupEntryPoints",
                  ).deleteGroupMembershipFormRequesterAnswers(i, n.requests));
              }),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS
          .ALLOW_NON_ADMIN_SUB_GROUP_CREATION:
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { allowNonAdminSubGroupCreation: !!n.value },
              a,
            ),
          );
          break;
        case o("WAWebGroupType").GROUP_ACTIONS.CREATED_SUBGROUP_SUGGESTION: {
          var ke;
          A.push(
            o("WAWebApiSubgroupSuggestionStore").addSubgroupSuggestions(i, [
              {
                id: n.id,
                parentGroupId: n.parentGroupId,
                subject: n.subject,
                desc: n.description,
                owner: n.owner,
                t: n.t,
                isExistingGroup: (ke = n.isExistingGroup) != null ? ke : !1,
                participantCount: n.participantCount,
                hiddenSubgroup: n.hiddenSubgroup,
              },
            ]),
          );
          var Ie = o("WAWebNux").getSubgroupSuggestionsBannerNuxKey(
            i.toString(),
          );
          w(Ie);
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.REVOKED_SUB_GROUP_SUGGESTIONS:
          A.push(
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
          A.push(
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
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { memberAddMode: n.memberAddMode },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBER_LINK_MODE: {
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { memberLinkMode: n.value },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GENERAL_CHAT_AUTO_ADD_DISABLED: {
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { generalChatAutoAddDisabled: !0 },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.COMMUNITY_OWNER_UPDATE: {
          A.push(
            o("WAWebGroupParticipantsJob")
              .setGroupSuperAdminJob(i, n.newOwner)
              .catch(
                o("WAFilteredCatch").filteredCatch(
                  o("WAWebDBParticipantTypes").GroupUnSyncedError,
                  function () {
                    (o("WALogger").WARN(
                      S ||
                        (S = babelHelpers.taggedTemplateLiteralLoose([
                          "communityOwnerUpdate: out-of-sync group notification",
                        ])),
                    ),
                      M(i, a));
                  },
                ),
              ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.HIDDEN_GROUP: {
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(i, {
              hiddenSubgroup: !!n.value,
            }),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROUP_SAFETY_CHECK: {
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(i, {
              groupSafetyCheck: !!n.value,
            }),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.GROUP_REACTION_SETTINGS: {
          A.push(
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
          A.push(
            o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
              i,
              { memberShareGroupHistoryMode: n.value },
              a,
            ),
          );
          break;
        }
        case o("WAWebGroupType").GROUP_ACTIONS.MEMBERSHIP_FORM: {
          A.push(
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
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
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
        A.push(
          o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
            i,
            { hasIncompleteParticipantInformation: !0 },
            a,
          ),
        ),
        await Promise.all(A),
        (n.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD ||
          n.actionType === o("WAWebGroupType").GROUP_ACTIONS.PROMOTE) &&
          n.participants.some(function (e) {
            var t = e.id;
            return o("WAWebUserUtils").isMeAccount(t);
          }) &&
          (await o(
            "WAWebGroupRootKeyEntryPoints",
          ).noteGroupRootKeyMembershipEvent(
            i,
            n.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD
              ? "joinedAtMs"
              : "promotedAtMs",
            x * 1e3,
          )),
        n.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD &&
          (P(i, n.participants)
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
                  L ||
                    (L = babelHelpers.taggedTemplateLiteralLoose([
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
          D.load()
            .then(function (e) {
              return e.scheduleGroupMembershipFormAnswersRefetch(i, {
                debounced: !0,
              });
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  E ||
                    (E = babelHelpers.taggedTemplateLiteralLoose([
                      "[GMF] membership form answers refetch failed to start",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("gmf-answers-refetch-load-failed");
            }),
        o("WALogger")
          .LOG(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "finished all storageTasks",
              ])),
          )
          .tags("groups"));
    }
    function $(e, t) {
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
              I ||
                (I = babelHelpers.taggedTemplateLiteralLoose([
                  "[parent-group] stale community re-query failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("parent-group-stale-requery-failed");
        });
    }
    async function P(e, t) {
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
    async function N(e, t) {
      if (e.isParentGroup === !0 && e.allowNonAdminSubGroupCreation !== !0) {
        var n = await o("WAWebDBCommunity").getJoinedSubgroups(t);
        n[0] &&
          o(
            "WAWebQueryAndUpdateSubgroupSuggestionsJob",
          ).queryAndUpdateSubgroupSuggestions(t, n[0]);
      }
    }
    async function M(e, t) {
      try {
        t === !0
          ? await o("WAWebGroupDatabaseJob").markGroupParticipantStaleJob(e)
          : await o("WAWebGroupQueryBridge").sendQueryGroup(e);
      } catch (e) {
        o("WALogger").WARN(
          T ||
            (T = babelHelpers.taggedTemplateLiteralLoose([
              "handleGroupUnsyncedError: failed: ",
              "",
            ])),
          e,
        );
      }
    }
    function w(e) {
      o("WAWebBackendApi").frontendFireAndForget("resetNux", { key: e });
    }
    async function A(e, t) {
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
    function F(e, t, n) {
      return t === o("WAWebGroupType").DELETE_REASON.INTEGRITY_DELETE_PARENT
        ? o(
            "WAWebUpdateDbForCommunityAction",
          ).databaseUpdatesForIntegrityDeactivateCommunity(e, n)
        : t === o("WAWebGroupType").DELETE_REASON.DELETE_PARENT
          ? o(
              "WAWebUpdateDbForCommunityAction",
            ).databaseUpdatesForDeactivateCommunity(e, n)
          : Promise.resolve([
              o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(
                e,
                { terminated: !0 },
                n,
              ),
            ]);
    }
    ((l.updateDBForGroupAction = x), (l.syncDisappearingModeTriggerToDB = A));
  },
  98,
);
