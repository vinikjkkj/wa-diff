__d(
  "WAWebBackendClients",
  [
    "WAWebAddonService",
    "WAWebBackendRuntimeWebDi",
    "WAWebBlocklistService",
    "WAWebChatDeleteService",
    "WAWebChatPinService",
    "WAWebChatReadService",
    "WAWebChatSettingsService",
    "WAWebChatStateService",
    "WAWebChatStoreService",
    "WAWebCommunityService",
    "WAWebContactQueryService",
    "WAWebContactStoreService",
    "WAWebDisappearingModeService",
    "WAWebGroupInviteService",
    "WAWebGroupLifecycleService",
    "WAWebGroupMembershipRequestsService",
    "WAWebGroupParticipantsService",
    "WAWebGroupQueryService",
    "WAWebGroupSettingsService",
    "WAWebGroupStoreService",
    "WAWebLidMappingService",
    "WAWebMediaDownloadService",
    "WAWebMediaUploadService",
    "WAWebMessageDeleteService",
    "WAWebMessageQueryService",
    "WAWebMessageSendService",
    "WAWebMessageStarService",
    "WAWebMessageStoreService",
    "WAWebPeerDataService",
    "WAWebPollService",
    "WAWebPresenceService",
    "WAWebPrivacyService",
    "WAWebProfilePictureService",
    "WAWebProfileService",
    "WAWebReactionService",
    "WAWebReceiptService",
    "WAWebRevokeService",
    "WAWebScheduledMessageService",
    "WAWebSpamService",
    "WAWebStatusUpdatesService",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      WAAddonService: u(function () {
        return c(o("WAWebBackendRuntimeWebDi").run);
      }),
      WABlocklistService: u(function () {
        return d(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAChatDeleteService: u(function () {
        return m(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAChatPinService: u(function () {
        return p(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAChatReadService: u(function () {
        return _(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAChatSettingsService: u(function () {
        return f(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAChatStateService: u(function () {
        return g(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAChatStoreService: u(function () {
        return h(o("WAWebBackendRuntimeWebDi").run);
      }),
      WACommunityService: u(function () {
        return y(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAContactQueryService: u(function () {
        return C(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAContactStoreService: u(function () {
        return b(o("WAWebBackendRuntimeWebDi").run);
      }),
      WADisappearingModeService: u(function () {
        return v(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAGroupInviteService: u(function () {
        return S(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAGroupLifecycleService: u(function () {
        return R(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAGroupMembershipRequestsService: u(function () {
        return L(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAGroupParticipantsService: u(function () {
        return E(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAGroupQueryService: u(function () {
        return k(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAGroupSettingsService: u(function () {
        return I(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAGroupStoreService: u(function () {
        return T(o("WAWebBackendRuntimeWebDi").run);
      }),
      WALidMappingService: u(function () {
        return D(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAMediaDownloadService: u(function () {
        return x(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAMediaUploadService: u(function () {
        return $(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAMessageDeleteService: u(function () {
        return P(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAMessageQueryService: u(function () {
        return N(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAMessageSendService: u(function () {
        return M(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAMessageStarService: u(function () {
        return w(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAMessageStoreService: u(function () {
        return A(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAPeerDataService: u(function () {
        return F(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAPollService: u(function () {
        return O(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAPresenceService: u(function () {
        return B(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAPrivacyService: u(function () {
        return W(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAProfilePictureService: u(function () {
        return q(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAProfileService: u(function () {
        return U(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAReactionService: u(function () {
        return V(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAReceiptService: u(function () {
        return H(o("WAWebBackendRuntimeWebDi").run);
      }),
      WARevokeService: u(function () {
        return G(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAScheduledMessageService: u(function () {
        return z(o("WAWebBackendRuntimeWebDi").run);
      }),
      WASpamService: u(function () {
        return j(o("WAWebBackendRuntimeWebDi").run);
      }),
      WAStatusUpdatesService: u(function () {
        return K(o("WAWebBackendRuntimeWebDi").run);
      }),
    };
    function s(t) {
      return e[t.id]();
    }
    function u(e) {
      var t = null;
      return function () {
        return (t == null && (t = e()), t);
      };
    }
    function c(e) {
      return {
        requestDeleteAddOns: function (n, r) {
          return e(o("WAWebAddonService").AddonService, function (e) {
            return e.requestDeleteAddOns(n, r);
          });
        },
        requestDeleteAddOnsFireAndForget: function (n, r) {
          return e(o("WAWebAddonService").AddonService, function (e) {
            return e.requestDeleteAddOnsFireAndForget(n, r);
          });
        },
        getHydratedAssociatedChildMessageModelsFromParentMsgs: function (n) {
          return e(o("WAWebAddonService").AddonService, function (e) {
            return e.getHydratedAssociatedChildMessageModelsFromParentMsgs(n);
          });
        },
      };
    }
    function d(e) {
      return {
        updateBlocklistDbJob: function (n, r) {
          return e(o("WAWebBlocklistService").BlocklistService, function (e) {
            return e.updateBlocklistDbJob(n, r);
          });
        },
      };
    }
    function m(e) {
      return {
        sendClear: function (n, r, a) {
          return e(o("WAWebChatDeleteService").ChatDeleteService, function (e) {
            return e.sendClear(n, r, a);
          });
        },
        sendConversationDelete: function (n) {
          return e(o("WAWebChatDeleteService").ChatDeleteService, function (e) {
            return e.sendConversationDelete(n);
          });
        },
      };
    }
    function p(e) {
      return {
        getNumConversationsPinned: function (n) {
          return e(o("WAWebChatPinService").ChatPinService, function (e) {
            return e.getNumConversationsPinned(n);
          });
        },
        getNumNewslettersPinned: function () {
          return e(o("WAWebChatPinService").ChatPinService, function (e) {
            return e.getNumNewslettersPinned();
          });
        },
        setPin: function (n) {
          return e(o("WAWebChatPinService").ChatPinService, function (e) {
            return e.setPin(n);
          });
        },
        unpinAllConversations: function (n) {
          return e(o("WAWebChatPinService").ChatPinService, function (e) {
            return e.unpinAllConversations(n);
          });
        },
      };
    }
    function _(e) {
      return {
        markConversationSeen: function (n, r) {
          return e(o("WAWebChatReadService").ChatReadService, function (e) {
            return e.markConversationSeen(n, r);
          });
        },
        markConversationUnseen: function (n) {
          return e(o("WAWebChatReadService").ChatReadService, function (e) {
            return e.markConversationUnseen(n);
          });
        },
        sendConversationUnseen: function (n, r) {
          return e(o("WAWebChatReadService").ChatReadService, function (e) {
            return e.sendConversationUnseen(n, r);
          });
        },
        sendConversationSeen: function (n) {
          return e(o("WAWebChatReadService").ChatReadService, function (e) {
            return e.sendConversationSeen(n);
          });
        },
        markEditedMsgsRead: function (n, r, a) {
          return e(o("WAWebChatReadService").ChatReadService, function (e) {
            return e.markEditedMsgsRead(n, r, a);
          });
        },
      };
    }
    function f(e) {
      return {
        sendConversationArchive: function (n, r, a) {
          return e(
            o("WAWebChatSettingsService").ChatSettingsService,
            function (e) {
              return e.sendConversationArchive(n, r, a);
            },
          );
        },
        sendConversationMute: function (n) {
          return e(
            o("WAWebChatSettingsService").ChatSettingsService,
            function (e) {
              return e.sendConversationMute(n);
            },
          );
        },
        setChatAsLocked: function (n, r) {
          return e(
            o("WAWebChatSettingsService").ChatSettingsService,
            function (e) {
              return e.setChatAsLocked(n, r);
            },
          );
        },
        setChatAsUnlocked: function (n, r) {
          return e(
            o("WAWebChatSettingsService").ChatSettingsService,
            function (e) {
              return e.setChatAsUnlocked(n, r);
            },
          );
        },
      };
    }
    function g(e) {
      return {
        sendChatStateComposing: function (n, r) {
          return e(o("WAWebChatStateService").ChatStateService, function (e) {
            return e.sendChatStateComposing(n, r);
          });
        },
        sendChatStatePaused: function (n) {
          return e(o("WAWebChatStateService").ChatStateService, function (e) {
            return e.sendChatStatePaused(n);
          });
        },
        sendChatStateRecording: function (n) {
          return e(o("WAWebChatStateService").ChatStateService, function (e) {
            return e.sendChatStateRecording(n);
          });
        },
      };
    }
    function h(e) {
      return {
        updateChatTable: function (n, r) {
          return e(o("WAWebChatStoreService").ChatStoreService, function (e) {
            return e.updateChatTable(n, r);
          });
        },
        deleteFromStorage: function (n) {
          return e(o("WAWebChatStoreService").ChatStoreService, function (e) {
            return e.deleteFromStorage(n);
          });
        },
        findExistingChat: function (n, r, a) {
          return e(o("WAWebChatStoreService").ChatStoreService, function (e) {
            return e.findExistingChat(n, r, a);
          });
        },
        findOrCreateLatestChat: function (n, r, a) {
          return e(o("WAWebChatStoreService").ChatStoreService, function (e) {
            return e.findOrCreateLatestChat(n, r, a);
          });
        },
        updateDraftMessageChat: function (n) {
          return e(o("WAWebChatStoreService").ChatStoreService, function (e) {
            return e.updateDraftMessageChat(n);
          });
        },
      };
    }
    function y(e) {
      return {
        getSubgroupSuggestions: function (n) {
          return e(o("WAWebCommunityService").CommunityService, function (e) {
            return e.getSubgroupSuggestions(n);
          });
        },
        queryAndUpdateSubgroupSuggestions: function (n, r) {
          return e(o("WAWebCommunityService").CommunityService, function (e) {
            return e.queryAndUpdateSubgroupSuggestions(n, r);
          });
        },
        joinSubgroup: function (n) {
          return e(o("WAWebCommunityService").CommunityService, function (e) {
            return e.joinSubgroup(n);
          });
        },
      };
    }
    function C(e) {
      return {
        queryPhoneExists: function (n, r) {
          return e(
            o("WAWebContactQueryService").ContactQueryService,
            function (e) {
              return e.queryPhoneExists(n, r);
            },
          );
        },
        queryPhoneExistsDeferred: function (n, r) {
          return e(
            o("WAWebContactQueryService").ContactQueryService,
            function (e) {
              return e.queryPhoneExistsDeferred(n, r);
            },
          );
        },
      };
    }
    function b(e) {
      return {
        updateContactTable: function (n, r) {
          return e(
            o("WAWebContactStoreService").ContactStoreService,
            function (e) {
              return e.updateContactTable(n, r);
            },
          );
        },
        createOrMerge: function (n, r) {
          return e(
            o("WAWebContactStoreService").ContactStoreService,
            function (e) {
              return e.createOrMerge(n, r);
            },
          );
        },
      };
    }
    function v(e) {
      return {
        setDisappearingMode: function (n) {
          return e(
            o("WAWebDisappearingModeService").DisappearingModeService,
            function (e) {
              return e.setDisappearingMode(n);
            },
          );
        },
        updateDisappearingModeForContact: function (n) {
          return e(
            o("WAWebDisappearingModeService").DisappearingModeService,
            function (e) {
              return e.updateDisappearingModeForContact(n);
            },
          );
        },
      };
    }
    function S(e) {
      return {
        joinGroupViaInvite: function (n, r, a) {
          return e(
            o("WAWebGroupInviteService").GroupInviteService,
            function (e) {
              return e.joinGroupViaInvite(n, r, a);
            },
          );
        },
        resetGroupInviteCode: function (n) {
          return e(
            o("WAWebGroupInviteService").GroupInviteService,
            function (e) {
              return e.resetGroupInviteCode(n);
            },
          );
        },
        queryGroupInviteV4: function (n) {
          return e(
            o("WAWebGroupInviteService").GroupInviteService,
            function (e) {
              return e.queryGroupInviteV4(n);
            },
          );
        },
        fetchMexGroupInviteCode: function (n) {
          return e(
            o("WAWebGroupInviteService").GroupInviteService,
            function (e) {
              return e.fetchMexGroupInviteCode(n);
            },
          );
        },
        fetchGroupMembershipFormForJoin: function (n, r) {
          return e(
            o("WAWebGroupInviteService").GroupInviteService,
            function (e) {
              return e.fetchGroupMembershipFormForJoin(n, r);
            },
          );
        },
        getGroupMembershipFormStoredRequest: function (n) {
          return e(
            o("WAWebGroupInviteService").GroupInviteService,
            function (e) {
              return e.getGroupMembershipFormStoredRequest(n);
            },
          );
        },
        deleteGroupMembershipFormStoredRequest: function (n, r) {
          return e(
            o("WAWebGroupInviteService").GroupInviteService,
            function (e) {
              return e.deleteGroupMembershipFormStoredRequest(n, r);
            },
          );
        },
        submitGroupMembershipFormJoin: function (n) {
          return e(
            o("WAWebGroupInviteService").GroupInviteService,
            function (e) {
              return e.submitGroupMembershipFormJoin(n);
            },
          );
        },
      };
    }
    function R(e) {
      return {
        createGroup: function (n, r, a) {
          return e(
            o("WAWebGroupLifecycleService").GroupLifecycleService,
            function (e) {
              return e.createGroup(n, r, a);
            },
          );
        },
        leaveGroup: function (n) {
          return e(
            o("WAWebGroupLifecycleService").GroupLifecycleService,
            function (e) {
              return e.leaveGroup(n);
            },
          );
        },
      };
    }
    function L(e) {
      return {
        getMembershipApprovalRequests: function (n) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.getMembershipApprovalRequests(n);
            },
          );
        },
        queryAndUpdateGroupMembershipApprovalRequests: function (n, r) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.queryAndUpdateGroupMembershipApprovalRequests(n, r);
            },
          );
        },
        fetchGroupMembershipApprovalRequestsSnapshot: function (n) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.fetchGroupMembershipApprovalRequestsSnapshot(n);
            },
          );
        },
        membershipApprovalRequestAction: function (n, r, a) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.membershipApprovalRequestAction(n, r, a);
            },
          );
        },
        cancelMembershipApprovalRequestJob: function (n, r) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.cancelMembershipApprovalRequestJob(n, r);
            },
          );
        },
        scheduleGroupMembershipFormAnswersRefetch: function (n, r) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.scheduleGroupMembershipFormAnswersRefetch(n, r);
            },
          );
        },
        decodeStoredGroupMembershipFormAnswers: function (n, r) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.decodeStoredGroupMembershipFormAnswers(n, r);
            },
          );
        },
        getGroupMembershipFormMemberAnswerIds: function (n) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.getGroupMembershipFormMemberAnswerIds(n);
            },
          );
        },
        loadGroupMembershipFormMemberAnswers: function (n, r) {
          return e(
            o("WAWebGroupMembershipRequestsService")
              .GroupMembershipRequestsService,
            function (e) {
              return e.loadGroupMembershipFormMemberAnswers(n, r);
            },
          );
        },
      };
    }
    function E(e) {
      return {
        addGroupParticipants: function (n, r, a) {
          return e(
            o("WAWebGroupParticipantsService").GroupParticipantsService,
            function (e) {
              return e.addGroupParticipants(n, r, a);
            },
          );
        },
        removeGroupParticipants: function (n, r, a) {
          return e(
            o("WAWebGroupParticipantsService").GroupParticipantsService,
            function (e) {
              return e.removeGroupParticipants(n, r, a);
            },
          );
        },
        promoteGroupParticipants: function (n, r, a) {
          return e(
            o("WAWebGroupParticipantsService").GroupParticipantsService,
            function (e) {
              return e.promoteGroupParticipants(n, r, a);
            },
          );
        },
        demoteGroupParticipants: function (n, r, a) {
          return e(
            o("WAWebGroupParticipantsService").GroupParticipantsService,
            function (e) {
              return e.demoteGroupParticipants(n, r, a);
            },
          );
        },
      };
    }
    function k(e) {
      return {
        sendQueryGroup: function (n, r) {
          return e(o("WAWebGroupQueryService").GroupQueryService, function (e) {
            return e.sendQueryGroup(n, r);
          });
        },
        sendQueryGroupInvite: function (n) {
          return e(o("WAWebGroupQueryService").GroupQueryService, function (e) {
            return e.sendQueryGroupInvite(n);
          });
        },
        queryAndUpdateGroupMetadataById: function (n) {
          return e(o("WAWebGroupQueryService").GroupQueryService, function (e) {
            return e.queryAndUpdateGroupMetadataById(n);
          });
        },
        tryQueryAndUpdateGroupMetadataById: function (n) {
          return e(o("WAWebGroupQueryService").GroupQueryService, function (e) {
            return e.tryQueryAndUpdateGroupMetadataById(n);
          });
        },
        getCommunityParticipants: function (n) {
          return e(o("WAWebGroupQueryService").GroupQueryService, function (e) {
            return e.getCommunityParticipants(n);
          });
        },
      };
    }
    function I(e) {
      return {
        setGroupSubject: function (n, r) {
          return e(
            o("WAWebGroupSettingsService").GroupSettingsService,
            function (e) {
              return e.setGroupSubject(n, r);
            },
          );
        },
        setGroupDescription: function (n) {
          return e(
            o("WAWebGroupSettingsService").GroupSettingsService,
            function (e) {
              return e.setGroupDescription(n);
            },
          );
        },
        setGroupProperty: function (n, r, a) {
          return e(
            o("WAWebGroupSettingsService").GroupSettingsService,
            function (e) {
              return e.setGroupProperty(n, r, a);
            },
          );
        },
        setEphemeralGroupProperty: function (n) {
          return e(
            o("WAWebGroupSettingsService").GroupSettingsService,
            function (e) {
              return e.setEphemeralGroupProperty(n);
            },
          );
        },
        mexUpdateGroupPropertyJob: function (n, r) {
          return e(
            o("WAWebGroupSettingsService").GroupSettingsService,
            function (e) {
              return e.mexUpdateGroupPropertyJob(n, r);
            },
          );
        },
        saveGroupMembershipForm: function (n, r) {
          return e(
            o("WAWebGroupSettingsService").GroupSettingsService,
            function (e) {
              return e.saveGroupMembershipForm(n, r);
            },
          );
        },
      };
    }
    function T(e) {
      return {
        bulkGetGroupMetadata: function (n) {
          return e(o("WAWebGroupStoreService").GroupStoreService, function (e) {
            return e.bulkGetGroupMetadata(n);
          });
        },
        getGroupMetadataJob: function (n) {
          return e(o("WAWebGroupStoreService").GroupStoreService, function (e) {
            return e.getGroupMetadataJob(n);
          });
        },
        getGroupParticipantJob: function (n) {
          return e(o("WAWebGroupStoreService").GroupStoreService, function (e) {
            return e.getGroupParticipantJob(n);
          });
        },
        updateGroupParticipantTableWithoutDeviceSyncJob: function (n) {
          return e(o("WAWebGroupStoreService").GroupStoreService, function (e) {
            return e.updateGroupParticipantTableWithoutDeviceSyncJob(n);
          });
        },
        getGroupHistoryParticipantMetadataForGroup: function (n) {
          return e(o("WAWebGroupStoreService").GroupStoreService, function (e) {
            return e.getGroupHistoryParticipantMetadataForGroup(n);
          });
        },
        removeUnjoinedSubgroupMetadataFromStorage: function (n) {
          return e(o("WAWebGroupStoreService").GroupStoreService, function (e) {
            return e.removeUnjoinedSubgroupMetadataFromStorage(n);
          });
        },
      };
    }
    function D(e) {
      return {
        createOrReplaceDisplayNamesAndLidPnMappingsInBatches: function (n, r) {
          return e(o("WAWebLidMappingService").LidMappingService, function (e) {
            return e.createOrReplaceDisplayNamesAndLidPnMappingsInBatches(n, r);
          });
        },
        processParsedGroupInfosForLidMappingAndUsernames: function (n) {
          return e(o("WAWebLidMappingService").LidMappingService, function (e) {
            return e.processParsedGroupInfosForLidMappingAndUsernames(n);
          });
        },
        setUsernamesJob: function (n) {
          return e(o("WAWebLidMappingService").LidMappingService, function (e) {
            return e.setUsernamesJob(n);
          });
        },
      };
    }
    function x(e) {
      return {
        downloadMmsThumbnail: function (n) {
          return e(
            o("WAWebMediaDownloadService").MediaDownloadService,
            function (e) {
              return e.downloadMmsThumbnail(n);
            },
          );
        },
      };
    }
    function $(e) {
      return {
        uploadMediaWithPrep: function (n, r) {
          return e(
            o("WAWebMediaUploadService").MediaUploadService,
            function (e) {
              return e.uploadMediaWithPrep(n, r);
            },
          );
        },
      };
    }
    function P(e) {
      return {
        sendDeleteMsgs: function (n, r, a) {
          return e(
            o("WAWebMessageDeleteService").MessageDeleteService,
            function (e) {
              return e.sendDeleteMsgs(n, r, a);
            },
          );
        },
      };
    }
    function N(e) {
      return {
        msgFindAfter: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgFindAfter(n);
            },
          );
        },
        msgFindBefore: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgFindBefore(n);
            },
          );
        },
        msgFindByDirection: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgFindByDirection(n);
            },
          );
        },
        msgFindSearch: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgFindSearch(n);
            },
          );
        },
        msgFindMedia: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgFindMedia(n);
            },
          );
        },
        msgFindStarred: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgFindStarred(n);
            },
          );
        },
        msgCountStarred: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgCountStarred(n);
            },
          );
        },
        msgFindCallLog: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgFindCallLog(n);
            },
          );
        },
        msgFindEvents: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.msgFindEvents(n);
            },
          );
        },
        getAllDocsMessages: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.getAllDocsMessages(n);
            },
          );
        },
        getVoipOngoingCallLogMessages: function () {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.getVoipOngoingCallLogMessages();
            },
          );
        },
        queryMsgInfo: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.queryMsgInfo(n);
            },
          );
        },
        queryMsgInfos: function (n) {
          return e(
            o("WAWebMessageQueryService").MessageQueryService,
            function (e) {
              return e.queryMsgInfos(n);
            },
          );
        },
      };
    }
    function M(e) {
      return {
        storeAndSend: function (n, r, a, i) {
          return e(
            o("WAWebMessageSendService").MessageSendService,
            function (e) {
              return e.storeAndSend(n, r, a, i);
            },
          );
        },
        prepareChatForMessageSending: function (n, r) {
          return e(
            o("WAWebMessageSendService").MessageSendService,
            function (e) {
              return e.prepareChatForMessageSending(n, r);
            },
          );
        },
        sendMsgRecord: function (n) {
          return e(
            o("WAWebMessageSendService").MessageSendService,
            function (e) {
              return e.sendMsgRecord(n);
            },
          );
        },
        sendAddonRecord: function (n) {
          return e(
            o("WAWebMessageSendService").MessageSendService,
            function (e) {
              return e.sendAddonRecord(n);
            },
          );
        },
        resendLatestEdit: function (n) {
          return e(
            o("WAWebMessageSendService").MessageSendService,
            function (e) {
              return e.resendLatestEdit(n);
            },
          );
        },
      };
    }
    function w(e) {
      return {
        sendStarMsgs: function (n, r, a) {
          return e(
            o("WAWebMessageStarService").MessageStarService,
            function (e) {
              return e.sendStarMsgs(n, r, a);
            },
          );
        },
        sendUnstarAll: function (n, r) {
          return e(
            o("WAWebMessageStarService").MessageStarService,
            function (e) {
              return e.sendUnstarAll(n, r);
            },
          );
        },
      };
    }
    function A(e) {
      return {
        storeMessages: function (n, r, a) {
          return e(
            o("WAWebMessageStoreService").MessageStoreService,
            function (e) {
              return e.storeMessages(n, r, a);
            },
          );
        },
        persistThreadMetadata: function (n) {
          return e(
            o("WAWebMessageStoreService").MessageStoreService,
            function (e) {
              return e.persistThreadMetadata(n);
            },
          );
        },
        processRevokes: function (n) {
          return e(
            o("WAWebMessageStoreService").MessageStoreService,
            function (e) {
              return e.processRevokes(n);
            },
          );
        },
        deleteAddOns: function (n, r) {
          return e(
            o("WAWebMessageStoreService").MessageStoreService,
            function (e) {
              return e.deleteAddOns(n, r);
            },
          );
        },
        updateMessageTable: function (n, r) {
          return e(
            o("WAWebMessageStoreService").MessageStoreService,
            function (e) {
              return e.updateMessageTable(n, r);
            },
          );
        },
        getMsgsByMsgKey: function (n, r) {
          return e(
            o("WAWebMessageStoreService").MessageStoreService,
            function (e) {
              return e.getMsgsByMsgKey(n, r);
            },
          );
        },
        removeStatusMessage: function (n) {
          return e(
            o("WAWebMessageStoreService").MessageStoreService,
            function (e) {
              return e.removeStatusMessage(n);
            },
          );
        },
        removeExpiredMessagesFromHistory: function (n) {
          return e(
            o("WAWebMessageStoreService").MessageStoreService,
            function (e) {
              return e.removeExpiredMessagesFromHistory(n);
            },
          );
        },
      };
    }
    function F(e) {
      return {
        sendPeerDataOperationRequest: function (n, r, a) {
          return e(o("WAWebPeerDataService").PeerDataService, function (e) {
            return e.sendPeerDataOperationRequest(n, r, a);
          });
        },
      };
    }
    function O(e) {
      return {
        restoreLastSuccessfulVote: function (n) {
          return e(o("WAWebPollService").PollService, function (e) {
            return e.restoreLastSuccessfulVote(n);
          });
        },
      };
    }
    function B(e) {
      return {
        setPresenceAvailable: function () {
          return e(o("WAWebPresenceService").PresenceService, function (e) {
            return e.setPresenceAvailable();
          });
        },
        setPresenceUnavailable: function () {
          return e(o("WAWebPresenceService").PresenceService, function (e) {
            return e.setPresenceUnavailable();
          });
        },
        subscribeGroupPresence: function (n) {
          return e(o("WAWebPresenceService").PresenceService, function (e) {
            return e.subscribeGroupPresence(n);
          });
        },
        subscribeUserPresence: function (n) {
          return e(o("WAWebPresenceService").PresenceService, function (e) {
            return e.subscribeUserPresence(n);
          });
        },
      };
    }
    function W(e) {
      return {
        queryDisallowedLists: function () {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.queryDisallowedLists();
          });
        },
        updatePrivacySettings: function () {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.updatePrivacySettings();
          });
        },
        queryPrivacyDisallowedList: function (n) {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.queryPrivacyDisallowedList(n);
          });
        },
        setPrivacy: function (n) {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.setPrivacy(n);
          });
        },
        isPhoneNumberSharingSettingsAvailable: function () {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.isPhoneNumberSharingSettingsAvailable();
          });
        },
        loadPhoneNumberSharingSettings: function () {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.loadPhoneNumberSharingSettings();
          });
        },
        readPhoneNumberSharingSettingsSnapshot: function () {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.readPhoneNumberSharingSettingsSnapshot();
          });
        },
        updatePhoneNumberSharingSetting: function (n) {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.updatePhoneNumberSharingSetting(n);
          });
        },
        readPhoneNumberSharingList: function (n) {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.readPhoneNumberSharingList(n);
          });
        },
        updatePhoneNumberSharingList: function (n, r, a) {
          return e(o("WAWebPrivacyService").PrivacyService, function (e) {
            return e.updatePhoneNumberSharingList(n, r, a);
          });
        },
      };
    }
    function q(e) {
      return {
        requestProfilePicFromServer: function (n) {
          return e(
            o("WAWebProfilePictureService").ProfilePictureService,
            function (e) {
              return e.requestProfilePicFromServer(n);
            },
          );
        },
        sendSetPicture: function (n, r, a) {
          return e(
            o("WAWebProfilePictureService").ProfilePictureService,
            function (e) {
              return e.sendSetPicture(n, r, a);
            },
          );
        },
        requestDeletePicture: function (n) {
          return e(
            o("WAWebProfilePictureService").ProfilePictureService,
            function (e) {
              return e.requestDeletePicture(n);
            },
          );
        },
      };
    }
    function U(e) {
      return {
        setPushName: function (n) {
          return e(o("WAWebProfileService").ProfileService, function (e) {
            return e.setPushName(n);
          });
        },
      };
    }
    function V(e) {
      return {
        getReactions: function (n) {
          return e(o("WAWebReactionService").ReactionService, function (e) {
            return e.getReactions(n);
          });
        },
        sendReactionToMsg: function (n, r) {
          return e(o("WAWebReactionService").ReactionService, function (e) {
            return e.sendReactionToMsg(n, r);
          });
        },
      };
    }
    function H(e) {
      return {
        handlePlaceholderMsgsSeen: function (n, r) {
          return e(o("WAWebReceiptService").ReceiptService, function (e) {
            return e.handlePlaceholderMsgsSeen(n, r);
          });
        },
      };
    }
    function G(e) {
      return {
        processSentRevoke: function (n) {
          return e(o("WAWebRevokeService").RevokeService, function (e) {
            return e.processSentRevoke(n);
          });
        },
      };
    }
    function z(e) {
      return {
        getScheduledMessageCount: function (n, r) {
          return e(
            o("WAWebScheduledMessageService").ScheduledMessageService,
            function (e) {
              return e.getScheduledMessageCount(n, r);
            },
          );
        },
        finishScheduledMessageDeletion: function (n, r) {
          return e(
            o("WAWebScheduledMessageService").ScheduledMessageService,
            function (e) {
              return e.finishScheduledMessageDeletion(n, r);
            },
          );
        },
      };
    }
    function j(e) {
      return {
        sendNotSpam: function (n, r) {
          return e(o("WAWebSpamService").SpamService, function (e) {
            return e.sendNotSpam(n, r);
          });
        },
        sendAcknowledgeGroupRPC: function (n, r) {
          return e(o("WAWebSpamService").SpamService, function (e) {
            return e.sendAcknowledgeGroupRPC(n, r);
          });
        },
      };
    }
    function K(e) {
      return {
        queryStatusAll: function () {
          return e(
            o("WAWebStatusUpdatesService").StatusUpdatesService,
            function (e) {
              return e.queryStatusAll();
            },
          );
        },
        sendReadStatus: function (n, r, a) {
          return e(
            o("WAWebStatusUpdatesService").StatusUpdatesService,
            function (e) {
              return e.sendReadStatus(n, r, a);
            },
          );
        },
      };
    }
    l.client = s;
  },
  98,
);
