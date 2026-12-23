__d(
  "WAWebTasksDefinitions",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WATaskScheduler",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebABPropsLocalStorage",
    "WAWebAbPropsSyncJob",
    "WAWebAccountLinkingScheduledJobs",
    "WAWebApiChat",
    "WAWebApiParticipantStore",
    "WAWebApiTasksScheduledTime",
    "WAWebApiTextStatus",
    "WAWebBackendApi",
    "WAWebBizBroadcastCampaignCleanup",
    "WAWebCTWAGatingUtils",
    "WAWebCanonicalGating",
    "WAWebCleanUtmJob",
    "WAWebClearFalcoBufferJob",
    "WAWebCoexV2MessagingStoreCleanup",
    "WAWebContactSyncBridge",
    "WAWebDBPurgeExpiredRecords",
    "WAWebDBReportingTokenUtils",
    "WAWebDownloads3PDSignalsDatabaseApi",
    "WAWebFingerprintJob",
    "WAWebGalaxyFlowsUtils",
    "WAWebGroupHistoryReportingTokenDBUtils",
    "WAWebGroupMembershipFormCleanupEntryPoints",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebInactiveGroupLidMigrationJob",
    "WAWebLogDailyStatsJob",
    "WAWebLogHistorySyncStatusAfterPairingJob",
    "WAWebMetaAiBotSessionCleanupJob",
    "WAWebMobilePlatforms",
    "WAWebMusicLyricsRetentionJob",
    "WAWebNewsletterCleanupTasks",
    "WAWebNonAddressBookContactsJob",
    "WAWebNonMessageDataRequestMediaHandlingUtils",
    "WAWebOpusMigration",
    "WAWebOrgBackgroundSyncJob",
    "WAWebPQGatingUtils",
    "WAWebPersistedJobDefinitions",
    "WAWebPollPendingUpdatesCleanup",
    "WAWebQplStorage",
    "WAWebQuarantineDataCleanupJob",
    "WAWebQueryMissingParentGroupJob",
    "WAWebQuickPromotionGating",
    "WAWebRemoveExpiredWebTPSharedSessions",
    "WAWebReportDbVerionsJob",
    "WAWebReportingTokenConstants",
    "WAWebRestartRecentSyncJob",
    "WAWebScheduledMsgOrphanRevealKeyStore",
    "WAWebScheduledMsgRevealKeyStore",
    "WAWebServicedJobs",
    "WAWebSyncContactsJob",
    "WAWebSyncdAntiTamperingLtHash",
    "WAWebSyncdReportKeyStatsJob",
    "WAWebSyncdReportSyncdStatJob",
    "WAWebSyncdRequestAllSyncdMissingKeysJob",
    "WAWebSyncdSyncAllCollectionsJob",
    "WAWebTasksTaskType",
    "WAWebUpdateDbForCommunityAction",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsMultiDevice",
    "cr:18918",
    "cr:35012",
    "cr:4857",
    "cr:4940",
    "cr:878",
    "getErrorSafe",
    "gkx",
    "justknobx",
    "requireDeferred",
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
      D,
      x,
      $,
      P,
      N,
      M,
      w,
      A,
      F,
      O,
      B,
      W,
      q,
      U,
      V,
      H,
      G,
      z,
      j,
      K,
      Q = (K = r("requireDeferred"))(
        "WAWebBizBroadcastAudienceRefreshJob",
      ).__setRef("WAWebTasksDefinitions"),
      X = K("WAWebCanonicalCredentialRecoveryJob").__setRef(
        "WAWebTasksDefinitions",
      ),
      Y = K("WAWebConsumerFetchQuickPromotions").__setRef(
        "WAWebTasksDefinitions",
      ),
      J = K("WAWebFetchQuickPromotions").__setRef("WAWebTasksDefinitions"),
      Z = K("WAWebGroupMembershipFormMemberAnswersSweep").__setRef(
        "WAWebTasksDefinitions",
      ),
      ee = K("WAWebPQSessionUpgradeJob").__setRef("WAWebTasksDefinitions"),
      te = K("WAWebUploadPQPrekeysJob").__setRef("WAWebTasksDefinitions"),
      ne = K("WAWebWorkCopyReceiptStore").__setRef("WAWebTasksDefinitions"),
      re = r("JSResourceForInteraction")(
        "WAWebNewsletterAdminProfileStore",
      ).__setRef("WAWebTasksDefinitions"),
      oe = o("WATimeUtils").MINUTE_SECONDS * 15,
      ae = o("WATimeUtils").HOUR_SECONDS * 4,
      ie = [
        (j = o("WAWebTasksTaskType")).TaskType.AEA_CONSUMER_BACKFILL,
        j.TaskType.CANONICAL_ENT_TOKEN_REFRESH,
        j.TaskType.CLEAN_TC_TOKENS,
        j.TaskType.LOG_DAILY_STATS,
        j.TaskType.ROTATE_KEY,
        j.TaskType.SYNC_AB_PROPS,
        j.TaskType.SYNC_CONTACTS,
        j.TaskType.REPORT_SYNCD_ACTION_STAT,
        j.TaskType.LT_HASH_CHECK,
        j.TaskType.REQUEST_ALL_SYNCD_MISSING_KEYS,
        j.TaskType.REPORT_SYNCD_KEY_STATS,
        j.TaskType.SYNCD_SYNC_ALL_COLLECTIONS,
        j.TaskType.CLEAN_ORPHAN_ADD_ONS,
        j.TaskType.CLEAN_POLL_PENDING_UPDATES,
        j.TaskType.CLEAN_EXPIRED_UTM,
        j.TaskType.SEND_NON_MESSAGE_DATA_REQUEST,
        j.TaskType.LOG_HISTORY_SYNC_STATUS_AFTER_PAIRING,
        j.TaskType.DELETE_NEWSLETTER_PREVIEW_CHATS,
        j.TaskType.REPORT_DB_VERSIONS,
        j.TaskType.UPDATE_EXPIRED_TEXT_STATUS,
        j.TaskType.RESTART_RECENT_SYNC,
        j.TaskType.CLEANUP_REPORTING_TABLE,
        j.TaskType.CLEANUP_GROUP_HISTORY_REPORTING_TOKEN_TABLE,
        j.TaskType.SWEEP_GROUP_MEMBERSHIP_FORM_MEMBER_ANSWERS,
        j.TaskType.CLEANUP_SCHEDULED_MSG_REVEAL_KEYS,
        j.TaskType.CLEANUP_COEXV2_MESSAGING_STORES,
        j.TaskType.CLEANUP_WORK_COPY_RECEIPTS,
        j.TaskType.CLEANUP_GROUP_ROOT_KEYS,
        j.TaskType.GROUP_ROOT_KEY_RECOVERY,
        j.TaskType.WAFFLE_SCHEDULED_TASKS,
        j.TaskType.CLEAR_GALAXY_FLOWS_CACHE,
        j.TaskType.CLEAR_FALCO_BUFFER,
        j.TaskType.SEND_WAM_FINGERPRINT,
        j.TaskType.INACTIVE_GROUP_LID_MIGRATION,
        j.TaskType.QUERY_MISSING_PARENT_GROUPS,
        j.TaskType.CLEAN_META_AI_BOT_SESSION,
        j.TaskType.PURGE_QPL_STORAGE,
        j.TaskType.CLEAN_WEBTP_SHARED_SESSIONS,
        j.TaskType.CLEAN_EXPIRED_QUARANTINE_DATA,
        j.TaskType.CLEAN_EXPIRED_MUSIC_LYRICS,
        j.TaskType.CLEAN_EXPIRED_NEWSLETTER_ADMIN_PROFILES,
        j.TaskType.OPUS_MIGRATION,
        j.TaskType.PQ_SESSION_UPGRADE,
        j.TaskType.FETCH_QUICK_PROMOTIONS,
        j.TaskType.SYNC_ORGS,
      ],
      le = [
        j.TaskType.CLEANUP_3PD_SIGNALS_TABLE,
        j.TaskType.CLEANUP_STALE_CAMPAIGNS,
        j.TaskType.REFRESH_AUDIENCE_EXPRESSIONS,
        j.TaskType.REFRESH_FOR_YOU_SUGGESTION,
      ],
      se = [
        j.TaskType.LOG_DB_ROW_COUNTS,
        j.TaskType.MONITOR_DB_STORAGE,
        j.TaskType.TEE_TEST_REQUEST,
      ];
    function ue(t) {
      return t === o("WAWebTasksTaskType").TaskType.AEA_CONSUMER_BACKFILL
        ? n("cr:878") == null
          ? void 0
          : n("cr:878").runAeaConsumerBackfillTask
        : t === o("WAWebTasksTaskType").TaskType.MONITOR_DB_STORAGE
          ? async function (e) {
              if (r("gkx")("26258"))
                return o("WATaskScheduler").DO_NOT_RESCHEDULE;
              var t = await (n("cr:4857") == null
                ? void 0
                : n("cr:4857").shouldMonitorDbStorageUsageJob());
              return t
                ? o("WATimeUtils").HOUR_SECONDS
                : o("WATaskScheduler").DO_NOT_RESCHEDULE;
            }
          : t === o("WAWebTasksTaskType").TaskType.CLEAN_TC_TOKENS
            ? async function (t) {
                if (t)
                  o("WALogger").LOG(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "CleanTcToken skip first run",
                      ])),
                  );
                else
                  try {
                    (await o("WAWebApiChat").pruneExpiredTcTokens(),
                      await o("WAWebApiChat").pruneExpiredOrphanTcTokens());
                  } catch (e) {
                    o("WALogger")
                      .ERROR(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "Failed to delete the expired TcTokens with error: ",
                            "",
                          ])),
                        e,
                      )
                      .verbose();
                  }
                return o("WATimeUtils").DAY_SECONDS;
              }
            : t === o("WAWebTasksTaskType").TaskType.UPDATE_EXPIRED_TEXT_STATUS
              ? async function (e) {
                  if (e)
                    o("WALogger").LOG(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "Update expired text status skip first run",
                        ])),
                    );
                  else
                    try {
                      await o(
                        "WAWebApiTextStatus",
                      ).updateExpiredTextStatusOfContact();
                    } catch (e) {
                      o("WALogger")
                        .ERROR(
                          c ||
                            (c = babelHelpers.taggedTemplateLiteralLoose([
                              "Failed to update expired text status: ",
                              "",
                            ])),
                          e,
                        )
                        .verbose();
                    }
                  return o("WATimeUtils").DAY_SECONDS;
                }
              : t === o("WAWebTasksTaskType").TaskType.LOG_DAILY_STATS
                ? function () {
                    return o("WAWebLogDailyStatsJob")
                      .logDailyStatsJob()
                      .catch(function (e) {
                        o("WALogger")
                          .ERROR(
                            d ||
                              (d = babelHelpers.taggedTemplateLiteralLoose([
                                "Failed to log daily stats: ",
                                "",
                              ])),
                            e,
                          )
                          .verbose();
                      })
                      .then(function () {
                        return o("WATimeUtils").DAY_SECONDS;
                      });
                  }
                : t === o("WAWebTasksTaskType").TaskType.LOG_DB_ROW_COUNTS
                  ? (function () {
                      if (!r("gkx")("26258")) {
                        var e = 120,
                          t = 7200;
                        return function () {
                          return (
                            self.setTimeout(function () {
                              n("cr:4940") == null ||
                                n("cr:4940")
                                  .logStorageTableRowCounts()
                                  .catch(function (e) {
                                    o("WALogger")
                                      .ERROR(
                                        m ||
                                          (m =
                                            babelHelpers.taggedTemplateLiteralLoose(
                                              [
                                                "Failed to log table row counts from a task: ",
                                                "",
                                              ],
                                            )),
                                        e,
                                      )
                                      .verbose();
                                  });
                            }, e * 1e3),
                            Promise.resolve(t)
                          );
                        };
                      }
                      return function () {
                        return Promise.resolve(
                          o("WATaskScheduler").DO_NOT_RESCHEDULE,
                        );
                      };
                    })()
                  : t === o("WAWebTasksTaskType").TaskType.ROTATE_KEY
                    ? async function (e) {
                        if (e)
                          o("WALogger").LOG(
                            p ||
                              (p = babelHelpers.taggedTemplateLiteralLoose([
                                "RotateKeyTask skip first run",
                              ])),
                          );
                        else {
                          try {
                            await o(
                              "WAWebServicedJobs",
                            ).runServicedJobToCompletion(
                              o(
                                "WAWebPersistedJobDefinitions",
                              ).jobSerializers.rotateKey(),
                            );
                          } catch (e) {
                            return (
                              o("WALogger")
                                .ERROR(
                                  _ ||
                                    (_ =
                                      babelHelpers.taggedTemplateLiteralLoose([
                                        "RotateKeyTask failed: ",
                                        "",
                                      ])),
                                  e,
                                )
                                .sendLogs("rotate-key-task-failed"),
                              o("WATimeUtils").HOUR_SECONDS
                            );
                          }
                          ce();
                        }
                        return 27 * o("WATimeUtils").DAY_SECONDS;
                      }
                    : t === o("WAWebTasksTaskType").TaskType.SYNC_AB_PROPS
                      ? async function (e) {
                          return (
                            e ||
                              (await o(
                                "WAWebAbPropsSyncJob",
                              ).syncABPropsTask()),
                            o("WAWebABPropsLocalStorage").getRefresh()
                          );
                        }
                      : t === o("WAWebTasksTaskType").TaskType.SYNC_CONTACTS
                        ? async function (e) {
                            if (!e) {
                              try {
                                await o(
                                  "WAWebNonAddressBookContactsJob",
                                ).getNonAddressBookContactsAndMarkAllContactsDirty();
                              } catch (e) {
                                o("WALogger")
                                  .ERROR(
                                    f ||
                                      (f =
                                        babelHelpers.taggedTemplateLiteralLoose(
                                          [
                                            "Failed to sync non-address book contacts with error: ",
                                            "",
                                          ],
                                        )),
                                    e,
                                  )
                                  .verbose();
                              }
                              try {
                                await o(
                                  "WAWebContactSyncBridge",
                                ).doFullContactSync();
                              } catch (e) {
                                o("WALogger")
                                  .ERROR(
                                    g ||
                                      (g =
                                        babelHelpers.taggedTemplateLiteralLoose(
                                          [
                                            "syncContacts: contact sync failed, error: ",
                                            "",
                                          ],
                                        )),
                                    e,
                                  )
                                  .verbose()
                                  .tags("non-sad", "contact-sync")
                                  .sendLogs(
                                    "syncContacts: contact sync failed",
                                  );
                              }
                            }
                            return o(
                              "WAWebSyncContactsJob",
                            ).getContactSyncRefreshSeconds();
                          }
                        : t ===
                            o("WAWebTasksTaskType").TaskType
                              .REPORT_SYNCD_ACTION_STAT
                          ? async function (e) {
                              return (
                                e ||
                                  (await o(
                                    "WAWebSyncdReportSyncdStatJob",
                                  ).reportSyncdStatsJob()),
                                o("WATimeUtils").DAY_SECONDS
                              );
                            }
                          : t === o("WAWebTasksTaskType").TaskType.LT_HASH_CHECK
                            ? async function (e) {
                                var t =
                                  o("WAWebABProps").getABPropConfigValue(
                                    "lthash_check_hours",
                                  );
                                return t === 0
                                  ? 24 * o("WATimeUtils").HOUR_SECONDS
                                  : (e ||
                                      (await o(
                                        "WAWebSyncdAntiTamperingLtHash",
                                      ).checkLtHash("abc")),
                                    t * o("WATimeUtils").HOUR_SECONDS);
                              }
                            : t ===
                                o("WAWebTasksTaskType").TaskType
                                  .REQUEST_ALL_SYNCD_MISSING_KEYS
                              ? async function (e) {
                                  return (
                                    e ||
                                      (await o(
                                        "WAWebSyncdRequestAllSyncdMissingKeysJob",
                                      ).requestAllSyncdMissingKeysJob()),
                                    o("WATimeUtils").HOUR_SECONDS * 6
                                  );
                                }
                              : t ===
                                  o("WAWebTasksTaskType").TaskType
                                    .REPORT_SYNCD_KEY_STATS
                                ? async function (e) {
                                    return (
                                      e ||
                                        (await o(
                                          "WAWebSyncdReportKeyStatsJob",
                                        ).reportSyncdKeyStatsJob()),
                                      r("gkx")("26258")
                                        ? o("WATimeUtils").DAY_SECONDS * 3
                                        : o("WATimeUtils").DAY_SECONDS
                                    );
                                  }
                                : t ===
                                    o("WAWebTasksTaskType").TaskType
                                      .SYNCD_SYNC_ALL_COLLECTIONS
                                  ? async function (e) {
                                      var t = o(
                                        "WAWebABProps",
                                      ).getABPropConfigValue(
                                        "syncd_periodic_sync_days",
                                      );
                                      return t === 0
                                        ? (o("WALogger").LOG(
                                            h ||
                                              (h =
                                                babelHelpers.taggedTemplateLiteralLoose(
                                                  [
                                                    "syncd: syncdPeriodicSyncDays is 0, skipping sync",
                                                  ],
                                                )),
                                          ),
                                          o("WATimeUtils").DAY_SECONDS)
                                        : (e ||
                                            (await o(
                                              "WAWebSyncdSyncAllCollectionsJob",
                                            ).syncdSyncAllCollectionsJob()),
                                          o("WATimeUtils").DAY_SECONDS * t);
                                    }
                                  : t ===
                                      o("WAWebTasksTaskType").TaskType
                                        .CLEAN_ORPHAN_ADD_ONS
                                    ? (function () {
                                        var e = 30,
                                          t = 90;
                                        return async function () {
                                          try {
                                            await o(
                                              "WAWebDBPurgeExpiredRecords",
                                            ).purgeExpiredOrphanRecords(e, t);
                                          } catch (e) {
                                            o("WALogger")
                                              .ERROR(
                                                y ||
                                                  (y =
                                                    babelHelpers.taggedTemplateLiteralLoose(
                                                      [
                                                        "Failed to delete expired orphan add-on msgs: ",
                                                        "",
                                                      ],
                                                    )),
                                                e,
                                              )
                                              .verbose();
                                          }
                                          return o("WATimeUtils").DAY_SECONDS;
                                        };
                                      })()
                                    : t ===
                                        o("WAWebTasksTaskType").TaskType
                                          .CLEAN_POLL_PENDING_UPDATES
                                      ? async function () {
                                          return (
                                            await o(
                                              "WAWebPollPendingUpdatesCleanup",
                                            ).cleanExpiredPollPendingUpdates(),
                                            o("WATimeUtils").DAY_SECONDS
                                          );
                                        }
                                      : t ===
                                          o("WAWebTasksTaskType").TaskType
                                            .CLEAN_PAST_PARTICIPANTS
                                        ? async function () {
                                            try {
                                              await o(
                                                "WAWebApiParticipantStore",
                                              ).pruneExpiredPastParticipants();
                                            } catch (e) {
                                              o("WALogger")
                                                .ERROR(
                                                  C ||
                                                    (C =
                                                      babelHelpers.taggedTemplateLiteralLoose(
                                                        [
                                                          "Failed to delete the expired orphan reactions with error: ",
                                                          "",
                                                        ],
                                                      )),
                                                  e,
                                                )
                                                .verbose();
                                            }
                                            return o("WATimeUtils").DAY_SECONDS;
                                          }
                                        : t ===
                                            o("WAWebTasksTaskType").TaskType
                                              .CLEAN_EXPIRED_UTM
                                          ? function () {
                                              return o(
                                                "WAWebCTWAGatingUtils",
                                              ).isUtmTrackingEnabled()
                                                ? o("WAWebCleanUtmJob")
                                                    .cleanExpiredUtmJob()
                                                    .catch(function (e) {
                                                      o("WALogger")
                                                        .ERROR(
                                                          b ||
                                                            (b =
                                                              babelHelpers.taggedTemplateLiteralLoose(
                                                                [
                                                                  "Failed to clean expired UTM: ",
                                                                  "",
                                                                ],
                                                              )),
                                                          e,
                                                        )
                                                        .verbose();
                                                    })
                                                    .then(function () {
                                                      return o("WATimeUtils")
                                                        .DAY_SECONDS;
                                                    })
                                                : Promise.resolve(
                                                    o("WATaskScheduler")
                                                      .DO_NOT_RESCHEDULE,
                                                  );
                                            }
                                          : t ===
                                              o("WAWebTasksTaskType").TaskType
                                                .SEND_NON_MESSAGE_DATA_REQUEST
                                            ? async function () {
                                                return (
                                                  await o(
                                                    "WAWebNonMessageDataRequestMediaHandlingUtils",
                                                  ).retryNonMessageDataRequestJob(),
                                                  o("WATimeUtils")
                                                    .HOUR_SECONDS * 23
                                                );
                                              }
                                            : t ===
                                                o("WAWebTasksTaskType").TaskType
                                                  .DELETE_NEWSLETTER_PREVIEW_CHATS
                                              ? async function () {
                                                  return (
                                                    await o(
                                                      "WAWebNewsletterCleanupTasks",
                                                    ).deletePreviewNewsletters(),
                                                    o("WATimeUtils")
                                                      .HOUR_SECONDS * 4
                                                  );
                                                }
                                              : t ===
                                                  o("WAWebTasksTaskType")
                                                    .TaskType.REPORT_DB_VERSIONS
                                                ? async function () {
                                                    return (
                                                      await o(
                                                        "WAWebReportDbVerionsJob",
                                                      ).reportDbVersionsJob(),
                                                      o("WATimeUtils")
                                                        .DAY_SECONDS * 3
                                                    );
                                                  }
                                                : t ===
                                                    o("WAWebTasksTaskType")
                                                      .TaskType
                                                      .LOG_HISTORY_SYNC_STATUS_AFTER_PAIRING
                                                  ? async function () {
                                                      var e = o(
                                                        "WAWebUserPrefsMultiDevice",
                                                      ).getPairingTimestamp();
                                                      if (e != null) {
                                                        var t,
                                                          n =
                                                            (t = await o(
                                                              "WAWebUserPrefsHistorySync",
                                                            ).getHistorySyncStatusAfterPairingLoggingCount()) !=
                                                            null
                                                              ? t
                                                              : 0;
                                                        return n >= 5
                                                          ? (o("WALogger").LOG(
                                                              v ||
                                                                (v =
                                                                  babelHelpers.taggedTemplateLiteralLoose(
                                                                    [
                                                                      "[history sync] skip job: logged 4+ times",
                                                                    ],
                                                                  )),
                                                            ),
                                                            o("WATaskScheduler")
                                                              .DO_NOT_RESCHEDULE)
                                                          : (await o(
                                                              "WAWebLogHistorySyncStatusAfterPairingJob",
                                                            ).logHistorySyncStatusAfterPairingJob(
                                                              e,
                                                              n,
                                                            ),
                                                            n === 0
                                                              ? o("WATimeUtils")
                                                                  .MINUTE_SECONDS *
                                                                5
                                                              : o("WATimeUtils")
                                                                  .MINUTE_SECONDS *
                                                                10);
                                                      }
                                                      return 10;
                                                    }
                                                  : t ===
                                                      o("WAWebTasksTaskType")
                                                        .TaskType
                                                        .RESTART_RECENT_SYNC
                                                    ? async function () {
                                                        var e = o(
                                                          "WAWebUserPrefsMultiDevice",
                                                        ).getPairingTimestamp();
                                                        if (e != null) {
                                                          var t =
                                                            (o(
                                                              "WATimeUtils",
                                                            ).unixTime() -
                                                              e) /
                                                            60;
                                                          return (
                                                            t >= 5 &&
                                                              (await o(
                                                                "WAWebRestartRecentSyncJob",
                                                              ).restartRecentSyncJob()),
                                                            o("WATimeUtils")
                                                              .MINUTE_SECONDS *
                                                              5
                                                          );
                                                        }
                                                        return 10;
                                                      }
                                                    : t ===
                                                        o("WAWebTasksTaskType")
                                                          .TaskType
                                                          .CLEANUP_REPORTING_TABLE
                                                      ? async function () {
                                                          try {
                                                            var e;
                                                            (await o(
                                                              "WAWebDBReportingTokenUtils",
                                                            ).cleanupReportingTable(
                                                              (e = o(
                                                                "WAWebABProps",
                                                              ).getABPropConfigValue(
                                                                "rt_clean_reporting_tag",
                                                              )) != null
                                                                ? e
                                                                : o(
                                                                    "WAWebReportingTokenConstants",
                                                                  )
                                                                    .DEFAULT_RT_CLEANUP_OLDER_THAN_DAYS,
                                                            ),
                                                              await o(
                                                                "WAWebDBReportingTokenUtils",
                                                              ).cleanupReportingTokenAndContent(
                                                                o(
                                                                  "WAWebABProps",
                                                                ).getABPropConfigValue(
                                                                  "rt_clean_reporting_token",
                                                                ),
                                                              ));
                                                          } catch (e) {
                                                            o("WALogger")
                                                              .ERROR(
                                                                S ||
                                                                  (S =
                                                                    babelHelpers.taggedTemplateLiteralLoose(
                                                                      [
                                                                        "Failed to cleanup reporting token table: ",
                                                                        "",
                                                                      ],
                                                                    )),
                                                                e,
                                                              )
                                                              .tags(
                                                                "messaging",
                                                                "wa-ice",
                                                                "report-token",
                                                              );
                                                          }
                                                          return o(
                                                            "WATimeUtils",
                                                          ).DAY_SECONDS;
                                                        }
                                                      : t ===
                                                          o(
                                                            "WAWebTasksTaskType",
                                                          ).TaskType
                                                            .CLEANUP_GROUP_HISTORY_REPORTING_TOKEN_TABLE
                                                        ? async function () {
                                                            try {
                                                              await o(
                                                                "WAWebGroupHistoryReportingTokenDBUtils",
                                                              ).cleanupGroupHistoryReportingTokenTable(
                                                                30,
                                                                !0,
                                                              );
                                                            } catch (e) {
                                                              o("WALogger")
                                                                .ERROR(
                                                                  R ||
                                                                    (R =
                                                                      babelHelpers.taggedTemplateLiteralLoose(
                                                                        [
                                                                          "Failed to cleanup GHS reporting token table: ",
                                                                          "",
                                                                        ],
                                                                      )),
                                                                  e,
                                                                )
                                                                .tags(
                                                                  "messaging",
                                                                  "wa-ice",
                                                                  "group-history",
                                                                );
                                                            }
                                                            return o(
                                                              "WATimeUtils",
                                                            ).DAY_SECONDS;
                                                          }
                                                        : t ===
                                                            o(
                                                              "WAWebTasksTaskType",
                                                            ).TaskType
                                                              .SWEEP_GROUP_MEMBERSHIP_FORM_MEMBER_ANSWERS
                                                          ? async function () {
                                                              await o(
                                                                "WAWebABPropsCache",
                                                              ).waitForABPropConfigsReady();
                                                              try {
                                                                var e =
                                                                    await Z.load(),
                                                                  t =
                                                                    e.sweepGroupMembershipFormMemberAnswers;
                                                                return await t();
                                                              } catch (e) {
                                                                return (
                                                                  o("WALogger")
                                                                    .ERROR(
                                                                      L ||
                                                                        (L =
                                                                          babelHelpers.taggedTemplateLiteralLoose(
                                                                            [
                                                                              "Failed to sweep stored membership form answers",
                                                                            ],
                                                                          )),
                                                                    )
                                                                    .catching(
                                                                      r(
                                                                        "getErrorSafe",
                                                                      )(e),
                                                                    )
                                                                    .sendLogs(
                                                                      "group-membership-form-member-answers-sweep-failed",
                                                                      {
                                                                        sampling: 0.01,
                                                                      },
                                                                    ),
                                                                  o(
                                                                    "WATimeUtils",
                                                                  ).DAY_SECONDS
                                                                );
                                                              }
                                                            }
                                                          : t ===
                                                              o(
                                                                "WAWebTasksTaskType",
                                                              ).TaskType
                                                                .CLEANUP_SCHEDULED_MSG_REVEAL_KEYS
                                                            ? async function () {
                                                                try {
                                                                  (await o(
                                                                    "WAWebScheduledMsgRevealKeyStore",
                                                                  ).cleanupExpiredRevealKeys(),
                                                                    await o(
                                                                      "WAWebScheduledMsgOrphanRevealKeyStore",
                                                                    ).cleanupExpiredOrphanRevealKeys());
                                                                } catch (e) {
                                                                  o("WALogger")
                                                                    .ERROR(
                                                                      E ||
                                                                        (E =
                                                                          babelHelpers.taggedTemplateLiteralLoose(
                                                                            [
                                                                              "Failed to cleanup expired scheduled-message reveal keys: ",
                                                                              "",
                                                                            ],
                                                                          )),
                                                                      e,
                                                                    )
                                                                    .verbose();
                                                                }
                                                                return o(
                                                                  "WATimeUtils",
                                                                ).DAY_SECONDS;
                                                              }
                                                            : t ===
                                                                o(
                                                                  "WAWebTasksTaskType",
                                                                ).TaskType
                                                                  .CLEANUP_COEXV2_MESSAGING_STORES
                                                              ? async function () {
                                                                  try {
                                                                    await o(
                                                                      "WAWebCoexV2MessagingStoreCleanup",
                                                                    ).cleanupCoexV2MessagingStores();
                                                                  } catch (e) {
                                                                    o(
                                                                      "WALogger",
                                                                    )
                                                                      .ERROR(
                                                                        k ||
                                                                          (k =
                                                                            babelHelpers.taggedTemplateLiteralLoose(
                                                                              [
                                                                                "Failed to cleanup CoEx v2 messaging stores: ",
                                                                                "",
                                                                              ],
                                                                            )),
                                                                        e,
                                                                      )
                                                                      .catching(
                                                                        r(
                                                                          "getErrorSafe",
                                                                        )(e),
                                                                      )
                                                                      .verbose()
                                                                      .sendLogs(
                                                                        "coexv2-messaging-store-cleanup-failed",
                                                                        {
                                                                          sampling: 0.01,
                                                                        },
                                                                      );
                                                                  }
                                                                  return oe;
                                                                }
                                                              : t ===
                                                                  o(
                                                                    "WAWebTasksTaskType",
                                                                  ).TaskType
                                                                    .CLEANUP_WORK_COPY_RECEIPTS
                                                                ? async function () {
                                                                    try {
                                                                      var e =
                                                                          await ne.load(),
                                                                        t =
                                                                          e.pruneExpiredWorkCopyReceipts;
                                                                      await t();
                                                                    } catch (e) {
                                                                      o(
                                                                        "WALogger",
                                                                      )
                                                                        .ERROR(
                                                                          I ||
                                                                            (I =
                                                                              babelHelpers.taggedTemplateLiteralLoose(
                                                                                [
                                                                                  "[wawo] failed to prune expired Work copy receipts",
                                                                                ],
                                                                              )),
                                                                        )
                                                                        .catching(
                                                                          r(
                                                                            "getErrorSafe",
                                                                          )(e),
                                                                        )
                                                                        .sendLogs(
                                                                          "wawo-archive-receipt-prune-failed",
                                                                        );
                                                                    }
                                                                    return o(
                                                                      "WATimeUtils",
                                                                    )
                                                                      .DAY_SECONDS;
                                                                  }
                                                                : t ===
                                                                    o(
                                                                      "WAWebTasksTaskType",
                                                                    ).TaskType
                                                                      .CLEANUP_GROUP_ROOT_KEYS
                                                                  ? async function () {
                                                                      try {
                                                                        await o(
                                                                          "WAWebGroupRootKeyEntryPoints",
                                                                        ).pruneExpiredGroupRootKeys(
                                                                          Date.now(),
                                                                        );
                                                                      } catch (e) {
                                                                        o(
                                                                          "WALogger",
                                                                        )
                                                                          .ERROR(
                                                                            T ||
                                                                              (T =
                                                                                babelHelpers.taggedTemplateLiteralLoose(
                                                                                  [
                                                                                    "[group-root-key] failed to prune expired group root keys",
                                                                                  ],
                                                                                )),
                                                                          )
                                                                          .catching(
                                                                            r(
                                                                              "getErrorSafe",
                                                                            )(
                                                                              e,
                                                                            ),
                                                                          )
                                                                          .sendLogs(
                                                                            "group-root-key-prune-failed",
                                                                            {
                                                                              sampling: 0.01,
                                                                            },
                                                                          );
                                                                      }
                                                                      try {
                                                                        await o(
                                                                          "WAWebUpdateDbForCommunityAction",
                                                                        ).retryFailedGroupEncryptionDataDeletions();
                                                                      } catch (e) {
                                                                        o(
                                                                          "WALogger",
                                                                        )
                                                                          .ERROR(
                                                                            D ||
                                                                              (D =
                                                                                babelHelpers.taggedTemplateLiteralLoose(
                                                                                  [
                                                                                    "[group-root-key] failed to retry deleting group encryption data",
                                                                                  ],
                                                                                )),
                                                                          )
                                                                          .catching(
                                                                            r(
                                                                              "getErrorSafe",
                                                                            )(
                                                                              e,
                                                                            ),
                                                                          )
                                                                          .sendLogs(
                                                                            "group-encryption-data-delete-retry-failed",
                                                                            {
                                                                              sampling: 0.01,
                                                                            },
                                                                          );
                                                                      }
                                                                      try {
                                                                        await o(
                                                                          "WAWebGroupMembershipFormCleanupEntryPoints",
                                                                        ).pruneExpiredGroupMembershipFormRequests();
                                                                      } catch (e) {
                                                                        o(
                                                                          "WALogger",
                                                                        )
                                                                          .ERROR(
                                                                            x ||
                                                                              (x =
                                                                                babelHelpers.taggedTemplateLiteralLoose(
                                                                                  [
                                                                                    "[GMF] failed to prune expired membership form requests",
                                                                                  ],
                                                                                )),
                                                                          )
                                                                          .catching(
                                                                            r(
                                                                              "getErrorSafe",
                                                                            )(
                                                                              e,
                                                                            ),
                                                                          )
                                                                          .sendLogs(
                                                                            "group-membership-form-prune-failed",
                                                                            {
                                                                              sampling: 0.01,
                                                                            },
                                                                          );
                                                                      }
                                                                      return o(
                                                                        "WATimeUtils",
                                                                      )
                                                                        .DAY_SECONDS;
                                                                    }
                                                                  : t ===
                                                                      o(
                                                                        "WAWebTasksTaskType",
                                                                      ).TaskType
                                                                        .GROUP_ROOT_KEY_RECOVERY
                                                                    ? async function () {
                                                                        await o(
                                                                          "WAWebABPropsCache",
                                                                        ).waitForABPropConfigsReady();
                                                                        var e =
                                                                          o(
                                                                            "WAWebGroupRootKeyGatingUtils",
                                                                          ).isGroupRootKeyEnabled()
                                                                            ? await o(
                                                                                "WAWebGroupRootKeyEntryPoints",
                                                                              ).runRootKeyRecoverySweep()
                                                                            : null;
                                                                        return Math.min(
                                                                          Math.floor(
                                                                            o(
                                                                              "WAWebGroupRootKeyGatingUtils",
                                                                            ).getRequestThrottleMs() /
                                                                              1e3,
                                                                          ),
                                                                          ae,
                                                                          e !=
                                                                            null
                                                                            ? Math.max(
                                                                                o(
                                                                                  "WATimeUtils",
                                                                                )
                                                                                  .MINUTE_SECONDS,
                                                                                Math.ceil(
                                                                                  (e -
                                                                                    o(
                                                                                      "WATimeUtils",
                                                                                    ).unixTimeMs()) /
                                                                                    1e3,
                                                                                ),
                                                                              )
                                                                            : 1 /
                                                                                0,
                                                                        );
                                                                      }
                                                                    : t ===
                                                                        o(
                                                                          "WAWebTasksTaskType",
                                                                        )
                                                                          .TaskType
                                                                          .CLEANUP_3PD_SIGNALS_TABLE
                                                                      ? async function () {
                                                                          try {
                                                                            o(
                                                                              "WAWebABProps",
                                                                            ).getABPropConfigValue(
                                                                              "ctwa_download_3pd_signals",
                                                                            ) &&
                                                                              (await o(
                                                                                "WAWebDownloads3PDSignalsDatabaseApi",
                                                                              ).cleanup3PDSignalsTable());
                                                                          } catch (e) {
                                                                            o(
                                                                              "WALogger",
                                                                            )
                                                                              .ERROR(
                                                                                $ ||
                                                                                  ($ =
                                                                                    babelHelpers.taggedTemplateLiteralLoose(
                                                                                      [
                                                                                        "Failed to cleanup 3PD Signals table: ",
                                                                                        "",
                                                                                      ],
                                                                                    )),
                                                                                e,
                                                                              )
                                                                              .tags(
                                                                                "3pd-signals",
                                                                              );
                                                                          }
                                                                          return o(
                                                                            "WATimeUtils",
                                                                          )
                                                                            .DAY_SECONDS;
                                                                        }
                                                                      : t ===
                                                                          o(
                                                                            "WAWebTasksTaskType",
                                                                          )
                                                                            .TaskType
                                                                            .FETCH_QUICK_PROMOTIONS
                                                                        ? async function () {
                                                                            if (
                                                                              o(
                                                                                "WAWebMobilePlatforms",
                                                                              ).isSMB()
                                                                            ) {
                                                                              o(
                                                                                "WALogger",
                                                                              ).LOG(
                                                                                P ||
                                                                                  (P =
                                                                                    babelHelpers.taggedTemplateLiteralLoose(
                                                                                      [
                                                                                        "fetchQuickPromotions: fetching quick promotions",
                                                                                      ],
                                                                                    )),
                                                                              );
                                                                              var e =
                                                                                  await J.load(),
                                                                                t =
                                                                                  e.fetchQuickPromotions;
                                                                              await t();
                                                                            } else {
                                                                              var n =
                                                                                  await Y.load(),
                                                                                r =
                                                                                  n.fetchConsumerQuickPromotions;
                                                                              (o(
                                                                                "WALogger",
                                                                              ).LOG(
                                                                                N ||
                                                                                  (N =
                                                                                    babelHelpers.taggedTemplateLiteralLoose(
                                                                                      [
                                                                                        "fetchConsumerQuickPromotions: fetching",
                                                                                      ],
                                                                                    )),
                                                                              ),
                                                                                await r());
                                                                            }
                                                                            return (
                                                                              o(
                                                                                "WAWebQuickPromotionGating",
                                                                              ).qpGraphQLFetchIntervalMinutes() *
                                                                              o(
                                                                                "WATimeUtils",
                                                                              )
                                                                                .MINUTE_SECONDS
                                                                            );
                                                                          }
                                                                        : t ===
                                                                            o(
                                                                              "WAWebTasksTaskType",
                                                                            )
                                                                              .TaskType
                                                                              .WAFFLE_SCHEDULED_TASKS
                                                                          ? async function () {
                                                                              return (
                                                                                await o(
                                                                                  "WAWebAccountLinkingScheduledJobs",
                                                                                ).scheduledWaffleJobs(),
                                                                                o(
                                                                                  "WATimeUtils",
                                                                                )
                                                                                  .DAY_SECONDS
                                                                              );
                                                                            }
                                                                          : t ===
                                                                              o(
                                                                                "WAWebTasksTaskType",
                                                                              )
                                                                                .TaskType
                                                                                .CLEAR_GALAXY_FLOWS_CACHE
                                                                            ? async function () {
                                                                                return (
                                                                                  await o(
                                                                                    "WAWebGalaxyFlowsUtils",
                                                                                  ).clearGalaxyFlowsCache(),
                                                                                  7 *
                                                                                    o(
                                                                                      "WATimeUtils",
                                                                                    )
                                                                                      .DAY_SECONDS
                                                                                );
                                                                              }
                                                                            : t ===
                                                                                o(
                                                                                  "WAWebTasksTaskType",
                                                                                )
                                                                                  .TaskType
                                                                                  .CLEAR_FALCO_BUFFER
                                                                              ? async function (
                                                                                  e,
                                                                                ) {
                                                                                  return (
                                                                                    e ||
                                                                                      (await o(
                                                                                        "WAWebClearFalcoBufferJob",
                                                                                      ).clearFalcoBufferJob()),
                                                                                    o(
                                                                                      "WATimeUtils",
                                                                                    )
                                                                                      .DAY_SECONDS
                                                                                  );
                                                                                }
                                                                              : t ===
                                                                                  o(
                                                                                    "WAWebTasksTaskType",
                                                                                  )
                                                                                    .TaskType
                                                                                    .SEND_WAM_FINGERPRINT
                                                                                ? async function () {
                                                                                    return (
                                                                                      await o(
                                                                                        "WAWebFingerprintJob",
                                                                                      ).sendWamFingerprintJob(),
                                                                                      o(
                                                                                        "WATimeUtils",
                                                                                      )
                                                                                        .DAY_SECONDS *
                                                                                        2
                                                                                    );
                                                                                  }
                                                                                : t ===
                                                                                    o(
                                                                                      "WAWebTasksTaskType",
                                                                                    )
                                                                                      .TaskType
                                                                                      .INACTIVE_GROUP_LID_MIGRATION
                                                                                  ? async function () {
                                                                                      var e =
                                                                                        o(
                                                                                          "WAWebUserPrefsMultiDevice",
                                                                                        ).getPairingTimestamp();
                                                                                      if (
                                                                                        e !=
                                                                                        null
                                                                                      ) {
                                                                                        var t =
                                                                                            o(
                                                                                              "WATimeUtils",
                                                                                            ).unixTime() -
                                                                                            e,
                                                                                          n =
                                                                                            o(
                                                                                              "WATimeUtils",
                                                                                            ).MINUTE_SECONDS;
                                                                                        if (
                                                                                          t <
                                                                                          n
                                                                                        )
                                                                                          return (
                                                                                            n -
                                                                                            t
                                                                                          );
                                                                                        try {
                                                                                          await o(
                                                                                            "WAWebInactiveGroupLidMigrationJob",
                                                                                          ).migrateInactiveGroupsToLid();
                                                                                        } catch (e) {
                                                                                          o(
                                                                                            "WALogger",
                                                                                          )
                                                                                            .ERROR(
                                                                                              M ||
                                                                                                (M =
                                                                                                  babelHelpers.taggedTemplateLiteralLoose(
                                                                                                    [
                                                                                                      "Failed to run LID inactive group migration: ",
                                                                                                      "",
                                                                                                    ],
                                                                                                  )),
                                                                                              e,
                                                                                            )
                                                                                            .verbose();
                                                                                        }
                                                                                        return o(
                                                                                          "WATimeUtils",
                                                                                        )
                                                                                          .DAY_SECONDS;
                                                                                      }
                                                                                      return 30;
                                                                                    }
                                                                                  : t ===
                                                                                      o(
                                                                                        "WAWebTasksTaskType",
                                                                                      )
                                                                                        .TaskType
                                                                                        .QUERY_MISSING_PARENT_GROUPS
                                                                                    ? async function () {
                                                                                        try {
                                                                                          await o(
                                                                                            "WAWebQueryMissingParentGroupJob",
                                                                                          ).queryMissingParentGroups();
                                                                                        } catch (e) {
                                                                                          o(
                                                                                            "WALogger",
                                                                                          )
                                                                                            .ERROR(
                                                                                              w ||
                                                                                                (w =
                                                                                                  babelHelpers.taggedTemplateLiteralLoose(
                                                                                                    [
                                                                                                      "Failed to query missing parent groups: ",
                                                                                                      "",
                                                                                                    ],
                                                                                                  )),
                                                                                              e,
                                                                                            )
                                                                                            .verbose()
                                                                                            .sendLogs(
                                                                                              "query-missing-parent-groups-failed",
                                                                                            );
                                                                                        }
                                                                                        return o(
                                                                                          "WATimeUtils",
                                                                                        )
                                                                                          .DAY_SECONDS;
                                                                                      }
                                                                                    : t ===
                                                                                        o(
                                                                                          "WAWebTasksTaskType",
                                                                                        )
                                                                                          .TaskType
                                                                                          .CANONICAL_ENT_TOKEN_REFRESH
                                                                                      ? async function () {
                                                                                          if (
                                                                                            n(
                                                                                              "cr:18918",
                                                                                            ) !=
                                                                                              null &&
                                                                                            o(
                                                                                              "WAWebCanonicalGating",
                                                                                            ).isCanonicalAuthV2Enabled()
                                                                                          )
                                                                                            return await n(
                                                                                              "cr:18918",
                                                                                            ).ensureCanonicalAuthV2Credentials();
                                                                                          if (
                                                                                            !o(
                                                                                              "WAWebCanonicalGating",
                                                                                            ).isCanonicalRecoveryEnabled()
                                                                                          )
                                                                                            return o(
                                                                                              "WATimeUtils",
                                                                                            )
                                                                                              .DAY_SECONDS;
                                                                                          var e =
                                                                                              await X.load(),
                                                                                            t =
                                                                                              e.maybeRecoverCanonicalCredentials,
                                                                                            r =
                                                                                              await t();
                                                                                          return r;
                                                                                        }
                                                                                      : t ===
                                                                                          o(
                                                                                            "WAWebTasksTaskType",
                                                                                          )
                                                                                            .TaskType
                                                                                            .CLEAN_META_AI_BOT_SESSION
                                                                                        ? async function () {
                                                                                            return (
                                                                                              await o(
                                                                                                "WAWebMetaAiBotSessionCleanupJob",
                                                                                              ).maybeCleanupMetaAiBotSession(),
                                                                                              o(
                                                                                                "WATimeUtils",
                                                                                              )
                                                                                                .DAY_SECONDS
                                                                                            );
                                                                                          }
                                                                                        : t ===
                                                                                            o(
                                                                                              "WAWebTasksTaskType",
                                                                                            )
                                                                                              .TaskType
                                                                                              .CLEAN_WEBTP_SHARED_SESSIONS
                                                                                          ? async function () {
                                                                                              if (
                                                                                                (await o(
                                                                                                  "WAWebABPropsCache",
                                                                                                ).waitForABPropConfigsReady(),
                                                                                                !r(
                                                                                                  "justknobx",
                                                                                                )._(
                                                                                                  "2214",
                                                                                                ))
                                                                                              )
                                                                                                return o(
                                                                                                  "WATimeUtils",
                                                                                                )
                                                                                                  .DAY_SECONDS;
                                                                                              try {
                                                                                                await o(
                                                                                                  "WAWebRemoveExpiredWebTPSharedSessions",
                                                                                                ).removeExpiredWebTPSharedSessions();
                                                                                              } catch (e) {
                                                                                                o(
                                                                                                  "WALogger",
                                                                                                )
                                                                                                  .ERROR(
                                                                                                    A ||
                                                                                                      (A =
                                                                                                        babelHelpers.taggedTemplateLiteralLoose(
                                                                                                          [
                                                                                                            "Failed to clean expired WebTP shared sessions: ",
                                                                                                            "",
                                                                                                          ],
                                                                                                        )),
                                                                                                    e,
                                                                                                  )
                                                                                                  .verbose();
                                                                                              }
                                                                                              return o(
                                                                                                "WATimeUtils",
                                                                                              )
                                                                                                .DAY_SECONDS;
                                                                                            }
                                                                                          : t ===
                                                                                              o(
                                                                                                "WAWebTasksTaskType",
                                                                                              )
                                                                                                .TaskType
                                                                                                .PURGE_QPL_STORAGE
                                                                                            ? async function () {
                                                                                                try {
                                                                                                  await o(
                                                                                                    "WAWebQplStorage",
                                                                                                  ).destroy();
                                                                                                } catch (e) {
                                                                                                  o(
                                                                                                    "WALogger",
                                                                                                  )
                                                                                                    .ERROR(
                                                                                                      F ||
                                                                                                        (F =
                                                                                                          babelHelpers.taggedTemplateLiteralLoose(
                                                                                                            [
                                                                                                              "Failed to purge deprecated qpl-storage: ",
                                                                                                              "",
                                                                                                            ],
                                                                                                          )),
                                                                                                      e,
                                                                                                    )
                                                                                                    .verbose();
                                                                                                }
                                                                                                return o(
                                                                                                  "WATaskScheduler",
                                                                                                )
                                                                                                  .DO_NOT_RESCHEDULE;
                                                                                              }
                                                                                            : t ===
                                                                                                o(
                                                                                                  "WAWebTasksTaskType",
                                                                                                )
                                                                                                  .TaskType
                                                                                                  .CLEANUP_STALE_CAMPAIGNS
                                                                                              ? async function () {
                                                                                                  try {
                                                                                                    await o(
                                                                                                      "WAWebBizBroadcastCampaignCleanup",
                                                                                                    ).cleanupStaleCampaigns();
                                                                                                  } catch (e) {
                                                                                                    o(
                                                                                                      "WALogger",
                                                                                                    )
                                                                                                      .ERROR(
                                                                                                        O ||
                                                                                                          (O =
                                                                                                            babelHelpers.taggedTemplateLiteralLoose(
                                                                                                              [
                                                                                                                "Failed to cleanup stale campaigns: ",
                                                                                                                "",
                                                                                                              ],
                                                                                                            )),
                                                                                                        e,
                                                                                                      )
                                                                                                      .tags(
                                                                                                        "wa-smb",
                                                                                                        "business-broadcast",
                                                                                                      );
                                                                                                  }
                                                                                                  return (
                                                                                                    o(
                                                                                                      "WATimeUtils",
                                                                                                    )
                                                                                                      .DAY_SECONDS *
                                                                                                    5
                                                                                                  );
                                                                                                }
                                                                                              : t ===
                                                                                                  o(
                                                                                                    "WAWebTasksTaskType",
                                                                                                  )
                                                                                                    .TaskType
                                                                                                    .CLEAN_EXPIRED_QUARANTINE_DATA
                                                                                                ? async function () {
                                                                                                    try {
                                                                                                      await o(
                                                                                                        "WAWebQuarantineDataCleanupJob",
                                                                                                      ).cleanExpiredQuarantineDataJob();
                                                                                                    } catch (e) {
                                                                                                      o(
                                                                                                        "WALogger",
                                                                                                      )
                                                                                                        .ERROR(
                                                                                                          B ||
                                                                                                            (B =
                                                                                                              babelHelpers.taggedTemplateLiteralLoose(
                                                                                                                [
                                                                                                                  "Failed to cleanup expired quarantine data: ",
                                                                                                                  "",
                                                                                                                ],
                                                                                                              )),
                                                                                                          e,
                                                                                                        )
                                                                                                        .verbose();
                                                                                                    }
                                                                                                    return o(
                                                                                                      "WATimeUtils",
                                                                                                    )
                                                                                                      .DAY_SECONDS;
                                                                                                  }
                                                                                                : t ===
                                                                                                    o(
                                                                                                      "WAWebTasksTaskType",
                                                                                                    )
                                                                                                      .TaskType
                                                                                                      .CLEAN_EXPIRED_MUSIC_LYRICS
                                                                                                  ? async function () {
                                                                                                      try {
                                                                                                        await o(
                                                                                                          "WAWebMusicLyricsRetentionJob",
                                                                                                        ).cleanExpiredMusicLyricsJob();
                                                                                                      } catch (e) {
                                                                                                        o(
                                                                                                          "WALogger",
                                                                                                        )
                                                                                                          .ERROR(
                                                                                                            W ||
                                                                                                              (W =
                                                                                                                babelHelpers.taggedTemplateLiteralLoose(
                                                                                                                  [
                                                                                                                    "Failed to clean up expired music lyrics: ",
                                                                                                                    "",
                                                                                                                  ],
                                                                                                                )),
                                                                                                            e,
                                                                                                          )
                                                                                                          .catching(
                                                                                                            r(
                                                                                                              "getErrorSafe",
                                                                                                            )(
                                                                                                              e,
                                                                                                            ),
                                                                                                          )
                                                                                                          .verbose()
                                                                                                          .sendLogs(
                                                                                                            "music-lyrics-retention-failed",
                                                                                                          );
                                                                                                      }
                                                                                                      return o(
                                                                                                        "WATimeUtils",
                                                                                                      )
                                                                                                        .DAY_SECONDS;
                                                                                                    }
                                                                                                  : t ===
                                                                                                      o(
                                                                                                        "WAWebTasksTaskType",
                                                                                                      )
                                                                                                        .TaskType
                                                                                                        .CLEAN_EXPIRED_NEWSLETTER_ADMIN_PROFILES
                                                                                                    ? async function () {
                                                                                                        try {
                                                                                                          var e =
                                                                                                              await re.load(),
                                                                                                            t =
                                                                                                              e.deleteExpiredNewsletterAdminProfiles;
                                                                                                          await t();
                                                                                                        } catch (e) {
                                                                                                          o(
                                                                                                            "WALogger",
                                                                                                          )
                                                                                                            .ERROR(
                                                                                                              q ||
                                                                                                                (q =
                                                                                                                  babelHelpers.taggedTemplateLiteralLoose(
                                                                                                                    [
                                                                                                                      "newsletter admin profile cleanup failed",
                                                                                                                    ],
                                                                                                                  )),
                                                                                                            )
                                                                                                            .catching(
                                                                                                              r(
                                                                                                                "getErrorSafe",
                                                                                                              )(
                                                                                                                e,
                                                                                                              ),
                                                                                                            )
                                                                                                            .sendLogs(
                                                                                                              "newsletter-admin-profiles-cleanup-failed",
                                                                                                              {
                                                                                                                sampling: 0.1,
                                                                                                              },
                                                                                                            );
                                                                                                        }
                                                                                                        return o(
                                                                                                          "WATimeUtils",
                                                                                                        )
                                                                                                          .DAY_SECONDS;
                                                                                                      }
                                                                                                    : t ===
                                                                                                        o(
                                                                                                          "WAWebTasksTaskType",
                                                                                                        )
                                                                                                          .TaskType
                                                                                                          .OPUS_MIGRATION
                                                                                                      ? async function () {
                                                                                                          await o(
                                                                                                            "WAWebABPropsCache",
                                                                                                          ).waitForABPropConfigsReady();
                                                                                                          var e =
                                                                                                            o(
                                                                                                              "WAWebABProps",
                                                                                                            ).getABPropConfigValue(
                                                                                                              "opus_enabled",
                                                                                                            );
                                                                                                          if (
                                                                                                            !e
                                                                                                          )
                                                                                                            return o(
                                                                                                              "WATimeUtils",
                                                                                                            )
                                                                                                              .DAY_SECONDS;
                                                                                                          var t =
                                                                                                            o(
                                                                                                              "WAWebABProps",
                                                                                                            ).getABPropConfigValue(
                                                                                                              "opus_t",
                                                                                                            );
                                                                                                          if (
                                                                                                            t ==
                                                                                                            null
                                                                                                          )
                                                                                                            return o(
                                                                                                              "WATimeUtils",
                                                                                                            )
                                                                                                              .DAY_SECONDS;
                                                                                                          var n =
                                                                                                            o(
                                                                                                              "WATimeUtils",
                                                                                                            ).unixTime();
                                                                                                          return n <
                                                                                                            t
                                                                                                            ? t -
                                                                                                                n
                                                                                                            : (await o(
                                                                                                                "WAWebOpusMigration",
                                                                                                              ).runOpusMigration(),
                                                                                                              o(
                                                                                                                "WATaskScheduler",
                                                                                                              )
                                                                                                                .DO_NOT_RESCHEDULE);
                                                                                                        }
                                                                                                      : t ===
                                                                                                          o(
                                                                                                            "WAWebTasksTaskType",
                                                                                                          )
                                                                                                            .TaskType
                                                                                                            .SYNC_ORGS
                                                                                                        ? async function () {
                                                                                                            try {
                                                                                                              await o(
                                                                                                                "WAWebOrgBackgroundSyncJob",
                                                                                                              ).runOrgBackgroundSync();
                                                                                                            } catch (e) {
                                                                                                              o(
                                                                                                                "WALogger",
                                                                                                              )
                                                                                                                .ERROR(
                                                                                                                  U ||
                                                                                                                    (U =
                                                                                                                      babelHelpers.taggedTemplateLiteralLoose(
                                                                                                                        [
                                                                                                                          "Failed to sync orgs in the background: ",
                                                                                                                          "",
                                                                                                                        ],
                                                                                                                      )),
                                                                                                                  e,
                                                                                                                )
                                                                                                                .verbose();
                                                                                                            }
                                                                                                            return o(
                                                                                                              "WATimeUtils",
                                                                                                            )
                                                                                                              .DAY_SECONDS;
                                                                                                          }
                                                                                                        : t ===
                                                                                                            o(
                                                                                                              "WAWebTasksTaskType",
                                                                                                            )
                                                                                                              .TaskType
                                                                                                              .PQ_SESSION_UPGRADE
                                                                                                          ? async function () {
                                                                                                              await o(
                                                                                                                "WAWebABPropsCache",
                                                                                                              ).waitForABPropConfigsReady();
                                                                                                              var e =
                                                                                                                o(
                                                                                                                  "WAWebPQGatingUtils",
                                                                                                                ).getPqSessionUpgradePolicy();
                                                                                                              if (
                                                                                                                e ==
                                                                                                                null
                                                                                                              )
                                                                                                                return o(
                                                                                                                  "WATimeUtils",
                                                                                                                )
                                                                                                                  .DAY_SECONDS;
                                                                                                              try {
                                                                                                                var t =
                                                                                                                    await ee.load(),
                                                                                                                  n =
                                                                                                                    t.runPQSessionUpgradeJob;
                                                                                                                return await n(
                                                                                                                  e,
                                                                                                                );
                                                                                                              } catch (e) {
                                                                                                                return (
                                                                                                                  o(
                                                                                                                    "WALogger",
                                                                                                                  )
                                                                                                                    .ERROR(
                                                                                                                      V ||
                                                                                                                        (V =
                                                                                                                          babelHelpers.taggedTemplateLiteralLoose(
                                                                                                                            [
                                                                                                                              "Failed to upgrade PQ sessions",
                                                                                                                            ],
                                                                                                                          )),
                                                                                                                    )
                                                                                                                    .catching(
                                                                                                                      r(
                                                                                                                        "getErrorSafe",
                                                                                                                      )(
                                                                                                                        e,
                                                                                                                      ),
                                                                                                                    )
                                                                                                                    .sendLogs(
                                                                                                                      "pq-session-upgrade-task-failed",
                                                                                                                    ),
                                                                                                                  o(
                                                                                                                    "WATimeUtils",
                                                                                                                  )
                                                                                                                    .DAY_SECONDS
                                                                                                                );
                                                                                                              }
                                                                                                            }
                                                                                                          : t ===
                                                                                                              o(
                                                                                                                "WAWebTasksTaskType",
                                                                                                              )
                                                                                                                .TaskType
                                                                                                                .REFRESH_AUDIENCE_EXPRESSIONS
                                                                                                            ? async function (
                                                                                                                e,
                                                                                                              ) {
                                                                                                                if (
                                                                                                                  e
                                                                                                                )
                                                                                                                  return o(
                                                                                                                    "WATimeUtils",
                                                                                                                  )
                                                                                                                    .HOUR_SECONDS;
                                                                                                                try {
                                                                                                                  var t =
                                                                                                                      await Q.load(),
                                                                                                                    n =
                                                                                                                      t.refreshTimeBasedAudiences;
                                                                                                                  await n();
                                                                                                                } catch (e) {
                                                                                                                  o(
                                                                                                                    "WALogger",
                                                                                                                  )
                                                                                                                    .ERROR(
                                                                                                                      H ||
                                                                                                                        (H =
                                                                                                                          babelHelpers.taggedTemplateLiteralLoose(
                                                                                                                            [
                                                                                                                              "Failed to refresh audience expressions: ",
                                                                                                                              "",
                                                                                                                            ],
                                                                                                                          )),
                                                                                                                      e,
                                                                                                                    )
                                                                                                                    .tags(
                                                                                                                      "wa-smb",
                                                                                                                      "business-broadcast",
                                                                                                                      "audience-refresh",
                                                                                                                    );
                                                                                                                }
                                                                                                                return (
                                                                                                                  o(
                                                                                                                    "WATimeUtils",
                                                                                                                  )
                                                                                                                    .HOUR_SECONDS *
                                                                                                                  6
                                                                                                                );
                                                                                                              }
                                                                                                            : t ===
                                                                                                                o(
                                                                                                                  "WAWebTasksTaskType",
                                                                                                                )
                                                                                                                  .TaskType
                                                                                                                  .REFRESH_FOR_YOU_SUGGESTION
                                                                                                              ? async function (
                                                                                                                  e,
                                                                                                                ) {
                                                                                                                  return (
                                                                                                                    e ||
                                                                                                                      (await o(
                                                                                                                        "WAWebABPropsCache",
                                                                                                                      ).waitForABPropConfigsReady(),
                                                                                                                      o(
                                                                                                                        "WAWebABProps",
                                                                                                                      ).getABPropConfigValue(
                                                                                                                        "for_you_suggestion_run_cron_job_enabled",
                                                                                                                        {
                                                                                                                          suppressExposure:
                                                                                                                            !0,
                                                                                                                        },
                                                                                                                      ) &&
                                                                                                                        o(
                                                                                                                          "WAWebBackendApi",
                                                                                                                        ).frontendFireAndForget(
                                                                                                                          "refreshBizBroadcastForYouSuggestion",
                                                                                                                          {},
                                                                                                                        )),
                                                                                                                    o(
                                                                                                                      "WATimeUtils",
                                                                                                                    )
                                                                                                                      .DAY_SECONDS
                                                                                                                  );
                                                                                                                }
                                                                                                              : t ===
                                                                                                                  o(
                                                                                                                    "WAWebTasksTaskType",
                                                                                                                  )
                                                                                                                    .TaskType
                                                                                                                    .TEE_TEST_REQUEST
                                                                                                                ? function (
                                                                                                                    e,
                                                                                                                  ) {
                                                                                                                    return n(
                                                                                                                      "cr:35012",
                                                                                                                    ) ==
                                                                                                                      null
                                                                                                                      ? Promise.resolve(
                                                                                                                          o(
                                                                                                                            "WATaskScheduler",
                                                                                                                          )
                                                                                                                            .DO_NOT_RESCHEDULE,
                                                                                                                        )
                                                                                                                      : n(
                                                                                                                          "cr:35012",
                                                                                                                        ).runTeeTestRequestTask(
                                                                                                                          {
                                                                                                                            isFirstRun:
                                                                                                                              e,
                                                                                                                          },
                                                                                                                        );
                                                                                                                  }
                                                                                                                : (function () {
                                                                                                                    throw Error(
                                                                                                                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                                                                                                        t,
                                                                                                                    );
                                                                                                                  })();
    }
    function ce() {
      te.load()
        .then(function (e) {
          var t = e.generateAndUploadPQPreKeys;
          return t();
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              G ||
                (G = babelHelpers.taggedTemplateLiteralLoose([
                  "RotateKeyTask: PQ prekey re-upload failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("pq-prekeys-reupload-failed");
        });
    }
    function de() {
      return {
        scheduledTimeResolver: {
          get: function (t) {
            return o("WAWebApiTasksScheduledTime").getTaskScheduledTime(
              String(t),
            );
          },
          set: function (t, n) {
            return o("WAWebApiTasksScheduledTime").updateTaskScheduledTime(
              String(t),
              n,
            );
          },
        },
      };
    }
    function me(e) {
      var t = ue(e);
      t != null &&
        (o("WALogger").LOG(
          z ||
            (z = babelHelpers.taggedTemplateLiteralLoose([
              "maybeRegisterTask: registering task ",
              "",
            ])),
          e,
        ),
        o("WATaskScheduler").registerTask(e, t));
    }
    function pe() {
      (o("WATaskScheduler").startScheduler(de()),
        ie.forEach(me),
        o("WAWebMobilePlatforms").isSMB() && le.forEach(me),
        r("gkx")("26258") || se.forEach(me));
    }
    l.registerTasks = pe;
  },
  98,
);
