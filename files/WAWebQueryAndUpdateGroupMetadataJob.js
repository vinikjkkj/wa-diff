__d(
  "WAWebQueryAndUpdateGroupMetadataJob",
  [
    "WALogger",
    "WAPromiseEach",
    "WATimeUtils",
    "WAWebApiChat",
    "WAWebApiChatCommon",
    "WAWebApiParticipantStore",
    "WAWebAppTracker",
    "WAWebBackendApi",
    "WAWebBotGroupBackendUtils",
    "WAWebChatConstants",
    "WAWebGroupDatabaseJob",
    "WAWebGroupQueryJob",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupSystemMsg",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebLidMappingUsernameLearnUtils",
    "WAWebPhashUtils",
    "WAWebQueryAndUpdateSubgroupSuggestionsJob",
    "WAWebReleaseToEventLoop",
    "WAWebSchemaChat",
    "WAWebUserPrefsModelStorage",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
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
      b = 5e4;
    async function v(t) {
      var n = t.batchQueryArgs,
        r = t.isHistorySyncInProgress;
      try {
        var a = await S(n),
          i = a.groupInfos,
          l = a.incompleteGroupJids;
        if (i.length === 0) return l;
        o("WAWebAppTracker").AppTracker.start(
          o("WAWebAppTracker").AppTrackerType.GroupSync,
        );
        var c = [],
          d = [];
        i.forEach(function (e) {
          e.truncated ? d.push(e) : c.push(e);
        });
        var m = n == null ? void 0 : n.queryContext;
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-info] query context => #",
              "",
            ])),
          m != null ? m : "get_participating_groups",
        ),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-info] #",
                " non-truncated responses found",
              ])),
            c.length,
          ),
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[group-info] #",
                " truncated responses found",
              ])),
            d.length,
          ));
        var p = m != null ? m : "get_participating_groups_paginated";
        return (await E(c, p, r), await R(d, p, l, r), l);
      } finally {
        o("WAWebAppTracker").AppTracker.stop(
          o("WAWebAppTracker").AppTrackerType.GroupSync,
        );
      }
    }
    async function S(e) {
      return e != null
        ? o("WAWebGroupQueryJob").queryGroupsById_DO_NOT_USE_DIRECTLY(
            e.groupJids,
            e.queryContext,
          )
        : {
            groupInfos: await o("WAWebGroupQueryJob").queryAllGroups(),
            incompleteGroupJids: [],
          };
    }
    async function R(e, t, n, a) {
      if (e.length !== 0) {
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[group-info] processing truncated responses",
            ])),
        );
        var i = [[]],
          l = 0;
        (e.forEach(function (e) {
          var t = o("WAWebWidToJid").widToGroupJid(
              o("WAWebWidFactory").createWid(e.id + "@g.us"),
            ),
            n = e.size;
          (l + n > b && l > 0 && (i.push([]), (l = 0)),
            i[i.length - 1].push(t),
            (l += n));
        }),
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[group-info] #",
                " batches created",
              ])),
            i.length,
          ));
        var s = 0;
        (await o("WAPromiseEach").promiseEach(i, async function (e) {
          try {
            var i = await o(
              "WAWebGroupQueryJob",
            ).queryGroupsById_DO_NOT_USE_DIRECTLY(e, t);
            (await L(
              i.groupInfos.filter(function (e) {
                return e.truncated == null;
              }),
              t,
              n,
              a,
            ),
              n.push.apply(n, i.incompleteGroupJids));
            for (var l of i.groupInfos)
              l.truncated != null &&
                (s++,
                n.push(
                  o("WAWebWidToJid").widToGroupJid(
                    o("WAWebWidFactory").createWid(l.id + "@g.us"),
                  ),
                ));
          } catch (t) {
            (n.push.apply(n, e),
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-info] batch query failed for truncated groups",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("failed-to-query-batch-group-info"));
          }
        }),
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[group-info] processed ",
                " batches",
              ])),
            i.length,
          ),
          s > 0 &&
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[batch-get-group-info] ",
                    " unexpected truncated responses found",
                  ])),
                s,
              )
              .sendLogs("unexpected-truncated-response-found", {
                sampling: 0.1,
              }));
      }
    }
    async function L(e, t, n, a) {
      try {
        await E(e, t, a);
      } catch (t) {
        (e.forEach(function (e) {
          var t = e.id;
          return n.push(o("WAWebWidToJid").widToGroupJid(t));
        }),
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-info] could not complete batch roster recovery",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("failed-to-apply-batch-group-roster"));
      }
    }
    async function E(e, t, n) {
      if (e.length !== 0) {
        var a = await o(
            "WAWebApiParticipantStore",
          ).injectPastParticipantsFromDB(e),
          i = await o("WAWebBotGroupBackendUtils").injectBotParticipantState(a),
          l = await o("WAWebApiChat").injectAdditionalEphemeralInfoFromDB(i),
          s = [],
          u = [];
        (await o("WAPromiseEach").promiseEach(l, async function (e) {
          (o("WAWebBackendApi").frontendFireAndForget(
            "createOrUpdateGroupMetadataFromQuery",
            { groupInfo: e },
          ),
            n && T(e),
            await o("WAWebReleaseToEventLoop").releaseToEventLoop());
        }),
          await o(
            "WAWebLidMappingUsernameLearnUtils",
          ).processParsedGroupInfosForLidMappingAndUsernames(l),
          await o("WAWebGroupDatabaseJob").updateGroupMetadataTableJob(l),
          await o(
            "WAWebGroupDatabaseJob",
          ).updateGroupParticipantTableWithoutDeviceSyncJob(l),
          o(
            "WAWebGroupRootKeyEntryPoints",
          ).replayGroupRootKeyMsgsAfterMembershipSync(
            l.map(function (e) {
              var t = e.id;
              return t;
            }),
          ),
          n && (await I(l)),
          l.forEach(function (e) {
            (s.push(
              o("WAWebGroupQueryJob")
                .maybeQueryAndUpdateMembershipApprovalRequests(e)
                .catch(function (e) {
                  var t = r("getErrorSafe")(e);
                  return (
                    o("WALogger")
                      .ERROR(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "[group-info] could not refresh approval requests after a roster query",
                          ])),
                      )
                      .catching(t)
                      .sendLogs("failed-to-refresh-group-approval-requests"),
                    t
                  );
                }),
            ),
              u.push(
                o(
                  "WAWebQueryAndUpdateSubgroupSuggestionsJob",
                ).maybeQueryAndUpdateSubgroupSuggestions(e),
              ));
          }),
          await k(s, t));
      }
    }
    async function k(e, t) {
      var n = await Promise.all(e);
      if (t !== "per_group_dirty_recovery_truncatable") {
        var r = n.find(Boolean);
        if (r != null) throw r;
      }
    }
    async function I(e) {
      o("WALogger")
        .LOG(
          h ||
            (h = babelHelpers.taggedTemplateLiteralLoose([
              "Start updateGroupEndOfHistorySyncFlag",
            ])),
        )
        .tags("history-sync", "groups");
      var t = o("WAWebUserPrefsModelStorage").getInitialGroupPhashMap(),
        n = [];
      for (var a of e) {
        var i = await o("WAWebApiChatCommon").getChatRecord(a.id);
        if (!i) {
          var l = t == null ? void 0 : t[a.id.toString()];
          l == null &&
            n.push({
              unreadCount: 0,
              muteExpiration: 0,
              isAutoMuted: !1,
              id: a.id,
              endOfHistoryTransferType:
                o("WAWebChatConstants")
                  .ConversationEndOfHistoryTransferModelPropType
                  .NOT_INCLUDED_IN_HIST_SYNC,
            });
        }
      }
      (await o("WAWebBackendApi").frontendSendAndReceive("chatCollectionAdd", {
        things: n,
        options: { merge: !0 },
      }),
        await o("WAWebSchemaChat")
          .getChatTable()
          .bulkCreate(
            n.map(function (e) {
              var t = e.endOfHistoryTransferType,
                n = e.id,
                r = {
                  endOfHistoryTransferType: t,
                  id: n.toString(),
                  unreadCount: 0,
                  muteExpiration: 0,
                  isAutoMuted: !1,
                };
              return r;
            }),
          )
          .catch(function (e) {
            o("WALogger")
              .LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-info] chat create failed for unsynced group",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .tags("history-sync", "groups");
          }),
        o("WALogger")
          .LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "Completed updateGroupEndOfHistorySyncFlag",
              ])),
          )
          .tags("history-sync", "groups"));
    }
    async function T(e) {
      var t = o("WAWebUserPrefsModelStorage").getInitialGroupPhash(
        e.id.toString(),
      );
      if (t != null) {
        var n = await o("WAWebPhashUtils").phashV1(
            e.participants.map(function (e) {
              return e.id;
            }),
          ),
          r = n.substring(2);
        t != null &&
          t !== n &&
          t !== r &&
          e.defaultSubgroup !== !0 &&
          o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
            chatId: e.id,
            newMsg: o("WAWebGroupSystemMsg").genInitialPhashMismatchMsg(
              e.id,
              o("WATimeUtils").unixTime(),
            ),
            handleSingleMsgOrigin: "pHashMismatchMsg",
          });
      }
    }
    l.queryAndUpdateAllGroupMetadata = v;
  },
  98,
);
