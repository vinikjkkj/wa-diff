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
            var ke = [],
              Ie = new Set(),
              Te = [],
              De = [],
              xe = [],
              $e = new Set(),
              Pe = [],
              Ne = o(
                "WAWebUserPrefsHistorySync",
              ).getHistoryInitialSyncBoundary(),
              Me = 0,
              we = "applied",
              Ae = [],
              Fe =
                t.syncType ===
                o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
                  .ON_DEMAND,
              Oe = Fe
                ? function (e) {
                    Ae.push(e);
                  }
                : void 0;
            (Ne == null || r("isEmptyObject")(Ne)) &&
              o("WALogger").LOG(
                D ||
                  (D = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] boundary data is null or empty",
                  ])),
              );
            var Be = [],
              We = [],
              qe = [],
              Ue = [],
              Ve = 0,
              He = 0,
              Ge = 0,
              ze = 0,
              je = o("WAWebHistorySyncLidChatGating").isForcedHistoryLidChat()
                ? await o(
                    "WAWebApiChatBulkGetByHistory",
                  ).bulkGetChatsMaybeByHistory(
                    pe.conversations.map(function (e) {
                      return e.id;
                    }),
                  )
                : [];
            Ee != null && (je[0] = Ee);
            for (var Ke = 0; Ke < pe.conversations.length; Ke++) {
              var Qe = !1,
                Xe = pe.conversations[Ke],
                Ye = Xe.id,
                Je = Ne == null ? void 0 : Ne[Ye];
              if (Je == null && Ee == null) {
                Be.length < 3 && Be.push(r("gkx")("26258") ? "-" : Ye);
                var Ze = o("WAWebWidFactory").createWid(Ye).toJid();
                ((Ne == null ? void 0 : Ne[Ze]) != null &&
                  We.length < 3 &&
                  We.push(r("gkx")("26258") ? "-" : Ye),
                  (Qe = !0));
              }
              var et = o("WAWebWidFactory").createWid(Ye);
              et.isNewsletter() &&
                (qe.length < 3 && qe.push(r("gkx")("26258") ? "-" : Ye),
                (Qe = !0));
              var tt =
                Ee != null
                  ? Ee
                  : o("WAWebHistorySyncLidChatGating").isForcedHistoryLidChat()
                    ? je[Ke]
                    : await o("WAWebApiChatCommon").getChatMaybeByHistory(Ye);
              Fe && (je[Ke] = tt);
              var nt =
                  (tt == null ? void 0 : tt.id) != null
                    ? o("WAWebWidFactory").createWid(tt.id)
                    : et,
                rt = o("WAWebChatConstants").hasStoppedHistorySync(
                  tt == null ? void 0 : tt.endOfHistoryTransferType,
                );
              if (
                (((!tt && Je != null) ||
                  (tt && tt.endOfHistoryTransferType == null && Ee == null) ||
                  rt) &&
                  (Ue.length < 3 && Ue.push(r("gkx")("26258") ? "-" : Ye),
                  (Qe = !0)),
                Qe)
              )
                Fe && (we = rt ? "cancelled" : "failed");
              else {
                for (
                  var ot = 0,
                    at = self.performance.now(),
                    it = 0,
                    lt = 0,
                    st = 0,
                    ut = 0,
                    ct = 0;
                  ct < Xe.messages.length;
                  ct++
                ) {
                  var dt, mt, pt, _t;
                  Me++;
                  var ft = o(
                    "WAWebHistorySyncDynamicThrottlingManager",
                  ).historySyncDynamicThrottlingManager.getThrottleRate();
                  if (++ot >= ft.batchSize) {
                    var gt = self.performance.now(),
                      ht = gt - at;
                    (it++,
                      o(
                        "WAWebHistorySyncDynamicThrottlingManager",
                      ).historySyncDynamicThrottlingManager.setLastProcessTime(
                        ht,
                        ot,
                      ),
                      ft.delayMs > 0 &&
                        (lt++, await o("WAPromiseDelays").delayMs(ft.delayMs)),
                      (ot = 0),
                      (at = self.performance.now()));
                  }
                  var yt = Xe.messages[ct],
                    Ct = o("WALongInt").maybeNumberOrThrowIfTooLarge(
                      yt.msgOrderId,
                    );
                  if (!(Je != null && Je !== -1 && Ct != null && Ct >= Je)) {
                    var bt =
                      (yt == null ||
                      (dt = yt.message) == null ||
                      (dt = dt.message) == null ||
                      (dt = dt.protocolMessage) == null
                        ? void 0
                        : dt.type) ===
                      o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                        .REQUEST_WELCOME_MESSAGE;
                    if (bt === !0) {
                      st++;
                      continue;
                    }
                    var vt =
                      (yt == null ||
                      (mt = yt.message) == null ||
                      (mt = mt.message) == null ||
                      (mt = mt.protocolMessage) == null
                        ? void 0
                        : mt.type) ===
                      o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                        .BOT_MEMU_ONBOARDING_MESSAGE;
                    if (vt) {
                      ut++;
                      continue;
                    }
                    if (
                      !o(
                        "WAWebLimitSharingProtoUtils",
                      ).shouldWithholdHistorySyncMessage(Xe, yt)
                    ) {
                      $e.add(Ye);
                      var St = o(
                        "WAWebHistorySyncNotificationCommonUtils",
                      ).parseWebMsgInfoAndReturnNullOnFailure({
                        protobufChatId: et,
                        message: yt.message,
                        chunkInfo: t,
                        allLidMapping: ye,
                        totalMissingMapping: Ce,
                        historyLidPnMappings: ge,
                        dbChatId: nt,
                        deferEffects: Oe,
                      });
                      if (
                        (St &&
                          St.id.remote.toString() !== Ye &&
                          $e.add(St.id.remote.toString()),
                        ct === 0 && St && tt)
                      ) {
                        var Rt = await o("WAWebSchemaMessage")
                          .getMessageTable()
                          .betweenCount(
                            ["internalId"],
                            o("WAWebDBMessageUtils").beginningOfChat(nt),
                            o("WAWebDBMessageUtils").endOfChat(nt),
                          );
                        Rt === 0 && Pe.push(St);
                      }
                      if (
                        ((xe = xe.concat(
                          o("WAWebAddonProcessMsgsUtils").parseHistorySyncMsg({
                            webMsgInfo: yt.message,
                            parsedWebMsgInfo: St,
                            isFromCag:
                              (pt = Xe.isDefaultSubgroup) != null ? pt : !1,
                          }),
                        )),
                        St != null &&
                          ((_t = yt.message) == null ||
                          (_t = _t.commentMetadata) == null
                            ? void 0
                            : _t.commentParentKey) == null &&
                          (Ie.has(St.id.toString()) &&
                            Ie.delete(St == null ? void 0 : St.id.toString()),
                          ke.push(ae(St, Ee != null))),
                        St != null &&
                          o("WAWebMessageAssociation.flow").isAssociatedMsg(St))
                      ) {
                        var Lt = St.parentMsgKey.toString();
                        (Ie.add(Lt), Te.push(St));
                      }
                      St != null &&
                        o("WAWebThreadMsgUtils").isThreadMsg(St) &&
                        De.push(St);
                    }
                  }
                }
                if (((Ve += it), (He += lt), (Ge += st), (ze += ut), ot > 0)) {
                  var Et = self.performance.now(),
                    kt = Et - at;
                  o(
                    "WAWebHistorySyncDynamicThrottlingManager",
                  ).historySyncDynamicThrottlingManager.setLastProcessTime(
                    kt,
                    ot,
                  );
                }
              }
            }
            (Ve > 0 &&
              o("WALogger")
                .LOG(
                  x ||
                    (x = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Throttling observed ",
                      " times across all conversations",
                    ])),
                  Ve,
                )
                .tags("history-sync"),
              He > 0 &&
                o("WALogger")
                  .LOG(
                    $ ||
                      ($ = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] Applied ",
                        " message throttling delays across all conversations",
                      ])),
                    He,
                  )
                  .tags("history-sync"),
              Ge > 0 &&
                o("WALogger").LOG(
                  P ||
                    (P = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Dropped ",
                      " request welcome messages",
                    ])),
                  Ge,
                ),
              ze > 0 &&
                o("WALogger").LOG(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Dropped ",
                      " memu onboarding messages",
                    ])),
                  ze,
                ),
              Be.length > 0 &&
                o("WALogger")
                  .LOG(
                    M ||
                      (M = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, null boundary => ",
                        "",
                      ])),
                    Be.length,
                    Be,
                  )
                  .tags("history-sync"),
              We.length > 0 &&
                o("WALogger")
                  .LOG(
                    w ||
                      (w = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, null boundary, exist as jid",
                      ])),
                    We.length,
                  )
                  .sendLogs("history-sync-unexpected-conversation-drop"),
              qe.length > 0 &&
                o("WALogger").LOG(
                  A ||
                    (A = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] dropped ",
                      " chats, sync disabled",
                    ])),
                  qe.length,
                ),
              Ue.length > 0 &&
                o("WALogger")
                  .LOG(
                    F ||
                      (F = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] dropped ",
                        " chats, already complete ",
                        "",
                      ])),
                    Ue.length,
                    o(
                      "WAWebHistorySyncLogUtils",
                    ).getHistorySyncLogDetailsString(t),
                  )
                  .tags("history-sync"),
              (X.mdBootstrapMessagesCount = Me),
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
            var It = Fe ? je[0] : null,
              Tt =
                It == null
                  ? void 0
                  : function () {
                      return o(
                        "WAWebHistorySyncClearGuard",
                      ).isHistorySyncChatOpen(It);
                    };
            try {
              if (ke.length + Ae.length !== 0) {
                var Dt = await o(
                  "WAWebHandleHistorySyncMsg",
                ).handleProgressiveHistorySyncMsgs({
                  afterStoreEffects: Ae,
                  associatedMsgs: Te,
                  canCommit: Tt,
                  chatsWithRecentOrFullSyncMsgs: Array.from($e),
                  chunkOrder: t.chunkOrder,
                  lastMsgs: Pe,
                  missingParentsCache: Ie,
                  recentOrFullSyncMsgs: ke,
                  syncType: t.syncType,
                  threadMsgs: De,
                  unifiedAddons: xe,
                });
                we = Dt != null ? Dt : we;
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
                var xt = new Set(), $t = [], Pt = 0;
                Pt < pe.conversations.length;
                Pt++
              ) {
                var Nt = pe.conversations[Pt],
                  Mt = o("WAWebWidFactory").createWid(Nt.id),
                  wt = je[Pt],
                  At =
                    (wt == null ? void 0 : wt.id) != null
                      ? o("WAWebWidFactory").createWid(wt.id)
                      : Mt;
                xt.add(At.toString());
                var Ft = (Ne == null ? void 0 : Ne[Nt.id]) != null;
                if (we !== "cancelled") {
                  var Ot = Nt.endOfHistoryTransferType,
                    Bt =
                      Ft &&
                      (we === "applied" ||
                        ((It == null ? void 0 : It.endOfHistoryTransferType) !=
                          null &&
                          Ot ===
                            o("WAWebProtobufsHistorySync.pb")
                              .Conversation$EndOfHistoryTransferType
                              .COMPLETE_BUT_MORE_MESSAGES_REMAIN_ON_PRIMARY));
                  Ot != null && Ee != null && we === "applied"
                    ? $t.push(ie(Ee, Nt, t, Tt))
                    : Ot != null && Bt
                      ? $t.push(
                          o(
                            "WAWebHistorySyncWorkerCompatibleNotificationUtils",
                          ).updateEndOfHistorySync(At, Ot, !1, Tt),
                        )
                      : Tt != null &&
                        $t.push(
                          Tt().then(function (e) {
                            return e ? void 0 : !1;
                          }),
                        );
                }
              }
              if (
                ((await Promise.all($t)).includes(!1) && (we = "cancelled"),
                Ee != null &&
                  o("WALogger").LOG(
                    B ||
                      (B = babelHelpers.taggedTemplateLiteralLoose([
                        "[odhs-v2] ODHS response processed: ",
                        " messages parsed; outcome=",
                        ".",
                      ])),
                    ke.length,
                    we,
                  ),
                ue({ outcome: we, chatRows: je, chunkInfo: t, proto: pe }),
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerHistorySyncChunkProcessed(xt),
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
                (Le = we === "applied" ? pe.accounts : []),
                o("WALogger").LOG(
                  W ||
                    (W = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] storing recent/full/on-demand chunk complete, ",
                      "",
                    ])),
                  o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
                    t,
                    Me,
                    $e.size,
                  ),
                ),
                !r("gkx")("26258") &&
                  t.syncType ===
                    o("WAWebProtobufsHistorySync.pb")
                      .HistorySync$HistorySyncType.RECENT)
              ) {
                var Wt;
                o("WALogger").LOG(
                  q ||
                    (q = babelHelpers.taggedTemplateLiteralLoose([
                      "[odhs-v2] [RECENT] STORED: ordinary chunk order=",
                      ", messages=",
                      ".",
                    ])),
                  (Wt = t.chunkOrder) != null ? Wt : "unknown",
                  Me,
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
        var qt = r("WAWebMsgKey").fromString(t.msgKey),
          Ut = new Map();
        (Ut.set(qt.remote, [qt.id]),
          t.syncType !==
            o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
              .INITIAL_STATUS_V3 &&
            o("WAWebSendReceiptJobCommon").sendAggregateReceipts({
              to: qt.remote,
              type: o("WAWebSendReceiptJobCommon").RECEIPT_TYPE
                .HISTORY_SYNC_COMPLETION,
              groupedReceipt: Ut,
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
        var Vt = pe.conversations.length === 1 ? pe.conversations[0].id : null;
        (await ce(t.syncType, pe.progress, Vt, t),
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
