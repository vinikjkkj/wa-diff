__d(
  "WAWebBusinessBroadcastUserJourneyLogger",
  [
    "WAWebBBAudienceLogs",
    "WAWebBBBroadcastCreationLogs",
    "WAWebBBContactImportLogs",
    "WAWebBBEntryPointLogs",
    "WAWebBBGenAILogs",
    "WAWebBBHomeLogs",
    "WAWebBBInfoDrawerLogs",
    "WAWebBBNuxLogs",
    "WAWebBBPaymentLogs",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBusinessBroadcastsGatingUtils",
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumSmbFeatureNameEnum",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
        function e() {
          this.$1 = function (e) {
            var t,
              n =
                o(
                  "WAWebBusinessBroadcastsGatingUtils",
                ).isBizBroadcastProEnabled() &&
                !o(
                  "WAWebBizBroadcastProOnboardingStatus",
                ).isBizBroadcastProNuxOnboardingStatusResolved(),
              r =
                (t = e.bbTier) != null
                  ? t
                  : n
                    ? null
                    : o(
                        "WAWebBizBroadcastProOnboardingStatus",
                      ).getBizBroadcastProductTier();
            o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.log({
              bbTier: r,
              entryPoint: e.entryPoint,
              entryPointDetails: e.entryPointDetails,
              extraAttributes: e.extraAttributes,
              featureName: o("WAWebWamEnumSmbFeatureNameEnum")
                .SMB_FEATURE_NAME_ENUM.BUSINESS_BROADCAST,
              stickyEntryPoint: e.stickyEntryPoint,
              surface: e.surface,
              userActionTarget: e.userActionTarget,
              userActionType: e.action,
            });
          };
        }
        var t = e.prototype;
        return (
          (t.setDeeplinkAttribution = function (t, n) {
            (o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.setEntryPoint(
              t,
              o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                .BUSINESS_BROADCAST,
            ),
              n != null &&
                n !== "" &&
                o(
                  "WAWebSMBUserJourneyLogger",
                ).SMBUserJourneyLogger.setEntryPointDetails(
                  n,
                  o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                    .BUSINESS_BROADCAST,
                ));
          }),
          (t.getEntryPoint = function () {
            return o(
              "WAWebSMBUserJourneyLogger",
            ).SMBUserJourneyLogger.getEntryPoint(
              o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                .BUSINESS_BROADCAST,
            );
          }),
          (t.qpBannerViewed = function (t, n, r) {
            o("WAWebBBEntryPointLogs").qpBannerViewed(this.$1, t, n, r);
          }),
          (t.qpBannerDismissed = function (t, n, r) {
            o("WAWebBBEntryPointLogs").qpBannerDismissed(this.$1, t, n, r);
          }),
          (t.chatOverflowMenuEntryPointViewed = function () {
            o("WAWebBBEntryPointLogs").chatOverflowMenuEntryPointViewed(
              this.$1,
            );
          }),
          (t.chatOverflowMenuEntryPointClicked = function () {
            o("WAWebBBEntryPointLogs").chatOverflowMenuEntryPointClicked(
              this.$1,
            );
          }),
          (t.toolsEntryPointViewed = function () {
            o("WAWebBBEntryPointLogs").toolsEntryPointViewed(this.$1);
          }),
          (t.toolsEntryPointClicked = function () {
            o("WAWebBBEntryPointLogs").toolsEntryPointClicked(this.$1);
          }),
          (t.newChatEntryPointViewed = function () {
            o("WAWebBBEntryPointLogs").newChatEntryPointViewed(this.$1);
          }),
          (t.newChatEntryPointClicked = function () {
            o("WAWebBBEntryPointLogs").newChatEntryPointClicked(this.$1);
          }),
          (t.navBarEntryPointViewed = function () {
            o("WAWebBBEntryPointLogs").navBarEntryPointViewed(this.$1);
          }),
          (t.navBarEntryPointClicked = function () {
            o("WAWebBBEntryPointLogs").navBarEntryPointClicked(this.$1);
          }),
          (t.sendMsgMultiModalViewed = function (t) {
            o("WAWebBBEntryPointLogs").sendMsgMultiModalViewed(this.$1, t);
          }),
          (t.sendMsgMultiModalConfirmed = function (t) {
            o("WAWebBBEntryPointLogs").sendMsgMultiModalConfirmed(this.$1, t);
          }),
          (t.bbThreadSystemMessageCtaClicked = function () {
            o("WAWebBBEntryPointLogs").bbThreadSystemMessageCtaClicked(this.$1);
          }),
          (t.bbHomePageViewed = function (t) {
            o("WAWebBBHomeLogs").bbHomePageViewed(this.$1, t);
          }),
          (t.createAudienceButtonClicked = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").createAudienceButtonClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.importAudienceButtonClicked = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").importAudienceButtonClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.newBusinessBroadcastAudienceListItemClicked = function (t, n) {
            o("WAWebBBHomeLogs").newBusinessBroadcastAudienceListItemClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.newChatFlowAudienceListItemClicked = function (t) {
            o("WAWebBBHomeLogs").newChatFlowAudienceListItemClicked(this.$1, t);
          }),
          (t.homeLearnMoreClicked = function (t) {
            o("WAWebBBHomeLogs").homeLearnMoreClicked(this.$1, t);
          }),
          (t.homeNewAudienceDropdownClicked = function (t) {
            o("WAWebBBHomeLogs").homeNewAudienceDropdownClicked(this.$1, t);
          }),
          (t.homeOverflowMenuClicked = function (t) {
            o("WAWebBBHomeLogs").homeOverflowMenuClicked(this.$1, t);
          }),
          (t.downloadSubscribedRecipientsClicked = function (t) {
            o("WAWebBBHomeLogs").downloadSubscribedRecipientsClicked(
              this.$1,
              t,
            );
          }),
          (t.removeRecipientsFromDataSharingClicked = function (t) {
            o("WAWebBBHomeLogs").removeRecipientsFromDataSharingClicked(
              this.$1,
              t,
            );
          }),
          (t.dataSharingClicked = function (t) {
            o("WAWebBBHomeLogs").dataSharingClicked(this.$1, t);
          }),
          (t.connectBannerViewed = function (t, n) {
            o("WAWebBBHomeLogs").connectBannerViewed(this.$1, t, n);
          }),
          (t.advancedToolsToggleClicked = function (t, n, r, a) {
            o("WAWebBBHomeLogs").advancedToolsToggleClicked(
              this.$1,
              t,
              n,
              r,
              a,
            );
          }),
          (t.homeAudiencesTabClicked = function (t) {
            o("WAWebBBHomeLogs").homeAudiencesTabClicked(this.$1, t);
          }),
          (t.homeBroadcastsTabClicked = function (t) {
            o("WAWebBBHomeLogs").homeBroadcastsTabClicked(this.$1, t);
          }),
          (t.accountPerformanceViewed = function (t) {
            o("WAWebBBHomeLogs").accountPerformanceViewed(this.$1, t);
          }),
          (t.accountPerformanceWindowChanged = function (t, n) {
            o("WAWebBBHomeLogs").accountPerformanceWindowChanged(this.$1, t, n);
          }),
          (t.eligibilityCheckResult = function (t, n, r) {
            o("WAWebBBHomeLogs").eligibilityCheckResult(this.$1, t, n, r);
          }),
          (t.suggestedAudienceCardsViewed = function (t, n, r) {
            o("WAWebBBHomeLogs").suggestedAudienceCardsViewed(this.$1, t, n, r);
          }),
          (t.forYouSuggestionViewed = function (t, n) {
            o("WAWebBBHomeLogs").forYouSuggestionViewed(this.$1, t, n);
          }),
          (t.forYouCronExecuted = function (t) {
            o("WAWebBBHomeLogs").forYouCronExecuted(this.$1, t);
          }),
          (t.reuseBroadcastClicked = function (t, n) {
            o("WAWebBBHomeLogs").reuseBroadcastClicked(this.$1, t, n);
          }),
          (t.audienceSendBroadcastClicked = function (t, n) {
            o("WAWebBBHomeLogs").audienceSendBroadcastClicked(this.$1, t, n);
          }),
          (t.forYouSuggestionDismissed = function (t, n) {
            o("WAWebBBHomeLogs").forYouSuggestionDismissed(this.$1, t, n);
          }),
          (t.forYouCustomizeClicked = function (t, n, r) {
            o("WAWebBBHomeLogs").forYouCustomizeClicked(this.$1, t, n, r);
          }),
          (t.getEntryPointDetails = function () {
            return o(
              "WAWebSMBUserJourneyLogger",
            ).SMBUserJourneyLogger.getEntryPointDetails(
              o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                .BUSINESS_BROADCAST,
            );
          }),
          (t.setEntryPointDetails = function (t) {
            o(
              "WAWebSMBUserJourneyLogger",
            ).SMBUserJourneyLogger.setEntryPointDetails(
              t,
              o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                .BUSINESS_BROADCAST,
            );
          }),
          (t.dropEntryPointDetails = function (t) {
            var e = this.getEntryPoint(),
              n = this.getEntryPointDetails();
            e != null &&
              n != null &&
              t.includes(n) &&
              o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.setEntryPoint(
                e,
                o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                  .BUSINESS_BROADCAST,
              );
          }),
          (t.chatListContextMenuOpened = function (t) {
            o("WAWebBBHomeLogs").chatListContextMenuOpened(this.$1, t);
          }),
          (t.messageContextMenuOpened = function () {
            o("WAWebBBHomeLogs").messageContextMenuOpened(this.$1);
          }),
          (t.conversationHeaderMenuOpened = function (t) {
            o("WAWebBBHomeLogs").conversationHeaderMenuOpened(this.$1, t);
          }),
          (t.broadcastChatListItemViewed = function (t, n, r, a, i) {
            o("WAWebBBHomeLogs").broadcastChatListItemViewed({
              broadcastChatCount: n,
              hasBroadcastWithNonZeroRecipients: a,
              hasBroadcastWithZeroRecipients: r,
              isBroadcastInChatList: t,
              log: this.$1,
              primarySupportsBusinessBroadcast: i,
            });
          }),
          (t.broadcastThreadViewed = function (t) {
            o("WAWebBBHomeLogs").broadcastThreadViewed(this.$1, t);
          }),
          (t.tosReviewBannerViewed = function () {
            o("WAWebBBHomeLogs").tosReviewBannerViewed(this.$1);
          }),
          (t.tosReviewBannerClicked = function () {
            o("WAWebBBHomeLogs").tosReviewBannerClicked(this.$1);
          }),
          (t.proChatBannerViewed = function () {
            o("WAWebBBHomeLogs").proChatBannerViewed(this.$1);
          }),
          (t.proChatBannerDismissed = function () {
            o("WAWebBBHomeLogs").proChatBannerDismissed(this.$1);
          }),
          (t.proChatBannerLearnMoreClicked = function () {
            o("WAWebBBHomeLogs").proChatBannerLearnMoreClicked(this.$1);
          }),
          (t.broadcastItemOverflowClicked = function (t) {
            o("WAWebBBHomeLogs").broadcastItemOverflowClicked(this.$1, t);
          }),
          (t.suggestedAudienceCardClicked = function (t, n, r, a) {
            o("WAWebBBHomeLogs").suggestedAudienceCardClicked(
              this.$1,
              t,
              n,
              r,
              a,
            );
          }),
          (t.suggestedAudienceCardError = function (t, n, r, a) {
            o("WAWebBBHomeLogs").suggestedAudienceCardError(
              this.$1,
              t,
              n,
              r,
              a,
            );
          }),
          (t.createAudienceViewed = function (t, n) {
            o("WAWebBBAudienceLogs").createAudienceViewed(this.$1, t, n);
          }),
          (t.createAudienceContactCheckboxClicked = function (t, n) {
            o("WAWebBBAudienceLogs").createAudienceContactCheckboxClicked({
              entryPoint: n,
              log: this.$1,
              totalSelectedCount: t,
            });
          }),
          (t.createAudienceBackClicked = function (t) {
            o("WAWebBBAudienceLogs").createAudienceBackClicked(this.$1, t);
          }),
          (t.createAudienceSaveClicked = function (t, n, r, a, i, l) {
            o("WAWebBBAudienceLogs").createAudienceSaveClicked(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (t.proAudienceFloorChecked = function (t, n, r, a) {
            o("WAWebBBAudienceLogs").proAudienceFloorChecked({
              entryPoint: t,
              floorMinimum: a,
              log: this.$1,
              recipientCount: r,
              validationSucceeded: n,
            });
          }),
          (t.proAudienceBelowFloorBannerViewed = function (t, n, r) {
            o("WAWebBBAudienceLogs").proAudienceBelowFloorBannerViewed({
              entryPoint: t,
              floorMinimum: r,
              log: this.$1,
              recipientCount: n,
            });
          }),
          (t.coreAudienceDuplicateCheck = function (t, n, r) {
            o("WAWebBBAudienceLogs").coreAudienceDuplicateCheck(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.createAudienceSaveResult = function (t, n, r, a, i, l) {
            o("WAWebBBAudienceLogs").createAudienceSaveResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (t.importAudienceSaveResult = function (t, n, r, a, i) {
            o("WAWebBBAudienceLogs").importAudienceSaveResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
            );
          }),
          (t.attachmentsImageVideoDropdownClicked = function (t) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).attachmentsImageVideoDropdownClicked(this.$1, t);
          }),
          (t.attachmentsCameraDropdownClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").attachmentsCameraDropdownClicked(
              this.$1,
              t,
            );
          }),
          (t.attachmentsCatalogDropdownClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").attachmentsCatalogDropdownClicked(
              this.$1,
              t,
            );
          }),
          (t.attachmentsDocumentDropdownClicked = function (t) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).attachmentsDocumentDropdownClicked(this.$1, t);
          }),
          (t.addAttachmentButtonClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").addAttachmentButtonClicked(
              this.$1,
              t,
            );
          }),
          (t.attachmentFileSelected = function (t) {
            o("WAWebBBBroadcastCreationLogs").attachmentFileSelected(
              this.$1,
              t,
            );
          }),
          (t.catalogAttachmentSelected = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").catalogAttachmentSelected(
              this.$1,
              t,
              n,
            );
          }),
          (t.attachmentPreviewSaveButtonClicked = function (t) {
            var e = t.entryPoint,
              n = t.fileExt,
              r = t.fileSize;
            o(
              "WAWebBBBroadcastCreationLogs",
            ).attachmentPreviewSaveButtonClicked({
              entryPoint: e,
              fileExt: n,
              fileSize: r,
              log: this.$1,
            });
          }),
          (t.attachmentPreviewButtonClicked = function (t) {
            var e = t.entryPoint,
              n = t.fileExt,
              r = t.fileSize,
              a = t.userActionTarget;
            o("WAWebBBBroadcastCreationLogs").attachmentPreviewButtonClicked({
              entryPoint: e,
              fileExt: n,
              fileSize: r,
              log: this.$1,
              userActionTarget: a,
            });
          }),
          (t.attachmentRemoveButtonClicked = function (t, n, r, a) {
            o("WAWebBBBroadcastCreationLogs").attachmentRemoveButtonClicked(
              this.$1,
              t,
              n,
              r,
              a,
            );
          }),
          (t.attachmentUpload = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").attachmentUpload(this.$1, t, n);
          }),
          (t.attachmentSectionErrorRender = function (t) {
            o("WAWebBBBroadcastCreationLogs").attachmentSectionErrorRender(
              this.$1,
              t,
            );
          }),
          (t.documentPreviewMessageBubbleErrorRender = function () {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).documentPreviewMessageBubbleErrorRender(this.$1);
          }),
          (t.addAudienceButtonClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").addAudienceButtonClicked(
              this.$1,
              t,
            );
          }),
          (t.addCTAButtonClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").addCTAButtonClicked(this.$1, t);
          }),
          (t.createFromMediaClicked = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").createFromMediaClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.createFromGalleryClicked = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").createFromGalleryClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.createBroadcastViewed = function (t, n, r) {
            o("WAWebBBBroadcastCreationLogs").createBroadcastViewed(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.proMaxBidValidated = function (t, n, r) {
            o("WAWebBBBroadcastCreationLogs").proMaxBidValidated(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.proCampaignBudgetValidated = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").proCampaignBudgetValidated(
              this.$1,
              t,
              n,
            );
          }),
          (t.proSendButtonViewed = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").proSendButtonViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.proSendClicked = function (t, n, r, a, i, l) {
            o("WAWebBBBroadcastCreationLogs").proSendClicked(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (t.proSendResult = function (t, n, r, a, i, l, s, u, c, d) {
            o("WAWebBBBroadcastCreationLogs").proSendResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
              s,
              u,
              c,
              d,
            );
          }),
          (t.sendBroadcastResult = function (
            t,
            n,
            r,
            a,
            i,
            l,
            s,
            u,
            c,
            d,
            m,
            p,
            _,
          ) {
            o("WAWebBBBroadcastCreationLogs").sendBroadcastResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
              s,
              u,
              c,
              d,
              m,
              p,
              "campaign_creation",
              _,
            );
          }),
          (t.campaignCreationResult = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").campaignCreationResult(
              this.$1,
              t,
              n,
            );
          }),
          (t.sendBroadcastDeliveryResult = function (t, n, r, a, i, l) {
            o("WAWebBBBroadcastCreationLogs").sendBroadcastDeliveryResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (t.sendBroadcastPostSendError = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").sendBroadcastPostSendError(
              this.$1,
              t,
              n,
            );
          }),
          (t.sendCampaignAck = function (t) {
            o("WAWebBBBroadcastCreationLogs").sendCampaignAck(this.$1, t);
          }),
          (t.createBroadcastChooseAudienceClicked = function (t, n) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).createBroadcastChooseAudienceClicked(this.$1, t, n);
          }),
          (t.createBroadcastAudienceMenuViewed = function (t, n, r, a) {
            (r === void 0 && (r = !1),
              o(
                "WAWebBBBroadcastCreationLogs",
              ).createBroadcastAudienceMenuViewed(this.$1, t, n, r, a));
          }),
          (t.createBroadcastAudienceMenuExistingAudiencesClicked = function (
            t,
          ) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).createBroadcastAudienceMenuExistingAudiencesClicked(this.$1, t);
          }),
          (t.createBroadcastBackClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").createBroadcastBackClicked(
              this.$1,
              t,
            );
          }),
          (t.createBroadcastExitConfirmationDismissed = function (t) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).createBroadcastExitConfirmationDismissed(this.$1, t);
          }),
          (t.createBroadcastExitConfirmationConfirmed = function (t) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).createBroadcastExitConfirmationConfirmed(this.$1, t);
          }),
          (t.existingAudiencesModalViewed = function (t) {
            o("WAWebBBBroadcastCreationLogs").existingAudiencesModalViewed(
              this.$1,
              t,
            );
          }),
          (t.existingAudiencesModalSaved = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").existingAudiencesModalSaved(
              this.$1,
              t,
              n,
            );
          }),
          (t.afterPartyViewed = function (t) {
            o("WAWebBBBroadcastCreationLogs").afterPartyViewed(this.$1, t);
          }),
          (t.afterPartySendToMoreClicked = function () {
            o("WAWebBBBroadcastCreationLogs").afterPartySendToMoreClicked(
              this.$1,
            );
          }),
          (t.afterPartyDismissed = function () {
            o("WAWebBBBroadcastCreationLogs").afterPartyDismissed(this.$1);
          }),
          (t.createBroadcastSendClicked = function (
            t,
            n,
            r,
            a,
            i,
            l,
            s,
            u,
            c,
            d,
          ) {
            o("WAWebBBBroadcastCreationLogs").createBroadcastSendClicked(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
              s,
              u,
              c,
              d,
            );
          }),
          (t.sendBroadcastButtonViewed = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").sendBroadcastButtonViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.importAudienceViewed = function (t) {
            o("WAWebBBContactImportLogs").importAudienceViewed(this.$1, t);
          }),
          (t.importAudienceClicked = function (t) {
            o("WAWebBBContactImportLogs").importAudienceClicked(this.$1, t);
          }),
          (t.contactImportPromptViewed = function (t, n) {
            o("WAWebBBContactImportLogs").contactImportPromptViewed({
              entryPoint: n,
              extraAttributes: t,
              log: this.$1,
            });
          }),
          (t.templateSaveClicked = function (t) {
            o("WAWebBBContactImportLogs").templateSaveClicked(this.$1, t);
          }),
          (t.contactImportCancelClicked = function (t, n) {
            o("WAWebBBContactImportLogs").contactImportCancelClicked({
              entryPoint: t,
              extraAttributes: n,
              log: this.$1,
            });
          }),
          (t.fileUploadClicked = function (t) {
            o("WAWebBBContactImportLogs").fileUploadClicked(this.$1, t);
          }),
          (t.fileOpenClicked = function (t) {
            o("WAWebBBContactImportLogs").fileOpenClicked(this.$1, t);
          }),
          (t.importAudienceProcessingStarted = function (t, n) {
            o("WAWebBBContactImportLogs").importAudienceProcessingStarted(
              this.$1,
              t,
              n,
            );
          }),
          (t.importAudienceProcessingResult = function (t, n) {
            o("WAWebBBContactImportLogs").importAudienceProcessingResult(
              this.$1,
              t,
              n,
            );
          }),
          (t.importedContactWizardViewed = function (t, n) {
            o("WAWebBBContactImportLogs").importedContactWizardViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.contactDeleteClicked = function (t) {
            o("WAWebBBContactImportLogs").contactDeleteClicked(this.$1, t);
          }),
          (t.errorContactDeleteClicked = function (t) {
            o("WAWebBBContactImportLogs").errorContactDeleteClicked(this.$1, t);
          }),
          (t.allErrorContactsDeleteClicked = function (t) {
            o("WAWebBBContactImportLogs").allErrorContactsDeleteClicked(
              this.$1,
              t,
            );
          }),
          (t.errorContactEditClicked = function (t) {
            o("WAWebBBContactImportLogs").errorContactEditClicked(this.$1, t);
          }),
          (t.importedContactListNameEntered = function (t) {
            o("WAWebBBContactImportLogs").importedContactListNameEntered(
              this.$1,
              t,
            );
          }),
          (t.importedContactsSaveClicked = function (t, n) {
            o("WAWebBBContactImportLogs").importedContactsSaveClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.importedContactWizardCancelClicked = function (t, n) {
            o("WAWebBBContactImportLogs").importedContactWizardCancelClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.editContactViewed = function (t) {
            o("WAWebBBContactImportLogs").editContactViewed(this.$1, t);
          }),
          (t.contactNameEntered = function (t) {
            o("WAWebBBContactImportLogs").contactNameEntered(this.$1, t);
          }),
          (t.phoneNumberEntered = function (t) {
            o("WAWebBBContactImportLogs").phoneNumberEntered(this.$1, t);
          }),
          (t.editContactConfirmClicked = function (t) {
            o("WAWebBBContactImportLogs").editContactConfirmClicked(this.$1, t);
          }),
          (t.editContactCancelClicked = function (t) {
            o("WAWebBBContactImportLogs").editContactCancelClicked(this.$1, t);
          }),
          (t.contactImportSuccessViewed = function (t, n) {
            o("WAWebBBContactImportLogs").contactImportSuccessViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.contactImportSuccessCancelClicked = function (t) {
            o("WAWebBBContactImportLogs").contactImportSuccessCancelClicked(
              this.$1,
              t,
            );
          }),
          (t.confirmDeleteAllErrorContactViewed = function (t) {
            o("WAWebBBContactImportLogs").confirmDeleteAllErrorContactViewed(
              this.$1,
              t,
            );
          }),
          (t.deleteAllErrorContactsConfirmClicked = function (t) {
            o("WAWebBBContactImportLogs").deleteAllErrorContactsConfirmClicked(
              this.$1,
              t,
            );
          }),
          (t.deleteAllErrorContactsCancelClicked = function (t) {
            o("WAWebBBContactImportLogs").deleteAllErrorContactsCancelClicked(
              this.$1,
              t,
            );
          }),
          (t.reviewFileErrorsPromptViewed = function (t, n) {
            o("WAWebBBContactImportLogs").reviewFileErrorsPromptViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.reviewFileErrorsPromptTemplateSaveClicked = function (t, n) {
            o(
              "WAWebBBContactImportLogs",
            ).reviewFileErrorsPromptTemplateSaveClicked(this.$1, t, n);
          }),
          (t.reviewFileErrorsPromptCancelClicked = function (t, n) {
            o("WAWebBBContactImportLogs").reviewFileErrorsPromptCancelClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.reviewFileErrorsPromptContinueClicked = function (t, n) {
            o("WAWebBBContactImportLogs").reviewFileErrorsPromptContinueClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.saveImportedContactViewed = function (t, n) {
            o("WAWebBBContactImportLogs").saveImportedContactViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.saveImportedContactClosed = function (t, n) {
            o("WAWebBBContactImportLogs").saveImportedContactClosed(
              this.$1,
              t,
              n,
            );
          }),
          (t.importAudienceSuccess = function (t, n, r, a) {
            o("WAWebBBContactImportLogs").importAudienceSuccess(
              this.$1,
              t,
              n,
              r,
              a,
            );
          }),
          (t.importAudienceError = function (t, n) {
            o("WAWebBBContactImportLogs").importAudienceError(this.$1, t, n);
          }),
          (t.audienceInfoButtonClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").audienceInfoButtonClicked({
              audienceId: r,
              entryPoint: t,
              log: this.$1,
              surface: n,
            });
          }),
          (t.starMessageButtonClicked = function (t, n, r, a) {
            o("WAWebBBInfoDrawerLogs").starMessageButtonClicked(
              this.$1,
              t,
              n,
              r,
              a,
            );
          }),
          (t.broadcastInfoDrawerOpened = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").broadcastInfoDrawerOpened(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.broadcastInfoDrawerViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").broadcastInfoDrawerViewed(this.$1, t, n);
          }),
          (t.performanceExplainedClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").performanceExplainedClicked(this.$1, t);
          }),
          (t.inThreadInsightMetricsChipClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").inThreadInsightMetricsChipClicked(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.refreshInsightsClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").refreshInsightsClicked(this.$1, t);
          }),
          (t.detailsPanelCloseClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").detailsPanelCloseClicked(this.$1, t);
          }),
          (t.createBroadcastButtonClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").createBroadcastButtonClicked(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.createBroadcastButtonClickFailed = function (t, n, r, a) {
            o("WAWebBBInfoDrawerLogs").createBroadcastButtonClickFailed(
              this.$1,
              t,
              n,
              r,
              a,
            );
          }),
          (t.newBroadcastButtonClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").newBroadcastButtonClicked(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.newBroadcastTileClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").newBroadcastTileClicked(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.openBroadcastThreadClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").openBroadcastThreadClicked(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.audienceInfoDrawerViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceInfoDrawerViewed(this.$1, t, n);
          }),
          (t.audienceInfoDrawerCloseClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceInfoDrawerCloseClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.audienceInfoDrawerEditRecipientsClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceInfoDrawerEditRecipientsClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.audienceInfoDrawerDeleteClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceInfoDrawerDeleteClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.labelChatClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").labelChatClicked(this.$1, t, n, r);
          }),
          (t.labelChatSaved = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").labelChatSaved(this.$1, t, n, r);
          }),
          (t.deleteAudienceClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").deleteAudienceClicked(this.$1, t, n, r);
          }),
          (t.broadcastDeleteConfirmed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").broadcastDeleteConfirmed(this.$1, t, n);
          }),
          (t.deleteAudienceDialogViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deleteAudienceDialogViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.audienceDeleteConfirmed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceDeleteConfirmed(this.$1, t, n);
          }),
          (t.deleteAudienceCancelClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deleteAudienceCancelClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.audienceDeleteResult = function (t, n, r, a, i) {
            o("WAWebBBInfoDrawerLogs").audienceDeleteResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
            );
          }),
          (t.deleteBroadcastDialogViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deleteBroadcastDialogViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.deleteBroadcastCancelClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deleteBroadcastCancelClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.broadcastDeleteResult = function (t, n, r, a, i, l) {
            o("WAWebBBInfoDrawerLogs").broadcastDeleteResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (t.stopBroadcastDialogViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").stopBroadcastDialogViewed(this.$1, t, n);
          }),
          (t.broadcastStopConfirmed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").broadcastStopConfirmed(this.$1, t, n);
          }),
          (t.stopBroadcastCancelClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").stopBroadcastCancelClicked(
              this.$1,
              t,
              n,
            );
          }),
          (t.broadcastStopResult = function (t, n, r, a, i, l) {
            o("WAWebBBInfoDrawerLogs").broadcastStopResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (t.renameBroadcastClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").renameBroadcastClicked(this.$1, t);
          }),
          (t.renameBroadcastResult = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").renameBroadcastResult(this.$1, t, n, r);
          }),
          (t.renameAudienceClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").renameAudienceClicked(this.$1, t, n, r);
          }),
          (t.renameAudienceResult = function (t, n, r, a, i) {
            o("WAWebBBInfoDrawerLogs").renameAudienceResult(
              this.$1,
              t,
              n,
              r,
              a,
              i,
            );
          }),
          (t.undoRenameBroadcastClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").undoRenameBroadcastClicked(this.$1, t);
          }),
          (t.undoRenameAudienceClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").undoRenameAudienceClicked(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.broadcastPreviewClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").broadcastPreviewClicked(this.$1, t, n);
          }),
          (t.duplicateBroadcastClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").duplicateBroadcastClicked(this.$1, t, n);
          }),
          (t.duplicateBroadcastTileViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").duplicateBroadcastTileViewed(
              this.$1,
              t,
              n,
            );
          }),
          (t.deliveredToDrawerViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deliveredToDrawerViewed(this.$1, t, n);
          }),
          (t.deliveredToDrawerFetchFailed = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").deliveredToDrawerFetchFailed(
              this.$1,
              t,
              n,
              r,
            );
          }),
          (t.genAISuggestionsShown = function (t, n, r) {
            o("WAWebBBGenAILogs").genAISuggestionsShown(this.$1, t, n, r);
          }),
          (t.genAICardTapped = function (t) {
            o("WAWebBBGenAILogs").genAICardTapped(this.$1, t);
          }),
          (t.genAIRefreshTapped = function (t) {
            o("WAWebBBGenAILogs").genAIRefreshTapped(this.$1, t);
          }),
          (t.genAIErrorShown = function (t) {
            o("WAWebBBGenAILogs").genAIErrorShown(this.$1, t);
          }),
          (t.genAIErrorRetryTapped = function (t) {
            o("WAWebBBGenAILogs").genAIErrorRetryTapped(this.$1, t);
          }),
          (t.genAIDailyLimitHit = function (t) {
            o("WAWebBBGenAILogs").genAIDailyLimitHit(this.$1, t);
          }),
          (t.genAIModalClosed = function (t, n, r) {
            o("WAWebBBGenAILogs").genAIModalClosed(this.$1, t, n, r);
          }),
          (t.genAIAiTextUsed = function (t) {
            o("WAWebBBGenAILogs").genAIAiTextUsed(this.$1, t);
          }),
          (t.genAIAiTextCleared = function () {
            o("WAWebBBGenAILogs").genAIAiTextCleared(this.$1);
          }),
          (t.genAIChipTapped = function (t) {
            o("WAWebBBGenAILogs").genAIChipTapped(this.$1, t);
          }),
          (t.genAIInsufficientWordCountShown = function () {
            o("WAWebBBGenAILogs").genAIInsufficientWordCountShown(this.$1);
          }),
          (t.genAICreateModalDismissed = function () {
            o("WAWebBBGenAILogs").genAICreateModalDismissed(this.$1);
          }),
          (t.genAICreateModalSubmitted = function (t) {
            o("WAWebBBGenAILogs").genAICreateModalSubmitted(this.$1, t);
          }),
          (t.genAICreateModalViewed = function () {
            o("WAWebBBGenAILogs").genAICreateModalViewed(this.$1);
          }),
          (t.genAICustomizeBack = function (t) {
            o("WAWebBBGenAILogs").genAICustomizeBack(this.$1, t);
          }),
          (t.genAICustomizeOpened = function (t) {
            o("WAWebBBGenAILogs").genAICustomizeOpened(this.$1, t);
          }),
          (t.genAICustomizeUseMessage = function (t, n, r) {
            o("WAWebBBGenAILogs").genAICustomizeUseMessage({
              cardIndex: n,
              isOriginal: r,
              log: this.$1,
              refinementCount: t,
            });
          }),
          (t.genAIRefinementLoading = function () {
            o("WAWebBBGenAILogs").genAIRefinementLoading(this.$1);
          }),
          (t.genAIRefinementCompleted = function (t) {
            o("WAWebBBGenAILogs").genAIRefinementCompleted(this.$1, t);
          }),
          (t.genAIRefinementFailed = function (t) {
            o("WAWebBBGenAILogs").genAIRefinementFailed(this.$1, t);
          }),
          (t.genAIRefinementSubmitted = function (t, n, r) {
            o("WAWebBBGenAILogs").genAIRefinementSubmitted(this.$1, t, n, r);
          }),
          (t.genAIEntryPointViewed = function () {
            o("WAWebBBGenAILogs").genAIEntryPointViewed(this.$1);
          }),
          (t.genAIEntryPointClicked = function (t, n) {
            o("WAWebBBGenAILogs").genAIEntryPointClicked(this.$1, t, n);
          }),
          (t.genAITooltipImpression = function () {
            o("WAWebBBGenAILogs").genAITooltipImpression(this.$1);
          }),
          (t.genAINuxModalViewed = function () {
            o("WAWebBBGenAILogs").genAINuxModalViewed(this.$1);
          }),
          (t.genAINuxAcceptClicked = function () {
            o("WAWebBBGenAILogs").genAINuxAcceptClicked(this.$1);
          }),
          (t.genAINuxDismissClicked = function () {
            o("WAWebBBGenAILogs").genAINuxDismissClicked(this.$1);
          }),
          (t.genAINuxLinkClicked = function (t) {
            o("WAWebBBGenAILogs").genAINuxLinkClicked(this.$1, t);
          }),
          (t.tosNuxViewed = function (t, n, r) {
            var e, a;
            o("WAWebBBNuxLogs").tosNuxViewed(
              this.$1,
              t,
              n != null
                ? {
                    is_soft_opt_in_accepted: n.isSoftOptInAccepted,
                    persisted_state:
                      (e = n.persistedState) != null ? e : "null",
                    sync_result: n.syncResult,
                    tos_manager_state:
                      (a = n.tosManagerState) != null ? a : "null",
                  }
                : void 0,
              r,
            );
          }),
          (t.tosNuxQrViewed = function (t, n, r) {
            o("WAWebBBNuxLogs").tosNuxQrViewed(this.$1, t, n, r);
          }),
          (t.tosNuxAcceptClicked = function (t, n) {
            o("WAWebBBNuxLogs").tosNuxAcceptClicked({
              bbTier: n,
              entryPoint: t,
              log: this.$1,
            });
          }),
          (t.tosNuxAcceptSuccess = function (t, n, r) {
            var e, a;
            o("WAWebBBNuxLogs").tosNuxAcceptSuccess(
              this.$1,
              t,
              n != null
                ? {
                    is_soft_opt_in_accepted: n.isSoftOptInAccepted,
                    persisted_state:
                      (e = n.persistedState) != null ? e : "null",
                    sync_result: n.syncResult,
                    tos_manager_state:
                      (a = n.tosManagerState) != null ? a : "null",
                  }
                : void 0,
              r,
            );
          }),
          (t.tosNuxAcceptFailed = function (t, n, r, a, i) {
            var e, l;
            o("WAWebBBNuxLogs").tosNuxAcceptFailed(
              this.$1,
              t,
              n,
              r != null
                ? {
                    is_soft_opt_in_accepted: r.isSoftOptInAccepted,
                    persisted_state:
                      (e = r.persistedState) != null ? e : "null",
                    sync_result: r.syncResult,
                    tos_manager_state:
                      (l = r.tosManagerState) != null ? l : "null",
                  }
                : void 0,
              a,
              i,
            );
          }),
          (t.tosNuxDismissClicked = function (t, n) {
            o("WAWebBBNuxLogs").tosNuxDismissClicked(this.$1, t, n);
          }),
          (t.tosNuxLinkClicked = function (t, n, r) {
            o("WAWebBBNuxLogs").tosNuxLinkClicked(this.$1, t, n, r);
          }),
          (t.paymentMethodChangeClicked = function (t) {
            o("WAWebBBPaymentLogs").paymentMethodChangeClicked(this.$1, t);
          }),
          (t.paymentRequiredActionClicked = function (t) {
            o("WAWebBBPaymentLogs").paymentRequiredActionClicked(this.$1, t);
          }),
          (t.billingWizardOpened = function (t, n) {
            o("WAWebBBPaymentLogs").billingWizardOpened(this.$1, t, n);
          }),
          (t.billingWizardCompleted = function (t, n) {
            o("WAWebBBPaymentLogs").billingWizardCompleted(this.$1, t, n);
          }),
          (t.addFundsWizardOpened = function (t) {
            o("WAWebBBPaymentLogs").addFundsWizardOpened(this.$1, t);
          }),
          (t.billingInfoFetchFailed = function (t) {
            o("WAWebBBPaymentLogs").billingInfoFetchFailed(this.$1, t);
          }),
          (t.businessInfoFetchFailed = function (t) {
            o("WAWebBBPaymentLogs").businessInfoFetchFailed(this.$1, t);
          }),
          (t.emailOnboardingCheckFailed = function (t) {
            o("WAWebBBPaymentLogs").emailOnboardingCheckFailed(this.$1, t);
          }),
          (t.checkoutFetchFailed = function (t, n) {
            o("WAWebBBPaymentLogs").checkoutFetchFailed(this.$1, t, n);
          }),
          (t.quotaFetchFailed = function (t) {
            o("WAWebBBPaymentLogs").quotaFetchFailed(this.$1, t);
          }),
          (t.billingSummaryFaqLinkClicked = function (t) {
            o("WAWebBBPaymentLogs").billingSummaryFaqLinkClicked(this.$1, t);
          }),
          (t.billingSummaryTosLinkClicked = function (t) {
            o("WAWebBBPaymentLogs").billingSummaryTosLinkClicked(this.$1, t);
          }),
          (t.billingSummaryPrivacyPolicyLinkClicked = function (t) {
            o("WAWebBBPaymentLogs").billingSummaryPrivacyPolicyLinkClicked(
              this.$1,
              t,
            );
          }),
          (t.paymentMethodSectionViewed = function (t, n) {
            o("WAWebBBPaymentLogs").paymentMethodSectionViewed(this.$1, t, n);
          }),
          (t.billingWizardFailed = function (t, n) {
            o("WAWebBBPaymentLogs").billingWizardFailed(this.$1, t, n);
          }),
          e
        );
      })(),
      s = new e();
    l.BusinessBroadcastUserJourneyLogger = s;
  },
  98,
);
