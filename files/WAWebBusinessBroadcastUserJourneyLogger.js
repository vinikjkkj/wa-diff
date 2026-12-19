__d(
  "WAWebBusinessBroadcastUserJourneyLogger",
  [
    "WAWebBBAudienceLogs",
    "WAWebBBBroadcastCreationLogs",
    "WAWebBBContactImportLogs",
    "WAWebBBEntryPointLogs",
    "WAWebBBGenAIJourneyLogger",
    "WAWebBBHomeLogs",
    "WAWebBBInfoDrawerLogs",
    "WAWebBBNuxLogs",
    "WAWebBBPaymentLogs",
    "WAWebBBUserJourneyLog",
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumSmbFeatureNameEnum",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.$WAWebBusinessBroadcastUserJourneyLogger$p_1 = o(
              "WAWebBBUserJourneyLog",
            ).logBusinessBroadcastUserJourney),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.setDeeplinkAttribution = function (t, n) {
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
          (n.getEntryPoint = function () {
            return o(
              "WAWebSMBUserJourneyLogger",
            ).SMBUserJourneyLogger.getEntryPoint(
              o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                .BUSINESS_BROADCAST,
            );
          }),
          (n.qpBannerViewed = function (t, n, r) {
            o("WAWebBBEntryPointLogs").qpBannerViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.qpBannerDismissed = function (t, n, r) {
            o("WAWebBBEntryPointLogs").qpBannerDismissed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.chatOverflowMenuEntryPointViewed = function () {
            o("WAWebBBEntryPointLogs").chatOverflowMenuEntryPointViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.chatOverflowMenuEntryPointClicked = function () {
            o("WAWebBBEntryPointLogs").chatOverflowMenuEntryPointClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.toolsEntryPointViewed = function () {
            o("WAWebBBEntryPointLogs").toolsEntryPointViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.toolsEntryPointClicked = function () {
            o("WAWebBBEntryPointLogs").toolsEntryPointClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.newChatEntryPointViewed = function () {
            o("WAWebBBEntryPointLogs").newChatEntryPointViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.newChatEntryPointClicked = function () {
            o("WAWebBBEntryPointLogs").newChatEntryPointClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.navBarEntryPointViewed = function () {
            o("WAWebBBEntryPointLogs").navBarEntryPointViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.navBarEntryPointClicked = function () {
            o("WAWebBBEntryPointLogs").navBarEntryPointClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.sendMsgMultiModalViewed = function (t) {
            o("WAWebBBEntryPointLogs").sendMsgMultiModalViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.sendMsgMultiModalConfirmed = function (t) {
            o("WAWebBBEntryPointLogs").sendMsgMultiModalConfirmed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.bbThreadSystemMessageCtaClicked = function () {
            o("WAWebBBEntryPointLogs").bbThreadSystemMessageCtaClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.bbHomePageViewed = function (t) {
            o("WAWebBBHomeLogs").bbHomePageViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.createAudienceButtonClicked = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").createAudienceButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.importAudienceButtonClicked = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").importAudienceButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.newBusinessBroadcastAudienceListItemClicked = function (t, n) {
            o("WAWebBBHomeLogs").newBusinessBroadcastAudienceListItemClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.newChatFlowAudienceListItemClicked = function (t) {
            o("WAWebBBHomeLogs").newChatFlowAudienceListItemClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.homeLearnMoreClicked = function (t) {
            o("WAWebBBHomeLogs").homeLearnMoreClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.homeNewAudienceDropdownClicked = function (t) {
            o("WAWebBBHomeLogs").homeNewAudienceDropdownClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.homeOverflowMenuClicked = function (t) {
            o("WAWebBBHomeLogs").homeOverflowMenuClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.downloadSubscribedRecipientsClicked = function (t) {
            o("WAWebBBHomeLogs").downloadSubscribedRecipientsClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.removeRecipientsFromDataSharingClicked = function (t) {
            o("WAWebBBHomeLogs").removeRecipientsFromDataSharingClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.dataSharingClicked = function (t) {
            o("WAWebBBHomeLogs").dataSharingClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.connectBannerViewed = function (t, n) {
            o("WAWebBBHomeLogs").connectBannerViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.advancedToolsToggleClicked = function (t, n, r, a) {
            o("WAWebBBHomeLogs").advancedToolsToggleClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.homeAudiencesTabClicked = function (t) {
            o("WAWebBBHomeLogs").homeAudiencesTabClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.homeBroadcastsTabClicked = function (t) {
            o("WAWebBBHomeLogs").homeBroadcastsTabClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.accountPerformanceViewed = function (t) {
            o("WAWebBBHomeLogs").accountPerformanceViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.accountPerformanceWindowChanged = function (t, n) {
            o("WAWebBBHomeLogs").accountPerformanceWindowChanged(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.topBroadcastCardClicked = function (t, n) {
            o("WAWebBBHomeLogs").topBroadcastCardClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.eligibilityCheckResult = function (t, n, r) {
            o("WAWebBBHomeLogs").eligibilityCheckResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.suggestedAudienceCardsViewed = function (t, n, r, a) {
            o("WAWebBBHomeLogs").suggestedAudienceCardsViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.forYouSuggestionViewed = function (t, n) {
            o("WAWebBBHomeLogs").forYouSuggestionViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.forYouCronExecuted = function (t) {
            o("WAWebBBHomeLogs").forYouCronExecuted(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.reuseBroadcastClicked = function (t, n) {
            o("WAWebBBHomeLogs").reuseBroadcastClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.audienceSendBroadcastClicked = function (t, n) {
            o("WAWebBBHomeLogs").audienceSendBroadcastClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.forYouSuggestionDismissed = function (t, n) {
            o("WAWebBBHomeLogs").forYouSuggestionDismissed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.forYouCustomizeClicked = function (t, n, r) {
            o("WAWebBBHomeLogs").forYouCustomizeClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.getEntryPointDetails = function () {
            return o(
              "WAWebSMBUserJourneyLogger",
            ).SMBUserJourneyLogger.getEntryPointDetails(
              o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                .BUSINESS_BROADCAST,
            );
          }),
          (n.setEntryPointDetails = function (t) {
            o(
              "WAWebSMBUserJourneyLogger",
            ).SMBUserJourneyLogger.setEntryPointDetails(
              t,
              o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                .BUSINESS_BROADCAST,
            );
          }),
          (n.dropEntryPointDetails = function (t) {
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
          (n.chatListContextMenuOpened = function (t) {
            o("WAWebBBHomeLogs").chatListContextMenuOpened(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.messageContextMenuOpened = function () {
            o("WAWebBBHomeLogs").messageContextMenuOpened(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.conversationHeaderMenuOpened = function (t) {
            o("WAWebBBHomeLogs").conversationHeaderMenuOpened(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.broadcastChatListItemViewed = function (t, n, r, a, i) {
            o("WAWebBBHomeLogs").broadcastChatListItemViewed({
              broadcastChatCount: n,
              hasBroadcastWithNonZeroRecipients: a,
              hasBroadcastWithZeroRecipients: r,
              isBroadcastInChatList: t,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              primarySupportsBusinessBroadcast: i,
            });
          }),
          (n.broadcastThreadViewed = function (t) {
            o("WAWebBBHomeLogs").broadcastThreadViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.tosReviewBannerViewed = function () {
            o("WAWebBBHomeLogs").tosReviewBannerViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.tosReviewBannerClicked = function () {
            o("WAWebBBHomeLogs").tosReviewBannerClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.proChatBannerViewed = function () {
            o("WAWebBBHomeLogs").proChatBannerViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.proChatBannerDismissed = function () {
            o("WAWebBBHomeLogs").proChatBannerDismissed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.proChatBannerLearnMoreClicked = function () {
            o("WAWebBBHomeLogs").proChatBannerLearnMoreClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.broadcastItemOverflowClicked = function (t) {
            o("WAWebBBHomeLogs").broadcastItemOverflowClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.suggestedAudienceCardClicked = function (t, n, r, a, i) {
            o("WAWebBBHomeLogs").suggestedAudienceCardClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
            );
          }),
          (n.suggestedAudienceCardError = function (t, n, r, a) {
            o("WAWebBBHomeLogs").suggestedAudienceCardError(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.createAudienceViewed = function (t, n) {
            o("WAWebBBAudienceLogs").createAudienceViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.createAudienceContactCheckboxClicked = function (t, n) {
            o("WAWebBBAudienceLogs").createAudienceContactCheckboxClicked({
              entryPoint: n,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              totalSelectedCount: t,
            });
          }),
          (n.createAudienceBackClicked = function (t) {
            o("WAWebBBAudienceLogs").createAudienceBackClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.createAudienceSaveClicked = function (t, n, r, a, i, l) {
            o("WAWebBBAudienceLogs").createAudienceSaveClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (n.proAudienceFloorChecked = function (t, n, r, a) {
            o("WAWebBBAudienceLogs").proAudienceFloorChecked({
              entryPoint: t,
              floorMinimum: a,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              recipientCount: r,
              validationSucceeded: n,
            });
          }),
          (n.proAudienceBelowFloorBannerViewed = function (t, n, r) {
            o("WAWebBBAudienceLogs").proAudienceBelowFloorBannerViewed({
              entryPoint: t,
              floorMinimum: r,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              recipientCount: n,
            });
          }),
          (n.coreAudienceDuplicateCheck = function (t, n, r) {
            o("WAWebBBAudienceLogs").coreAudienceDuplicateCheck(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.createAudienceSaveResult = function (t, n, r, a, i, l) {
            o("WAWebBBAudienceLogs").createAudienceSaveResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (n.importAudienceSaveResult = function (t, n, r, a, i) {
            o("WAWebBBAudienceLogs").importAudienceSaveResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
            );
          }),
          (n.attachmentsImageVideoDropdownClicked = function (t) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).attachmentsImageVideoDropdownClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.attachmentsCameraDropdownClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").attachmentsCameraDropdownClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.attachmentsCatalogDropdownClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").attachmentsCatalogDropdownClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.attachmentsDocumentDropdownClicked = function (t) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).attachmentsDocumentDropdownClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.addAttachmentButtonClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").addAttachmentButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.attachmentFileSelected = function (t) {
            o("WAWebBBBroadcastCreationLogs").attachmentFileSelected(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.catalogAttachmentSelected = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").catalogAttachmentSelected(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.attachmentPreviewSaveButtonClicked = function (t) {
            var e = t.entryPoint,
              n = t.fileExt,
              r = t.fileSize;
            o(
              "WAWebBBBroadcastCreationLogs",
            ).attachmentPreviewSaveButtonClicked({
              entryPoint: e,
              fileExt: n,
              fileSize: r,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            });
          }),
          (n.attachmentPreviewButtonClicked = function (t) {
            var e = t.entryPoint,
              n = t.fileExt,
              r = t.fileSize,
              a = t.userActionTarget;
            o("WAWebBBBroadcastCreationLogs").attachmentPreviewButtonClicked({
              entryPoint: e,
              fileExt: n,
              fileSize: r,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              userActionTarget: a,
            });
          }),
          (n.attachmentRemoveButtonClicked = function (t, n, r, a) {
            o("WAWebBBBroadcastCreationLogs").attachmentRemoveButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.attachmentUpload = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").attachmentUpload(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.attachmentSectionErrorRender = function (t) {
            o("WAWebBBBroadcastCreationLogs").attachmentSectionErrorRender(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.documentPreviewMessageBubbleErrorRender = function () {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).documentPreviewMessageBubbleErrorRender(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.addAudienceButtonClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").addAudienceButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.addCTAButtonClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").addCTAButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.createFromMediaClicked = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").createFromMediaClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.createFromGalleryClicked = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").createFromGalleryClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.createBroadcastViewed = function (t, n, r) {
            o("WAWebBBBroadcastCreationLogs").createBroadcastViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.proMaxBidValidated = function (t, n, r) {
            o("WAWebBBBroadcastCreationLogs").proMaxBidValidated(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.proCampaignBudgetValidated = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").proCampaignBudgetValidated(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.proSendButtonViewed = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").proSendButtonViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.proSendClicked = function (t, n, r, a, i, l) {
            o("WAWebBBBroadcastCreationLogs").proSendClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (n.proSendResult = function (t, n, r, a, i, l, s, u, c, d, m) {
            o("WAWebBBBroadcastCreationLogs").proSendResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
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
            );
          }),
          (n.proOverLimitTriggered = function (t, n, r, a) {
            o("WAWebBBBroadcastCreationLogs").proOverLimitTriggered(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.proOverLimitNoticeViewed = function (t, n, r, a) {
            o("WAWebBBBroadcastCreationLogs").proOverLimitNoticeViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.proOverLimitVerifyClicked = function (t, n, r) {
            o("WAWebBBBroadcastCreationLogs").proOverLimitVerifyClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.sendBroadcastResult = function (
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
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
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
          (n.campaignCreationResult = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").campaignCreationResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.sendBroadcastDeliveryResult = function (t, n, r, a, i, l) {
            o("WAWebBBBroadcastCreationLogs").sendBroadcastDeliveryResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (n.sendBroadcastPostSendError = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").sendBroadcastPostSendError(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.sendCampaignAck = function (t) {
            o("WAWebBBBroadcastCreationLogs").sendCampaignAck(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.createBroadcastChooseAudienceClicked = function (t, n) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).createBroadcastChooseAudienceClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.createBroadcastAudienceMenuViewed = function (t, n, r, a) {
            (r === void 0 && (r = !1),
              o(
                "WAWebBBBroadcastCreationLogs",
              ).createBroadcastAudienceMenuViewed(
                this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
                t,
                n,
                r,
                a,
              ));
          }),
          (n.createBroadcastAudienceMenuExistingAudiencesClicked = function (
            t,
          ) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).createBroadcastAudienceMenuExistingAudiencesClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.createBroadcastBackClicked = function (t) {
            o("WAWebBBBroadcastCreationLogs").createBroadcastBackClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.createBroadcastExitConfirmationDismissed = function (t) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).createBroadcastExitConfirmationDismissed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.createBroadcastExitConfirmationConfirmed = function (t) {
            o(
              "WAWebBBBroadcastCreationLogs",
            ).createBroadcastExitConfirmationConfirmed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.existingAudiencesModalViewed = function (t) {
            o("WAWebBBBroadcastCreationLogs").existingAudiencesModalViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.existingAudiencesModalSaved = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").existingAudiencesModalSaved(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.afterPartyViewed = function (t) {
            o("WAWebBBBroadcastCreationLogs").afterPartyViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.afterPartySendToMoreClicked = function () {
            o("WAWebBBBroadcastCreationLogs").afterPartySendToMoreClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.afterPartyDismissed = function () {
            o("WAWebBBBroadcastCreationLogs").afterPartyDismissed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            );
          }),
          (n.createBroadcastSendClicked = function (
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
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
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
          (n.sendBroadcastButtonViewed = function (t, n) {
            o("WAWebBBBroadcastCreationLogs").sendBroadcastButtonViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.importAudienceViewed = function (t) {
            o("WAWebBBContactImportLogs").importAudienceViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.importAudienceClicked = function (t) {
            o("WAWebBBContactImportLogs").importAudienceClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.contactImportPromptViewed = function (t, n) {
            o("WAWebBBContactImportLogs").contactImportPromptViewed({
              entryPoint: n,
              extraAttributes: t,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            });
          }),
          (n.templateSaveClicked = function (t) {
            o("WAWebBBContactImportLogs").templateSaveClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.contactImportCancelClicked = function (t, n) {
            o("WAWebBBContactImportLogs").contactImportCancelClicked({
              entryPoint: t,
              extraAttributes: n,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            });
          }),
          (n.fileUploadClicked = function (t) {
            o("WAWebBBContactImportLogs").fileUploadClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.fileOpenClicked = function (t) {
            o("WAWebBBContactImportLogs").fileOpenClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.importAudienceProcessingStarted = function (t, n) {
            o("WAWebBBContactImportLogs").importAudienceProcessingStarted(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.importAudienceProcessingResult = function (t, n) {
            o("WAWebBBContactImportLogs").importAudienceProcessingResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.importedContactWizardViewed = function (t, n) {
            o("WAWebBBContactImportLogs").importedContactWizardViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.contactDeleteClicked = function (t) {
            o("WAWebBBContactImportLogs").contactDeleteClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.errorContactDeleteClicked = function (t) {
            o("WAWebBBContactImportLogs").errorContactDeleteClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.allErrorContactsDeleteClicked = function (t) {
            o("WAWebBBContactImportLogs").allErrorContactsDeleteClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.errorContactEditClicked = function (t) {
            o("WAWebBBContactImportLogs").errorContactEditClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.importedContactListNameEntered = function (t) {
            o("WAWebBBContactImportLogs").importedContactListNameEntered(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.importedContactsSaveClicked = function (t, n) {
            o("WAWebBBContactImportLogs").importedContactsSaveClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.importedContactWizardCancelClicked = function (t, n) {
            o("WAWebBBContactImportLogs").importedContactWizardCancelClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.editContactViewed = function (t) {
            o("WAWebBBContactImportLogs").editContactViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.contactNameEntered = function (t) {
            o("WAWebBBContactImportLogs").contactNameEntered(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.phoneNumberEntered = function (t) {
            o("WAWebBBContactImportLogs").phoneNumberEntered(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.editContactConfirmClicked = function (t) {
            o("WAWebBBContactImportLogs").editContactConfirmClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.editContactCancelClicked = function (t) {
            o("WAWebBBContactImportLogs").editContactCancelClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.contactImportSuccessViewed = function (t, n) {
            o("WAWebBBContactImportLogs").contactImportSuccessViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.contactImportSuccessCancelClicked = function (t) {
            o("WAWebBBContactImportLogs").contactImportSuccessCancelClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.confirmDeleteAllErrorContactViewed = function (t) {
            o("WAWebBBContactImportLogs").confirmDeleteAllErrorContactViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.deleteAllErrorContactsConfirmClicked = function (t) {
            o("WAWebBBContactImportLogs").deleteAllErrorContactsConfirmClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.deleteAllErrorContactsCancelClicked = function (t) {
            o("WAWebBBContactImportLogs").deleteAllErrorContactsCancelClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.reviewFileErrorsPromptViewed = function (t, n) {
            o("WAWebBBContactImportLogs").reviewFileErrorsPromptViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.reviewFileErrorsPromptTemplateSaveClicked = function (t, n) {
            o(
              "WAWebBBContactImportLogs",
            ).reviewFileErrorsPromptTemplateSaveClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.reviewFileErrorsPromptCancelClicked = function (t, n) {
            o("WAWebBBContactImportLogs").reviewFileErrorsPromptCancelClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.reviewFileErrorsPromptContinueClicked = function (t, n) {
            o("WAWebBBContactImportLogs").reviewFileErrorsPromptContinueClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.saveImportedContactViewed = function (t, n) {
            o("WAWebBBContactImportLogs").saveImportedContactViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.saveImportedContactClosed = function (t, n) {
            o("WAWebBBContactImportLogs").saveImportedContactClosed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.importAudienceSuccess = function (t, n, r, a) {
            o("WAWebBBContactImportLogs").importAudienceSuccess(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.importAudienceError = function (t, n) {
            o("WAWebBBContactImportLogs").importAudienceError(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.audienceInfoButtonClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").audienceInfoButtonClicked({
              audienceId: r,
              entryPoint: t,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              surface: n,
            });
          }),
          (n.starMessageButtonClicked = function (t, n, r, a) {
            o("WAWebBBInfoDrawerLogs").starMessageButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.broadcastInfoDrawerOpened = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").broadcastInfoDrawerOpened(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.broadcastInfoDrawerViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").broadcastInfoDrawerViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.performanceExplainedClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").performanceExplainedClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.inThreadInsightMetricsChipClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").inThreadInsightMetricsChipClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.refreshInsightsClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").refreshInsightsClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.detailsPanelCloseClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").detailsPanelCloseClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.createBroadcastButtonClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").createBroadcastButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.createBroadcastButtonClickFailed = function (t, n, r, a) {
            o("WAWebBBInfoDrawerLogs").createBroadcastButtonClickFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
            );
          }),
          (n.newBroadcastButtonClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").newBroadcastButtonClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.newBroadcastTileClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").newBroadcastTileClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.openBroadcastThreadClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").openBroadcastThreadClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.audienceInfoDrawerViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceInfoDrawerViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.audienceInfoDrawerCloseClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceInfoDrawerCloseClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.audienceInfoDrawerEditRecipientsClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceInfoDrawerEditRecipientsClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.audienceInfoDrawerDeleteClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceInfoDrawerDeleteClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.labelChatClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").labelChatClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.labelChatSaved = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").labelChatSaved(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.deleteAudienceClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").deleteAudienceClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.broadcastDeleteConfirmed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").broadcastDeleteConfirmed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.deleteAudienceDialogViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deleteAudienceDialogViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.audienceDeleteConfirmed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").audienceDeleteConfirmed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.deleteAudienceCancelClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deleteAudienceCancelClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.audienceDeleteResult = function (t, n, r, a, i) {
            o("WAWebBBInfoDrawerLogs").audienceDeleteResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
            );
          }),
          (n.deleteBroadcastDialogViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deleteBroadcastDialogViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.deleteBroadcastCancelClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deleteBroadcastCancelClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.broadcastDeleteResult = function (t, n, r, a, i, l) {
            o("WAWebBBInfoDrawerLogs").broadcastDeleteResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (n.stopBroadcastDialogViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").stopBroadcastDialogViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.broadcastStopConfirmed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").broadcastStopConfirmed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.stopBroadcastCancelClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").stopBroadcastCancelClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.broadcastStopResult = function (t, n, r, a, i, l) {
            o("WAWebBBInfoDrawerLogs").broadcastStopResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (n.renameBroadcastClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").renameBroadcastClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.renameBroadcastResult = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").renameBroadcastResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.renameAudienceClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").renameAudienceClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.renameAudienceResult = function (t, n, r, a, i) {
            o("WAWebBBInfoDrawerLogs").renameAudienceResult(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
              a,
              i,
            );
          }),
          (n.undoRenameBroadcastClicked = function (t) {
            o("WAWebBBInfoDrawerLogs").undoRenameBroadcastClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.undoRenameAudienceClicked = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").undoRenameAudienceClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.broadcastPreviewClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").broadcastPreviewClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.duplicateBroadcastClicked = function (t, n) {
            o("WAWebBBInfoDrawerLogs").duplicateBroadcastClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.duplicateBroadcastTileViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").duplicateBroadcastTileViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.deliveredToDrawerViewed = function (t, n) {
            o("WAWebBBInfoDrawerLogs").deliveredToDrawerViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.deliveredToDrawerFetchFailed = function (t, n, r) {
            o("WAWebBBInfoDrawerLogs").deliveredToDrawerFetchFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.tosNuxViewed = function (t, n, r) {
            var e, a;
            o("WAWebBBNuxLogs").tosNuxViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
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
          (n.tosNuxQrViewed = function (t, n, r) {
            o("WAWebBBNuxLogs").tosNuxQrViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.tosNuxAcceptClicked = function (t, n) {
            o("WAWebBBNuxLogs").tosNuxAcceptClicked({
              bbTier: n,
              entryPoint: t,
              log: this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
            });
          }),
          (n.tosNuxAcceptSuccess = function (t, n, r) {
            var e, a;
            o("WAWebBBNuxLogs").tosNuxAcceptSuccess(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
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
          (n.tosNuxAcceptFailed = function (t, n, r, a, i) {
            var e, l;
            o("WAWebBBNuxLogs").tosNuxAcceptFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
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
          (n.tosNuxDismissClicked = function (t, n) {
            o("WAWebBBNuxLogs").tosNuxDismissClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.tosNuxLinkClicked = function (t, n, r) {
            o("WAWebBBNuxLogs").tosNuxLinkClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
              r,
            );
          }),
          (n.paymentMethodChangeClicked = function (t) {
            o("WAWebBBPaymentLogs").paymentMethodChangeClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.paymentRequiredActionClicked = function (t) {
            o("WAWebBBPaymentLogs").paymentRequiredActionClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.logCampaignIssue = function (t) {
            for (
              var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1;
              r < e;
              r++
            )
              n[r - 1] = arguments[r];
            t.apply(
              void 0,
              [this.$WAWebBusinessBroadcastUserJourneyLogger$p_1].concat(n),
            );
          }),
          (n.billingWizardOpened = function (t, n) {
            o("WAWebBBPaymentLogs").billingWizardOpened(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.billingWizardCompleted = function (t, n) {
            o("WAWebBBPaymentLogs").billingWizardCompleted(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.addFundsWizardOpened = function (t) {
            o("WAWebBBPaymentLogs").addFundsWizardOpened(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.billingInfoFetchFailed = function (t) {
            o("WAWebBBPaymentLogs").billingInfoFetchFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.businessInfoFetchFailed = function (t) {
            o("WAWebBBPaymentLogs").businessInfoFetchFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.emailOnboardingCheckFailed = function (t) {
            o("WAWebBBPaymentLogs").emailOnboardingCheckFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.checkoutFetchFailed = function (t, n) {
            o("WAWebBBPaymentLogs").checkoutFetchFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.quotaFetchFailed = function (t) {
            o("WAWebBBPaymentLogs").quotaFetchFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.billingSummaryFaqLinkClicked = function (t) {
            o("WAWebBBPaymentLogs").billingSummaryFaqLinkClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.billingSummaryTosLinkClicked = function (t) {
            o("WAWebBBPaymentLogs").billingSummaryTosLinkClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.billingSummaryPrivacyPolicyLinkClicked = function (t) {
            o("WAWebBBPaymentLogs").billingSummaryPrivacyPolicyLinkClicked(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
            );
          }),
          (n.paymentMethodSectionViewed = function (t, n) {
            o("WAWebBBPaymentLogs").paymentMethodSectionViewed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          (n.billingWizardFailed = function (t, n) {
            o("WAWebBBPaymentLogs").billingWizardFailed(
              this.$WAWebBusinessBroadcastUserJourneyLogger$p_1,
              t,
              n,
            );
          }),
          t
        );
      })(r("WAWebBBGenAIJourneyLogger")),
      s = new e();
    l.BusinessBroadcastUserJourneyLogger = s;
  },
  98,
);
