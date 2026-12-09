__d(
  "WAWebRestoreChatsAndMessages",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAPromiseDelays",
    "WATimeUtils",
    "WAWebApiChat",
    "WAWebApiHydrateWidsUtil",
    "WAWebAppTracker",
    "WAWebBoolFunc",
    "WAWebChatCollection",
    "WAWebChatComparator",
    "WAWebChatGetters",
    "WAWebChatMsgsCollection",
    "WAWebChatViewMode.flow",
    "WAWebCmd",
    "WAWebCommunityGatingUtils",
    "WAWebDBAddOnProviders",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageStoreUtils",
    "WAWebDBMessageUtils",
    "WAWebDBQueryChatVisibleMessageHelper",
    "WAWebDbEncryptionKey",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebFrontendChatGetters",
    "WAWebModelStorageInitialize",
    "WAWebMsgCollection",
    "WAWebMsgKey",
    "WAWebNewsletterCollection",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebPromiseQueue",
    "WAWebRegionReadinessSignals",
    "WAWebRestoreBusinessInfo",
    "WAWebRestoreGroupParticipantsAction",
    "WAWebRestoreGroupsAndContacts",
    "WAWebSchemaMessage",
    "WAWebThreadMetadata",
    "WAWebThreadMetadataUtil",
    "WAWebWamOfflineResumeReporter",
    "WAWebWidFactory",
    "cr:11133",
    "cr:34786",
    "cr:34803",
    "getErrorSafe",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["id"],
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
      S = (s = n("cr:34786")) != null ? s : null,
      R = 20,
      L = 5,
      E = 25,
      k = 1e3;
    function I(e, t) {
      return e.reduce(
        function (e, n) {
          var r,
            a,
            i = o("WAWebApiHydrateWidsUtil").hydrateWids(
              babelHelpers.extends({}, n, {
                pendingInitialLoading: !0,
                isReadOnly: (r = n.isReadOnly) != null ? r : !1,
                chatViewMode:
                  (a = n.chatViewMode) != null
                    ? a
                    : o("WAWebChatViewMode.flow").ChatViewModeType.VISIBLE,
              }),
            ),
            l = o("WAWebThreadMetadataUtil").getOfflineMetaPreviewForChat({
              chatTimestamp: t,
              chatId: i.id,
              accountLid: i.accountLid,
            });
          return (
            l != null && (i.previewT = l),
            i.id.isNewsletter() ? e.newsletters.push(i) : e.chats.push(i),
            e
          );
        },
        { chats: [], newsletters: [] },
      );
    }
    async function T() {
      return o("WAWebApiChat").getAllChatsDeserialized();
    }
    function D(e, t) {
      var n = I(e, t),
        a = n.chats,
        i = n.newsletters;
      return (
        a.sort(r("WAWebChatComparator")),
        S != null
          ? S.runTosGatingBatch(function () {
              return o("WAWebChatCollection").ChatCollection.add(a, {
                merge: !0,
              });
            })
          : o("WAWebChatCollection").ChatCollection.add(a, { merge: !0 }),
        { chats: a, newsletters: i }
      );
    }
    async function x() {
      var e = o("WAWebChatCollection").ChatCollection.filter(
          o("WAWebFrontendChatGetters").getShouldAppearInList,
        ).length,
        t = e > 0,
        r = t && (n("cr:11133") == null ? void 0 : n("cr:11133")()) === !0;
      (r && (await $()),
        o("WAWebRegionReadinessSignals").markChatlistRowsReady(t),
        await o("WAWebRegionReadinessSignals").waitForChatlistRowsPaint(r));
    }
    async function $() {
      var e = await o("WAPromiseDelays").withTimeout(
        o("WAWebRestoreGroupsAndContacts")
          .waitForRestoredContacts()
          .then(o("WAWebBoolFunc").returnTrue),
        k,
        o("WAWebBoolFunc").returnFalse,
      );
      e ||
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[init-from-storage] revealing chat rows before contacts restored",
            ])),
        );
    }
    var P = null,
      N = !1,
      M = null,
      w = !1;
    function A(e) {
      return (n("cr:11133") == null ? void 0 : n("cr:11133")()) !== !0 ||
        w ||
        N ||
        o("WAWebCmd").Cmd.isMainStreamReadyMd
        ? Promise.resolve()
        : ((M = e),
          P != null ||
            (P = (async function () {
              if (
                (await o(
                  "WAWebDbEncryptionKey",
                ).DbEncKeyStore.waitForFinalDbMsgEncKey(),
                await o("WAWebModelStorageInitialize").initializeWithoutGKs(),
                !(w || N || o("WAWebCmd").Cmd.isMainStreamReadyMd))
              ) {
                o(
                  "WAWebRestoreGroupsAndContacts",
                ).startRestoreGroupsAndContactsEarly();
                var e = await T();
                (D(e, M), (N = !0), await x());
              }
            })()
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume] provisional chat row restore failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("provisional-chat-row-restore-failed");
              })
              .finally(function () {
                P = null;
              })),
          P);
    }
    async function F() {
      w = !0;
      var e = !1;
      try {
        return (
          P != null && (await P),
          o("WAWebWamOfflineResumeReporter").OfflineResumeReporter.qpl.addPoint(
            "RestoreChatsAndMessages_start",
          ),
          await o(
            "WAWebDbEncryptionKey",
          ).DbEncKeyStore.waitForFinalDbMsgEncKey(),
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[init-from-storage] load DbEncKeyStore key",
              ])),
          ),
          o("WAWebAppTracker").AppTracker.start(
            o("WAWebAppTracker").AppTrackerType.InitialChatLoad,
          ),
          (e = !0),
          await o("WAWebModelStorageInitialize")
            .initializeWithoutGKs()
            .then(async function () {
              var e;
              ((e = o(
                "WAWebWamOfflineResumeReporter",
              )).OfflineResumeReporter.qpl.addPoint("RestoreChats_start"),
                e.OfflineResumeReporter.qpl.addPoint("RCMGetChats_start"));
              var t = await T();
              (e.OfflineResumeReporter.qpl.addPoint("RCMGetChats_end"),
                e.OfflineResumeReporter.qpl.addPoint(
                  "RCMPopulateMatCache_start",
                ),
                e.OfflineResumeReporter.qpl.addPoint("RCMPopulateMatCache_end"),
                e.OfflineResumeReporter.qpl.addPoint("RCMFilterChats_start"));
              var n = o("WAWebThreadMetadata").getOfflineThreadMetaPreview(),
                a = D(t, n == null ? void 0 : n.chatTimestamp),
                i = a.chats,
                l = a.newsletters;
              (o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logOfflineChatThreadCount(t.length),
                await x(),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint("RCMFilterChats_end"),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint("RestoreChats_end"),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint(
                  "RestoreChatsAndMessagesFirstChunk_start",
                ),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addAnnotations({
                  int: { web_init_chat_batch_size: E },
                }),
                o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
                  (l.sort(r("WAWebChatComparator")),
                  r("WAWebNewsletterCollection") == null ||
                    r("WAWebNewsletterCollection").add(l, { merge: !0 }),
                  O(X(l), E).catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        m ||
                          (m = babelHelpers.taggedTemplateLiteralLoose([
                            "[init-from-storage] newsletter chunked restore failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("newsletter-chunked-restore-failed");
                  })));
              var s = await O(X(i), E);
              return (
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint(
                  "RestoreChatsAndMessagesFirstChunk_end",
                ),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint(
                  "RCMUpdateDuplicatedLidThread_start",
                ),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint(
                  "RCMUpdateDuplicatedLidThread_end",
                ),
                s
              );
            })
            .then(o("WAWebRestoreBusinessInfo").restoreBusinessInfo)
            .then(function () {
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.qpl.addPoint(
                "RestoreChatsAndMessages_end",
              );
            })
            .catch(function (e) {
              throw (
                o("WALogger")
                  .ERROR(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "restoreChatsAndMessages: failed with error",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e)),
                e
              );
            })
        );
      } finally {
        ((w = !1),
          e &&
            o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.InitialChatLoad,
            ));
      }
    }
    function O(e, t) {
      for (
        var r = Promise.resolve(),
          a = new (o("WAWebPromiseQueue").PromiseQueue)(),
          i = function (l) {
            var i = e.slice(l, l + t),
              s = async function () {
                var e = self.performance.now();
                l === 0 &&
                  o(
                    "WAWebWamOfflineResumeReporter",
                  ).OfflineResumeReporter.qpl.addPoint("RCMChatMetadata_start");
                var t = await W(i);
                (l === 0 &&
                  o(
                    "WAWebWamOfflineResumeReporter",
                  ).OfflineResumeReporter.qpl.addPoint("RCMChatMetadata_end"),
                  l === 0 &&
                    o(
                      "WAWebWamOfflineResumeReporter",
                    ).OfflineResumeReporter.qpl.addPoint(
                      "RCMRestoreMessages_start",
                    ),
                  await q(t),
                  l === 0 &&
                    o(
                      "WAWebWamOfflineResumeReporter",
                    ).OfflineResumeReporter.qpl.addPoint(
                      "RCMRestoreMessages_end",
                    ),
                  await B(
                    t.map(function (e) {
                      var t = e.chat;
                      return t;
                    }),
                  ));
              };
            l === 0
              ? (r = a.enqueue(function () {
                  return o("WAWebOrchestratorNonPersistedJob")
                    .createNonPersistedJob("initialChatLoad", s, {
                      priority: o("WAJobOrchestratorTypes").JobPriority.SKIP,
                    })
                    .waitUntilCompleted();
                }))
              : a.enqueue(async function () {
                  return (
                    await o(
                      "WAWebEventsWaitForOfflineDeliveryEnd",
                    ).waitForOfflineDeliveryEnd(),
                    o("WAWebOrchestratorNonPersistedJob")
                      .createNonPersistedJob(
                        "initialChatLoad",
                        n("cr:34803") != null
                          ? function () {
                              return n("cr:34803").runWithBatchedChatSort(
                                s,
                                i,
                                o("WAWebChatCollection").ChatCollection,
                              );
                            }
                          : s,
                      )
                      .waitUntilCompleted()
                  );
                });
          },
          l = 0;
        l < e.length;
        l += t
      )
        i(l);
      return r;
    }
    async function B(e) {
      var t = e
          .map(function (e) {
            var t;
            return o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()
              ? (t = o("WAWebChatCollection").ChatCollection.get(e.id)) != null
                ? t
                : r("WAWebNewsletterCollection") == null
                  ? void 0
                  : r("WAWebNewsletterCollection").get(e.id)
              : o("WAWebChatCollection").ChatCollection.get(e.id);
          })
          .filter(Boolean),
        n = t.filter(o("WAWebChatGetters").getIsGroup).map(function (e) {
          return e.id.toString();
        });
      if (
        (t.forEach(function (e) {
          return e.set({ pendingInitialLoading: !1 });
        }),
        o("WAWebCommunityGatingUtils").fetchMissingParentGroupsEnabled() &&
          n.length > 0)
      ) {
        try {
          await o(
            "WAWebRestoreGroupsAndContacts",
          ).waitForGroupMetadataRestore();
        } catch (e) {
          (o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[init-from-storage] parent participant restore falling back after metadata failure",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("restore-cag-parent-metadata-failed"),
            await o(
              "WAWebRestoreGroupParticipantsAction",
            ).restoreGroupParticipantsForChats(n));
          return;
        }
        await o(
          "WAWebRestoreGroupParticipantsAction",
        ).restoreGroupParticipantsForChatsWithParents(n);
      } else
        await o(
          "WAWebRestoreGroupParticipantsAction",
        ).restoreGroupParticipantsForChats(n);
    }
    function W(e) {
      return Promise.all(
        e.map(function (e) {
          var t = U(e);
          return o("WAWebDBMessageStoreUtils")
            .getKeyMsgsFromChatHistory(
              e,
              t,
              o("WAWebFrontendChatGetters").isOmittedGroupPreviewActivity,
            )
            .then(function (n) {
              var r = n.anchor,
                o = n.lastReceivedKey,
                a = n.previewMsg,
                i = babelHelpers.extends({}, e, {
                  unreadMsgAnchorId: t ? r : void 0,
                });
              return { chat: i, previewMsg: a, lastReceivedKey: o };
            });
        }),
      );
    }
    function q(e) {
      var t = V(e),
        n = t.lastMessageKeys,
        r = t.missingAnchorCount,
        a = t.missingAnchorIds,
        i = t.tasks;
      return (
        i.push(j(n)),
        Promise.all(i).then(function () {
          r > 0 &&
            o("WALogger").WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " unread anchor messages not in message collection => ",
                  "",
                ])),
              r,
              a,
            );
        })
      );
    }
    function U(e) {
      return (
        (e.t != null &&
          o("WATimeUtils").happenedWithin(
            o("WATimeUtils").castToUnixTime(e.t),
            o("WATimeUtils").DAY_SECONDS,
          )) ||
        (e.pin != null && e.pin > 0)
      );
    }
    function V(e) {
      var t = [],
        n = [],
        a = [],
        i = 0;
      return (
        e.forEach(function (e) {
          var l = e.chat,
            s = e.lastReceivedKey,
            u = e.previewMsg;
          if (U(l) || (u && u.id !== s)) {
            var c = self.performance.now();
            t.push(
              H(l, u).then(function () {
                var e = l.unreadMsgAnchorId;
                if (!r("isStringNullOrEmpty")(e)) {
                  var t = r("WAWebMsgKey").fromString(e),
                    n = o("WAWebMsgCollection").MsgCollection.get(t);
                  if (!n) {
                    (i++, a.length < 3 && a.push(e));
                    return;
                  }
                  var s = o("WAWebChatCollection").ChatCollection.get(
                    o("WAWebWidFactory").createWidFromWidLike(l.id),
                  );
                  s && (s.unreadMsgAnchor = n);
                }
              }),
            );
          } else n.push(String(s));
        }),
        {
          tasks: t,
          lastMessageKeys: n,
          missingAnchorIds: a,
          missingAnchorCount: i,
        }
      );
    }
    async function H(e, t) {
      var n = U(e);
      if (!n || e.unreadCount === 0)
        return G(
          e,
          t,
          o("WAWebDBMessageStoreUtils").shouldRestoreListEligiblePreview(e) &&
            !o("WAWebDBMessageStoreUtils").needsUnreadAnchor(e, n)
            ? o("WAWebDBMessageStoreUtils").MAX_LOCAL_CHAT_PREVIEW_ROWS
            : void 0,
        );
      if (e.unreadCount >= R) return (await G(e, t), z(e));
      o("WALogger").LOG(
        g ||
          (g = babelHelpers.taggedTemplateLiteralLoose([
            "restoreMessagesForChat: restoring last ",
            " messages.",
          ])),
        e.unreadCount + L,
      );
      var r = [];
      if (t) {
        var a = o("WAWebDBMessageSerialization").messageFromDbRow(t),
          i = o("WAWebDBAddOnProviders").getAddOnProviderForFutureproofMsg(a);
        i != null && i.canRenderInUi(a) && r.push(t.id.toString());
      }
      var l = await o(
        "WAWebDBQueryChatVisibleMessageHelper",
      ).queryChatVisibleMessageHelper({
        lowerBound: e.id + "_/",
        upperBound: e.id + "_g",
        options: { reverse: !0 },
        count: e.unreadCount + L,
        addOnReparseExclusionList: r,
      });
      await o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
        o("WAWebWidFactory").createWidFromWidLike(e.id),
        l
          .map(function (e) {
            return o("WAWebDBMessageSerialization").messageFromDbRow(e);
          })
          .reverse(),
        { pendingMsgsDone: !0, resume: !1, add: "last", isHistory: !0 },
        "restoreMessagesForChat",
      );
    }
    async function G(e, t, n) {
      var a,
        i = [];
      if (t != null && t.internalId != null) {
        var l = t.internalId,
          s = o("WAWebDBMessageSerialization").messageFromDbRow(t),
          u = o("WAWebDBAddOnProviders").getAddOnProviderForFutureproofMsg(s);
        (t && u != null && u.canRenderInUi(s) && i.push(t.id.toString()),
          (a = await o(
            "WAWebDBQueryChatVisibleMessageHelper",
          ).queryChatVisibleMessageHelper({
            lowerBound: l,
            upperBound: e.id + "_g",
            options: { lowerInclusive: !0 },
            maxRowsToVisit: n,
            addOnReparseExclusionList: i,
          })));
      } else {
        var c = 1;
        a = await o(
          "WAWebDBQueryChatVisibleMessageHelper",
        ).queryChatVisibleMessageHelper({
          lowerBound: e.id + "_/",
          upperBound: e.id + "_g",
          options: { reverse: !0 },
          count: c,
          maxRowsToVisit: n,
        });
      }
      (o("WALogger").LOG(
        h ||
          (h = babelHelpers.taggedTemplateLiteralLoose([
            "processPreviewMessageInChat: restoring ",
            " message.",
          ])),
        a.length,
      ),
        o("WAWebMsgCollection")
          .MsgCollection.processMultipleMessages(
            o("WAWebWidFactory").createWidFromWidLike(e.id),
            a.map(function (e) {
              return o("WAWebDBMessageSerialization").messageFromDbRow(
                e,
                function (e) {
                  e.invis = !0;
                },
              );
            }),
            { pendingMsgsDone: !1, resume: !1, add: "last", isHistory: !0 },
            "processPreviewMessageInChat",
          )
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "processPreviewMessageInChat: processMultipleMessages failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("restore-preview-msg-process-failed");
          }));
    }
    async function z(e) {
      var t = e.unreadMsgAnchorId;
      if (r("isStringNullOrEmpty")(t))
        return (
          o("WALogger").WARN(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "unreadMsgAnchorId is not defined",
              ])),
          ),
          Promise.resolve()
        );
      await o("WAWebSchemaMessage")
        .getMessageTable()
        .equals(["id"], t)
        .then(function (t) {
          if (t.length === 0) {
            o("WALogger").WARN(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "Unread anchor message does not exist in message table",
                ])),
            );
            return;
          }
          var n = o("WAWebDBMessageUtils").getInChatMsgId(
              t[0].internalId || "",
            ),
            a = K(e, n, L),
            i = Q(e, n, L),
            l = Promise.all([a, i]).then(function (e) {
              var t = e[0],
                n = e[1];
              return [].concat(t, n);
            });
          return l.then(function (t) {
            var n = t.length - L;
            if (!(n < 0)) {
              var a = t[t.length - L].id,
                i = t.map(function (e) {
                  return o("WAWebDBMessageSerialization").messageFromDbRow(
                    e,
                    function (e) {
                      e.invis = !0;
                    },
                  );
                });
              return o(
                "WAWebMsgCollection",
              ).MsgCollection.processMultipleMessages(
                o("WAWebWidFactory").createWidFromWidLike(e.id),
                i,
                {
                  pendingMsgsDone: !0,
                  resume: !1,
                  add: "unread",
                  isHistory: !0,
                  firstUnreadKey: r("WAWebMsgKey").fromString(a),
                },
                "processUnreadMessage",
                new (o("WAWebChatMsgsCollection").ChatMsgsCollection)(),
              );
            }
          });
        });
    }
    function j(e) {
      var t = self.performance.now();
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .bulkGet(e)
        .then(async function (e) {
          await Promise.all(
            e.map(function (e) {
              if (!e) return Promise.resolve();
              var t = o("WAWebDBMessageSerialization").messageFromDbRow(
                e,
                function (e) {
                  e.invis = !0;
                },
              );
              return o(
                "WAWebMsgCollection",
              ).MsgCollection.processMultipleMessages(
                t.id.remote,
                [t],
                { pendingMsgsDone: !1, resume: !1, add: "last", isHistory: !0 },
                "loadLastMessagesFromDb",
              );
            }),
          );
        })
        .catch(function (e) {
          throw (
            o("WALogger")
              .ERROR(
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "loadLastMessagesFromDB: failed with error",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            e
          );
        });
    }
    function K(e, t, n) {
      var r = { lowerInclusive: !0, upperInclusive: !1 },
        a = o("WAWebDBMessageUtils").beginningOfChat(
          o("WAWebWidFactory").createWid(e.id),
        ),
        i = o("WAWebDBMessageUtils").craftInternalId({
          chatId: e.id,
          inChatMsgId: t,
        });
      return o("WAWebDBQueryChatVisibleMessageHelper")
        .queryChatVisibleMessageHelper({
          lowerBound: a,
          upperBound: i,
          options: babelHelpers.extends({}, r, { reverse: !0 }),
          count: L,
        })
        .then(function (e) {
          return e.reverse();
        });
    }
    function Q(e, t, n) {
      var r = { lowerInclusive: !0, upperInclusive: !1 };
      return o(
        "WAWebDBQueryChatVisibleMessageHelper",
      ).queryChatVisibleMessageHelper({
        lowerBound: o("WAWebDBMessageUtils").craftInternalId({
          chatId: e.id,
          inChatMsgId: t,
        }),
        upperBound: o("WAWebDBMessageUtils").endOfChat(
          o("WAWebWidFactory").createWid(e.id),
        ),
        options: r,
        count: L,
      });
    }
    function X(t) {
      return t.map(function (t) {
        var n = t.id,
          r = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return babelHelpers.extends({}, r, { id: n.toString() });
      });
    }
    ((l.restoreChatRowsForDisplay = A), (l.restoreChatsAndMessages = F));
  },
  98,
);
