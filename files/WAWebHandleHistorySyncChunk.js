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
    "WAWebHandleHistorySyncMsg",
    "WAWebHistoryMsgHandlerAction",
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
        var ie = new (o("WABinary").Binary)(J),
          ce = await o("WAGzip").inflate(ie.readByteArrayView());
        o("WAWebAppTracker").AppTracker.start(
          o("WAWebAppTracker").AppTrackerType.HSProtobufParsing,
        );
        var de = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsHistorySync.pb").HistorySyncSpec,
          ce,
        );
        o("WAWebAppTracker").AppTracker.stop(
          o("WAWebAppTracker").AppTrackerType.HSProtobufParsing,
        );
        var me =
          o(
            "WAWebOmittedConversationMetadataCapabilities",
          ).canReadOmittedMetadata() || de.omittedConversationMetadata != null
            ? (await te.load()).handleDecodedOmittedMetadata(de, t)
            : !1;
        if (me !== !1) {
          try {
            await me;
          } finally {
            o(
              "WAWebMetricsAttributionActions",
            ).stopHistorySyncAttributionTracking(t.syncType);
          }
          l.isActive() && l.endSuccess();
          return;
        }
        if ((ue(t, de), !r("gkx")("26258"))) {
          if (
            de.syncType ===
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_BOOTSTRAP
          )
            o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[odhs-v2] [INITIAL] RECEIVED: decoded ",
                  " conversations; processing messages.",
                ])),
              de.conversations.length,
            );
          else if (
            de.syncType ===
              o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                .RECENT &&
            de.omittedConversationMetadata == null
          ) {
            var pe;
            o("WALogger").LOG(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[odhs-v2] [RECENT] RECEIVED: ordinary RECENT chunk, order=",
                  ", conversations=",
                  ".",
                ])),
              (pe = t.chunkOrder) != null ? pe : "unknown",
              de.conversations.length,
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
          de.phoneNumberToLidMappings.length,
        );
        var _e = [];
        de.phoneNumberToLidMappings.forEach(function (e) {
          var t = e.lidJid,
            n = e.pnJid;
          t != null &&
            n != null &&
            _e.push({
              lid: o("WAWebWidFactory").createUserLidOrThrow(t),
              pn: o("WAWebWidFactory").createUserWidOrThrow(n),
            });
        });
        var fe = {
          mappings: _e,
          write: "now",
          learningSource: "history-sync-chunk",
        };
        (t.syncType ===
        o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
          .INITIAL_BOOTSTRAP
          ? await o("WAWebDBCreateLidPnMappings").createLidPnMappings(fe)
          : await o("WAWebDBCreateLidPnMappings").createLidPnMappingsInBatches(
              fe,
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
            _e.length,
          ));
        var ge = o(
          "WAWebHistorySyncNotificationCommonUtils",
        ).getLidMappingAsStringSet(_e);
        o("WAWebCurrentUser").isEmployee() &&
          o("WALogger")
            .LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "completed learning lid mappings for history sync. count: ",
                  ". ",
                  "...",
                ])),
              ge == null ? void 0 : ge.size,
              o("WAWebHistorySyncNotificationCommonUtils").getLidsForLogging(
                ge,
              ),
            )
            .verbose();
        var he = new Map();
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
              de.conversations.length,
            ),
          ));
        var ye = o("WATimeUtils").unixTimeMs();
        t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .RECENT &&
          t.chunkOrder != null &&
          o("WAWebHistorySyncProgress").updateHistorySyncProgressModel();
        var Ce = function (n) {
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
        de.statusV3Messages &&
        de.statusV3Messages.length > 0
          ? await o("WAWebHistorySyncHandleStatusMessages")
              .handleStatusMessages({
                chunkDownloadFinishTimestamp: ye,
                chunkInfo: t,
                historySyncDataAppliedMetric: Q,
                historySyncDownloadMetric: X,
                proto: de,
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
                  Ce(String(e)),
                  e
                );
              })
          : t.syncType ===
              o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                .NON_BLOCKING_DATA
            ? await o("WAWebHistoryMsgHandlerAction")
                .handleNonBlockingData({
                  chunkDownloadFinishTimestamp: ye,
                  chunkInfo: t,
                  historySyncDataAppliedMetric: Q,
                  historySyncDownloadMetric: X,
                  proto: de,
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
                    Ce(String(e)),
                    e
                  );
                })
            : t.syncType !==
                o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                  .PUSH_NAME &&
              (de.conversations = de.conversations.reduce(function (e, t) {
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
        var be = [],
          ve = [],
          Se = [];
        if (
          t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .INITIAL_BOOTSTRAP
        )
          (await o("WAWebHistoryMsgHandlerAction")
            .handleInitialSyncMsgs({
              chunkDownloadFinishTimestamp: ye,
              chunkInfo: t,
              historyLidPnMappings: _e,
              historySyncDataAppliedMetric: Q,
              historySyncDownloadMetric: X,
              newLidMetadata: be,
              newUsernameUpdates: ve,
              proto: de,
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
                Ce(String(e)),
                e
              );
            }),
            (Se = de.accounts));
        else if (
          t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .PUSH_NAME
        )
          await o("WAWebHistorySyncHandlePushname")
            .handlePushName(de, t, X, Q, ye)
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
                Ce(String(e)),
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
          var Re = await ae(de, t);
          if (Re !== !1) {
            var Le = [],
              Ee = new Set(),
              ke = [],
              Ie = [],
              Te = [],
              De = new Set(),
              xe = [],
              $e = o(
                "WAWebUserPrefsHistorySync",
              ).getHistoryInitialSyncBoundary(),
              Pe = 0,
              Ne = !1;
            ($e == null || r("isEmptyObject")($e)) &&
              o("WALogger").LOG(
                D ||
                  (D = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] boundary data is null or empty",
                  ])),
              );
            var Me = [],
              we = [],
              Ae = [],
              Fe = [],
              Oe = 0,
              Be = 0,
              We = 0,
              qe = 0,
              Ue = o("WAWebHistorySyncLidChatGating").isForcedHistoryLidChat()
                ? await o(
                    "WAWebApiChatBulkGetByHistory",
                  ).bulkGetChatsMaybeByHistory(
                    de.conversations.map(function (e) {
                      return e.id;
                    }),
                  )
                : [];
            Re != null && (Ue[0] = Re);
            for (var Ve = 0; Ve < de.conversations.length; Ve++) {
              var He = !1,
                Ge = de.conversations[Ve],
                ze = Ge.id,
                je = $e == null ? void 0 : $e[ze];
              if (je == null && Re == null) {
                Me.length < 3 && Me.push(r("gkx")("26258") ? "-" : ze);
                var Ke = o("WAWebWidFactory").createWid(ze).toJid();
                (($e == null ? void 0 : $e[Ke]) != null &&
                  we.length < 3 &&
                  we.push(r("gkx")("26258") ? "-" : ze),
                  (He = !0));
              }
              var Qe = o("WAWebWidFactory").createWid(ze);
              Qe.isNewsletter() &&
                (Ae.length < 3 && Ae.push(r("gkx")("26258") ? "-" : ze),
                (He = !0));
              var Xe =
                  Re != null
                    ? Re
                    : o(
                          "WAWebHistorySyncLidChatGating",
                        ).isForcedHistoryLidChat()
                      ? Ue[Ve]
                      : await o("WAWebApiChatCommon").getChatMaybeByHistory(ze),
                Ye =
                  (Xe == null ? void 0 : Xe.id) != null
                    ? o("WAWebWidFactory").createWid(Xe.id)
                    : Qe,
                Je =
                  (Xe == null ? void 0 : Xe.endOfHistoryTransferType) ===
                  o("WAWebChatConstants")
                    .ConversationEndOfHistoryTransferModelPropType
                    .COMPLETE_AND_NO_MORE_MESSAGE_REMAIN_ON_PRIMARY;
              if (
                (((!Xe && je != null) ||
                  (Xe && Xe.endOfHistoryTransferType == null && Re == null) ||
                  Je) &&
                  (Fe.length < 3 && Fe.push(r("gkx")("26258") ? "-" : ze),
                  (He = !0)),
                He)
              )
                t.syncType ===
                  o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                    .ON_DEMAND && (Ne = !0);
              else {
                for (
                  var Ze = 0,
                    et = self.performance.now(),
                    tt = 0,
                    nt = 0,
                    rt = 0,
                    ot = 0,
                    at = 0;
                  at < Ge.messages.length;
                  at++
                ) {
                  var it, lt, st, ut;
                  Pe++;
                  var ct = o(
                    "WAWebHistorySyncDynamicThrottlingManager",
                  ).historySyncDynamicThrottlingManager.getThrottleRate();
                  if (++Ze >= ct.batchSize) {
                    var dt = self.performance.now(),
                      mt = dt - et;
                    (tt++,
                      o(
                        "WAWebHistorySyncDynamicThrottlingManager",
                      ).historySyncDynamicThrottlingManager.setLastProcessTime(
                        mt,
                        Ze,
                      ),
                      ct.delayMs > 0 &&
                        (nt++, await o("WAPromiseDelays").delayMs(ct.delayMs)),
                      (Ze = 0),
                      (et = self.performance.now()));
                  }
                  var pt = Ge.messages[at],
                    _t = o("WALongInt").maybeNumberOrThrowIfTooLarge(
                      pt.msgOrderId,
                    );
                  if (!(je != null && je !== -1 && _t != null && _t >= je)) {
                    var ft =
                      (pt == null ||
                      (it = pt.message) == null ||
                      (it = it.message) == null ||
                      (it = it.protocolMessage) == null
                        ? void 0
                        : it.type) ===
                      o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                        .REQUEST_WELCOME_MESSAGE;
                    if (ft === !0) {
                      rt++;
                      continue;
                    }
                    var gt =
                      (pt == null ||
                      (lt = pt.message) == null ||
                      (lt = lt.message) == null ||
                      (lt = lt.protocolMessage) == null
                        ? void 0
                        : lt.type) ===
                      o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                        .BOT_MEMU_ONBOARDING_MESSAGE;
                    if (gt) {
                      ot++;
                      continue;
                    }
                    if (
                      !o(
                        "WAWebLimitSharingProtoUtils",
                      ).shouldWithholdHistorySyncMessage(Ge, pt)
                    ) {
                      De.add(ze);
                      var ht = o(
                        "WAWebHistorySyncNotificationCommonUtils",
                      ).parseWebMsgInfoAndReturnNullOnFailure({
                        protobufChatId: Qe,
                        message: pt.message,
                        chunkInfo: t,
                        allLidMapping: ge,
                        totalMissingMapping: he,
                        historyLidPnMappings: _e,
                        dbChatId: Ye,
                      });
                      if (
                        (ht &&
                          ht.id.remote.toString() !== ze &&
                          De.add(ht.id.remote.toString()),
                        at === 0 && ht && Xe)
                      ) {
                        var yt = await o("WAWebSchemaMessage")
                          .getMessageTable()
                          .betweenCount(
                            ["internalId"],
                            o("WAWebDBMessageUtils").beginningOfChat(Ye),
                            o("WAWebDBMessageUtils").endOfChat(Ye),
                          );
                        yt === 0 && xe.push(ht);
                      }
                      if (
                        ((Te = Te.concat(
                          o("WAWebAddonProcessMsgsUtils").parseHistorySyncMsg({
                            webMsgInfo: pt.message,
                            parsedWebMsgInfo: ht,
                            isFromCag:
                              (st = Ge.isDefaultSubgroup) != null ? st : !1,
                          }),
                        )),
                        ht != null &&
                          ((ut = pt.message) == null ||
                          (ut = ut.commentMetadata) == null
                            ? void 0
                            : ut.commentParentKey) == null &&
                          (Ee.has(ht.id.toString()) &&
                            Ee.delete(ht == null ? void 0 : ht.id.toString()),
                          Le.push(ht)),
                        ht != null &&
                          o("WAWebMessageAssociation.flow").isAssociatedMsg(ht))
                      ) {
                        var Ct = ht.parentMsgKey.toString();
                        (Ee.add(Ct), ke.push(ht));
                      }
                      ht != null &&
                        o("WAWebThreadMsgUtils").isThreadMsg(ht) &&
                        Ie.push(ht);
                    }
                  }
                }
                if (((Oe += tt), (Be += nt), (We += rt), (qe += ot), Ze > 0)) {
                  var bt = self.performance.now(),
                    vt = bt - et;
                  o(
                    "WAWebHistorySyncDynamicThrottlingManager",
                  ).historySyncDynamicThrottlingManager.setLastProcessTime(
                    vt,
                    Ze,
                  );
                }
              }
            }
            (Oe > 0 &&
              o("WALogger")
                .LOG(
                  x ||
                    (x = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Throttling observed ",
                      " times across all conversations",
                    ])),
                  Oe,
                )
                .tags("history-sync"),
              Be > 0 &&
                o("WALogger")
                  .LOG(
                    $ ||
                      ($ = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] Applied ",
                        " message throttling delays across all conversations",
                      ])),
                    Be,
                  )
                  .tags("history-sync"),
              We > 0 &&
                o("WALogger").LOG(
                  P ||
                    (P = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Dropped ",
                      " request welcome messages",
                    ])),
                  We,
                ),
              qe > 0 &&
                o("WALogger").LOG(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Dropped ",
                      " memu onboarding messages",
                    ])),
                  qe,
                ),
              Me.length > 0 &&
                o("WALogger")
                  .LOG(
                    M ||
                      (M = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, null boundary => ",
                        "",
                      ])),
                    Me.length,
                    Me,
                  )
                  .tags("history-sync"),
              we.length > 0 &&
                o("WALogger")
                  .LOG(
                    w ||
                      (w = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, null boundary, exist as jid",
                      ])),
                    we.length,
                  )
                  .sendLogs("history-sync-unexpected-conversation-drop"),
              Ae.length > 0 &&
                o("WALogger").LOG(
                  A ||
                    (A = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] dropped ",
                      " chats, sync disabled",
                    ])),
                  Ae.length,
                ),
              Fe.length > 0 &&
                o("WALogger")
                  .LOG(
                    F ||
                      (F = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, already complete ",
                        "",
                      ])),
                    Fe.length,
                    o(
                      "WAWebHistorySyncLogUtils",
                    ).getHistorySyncLogDetailsString(t),
                  )
                  .tags("history-sync"),
              (X.mdBootstrapMessagesCount = Pe),
              (X.mdBootstrapChatsCount = de.conversations.length),
              o(
                "WAWebHistorySyncNotificationUtils",
              ).commitHistoryDownloadedMetric({
                chunkDownloadFinishTimestamp: ye,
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
            try {
              (Le.length !== 0
                ? await o(
                    "WAWebHandleHistorySyncMsg",
                  ).handleProgressiveHistorySyncMsgs({
                    associatedMsgs: ke,
                    chatsWithRecentOrFullSyncMsgs: Array.from(De),
                    chunkOrder: t.chunkOrder,
                    lastMsgs: xe,
                    missingParentsCache: Ee,
                    recentOrFullSyncMsgs: Le,
                    syncType: t.syncType,
                    threadMsgs: Ie,
                    unifiedAddons: Te,
                  })
                : o("WALogger").LOG(
                    O ||
                      (O = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] no messages from history sync need to handle",
                      ])),
                  ),
                await o("WAWebUserPrefsHistorySync").setLastHistorySyncedChunk(
                  t.syncType,
                  t.chunkOrder,
                  z,
                ),
                o("WAWebHistorySyncProgress").updateHistorySyncProgressModel(),
                await o(
                  "WAWebApiHistorySyncNotification",
                ).updateCurrentlyProcessed(t.msgKey, t.syncType, t.chunkOrder));
              for (
                var St = new Set(), Rt = [], Lt = 0;
                Lt < de.conversations.length;
                Lt++
              ) {
                var Et = de.conversations[Lt],
                  kt = o("WAWebWidFactory").createWid(Et.id),
                  It = Ue[Lt],
                  Tt =
                    (It == null ? void 0 : It.id) != null
                      ? o("WAWebWidFactory").createWid(It.id)
                      : kt;
                St.add(Tt.toString());
                var Dt = ($e == null ? void 0 : $e[Et.id]) != null,
                  xt = null;
                ((Dt || (Re != null && !Ne)) &&
                  (xt = Et.endOfHistoryTransferType),
                  xt != null &&
                    Rt.push(
                      o(
                        "WAWebHistorySyncWorkerCompatibleNotificationUtils",
                      ).updateEndOfHistorySync(Tt, xt),
                    ));
              }
              if (
                (await Promise.all(Rt),
                Re != null &&
                  o("WALogger").LOG(
                    B ||
                      (B = babelHelpers.taggedTemplateLiteralLoose([
                        "[odhs-v2] ODHS response processed: ",
                        " messages parsed; failed=",
                        "; ",
                        " history-state updates completed.",
                      ])),
                    Le.length,
                    Ne,
                    Rt.length,
                  ),
                le({
                  applyHistorySyncOnDemandFailure: Ne,
                  chatRows: Ue,
                  chunkInfo: t,
                  proto: de,
                }),
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerHistorySyncChunkProcessed(St),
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
                (Se = Ne ? [] : de.accounts),
                o("WALogger").LOG(
                  W ||
                    (W = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] storing recent/full/on-demand chunk complete, ",
                      "",
                    ])),
                  o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
                    t,
                    Pe,
                    De.size,
                  ),
                ),
                !r("gkx")("26258") &&
                  t.syncType ===
                    o("WAWebProtobufsHistorySync.pb")
                      .HistorySync$HistorySyncType.RECENT)
              ) {
                var $t;
                o("WALogger").LOG(
                  q ||
                    (q = babelHelpers.taggedTemplateLiteralLoose([
                      "[odhs-v2] [RECENT] STORED: ordinary chunk order=",
                      ", messages=",
                      ".",
                    ])),
                  ($t = t.chunkOrder) != null ? $t : "unknown",
                  Pe,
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
                Ce(String(e)),
                e
              );
            }
          }
        }
        var Pt = r("WAWebMsgKey").fromString(t.msgKey),
          Nt = new Map();
        (Nt.set(Pt.remote, [Pt.id]),
          t.syncType !==
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_STATUS_V3 &&
            o("WAWebSendReceiptJobCommon").sendAggregateReceipts({
              to: Pt.remote,
              type: o("WAWebSendReceiptJobCommon").RECEIPT_TYPE
                .HISTORY_SYNC_COMPLETION,
              groupedReceipt: Nt,
            }),
          await o("WAWebUpdateLidMetadataApi").updateLidMetadata({
            updates: be,
          }),
          o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            (await o("WAWebSetUsernameJob").setUsernamesJob(ve)),
          await o(
            "WAWebSeedHistorySyncLearnedPnState",
          ).seedHistorySyncLearnedPnState(Se),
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
        var Mt = de.conversations.length === 1 ? de.conversations[0].id : null;
        (await se(t.syncType, de.progress, Mt, t),
          o("WAWebHistorySyncNotificationCommonUtils").reportMissingMapping(he),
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
    async function ae(e, t) {
      var n;
      if (ie(t, e)) return !1;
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
      var a = await (await ne.load()).getOmittedHistorySyncChat(e, t);
      if (a == null) {
        var i;
        return (
          o(
            "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
          ).handleHistorySyncOnDemandFailure(r),
          o(
            "WAWebNonMessageDataRequestLoggingUtils",
          ).logHistorySyncOnDemandResponse(
            o("WAWebWamEnumPeerDataResponseApplyResultType")
              .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.INVALID_RESPONSE,
            (i = t.peerDataRequestSessionId) != null ? i : "",
          ),
          !1
        );
      }
      return a;
    }
    function ie(e, t) {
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
    function le(e) {
      var t = e.applyHistorySyncOnDemandFailure,
        n = e.chatRows,
        r = e.chunkInfo,
        a = e.proto;
      if (
        r.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .ON_DEMAND &&
        a.conversations.length === 1
      ) {
        var i, l;
        o("WAWebMetricsAttributionActions").stopHistorySyncAttributionTracking(
          r.syncType,
        );
        var s = a.conversations[0].id,
          u =
            ((i = n[0]) == null ? void 0 : i.id) != null
              ? o("WAWebWidFactory").createWid(n[0].id).toJid()
              : s;
        (t
          ? o(
              "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
            ).handleHistorySyncOnDemandFailure(u)
          : o(
              "WAWebNonMessageDataRequestHistorySyncOnDemandUtils",
            ).handleHistorySyncOnDemandSuccess(u),
          o(
            "WAWebNonMessageDataRequestLoggingUtils",
          ).logHistorySyncOnDemandResponse(
            t
              ? o("WAWebWamEnumPeerDataResponseApplyResultType")
                  .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.OTHER_ERROR
              : o("WAWebWamEnumPeerDataResponseApplyResultType")
                  .PEER_DATA_RESPONSE_APPLY_RESULT_TYPE.SUCCESS,
            (l = r.peerDataRequestSessionId) != null ? l : "",
          ));
      }
    }
    async function se(e, t, n, a) {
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
    function ue(e, t) {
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
