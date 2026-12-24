__d(
  "WAWebChatModel",
  [
    "fbt",
    "WAFilteredCatch",
    "WAInOrderPromiseQueue",
    "WALogger",
    "WAPromiseDelays",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebAck",
    "WAWebAddonService",
    "WAWebAiThreadCollection",
    "WAWebAlarm",
    "WAWebAppTracker",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebBaseModel",
    "WAWebBizAiAgentGating",
    "WAWebBizAiHandoffRemoval",
    "WAWebBizLabelUtils",
    "WAWebBotGating",
    "WAWebBotProfileCollection",
    "WAWebBotUtils",
    "WAWebBroadcastMetadataCollection",
    "WAWebChatAssignmentCollection",
    "WAWebChatAssignmentGatingUtils",
    "WAWebChatCollection",
    "WAWebChatConstants",
    "WAWebChatDocMsgsCollection",
    "WAWebChatEntryPoint",
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebChatLinkMsgsCollection",
    "WAWebChatLoadMessages",
    "WAWebChatMedia",
    "WAWebChatMediaMsgsCollection",
    "WAWebChatMessageSearch",
    "WAWebChatModelDerivedMethods",
    "WAWebChatParticipantColor",
    "WAWebChatShowUnreadInTitle",
    "WAWebChatSquelchConstants",
    "WAWebChatStoreService",
    "WAWebChatThemeGatingUtils",
    "WAWebChatThemeValue",
    "WAWebChatTrust",
    "WAWebChatTrustReason",
    "WAWebChatUnreadMentions",
    "WAWebChatUpdates",
    "WAWebChatViewMode.flow",
    "WAWebCmd",
    "WAWebCollectionConstants",
    "WAWebConnGetters",
    "WAWebConnModel",
    "WAWebContactCollection",
    "WAWebContactStoreService",
    "WAWebDBEphemeralMessage",
    "WAWebDBUpdateChatTable",
    "WAWebDBUpdateContactTable",
    "WAWebDebounce",
    "WAWebDecrementThreadUnreadCountsAction",
    "WAWebEventMsgsCollection",
    "WAWebFavoriteCollection",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebFrontendMsgGetters",
    "WAWebGetters",
    "WAWebGroupMetadataCollection",
    "WAWebGroupMetadataGetters",
    "WAWebGroupSafetyCheckUtils",
    "WAWebHandleNewMsgAction",
    "WAWebInboundMsgChatKey",
    "WAWebInboundMsgDrainActiveChat",
    "WAWebInstantMsgTypes",
    "WAWebInstantsExpiry",
    "WAWebL10N",
    "WAWebLidMigrationUtils",
    "WAWebLimitSharingModelUtils",
    "WAWebMediaMsgRegistration",
    "WAWebMemoryPressureCacheRegistry",
    "WAWebMessageStoreService",
    "WAWebMsgDataFromModel",
    "WAWebMsgGetters",
    "WAWebMsgLinks",
    "WAWebMsgType",
    "WAWebMuteCollection",
    "WAWebNewsletterCollection",
    "WAWebNewsletterMetadataCollection",
    "WAWebNewsletterMetadataGetters",
    "WAWebNoop",
    "WAWebOTPLoggingHelper",
    "WAWebPresenceChatAction",
    "WAWebPresenceCollection",
    "WAWebRequestDeleteAddOns",
    "WAWebSendNotSpamAction",
    "WAWebStarredMsgCollection",
    "WAWebSuperChatMsgs",
    "WAWebThreadsGating",
    "WAWebTos",
    "WAWebTrustedContactsUtils",
    "WAWebUnreadMentionMetadataModel",
    "WAWebUpdateDraftMessageChatAction",
    "WAWebUpdateLastAddOnPreviewChatAction",
    "WAWebUserUtils",
    "WAWebValidateLidChat",
    "WAWebViewOnceState",
    "WAWebViewRepliesCollection",
    "WAWebWid",
    "getErrorSafe",
    "gkx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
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
      C = 1e3,
      b = new WeakMap(),
      v = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.id = o("WAWebBaseModel").prop()),
            (e.accountLid = o("WAWebBaseModel").prop()),
            (e.t = o("WAWebBaseModel").prop()),
            (e.unreadCount = o("WAWebBaseModel").prop(0)),
            (e.unreadDividerOffset = o("WAWebBaseModel").prop(0)),
            (e.archive = o("WAWebBaseModel").prop()),
            (e.isReadOnly = o("WAWebBaseModel").prop()),
            (e.isLocked = o("WAWebBaseModel").prop()),
            (e.isAnnounceGrpRestrict = o("WAWebBaseModel").prop()),
            (e.modifyTag = o("WAWebBaseModel").prop()),
            (e.muteExpiration = o("WAWebBaseModel").prop(0)),
            (e.mentionAllMuteExpiration = o("WAWebBaseModel").prop()),
            (e.callMuteExpiration = o("WAWebBaseModel").prop()),
            (e.isAutoMuted = o("WAWebBaseModel").prop(!1)),
            (e.wallpaper = o("WAWebBaseModel").prop()),
            (e.showDoodle = o("WAWebBaseModel").prop()),
            (e.chatThemeId = o("WAWebBaseModel").prop()),
            (e.colorSchemeId = o("WAWebBaseModel").prop()),
            (e.stockWallpaperImageId = o("WAWebBaseModel").prop()),
            (e.wallpaperValue = o("WAWebBaseModel").prop()),
            (e.chatThemeValue = o("WAWebBaseModel").prop()),
            (e.name = o("WAWebBaseModel").prop()),
            (e.notSpam = o("WAWebBaseModel").prop()),
            (e.notSpamReason = o("WAWebBaseModel").prop()),
            (e.pin = o("WAWebBaseModel").prop()),
            (e.changeNumberOldJid = o("WAWebBaseModel").prop()),
            (e.changeNumberNewJid = o("WAWebBaseModel").prop()),
            (e.lastReceivedKey = o("WAWebBaseModel").prop()),
            (e.capiThreadControl = o("WAWebBaseModel").prop()),
            (e.isAiHandoff = o("WAWebBaseModel").prop()),
            (e.aiHandoffRemovalExpiry = o("WAWebBaseModel").prop()),
            (e.aiHandoffStartedAt = o("WAWebBaseModel").prop()),
            (e.aiLastHandoffActor = o("WAWebBaseModel").prop()),
            (e.suggestedRepliesEnabled = o("WAWebBaseModel").prop()),
            (e.capiCallingPermissionType = o("WAWebBaseModel").prop()),
            (e.ephemeralDuration = o("WAWebBaseModel").prop()),
            (e.ephemeralSettingTimestamp = o("WAWebBaseModel").prop()),
            (e.afterReadDuration = o("WAWebBaseModel").prop()),
            (e.disappearingModeInitiator = o("WAWebBaseModel").prop()),
            (e.disappearingModeTrigger = o("WAWebBaseModel").prop()),
            (e.disappearingModeInitiatedByMe = o("WAWebBaseModel").prop()),
            (e.aeaThreadState = o("WAWebBaseModel").prop()),
            (e.createdLocally = o("WAWebBaseModel").prop()),
            (e.chatViewMode = o("WAWebBaseModel").prop(
              o("WAWebChatViewMode.flow").ChatViewModeType.VISIBLE,
            )),
            (e.pendingAction = o("WAWebBaseModel").session()),
            (e.formattedTitle = o("WAWebBaseModel").session()),
            (e.active = o("WAWebBaseModel").session()),
            (e.pausedTimerId = o("WAWebBaseModel").session()),
            (e.presenceResendTimerId = o("WAWebBaseModel").session()),
            (e.recording = o("WAWebBaseModel").session()),
            (e.typing = o("WAWebBaseModel").session()),
            (e.colors = o("WAWebBaseModel").session()),
            (e.attachMediaContents = o("WAWebBaseModel").session()),
            (e.draftAttachMediaContentsSortTs = o("WAWebBaseModel").session()),
            (e.isCameraCaptureDrawerOpen = o("WAWebBaseModel").session(!1)),
            (e.isComposingPoll = o("WAWebBaseModel").session(!1)),
            (e.pttRecordingSession = o("WAWebBaseModel").session()),
            (e.squelch = o("WAWebBaseModel").session()),
            (e.reactionSquelch = o("WAWebBaseModel").session()),
            (e.pendingSeenCount = o("WAWebBaseModel").session(0)),
            (e.markedUnread = o("WAWebBaseModel").session()),
            (e.trusted = o("WAWebBaseModel").session()),
            (e.groupSafetyChecked = o("WAWebBaseModel").session()),
            (e.canSend = o("WAWebBaseModel").session()),
            (e.showUnreadInTitle = o("WAWebBaseModel").session(!1)),
            (e.activeUnreadCount = o("WAWebBaseModel").session()),
            (e.isFavorite = o("WAWebBaseModel").session(!1)),
            (e.promises = o("WAWebBaseModel").session(function () {
              return {};
            })),
            (e.ftsCache = o("WAWebBaseModel").session(function () {
              return {};
            })),
            (e.composeQuotedMsg = o("WAWebBaseModel").session()),
            (e.composeQuotedMsgRemoteJid = o("WAWebBaseModel").session()),
            (e.quotedMsgAdminGroupJid = o("WAWebBaseModel").session()),
            (e.quotedMsgAdminGroupSubject = o("WAWebBaseModel").session()),
            (e.quotedMsgAdminParentGroupJid = o("WAWebBaseModel").session()),
            (e.groupMetadata = o("WAWebBaseModel").session()),
            (e.broadcastMetadata = o("WAWebBaseModel").session()),
            (e.broadcastRecipientCount = o("WAWebBaseModel").session(0)),
            (e.bbProEntrypointEnabled = o("WAWebBaseModel").session(!1)),
            (e.newsletterMetadata = o("WAWebBaseModel").session()),
            (e.presence = o("WAWebBaseModel").session()),
            (e.mute = o("WAWebBaseModel").session()),
            (e.contact = o("WAWebBaseModel").session()),
            (e.mediaCount = o("WAWebBaseModel").session(0)),
            (e.linkCount = o("WAWebBaseModel").session(0)),
            (e.docCount = o("WAWebBaseModel").session(0)),
            (e.productCount = o("WAWebBaseModel").session(0)),
            (e.pendingDeleteForMeCount = o("WAWebBaseModel").session(0)),
            (e.previewActivityVersion = o("WAWebBaseModel").session(0)),
            (e.isParentGroup = o("WAWebBaseModel").session()),
            (e.groupType = o("WAWebBaseModel").session()),
            (e.hasCapi = o("WAWebBaseModel").session()),
            (e.unreadMentionsOfMe = o("WAWebBaseModel").prop()),
            (e.unreadMentionCount = o("WAWebBaseModel").prop()),
            (e.hasUnreadMention = o("WAWebBaseModel").prop(!1)),
            (e.archiveAtMentionViewedInDrawer = o("WAWebBaseModel").prop(!1)),
            (e.hasChatBeenOpened = o("WAWebBaseModel").prop(!1)),
            (e.tcToken = o("WAWebBaseModel").prop()),
            (e.tcTokenTimestamp = o("WAWebBaseModel").prop()),
            (e.tcTokenSenderTimestamp = o("WAWebBaseModel").prop()),
            (e.msgUnsyncedButtonReplyMsgs = o("WAWebBaseModel").prop()),
            (e.endOfHistoryTransfer = o("WAWebBaseModel").session(!1)),
            (e.endOfHistoryTransferType = o("WAWebBaseModel").prop()),
            (e.pendingInitialLoading = o("WAWebBaseModel").prop(!1)),
            (e.lastReactionPreview = o("WAWebBaseModel").prop()),
            (e.chatlistPreview = o("WAWebBaseModel").prop()),
            (e.previewT = o("WAWebBaseModel").prop()),
            (e.unopenedByAssignedAgent = o("WAWebBaseModel").session(!1)),
            (e.isAssignedToMe = o("WAWebBaseModel").session(!1)),
            (e.assignedAgent = o("WAWebBaseModel").session()),
            (e.unreadEditTimestampMs = o("WAWebBaseModel").prop()),
            (e.draftMessage = o("WAWebBaseModel").prop()),
            (e.draftMessageSortTs = o("WAWebBaseModel").session()),
            (e.ephemeralDisplayedExemptions = o("WAWebBaseModel").prop()),
            (e.hasOpened = o("WAWebBaseModel").prop()),
            (e.lastChatEntryTimestamp = o("WAWebBaseModel").prop()),
            (e.botInitialTypingIndicatorMsgId = o("WAWebBaseModel").session()),
            (e.hasCreatedBotInvokeSystemMsg = o("WAWebBaseModel").prop()),
            (e.bizBotSystemMsgType = o("WAWebBaseModel").prop()),
            (e.hasRequestedWelcomeMsg = o("WAWebBaseModel").prop(!1)),
            (e.lidOriginType = o("WAWebBaseModel").prop()),
            (e.historyChatId = o("WAWebBaseModel").prop()),
            (e.hasCtwaConsumerDataSharingDisclosureSystemMsg =
              o("WAWebBaseModel").prop(!1)),
            (e.hasPreloaded = o("WAWebBaseModel").session(!1)),
            (e.chatEntryPoint = o("WAWebBaseModel").session(
              o("WAWebChatEntryPoint").ChatEntryPoint.Initialization,
            )),
            (e.forceDismissAiAgentBlockBar = o("WAWebBaseModel").session(!1)),
            (e.isSmartComposerHandoffCardDismissed =
              o("WAWebBaseModel").session(!1)),
            (e.limitSharing = o("WAWebBaseModel").prop()),
            (e.acp2Setting = o("WAWebBaseModel").prop()),
            (e.mmSignalSharingExpirationWindow = o("WAWebBaseModel").prop()),
            (e.isSenderNewAccount = o("WAWebBaseModel").prop()),
            (e.isSenderSuspicious = o("WAWebBaseModel").prop()),
            (e.parentCompanyName = o("WAWebBaseModel").prop()),
            (e.obaPhoneNumber = o("WAWebBaseModel").prop()),
            (e.toneId = o("WAWebBaseModel").prop()),
            (e.newsletterShowInAll = o("WAWebBaseModel").prop()),
            (e.aiThreads = o("WAWebBaseModel").session(null)),
            (e.viewRepliesThreads = o("WAWebBaseModel").session(null)),
            (e.aiHandoffRemovalEvictionTimer =
              o("WAWebBaseModel").session(null)),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.initialize = function () {
            var n = this,
              a;
            (t.prototype.initialize.call(this),
              this.deriveThemeValueObjectsFromFlats(),
              o("WAWebBizAiHandoffRemoval").armHandoffRemovalEvictionTimer(
                this,
              ),
              o("WAWebValidateLidChat").validateLidChat(this),
              (this.addQueue = new (r("WAInOrderPromiseQueue"))()),
              (this.sendQueue = new (r("WAInOrderPromiseQueue"))()),
              (this.$ChatImpl$p_1 = new Set()),
              (this.$ChatImpl$p_2 = new Map()),
              this.$ChatImpl$p_4(),
              (this.msgs.msgLoadState.contextLoaded = !0),
              (this.unreadMentionMetadata = new (r(
                "WAWebUnreadMentionMetadataModel",
              ))()),
              o("WAWebChatUnreadMentions").initializeUnreadMentions(this),
              this.listenTo(
                this.unreadMentionMetadata.unreadMentionCollection,
                "add",
                this.$ChatImpl$p_5,
              ),
              this.listenTo(
                this.unreadMentionMetadata.unreadMentionCollection,
                "remove",
                this.$ChatImpl$p_5,
              ),
              this.listenTo(
                this.unreadMentionMetadata.unreadMentionCollection,
                "reset",
                this.$ChatImpl$p_5,
              ),
              this.listenTo(
                this.unreadMentionMetadata,
                "change:pendingUnreadMentionCount",
                this.$ChatImpl$p_5,
              ),
              this.addChild(
                "presence",
                o("WAWebPresenceCollection").PresenceCollection.gadd(
                  this.$ChatImpl$p_6(),
                ),
              ));
            var i = o("WAWebMuteCollection").MuteCollection.get(this.id);
            if (
              (i
                ? this.addChild("mute", i)
                : this.addChild(
                    "mute",
                    o("WAWebMuteCollection").MuteCollection.gadd({
                      id: this.id,
                      expiration: this.muteExpiration,
                      isAutoMuted: this.isAutoMuted,
                      mentionAllMuteExpiration: this.mentionAllMuteExpiration,
                      callExpiration: this.callMuteExpiration,
                    }),
                  ),
              this.listenTo(this.mute, "change:expiration", this.$ChatImpl$p_7),
              this.listenTo(
                this.mute,
                "change:isAutoMuted",
                this.$ChatImpl$p_7,
              ),
              this.listenTo(
                this.mute,
                "change:mentionAllMuteExpiration",
                this.$ChatImpl$p_8,
              ),
              this.listenTo(
                this.mute,
                "change:callExpiration",
                this.$ChatImpl$p_9,
              ),
              this.addChild(
                "contact",
                o("WAWebContactCollection").ContactCollection.gadd(this.id),
              ),
              this.name && !this.contact.name)
            ) {
              var l = { name: this.name };
              o("WAWebChatGetters").getIsUser(this) &&
              !o("WAWebChatGetters").getIsPSA(this)
                ? (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                    ? o("WAWebBackendRuntime").runtime(
                        o("WAWebContactStoreService").ContactStoreService,
                      ).updateContactTable
                    : o("WAWebDBUpdateContactTable").updateContactTable)(
                    this.contact.id,
                    l,
                  ).then(function () {
                    n.contact.set(l);
                  })
                : this.contact.set(l);
            }
            if (
              (this.listenTo(this.contact, "change:name", this.$ChatImpl$p_10),
              this.listenTo(
                this.contact,
                "change:orgMemberName",
                this.$ChatImpl$p_10,
              ),
              this.listenTo(
                this.contact,
                "change:directoryName",
                this.$ChatImpl$p_10,
              ),
              this.listenTo(
                this.contact,
                "change:isContactBlocked",
                this.$ChatImpl$p_11,
              ),
              this.listenTo(this, "change:id", this.$ChatImpl$p_12),
              this.listenTo(this, "change:archive", this.$ChatImpl$p_12),
              this.listenTo(this, "change:unreadCount", this.$ChatImpl$p_12),
              this.listenTo(
                this,
                "change:pendingSeenCount",
                this.$ChatImpl$p_12,
              ),
              this.listenTo(this, "change:muteExpiration", this.$ChatImpl$p_12),
              this.listenTo(this, "change:isLocked", this.$ChatImpl$p_12),
              this.listenTo(
                o("WAWebFavoriteCollection").FavoriteCollection,
                "add",
                this.$ChatImpl$p_13,
              ),
              this.listenTo(
                o("WAWebFavoriteCollection").FavoriteCollection,
                "remove",
                this.$ChatImpl$p_13,
              ),
              this.listenTo(
                o("WAWebFavoriteCollection").FavoriteCollection,
                "change",
                this.$ChatImpl$p_13,
              ),
              o("WAWebFavoriteCollection").FavoriteCollection.get(
                this.id.toString(),
              ) && (this.isFavorite = !0),
              o("WAWebChatGetters").getIsGroup(this) && (this.trusted = !0),
              this.listenTo(
                o("WAWebTos").TosManager,
                "change",
                this.$ChatImpl$p_11,
              ),
              this.listenTo(
                this.contact,
                "change:privacyMode",
                this.$ChatImpl$p_11,
              ),
              o("WAWebChatGetters").getIsGroup(this) ||
                this.listenTo(this.msgs, "change:viewMode", function (e) {
                  n.createdLocally === !0 &&
                    e.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
                    n.previewActivityVersion++;
                }),
              o("WAWebChatGetters").getIsGroup(this))
            ) {
              var s = function () {
                n.endOfHistoryTransferType ===
                  o("WAWebChatConstants")
                    .ConversationEndOfHistoryTransferModelPropType
                    .NOT_INCLUDED_IN_HIST_SYNC && n.previewActivityVersion++;
              };
              (this.listenTo(this.msgs, "change:viewMode", s),
                this.listenTo(this, "change:pendingDeleteForMeCount", s));
              var u = r("WAWebGroupMetadataCollection").gadd(this.id);
              (this.addChild("groupMetadata", u),
                this.listenTo(u, "change:stale", this.$ChatImpl$p_14),
                this.listenTo(u, "change:announce", this.$ChatImpl$p_14),
                this.listenTo(u, "change:parentGroup", this.$ChatImpl$p_15),
                this.listenTo(u, "change:isParentGroup", this.$ChatImpl$p_15),
                this.listenTo(u, "change:defaultSubgroup", this.$ChatImpl$p_15),
                this.listenTo(u, "change:generalSubgroup", this.$ChatImpl$p_15),
                (this.groupType = o("WAWebGroupMetadataGetters").getGroupType(
                  u,
                )),
                this.listenTo(u, "change:hasCapi", this.$ChatImpl$p_16),
                (this.hasCapi = u.hasCapi),
                this.listenTo(
                  u.participants,
                  "change:isAdmin",
                  this.$ChatImpl$p_14,
                ),
                this.listenTo(u.participants, "bulk_add", this.$ChatImpl$p_14),
                this.listenTo(
                  u.participants,
                  "bulk_remove",
                  this.$ChatImpl$p_14,
                ));
              for (var c of ["change:trusted", "change:stale"])
                this.listenTo(u, c, this.isTrusted);
              for (var d of ["change:groupSafetyCheck", "change:stale"])
                this.listenTo(u, d, this.isGroupSafetyChecked);
              (this.listenTo(u, "change:participants", this.$ChatImpl$p_17),
                this.listenTo(u, "change:stale", this.$ChatImpl$p_17),
                this.listenTo(u, "change:suspended", this.$ChatImpl$p_17),
                this.listenTo(u, "change:terminated", this.$ChatImpl$p_17),
                this.$ChatImpl$p_14(),
                o("WAWebChatGroupUtils").updateReadOnly(this),
                this.listenTo(
                  this,
                  "change:isAnnounceGrpRestrict",
                  this.$ChatImpl$p_18,
                ),
                this.listenTo(u, "change:isParentGroup", this.$ChatImpl$p_19),
                (this.isParentGroup = u.isParentGroup));
            }
            if (o("WAWebChatGetters").getIsBroadcast(this)) {
              r("WAWebBroadcastMetadataCollection").get(this.id) ||
                r("WAWebBroadcastMetadataCollection")
                  .update(this.id)
                  .then(function () {
                    o("WAWebChatGroupUtils").updateTitle(n);
                  })
                  .catch(function (t) {
                    o("WALogger").LOG(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose(
                          [
                            `broadcast title update failed 
`,
                            "",
                          ],
                          ["broadcast title update failed \\n", ""],
                        )),
                      t,
                    );
                  });
              var m = r("WAWebBroadcastMetadataCollection").gadd(this.id);
              (this.addChild("broadcastMetadata", m),
                m.recipients != null &&
                  ((this.broadcastRecipientCount = m.recipients.length),
                  this.listenTo(m.recipients, "add", this.$ChatImpl$p_20),
                  this.listenTo(m.recipients, "remove", this.$ChatImpl$p_20),
                  this.listenTo(m.recipients, "reset", this.$ChatImpl$p_20)));
            }
            if (o("WAWebChatGetters").getIsNewsletter(this)) {
              var p = r("WAWebNewsletterMetadataCollection").gadd(this.id);
              (this.addChild("newsletterMetadata", p),
                o("WAWebChatGroupUtils").updateReadOnly(this),
                o("WAWebChatGroupUtils").updateCanSend(this),
                this.listenTo(p, "change:membershipType", this.$ChatImpl$p_18));
            } else
              this.listenTo(
                this.presence,
                "change:isOnline",
                this.$ChatImpl$p_21,
              );
            this.listenTo(this, "change:isReadOnly", this.$ChatImpl$p_22);
            var _ = this.getCollection();
            if (
              (_.notSpam[this.id] &&
                !this.notSpam &&
                r("WAWebSendNotSpamAction")(
                  this,
                  o("WAWebChatTrustReason").ChatTrustReason.Restored,
                ).catch(r("WAWebNoop")),
              (_.notSpam[this.id] = !!this.notSpam),
              this.notSpam ||
                this.listenTo(this, "change:notSpam", this.$ChatImpl$p_23),
              o("WAWebChatGroupUtils").updateTitle(this),
              this.isTrusted(),
              (this.groupSafetyChecked = !!(
                (a = this.groupMetadata) != null && a.groupSafetyCheck
              )),
              o("WAWebChatGroupUtils").updateCanSend(this),
              this.listenTo(this.contact, "change:name", this.isTrusted),
              this.listenTo(this.msgs, "add", this.$ChatImpl$p_24),
              this.listenTo(this.msgs, "update_sort_time", this.$ChatImpl$p_25),
              this.listenTo(this.msgs, "bulk_add", this.$ChatImpl$p_26),
              this.listenTo(this.msgs, "add", this.$ChatImpl$p_27),
              this.listenTo(
                this.msgs,
                "bulk_add",
                this.deregisterExpiredViewOnceBulkMessages,
              ),
              this.listenTo(this.msgs, "add", this.$ChatImpl$p_28),
              this.listenTo(this.msgs, "remove", this.$ChatImpl$p_28),
              this.listenTo(this.msgs, "change:kicState", this.$ChatImpl$p_28),
              this.listenTo(
                this.msgs,
                "change:expiredTimestamp",
                this.$ChatImpl$p_28,
              ),
              this.listenTo(this.msgs, "bulk_add", this.$ChatImpl$p_29),
              this.listenTo(this.msgs, "change:kicState", this.$ChatImpl$p_30),
              this.listenTo(this, "change:msgs", this.$ChatImpl$p_31),
              (this.saveAssignedColorsDebounced = r("WAWebDebounce")(
                function () {
                  return o("WAWebChatParticipantColor").saveAssignedColors(n);
                },
                1e3,
              )),
              this.listenTo(this, "change:active", this.$ChatImpl$p_32),
              (this.pendingAction = 0),
              this.listenTo(this, "change:t", this.$ChatImpl$p_33),
              this.listenTo(this, "change:modifyTag", this.$ChatImpl$p_33),
              o("WAWebABProps").getABPropConfigValue("web_memlab_fixes_3") ||
                this.listenTo(
                  r("WAWebL10N"),
                  "locale_change",
                  this.$ChatImpl$p_10,
                ),
              o("WAWebBizLabelUtils").initializeLabels(this),
              o("WAWebConnGetters").getIsSMB(o("WAWebConnModel").Conn) &&
                this.$ChatImpl$p_34(),
              o("WAWebChatShowUnreadInTitle").computeShowUnreadInTitle(this),
              this.$ChatImpl$p_35(),
              o("WAWebBotUtils").isMetaAiBot(this.id) &&
                o("WAWebBotGating").isAiChatThreadsEnabled())
            ) {
              var f = new (o("WAWebAiThreadCollection").AiThreadCollection)();
              this.aiThreads = f;
            }
            ((o("WAWebThreadsGating").isViewRepliesEntryPointEnabled(this) ||
              o("WAWebThreadsGating").isViewRepliesContextMenuEnabled(this)) &&
              (this.viewRepliesThreads = new (o(
                "WAWebViewRepliesCollection",
              ).ViewRepliesCollection)(this.id)),
              k(this.id) && I(this.id),
              o("WAWebBizAiAgentGating").isAiAgentAutoReplyEnabled() &&
                (this.listenTo(
                  this,
                  "change:capiThreadControl",
                  this.$ChatImpl$p_11,
                ),
                this.listenTo(
                  this,
                  "change:forceDismissAiAgentBlockBar",
                  this.$ChatImpl$p_11,
                )),
              this.listenTo(
                o("WAWebCmd").Cmd,
                "reachout_timelock_state_change",
                this.$ChatImpl$p_11,
              ),
              this.listenTo(
                o("WAWebCmd").Cmd,
                "new_chat_message_capping_state_change",
                this.$ChatImpl$p_11,
              ),
              this.listenTo(this, "change:tcToken", this.$ChatImpl$p_11));
          }),
          (a.$ChatImpl$p_34 = function () {
            if (o("WAWebChatAssignmentGatingUtils").chatAssignmentEnabled()) {
              this.set(
                "unopenedByAssignedAgent",
                o(
                  "WAWebChatAssignmentCollection",
                ).ChatAssignmentCollection.getChatUnopenedStatus(this.id),
              );
              var e = o(
                "WAWebChatAssignmentCollection",
              ).ChatAssignmentCollection.getAgentCollectionForChatId(this.id);
              (this.set("isAssignedToMe", this.$ChatImpl$p_36()),
                this.set("assignedAgent", e.at(0)),
                this.listenTo(e, "add", this.$ChatImpl$p_37),
                this.listenTo(e, "remove", this.$ChatImpl$p_37),
                this.listenTo(e, "change", this.$ChatImpl$p_37));
            }
          }),
          (a.$ChatImpl$p_35 = function () {
            (x() ||
              (this.eventMsgs = new (r("WAWebEventMsgsCollection"))(this)),
              this.listenTo(this.msgs, "bulk_add", this.$ChatImpl$p_38));
          }),
          (a.$ChatImpl$p_11 = function () {
            o("WAWebChatGroupUtils").updateCanSend(this);
          }),
          (a.$ChatImpl$p_10 = function () {
            o("WAWebChatGroupUtils").updateTitle(this);
          }),
          (a.$ChatImpl$p_7 = function () {
            o("WAWebChatUpdates").updateMuteExpiration(this);
          }),
          (a.$ChatImpl$p_8 = function () {
            o("WAWebChatUpdates").updateMentionAllMuteExpiration(this);
          }),
          (a.$ChatImpl$p_9 = function () {
            o("WAWebChatUpdates").updateCallMuteExpiration(this);
          }),
          (a.$ChatImpl$p_17 = function () {
            o("WAWebChatGroupUtils").updateReadOnly(this);
          }),
          (a.$ChatImpl$p_18 = function () {
            (o("WAWebChatGroupUtils").updateReadOnly(this),
              o("WAWebChatGroupUtils").updateCanSend(this));
          }),
          (a.$ChatImpl$p_31 = function () {
            return o("WAWebChatMedia").resetMediaMsgs(this);
          }),
          (a.$ChatImpl$p_33 = function () {
            o("WAWebChatMessageSearch").clearFtsCache(this);
          }),
          (a.$ChatImpl$p_25 = function () {
            o("WAWebChatUpdates").updateSortTime(this);
          }),
          (a.$ChatImpl$p_21 = function () {
            o("WAWebPresenceChatAction").presenceOnlineChanged(this);
          }),
          (a.$ChatImpl$p_13 = function () {
            this.isFavorite = !!o(
              "WAWebFavoriteCollection",
            ).FavoriteCollection.get(this.id.toString());
          }),
          (a.$ChatImpl$p_15 = function () {
            o("WAWebChatShowUnreadInTitle").computeShowUnreadInTitle(this);
            var e = this.groupMetadata;
            e != null &&
              (this.groupType = o("WAWebGroupMetadataGetters").getGroupType(e));
          }),
          (a.$ChatImpl$p_16 = function () {
            var e = this.groupMetadata;
            e != null && (this.hasCapi = e.hasCapi);
          }),
          (a.$ChatImpl$p_19 = function () {
            var e = this.groupMetadata;
            e != null && (this.isParentGroup = e.isParentGroup);
          }),
          (a.$ChatImpl$p_20 = function () {
            var e = this.broadcastMetadata;
            ((e == null ? void 0 : e.recipients) != null &&
              (this.broadcastRecipientCount = e.recipients.length),
              o("WAWebChatGroupUtils").updateTitle(this));
          }),
          (a.$ChatImpl$p_22 = function () {
            ((o("WAWebChatGetters").getIsGroup(this) ||
              o("WAWebChatGetters").getIsNewsletter(this)) &&
              (this.isTrusted(), o("WAWebChatGroupUtils").updateCanSend(this)),
              o("WAWebChatGetters").getIsGroup(this) &&
                r("WAWebGroupMetadataCollection").update(this.id));
          }),
          (a.$ChatImpl$p_24 = function (t) {
            o("WAWebHandleNewMsgAction").handleNewMsgForChat(this, t);
          }),
          (a.$ChatImpl$p_26 = function (t, n) {
            o("WAWebChatMedia").addMediaMsgs(this, t, n);
          }),
          (a.$ChatImpl$p_29 = function (t) {
            var e = this;
            t.forEach(function (t) {
              return e.$ChatImpl$p_28(t);
            });
          }),
          (a.$ChatImpl$p_30 = function (t) {
            var e = this.keptMsgs;
            e && (o("WAWebMsgGetters").getIsKept(t) ? e.add(t) : e.remove(t));
          }),
          (a.$ChatImpl$p_37 = function () {
            var e = o(
              "WAWebChatAssignmentCollection",
            ).ChatAssignmentCollection.getAgentCollectionForChatId(this.id);
            (this.set(
              "unopenedByAssignedAgent",
              o(
                "WAWebChatAssignmentCollection",
              ).ChatAssignmentCollection.getChatUnopenedStatus(this.id),
            ),
              this.set("isAssignedToMe", this.$ChatImpl$p_36()),
              this.set("assignedAgent", e.at(0)));
          }),
          (a.$ChatImpl$p_38 = function (t, n) {
            var e = t.filter(function (e) {
              return o("WAWebFrontendMsgGetters").getAsEventCreation(e);
            });
            e.length && this.getEventMsgs().add(e, n);
          }),
          (a.$ChatImpl$p_36 = function () {
            var e = o("WAWebUserUtils")
              .getMeDevicePnOrThrow_DO_NOT_USE()
              .getDeviceId();
            return o("WAWebChatAssignmentCollection")
              .ChatAssignmentCollection.getAgentCollectionForChatId(this.id)
              .getModelsArray()
              .some(function (t) {
                return t.deviceId === e;
              });
          }),
          (a.$ChatImpl$p_5 = function () {
            o("WAWebChatUnreadMentions").handleUnreadMention(this);
          }),
          (a.set = function (n, r, o) {
            if (typeof n == "string") {
              if (
                (n === "muteExpiration" && this.mute && this.mute.setMute(r),
                n === "isAutoMuted" && this.mute && this.mute.setAutoMuted(r),
                n === "callMuteExpiration" && this.mute)
              ) {
                var e,
                  a = r != null ? r : 0;
                ((e = this.mute.callExpiration) != null ? e : 0) !== a &&
                  this.mute.muteCall(a);
              }
            } else if (
              (Object.hasOwn(n, "muteExpiration") &&
                this.mute &&
                this.mute.setMute(n.muteExpiration, n.isAutoMuted),
              Object.hasOwn(n, "callMuteExpiration") && this.mute)
            ) {
              var i,
                l,
                s = (i = n.callMuteExpiration) != null ? i : 0;
              ((l = this.mute.callExpiration) != null ? l : 0) !== s &&
                this.mute.muteCall(s);
            }
            return (t.prototype.set.call(this, n, r, o), this);
          }),
          (a.equals = function (t) {
            return this.id.equals(t == null ? void 0 : t.id);
          }),
          (a.addPendingAction = function (t) {
            var e = this,
              n = function () {
                e.$ChatImpl$p_39();
              };
            (t.then(n, n), this.pendingAction++);
          }),
          (a.$ChatImpl$p_39 = function () {
            this.pendingAction > 0
              ? this.pendingAction--
              : (o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "chat:onPendingActionUpdate pendingAction value is invalid",
                    ])),
                ),
                (this.pendingAction = 0));
          }),
          (a.$ChatImpl$p_4 = function () {
            if (o("WAWebFrontendChatGetters").getHasDraftMessage(this)) {
              var e;
              this.draftMessageSortTs =
                (e = this.draftMessage) == null ? void 0 : e.timestamp;
            } else
              this.draftMessageSortTs != null &&
                (this.draftMessageSortTs = null);
          }),
          (a.$ChatImpl$p_32 = function () {
            var e = this;
            if (
              (o("WAWebChatGetters").getIsGroup(this) &&
                this.active &&
                ((this.squelch = o(
                  "WAWebChatSquelchConstants",
                ).SQUELCH_RESET_VALUE),
                (this.reactionSquelch = o(
                  "WAWebChatSquelchConstants",
                ).SQUELCH_RESET_VALUE)),
              this.active && (this.hasChatBeenOpened = !0),
              (this.presence.chatActive = this.active),
              o("WAWebInboundMsgDrainActiveChat").noteInboundMsgDrainChatActive(
                o("WAWebInboundMsgChatKey").toInboundMsgChatKey(this.id),
                this.active,
              ),
              this.active)
            ) {
              var t = o("WATimeUtils").unixTime(),
                n = this.lastChatEntryTimestamp;
              (n == null || t - n > o("WATimeUtils").HOUR_SECONDS) &&
                (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                  ? o("WAWebBackendRuntime").runtime(
                      o("WAWebChatStoreService").ChatStoreService,
                    ).updateChatTable
                  : o("WAWebDBUpdateChatTable").updateChatTable)(this.id, {
                  lastChatEntryTimestamp: t,
                })
                  .then(function () {
                    e.lastChatEntryTimestamp = t;
                  })
                  .catch(r("WAWebNoop"));
            } else if (!b.has(this)) {
              (this.$ChatImpl$p_4(),
                this.getCollection().sort(),
                this.deregisterExpiredViewOnceBulkMessages(this.msgs),
                this.$ChatImpl$p_40(),
                o(
                  "WAWebMemoryPressureCacheRegistry",
                ).registerMemoryPressureCache(D),
                this.$ChatImpl$p_41());
              var a = Array.from(this.$ChatImpl$p_1);
              ((o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebMessageStoreService").MessageStoreService,
                  ).removeExpiredMessagesFromHistory
                : o("WAWebDBEphemeralMessage")
                    .removeExpiredMessagesFromHistory)(a)
                .then(function () {
                  var t = a.map(function (e) {
                    return e.id.toString();
                  });
                  if (t.length > 0)
                    return (
                      o(
                        "WAWebUpdateLastAddOnPreviewChatAction",
                      ).deleteModelsForLastAddOnPreview(t),
                      (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                        ? o("WAWebBackendRuntime").runtime(
                            o("WAWebAddonService").AddonService,
                          ).requestDeleteAddOns
                        : o("WAWebRequestDeleteAddOns").requestDeleteAddOns)(
                        e.id.toString(),
                        t,
                      )
                    );
                })
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "[ephemeral-leak] drain DB delete failed count=",
                          "",
                        ])),
                      a.length,
                    )
                    .catching(r("getErrorSafe")(e))
                    .tags("ephemeral-messages")
                    .sendLogs("ephemeral-leak-drain-failed", {
                      sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
                    });
                }),
                this.$ChatImpl$p_1.forEach(function (t) {
                  (e.$ChatImpl$p_1.delete(t),
                    t.delete({
                      skipUpdatingSortTime: !0,
                      doNotResetLastReceived: !0,
                    }));
                }));
            }
          }),
          (a.retainEmbeddedView = function () {
            var e;
            b.set(this, ((e = b.get(this)) != null ? e : 0) + 1);
          }),
          (a.isInEmbeddedView = function () {
            return b.has(this);
          }),
          (a.releaseEmbeddedView = function () {
            var e,
              t = ((e = b.get(this)) != null ? e : 0) - 1;
            if (t > 0) {
              b.set(this, t);
              return;
            }
            (b.delete(this), this.active || this.$ChatImpl$p_32());
          }),
          (a.$ChatImpl$p_40 = function () {
            var e = this.msgs;
            if (!(e.length <= o("WAWebCollectionConstants").PAGE_SIZE)) {
              var t = e.length - o("WAWebCollectionConstants").PAGE_SIZE,
                n = e.getModelsArray().slice(0, t);
              (e.remove(n, { silent: !0 }, !0),
                (e.msgLoadState.noEarlierMsgs = !1),
                r("gkx")("8898") &&
                  n.forEach(o("WAWebGetters").clearAllGetterCachesFor));
            }
          }),
          (a.trimMessagesForMemoryPressure = function () {
            var e = this.msgs;
            if (e.length <= 1 || this.active || b.has(this) || T(e)) return 0;
            var t = o("WAWebFrontendChatGetters").getPreviewMessage(this),
              n = t != null ? e.indexOf(t) : -1,
              r = n >= 0 ? n : e.length - 1;
            return r <= 0
              ? 0
              : (e.remove(e.getModelsArray().slice(0, r), { silent: !0 }, !0),
                (e.msgLoadState.noEarlierMsgs = !1),
                r);
          }),
          (a.$ChatImpl$p_41 = function () {
            if (
              o("WAWebABProps").getABPropConfigValue(
                "web_evict_thumbnail_hq_on_inactive",
              )
            )
              for (var e of this.msgs.getModelsArray())
                e.thumbnailHQ && e.set({ thumbnailHQ: void 0 }, { silent: !0 });
          }),
          (a.$ChatImpl$p_23 = function () {
            var e = this.getCollection();
            ((e.notSpam[this.id] = this.notSpam),
              this.isTrusted(),
              this.notSpam && this.stopListening(this, "change:notSpam"));
          }),
          (a.isCAGAdmin = function () {
            var e,
              t =
                (e = this.groupMetadata) == null
                  ? void 0
                  : e.participants.iAmAdmin();
            return t != null
              ? t && o("WAWebFrontendChatGetters").getIsCAG(this)
              : !1;
          }),
          (a.hasMaybeSentMsgToChat = function () {
            return this.getAllMsgs().some(function (e) {
              return o("WAWebMsgGetters").getIsSentByMe(e);
            });
          }),
          (a.isTrusted = function () {
            var e = !1;
            if (o("WAWebChatGetters").getIsGroup(this)) {
              var t;
              e =
                this.isReadOnly ||
                this.notSpam ||
                ((t = this.groupMetadata) == null ? void 0 : t.isTrusted());
            } else
              o("WAWebChatGetters").getIsBroadcast(this) ||
              o("WAWebChatGetters").getIsNewsletter(this)
                ? (e = !0)
                : o("WAWebChatGetters").getIsUser(this) &&
                  (e =
                    this.notSpam ||
                    o("WAWebFrontendContactGetters").getIsMyContact(
                      this.contact,
                    ));
            return (
              e !== !0 && this.hasMaybeSentMsgToChat() && (e = !0),
              o("WAWebChatGetters").getIsGroup(this) &&
                e !== this.trusted &&
                o(
                  "WAWebGroupSafetyCheckUtils",
                ).handleIsTrustedChangeForGroupSafety(this, !!e),
              (this.trusted = !!e)
            );
          }),
          (a.isTrustedForAutoDownload = function () {
            return o("WAWebChatTrust").isChatTrustedForAutoDownload(this);
          }),
          (a.isGroupSafetyChecked = function () {
            var e = !1;
            if (this.groupMetadata) {
              var t;
              ((e =
                (t = this.groupMetadata) == null ? void 0 : t.groupSafetyCheck),
                e !== this.groupSafetyChecked &&
                  o(
                    "WAWebGroupSafetyCheckUtils",
                  ).handleGroupSafetyCheckStateUpdate(this, !!this.trusted, e));
            }
            return (this.groupSafetyChecked = !!e);
          }),
          (a.isSuspendedOrTerminated = function () {
            return R({
              groupMetadata: this.groupMetadata,
              isGroup: o("WAWebChatGetters").getIsGroup(this),
              isNewsletter: o("WAWebChatGetters").getIsNewsletter(this),
              newsletterMetadata: this.newsletterMetadata,
            });
          }),
          (a.title = function () {
            var e;
            return o("WAWebChatGetters").getIsGroup(this)
              ? (e = this.formattedTitle) != null
                ? e
                : s._(/*BTDS*/ "").toString()
              : this.formattedTitle;
          }),
          (a.getTcToken = function () {
            return this.tcToken == null ||
              this.tcTokenTimestamp == null ||
              o("WAWebTrustedContactsUtils").isTokenExpired(
                this.tcTokenTimestamp,
                o("WAWebTrustedContactsUtils").TcTokenMode.Receiver,
              )
              ? null
              : this.tcToken;
          }),
          (a.shouldShowUnreadDivider = function () {
            return o("WAWebFrontendChatGetters").getShouldShowUnreadDivider(
              this,
            );
          }),
          (a.delete = function () {
            var e = this;
            (o("WAWebStarredMsgCollection").removeStarredMsgs(
              o("WAWebStarredMsgCollection").AllStarredMsgsCollection.filter(
                function (t) {
                  return o("WAWebFrontendMsgGetters").getMaybeChat(t) === e;
                },
              ),
            ),
              t.prototype.delete.call(this),
              this.getCollection().remove(this.id),
              this.getAbortController().abort(),
              r("WAWebAlarm").clearTimeout(this.aiHandoffRemovalEvictionTimer),
              (this.aiHandoffRemovalEvictionTimer = null),
              this.presence.delete(),
              o("WAWebCmd").Cmd.closeChat(this),
              this.groupMetadata && this.groupMetadata.delete(),
              this.mediaMsgs && this.mediaMsgs.delete(),
              this.linkMsgs && this.linkMsgs.delete(),
              this.docMsgs && this.docMsgs.delete(),
              this.productMsgs && this.productMsgs.delete(),
              this.eventMsgs && this.eventMsgs.delete(),
              this.keptMsgs && this.keptMsgs.delete());
            var n = this.starredMsgs;
            (n && (n.delete(), n.stopListening(), n.reset()),
              o("WAWebChatGetters").clearChatGetterCacheFor(this),
              o("WAWebFrontendChatGetters").clearFrontendChatGetterCacheFor(
                this,
              ));
          }),
          (a.isDirty = function () {
            return this.unreadCount !== 0;
          }),
          (a.hasUnreadEdit = function () {
            return this.unreadEditTimestampMs != null;
          }),
          (a.setComposeContents = function (t) {
            var e,
              n = t.text;
            if (((e = t.text) == null ? void 0 : e.trim()) === "") {
              var r;
              n = (r = t.text) == null ? void 0 : r.trim();
            }
            var a = {
              text: n,
              ctwaContext: t.ctwaContext,
              ctwaContextLinkData: t.ctwaContextLinkData,
              timestamp: t.timestamp,
              omittedUrl: t.omittedURL,
            };
            o("WAWebUpdateDraftMessageChatAction").updateDraftMessageChat(
              this.id,
              a,
            );
          }),
          (a.getComposeContents = function () {
            if (this.draftMessage) {
              var e = {
                  timestamp: this.draftMessage.timestamp,
                  text: this.draftMessage.text,
                },
                t = this.draftMessage,
                n = t.ctwaContext,
                r = t.ctwaContextLinkData,
                o = t.omittedUrl;
              return (
                o != null && (e.omittedURL = o),
                n != null && (e.ctwaContext = n),
                r != null && (e.ctwaContextLinkData = r),
                e
              );
            }
          }),
          (a.setAttachMediaContents = function (t) {
            ((this.attachMediaContents = t),
              (this.draftAttachMediaContentsSortTs = t
                ? o("WATimeUtils").unixTime()
                : null));
          }),
          (a.setIsCameraCaptureDrawerOpen = function (t) {
            this.isCameraCaptureDrawerOpen = t;
          }),
          (a.isComposingWithUnsavedChanges = function () {
            return this.isComposingPoll;
          }),
          (a.isBusinessGroup = function () {
            var e,
              t =
                (e = this.groupMetadata) == null
                  ? void 0
                  : e.participants.getAdmins();
            if (!t) return !1;
            for (var n of t) {
              var r = o("WAWebContactCollection").ContactCollection.get(n.id);
              if (r != null && r.isBusiness) return !0;
            }
            return !1;
          }),
          (a.isCAG = function () {
            return o("WAWebFrontendChatGetters").getIsCAG(this);
          }),
          (a.onEmptyMRM = function () {
            (o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "models:Chat:removeMsg 0 messages left, querying...",
                ])),
            ),
              o("WAWebChatLoadMessages")
                .loadEarlierMsgs({ chat: this })
                .catch(
                  o("WAFilteredCatch").filteredCatch(
                    o("WAWebBackendErrors").E404,
                    r("WAWebNoop"),
                  ),
                )
                .catch(function (e) {
                  o("WALogger").LOG(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose(
                        [
                          `chat:onEmptyMRM failed
`,
                          "",
                        ],
                        ["chat:onEmptyMRM failed\\n", ""],
                      )),
                    e,
                  );
                }));
          }),
          (a.deleteMsgsPartial = function (t, n) {
            var e = this;
            n === void 0 && (n = !1);
            var r = this.unreadCount,
              a = [];
            this.getAllCMCs().forEach(function (r) {
              var i = r.filter(function (n, r, o) {
                return !t.apply(e, [n, r, o]);
              });
              (r.remove(i, void 0, n),
                a.push.apply(a, i),
                i.forEach(function (e) {
                  (o("WAWebMsgGetters").getIsAuthenticationMessage(e) &&
                    o("WAWebOTPLoggingHelper").logOTPMessageDeleted(
                      o("WAWebMsgDataFromModel").msgDataFromMsgModel(e),
                    ),
                    e.delete());
                }));
            });
            var i = this.aiThreads;
            if (i != null) {
              var l = o(
                "WAWebDecrementThreadUnreadCountsAction",
              ).getThreadUnreadDeltasFromMessages(a);
              o(
                "WAWebDecrementThreadUnreadCountsAction",
              ).decrementThreadUnreadCountsAction(l, i);
            }
            if (
              ([].concat(this.msgChunks).forEach(function (t) {
                t.length === 0 && e.removeMsgsCollection(t);
              }),
              this.msgs.length > 0)
            ) {
              var s = r > this.msgs.length ? this.msgs.length : r;
              (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebChatStoreService").ChatStoreService,
                  ).updateChatTable
                : o("WAWebDBUpdateChatTable").updateChatTable)(this.id, {
                unreadCount: s,
              }).then(function () {
                ((e.unreadCount = s),
                  (e.msgs.msgLoadState.noEarlierMsgs =
                    e.endOfHistoryTransferType !==
                    o("WAWebChatConstants")
                      .ConversationEndOfHistoryTransferModelPropType
                      .INCOMPLETE));
              });
            }
          }),
          (a.deleteMessages = function (t) {
            var e = this,
              n = function (n, r, o) {
                return !t.includes(n.id.toString());
              };
            (this.deleteMsgsPartial(n, !0),
              this.getAllMsgs().length === 0 &&
                o("WAWebChatLoadMessages")
                  .loadEarlierMsgs({ chat: this })
                  .catch(function (t) {
                    o("WALogger")
                      .ERROR(
                        p ||
                          (p = babelHelpers.taggedTemplateLiteralLoose([
                            "chat:deleteMessages:loadEarlierMsgs failed ",
                            "",
                          ])),
                        e.id.toLogString(),
                      )
                      .catching(r("getErrorSafe")(t))
                      .sendLogs("chat-delete-messages-load-earlier-failed");
                  }),
              o("WAWebLimitSharingModelUtils").createLimitSharingMsgOnChatClear(
                this.id,
              ));
          }),
          (a.getLastMsgKeyForAction = function () {
            var e = this.msgs.last(),
              t;
            return (
              e &&
                (!this.lastReceivedKey ||
                (e.id.fromMe && e.local && e.ack === o("WAWebAck").ACK.CLOCK)
                  ? (t = e.id)
                  : (t = this.lastReceivedKey)),
              t || void 0
            );
          }),
          (a.getMdChatAssignmentChatType = function () {
            return o(
              "WAWebChatModelDerivedMethods",
            ).getMdChatAssignmentChatTypeFn(this);
          }),
          (a.deregisterExpiredViewOnceBulkMessages = function (t) {
            var e = this;
            t.forEach(function (t) {
              return e.$ChatImpl$p_27(t);
            });
          }),
          (a.$ChatImpl$p_27 = function (t) {
            o("WAWebViewOnceState").isExpired(t.safe()) &&
              (o("WAWebAppTracker").AppTracker.mark(
                o("WAWebAppTracker").AppTrackerType.PurgeViewOnce,
              ),
              o("WAWebMediaMsgRegistration").deregisterMsg(t));
          }),
          (a.$ChatImpl$p_28 = async function (t) {
            var e,
              n = this;
            (r("WAWebAlarm").clearTimeout(this.$ChatImpl$p_2.get(t)),
              this.$ChatImpl$p_2.delete(t),
              this.$ChatImpl$p_1.delete(t));
            var a =
              (e = o("WAWebMsgGetters").getEphemeralExpirationTimestamp(t)) !=
              null
                ? e
                : o("WAWebInstantsExpiry").getInstantExpiryTs(t);
            if (
              !(
                a == null ||
                !this.msgs.includes(t) ||
                o("WAWebMsgGetters").getIsKept(t)
              )
            ) {
              var i = async function () {
                if (
                  (n.$ChatImpl$p_2.delete(t),
                  !o("WAWebMsgGetters").getIsKept(t))
                ) {
                  var e =
                      t.afterReadDuration != null && t.afterReadDuration > 0,
                    a = e || o("WAWebInstantMsgTypes").isInstantMsgType(t.type);
                  if (!n.active || a) {
                    var i = e && n.active;
                    i &&
                      ((t.isFadingOut = !0),
                      await o("WAPromiseDelays").delayMs(C));
                    try {
                      await (
                        o("WAWebBackendRuntime").isWebDiBackendEnabled()
                          ? o("WAWebBackendRuntime").runtime(
                              o("WAWebMessageStoreService").MessageStoreService,
                            ).removeExpiredMessagesFromHistory
                          : o("WAWebDBEphemeralMessage")
                              .removeExpiredMessagesFromHistory
                      )([t]);
                    } catch (e) {
                      o("WALogger")
                        .ERROR(
                          _ ||
                            (_ = babelHelpers.taggedTemplateLiteralLoose([
                              "[ephemeral-leak] handleExpiration DB delete failed",
                            ])),
                        )
                        .catching(r("getErrorSafe")(e))
                        .tags("ephemeral-messages")
                        .sendLogs("ephemeral-leak-handle-expiration-failed", {
                          sendLogsType:
                            o("WALogger").SendLogsType.INVESTIGATION,
                        });
                      return;
                    }
                    (o(
                      "WAWebUpdateLastAddOnPreviewChatAction",
                    ).deleteModelsForLastAddOnPreview([t.id.toString()]),
                      await (
                        o("WAWebBackendRuntime").isWebDiBackendEnabled()
                          ? o("WAWebBackendRuntime").runtime(
                              o("WAWebAddonService").AddonService,
                            ).requestDeleteAddOns
                          : o("WAWebRequestDeleteAddOns").requestDeleteAddOns
                      )(n.id.toString(), [t.id.toString()]),
                      t.delete({
                        skipUpdatingSortTime: !0,
                        doNotResetLastReceived: !0,
                      }));
                  } else n.$ChatImpl$p_1.add(t);
                }
              };
              if (a <= o("WATimeUtils").unixTime()) return i();
              var l = r("WAWebAlarm").setGlobalTimeout(function () {
                return void i();
              }, a * 1e3);
              this.$ChatImpl$p_2.set(t, l);
            }
          }),
          (a.isUnreadMsg = function (t) {
            return this.$ChatImpl$p_42(t, this.unreadCount);
          }),
          (a.isActiveUnreadMsg = function (t) {
            return this.$ChatImpl$p_42(t, this.activeUnreadCount);
          }),
          (a.$ChatImpl$p_42 = function (t, n) {
            if (n <= 0) return !1;
            for (
              var e = this.msgs.getModelsArray(), r = 0, a = e.length - 1;
              a >= 0;
              a--
            ) {
              var i = e[a];
              if (o("WAWebMsgGetters").getIsUnreadType(i)) {
                if (i === t) return !0;
                if ((r++, r >= n)) break;
              }
            }
            return !1;
          }),
          (a.setWallpaperValue = function (t) {
            return (
              (this.wallpaperValue = t),
              (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebChatStoreService").ChatStoreService,
                  ).updateChatTable
                : o("WAWebDBUpdateChatTable").updateChatTable)(this.id, {
                wallpaperValue: t,
              })
            );
          }),
          (a.setChatThemeValue = function (t) {
            return (
              (this.chatThemeValue = t),
              (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebChatStoreService").ChatStoreService,
                  ).updateChatTable
                : o("WAWebDBUpdateChatTable").updateChatTable)(this.id, {
                chatThemeValue: t,
              })
            );
          }),
          (a.deriveThemeValueObjectsFromFlats = function () {
            var e =
              this.wallpaper != null ||
              this.showDoodle != null ||
              this.stockWallpaperImageId != null;
            this.wallpaperValue == null &&
              e &&
              (this.wallpaperValue = o(
                "WAWebChatThemeValue",
              ).wallpaperValueFromFlat({
                wallpaper: this.wallpaper,
                showDoodle: this.showDoodle,
                stockWallpaperImageId: this.stockWallpaperImageId,
              }));
            var t = this.chatThemeId != null || this.colorSchemeId != null;
            this.chatThemeValue == null &&
              t &&
              (this.chatThemeValue = o(
                "WAWebChatThemeValue",
              ).chatThemeValueFromFlat({
                chatThemeId: this.chatThemeId != null ? this.chatThemeId : null,
                colorSchemeId:
                  this.colorSchemeId != null ? this.colorSchemeId : null,
              }));
          }),
          (a.persistDerivedThemeValuesIfNeeded = function () {
            var e =
              this.wallpaper != null ||
              this.showDoodle != null ||
              this.chatThemeId != null ||
              this.colorSchemeId != null ||
              this.stockWallpaperImageId != null;
            if (!o("WAWebChatThemeGatingUtils").isChatThemesEnabled() || !e)
              return Promise.resolve();
            var t = this.chatThemeValue,
              n = this.wallpaperValue;
            return (
              (this.wallpaper = null),
              (this.showDoodle = null),
              (this.chatThemeId = null),
              (this.colorSchemeId = null),
              (this.stockWallpaperImageId = null),
              (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebChatStoreService").ChatStoreService,
                  ).updateChatTable
                : o("WAWebDBUpdateChatTable").updateChatTable)(this.id, {
                wallpaperValue: n,
                chatThemeValue: t,
                wallpaper: null,
                showDoodle: null,
                chatThemeId: null,
                colorSchemeId: null,
                stockWallpaperImageId: null,
              })
            );
          }),
          (a.setSuggestedRepliesEnabled = function (t) {
            return (
              (this.suggestedRepliesEnabled = t),
              (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebChatStoreService").ChatStoreService,
                  ).updateChatTable
                : o("WAWebDBUpdateChatTable").updateChatTable)(this.id, {
                suggestedRepliesEnabled: t,
              })
            );
          }),
          (a.setForceDismissAiAgentBlockingBar = function (t) {
            this.forceDismissAiAgentBlockBar = t;
          }),
          (a.$ChatImpl$p_14 = function () {
            var e = this,
              t = this.groupMetadata;
            if (
              o("WAWebChatGetters").getIsGroup(this) &&
              t != null &&
              !t.stale
            ) {
              var n = !t.participants.iAmAdmin() && t.announce;
              this.isAnnounceGrpRestrict !== n &&
                (o("WALogger").LOG(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "chat:_updateIsAnnounceGrpRestrict:old ",
                      ", new: ",
                      "",
                    ])),
                  this.isAnnounceGrpRestrict,
                  n,
                ),
                (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                  ? o("WAWebBackendRuntime").runtime(
                      o("WAWebChatStoreService").ChatStoreService,
                    ).updateChatTable
                  : o("WAWebDBUpdateChatTable").updateChatTable)(this.id, {
                  isAnnounceGrpRestrict: n,
                }).then(function () {
                  return (e.isAnnounceGrpRestrict = n);
                }));
            }
          }),
          (a.sortMsgs = function (t, n) {
            var e = t.map(function (e) {
              var t = r("nullthrows")(e.getMsgChunk(n != null ? n : void 0));
              return {
                msg: e,
                chunkT: r("nullthrows")(t.at(0)).t,
                index: t.indexOf(e),
              };
            });
            return e
              .sort(function (e, t) {
                return e.chunkT === t.chunkT
                  ? e.index - t.index
                  : e.chunkT - t.chunkT;
              })
              .map(function (e) {
                return e.msg;
              });
          }),
          (a.$ChatImpl$p_12 = function () {
            o("WAWebChatShowUnreadInTitle").computeShowUnreadInTitle(this);
          }),
          (a.removeFromCollection = function (t) {
            (t.star && o("WAWebStarredMsgCollection").removeStarredMsgs([t]),
              o("WAWebMsgGetters").getIsMedia(t) && this.mediaMsgs
                ? this.mediaMsgs.remove(t)
                : o("WAWebMsgLinks").hasLinkGalleryLinks(t) && this.linkMsgs
                  ? this.linkMsgs.remove(t)
                  : o("WAWebFrontendMsgGetters").getAsDoc(t) && this.docMsgs
                    ? this.docMsgs.remove(t)
                    : o("WAWebFrontendMsgGetters").getAsProduct(t) != null &&
                        this.productMsgs
                      ? this.productMsgs.remove(t)
                      : o("WAWebFrontendMsgGetters").getAsEventCreation(t) !=
                          null &&
                        this.eventMsgs &&
                        this.eventMsgs.remove(t),
              o("WAWebMsgGetters").getIsKept(t) &&
                this.keptMsgs &&
                this.keptMsgs.remove(t),
              o("WAWebFrontendMsgGetters")
                .getChat(t)
                .unreadMentionMetadata.removeUnreadMentions(t.id.toString()));
          }),
          (a.getMediaMsgs = function () {
            return (
              this.mediaMsgs ||
                (this.mediaMsgs = new (r("WAWebChatMediaMsgsCollection"))()),
              this.mediaMsgs
            );
          }),
          (a.getLinkMsgs = function () {
            return (
              this.linkMsgs ||
                (this.linkMsgs = new (r("WAWebChatLinkMsgsCollection"))()),
              this.linkMsgs
            );
          }),
          (a.getDocMsgs = function () {
            return (
              this.docMsgs ||
                (this.docMsgs = new (r("WAWebChatDocMsgsCollection"))()),
              this.docMsgs
            );
          }),
          (a.getEventMsgs = function () {
            return (
              this.eventMsgs ||
                (this.eventMsgs = new (r("WAWebEventMsgsCollection"))(this)),
              this.eventMsgs
            );
          }),
          (a.getParticipantCount = function () {
            var e;
            return (
              ((e = this.groupMetadata) == null
                ? void 0
                : e.participants.length) || 1
            );
          }),
          (a.iAmAdmin = function () {
            return this.groupMetadata
              ? this.groupMetadata.participants.iAmAdmin()
              : !1;
          }),
          (a.hasKeptMsgs = function () {
            return this.msgs.some(function (e) {
              return o("WAWebMsgGetters").getIsKept(e);
            });
          }),
          (a.canSendPolls = function () {
            return o("WAWebChatModelDerivedMethods").canSendPolls(this);
          }),
          (a.getAbortController = function () {
            var e;
            return (
              (e = this.$ChatImpl$p_3) != null ||
                (this.$ChatImpl$p_3 = new AbortController()),
              this.$ChatImpl$p_3
            );
          }),
          (a.getDeleteSignal = function () {
            return this.getAbortController().signal;
          }),
          (a.getCollection = function () {
            return o("WAWebChatGetters").getIsNewsletter(this)
              ? r("WAWebNewsletterCollection")
              : o("WAWebChatCollection").ChatCollection;
          }),
          (a.updateBotInvokeSystemMsgCreated = async function () {
            (await (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebChatStoreService").ChatStoreService,
                  ).updateChatTable
                : o("WAWebDBUpdateChatTable").updateChatTable
            )(this.id, { hasCreatedBotInvokeSystemMsg: !0 }),
              (this.hasCreatedBotInvokeSystemMsg = !0));
          }),
          (a.updateBizBotSysMsgCreated = async function (t) {
            (await (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebChatStoreService").ChatStoreService,
                  ).updateChatTable
                : o("WAWebDBUpdateChatTable").updateChatTable
            )(this.id, { bizBotSystemMsgType: t }),
              (this.bizBotSystemMsgType = t));
          }),
          (a.$ChatImpl$p_6 = function () {
            return o("WAWebLidMigrationUtils").shouldHaveAccountLid(this.id)
              ? this.accountLid == null
                ? (o("WALogger")
                    .ERROR(
                      g ||
                        (g = babelHelpers.taggedTemplateLiteralLoose([
                          "[presence] getPresenceKey: lid-migrated user no accountLid",
                        ])),
                    )
                    .sendLogs("presence-key-missing-account-lid"),
                  this.id)
                : this.accountLid
              : this.id;
          }),
          n
        );
      })(r("WAWebSuperChatMsgs"));
    ((v.Proxy = "chat"), (v.idClass = r("WAWebWid")));
    var S = o("WAWebBaseModel").defineModel(v);
    function R(e) {
      var t = e.groupMetadata,
        n = e.isGroup,
        r = e.isNewsletter,
        a = e.newsletterMetadata;
      return n
        ? !!(t != null && t.isSuspendedOrTerminated())
        : r
          ? a != null &&
            o("WAWebNewsletterMetadataGetters").getIsSuspendedOrTerminated(a)
          : !1;
    }
    function L() {
      var e = 0;
      for (var t of o("WAWebChatCollection").ChatCollection.getModelsArray())
        e += E(t);
      return e;
    }
    function E(e) {
      try {
        return e.trimMessagesForMemoryPressure();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[memory-pressure] trimming chat messages failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("memory-pressure-trim-chat-failed"),
          0
        );
      }
    }
    function k(e) {
      return (
        e.isFbidBot() &&
        !o("WAWebBotProfileCollection").BotProfileCollection.get(e) &&
        !o("WAWebBotUtils").isHatchBot(e) &&
        !e.isSupportAgentBot()
      );
    }
    async function I(e) {
      try {
        await o("WAWebBotProfileCollection").BotProfileCollection.find(e);
      } catch (e) {
        o("WALogger").WARN(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "ChatModel: BotProfileCollection.find failed ",
              "",
            ])),
          String(e),
        );
      }
    }
    function T(e) {
      var t = e.msgLoadState;
      return (
        t.isLoadingEarlierMsgs || t.isLoadingRecentMsgs || t.isLoadingAroundMsgs
      );
    }
    var D = { name: "inactive_chat_msgs", unit: "messages", release: L };
    function x() {
      return r("gkx")("29553");
    }
    ((l.Chat = S), (l.isSuspendedOrTerminatedFor = R));
  },
  226,
);
