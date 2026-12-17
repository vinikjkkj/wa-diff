__d(
  "WAWebHandleHistorySyncChunk",
  [
    "JSResourceForInteraction",
    "WABinary",
    "WAGzip",
    "WALogger",
    "WALongInt",
    "WAPromiseDelays",
    "WATimeUtils",
    "WAWebAddonProcessMsgsUtils",
    "WAWebApiChatBulkGetByHistory",
    "WAWebApiChatCommon",
    "WAWebApiHistorySyncNotification",
    "WAWebAppTracker",
    "WAWebBackendEventBus",
    "WAWebChatConstants",
    "WAWebCurrentUser",
    "WAWebDBCreateLidPnMappings",
    "WAWebDBMessageUtils",
    "WAWebDownloadManager",
    "WAWebGetHistorySyncMetrics",
    "WAWebGetHistorySyncProgress",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebHandleHistorySyncMsg",
    "WAWebHistoryMsgHandlerAction",
    "WAWebHistorySyncClearGuard",
    "WAWebHistorySyncDynamicThrottlingManager",
    "WAWebHistorySyncHandlePushname",
    "WAWebHistorySyncHandleStatusMessages",
    "WAWebHistorySyncLidChatGating",
    "WAWebHistorySyncLogUtils",
    "WAWebHistorySyncNotificationCommonUtils",
    "WAWebHistorySyncNotificationUtils",
    "WAWebHistorySyncProgress",
    "WAWebHistorySyncWorkerCompatibleNotificationUtils",
    "WAWebHttpErrors",
    "WAWebLimitSharingProtoUtils",
    "WAWebMdSyncDownloadFailureReason",
    "WAWebMessageAssociation.flow",
    "WAWebMetricsAttributionActions",
    "WAWebMmsClient",
    "WAWebMsgKey",
    "WAWebNetworkStatus",
    "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
    "WAWebNonMessageDataRequestLoggingUtils",
    "WAWebOmittedConversationMetadataCapabilities",
    "WAWebProtobufsE2E.pb",
    "WAWebProtobufsHistorySync.pb",
    "WAWebProtobufsMdStorageMsgRowOpaqueData.pb",
    "WAWebReleaseToEventLoop",
    "WAWebSchemaMessage",
    "WAWebSeedHistorySyncLearnedPnState",
    "WAWebSendHistSyncServerErrorReceiptJob",
    "WAWebSendReceiptJobCommon",
    "WAWebSetUsernameJob",
    "WAWebStartMediaDownloadQpl",
    "WAWebSyncGatingUtils",
    "WAWebThreadMsgUtils",
    "WAWebUpdateLidMetadataApi",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsTypes",
    "WAWebUsernameGatingUtils",
    "WAWebWamEnumMdBootstrapStepResult",
    "WAWebWamEnumPeerDataResponseApplyResultType",
    "WAWebWidFactory",
    "decodeProtobuf",
    "getErrorSafe",
    "gkx",
    "isEmptyObject",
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
      Q,
      X,
      Y,
      J,
      Z,
      ee,
      te = r("JSResourceForInteraction")(
        "WAWebOmittedConversationMetadataReceiver",
      ).__setRef("WAWebHandleHistorySyncChunk"),
      ne = r("JSResourceForInteraction")(
        "WAWebOmittedHistorySyncOnDemand",
      ).__setRef("WAWebHandleHistorySyncChunk"),
      re = 10;
    async function oe(t, n) {
      var a =
          n != null
            ? n
            : {
                qpl: o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
                  entryPoint: "HandleHistorySyncChunk",
                }),
                initialChunkRetryCount: 0,
              },
        i = a.initialChunkRetryCount,
        l = a.qpl;
      i === 1 && l.addAnnotations({ bool: { hasRetry: !0 } });
      try {
        if (
          (o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] handleHistorySyncChunk started for ",
                  "",
                ])),
              o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(t),
            )
            .tags("history-sync"),
          t.syncType ===
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_BOOTSTRAP)
        ) {
          var H = await o(
            "WAWebUserPrefsHistorySync",
          ).getInitialHistorySyncComplete();
          if (H === !0) {
            (o("WALogger")
              .LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] Skip duplicate initial sync chunk ",
                    "",
                  ])),
                o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(t),
              )
              .tags("history-sync"),
              l.endSuccess({
                string: { downloadResult: "duplicate_initial_sync_chunk" },
              }));
            return;
          }
          await o(
            "WAWebHistorySyncLidChatGating",
          ).persistForceHistoryLidChatSetting();
        }
        if (
          (o(
            "WAWebMetricsAttributionActions",
          ).startHistorySyncAttributionTracking(t.syncType),
          t.syncType ===
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_STATUS_V3)
        )
          try {
            var G = r("WAWebMsgKey").fromString(t.msgKey);
            o("WAWebSendReceiptJobCommon").sendAggregateReceipts({
              to: G.remote,
              type: o("WAWebSendReceiptJobCommon").RECEIPT_TYPE
                .HISTORY_SYNC_COMPLETION,
              groupedReceipt: new Map().set(G.remote, [G.id]),
            });
          } catch (e) {
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] Status receipt send failed",
                  ])),
              )
              .tags("history-sync");
          }
        var z = await o("WAWebGetHistorySyncProgress").getHistorySyncProgress(
            t,
          ),
          j = o("WAWebHistorySyncNotificationUtils").maybeGetInlinePayload(t),
          K = await o("WAWebGetHistorySyncMetrics").getHistorySyncMetrics(
            t,
            j == null,
          ),
          Q = K.historySyncDataAppliedMetric,
          X = K.historySyncDownloadedMetric,
          Y = K.historySyncStartDownloadingMetric;
        (t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .INITIAL_BOOTSTRAP &&
          o("WALogger")
            .LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync][initial bootstrap] download started, ",
                  "",
                ])),
              o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(t),
            )
            .tags("history-sync"),
          o("WAWebUserPrefsHistorySync").setRecentSyncSingleChunkStatus(
            t.syncType,
            o("WAWebUserPrefsTypes").HistorySyncSingleChunkStatusType
              .DOWNLOADING,
            t.chunkOrder,
          ),
          o(
            "WAWebHistorySyncNotificationUtils",
          ).commitHistoryStartDownloadingMetric(
            Y,
            t.historySyncStepStartedTs,
            o("WATimeUtils").unixTimeMs(),
          ));
        var J = null;
        if (j != null)
          (l.addPoint("history_sync_inline_payload"),
            o("WALogger")
              .LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] get inline payload in chunk, ",
                    "",
                  ])),
                o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(t),
              )
              .tags("history-sync"),
            (J = j));
        else
          try {
            (o("WALogger")
              .LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] start downloading chunk, ",
                    "",
                  ])),
                o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(t),
              )
              .tags("history-sync"),
              (J = await o(
                "WAWebDownloadManager",
              ).downloadManager.downloadAndMaybeDecrypt(
                babelHelpers.extends(
                  { signal: new AbortController().signal, downloadQpl: l },
                  t.downloadOptions,
                ),
              )));
          } catch (e) {
            if (
              (o("WALogger").WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] history sync download failed",
                  ])),
              ),
              o(
                "WAWebMetricsAttributionActions",
              ).stopHistorySyncAttributionTracking(t.syncType),
              e instanceof o("WAWebHttpErrors").HttpNetworkError)
            ) {
              if (
                t.syncType ===
                  o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                    .INITIAL_BOOTSTRAP &&
                i < re
              )
                return (
                  await r("WAWebNetworkStatus").waitIfOffline(),
                  o("WALogger")
                    .WARN(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "[history sync] init sync download failed, retrying",
                        ])),
                    )
                    .tags("history-sync"),
                  oe(t, { qpl: l, initialChunkRetryCount: i + 1 })
                );
              (l.endFailWithError(
                "download_failed",
                r("getErrorSafe")(e).message,
              ),
                o(
                  "WAWebApiHistorySyncNotification",
                ).removeLocalFailureFromInFlightChunk(t.msgKey));
              return;
            }
            l.endFailWithError("download_failed", r("getErrorSafe")(e).message);
            var Z = r("WAWebMsgKey").fromString(t.msgKey);
            if (
              (o(
                "WAWebHistorySyncNotificationUtils",
              ).commitHistoryDownloadedMetric({
                chunkDownloadFinishTimestamp: o("WATimeUtils").unixTimeMs(),
                failureReason: o(
                  "WAWebMdSyncDownloadFailureReason",
                ).getMdSyncDownloadFailureReason(e),
                historySyncDownloadMetric: X,
                isSuccess: !1,
                startTs: t.historySyncStepStartedTs,
              }),
              t.syncType ===
                o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                  .ON_DEMAND)
            ) {
              var ee, ne;
              (o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync][rdu] on-demand chunk download failed",
                  ])),
              ),
                o(
                  "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
                ).handleHistorySyncOnDemandFailure(
                  (ee = t.peerDataRequestChatId) != null ? ee : "",
                ),
                o(
                  "WAWebNonMessageDataRequestLoggingUtils",
                ).logHistorySyncOnDemandResponse(
                  o("WAWebWamEnumPeerDataResponseApplyResultType")
                    .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.FAIL_TO_DOWNLOAD,
                  (ne = t.peerDataRequestSessionId) != null ? ne : "",
                ));
            }
            (r("WAWebSendHistSyncServerErrorReceiptJob")(
              Z.remote,
              Z.id,
              t.downloadOptions.mediaKey,
            ),
              await o(
                "WAWebApiHistorySyncNotification",
              ).markChunkForReuploadPending(t.msgKey));
            return;
          }
        (t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .INITIAL_BOOTSTRAP &&
          o("WALogger")
            .LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync][initial bootstrap] download completed, ",
                  "",
                ])),
              o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(t),
            )
            .tags("history-sync"),
          o("WAWebUserPrefsHistorySync").setRecentSyncSingleChunkStatus(
            t.syncType,
            o("WAWebUserPrefsTypes").HistorySyncSingleChunkStatusType
              .DOWNLOADED,
            t.chunkOrder,
          ),
          (t.downloadOptions.mediaKey = ""),
          (X.mdBootstrapStepResult = o(
            "WAWebWamEnumMdBootstrapStepResult",
          ).MD_BOOTSTRAP_STEP_RESULT.SUCCESS));
        var se = new (o("WABinary").Binary)(J),
          me = await o("WAGzip").inflate(se.readByteArrayView());
        o("WAWebAppTracker").AppTracker.start(
          o("WAWebAppTracker").AppTrackerType.HSProtobufParsing,
        );
        var pe = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsHistorySync.pb").HistorySyncSpec,
          me,
        );
        o("WAWebAppTracker").AppTracker.stop(
          o("WAWebAppTracker").AppTrackerType.HSProtobufParsing,
        );
        var _e =
          o(
            "WAWebOmittedConversationMetadataCapabilities",
          ).canReadOmittedMetadata() || pe.omittedConversationMetadata != null
            ? (await te.load()).handleDecodedOmittedMetadata(pe, t)
            : !1;
        if (_e !== !1) {
          try {
            await _e;
          } finally {
            o(
              "WAWebMetricsAttributionActions",
            ).stopHistorySyncAttributionTracking(t.syncType);
          }
          l.isActive() && l.endSuccess();
          return;
        }
        if ((de(t, pe), !r("gkx")("26258"))) {
          if (
            pe.syncType ===
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_BOOTSTRAP
          )
            o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[odhs-v2] [INITIAL] RECEIVED: decoded ",
                  " conversations; processing messages.",
                ])),
              pe.conversations.length,
            );
          else if (
            pe.syncType ===
              o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                .RECENT &&
            pe.omittedConversationMetadata == null
          ) {
            var fe;
            o("WALogger").LOG(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[odhs-v2] [RECENT] RECEIVED: ordinary RECENT chunk, order=",
                  ", conversations=",
                  ".",
                ])),
              (fe = t.chunkOrder) != null ? fe : "unknown",
              pe.conversations.length,
            );
          }
        }
        o("WALogger").LOG(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync] LID-PN mappings start, ",
              ", cnt=",
              "",
            ])),
          o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
            t,
            void 0,
            void 0,
          ),
          pe.phoneNumberToLidMappings.length,
        );
        var ge = [];
        pe.phoneNumberToLidMappings.forEach(function (e) {
          var t = e.lidJid,
            n = e.pnJid;
          t != null &&
            n != null &&
            ge.push({
              lid: o("WAWebWidFactory").createUserLidOrThrow(t),
              pn: o("WAWebWidFactory").createUserWidOrThrow(n),
            });
        });
        var he = {
          mappings: ge,
          write: "now",
          learningSource: "history-sync-chunk",
        };
        (t.syncType ===
        o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
          .INITIAL_BOOTSTRAP
          ? await o("WAWebDBCreateLidPnMappings").createLidPnMappings(he)
          : await o("WAWebDBCreateLidPnMappings").createLidPnMappingsInBatches(
              he,
            ),
          o("WALogger").LOG(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] LID-PN mappings done, ",
                ", cnt=",
                "",
              ])),
            o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
              t,
              void 0,
              void 0,
            ),
            ge.length,
          ));
        var ye = o(
          "WAWebHistorySyncNotificationCommonUtils",
        ).getLidMappingAsStringSet(ge);
        o("WAWebCurrentUser").isEmployee() &&
          o("WALogger")
            .LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "completed learning lid mappings for history sync. count: ",
                  ". ",
                  "...",
                ])),
              ye == null ? void 0 : ye.size,
              o("WAWebHistorySyncNotificationCommonUtils").getLidsForLogging(
                ye,
              ),
            )
            .verbose();
        var Ce = new Map();
        (o("WAWebUserPrefsHistorySync").setRecentSyncSingleChunkStatus(
          t.syncType,
          o("WAWebUserPrefsTypes").HistorySyncSingleChunkStatusType.DECODED,
          t.chunkOrder,
        ),
          o("WALogger").LOG(
            S ||
              (S = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] chunk downloaded, ",
                "",
              ])),
            o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
              t,
              void 0,
              pe.conversations.length,
            ),
          ));
        var be = o("WATimeUtils").unixTimeMs();
        t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .RECENT &&
          t.chunkOrder != null &&
          o("WAWebHistorySyncProgress").updateHistorySyncProgressModel();
        var ve = function (n) {
          o("WAWebHistorySyncNotificationUtils").commitHistoryDataAppliedMetric(
            {
              historySyncDataAppliedMetric: Q,
              startTs: t.historySyncStepStartedTs,
              isSuccess: !1,
              forceFlushWamBuffer: !0,
              failureReason: n,
            },
          );
        };
        t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .INITIAL_STATUS_V3 &&
        pe.statusV3Messages &&
        pe.statusV3Messages.length > 0
          ? await o("WAWebHistorySyncHandleStatusMessages")
              .handleStatusMessages({
                chunkDownloadFinishTimestamp: be,
                chunkInfo: t,
                historySyncDataAppliedMetric: Q,
                historySyncDownloadMetric: X,
                proto: pe,
              })
              .catch(function (e) {
                throw (
                  o("WALogger")
                    .LOG(
                      R ||
                        (R = babelHelpers.taggedTemplateLiteralLoose([
                          "[history sync] storing status messages failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e)),
                  ve(String(e)),
                  e
                );
              })
          : t.syncType ===
              o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                .NON_BLOCKING_DATA
            ? await o("WAWebHistoryMsgHandlerAction")
                .handleNonBlockingData({
                  chunkDownloadFinishTimestamp: be,
                  chunkInfo: t,
                  historySyncDataAppliedMetric: Q,
                  historySyncDownloadMetric: X,
                  proto: pe,
                })
                .catch(function (e) {
                  throw (
                    o("WALogger")
                      .LOG(
                        L ||
                          (L = babelHelpers.taggedTemplateLiteralLoose([
                            "[history sync] storing non blocking data failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e)),
                    ve(String(e)),
                    e
                  );
                })
            : t.syncType !==
                o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                  .PUSH_NAME &&
              (pe.conversations = pe.conversations.reduce(function (e, t) {
                var n = null;
                try {
                  n = o("WAWebWidFactory").createWid(t.id);
                } catch (e) {
                  o("WALogger")
                    .WARN(
                      E ||
                        (E = babelHelpers.taggedTemplateLiteralLoose([
                          '[history sync] wid creation failed "',
                          '": ',
                          "",
                        ])),
                      t.id,
                      e,
                    )
                    .tags("history-sync");
                }
                return n ? e.concat(t) : e;
              }, []));
        var Se = [],
          Re = [],
          Le = [];
        if (
          t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .INITIAL_BOOTSTRAP
        )
          (await o("WAWebHistoryMsgHandlerAction")
            .handleInitialSyncMsgs({
              chunkDownloadFinishTimestamp: be,
              chunkInfo: t,
              historyLidPnMappings: ge,
              historySyncDataAppliedMetric: Q,
              historySyncDownloadMetric: X,
              newLidMetadata: Se,
              newUsernameUpdates: Re,
              proto: pe,
            })
            .catch(function (e) {
              throw (
                o("WALogger")
                  .LOG(
                    k ||
                      (k = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] storing initial sync messages failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e)),
                ve(String(e)),
                e
              );
            }),
            (Le = pe.accounts));
        else if (
          t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .PUSH_NAME
        )
          await o("WAWebHistorySyncHandlePushname")
            .handlePushName(pe, t, X, Q, be)
            .catch(function (e) {
              throw (
                o("WALogger")
                  .LOG(
                    I ||
                      (I = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] storing initial pushname failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e)),
                ve(String(e)),
                e
              );
            });
        else if (
          ![
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_STATUS_V3,
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .NON_BLOCKING_DATA,
          ].includes(t.syncType)
        ) {
          (o("WALogger").LOG(
            T ||
              (T = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] start processing non initial status messages",
              ])),
          ),
            await o("WAWebReleaseToEventLoop").releaseToEventLoop());
          var Ee = await le(pe, t);
          if (Ee !== !1) {
            var ke = Ee == null ? void 0 : Ee.chat,
              Ie = [],
              Te = new Set(),
              De = [],
              xe = [],
              $e = [],
              Pe = new Set(),
              Ne = [],
              Me = o(
                "WAWebUserPrefsHistorySync",
              ).getHistoryInitialSyncBoundary(),
              we = 0,
              Ae = "applied",
              Fe = [],
              Oe =
                t.syncType ===
                o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                  .ON_DEMAND,
              Be = Oe
                ? function (e) {
                    Fe.push(e);
                  }
                : void 0;
            (Me == null || r("isEmptyObject")(Me)) &&
              o("WALogger").LOG(
                D ||
                  (D = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] boundary data is null or empty",
                  ])),
              );
            var We = [],
              qe = [],
              Ue = [],
              Ve = [],
              He = 0,
              Ge = 0,
              ze = 0,
              je = 0,
              Ke = o("WAWebHistorySyncLidChatGating").isForcedHistoryLidChat()
                ? await o(
                    "WAWebApiChatBulkGetByHistory",
                  ).bulkGetChatsMaybeByHistory(
                    pe.conversations.map(function (e) {
                      return e.id;
                    }),
                  )
                : [];
            ke != null && (Ke[0] = ke);
            for (var Qe = 0; Qe < pe.conversations.length; Qe++) {
              var Xe = !1,
                Ye = pe.conversations[Qe],
                Je = Ye.id,
                Ze = Me == null ? void 0 : Me[Je];
              if (Ze == null && ke == null) {
                We.length < 3 && We.push(r("gkx")("26258") ? "-" : Je);
                var et = o("WAWebWidFactory").createWid(Je).toJid();
                ((Me == null ? void 0 : Me[et]) != null &&
                  qe.length < 3 &&
                  qe.push(r("gkx")("26258") ? "-" : Je),
                  (Xe = !0));
              }
              var tt = o("WAWebWidFactory").createWid(Je);
              tt.isNewsletter() &&
                (Ue.length < 3 && Ue.push(r("gkx")("26258") ? "-" : Je),
                (Xe = !0));
              var nt =
                ke != null
                  ? ke
                  : o("WAWebHistorySyncLidChatGating").isForcedHistoryLidChat()
                    ? Ke[Qe]
                    : await o("WAWebApiChatCommon").getChatMaybeByHistory(Je);
              Oe && (Ke[Qe] = nt);
              var rt =
                  (nt == null ? void 0 : nt.id) != null
                    ? o("WAWebWidFactory").createWid(nt.id)
                    : tt,
                ot = o("WAWebChatConstants").hasStoppedHistorySync(
                  nt == null ? void 0 : nt.endOfHistoryTransferType,
                );
              if (
                (((!nt && Ze != null) ||
                  (nt && nt.endOfHistoryTransferType == null && ke == null) ||
                  ot) &&
                  (Ve.length < 3 && Ve.push(r("gkx")("26258") ? "-" : Je),
                  (Xe = !0)),
                Xe)
              )
                Oe && (Ae = ot ? "cancelled" : "failed");
              else {
                for (
                  var at = 0,
                    it = self.performance.now(),
                    lt = 0,
                    st = 0,
                    ut = 0,
                    ct = 0,
                    dt = 0;
                  dt < Ye.messages.length;
                  dt++
                ) {
                  var mt, pt, _t, ft;
                  we++;
                  var gt = o(
                    "WAWebHistorySyncDynamicThrottlingManager",
                  ).historySyncDynamicThrottlingManager.getThrottleRate();
                  if (++at >= gt.batchSize) {
                    var ht = self.performance.now(),
                      yt = ht - it;
                    (lt++,
                      o(
                        "WAWebHistorySyncDynamicThrottlingManager",
                      ).historySyncDynamicThrottlingManager.setLastProcessTime(
                        yt,
                        at,
                      ),
                      gt.delayMs > 0 &&
                        (st++, await o("WAPromiseDelays").delayMs(gt.delayMs)),
                      (at = 0),
                      (it = self.performance.now()));
                  }
                  var Ct = Ye.messages[dt],
                    bt = o("WALongInt").maybeNumberOrThrowIfTooLarge(
                      Ct.msgOrderId,
                    );
                  if (!(Ze != null && Ze !== -1 && bt != null && bt >= Ze)) {
                    var vt =
                      (Ct == null ||
                      (mt = Ct.message) == null ||
                      (mt = mt.message) == null ||
                      (mt = mt.protocolMessage) == null
                        ? void 0
                        : mt.type) ===
                      o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                        .REQUEST_WELCOME_MESSAGE;
                    if (vt === !0) {
                      ut++;
                      continue;
                    }
                    var St =
                      (Ct == null ||
                      (pt = Ct.message) == null ||
                      (pt = pt.message) == null ||
                      (pt = pt.protocolMessage) == null
                        ? void 0
                        : pt.type) ===
                      o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                        .BOT_MEMU_ONBOARDING_MESSAGE;
                    if (St) {
                      ct++;
                      continue;
                    }
                    if (
                      !o(
                        "WAWebLimitSharingProtoUtils",
                      ).shouldWithholdHistorySyncMessage(Ye, Ct)
                    ) {
                      Pe.add(Je);
                      var Rt = o(
                        "WAWebHistorySyncNotificationCommonUtils",
                      ).parseWebMsgInfoAndReturnNullOnFailure({
                        protobufChatId: tt,
                        message: Ct.message,
                        chunkInfo: t,
                        allLidMapping: ye,
                        totalMissingMapping: Ce,
                        historyLidPnMappings: ge,
                        dbChatId: rt,
                        deferEffects: Be,
                      });
                      if (
                        (Rt &&
                          Rt.id.remote.toString() !== Je &&
                          Pe.add(Rt.id.remote.toString()),
                        dt === 0 && Rt && nt)
                      ) {
                        var Lt = await o("WAWebSchemaMessage")
                          .getMessageTable()
                          .betweenCount(
                            ["internalId"],
                            o("WAWebDBMessageUtils").beginningOfChat(rt),
                            o("WAWebDBMessageUtils").endOfChat(rt),
                          );
                        Lt === 0 && Ne.push(Rt);
                      }
                      if (
                        (($e = $e.concat(
                          o("WAWebAddonProcessMsgsUtils").parseHistorySyncMsg({
                            webMsgInfo: Ct.message,
                            parsedWebMsgInfo: Rt,
                            isFromCag:
                              (_t = Ye.isDefaultSubgroup) != null ? _t : !1,
                          }),
                        )),
                        Rt != null &&
                          ((ft = Ct.message) == null ||
                          (ft = ft.commentMetadata) == null
                            ? void 0
                            : ft.commentParentKey) == null &&
                          (Te.has(Rt.id.toString()) &&
                            Te.delete(Rt == null ? void 0 : Rt.id.toString()),
                          Ie.push(ae(Rt, ke != null))),
                        Rt != null &&
                          o("WAWebMessageAssociation.flow").isAssociatedMsg(Rt))
                      ) {
                        var Et = Rt.parentMsgKey.toString();
                        (Te.add(Et), De.push(Rt));
                      }
                      Rt != null &&
                        o("WAWebThreadMsgUtils").isThreadMsg(Rt) &&
                        xe.push(Rt);
                    }
                  }
                }
                if (((He += lt), (Ge += st), (ze += ut), (je += ct), at > 0)) {
                  var kt = self.performance.now(),
                    It = kt - it;
                  o(
                    "WAWebHistorySyncDynamicThrottlingManager",
                  ).historySyncDynamicThrottlingManager.setLastProcessTime(
                    It,
                    at,
                  );
                }
              }
            }
            (He > 0 &&
              o("WALogger")
                .LOG(
                  x ||
                    (x = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Throttling observed ",
                      " times across all conversations",
                    ])),
                  He,
                )
                .tags("history-sync"),
              Ge > 0 &&
                o("WALogger")
                  .LOG(
                    $ ||
                      ($ = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] Applied ",
                        " message throttling delays across all conversations",
                      ])),
                    Ge,
                  )
                  .tags("history-sync"),
              ze > 0 &&
                o("WALogger").LOG(
                  P ||
                    (P = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Dropped ",
                      " request welcome messages",
                    ])),
                  ze,
                ),
              je > 0 &&
                o("WALogger").LOG(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Dropped ",
                      " memu onboarding messages",
                    ])),
                  je,
                ),
              We.length > 0 &&
                o("WALogger")
                  .LOG(
                    M ||
                      (M = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, null boundary => ",
                        "",
                      ])),
                    We.length,
                    We,
                  )
                  .tags("history-sync"),
              qe.length > 0 &&
                o("WALogger")
                  .LOG(
                    w ||
                      (w = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, null boundary, exist as jid",
                      ])),
                    qe.length,
                  )
                  .sendLogs("history-sync-unexpected-conversation-drop"),
              Ue.length > 0 &&
                o("WALogger").LOG(
                  A ||
                    (A = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] dropped ",
                      " chats, sync disabled",
                    ])),
                  Ue.length,
                ),
              Ve.length > 0 &&
                o("WALogger")
                  .LOG(
                    F ||
                      (F = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, already complete ",
                        "",
                      ])),
                    Ve.length,
                    o(
                      "WAWebHistorySyncLogUtils",
                    ).getHistorySyncLogDetailsString(t),
                  )
                  .tags("history-sync"),
              (X.mdBootstrapMessagesCount = we),
              (X.mdBootstrapChatsCount = pe.conversations.length),
              o(
                "WAWebHistorySyncNotificationUtils",
              ).commitHistoryDownloadedMetric({
                chunkDownloadFinishTimestamp: be,
                historySyncDownloadMetric: X,
                isSuccess: !0,
                startTs: t.historySyncStepStartedTs,
              }),
              o("WAWebUserPrefsHistorySync").setRecentSyncSingleChunkStatus(
                t.syncType,
                o("WAWebUserPrefsTypes").HistorySyncSingleChunkStatusType
                  .MESSAGE_PREPROCESSED,
                t.chunkOrder,
              ));
            var Tt = Oe ? Ke[0] : null,
              Dt =
                Tt == null
                  ? void 0
                  : function () {
                      return o(
                        "WAWebHistorySyncClearGuard",
                      ).isHistorySyncChatOpen(Tt);
                    };
            try {
              if (Ie.length + Fe.length !== 0) {
                var xt = await o(
                  "WAWebHandleHistorySyncMsg",
                ).handleProgressiveHistorySyncMsgs({
                  afterStoreEffects: Fe,
                  associatedMsgs: De,
                  canCommit: Dt,
                  chatsWithRecentOrFullSyncMsgs: Array.from(Pe),
                  chunkOrder: t.chunkOrder,
                  lastMsgs: Ne,
                  missingParentsCache: Te,
                  recentOrFullSyncMsgs: Ie,
                  omittedHistoryReplay: Ee == null ? void 0 : Ee.replay,
                  syncType: t.syncType,
                  threadMsgs: xe,
                  unifiedAddons: $e,
                });
                Ae = xt != null ? xt : Ae;
              } else
                o("WALogger").LOG(
                  O ||
                    (O = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] no messages from history sync need to handle",
                    ])),
                );
              (await o("WAWebUserPrefsHistorySync").setLastHistorySyncedChunk(
                t.syncType,
                t.chunkOrder,
                z,
              ),
                o("WAWebHistorySyncProgress").updateHistorySyncProgressModel(),
                await o(
                  "WAWebApiHistorySyncNotification",
                ).updateCurrentlyProcessed(t.msgKey, t.syncType, t.chunkOrder));
              for (
                var $t = new Set(), Pt = [], Nt = 0;
                Nt < pe.conversations.length;
                Nt++
              ) {
                var Mt = pe.conversations[Nt],
                  wt = o("WAWebWidFactory").createWid(Mt.id),
                  At = Ke[Nt],
                  Ft =
                    (At == null ? void 0 : At.id) != null
                      ? o("WAWebWidFactory").createWid(At.id)
                      : wt;
                $t.add(Ft.toString());
                var Ot = (Me == null ? void 0 : Me[Mt.id]) != null;
                if (Ae !== "cancelled") {
                  var Bt = Mt.endOfHistoryTransferType,
                    Wt =
                      Ot &&
                      (Ae === "applied" ||
                        ((Tt == null ? void 0 : Tt.endOfHistoryTransferType) !=
                          null &&
                          Bt ===
                            o("WAWebProtobufsHistorySync.pb")
                              .Conversation$EndOfHistoryTransferType
                              .COMPLETE_BUT_MORE_MESSAGES_REMAIN_ON_PRIMARY));
                  Bt != null && ke != null && Ae === "applied"
                    ? Pt.push(ie(ke, Mt, t, Dt))
                    : Bt != null && Wt
                      ? Pt.push(
                          o(
                            "WAWebHistorySyncWorkerCompatibleNotificationUtils",
                          ).updateEndOfHistorySync(Ft, Bt, !1, Dt),
                        )
                      : Dt != null &&
                        Pt.push(
                          Dt().then(function (e) {
                            return e ? void 0 : !1;
                          }),
                        );
                }
              }
              if (
                ((await Promise.all(Pt)).includes(!1) && (Ae = "cancelled"),
                ke != null &&
                  o("WALogger").LOG(
                    B ||
                      (B = babelHelpers.taggedTemplateLiteralLoose([
                        "[odhs-v2] ODHS response processed: ",
                        " messages parsed; outcome=",
                        ".",
                      ])),
                    Ie.length,
                    Ae,
                  ),
                ue({ outcome: Ae, chatRows: Ke, chunkInfo: t, proto: pe }),
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerHistorySyncChunkProcessed($t),
                o(
                  "WAWebHistorySyncNotificationUtils",
                ).commitHistoryDataAppliedMetric({
                  historySyncDataAppliedMetric: Q,
                  startTs: t.historySyncStepStartedTs,
                  isSuccess: !0,
                }),
                o("WAWebUserPrefsHistorySync").setRecentSyncSingleChunkStatus(
                  t.syncType,
                  o("WAWebUserPrefsTypes").HistorySyncSingleChunkStatusType
                    .APPLIED,
                  t.chunkOrder,
                ),
                (Le = Ae === "applied" ? pe.accounts : []),
                o("WALogger").LOG(
                  W ||
                    (W = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] storing recent/full/on-demand chunk complete, ",
                      "",
                    ])),
                  o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
                    t,
                    we,
                    Pe.size,
                  ),
                ),
                !r("gkx")("26258") &&
                  t.syncType ===
                    o("WAWebProtobufsHistorySync.pb")
                      .HistorySync$HistorySyncType.RECENT)
              ) {
                var qt;
                o("WALogger").LOG(
                  q ||
                    (q = babelHelpers.taggedTemplateLiteralLoose([
                      "[odhs-v2] [RECENT] STORED: ordinary chunk order=",
                      ", messages=",
                      ".",
                    ])),
                  (qt = t.chunkOrder) != null ? qt : "unknown",
                  we,
                );
              }
            } catch (e) {
              throw (
                o("WALogger").LOG(
                  U ||
                    (U = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] storing recent/full/on-demand chunk failed: ",
                      "",
                    ])),
                  e,
                ),
                ve(String(e)),
                e
              );
            }
          }
        }
        t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .INITIAL_BOOTSTRAP &&
          (await o(
            "WAWebGroupRootKeyEntryPoints",
          ).waitForBootstrapKeysStaged());
        var Ut = r("WAWebMsgKey").fromString(t.msgKey),
          Vt = new Map();
        (Vt.set(Ut.remote, [Ut.id]),
          t.syncType !==
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_STATUS_V3 &&
            o("WAWebSendReceiptJobCommon").sendAggregateReceipts({
              to: Ut.remote,
              type: o("WAWebSendReceiptJobCommon").RECEIPT_TYPE
                .HISTORY_SYNC_COMPLETION,
              groupedReceipt: Vt,
            }),
          await o("WAWebUpdateLidMetadataApi").updateLidMetadata({
            updates: Se,
          }),
          o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            (await o("WAWebSetUsernameJob").setUsernamesJob(Re)),
          await o(
            "WAWebSeedHistorySyncLearnedPnState",
          ).seedHistorySyncLearnedPnState(Le),
          await o("WAWebApiHistorySyncNotification").updateCurrentlyProcessed(
            t.msgKey,
            t.syncType,
            t.chunkOrder,
          ),
          t.downloadOptions.encFilehash != null &&
            r("WAWebMmsClient")
              .deleteMdHistorySyncBlob({
                directPath: t.downloadOptions.directPath,
                encFilehash: t.downloadOptions.encFilehash,
                signal: new AbortController().signal,
                encHandle: t.encHandle,
                companionUserSecret: o(
                  "WAWebUserPrefsIndexedDBStorage",
                ).userPrefsIdb.get("WAWebCompanionMetaNonce"),
              })
              .catch(function (e) {
                o("WALogger").WARN(
                  V ||
                    (V = babelHelpers.taggedTemplateLiteralLoose([
                      "MMS client delete error",
                    ])),
                );
              }));
        var Ht = pe.conversations.length === 1 ? pe.conversations[0].id : null;
        (await ce(t.syncType, pe.progress, Ht, t),
          o("WAWebHistorySyncNotificationCommonUtils").reportMissingMapping(Ce),
          l.isActive() && l.endSuccess());
      } catch (e) {
        throw (
          l.isActive() &&
            l.endFailWithError(
              "history_sync_chunk_failed",
              r("getErrorSafe")(e).message,
            ),
          e
        );
      }
    }
    function ae(e, t) {
      return !t || e.type !== "e2e_notification" || e.subtype !== "encrypt"
        ? e
        : babelHelpers.extends({}, e, {
            openingEncryptionNoticeOrigin: o(
              "WAWebProtobufsMdStorageMsgRowOpaqueData.pb",
            ).MsgOpaqueData$OpeningEncryptionNoticeOrigin.OMITTED_HISTORY,
          });
    }
    async function ie(e, t, n, r) {
      var a = t.endOfHistoryTransferType;
      if (a != null) {
        var i = await (await ne.load()).applyOmittedHistoryAcp2Pause(e, n, t);
        if (i === "cancelled") return !1;
        if (i === "not-withheld")
          return o(
            "WAWebHistorySyncWorkerCompatibleNotificationUtils",
          ).updateEndOfHistorySync(
            o("WAWebWidFactory").createWid(e.id),
            a,
            !1,
            r,
          );
      }
    }
    async function le(e, t) {
      var n;
      if (se(t, e)) return !1;
      var r = t.peerDataRequestChatId;
      if (
        t.syncType !==
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .ON_DEMAND ||
        r == null ||
        !o(
          "WAWebOmittedConversationMetadataCapabilities",
        ).canReadOmittedMetadata() ||
        ((n = o("WAWebUserPrefsHistorySync").getHistoryInitialSyncBoundary()) ==
        null
          ? void 0
          : n[r]) != null
      )
        return null;
      var a = await ne.load(),
        i = a.getOmittedHistorySyncChat,
        l = a.omittedHistoryReplay,
        s = await i(e, t);
      if (s == null) {
        var u;
        return (
          o(
            "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
          ).handleHistorySyncOnDemandFailure(r),
          o(
            "WAWebNonMessageDataRequestLoggingUtils",
          ).logHistorySyncOnDemandResponse(
            o("WAWebWamEnumPeerDataResponseApplyResultType")
              .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.INVALID_RESPONSE,
            (u = t.peerDataRequestSessionId) != null ? u : "",
          ),
          !1
        );
      }
      return { chat: s, replay: l };
    }
    function se(e, t) {
      if (
        e.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .ON_DEMAND &&
        t.conversations.length !== 1
      ) {
        var n, a;
        return (
          o("WALogger").LOG(
            H ||
              (H = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync][rdu] on-demand dropped, conv len ",
                " != 1",
              ])),
            r("gkx")("26258") ? "" : t.conversations.length,
          ),
          o(
            "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
          ).handleHistorySyncOnDemandFailure(
            (n = e.peerDataRequestChatId) != null ? n : "",
          ),
          o(
            "WAWebNonMessageDataRequestLoggingUtils",
          ).logHistorySyncOnDemandResponse(
            o("WAWebWamEnumPeerDataResponseApplyResultType")
              .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.INVALID_RESPONSE,
            (a = e.peerDataRequestSessionId) != null ? a : "",
          ),
          !0
        );
      }
      return !1;
    }
    function ue(e) {
      var t = e.chatRows,
        n = e.chunkInfo,
        r = e.outcome,
        a = e.proto;
      if (
        n.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .ON_DEMAND &&
        a.conversations.length === 1
      ) {
        var i, l;
        o("WAWebMetricsAttributionActions").stopHistorySyncAttributionTracking(
          n.syncType,
        );
        var s = a.conversations[0].id,
          u =
            ((i = t[0]) == null ? void 0 : i.id) != null
              ? o("WAWebWidFactory").createWid(t[0].id).toJid()
              : s;
        (r === "cancelled"
          ? o(
              "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
            ).handleHistorySyncOnDemandCancelled(u)
          : r === "applied"
            ? o(
                "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
              ).handleHistorySyncOnDemandSuccess(u)
            : o(
                "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
              ).handleHistorySyncOnDemandFailure(u),
          o(
            "WAWebNonMessageDataRequestLoggingUtils",
          ).logHistorySyncOnDemandResponse(
            r === "applied"
              ? o("WAWebWamEnumPeerDataResponseApplyResultType")
                  .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.SUCCESS
              : o("WAWebWamEnumPeerDataResponseApplyResultType")
                  .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.OTHER_ERROR,
            (l = n.peerDataRequestSessionId) != null ? l : "",
          ));
      }
    }
    async function ce(e, t, n, a) {
      var i = o("WAWebSyncGatingUtils").isHistorySyncOnDemandEnabled();
      if (
        ((t === 100 ||
          e ===
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_BOOTSTRAP) &&
          o(
            "WAWebMetricsAttributionActions",
          ).stopHistorySyncAttributionTracking(e),
        e ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .INITIAL_BOOTSTRAP)
      )
        (o("WALogger")
          .LOG(
            G ||
              (G = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] Initial bootstrap history sync complete",
              ])),
          )
          .tags("history-sync"),
          await o("WAWebUserPrefsHistorySync").setInitialHistorySyncComplete(),
          await o("WAWebUserPrefsHistorySync").setHistorySyncStatus({
            initialCompleted: !0,
          }),
          r("gkx")("26258") ||
            o("WALogger").LOG(
              z ||
                (z = babelHelpers.taggedTemplateLiteralLoose([
                  "[odhs-v2] [INITIAL] DONE: initial history stored and completion persisted.",
                ])),
            ),
          o("WALogger")
            .LOG(
              j ||
                (j = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync][initial bootstrap] completion persisted, ",
                  "",
                ])),
              o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(a),
            )
            .tags("history-sync"),
          o(
            "WAWebBackendEventBus",
          ).BackendEventBus.triggerInitialChatHistorySynced(),
          o("WALogger")
            .LOG(
              K ||
                (K = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync][initial bootstrap] completion event emitted, ",
                  "",
                ])),
              o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(a),
            )
            .tags("history-sync"));
      else if (
        e ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .RECENT &&
        t === 100
      )
        (o("WALogger")
          .LOG(
            Q ||
              (Q = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] Recent history sync complete",
              ])),
          )
          .tags("history-sync"),
          await o("WAWebUserPrefsHistorySync").setHistorySyncStatus({
            recentCompleted: !0,
          }),
          r("gkx")("26258") ||
            o("WALogger").LOG(
              X ||
                (X = babelHelpers.taggedTemplateLiteralLoose([
                  "[odhs-v2] [RECENT] DONE: ordinary RECENT reached 100% and completion persisted.",
                ])),
            ),
          o(
            "WAWebBackendEventBus",
          ).BackendEventBus.triggerRecentChatHistorySynced());
      else if (
        e ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType.FULL &&
        t === 100
      )
        (o("WALogger")
          .LOG(
            Y ||
              (Y = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] Full history sync complete",
              ])),
          )
          .tags("history-sync"),
          i ||
            (o("WALogger").LOG(
              J ||
                (J = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] set history initial sync boundary to empty",
                ])),
            ),
            o("WAWebUserPrefsHistorySync").setHistoryInitialSyncBoundary({})),
          await o("WAWebUserPrefsHistorySync").setHistorySyncStatus({
            fullCompleted: !0,
          }),
          o(
            "WAWebBackendEventBus",
          ).BackendEventBus.triggerFullChatHistorySynced());
      else if (
        i &&
        e ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .ON_DEMAND &&
        t === 100
      ) {
        var l;
        o("WALogger")
          .LOG(
            Z ||
              (Z = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] On demand history sync complete for chat ",
                "",
              ])),
            r("gkx")("26258") ? "-" : n,
          )
          .tags("history-sync");
        var s = "onDemandCompleted_" + (n != null ? n : "");
        await o("WAWebUserPrefsHistorySync").setHistorySyncStatus(
          ((l = {}), (l[s] = !0), l),
        );
      }
    }
    function de(e, t) {
      e.syncType ===
        o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
          .INITIAL_BOOTSTRAP &&
        o("WALogger")
          .LOG(
            ee ||
              (ee = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync][initial bootstrap] protobuf decoded, ",
                "",
              ])),
            o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
              e,
              void 0,
              t.conversations.length,
            ),
          )
          .tags("history-sync");
    }
    l.handleHistorySyncChunk = oe;
  },
  98,
);
