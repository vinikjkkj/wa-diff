__d(
  "WAWebMsgModel",
  [
    "WAJids",
    "WALogger",
    "WAUrlSpoofChecksWasmInstance",
    "WAWebAck",
    "WAWebBackendRuntime",
    "WAWebBaseModel",
    "WAWebBizBotProfileUtils",
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebBotTypes",
    "WAWebBusinessHSMTypes",
    "WAWebCarouselCardsCollection",
    "WAWebChangePresenceHandlerAction",
    "WAWebChatCollection",
    "WAWebChatGetMessage",
    "WAWebChatGetters",
    "WAWebChatModelDerivedMethods",
    "WAWebCmd",
    "WAWebCommonMsgUtils",
    "WAWebContactCollection",
    "WAWebDBUpdateMessageTable",
    "WAWebDebounce",
    "WAWebDualUploadsAssociationTypes",
    "WAWebEventsWaitForBbEvent",
    "WAWebFrontendMsgGetters",
    "WAWebInteractiveMessageCarouselConstants",
    "WAWebMediaCancelDownloadMsg",
    "WAWebMediaCancelUploadMsg",
    "WAWebMediaData",
    "WAWebMediaDownloadMsg",
    "WAWebMediaMsgRegistration",
    "WAWebMediaResumeUploadMsg",
    "WAWebMediaTypes",
    "WAWebMessageAssociationUIUtils",
    "WAWebMessageReceiptUtils",
    "WAWebMessageSendService",
    "WAWebMessageStoreService",
    "WAWebMiscGatingUtils",
    "WAWebModalManager",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgModelPropUtils",
    "WAWebMsgModelUtils",
    "WAWebMsgType",
    "WAWebNewsletterCollection",
    "WAWebNotificationHelpers",
    "WAWebPinInChatCollection",
    "WAWebPromiseQueue",
    "WAWebSendMsgRecordAction",
    "WAWebStarredMsgCollection",
    "WAWebSuspendedGroupMediaDownloadFailureModalLoadable",
    "WAWebUnsentPhoneMsgModal.react",
    "WAWebUserMessageSendReporter",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebViewOnceState",
    "WAWebWamEnumWebcRmrReasonCode",
    "WAWebWid",
    "WAWebWidFactory",
    "WDSDialogBridge",
    "getErrorSafe",
    "gkx",
    "justknobx",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
        "ack",
        "author",
        "botMetricsMetadata",
        "broadcast",
        "buttons",
        "from",
        "hatchMetadataSync",
        "id",
        "invis",
        "isNewMsg",
        "isSmbAutomated",
        "latestEditMsgKey",
        "latestEditSenderTimestampMs",
        "multicast",
        "notifyName",
        "quotedMsg",
        "quotedParticipant",
        "quotedRemoteJid",
        "quotedStanzaID",
        "quotedType",
        "recipients",
        "recvFresh",
        "replyButtons",
        "senderObj",
        "star",
        "t",
        "to",
      ],
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h = g || (g = o("react")),
      y = (function (t) {
        function n() {
          for (var e, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
            a[i] = arguments[i];
          return (
            (e = t.call.apply(t, [this].concat(a)) || this),
            (e.id = o("WAWebBaseModel").prop()),
            (e.rowId = o("WAWebBaseModel").prop()),
            (e.serverId = o("WAWebBaseModel").prop()),
            (e.parentServerId = o("WAWebBaseModel").prop()),
            (e.questionResponseInfo = o("WAWebBaseModel").prop()),
            (e.viewCount = o("WAWebBaseModel").prop()),
            (e.viewed = o("WAWebBaseModel").prop(!1)),
            (e.body = o("WAWebBaseModel").prop()),
            (e.type = o("WAWebBaseModel").prop()),
            (e.typeFlag = o("WAWebBaseModel").prop()),
            (e.subtype = o("WAWebBaseModel").prop()),
            (e.t = o("WAWebBaseModel").prop()),
            (e.clientReceivedTsMillis = o("WAWebBaseModel").prop()),
            (e.serverStoreTimeMicros = o("WAWebBaseModel").prop()),
            (e.revokeTimestamp = o("WAWebBaseModel").prop()),
            (e.notifyName = o("WAWebBaseModel").prop()),
            (e.from = o("WAWebBaseModel").prop()),
            (e.to = o("WAWebBaseModel").prop()),
            (e.author = o("WAWebBaseModel").prop()),
            (e.ack = o("WAWebBaseModel").prop()),
            (e.invis = o("WAWebBaseModel").prop()),
            (e.isNewMsg = o("WAWebBaseModel").prop()),
            (e.isNewlyStored = o("WAWebBaseModel").session()),
            (e.star = o("WAWebBaseModel").prop(!1)),
            (e.kicKey = o("WAWebBaseModel").prop()),
            (e.kicState = o("WAWebBaseModel").prop()),
            (e.kicTimestampMs = o("WAWebBaseModel").prop()),
            (e.kicNotified = o("WAWebBaseModel").prop(!1)),
            (e.keepType = o("WAWebBaseModel").prop()),
            (e.keptMessageKey = o("WAWebBaseModel").prop()),
            (e.keptCount = o("WAWebBaseModel").prop()),
            (e.recvFresh = o("WAWebBaseModel").prop()),
            (e.caption = o("WAWebBaseModel").prop()),
            (e.interactiveAnnotations = o("WAWebBaseModel").prop()),
            (e.lastMusicBlocklistUpdate = o("WAWebBaseModel").prop()),
            (e.contextInfo = o("WAWebBaseModel").prop()),
            (e.statusAttributions = o("WAWebBaseModel").prop()),
            (e.statusAudienceMetadata = o("WAWebBaseModel").prop()),
            (e.clientUrl = o("WAWebBaseModel").prop()),
            (e.loc = o("WAWebBaseModel").prop()),
            (e.lat = o("WAWebBaseModel").prop()),
            (e.lng = o("WAWebBaseModel").prop()),
            (e.isLive = o("WAWebBaseModel").prop()),
            (e.accuracy = o("WAWebBaseModel").prop()),
            (e.speed = o("WAWebBaseModel").prop()),
            (e.degrees = o("WAWebBaseModel").prop()),
            (e.comment = o("WAWebBaseModel").prop()),
            (e.sequence = o("WAWebBaseModel").prop()),
            (e.shareDuration = o("WAWebBaseModel").prop()),
            (e.finalLat = o("WAWebBaseModel").prop()),
            (e.finalLng = o("WAWebBaseModel").prop()),
            (e.finalAccuracy = o("WAWebBaseModel").prop()),
            (e.finalThumbnail = o("WAWebBaseModel").prop()),
            (e.finalSpeed = o("WAWebBaseModel").prop()),
            (e.finalDegrees = o("WAWebBaseModel").prop()),
            (e.finalTimeOffset = o("WAWebBaseModel").prop()),
            (e.deprecatedMms3Url = o("WAWebBaseModel").prop()),
            (e.directPath = o("WAWebBaseModel").prop()),
            (e.mimetype = o("WAWebBaseModel").prop()),
            (e.duration = o("WAWebBaseModel").prop()),
            (e.filehash = o("WAWebBaseModel").prop()),
            (e.encFilehash = o("WAWebBaseModel").prop()),
            (e.size = o("WAWebBaseModel").prop()),
            (e.filename = o("WAWebBaseModel").prop()),
            (e.streamingSidecar = o("WAWebBaseModel").prop()),
            (e.mediaKey = o("WAWebBaseModel").prop()),
            (e.mediaKeyTimestamp = o("WAWebBaseModel").prop()),
            (e.pageCount = o("WAWebBaseModel").prop()),
            (e.isGif = o("WAWebBaseModel").prop()),
            (e.gifAttribution = o("WAWebBaseModel").prop()),
            (e.accessibilityLabel = o("WAWebBaseModel").prop()),
            (e.isViewOnce = o("WAWebBaseModel").prop()),
            (e.streamable = o("WAWebBaseModel").prop()),
            (e.width = o("WAWebBaseModel").prop()),
            (e.height = o("WAWebBaseModel").prop()),
            (e.thumbnailDirectPath = o("WAWebBaseModel").prop()),
            (e.thumbnailSha256 = o("WAWebBaseModel").prop()),
            (e.thumbnailEncSha256 = o("WAWebBaseModel").prop()),
            (e.thumbnailHeight = o("WAWebBaseModel").prop()),
            (e.thumbnailWidth = o("WAWebBaseModel").prop()),
            (e.metadataUrl = o("WAWebBaseModel").prop()),
            (e.waveform = o("WAWebBaseModel").prop()),
            (e.staticUrl = o("WAWebBaseModel").prop()),
            (e.stickerPackId = o("WAWebBaseModel").prop()),
            (e.stickerPackName = o("WAWebBaseModel").prop()),
            (e.stickerPackPublisher = o("WAWebBaseModel").prop()),
            (e.dashManifestUrl = o("WAWebBaseModel").prop()),
            (e.stickers = o("WAWebBaseModel").prop()),
            (e.trayIconFileName = o("WAWebBaseModel").prop()),
            (e.stickerPackSize = o("WAWebBaseModel").prop()),
            (e.stickerPackChannelOrigin = o("WAWebBaseModel").prop()),
            (e.mediaHandle = o("WAWebBaseModel").prop()),
            (e.scanLengths = o("WAWebBaseModel").prop()),
            (e.scansSidecar = o("WAWebBaseModel").prop()),
            (e.isFromTemplate = o("WAWebBaseModel").prop(!1)),
            (e.devicesAdded = o("WAWebBaseModel").prop()),
            (e.devicesRemoved = o("WAWebBaseModel").prop()),
            (e.isThisDeviceAdded = o("WAWebBaseModel").prop()),
            (e.firstFrameLength = o("WAWebBaseModel").prop()),
            (e.firstFrameSidecar = o("WAWebBaseModel").prop()),
            (e.isAnimated = o("WAWebBaseModel").prop()),
            (e.isAiSticker = o("WAWebBaseModel").prop()),
            (e.isLottie = o("WAWebBaseModel").prop()),
            (e.mediaPngThumbnail = o("WAWebBaseModel").prop()),
            (e.matchedText = o("WAWebBaseModel").prop()),
            (e.thumbnail = o("WAWebBaseModel").prop()),
            (e.thumbnailHQ = o("WAWebBaseModel").prop()),
            (e.richPreviewType = o("WAWebBaseModel").prop()),
            (e.doNotPlayInline = o("WAWebBaseModel").prop()),
            (e.rcat = o("WAWebBaseModel").prop()),
            (e.faviconMMSMetadata = o("WAWebBaseModel").prop()),
            (e.isScheduledMsg = o("WAWebBaseModel").prop()),
            (e.scheduledTimestampS = o("WAWebBaseModel").prop()),
            (e.title = o("WAWebBaseModel").prop()),
            (e.description = o("WAWebBaseModel").prop()),
            (e.isAdsMedia = o("WAWebBaseModel").prop(!1)),
            (e.paymentLinkMetadata = o("WAWebBaseModel").prop()),
            (e.qrUrl = o("WAWebBaseModel").prop()),
            (e.businessOwnerJid = o("WAWebBaseModel").prop()),
            (e.productId = o("WAWebBaseModel").prop()),
            (e.currencyCode = o("WAWebBaseModel").prop()),
            (e.priceAmount1000 = o("WAWebBaseModel").prop()),
            (e.salePriceAmount1000 = o("WAWebBaseModel").prop()),
            (e.retailerId = o("WAWebBaseModel").prop()),
            (e.url = o("WAWebBaseModel").prop()),
            (e.productImageCount = o("WAWebBaseModel").prop()),
            (e.sessionId = o("WAWebBaseModel").prop()),
            (e.pollName = o("WAWebBaseModel").prop()),
            (e.pollLoggingId = o("WAWebBaseModel").prop()),
            (e.pollOptions = o("WAWebBaseModel").prop()),
            (e.pollSelectableOptionsCount = o("WAWebBaseModel").prop()),
            (e.pollInvalidated = o("WAWebBaseModel").prop(!1)),
            (e.pollContentType = o("WAWebBaseModel").prop()),
            (e.pollType = o("WAWebBaseModel").prop()),
            (e.correctOptionIndex = o("WAWebBaseModel").prop()),
            (e.pollEndTime = o("WAWebBaseModel").prop()),
            (e.pollHideVoterNames = o("WAWebBaseModel").prop()),
            (e.pollAllowAddOption = o("WAWebBaseModel").prop()),
            (e.pollShuffleOptions = o("WAWebBaseModel").prop()),
            (e.pollNameHashHistory = o("WAWebBaseModel").prop()),
            (e.isSentCagPollCreation = o("WAWebBaseModel").prop(!1)),
            (e.pollUpdateParentKey = o("WAWebBaseModel").prop()),
            (e.encPollVote = o("WAWebBaseModel").prop()),
            (e.selectedOptionLocalIds = o("WAWebBaseModel").prop()),
            (e.pollVotesSnapshot = o("WAWebBaseModel").prop()),
            (e.quarantineExtractedText = o("WAWebBaseModel").prop()),
            (e.quarantineOriginalProtobuf = o("WAWebBaseModel").prop()),
            (e.senderTimestampMs = o("WAWebBaseModel").prop()),
            (e.latestEditMsgKey = o("WAWebBaseModel").prop(null)),
            (e.latestEditSenderTimestampMs = o("WAWebBaseModel").prop(null)),
            (e.editMsgType = o("WAWebBaseModel").prop()),
            (e.recipients = o("WAWebBaseModel").prop()),
            (e.broadcast = o("WAWebBaseModel").prop()),
            (e.quotedMsg = o("WAWebBaseModel").prop()),
            (e.quotedStanzaID = o("WAWebBaseModel").prop()),
            (e.quotedRemoteJid = o("WAWebBaseModel").prop()),
            (e.quotedParticipant = o("WAWebBaseModel").prop()),
            (e.quotedGroupSubject = o("WAWebBaseModel").prop()),
            (e.quotedParentGroupJid = o("WAWebBaseModel").prop()),
            (e.quotedType = o("WAWebBaseModel").prop()),
            (e.mentionedJidList = o("WAWebBaseModel").prop()),
            (e.reporterJidList = o("WAWebBaseModel").prop()),
            (e.groupMentions = o("WAWebBaseModel").prop()),
            (e.footer = o("WAWebBaseModel").prop()),
            (e.hydratedButtons = o("WAWebBaseModel").prop()),
            (e.buttons = o("WAWebBaseModel").session()),
            (e.hsmTag = o("WAWebBaseModel").prop()),
            (e.hsmCategory = o("WAWebBaseModel").prop()),
            (e.templateId = o("WAWebBaseModel").prop()),
            (e.eventName = o("WAWebBaseModel").prop()),
            (e.isEventCanceled = o("WAWebBaseModel").prop(!1)),
            (e.eventDescription = o("WAWebBaseModel").prop()),
            (e.eventJoinLink = o("WAWebBaseModel").prop()),
            (e.eventStartTime = o("WAWebBaseModel").prop()),
            (e.eventEndTime = o("WAWebBaseModel").prop()),
            (e.eventLocation = o("WAWebBaseModel").prop()),
            (e.eventInvalidated = o("WAWebBaseModel").prop(!1)),
            (e.eventIsScheduledCall = o("WAWebBaseModel").prop()),
            (e.eventExtraGuestsAllowed = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteId = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteTitle = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteStartTime = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteEndTime = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteCaption = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteIsCanceled = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteJpegThumbnail = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteCallLink = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteStatus = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteLocationName = o("WAWebBaseModel").prop()),
            (e.sharableEventInviteCoverImageHandle =
              o("WAWebBaseModel").prop()),
            (e.sharableEventInviteLastUpdatedTsUsec =
              o("WAWebBaseModel").prop()),
            (e.musicData = o("WAWebBaseModel").prop()),
            (e.selectedId = o("WAWebBaseModel").prop()),
            (e.selectedIndex = o("WAWebBaseModel").prop()),
            (e.selectedCarouselCardIndex = o("WAWebBaseModel").prop()),
            (e.multicast = o("WAWebBaseModel").prop()),
            (e.urlText = o("WAWebBaseModel").prop()),
            (e.urlNumber = o("WAWebBaseModel").prop()),
            (e.statusMentioned = o("WAWebBaseModel").prop()),
            (e.isWamoSub = o("WAWebBaseModel").prop()),
            (e.hasPaidPartnershipLabel = o("WAWebBaseModel").prop()),
            (e.aiProvenance = o("WAWebBaseModel").prop()),
            (e.experienceIds = o("WAWebBaseModel").prop()),
            (e.clearMedia = o("WAWebBaseModel").prop()),
            (e.isVcardOverMmsDocument = o("WAWebBaseModel").prop(!1)),
            (e.isCaptionByUser = o("WAWebBaseModel").prop()),
            (e.vcardList = o("WAWebBaseModel").prop()),
            (e.vcardFormattedName = o("WAWebBaseModel").prop()),
            (e.revokeSender = o("WAWebBaseModel").prop()),
            (e.protocolMessageKey = o("WAWebBaseModel").prop()),
            (e.futureproofBuffer = o("WAWebBaseModel").prop()),
            (e.futureproofParams = o("WAWebBaseModel").prop()),
            (e.futureproofType = o("WAWebBaseModel").prop()),
            (e.futureproofSubtype = o("WAWebBaseModel").prop()),
            (e.templateParams = o("WAWebBaseModel").prop()),
            (e.textColor = o("WAWebBaseModel").prop()),
            (e.backgroundColor = o("WAWebBaseModel").prop()),
            (e.font = o("WAWebBaseModel").prop()),
            (e.cannotBeRanked = o("WAWebBaseModel").prop()),
            (e.canBeReshared = o("WAWebBaseModel").prop()),
            (e.campaignId = o("WAWebBaseModel").prop()),
            (e.campaignDuration = o("WAWebBaseModel").prop()),
            (e.actionLink = o("WAWebBaseModel").prop()),
            (e.statusPSAReadTimestamp = o("WAWebBaseModel").prop()),
            (e.crosspostingInfo = o("WAWebBaseModel").prop()),
            (e.isForwarded = o("WAWebBaseModel").prop(!1)),
            (e.isQuestion = o("WAWebBaseModel").prop(!1)),
            (e.isSpoiler = o("WAWebBaseModel").prop(!1)),
            (e.questionReplyQuotedMessage = o("WAWebBaseModel").prop(null)),
            (e.questionResponsesCount = o("WAWebBaseModel").prop(0)),
            (e.myQuestionResponsesCount = o("WAWebBaseModel").prop(0)),
            (e.readQuestionResponsesCount = o("WAWebBaseModel").prop(0)),
            (e.forwardsCount = o("WAWebBaseModel").prop(0)),
            (e.starsCount = o("WAWebBaseModel").prop(0)),
            (e.forwardingScore = o("WAWebBaseModel").prop()),
            (e.forwardReachScore = o("WAWebBaseModel").prop(null)),
            (e.labels = o("WAWebBaseModel").prop()),
            (e.hasReaction = o("WAWebBaseModel").prop(!1)),
            (e.newsletterAdminProfile = o("WAWebBaseModel").prop(null)),
            (e.newsletterAdminProfileId = o("WAWebBaseModel").prop(null)),
            (e.resolvedNewsletterAdminProfile =
              o("WAWebBaseModel").session(null)),
            (e.newsletterAdminProfileReplacement =
              o("WAWebBaseModel").session(null)),
            (e.paymentCurrency = o("WAWebBaseModel").prop()),
            (e.paymentAmount1000 = o("WAWebBaseModel").prop()),
            (e.paymentMessageReceiverJid = o("WAWebBaseModel").prop()),
            (e.paymentTransactionTimestamp = o("WAWebBaseModel").prop()),
            (e.paymentStatus = o("WAWebBaseModel").prop()),
            (e.paymentTxnStatus = o("WAWebBaseModel").prop()),
            (e.paymentNoteMsg = o("WAWebBaseModel").prop()),
            (e.paymentRequestMessageKey = o("WAWebBaseModel").prop()),
            (e.paymentExpiryTimestamp = o("WAWebBaseModel").prop()),
            (e.paymentInviteServiceType = o("WAWebBaseModel").prop()),
            (e.ephemeralDuration = o("WAWebBaseModel").prop()),
            (e.ephemeralSettingTimestamp = o("WAWebBaseModel").prop()),
            (e.ephemeralOutOfSync = o("WAWebBaseModel").prop()),
            (e.ephemeralSharedSecret = o("WAWebBaseModel").prop()),
            (e.disappearingModeInitiator = o("WAWebBaseModel").prop()),
            (e.ephemeralSettingUser = o("WAWebBaseModel").prop()),
            (e.disappearingModeTrigger = o("WAWebBaseModel").prop()),
            (e.disappearingModeInitiatedByMe = o("WAWebBaseModel").prop()),
            (e.afterReadDuration = o("WAWebBaseModel").prop()),
            (e.expiredTimestamp = o("WAWebBaseModel").prop()),
            (e.parentMsgKey = o("WAWebBaseModel").prop()),
            (e.associationType = o("WAWebBaseModel").prop()),
            (e.pairedMediaType = o("WAWebBaseModel").prop()),
            (e.businessInteractionPills = o("WAWebBaseModel").prop()),
            (e.viewMode = o("WAWebBaseModel").prop()),
            (e.messageSecret = o("WAWebBaseModel").prop()),
            (e.originalSelfAuthor = o("WAWebBaseModel").prop()),
            (e.bizPrivacyStatus = o("WAWebBaseModel").prop()),
            (e.privacyModeWhenSent = o("WAWebBaseModel").prop()),
            (e.verifiedBizName = o("WAWebBaseModel").prop()),
            (e.inviteCode = o("WAWebBaseModel").prop()),
            (e.inviteCodeExp = o("WAWebBaseModel").prop()),
            (e.inviteGrp = o("WAWebBaseModel").prop()),
            (e.inviteGrpName = o("WAWebBaseModel").prop()),
            (e.inviteGrpJpegThum = o("WAWebBaseModel").prop()),
            (e.inviteGrpType = o("WAWebBaseModel").prop()),
            (e.threadIds = o("WAWebBaseModel").prop()),
            (e.aiThreadInfo = o("WAWebBaseModel").prop()),
            (e.sellerJid = o("WAWebBaseModel").prop()),
            (e.message = o("WAWebBaseModel").prop()),
            (e.orderTitle = o("WAWebBaseModel").prop()),
            (e.itemCount = o("WAWebBaseModel").prop()),
            (e.orderId = o("WAWebBaseModel").prop()),
            (e.surface = o("WAWebBaseModel").prop()),
            (e.status = o("WAWebBaseModel").prop()),
            (e.token = o("WAWebBaseModel").prop()),
            (e.totalAmount1000 = o("WAWebBaseModel").prop()),
            (e.totalCurrencyCode = o("WAWebBaseModel").prop()),
            (e.catalogType = o("WAWebBaseModel").prop()),
            (e.historySyncMetaData = o("WAWebBaseModel").prop()),
            (e.isSendFailure = o("WAWebBaseModel").prop()),
            (e.errorCode = o("WAWebBaseModel").prop()),
            (e.appStateSyncKeyShare = o("WAWebBaseModel").prop()),
            (e.appStateSyncKeyRequest = o("WAWebBaseModel").prop()),
            (e.appStateFatalExceptionNotification = o("WAWebBaseModel").prop()),
            (e.peerDataOperationRequestMessage = o("WAWebBaseModel").prop()),
            (e.peerDataOperationRequestResponseMessage =
              o("WAWebBaseModel").prop()),
            (e.broadcastParticipants = o("WAWebBaseModel").prop()),
            (e.broadcastEphSettings = o("WAWebBaseModel").prop()),
            (e.broadcastId = o("WAWebBaseModel").prop()),
            (e.smbClientCampaignId = o("WAWebBaseModel").prop()),
            (e.ctwaContext = o("WAWebBaseModel").prop()),
            (e.signupContext = o("WAWebBaseModel").prop()),
            (e.utm = o("WAWebBaseModel").session()),
            (e.list = o("WAWebBaseModel").prop()),
            (e.listResponse = o("WAWebBaseModel").prop()),
            (e.productListItemCount = o("WAWebBaseModel").prop()),
            (e.productHeaderImageRejected = o("WAWebBaseModel").prop(!1)),
            (e.agentId = o("WAWebBaseModel").prop()),
            (e.lastPlaybackProgress = o("WAWebBaseModel").prop(0)),
            (e.local = o("WAWebBaseModel").session(!1)),
            (e.search = o("WAWebBaseModel").session()),
            (e.$MsgImpl$p_1 = o("WAWebBaseModel").session()),
            (e.$MsgImpl$p_2 = o("WAWebBaseModel").session(function () {
              return new Map();
            })),
            (e.startOfDay = o("WAWebBaseModel").session()),
            (e.startOfDaySkew = o("WAWebBaseModel").session()),
            (e.quotedMsgKey = o("WAWebBaseModel").session()),
            (e.isQuotedMsgAvailable = o("WAWebBaseModel").session(!0)),
            (e.fromQuotedMsg = o("WAWebBaseModel").session(!1)),
            (e.senderObj = o("WAWebBaseModel").session()),
            (e.mediaData = o("WAWebBaseModel").session()),
            (e.forwardedFromWeb = o("WAWebBaseModel").session(!1)),
            (e.nonce = o("WAWebBaseModel").session()),
            (e.squelch = o("WAWebBaseModel").session()),
            (e.wamMessageSendReporter = o("WAWebBaseModel").session()),
            (e.wamMessageSendPerfReporter = o("WAWebBaseModel").session()),
            (e.pendingDeleteForMe = o("WAWebBaseModel").session(!1)),
            (e.isFadingOut = o("WAWebBaseModel").session(!1)),
            (e.isDynamicReplyButtonsMsg = o("WAWebBaseModel").prop(!1)),
            (e.dynamicReplyButtons = o("WAWebBaseModel").prop()),
            (e.replyButtons = o("WAWebBaseModel").session()),
            (e.buttonsResponse = o("WAWebBaseModel").prop()),
            (e.selectedButtonId = o("WAWebBaseModel").prop()),
            (e.headerType = o("WAWebBaseModel").prop()),
            (e.nativeFlowName = o("WAWebBaseModel").prop()),
            (e.nativeFlowButtons = o("WAWebBaseModel").prop()),
            (e.interactiveHeader = o("WAWebBaseModel").prop()),
            (e.interactiveType = o("WAWebBaseModel").prop()),
            (e.interactivePayload = o("WAWebBaseModel").prop()),
            (e.bloksWidget = o("WAWebBaseModel").prop()),
            (e.nativeFlowInteractiveMsg = o("WAWebBaseModel").prop()),
            (e.carouselCardsParsed = o("WAWebBaseModel").prop()),
            (e.carouselCards = o("WAWebBaseModel").session()),
            (e.isCarouselCard = o("WAWebBaseModel").prop(!1)),
            (e.parentMsgId = o("WAWebBaseModel").prop(null)),
            (e.callSilenceReason = o("WAWebBaseModel").prop(null)),
            (e.callOutcome = o("WAWebBaseModel").prop()),
            (e.isVideoCall = o("WAWebBaseModel").prop(!1)),
            (e.callDuration = o("WAWebBaseModel").prop(null)),
            (e.callCreator = o("WAWebBaseModel").prop(null)),
            (e.callParticipants = o("WAWebBaseModel").prop(null)),
            (e.isCallLink = o("WAWebBaseModel").prop(null)),
            (e.callLinkToken = o("WAWebBaseModel").prop(null)),
            (e.finalCallOutcome = o("WAWebBaseModel").prop()),
            (e.terminatedByDeviceSwitch = o("WAWebBaseModel").prop(null)),
            (e.screenedElsewhere = o("WAWebBaseModel").prop(null)),
            (e.selfOtherDeviceConnected = o("WAWebBaseModel").prop(null)),
            (e.switchEntryCallLogTime = o("WAWebBaseModel").prop()),
            (e.switchEntryEnded = o("WAWebBaseModel").prop()),
            (e.joinableCallId = o("WAWebBaseModel").prop()),
            (e.isVoiceChat = o("WAWebBaseModel").prop(null)),
            (e.bytesSent = o("WAWebBaseModel").prop(null)),
            (e.bytesReceived = o("WAWebBaseModel").prop(null)),
            (e.reactionParentKey = o("WAWebBaseModel").prop()),
            (e.reactionText = o("WAWebBaseModel").prop()),
            (e.reactionTimestamp = o("WAWebBaseModel").prop()),
            (e.targetMessageKey = o("WAWebBaseModel").prop()),
            (e.encIv = o("WAWebBaseModel").prop()),
            (e.encPayload = o("WAWebBaseModel").prop()),
            (e.replyCount = o("WAWebBaseModel").prop()),
            (e.pinParentKey = o("WAWebBaseModel").prop()),
            (e.pinMessageType = o("WAWebBaseModel").prop()),
            (e.pinSenderTimestampMs = o("WAWebBaseModel").prop()),
            (e.pinExpiryDuration = o("WAWebBaseModel").prop()),
            (e.revokeDuration = o("WAWebBaseModel").session()),
            (e.isMdHistoryMsg = o("WAWebBaseModel").prop(!1)),
            (e.openingEncryptionNoticeOrigin = o("WAWebBaseModel").prop()),
            (e.stickerSentTs = o("WAWebBaseModel").prop(0)),
            (e.isAvatar = o("WAWebBaseModel").prop(!1)),
            (e.stickerPremiumStatus = o("WAWebBaseModel").prop()),
            (e.stickerAudio = o("WAWebBaseModel").prop()),
            (e.emojis = o("WAWebBaseModel").prop()),
            (e.bizSource = o("WAWebBaseModel").prop()),
            (e.isSmbAutomated = o("WAWebBaseModel").prop()),
            (e.pmCampaignId = o("WAWebBaseModel").prop()),
            (e.decisionId = o("WAWebBaseModel").prop()),
            (e.sourceType = o("WAWebBaseModel").prop()),
            (e.decisionSources = o("WAWebBaseModel").prop()),
            (e.lastUpdateFromServerTs = o("WAWebBaseModel").prop(0)),
            (e.botEditType = o("WAWebBaseModel").prop()),
            (e.invokedBotWid = o("WAWebBaseModel").prop(null)),
            (e.botMessageSecret = o("WAWebBaseModel").prop()),
            (e.botFeedbackKind = o("WAWebBaseModel").prop()),
            (e.botFeedbackText = o("WAWebBaseModel").prop()),
            (e.botTargetSenderJid = o("WAWebBaseModel").prop()),
            (e.metaFrom = o("WAWebBaseModel").prop(null)),
            (e.botGroupParticipant = o("WAWebBaseModel").prop()),
            (e.botGroupParticipants = o("WAWebBaseModel").prop()),
            (e.bizBotType = o("WAWebBaseModel").prop(null)),
            (e.botPersonaId = o("WAWebBaseModel").prop()),
            (e.botDeepLinkToken = o("WAWebBaseModel").prop(null)),
            (e.aiMediaCollectionInfo = o("WAWebBaseModel").prop(null)),
            (e.expectedImageCount = o("WAWebBaseModel").prop(null)),
            (e.expectedVideoCount = o("WAWebBaseModel").prop(null)),
            (e.activeBotMsgStreamingInProgress =
              o("WAWebBaseModel").session(!1)),
            (e.botEditTimeoutID = o("WAWebBaseModel").session()),
            (e.lastBotEditBodyLength = o("WAWebBaseModel").session()),
            (e.botEditTargetId = o("WAWebBaseModel").session()),
            (e.botRespOrInvocationRevokeBotWid =
              o("WAWebBaseModel").session(null)),
            (e.botResponseTargetId = o("WAWebBaseModel").prop(null)),
            (e.botResponseId = o("WAWebBaseModel").prop(null)),
            (e.botMessageOrigins = o("WAWebBaseModel").prop(null)),
            (e.botPluginType = o("WAWebBaseModel").prop(null)),
            (e.botPluginReferenceIndex = o("WAWebBaseModel").prop(null)),
            (e.botPluginSearchProvider = o("WAWebBaseModel").prop(null)),
            (e.botPluginSearchUrl = o("WAWebBaseModel").prop(null)),
            (e.botPluginSearchQuery = o("WAWebBaseModel").prop(null)),
            (e.botPluginMaybeParent = o("WAWebBaseModel").prop(!1)),
            (e.botReelPluginThumbnailCdnUrl = o("WAWebBaseModel").prop(null)),
            (e.botMessageDisclaimerText = o("WAWebBaseModel").prop(null)),
            (e.botSessionTransparencyType = o("WAWebBaseModel").prop(null)),
            (e.botMetricsMetadata = o("WAWebBaseModel").prop(null)),
            (e.botMsgBodyType = o("WAWebBaseModel").prop(null)),
            (e.botModeSelection = o("WAWebBaseModel").prop(null)),
            (e.botModeOverride = o("WAWebBaseModel").prop(null)),
            (e.isSupportAIMessage = o("WAWebBaseModel").prop()),
            (e.supportCitations = o("WAWebBaseModel").prop()),
            (e.richResponse = o("WAWebBaseModel").prop()),
            (e.unifiedResponse = o("WAWebBaseModel").prop()),
            (e.unifiedResponseRawData = o("WAWebBaseModel").prop()),
            (e.unifiedResponseMutationMediaList = o("WAWebBaseModel").prop()),
            (e.botSignatureVerificationMetadata = o("WAWebBaseModel").prop()),
            (e.forwardedNewsletterMessageInfo = o("WAWebBaseModel").prop()),
            (e.forwardedAiBotMessageInfo = o("WAWebBaseModel").prop()),
            (e.encryptedData = o("WAWebBaseModel").prop()),
            (e.newsletterAdminInviteInfo = o("WAWebBaseModel").prop()),
            (e.newsletterFollowerInviteInfo = o("WAWebBaseModel").prop()),
            (e.reportingTokenInfo = o("WAWebBaseModel").prop()),
            (e.reportingTokenContentInfo = o("WAWebBaseModel").prop()),
            (e.plainProtobufBytes = o("WAWebBaseModel").session()),
            (e.preMatChat = o("WAWebBaseModel").session()),
            (e.senderWithDevice = o("WAWebBaseModel").session()),
            (e.isRetry = o("WAWebBaseModel").session(!1)),
            (e.isOffline = o("WAWebBaseModel").session()),
            (e.read = o("WAWebBaseModel").prop()),
            (e.memberLabelData = o("WAWebBaseModel").prop()),
            (e.hatchMetadataSync = o("WAWebBaseModel").prop(null)),
            (e.musicArtwork = o("WAWebBaseModel").prop()),
            (e.suspiciousHostChecksInitialized = o("WAWebBaseModel").session(
              o("WAUrlSpoofChecksWasmInstance")
                .isSuspiciousHostChecksInitialized,
            )),
            (e.$MsgImpl$p_3 = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.$MsgImpl$p_4 = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.$MsgImpl$p_5 = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.linksIndexParsed = o("WAWebBaseModel").session(0)),
            (e.$MsgImpl$p_6 = o("WAWebBaseModel").session()),
            (e.$MsgImpl$p_7 = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.$MsgImpl$p_8 = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.$MsgImpl$p_9 = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.phoneNumbersIndexParsed = o("WAWebBaseModel").session(0)),
            (e.waitForPhoneUploadPromise = o("WAWebBaseModel").session()),
            (e.requiresDirectConnection = o("WAWebBaseModel").prop(null)),
            (e.isGroupStatus = o("WAWebBaseModel").prop()),
            (e.isNewsletterStatus = o("WAWebBaseModel").prop()),
            (e.isOverwrittenByRevoke = o("WAWebBaseModel").session(!1)),
            (e.bizContentPlaceholderType = o("WAWebBaseModel").prop(null)),
            (e.hostedBizEncStateMismatch = o("WAWebBaseModel").prop(!1)),
            (e.aeaAutoUpgrade = o("WAWebBaseModel").prop()),
            (e.instantPlayedSelf = o("WAWebBaseModel").prop()),
            (e.senderOrRecipientAccountTypeHosted =
              o("WAWebBaseModel").prop(!1)),
            (e.placeholderCreatedWhenAccountIsHosted =
              o("WAWebBaseModel").prop(!1)),
            (e.limitSharing = o("WAWebBaseModel").prop()),
            (e.acp2Setting = o("WAWebBaseModel").prop()),
            (e.galaxyFlowWAMMessageId = o("WAWebBaseModel").prop()),
            (e.galaxyFlowQPLMessageId = o("WAWebBaseModel").prop()),
            (e.galaxyFlowDisabled = o("WAWebBaseModel").prop()),
            (e.signupCtaTapped = o("WAWebBaseModel").prop()),
            (e.groupHistoryBundleMessageKey = o("WAWebBaseModel").prop(null)),
            (e.groupHistoryBundleMetadata = o("WAWebBaseModel").prop(null)),
            (e.groupHistoryIndividualMessageInfo =
              o("WAWebBaseModel").prop(null)),
            (e.groupHistoryLastCountedMessageTimestamp =
              o("WAWebBaseModel").prop(null)),
            (e.nonJidMentions = o("WAWebBaseModel").prop(null)),
            (e.createdMediaDataOnInit = o("WAWebBaseModel").session(!1)),
            (e.createdMediaDataOnUpdate = o("WAWebBaseModel").session(!1)),
            (e.oldType = o("WAWebBaseModel").session()),
            (e.newType = o("WAWebBaseModel").session()),
            (e.typeOnInit = o("WAWebBaseModel").session()),
            (e.calledCiphertextDecrypted = o("WAWebBaseModel").session(!1)),
            (e.$MsgImpl$p_25 = r("WAWebDebounce")(function (e, t) {
              (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebMessageStoreService").MessageStoreService,
                  ).updateMessageTable
                : o("WAWebDBUpdateMessageTable").updateMessageTable)(e, {
                lastPlaybackProgress: t,
              });
            }, 500)),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.pendingAckUpdate_TESTONLY = function () {
            return this.$MsgImpl$p_10;
          }),
          (a.enqueueAckUpdate = function (t) {
            this.$MsgImpl$p_10.enqueue(t);
          }),
          (a.$MsgImpl$p_11 = function () {
            (this.$MsgImpl$p_12(),
              (!this.isViewOnce ||
                o("WAWebViewOnceState").isUnviewed(this.safe())) &&
                o("WAWebMediaMsgRegistration").registerMsg(this));
          }),
          (a.initialize = function () {
            var e;
            (t.prototype.initialize.call(this),
              (this.typeOnInit = this.type),
              this.plainProtobufBytes != null &&
                r("gkx")("8898") &&
                (this.plainProtobufBytes = void 0),
              this.carouselCardsParsed != null && this.$MsgImpl$p_13(),
              this.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
                this.listenTo(
                  this,
                  "change:carouselCardsParsed",
                  this.$MsgImpl$p_13,
                ),
              (this.$MsgImpl$p_10 = new (o(
                "WAWebPromiseQueue",
              ).PromiseQueue)()));
            var n = o("WAWebMsgModelUtils").getValidatedSender(this);
            (n &&
              (this.addChild(
                "senderObj",
                o("WAWebContactCollection").ContactCollection.gadd(
                  n.isUser() &&
                    !n.isFbidBot() &&
                    !n.isHosted() &&
                    !n.isNewsletter()
                    ? o("WAWebWidFactory").createWid(
                        n.isLid()
                          ? o("WAJids").toLidUserJid(n.user)
                          : o("WAJids").toPhoneUserJid(n.user),
                      )
                    : n,
                ),
              ),
              this.hsmTag ===
                o("WAWebBusinessHSMTypes").HSM_TAG_TYPE.MARKETING &&
                this.senderObj.setIsMarketingMessageThread(!0)),
              (this.mentionedJidList = this.mentionedJidList || []),
              (this.groupMentions = this.groupMentions || []),
              this.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
                this.listenToOnce(this, "change:type", this.$MsgImpl$p_14),
              (this.mediaObject = void 0),
              o("WAWebMsgModelUtils").typeIsMms(this) &&
                ((this.createdMediaDataOnInit = !0), this.$MsgImpl$p_11()),
              this.isViewOnce &&
                (this.listenTo(this, "change:ack", this.$MsgImpl$p_15),
                this.listenTo(
                  this.mediaData,
                  "change:mediaStage",
                  this.$MsgImpl$p_15,
                )),
              this.listenTo(this, "change:viewMode", this.$MsgImpl$p_16),
              o("WAWebViewModeUtils").isViewModeVisibleInSurface(
                o("WAWebViewMode.flow").ViewModeSurface.CHAT,
                this.viewMode,
              ) || this.$MsgImpl$p_16(),
              r("gkx")("26258") ||
                this.listenTo(this, "change:t", this.$MsgImpl$p_17),
              o("WAWebMsgGetters").getIsMetaBotResponse(this) &&
                this.listenTo(this, "change:botEditType", this.$MsgImpl$p_18),
              this.recvFresh &&
                (e = this.senderObj) != null &&
                (e = e.id) != null &&
                e.isBot() &&
                (this.botEditType == null &&
                  (this.botEditType = o("WAWebBotTypes").BotMsgEditType.FULL),
                (this.activeBotMsgStreamingInProgress = !0)),
              this.$MsgImpl$p_18());
          }),
          (a.$MsgImpl$p_17 = function () {
            Number.isInteger(this.t) ||
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "Invalid timestamp value in msg, raw ts value: ",
                      ", msgId: ",
                      ", msgType: ",
                      "_",
                      "",
                    ])),
                  this.t,
                  this.id.toString(),
                  this.type,
                  this.subtype,
                )
                .tags("date_marker")
                .sendLogs("Msg TS updated to invalid value");
          }),
          (a.$MsgImpl$p_16 = function () {
            var e,
              t,
              n =
                (e =
                  (t = o("WAWebFrontendMsgGetters").getMaybeChat(this)) == null
                    ? void 0
                    : t.msgs) != null
                  ? e
                  : this.$MsgImpl$p_1;
            (o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.CHAT,
              this.viewMode,
            )
              ? n == null || n.trigger("insert_msgs", [this], {})
              : (this.$MsgImpl$p_19(),
                this.$MsgImpl$p_20({ messageInHiddenViewMode: !0 }),
                this.$MsgImpl$p_21(n)),
              n == null || n.triggerChangeLast(null, n, {}));
          }),
          (a.$MsgImpl$p_21 = function (t) {
            if (
              (t == null || t.trigger("remove_msgs", [this], {}),
              this.$MsgImpl$p_1 !== t)
            ) {
              var e;
              (e = this.$MsgImpl$p_1) == null ||
                e.trigger("remove_msgs", [this], {});
            }
          }),
          (a.$MsgImpl$p_19 = function () {
            var e = o("WAWebFrontendMsgGetters").getEventType(this),
              t = this.parentMsgKey,
              n =
                this.recvFresh &&
                !o("WAWebMsgGetters").getIsSentByMe(this) &&
                (e === o("WAWebCommonMsgUtils").EventType.DEFAULT ||
                  e === o("WAWebCommonMsgUtils").EventType.SIGNIFICANT);
            if (t && n) {
              var r = this.getCollection().get(t);
              r &&
              o(
                "WAWebNotificationHelpers",
              ).eligibleMessagesForNotificationRetriggering.has(r.type)
                ? o("WAWebCmd").Cmd.alertNewMsg(r)
                : o("WALogger").LOG(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "Msg: #triggerNotificationForParentMessage: parentMsg for ",
                        " not found in MsgCollection or not eligible for notification re-triggering",
                      ])),
                    this.id.toString(),
                  );
            }
          }),
          (a.$MsgImpl$p_13 = function () {
            var e,
              t,
              n = this.carouselCardsParsed;
            if (!(n == null || r("WAWebWid").isNewsletter(this.id.remote))) {
              var a =
                  n.length >
                  o("WAWebInteractiveMessageCarouselConstants")
                    .MAX_CAROUSEL_CARDS
                    ? n.slice(
                        0,
                        o("WAWebInteractiveMessageCarouselConstants")
                          .MAX_CAROUSEL_CARDS,
                      )
                    : n,
                i =
                  (e =
                    (t = this.carouselCards) == null
                      ? void 0
                      : t.getCardsById()) != null
                    ? e
                    : {},
                l = [];
              for (var s of a) {
                var u = s.id.toString();
                if (i[u] != null) {
                  var c = i[u];
                  (c.set(s), l.push(c));
                } else {
                  var d = babelHelpers.extends({}, s);
                  l.push(d);
                }
              }
              var m = new (r("WAWebCarouselCardsCollection"))();
              (m.add(l),
                (this.carouselCards = m),
                this.getCollection().add(m.slice()));
            }
          }),
          (a.$MsgImpl$p_18 = function () {
            var e = this;
            if (
              this.subtype ===
              o("WAWebBotGenTypingIndicatorMsg")
                .BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE
            ) {
              var t = o(
                "WAWebBotGenTypingIndicatorMsg",
              ).getBotTypingIndicatorTimeout();
              (self.setTimeout(function () {
                e.delete();
              }, t),
                r("WAWebChangePresenceHandlerAction")({
                  id: this.id.remote,
                  type: "typing",
                }));
              return;
            }
            var n = this.botEditType;
            if (n != null) {
              var a = o(
                "WAWebBotGenTypingIndicatorMsg",
              ).getBotTypingIndicatorTimeout();
              switch (n) {
                case o("WAWebBotTypes").BotMsgEditType.LAST:
                case o("WAWebBotTypes").BotMsgEditType.FULL:
                  ((this.activeBotMsgStreamingInProgress = !1),
                    this.botEditTimeoutID != null &&
                      this.botEditTimeoutID !== 0 &&
                      self.clearTimeout(this.botEditTimeoutID),
                    n === o("WAWebBotTypes").BotMsgEditType.LAST &&
                      this.$MsgImpl$p_22());
                  return;
                default:
                  this.botEditTimeoutID = self.setTimeout(function () {
                    ((e.activeBotMsgStreamingInProgress = !1),
                      (e.botEditType = o("WAWebBotTypes").BotMsgEditType.LAST),
                      (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                        ? o("WAWebBackendRuntime").runtime(
                            o("WAWebMessageStoreService").MessageStoreService,
                          ).updateMessageTable
                        : o("WAWebDBUpdateMessageTable").updateMessageTable)(
                        e.id,
                        { botEditType: o("WAWebBotTypes").BotMsgEditType.LAST },
                      ));
                  }, a);
              }
            }
          }),
          (a.$MsgImpl$p_22 = function () {
            !this.recvFresh ||
              o("WAWebMsgGetters").getIsSentByMe(this) ||
              o("WAWebMsgGetters").getIsStatus(this) ||
              o("WAWebCmd").Cmd.alertNewMsg(this);
          }),
          (a.getMsgChunk = function (t) {
            return t != null
              ? this.$MsgImpl$p_2.get(t.toString())
              : this.$MsgImpl$p_1;
          }),
          (a.setMsgChunk = function (t, n) {
            n != null
              ? this.$MsgImpl$p_2.set(n.toString(), t)
              : (this.$MsgImpl$p_1 = t);
          }),
          (a.forEachThreadMsgChunk = function (t) {
            this.$MsgImpl$p_2.forEach(function (e, n) {
              t(e, n);
            });
          }),
          (a.getRawLinks = function () {
            return (
              this.type === o("WAWebMsgType").MSG_TYPE.REVOKED &&
                this.$MsgImpl$p_3.length > 0 &&
                this.clearRawLinks(),
              this.$MsgImpl$p_3
            );
          }),
          (a.setRawLinks = function (t) {
            t.length > 0 && (this.$MsgImpl$p_3 = t);
          }),
          (a.clearRawLinks = function () {
            ((this.$MsgImpl$p_3 = []), (this.linksIndexParsed = 0));
          }),
          (a.getRawPollOptionsToLinks = function () {
            return this.$MsgImpl$p_6;
          }),
          (a.setRawPollOptionsToLinks = function (t) {
            this.$MsgImpl$p_6 = t;
          }),
          (a.getRawHeaderLinks = function () {
            return this.$MsgImpl$p_4;
          }),
          (a.setRawHeaderLinks = function (t) {
            t.length > 0 && (this.$MsgImpl$p_4 = t);
          }),
          (a.getRawFooterLinks = function () {
            return this.$MsgImpl$p_5;
          }),
          (a.setRawFooterLinks = function (t) {
            t.length > 0 && (this.$MsgImpl$p_5 = t);
          }),
          (a.getRawPhoneNumbers = function () {
            return this.$MsgImpl$p_7;
          }),
          (a.setRawPhoneNumbers = function (t) {
            t.length > 0 && (this.$MsgImpl$p_7 = t);
          }),
          (a.clearRawPhoneNumbers = function () {
            ((this.$MsgImpl$p_7 = []), (this.phoneNumbersIndexParsed = 0));
          }),
          (a.getRawHeaderPhoneNumbers = function () {
            return this.$MsgImpl$p_8;
          }),
          (a.setRawHeaderPhoneNumbers = function (t) {
            t.length > 0 && (this.$MsgImpl$p_8 = t);
          }),
          (a.getRawFooterPhoneNumbers = function () {
            return this.$MsgImpl$p_9;
          }),
          (a.setRawFooterPhoneNumbers = function (t) {
            t.length > 0 && (this.$MsgImpl$p_9 = t);
          }),
          (a.$MsgImpl$p_12 = function () {
            this.addChild("mediaData", new (r("WAWebMediaData"))());
          }),
          (a.isUnsentPhoneMsg = function () {
            return (
              !this.local &&
              o("WAWebMsgGetters").getIsSentByMe(this) &&
              this.ack < o("WAWebAck").ACK.SENT
            );
          }),
          (a.resumeRemoteUpload = async function () {
            if (o("WAWebMsgGetters").getIsNewsletterMsg(this)) {
              var e = await o("WAWebMediaResumeUploadMsg").resumeUploadMsg(
                this,
              );
              return e == null ? void 0 : e.messageSendResult;
            }
            return (
              this.isUnsentPhoneMsg() &&
                (r("justknobx")._("1230")
                  ? o(
                      "WAWebDualUploadsAssociationTypes",
                    ).isDualUploadAssociationType(this.associationType) ||
                    (o("WALogger").LOG(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "resumeRemoteUpload: ",
                          " unsent on the phone, asking the user to send it from there",
                        ])),
                      this.type,
                    ),
                    o("WAWebModalManager").ModalManager.openAlert(
                      h.jsx(r("WAWebUnsentPhoneMsgModal.react"), {}),
                    ))
                  : (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                      ? o("WAWebBackendRuntime").runtime(
                          o("WAWebMessageSendService").MessageSendService,
                        ).sendMsgRecord
                      : o("WAWebSendMsgRecordAction").sendMsgRecord)(this)),
              this.forceDownloadMediaEvenIfExpensive()
            );
          }),
          (a.cancelDownload = function () {
            o("WAWebMediaCancelDownloadMsg").cancelDownloadMsg(this);
          }),
          (a.resumeUpload = function () {
            return (
              this.mediaData.mediaStage !==
                o("WAWebMediaTypes").MediaDataStage.NEED_UPLOAD &&
                o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "resumeUpload called while state was ",
                        "",
                      ])),
                    this.mediaData.mediaStage,
                  )
                  .sendLogs("resume-non-need-upload"),
              o("WAWebUserMessageSendReporter").startManualRetrySendReport(
                this,
              ),
              o("WAWebMediaResumeUploadMsg")
                .resumeUploadMsg(this)
                .then(function (e) {
                  return e == null ? void 0 : e.messageSendResult;
                })
            );
          }),
          (a.cancelUpload = function () {
            o("WAWebMediaCancelUploadMsg").cancelUploadMsg(this);
          }),
          (a.forceDownloadMediaEvenIfExpensive = function () {
            return this.downloadMedia({
              downloadEvenIfExpensive: !0,
              rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
                .MSG_CLICK,
              isUserInitiated: !0,
            });
          }),
          (a.downloadMedia = function (t) {
            var e = this,
              n;
            if (o("WAWebFrontendMsgGetters").getAsRevoked(this))
              return Promise.resolve(void 0);
            var a = t.downloadEvenIfExpensive,
              i = t.isAutoDownload,
              l = t.isUserInitiated,
              s = t.rmrReason,
              u = t.shouldSequenceDownload,
              c = t.shouldThrowAbortError,
              d = t.sourceMsg;
            if (
              !l &&
              !o("WAWebMsgModelPropUtils").isTrustedForAutoDownload(this, d)
            )
              return Promise.resolve(void 0);
            if (
              !o("WAWebMsgGetters").getIsStatus(this) &&
              !o("WAWebMsgGetters").getIsNewsletterMsg(this) &&
              o("WAWebFrontendMsgGetters")
                .getChat(this)
                .isSuspendedOrTerminated() &&
              o("WAWebMiscGatingUtils").isGroupSuspendV2Enabled()
            )
              return (
                l &&
                  (o("WAWebModalManager").ModalManager.close(),
                  o("WDSDialogBridge").openWDSDialog(
                    h.jsx(
                      o("WAWebSuspendedGroupMediaDownloadFailureModalLoadable")
                        .SuspendedGroupMediaDownloadFailureModalLoadable,
                      {},
                    ),
                  )),
                Promise.resolve(void 0)
              );
            if (
              (o("WAWebFrontendMsgGetters").getAsMms(this) ||
                o("WALogger")
                  .ERROR(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "id: ",
                        " type: ",
                        "",
                      ])),
                    this.id.toString(),
                    this.type,
                  )
                  .sendLogs("media-fault: downloadMedia msg is not mms type"),
              this.isUnsentPhoneMsg())
            ) {
              var p = this.waitForPhoneUploadPromise;
              return (
                p ||
                  (p = this.waitForPhoneUploadPromise =
                    r("WAWebEventsWaitForBbEvent")(
                      this.mediaData,
                      ["change:mediaStage", "change:filehash"],
                      function () {
                        return !!e.mediaData.filehash && !e.isUnsentPhoneMsg();
                      },
                    ).then(function () {
                      e.waitForPhoneUploadPromise = null;
                    })),
                p.then(function () {
                  return e.downloadMedia(t);
                })
              );
            }
            return o("WAWebMediaDownloadMsg").downloadMsg({
              msg: this,
              isUserClick:
                s ===
                o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
                  .MSG_CLICK,
              downloadEvenIfExpensive: a,
              rmrReason: s,
              rmrData: this.$MsgImpl$p_23(s),
              mode: l ? "manual" : "auto",
              isAutoDownload: i,
              chatWid:
                (n = o("WAWebFrontendMsgGetters").getMaybeChat(this)) == null
                  ? void 0
                  : n.id,
              shouldSequenceDownload: u,
              shouldThrowAbortError: c,
            });
          }),
          (a.$MsgImpl$p_23 = function (t) {
            var e = { webcRmrReason: t, webcMessageT: this.t },
              n = o("WAWebFrontendMsgGetters").getMaybeChat(this);
            if (n) {
              ((e.webcChatType = o(
                "WAWebChatModelDerivedMethods",
              ).getWebcChatTypeFn(n)),
                n.initialIndex != null &&
                  (e.webcChatPosition = n.initialIndex));
              var r = this.$MsgImpl$p_1;
              r &&
                r === n.msgs &&
                (e.webcMessageIndex = r.length - r.indexOf(this) - 1);
            }
            return e;
          }),
          (a.applyUpdate = function (t) {
            var e = this;
            return (
              t.type &&
                this.type !== t.type &&
                ((this.oldType = this.type), (this.newType = t.type)),
              t.type &&
              this.type !== t.type &&
              o("WAWebMsgModelUtils").typeIsMms(t)
                ? (!o("WAWebCommonMsgUtils").isPlaceholderMsg(this.type) &&
                    !o("WAWebMsgGetters").getIsFutureproof(this) &&
                    !o("WAWebCommonMsgUtils").isQuarantinedMsg(this.type) &&
                    o("WALogger")
                      .ERROR(
                        p ||
                          (p = babelHelpers.taggedTemplateLiteralLoose([
                            "updated ",
                            " from ",
                            " to ",
                            "",
                          ])),
                        this.id.toString(),
                        this.type,
                        String(t.type),
                      )
                      .sendLogs("invalid-type-update"),
                  this.registerAndPrepMedia(t).then(function () {
                    e.set(t);
                  }))
                : (this.set(t), Promise.resolve())
            );
          }),
          (a.registerAndPrepMedia = async function (t) {
            ((this.createdMediaDataOnUpdate = !0),
              this.$MsgImpl$p_12(),
              o("WAWebMediaMsgRegistration").registerMsgEarly(this, t));
            try {
              await o("WAWebMediaMsgRegistration").prepareMsg(this);
            } catch (e) {
              throw (
                o("WALogger")
                  .ERROR(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose(["error"])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("preregister-error"),
                e
              );
            }
          }),
          (a.waitForPrep = async function () {
            var e = o("WAWebMsgModelUtils").typeIsMms(this);
            e &&
              this.mediaData == null &&
              (o("WALogger").ERROR(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "Msg: waitForPrep called while mediaData was null. id: ",
                    `
            createdMediaDataOnInit: `,
                    ", createdMediaDataOnUpdate: ",
                    `,
            type on init: `,
                    ", type before change: ",
                    ", type after change: ",
                    `
            calledCiphertextDecrypted: `,
                    "",
                  ])),
                this.id.toString(),
                this.createdMediaDataOnInit,
                this.createdMediaDataOnUpdate,
                this.typeOnInit,
                this.oldType,
                this.newType,
                this.calledCiphertextDecrypted,
              ),
              this.$MsgImpl$p_11());
            var t = e
              ? o("WAWebMediaMsgRegistration").prepareMsg(this)
              : Promise.resolve();
            return t;
          }),
          (a.$MsgImpl$p_20 = function (t) {
            var e = this.$MsgImpl$p_24().get(this.id.remote);
            if (e) {
              var n;
              ((this.id.remote.isBot() ||
                o("WAWebBizBotProfileUtils").isBizBot3pBusinessProfile(
                  e.contact.businessProfile,
                )) &&
                this.subtype ===
                  o("WAWebBotGenTypingIndicatorMsg")
                    .BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE &&
                e.botInitialTypingIndicatorMsgId &&
                e.botInitialTypingIndicatorMsgId.equals(this.id) &&
                e.set({ botInitialTypingIndicatorMsgId: null }, { silent: !0 }),
                e.unreadMsgAnchor === this && (e.unreadMsgAnchor = void 0));
              var r =
                (t == null ? void 0 : t.messageInHiddenViewMode) === !0 ||
                !t ||
                !t.doNotResetLastReceived;
              if (r && e.lastReceivedKey === this.id) {
                var a = void 0,
                  i = o("WAWebChatGetMessage").getLastReceivedMsg(e);
                (i && (a = i.id), (e.lastReceivedKey = a));
              }
              (n = e.composeQuotedMsg) != null &&
                n.id.equals(this.id) &&
                (t == null ? void 0 : t.messageInHiddenViewMode) !== !0 &&
                (e.composeQuotedMsg = null);
            }
          }),
          (a.delete = function (n) {
            (t.prototype.delete.call(this),
              this.botEditTimeoutID != null &&
                this.botEditTimeoutID !== 0 &&
                self.clearTimeout(this.botEditTimeoutID),
              o("WAWebStarredMsgCollection").AllStarredMsgsCollection.remove(
                this,
              ),
              o(
                "WAWebPinInChatCollection",
              ).PinInChatCollection.deleteByParentMessageKey(this.id),
              o("WAWebMsgModelUtils").typeIsMms(this) &&
                o("WAWebMediaMsgRegistration").deregisterMsg(this));
            var e = this.getCollection();
            (o("WAWebMessageAssociationUIUtils")
              .getHiddenAssociatedMessages(this.id)
              .forEach(function (e) {
                e.delete();
              }),
              e.remove(this.id),
              o("WAWebMsgModelUtils").hideParentMessageInChat(this, {
                duringDetach: !1,
              }),
              this.$MsgImpl$p_1 &&
                this.$MsgImpl$p_1.remove(
                  this.id,
                  {},
                  !!(n != null && n.skipUpdatingSortTime),
                ));
            for (var r of this.$MsgImpl$p_2.values())
              r.remove(this.id, {}, !!(n != null && n.skipUpdatingSortTime));
            (this.$MsgImpl$p_2.clear(),
              this.$MsgImpl$p_20(n),
              o("WAWebMsgGetters").clearMsgGetterCacheFor(this),
              o("WAWebFrontendMsgGetters").clearFrontendMsgGetterCacheFor(
                this,
              ));
          }),
          (a.msgContextInfo = function (n) {
            var t = this.toJSON(),
              r = t.ack,
              a = t.author,
              i = t.botMetricsMetadata,
              l = t.broadcast,
              s = t.buttons,
              u = t.from,
              c = t.hatchMetadataSync,
              d = t.id,
              m = t.invis,
              p = t.isNewMsg,
              _ = t.isSmbAutomated,
              f = t.latestEditMsgKey,
              g = t.latestEditSenderTimestampMs,
              h = t.multicast,
              y = t.notifyName,
              C = t.quotedMsg,
              b = t.quotedParticipant,
              v = t.quotedRemoteJid,
              S = t.quotedStanzaID,
              R = t.quotedType,
              L = t.recipients,
              E = t.recvFresh,
              k = t.replyButtons,
              I = t.senderObj,
              T = t.star,
              D = t.t,
              x = t.to,
              $ = babelHelpers.objectWithoutPropertiesLoose(t, e),
              P = this.id,
              N = null;
            n && !P.remote.equals(n) && (N = P.remote);
            var M =
              o("WAWebMsgModelUtils").getQuotedParticipantForContextInfo(this);
            return {
              quotedMsg: $,
              quotedParticipant: M,
              quotedStanzaID: P.id,
              quotedRemoteJid: N,
            };
          }),
          (a.updateAck = async function (t, n) {
            n === void 0 && (n = !1);
            var e = this.ack,
              r = o("WAWebFrontendMsgGetters").getMaybeChat(this);
            if (
              !(
                !o("WAWebMsgGetters").getIsStatus(this) &&
                r != null &&
                o("WAWebChatGetters").getIsGroup(r) &&
                this.isMdHistoryMsg &&
                t >= o("WAWebAck").ACK.RECEIVED &&
                this.id.fromMe
              )
            ) {
              var a = this.id;
              if (this.id.remote.isStatus()) {
                var i = await o(
                  "WAWebMessageReceiptUtils",
                ).fixStatusReceiptKeys([a]);
                a = i[0];
              }
              typeof t == "number" &&
              (e === void 0 || t > e || t === o("WAWebAck").ACK.FAILED)
                ? ((this.ack = t),
                  n ||
                    this.$MsgImpl$p_10.enqueue(function () {
                      return (
                        o("WAWebBackendRuntime").isWebDiBackendEnabled()
                          ? o("WAWebBackendRuntime").runtime(
                              o("WAWebMessageStoreService").MessageStoreService,
                            ).updateMessageTable
                          : o("WAWebDBUpdateMessageTable").updateMessageTable
                      )(a, { ack: t });
                    }))
                : t === o("WAWebAck").ACK.FAILED &&
                  this.ack === o("WAWebAck").ACK.CLOCK &&
                  ((this.ack = o("WAWebAck").ACK.FAILED),
                  this.$MsgImpl$p_10.enqueue(function () {
                    return (
                      o("WAWebBackendRuntime").isWebDiBackendEnabled()
                        ? o("WAWebBackendRuntime").runtime(
                            o("WAWebMessageStoreService").MessageStoreService,
                          ).updateMessageTable
                        : o("WAWebDBUpdateMessageTable").updateMessageTable
                    )(a, { ack: t });
                  }));
            }
          }),
          (a.updateNFMButtonsState = function (t) {
            return (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebMessageStoreService").MessageStoreService,
                  ).updateMessageTable
                : o("WAWebDBUpdateMessageTable").updateMessageTable
            )(this.id, { galaxyFlowDisabled: t });
          }),
          (a.updateLastPlaybackProgress = function (t) {
            ((this.lastPlaybackProgress = t), this.$MsgImpl$p_25(this.id, t));
          }),
          (a.$MsgImpl$p_14 = function () {
            if (
              ((this.calledCiphertextDecrypted = !0),
              !o("WAWebMsgGetters").getIsStatus(this))
            ) {
              var e = o("WAWebFrontendMsgGetters").getChat(this),
                t = e.msgs.length,
                n = e.msgs.indexOf(this);
              n !== -1 &&
                t - n <= 10 &&
                !o("WAWebMsgGetters").getIsSentByMe(this) &&
                o("WAWebCmd").Cmd.alertNewMsg(this);
            }
          }),
          (a.$MsgImpl$p_15 = function () {
            if (this.isViewOnce && this.mediaData != null) {
              var e =
                  o("WAWebMsgGetters").getIsSentByMe(this) &&
                  this.ack >= o("WAWebAck").ACK.SENT &&
                  this.mediaData.mediaStage ===
                    o("WAWebMediaTypes").MediaDataStage.RESOLVED,
                t =
                  !o("WAWebMsgGetters").getIsSentByMe(this) &&
                  this.ack >= o("WAWebAck").ACK.PLAYED;
              (e || t) &&
                (this.stopListening(this, "change:ack", this.$MsgImpl$p_15),
                this.stopListening(
                  this.mediaData,
                  "change:mediaStage",
                  this.$MsgImpl$p_15,
                ),
                o("WAWebMediaMsgRegistration").deregisterMsg(this));
            }
          }),
          (a.getCollection = function () {
            return o("WAWebMsgCollection").MsgCollection;
          }),
          (a.$MsgImpl$p_24 = function () {
            return o("WAWebMsgGetters").getIsNewsletterMsg(this)
              ? r("WAWebNewsletterCollection")
              : o("WAWebChatCollection").ChatCollection;
          }),
          (a.safe = function () {
            return this;
          }),
          (a.unsafe = function () {
            return this;
          }),
          (a.detachAssociatedMsg = function () {
            (o("WAWebMsgModelUtils").hideParentMessageInChat(this, {
              duringDetach: !0,
            }),
              this.set({
                viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
                associationType: null,
                parentMsgKey: null,
              }));
          }),
          n
        );
      })(o("WAWebBaseModel").BaseModel);
    ((y.Proxy = "msg"),
      (y.idClass = r("WAWebMsgKey")),
      (y.kind = "__MOCKED_KIND__"));
    var C = o("WAWebBaseModel").defineModel(y);
    l.Msg = C;
  },
  98,
);
