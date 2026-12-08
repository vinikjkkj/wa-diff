__d(
  "WAWebCollectionHandlerWamSyncUtil",
  [
    "WALongInt",
    "WATimeUtils",
    "WAWebMdBootstrapAppStateDataDownloadedWamEvent",
    "WAWebSyncdConst",
    "WAWebSyncdMdSyncFieldstatMeta",
    "WAWebWamEnumMdBootstrapPayloadType",
    "WAWebWamEnumMdBootstrapStepResult",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
      o("WAWebSyncdConst").CollectionName.CriticalBlock,
      o("WAWebSyncdConst").CollectionName.CriticalUnblockLow,
    ];
    async function s(t) {
      var n = t.collectionName,
        r = t.downloadSize,
        a = t.downloadStartTs,
        i = t.failureReason,
        l = t.isSuccess,
        s = new (o(
          "WAWebMdBootstrapAppStateDataDownloadedWamEvent",
        ).MdBootstrapAppStateDataDownloadedWamEvent)({
          mdBootstrapPayloadType: e.includes(n)
            ? o("WAWebWamEnumMdBootstrapPayloadType").MD_BOOTSTRAP_PAYLOAD_TYPE
                .CRITICAL
            : o("WAWebWamEnumMdBootstrapPayloadType").MD_BOOTSTRAP_PAYLOAD_TYPE
                .NON_CRITICAL,
          mdTimestamp: o("WATimeUtils").unixTimeMs(),
          mdBootstrapStepDuration: o("WATimeUtils").unixTimeMs() - a,
          mdBootstrapStepResult:
            l === "success"
              ? o("WAWebWamEnumMdBootstrapStepResult").MD_BOOTSTRAP_STEP_RESULT
                  .SUCCESS
              : o("WAWebWamEnumMdBootstrapStepResult").MD_BOOTSTRAP_STEP_RESULT
                  .FAILURE,
          mdSessionId: await o(
            "WAWebSyncdMdSyncFieldstatMeta",
          ).MdSyncFieldStatsMeta.getMdSessionId(),
          mdSyncFailureReason: i != null ? i : void 0,
        });
      o("WAWebSyncdMdSyncFieldstatMeta").applyStorageEstimationToWamMetric(
        s,
        await o(
          "WAWebSyncdMdSyncFieldstatMeta",
        ).MdSyncFieldStatsMeta.getStorageEstimation(),
      );
      try {
        var u = o("WALongInt").maybeNumberOrThrowIfTooLarge(r);
        u != null && (s.mdBootstrapPayloadSize = u);
      } catch (e) {}
      s.commit();
    }
    l.commitBootstrapAppStateDownloadMetric = s;
  },
  98,
);
