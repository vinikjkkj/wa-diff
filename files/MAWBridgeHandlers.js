__d(
  "MAWBridgeHandlers",
  [
    "EBMandrakeSyncContactMMK",
    "EBMinosInterfaceTypes",
    "EBSMDBAPI",
    "EBSyncMailboxKeysForContacts",
    "EncryptedBackupsDYIMediaDownload",
    "MAWAcceptGroupInvite",
    "MAWAddGroupParticipants",
    "MAWBulkCancelDownloadMediaForUI",
    "MAWBulkMaybeCreateOrUpdateThreadScheduler",
    "MAWBulkMaybeUpsertThreadAndParticipants",
    "MAWCancelDownloadMediaForUI",
    "MAWChangeSecurityAlertSettingApi",
    "MAWChangeSecurityAlertSettingForSelfApi",
    "MAWComputeCachePayloadFromScratch",
    "MAWCreateGroupStep",
    "MAWCreateOrUpdateThreadApi",
    "MAWDeleteMediaChunks_FOR_TESTING_ONLY",
    "MAWDeleteThread",
    "MAWDeleteThreadApi",
    "MAWDemoteGroupParticipants",
    "MAWDownloadMediaForUI",
    "MAWEBInitRestoreLogging",
    "MAWEncryptedBackupsStateManager",
    "MAWEphemeralSettingsCache",
    "MAWFTSDataSync",
    "MAWFTSEBMessagesDataSync",
    "MAWForwardEBLSEbEnabledStateChangesToMainThread",
    "MAWGetBlobDataUrlByMediaIdApi",
    "MAWGetDeviceChangeAlertsByOptionsApi",
    "MAWGetGroupSuperAdminApi",
    "MAWGetLatestChatJids",
    "MAWGetLatestThreadIdsApi",
    "MAWGetMediaDownloadStatusApi",
    "MAWGetMediaValidationResultApi",
    "MAWGetReceiverFetchInfoApi",
    "MAWGetRedactedRegistrationInfoForBugnub",
    "MAWGetReportedQplEvents",
    "MAWGetSecurityAlertSettingForSelfAndContactApi",
    "MAWGetSpams",
    "MAWGetThreadConsistencyInfo",
    "MAWGetThreadsInfoApi",
    "MAWGetThumbnailBlobDataUrlByMediaIdApi",
    "MAWGetWAIDevices",
    "MAWGetWorkerHeartbeatApi",
    "MAWGroupSetMemberAddMode",
    "MAWLeaveGroups",
    "MAWLoadThreadsTxns",
    "MAWMarkThreadAsUnreadApi",
    "MAWOptimisticUploadMedia",
    "MAWPromoteGroupParticipants",
    "MAWRemoveGroupParticipants",
    "MAWReportUserSpam",
    "MAWSeedSacSnippets",
    "MAWSendChatStateFromComposerApi",
    "MAWSetEphemeralSettingsFromFrontendApi",
    "MAWSetEphemeralSettingsOfPeerFromMIApi",
    "MAWSetGroupSubject",
    "MAWStateManagerSyncToMainThread",
    "MAWUpdateDeviceChangeAlertsApi",
    "MAWUpdateGroupInfoNameApi",
    "MAWUpdateLSThreadFromGroupInfoApi",
    "MAWUpdateMediaDownloadStatusByObjectIdApi",
    "MawEchoToProtobufConverter",
    "MawMessageSendService",
    "MpsReceiverFetchCache",
    "Promise",
    "TaskSchedulerPriority",
    "WAGetIdentityKeys",
    "WAGetThreadDevicesInfoApi",
    "WAGlobals",
    "WAJids",
    "WATimeUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {
        acceptGroupInvite: function (t) {
          return o("MAWAcceptGroupInvite").acceptGroupInviteImpl(t);
        },
        addDeviceWithKeysInWorker: function () {
          return (s || (s = n("Promise"))).resolve();
        },
        addGroupParticipants: function (t) {
          return o("MAWAddGroupParticipants").addGroupParticipantsImpl(t);
        },
        bulkCancelDownloadMediaForUI: function (t) {
          return o(
            "MAWBulkCancelDownloadMediaForUI",
          ).bulkCancelDownloadMediaForUI(t.hashes);
        },
        bulkDownloadMediaForUI: function (t) {
          return o("MAWDownloadMediaForUI").bulkDownloadMediaForUI(t);
        },
        bulkMaybeCreateOrUpdateThread: function (t, n) {
          return o("MAWBulkMaybeCreateOrUpdateThreadScheduler")
            .bulkMaybeCreateOrUpdateThreadScheduler()
            .run(
              function () {
                return o(
                  "MAWBulkMaybeUpsertThreadAndParticipants",
                ).bulkMaybeCreateOrUpdateThread(t, n);
              },
              {
                name: "maw_maybe_create_or_update_thread",
                priority: o("TaskSchedulerPriority").BLOCKING_PRIORITY,
              },
            ).promise;
        },
        cancelDownloadMediaForUI: function (t) {
          return o("MAWCancelDownloadMediaForUI").cancelDownloadMediaForUI(
            t.hash,
          );
        },
        changeSecurityAlertSetting: function (t) {
          return o(
            "MAWChangeSecurityAlertSettingApi",
          ).changeSecurityAlertSetting(t.isEnableAlert);
        },
        changeSecurityAlertSettingForSelf: function (t) {
          return o(
            "MAWChangeSecurityAlertSettingForSelfApi",
          ).changeSecurityAlertSettingForSelf(t.isEnableSelfAlert);
        },
        checkIfGroupParticipant: function (t) {
          return o("MAWLoadThreadsTxns").checkIfGroupParticipant(t);
        },
        clearWorkerEBStateDBOnLogout: function (t) {
          return o("EBSMDBAPI").clearEBIDBNonPersistedRows({
            hasUserGivenAutoRestoreConsent: t.hasUserGivenAutoRestoreConsent,
          });
        },
        computeCachePayloadFromScratch: function (t) {
          return o(
            "MAWComputeCachePayloadFromScratch",
          ).computeCachePayloadFromScratch(t);
        },
        convertEchoMessagesToEBProtobufs: function (t) {
          return o(
            "MawEchoToProtobufConverter",
          ).convertEchoMessagesToEBProtobufs(t.encodedEchoMessages, t.chatJid);
        },
        createGroup: function (t) {
          return o("MAWCreateGroupStep").createGroupStep(
            t.key,
            t.subject,
            t.users,
            t.extras,
            t.instanceKey,
          );
        },
        createOrUpdateThread: function (t) {
          return o("MAWCreateOrUpdateThreadApi").createOrUpdateThread(t);
        },
        deleteMediaChunks_FOR_TESTING_ONLY: function (t) {
          return o(
            "MAWDeleteMediaChunks_FOR_TESTING_ONLY",
          ).deleteMediaChunks_FOR_TESTING_ONLY(t.plaintextHashes);
        },
        deleteMsgsForMe: function (t) {
          return o("MawMessageSendService").sendDeleteMsgForMe(t);
        },
        deleteThread: function (t) {
          return o("MAWDeleteThreadApi").deleteThread(t.chatJid);
        },
        demoteGroupParticipants: function (t) {
          return o("MAWDemoteGroupParticipants").demoteGroupParticipantsImpl(t);
        },
        downloadMediaForUI: function (t) {
          return o("MAWDownloadMediaForUI").downloadMediaForUI(t);
        },
        dyiDownloadMediaV2: function (t) {
          return o("EncryptedBackupsDYIMediaDownload").downloadDYIMedia({
            mediaEntry: t.mediaEntry,
            mediaOption: t.mediaOption,
            plaintextHash: t.plaintextHash,
            protocolMsgId: t.protocolMsgId,
            sortOrderMs: t.sortOrderMs,
          });
        },
        forwardMsg: (e = o("MawMessageSendService")).sendForwardedMsg,
        getBlobDataUrlByHashedPlaintextHash: function (t) {
          return o(
            "MAWGetBlobDataUrlByMediaIdApi",
          ).getBlobDataUrlByPlaintextHash(
            t.plaintextHash,
            t.description,
            t.qplInstanceKey,
            t.interactionId,
          );
        },
        getBlobDataUrlByMediaId: function (t) {},
        getBlobDataUrlByPlaintextHash: function (t) {
          return o(
            "MAWGetBlobDataUrlByMediaIdApi",
          ).getBlobDataUrlByPlaintextHash(
            t.plaintextHash,
            t.description,
            t.qplInstanceKey,
            t.interactionId,
          );
        },
        getDeviceChangeAlertsByOptions: function (t) {
          return o(
            "MAWGetDeviceChangeAlertsByOptionsApi",
          ).getDeviceChangeAlertsByOptions(t.options);
        },
        getEphemeralSettings: function (t) {
          var e = o("WAJids").interpretAsUserJid(t.threadId);
          return e == null
            ? void 0
            : o("MAWEphemeralSettingsCache").getEphemeralSettingCache(e);
        },
        getGroupSuperAdmin: function (t) {
          return o("MAWGetGroupSuperAdminApi").getGroupSuperAdmin(t.chatJid);
        },
        getIdentityKeys: function (t) {
          return o("WAGetIdentityKeys").getIdentityKeysInWorker();
        },
        getLatestChatJids: function (t) {
          return o("MAWGetLatestChatJids").getLatestChatJids(t.count);
        },
        getLatestThreadIds: function (t) {
          return o("MAWGetLatestThreadIdsApi").getLatestThreadIds(t.numThreads);
        },
        getMediaDownloadStatusByPlaintextHash: function (t) {
          return o(
            "MAWGetMediaDownloadStatusApi",
          ).getMediaDownloadStatusByPlaintextHash(
            t.plaintextHash,
            t.qplInstanceKey,
          );
        },
        getMediaRestoreNextTimestamp: function (t) {
          return o("MAWFTSEBMessagesDataSync").getMediaRestoreNextTimestamp(t);
        },
        getMediaValidationResultByMediaId: function (t) {
          return (s || (s = n("Promise"))).resolve(null);
        },
        getMediaValidationResultByPlainTextHash: function (t) {
          return o(
            "MAWGetMediaValidationResultApi",
          ).getMediaValidationResultByPlainTextHash(
            t.plaintextHash,
            t.qplInstanceKey,
          );
        },
        getProtocolMsgIdByMsgId: function (t) {
          return (s || (s = n("Promise"))).resolve(null);
        },
        getReceiverFetchInfo: function (t) {
          return o("MAWGetReceiverFetchInfoApi").getReceiverFetchInfo(t);
        },
        getRedactedRegistrationInfoForBugnub: function (t) {
          return o(
            "MAWGetRedactedRegistrationInfoForBugnub",
          ).getRedactedRegistrationInfoForBugnub();
        },
        getReportedQplEvents: function (t) {
          return o("MAWGetReportedQplEvents").getReportedQplEvents();
        },
        getSecurityAlertSettingForSelfAndContact: function (t) {
          return o(
            "MAWGetSecurityAlertSettingForSelfAndContactApi",
          ).getSecurityAlertSettingForSelfAndContact();
        },
        getSpams: function () {
          return o("MAWGetSpams").getSpamsImpl();
        },
        getThreadConsistencyInfo: function (t) {
          return o("MAWGetThreadConsistencyInfo").getThreadConsistencyInfo(t);
        },
        getThreadDevicesInfo: function (t) {
          return o("WAGetThreadDevicesInfoApi").getThreadDevicesInfo(t);
        },
        getThreadIdByDeduplicationKey: function (t) {
          return o("MAWGetThreadsInfoApi").getThreadIdByDeduplicationKey(
            t.deduplicationKey,
          );
        },
        getThumbnailBlobDataUrlByHashedPlaintextHash: function (t) {
          return o(
            "MAWGetThumbnailBlobDataUrlByMediaIdApi",
          ).getThumbnailBlobDataUrlByHashedPlaintextHash(
            t.plaintextHash,
            t.description,
            t.qplInstanceKey,
            t.interactionId,
          );
        },
        getThumbnailBlobDataUrlByMediaId: function (t) {
          return (s || (s = n("Promise"))).resolve("");
        },
        getWAIDevices: function (t) {
          return o("MAWGetWAIDevices").getWAIDevices(t);
        },
        getWorkerHeartbeat: function () {
          return o("MAWGetWorkerHeartbeatApi").getWorkerHeartbeat();
        },
        insertAdminMessageInCutoverThreads: function (t) {
          return (s || (s = n("Promise"))).resolve(!0);
        },
        leaveGroup: function (t) {
          return o("MAWLeaveGroups").leaveGroupImpl(t.groupJid);
        },
        logInitRestoreMethodForDebugging: function (t) {
          return o("MAWEBInitRestoreLogging").logInitRestoreMethodForDebugging(
            t,
          );
        },
        markThreadAsRead: function (t) {},
        markThreadAsUnread: function (t) {
          return o("MAWMarkThreadAsUnreadApi").markThreadAsUnread(t.chatJid);
        },
        optimisticUploadMedia: function (t) {
          return o("MAWOptimisticUploadMedia").optimisticUploadMedia(t);
        },
        promoteGroupParticipants: function (t) {
          return o("MAWPromoteGroupParticipants").promoteGroupParticipantsImpl(
            t,
          );
        },
        removeGroupParticipants: function (t) {
          return o("MAWRemoveGroupParticipants").removeGroupParticipantsImpl(t);
        },
        reportUserSpam: function (t) {
          return o("MAWReportUserSpam").reportUserSpamImpl(t);
        },
        resendEBLSInWorkerEbEnabledState: function (t) {
          return o(
            "MAWForwardEBLSEbEnabledStateChangesToMainThread",
          ).sendEBLSEbEnabledStateToMainThread();
        },
        resendWorkerStateManagerValuesToMainThread: function (t) {
          return o(
            "MAWStateManagerSyncToMainThread",
          ).resendCurrentValuesToMainThread();
        },
        search: function (t) {
          return o("MAWFTSDataSync").search(t);
        },
        searchFTSGetThreadRestoreStatus: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchFTSGetThreadRestoreStatus(
            t,
          );
        },
        searchFTSGetThreadsRestoreStatus: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchFTSGetThreadsRestoreStatus(
            t,
          );
        },
        searchFTSReportTabAlive: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchFTSReportTabAlive(t);
        },
        searchFTSReportTabForeground: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchFTSReportTabForeground(t);
        },
        searchFTSReportTabTaskComplete: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchFTSReportTabTaskComplete(
            t,
          );
        },
        searchFTSRequestRestoreTask: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchFTSRequestRestoreTask(t);
        },
        searchGetFTSNextTimestamp: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchGetFTSNextTimestamp(t);
        },
        searchGetFTSRestoreSessionId: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchGetFTSRestoreSessionId(t);
        },
        searchIndexUpdate: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchIndexUpdate(t);
        },
        searchSetFTSNextTimestamp: function (t) {
          return o("MAWFTSEBMessagesDataSync").searchSetFTSNextTimestamp(t);
        },
        seedSacSnippets: function (t) {
          return o("MAWSeedSacSnippets").seedSacSnippets(t);
        },
        sendChatStateFromComposer: function (t) {
          return o("MAWSendChatStateFromComposerApi").sendChatStateFromComposer(
            t,
          );
        },
        sendEditMsg: e.sendEditMsg,
        sendMediaMsgV2: e.sendMediaMsg,
        sendMsg: e.sendTextMsg,
        sendNoteReplyMsg: e.sendNoteReplyMsg,
        sendReactionMsg: e.sendReactionMsg,
        sendRevokeMsg: e.sendRevokeMsg,
        sendThreadDeletionAppData: function (t) {
          return o("MAWDeleteThread").deleteThreadImpl(t.chatJid);
        },
        sendXMAShareMsg: e.sendXMAShareMsg,
        setEncryptedBackupsState: function (t) {
          o("MAWEncryptedBackupsStateManager").setEncryptedBackupsState(
            t.newState,
          );
        },
        setEphemeralSettingCache: function (t) {
          o("MAWEphemeralSettingsCache").setEphemeralSettingCache(
            t.jid,
            t.settings,
          );
        },
        setEphemeralSettingsFromFrontend: function (t) {
          return o(
            "MAWSetEphemeralSettingsFromFrontendApi",
          ).setEphemeralSettingsFromFrontend(t);
        },
        setEphemeralSettingsFromMI: function (t) {
          return o(
            "MAWSetEphemeralSettingsOfPeerFromMIApi",
          ).setEphemeralSettingsFromMI(t);
        },
        setGroupMemberAddMode: function (t) {
          return o("MAWGroupSetMemberAddMode").setMemberAddModeImpl(t);
        },
        setGroupSubject: function (t) {
          return o("MAWSetGroupSubject").setGroupSubjectImpl(t);
        },
        syncContactMMKsInWorker: function (t) {
          var e = o("EBMinosInterfaceTypes").unsafeCastToUserFbId(
            o("WAJids").userIdFromJid(o("WAGlobals").getMyUserJid()),
          );
          return o("EBMandrakeSyncContactMMK").syncContactMMKs(
            [].concat(t.userFbIds),
            e,
          );
        },
        syncMailboxKeysForContactsInWorker: function (t) {
          return o("EBSyncMailboxKeysForContacts").syncMailboxKeysForContacts(
            [].concat(t.userFbIds),
          );
        },
        updateDeviceChangeAlerts: function (t) {
          return o("MAWUpdateDeviceChangeAlertsApi").updateDeviceChangeAlerts(
            t.alert,
          );
        },
        updateGroupInfoName: function (t) {
          return o("MAWUpdateGroupInfoNameApi").updateGroupInfoName(t);
        },
        updateLSThreadFromGroupInfo: function (t) {
          return o(
            "MAWUpdateLSThreadFromGroupInfoApi",
          ).updateLSThreadFromGroupInfo(t.groupJid);
        },
        updateMediaDownloadStatusByObjectId: function (t) {
          return o(
            "MAWUpdateMediaDownloadStatusByObjectIdApi",
          ).updateMediaDownloadStatusByObjectId(
            t.objectId,
            t.downloadStatus,
            t.details,
          );
        },
        updateReceiverFetchInfo: function (t) {
          var e;
          return t.type !== "sticker"
            ? (s || (s = n("Promise"))).resolve()
            : o("MpsReceiverFetchCache").upsertStickerReceiverFetchInfo(
                t.receiverFetchId,
                {
                  accessibilitySummaryText:
                    (e = t.accessibilitySummaryText) != null ? e : void 0,
                  mimetype: t.mimetype,
                  previewHeight: t.previewHeight,
                  previewUrl: t.previewUrl,
                  previewUrlExpirationTimestampMs: o(
                    "WATimeUtils",
                  ).castLongIntToMillisTime(t.previewUrlExpirationTimestampMs),
                  previewWidth: t.previewWidth,
                },
              );
        },
      };
    l.bridgeHandlers = u;
  },
  98,
);
