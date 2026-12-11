__d(
  "WAWebSyncdUploadFatalErrorMetric",
  [
    "WATimeUtils",
    "WAWebAppTracker",
    "WAWebMdFatalErrorWamEvent",
    "WAWebProtobufSyncAction.pb",
    "WAWebSchemaSyncActions",
    "WAWebSyncBootstrap",
    "WAWebSyncdCollectionsStateMachine",
    "WAWebSyncdMetrics",
    "WAWebSyncdUploadFatalErrorMetricEmitter",
    "WAWebUserPrefsAppStateSync",
    "WAWebUserPrefsMultiDevice",
    "decodeProtobuf",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WATimeUtils").unixTime();
    function s() {
      o(
        "WAWebSyncdUploadFatalErrorMetricEmitter",
      ).listenForUploadFatalErrorMetric(function (e) {
        u(e);
      });
    }
    async function u(t) {
      var n = t.collection,
        a = t.didBootstrapFromSnapshot,
        i = t.isFatal,
        l = t.isLastPatchSenderAPrimaryDevice,
        s = t.isLtHashConsistent,
        u = t.isPatchSenderPrimary,
        c = t.isPreviousPatchAnIncomingPatch,
        d = t.isPureSyncdSession,
        m = t.isSenderIndexSameAsPreviousSenderIndex,
        p = t.isThereAnotherSyncdCompanion,
        _ = t.macFatalCollectionNameMismatch,
        f = t.macFatalCurrentLthashMismatch,
        g = t.macFatalDidPreviousPatchFailPostSaveValidation,
        h = t.macFatalDidUseMacFetchFallback,
        y = t.macFatalHasMissingRemove,
        C = t.macFatalNewLthashMismatch,
        b = t.macFatalNewLthashSubtractMismatch,
        v = t.macFatalNumberAddMismatch,
        S = t.macFatalNumberHasOverrideMutation,
        R = t.macFatalNumberNumAddMutation,
        L = t.macFatalNumberNumRemoveMutation,
        E = t.macFatalNumberRemoveMismatch,
        k = t.macFatalPatchVersionMismatch,
        I = t.macFatalPreviousPatchNewLthashToCurrentPatchCurrentLthash,
        T = t.macFatalSenderCurrentLthashToLocalCalculatedCurrentLthashMismatch,
        D = t.mdFatalErrorCode,
        x = t.patchSnapshotMutationCount,
        $ = t.patchVersion,
        P = t.recoveryRequestDurationMs,
        N = t.recoveryStatus,
        M = {
          mdFatalErrorCode: D,
          collection: n
            ? o("WAWebSyncdMetrics").collectionNameToMetric(n)
            : void 0,
          isBootstrap:
            r("WAWebSyncBootstrap").isSyncDCriticalDataSyncInProcess(),
        },
        w = o("WAWebUserPrefsMultiDevice").getPairingTimestamp(),
        A = w != null ? (o("WATimeUtils").unixTime() - w) * 1e3 : void 0;
      ((M = babelHelpers.extends({}, M, {
        timeSinceRefreshMs: (o("WATimeUtils").unixTime() - e) * 1e3,
        timeSincePairingMs: A,
        patchSnapshotMutationCount: x,
        patchVersion: $,
        isFatal: i,
        isWebLthashConsistent: s,
        macFatalCollectionNameMismatch: _,
        macFatalCurrentLthashMismatch: f,
        macFatalNewLthashMismatch: C,
        macFatalPatchVersionMismatch: k,
        macFatalNewLthashSubtractMismatch: b,
        macFatalNumberHasOverrideMutation: S,
        macFatalNumberNumAddMutation: R,
        macFatalNumberNumRemoveMutation: L,
        macFatalSenderCurrentLthashToLocalCalculatedCurrentLthashMismatch: T,
        isPatchSenderPrimary: u,
        macFatalDidUseMacFetchFallback: h,
        macFatalHasMissingRemove: y,
        macFatalNumberAddMismatch: v,
        macFatalNumberRemoveMismatch: E,
        macFatalDidPreviousPatchFailPostSaveValidation: g,
        macFatalPreviousPatchNewLthashToCurrentPatchCurrentLthash: I,
        isPreviousPatchAnIncomingPatch: c,
        isPreviousPatchSenderPrimary: l,
        isSenderIndexSameAsPreviousSenderIndex: m,
        didBootstrapFromSnapshot: a,
        isThereAnotherSyncdCompanion: p,
        isPureSyncdSession: d,
        recoveryRequestDurationMs: P,
        recoveryStatus: N,
      })),
        (M = babelHelpers.extends({}, M, {
          appContext: o("WAWebAppTracker").AppTracker.getAppContext(),
        })));
      var F = await o("WAWebUserPrefsMultiDevice").getRecentMailboxAgeDays(),
        O = await o(
          "WAWebUserPrefsAppStateSync",
        ).getLastPeriodicAppStateSyncTs(),
        B = r(
          "WAWebSyncdCollectionsStateMachine",
        ).getCollectionMinFailureTime();
      M = babelHelpers.extends({}, M, {
        mailboxAgeDays: F == null ? void 0 : F,
        daysSinceLastPeriodicSync:
          O == null
            ? void 0
            : Math.trunc((o("WATimeUtils").unixTime() - O) / 60 / 60 / 24),
        hoursSinceFirstFiniteFailure:
          B == null
            ? void 0
            : Math.trunc((o("WATimeUtils").unixTimeMs() - B) / 1e3 / 60 / 60),
      });
      var W = await o("WAWebSchemaSyncActions")
          .getSyncActionsTable()
          .get('["primary_version","current"]'),
        q = await o("WAWebSchemaSyncActions")
          .getSyncActionsTable()
          .get('["primary_version","session_start"]');
      if (W || q) {
        var U,
          V,
          H,
          G,
          z = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufSyncAction.pb").SyncActionDataSpec,
            W == null ? void 0 : W.binarySyncData,
          ).value,
          j = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufSyncAction.pb").SyncActionDataSpec,
            q == null ? void 0 : q.binarySyncData,
          ).value;
        M = babelHelpers.extends({}, M, {
          currentPrimaryAppVersion:
            (U =
              z == null || (V = z.primaryVersionAction) == null
                ? void 0
                : V.version) != null
              ? U
              : void 0,
          sessionStartPrimaryAppVersion:
            (H =
              j == null || (G = j.primaryVersionAction) == null
                ? void 0
                : G.version) != null
              ? H
              : void 0,
        });
      }
      await new (o("WAWebMdFatalErrorWamEvent").MdFatalErrorWamEvent)(
        M,
      ).commitAndWaitForFlush(!0);
    }
    ((l.initialiseFatalErrorMetricUploading = s),
      (l.uploadFatalErrorMetric = u));
  },
  98,
);
