__d(
  "WAWebHistoryMsgHandlerAction",
  [
    "WABase64",
    "WAFilteredCatch",
    "WALogger",
    "WALongInt",
    "WATimeUtils",
    "WAWebAddonProcessMsgs",
    "WAWebAddonProcessMsgsUtils",
    "WAWebAdvHostedAccountTypeSystemMsg",
    "WAWebAeaModuleLoadObserver",
    "WAWebApiContact",
    "WAWebApiFilterAndReplaceMessages",
    "WAWebAsISOCountryCode",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebBizCoexGatingUtils",
    "WAWebBizCoexUtils",
    "WAWebBotTypes",
    "WAWebCTWAGatingUtils",
    "WAWebCallsOnlyGating",
    "WAWebChatConstants",
    "WAWebChatTrustReason",
    "WAWebCheckUpdateOrphanReactions",
    "WAWebContactSystemMsg",
    "WAWebCryptoCurve25519",
    "WAWebCurrentUser",
    "WAWebDBAssociatedMsgsAttachDetachAPI",
    "WAWebDBCreateLidPnMappings",
    "WAWebDBDrainBotOrphansForHistoryMsgs",
    "WAWebDBProcessInitialHistorySyncMessage",
    "WAWebEphemeralityTypes",
    "WAWebEphemeralityUtils",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebHandleAddChats",
    "WAWebHistorySyncLidChatGating",
    "WAWebHistorySyncLogUtils",
    "WAWebHistorySyncNotificationCommonUtils",
    "WAWebHistorySyncNotificationUtils",
    "WAWebHistorySyncStickers",
    "WAWebLidMigrationUtils",
    "WAWebLimitSharingProtoUtils",
    "WAWebMemberLabelHistorySync",
    "WAWebMmSignalSharingExpirationWindowUtils",
    "WAWebMobilePlatforms",
    "WAWebMsgAGMProcessing",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebProcessMessageAssociationMessages",
    "WAWebProtobufsAdv.pb",
    "WAWebProtobufsE2E.pb",
    "WAWebProtobufsHistorySync.pb",
    "WAWebSeedBotProfilesFromHistorySync",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebSyncBootstrap",
    "WAWebSyncdOrphan",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsModelStorage",
    "WAWebUserPrefsMultiDevice",
    "WAWebUserPrefsPhoneNumberHidingThreadPromotionMigration",
    "WAWebUserUtils",
    "WAWebUsernameTypes",
    "WAWebVoipActionWriteCallLogSync",
    "WAWebWid",
    "WAWebWidFactory",
    "WAWebWorkAccountHistoryAction",
    "cr:21347",
    "getErrorSafe",
    "isStringNullOrEmpty",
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
      O = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "HistorySync",
        function () {
          return n("cr:21347");
        },
      );
    async function B(t) {
      var n,
        a,
        i = t.chunkDownloadFinishTimestamp,
        l = t.chunkInfo,
        I = t.historyLidPnMappings,
        T = t.historySyncDataAppliedMetric,
        D = t.historySyncDownloadMetric,
        x = t.newLidMetadata,
        $ = t.newUsernameUpdates,
        P = t.proto;
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync][initial bootstrap] preprocessing started, ",
              "",
            ])),
          o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(l),
        )
        .tags("history-sync");
      var N = [],
        M = {},
        w = {},
        A = new Map(),
        F = {},
        B = [],
        W = new Map(),
        q = new Set(),
        K = 0,
        Q = [],
        X = [],
        Y = [],
        J = o(
          "WAWebHistorySyncNotificationCommonUtils",
        ).getLidMappingAsStringSet(I);
      o("WAWebCurrentUser").isEmployee() &&
        o("WALogger")
          .LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "first lid mappings for initial sync. count: ",
                ". ",
                "...",
              ])),
            J == null ? void 0 : J.size,
            o("WAWebHistorySyncNotificationCommonUtils").getLidsForLogging(J),
          )
          .verbose();
      var Z = new Map(),
        ee = [],
        te = 0,
        ne = 0,
        re = 0,
        oe = [],
        ae =
          o(
            "WAWebBizCoexGatingUtils",
          ).smbHostedLazySystemMsgInsertInHistorySyncEnabled() &&
          (await o("WAWebUserPrefsMultiDevice").getIsHostedMeAccount()) === !0,
        ie = async function (t) {
          var e,
            n,
            a,
            i,
            s,
            u,
            c = t.id;
          o("WAWebCurrentUser").isEmployee() &&
            o("WALogger").LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] processing conversation ",
                  " with ",
                  " messages",
                ])),
              c,
              t.messages.length,
            );
          var d = o("WAWebWidFactory").createWid(c);
          if (d.isNewsletter()) return 0;
          var m = V(d, t);
          if (m.result === "skip-chat") return 0;
          if (m.result === "extracted") {
            var p = m.accountLid;
            if (A.has(p))
              return (
                o("WALogger")
                  .ERROR(
                    S ||
                      (S = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] handleInitialSyncMsgs: Found duplicated accountLid during initial sync",
                      ])),
                  )
                  .sendLogs("duplicated-account-lid-in-history-sync"),
                0
              );
            A.set(p, d);
          } else m.result;
          var _ = d,
            f,
            g =
              o("WAWebHistorySyncLidChatGating").isForcedHistoryLidChat() &&
              d.isRegularUserPn() &&
              m.accountLid != null;
          if (
            (g &&
              m.accountLid != null &&
              (te++,
              ee.length < 3 &&
                ee.push(d.toLogString() + " -> " + m.accountLid.toLogString()),
              (_ = m.accountLid),
              (f = d.toString())),
            d.isUser())
          ) {
            if (d.isLid()) {
              var h = t.pnJid;
              h != null &&
                N.push({
                  lid: d,
                  pn: o("WAWebWidFactory").createUserWidOrThrow(h),
                });
              var y = t.displayName,
                C = t.shareOwnPn;
              if (y != null || C != null) {
                var b = {};
                (y != null && (b.displayNameLID = y),
                  C != null && (b.shareOwnPn = C),
                  x.push({ lid: d, data: b }));
              }
            } else if (t.lidJid != null) {
              var T = o("WAWebWidFactory").createUserLidOrThrow(t.lidJid);
              N.push({ lid: T, pn: d });
            }
          }
          var D = t.name;
          _.isBot() && D != null && D !== "" && X.push({ name: D, wid: _ });
          var $ = [];
          K += t.messages.length;
          var P = [],
            O = new Set(),
            U = [];
          (t.messages.length === 0 && (M[c] = -1),
            r("isStringNullOrEmpty")(t.pHash) || (F[c] = t.pHash));
          var H,
            G = !1,
            ie = [],
            le = 0,
            se = 0;
          (t.messages.forEach(function (e, n) {
            var a, i, s, u;
            if (n === t.messages.length - 1) {
              var m = o("WALongInt").maybeNumberOrThrowIfTooLarge(e.msgOrderId);
              m != null && (M[c] = m);
            }
            var p =
              (e == null ||
              (a = e.message) == null ||
              (a = a.message) == null ||
              (a = a.protocolMessage) == null
                ? void 0
                : a.type) ===
              o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                .REQUEST_WELCOME_MESSAGE;
            if (p) {
              le++;
              return;
            }
            var f =
              (e == null ||
              (i = e.message) == null ||
              (i = i.message) == null ||
              (i = i.protocolMessage) == null
                ? void 0
                : i.type) ===
              o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                .BOT_MEMU_ONBOARDING_MESSAGE;
            if (f) {
              se++;
              return;
            }
            if (
              !o(
                "WAWebLimitSharingProtoUtils",
              ).shouldWithholdHistorySyncMessage(t, e)
            ) {
              if (
                o("WAWebMobilePlatforms").isSMB() &&
                o(
                  "WAWebBizCoexGatingUtils",
                ).smbHostedLazySystemMsgInsertInHistorySyncEnabled() &&
                n === 0 &&
                _.isUser() &&
                t.systemMessageToInsert != null
              )
                switch (t.systemMessageToInsert) {
                  case o("WAWebProtobufsHistorySync.pb").PrivacySystemMessage
                    .E2EE_MSG: {
                    if (ae) break;
                    var g = o(
                      "WAWebAdvHostedAccountTypeSystemMsg",
                    ).genAdvAccountTypeChangeNotificationMsg({
                      accountTypeChangedUser:
                        o("WAWebUserUtils").getMeUserOrThrow(),
                      chatId: _,
                      newAdvAccountType: o("WAWebProtobufsAdv.pb")
                        .ADVEncryptionType.E2EE,
                    });
                    (P.push(g),
                      o(
                        "WAWebBizCoexUtils",
                      ).sendWamCoexPrivacySysMsgHistorySyncInsert(g));
                    break;
                  }
                  case o("WAWebProtobufsHistorySync.pb").PrivacySystemMessage
                    .NE2EE_SELF: {
                    if (!ae) break;
                    var h = o(
                      "WAWebAdvHostedAccountTypeSystemMsg",
                    ).genAdvAccountTypeSelfTransitionToCoexNotificationMsg(
                      _,
                      o("WAWebUserUtils").getMeUserOrThrow(),
                    );
                    (P.push(h),
                      o(
                        "WAWebBizCoexUtils",
                      ).sendWamCoexPrivacySysMsgHistorySyncInsert(h));
                    break;
                  }
                  case o("WAWebProtobufsHistorySync.pb").PrivacySystemMessage
                    .NE2EE_OTHER: {
                    var y = o(
                      "WAWebAdvHostedAccountTypeSystemMsg",
                    ).genAdvAccountTypeChangeNotificationMsg({
                      accountTypeChangedUser:
                        o("WAWebUserUtils").getMeUserOrThrow(),
                      chatId: _,
                      newAdvAccountType: o("WAWebProtobufsAdv.pb")
                        .ADVEncryptionType.HOSTED,
                    });
                    (P.push(y),
                      o(
                        "WAWebBizCoexUtils",
                      ).sendWamCoexPrivacySysMsgHistorySyncInsert(y));
                  }
                }
              var C = o(
                  "WAWebHistorySyncNotificationCommonUtils",
                ).parseWebMsgInfoAndReturnNullOnFailure({
                  protobufChatId: d,
                  message: e.message,
                  chunkInfo: l,
                  allLidMapping: J,
                  totalMissingMapping: Z,
                  historyLidPnMappings: I,
                  dbChatId: _,
                }),
                b =
                  ((s = e.message) == null ||
                  (s = s.message) == null ||
                  (s = s.commentMessage) == null
                    ? void 0
                    : s.targetMessageKey) == null,
                v = (C == null ? void 0 : C.associationType) != null;
              if (b) {
                var S;
                (C != null &&
                  O.has(C.id.toString()) &&
                  O.delete(C == null ? void 0 : C.id.toString()),
                  (C != null &&
                    C.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
                    C.ctwaContext != null) ||
                    P.push(C));
                var R =
                    (S = e.message) == null ||
                    (S = S.message) == null ||
                    (S = S.extendedTextMessage) == null ||
                    (S = S.contextInfo) == null
                      ? void 0
                      : S.externalAdReply,
                  L = C != null ? C : {},
                  E = L.from,
                  k = L.id,
                  T = L.to;
                if (
                  R != null &&
                  (k == null ? void 0 : k.fromMe) != null &&
                  E != null &&
                  T != null &&
                  o("WAWebCTWAGatingUtils").shouldGenerateAGMMsgs(
                    R,
                    k.fromMe,
                    _,
                  )
                ) {
                  var D,
                    x = new (r("WAWebMsgKey"))({
                      fromMe: !k.fromMe,
                      remote: _,
                      id: r("WAWebMsgKey").newId_DEPRECATED(),
                    }),
                    N = o(
                      "WAWebMsgAGMProcessing",
                    ).genHistoryAutomatedGreetingMsg({
                      msgKey: x,
                      ctwaContext: R,
                      to: E,
                      from: T,
                      msgTimestamp:
                        (D = e.message) == null ? void 0 : D.messageTimestamp,
                    });
                  P.push(N);
                }
              }
              if (C != null && v) {
                var w = C.parentMsgKey.toString();
                (O.add(w), U.push(C));
              }
              (($ = $.concat(
                o("WAWebAddonProcessMsgsUtils").parseHistorySyncMsg({
                  webMsgInfo: e.message,
                  parsedWebMsgInfo: C,
                  isFromCag: (u = t.isDefaultSubgroup) != null ? u : !1,
                }),
              )),
                (C == null ? void 0 : C.subtype) === "biz_bot_1p_disclosure" &&
                  (H = o("WAWebBotTypes").BizBotType.BIZ_1P),
                (C == null ? void 0 : C.subtype) === "biz_bot_3p_disclosure" &&
                  (H = o("WAWebBotTypes").BizBotType.BIZ_3P),
                (C == null ? void 0 : C.subtype) ===
                  "ctwa_consumer_data_sharing_disclosure_system_message" &&
                  (G = !0),
                (ie = o(
                  "WAWebMmSignalSharingExpirationWindowUtils",
                ).getUpdatedMmSignalSharingExpirationWindowFromHistorySync(
                  e.message,
                  ie,
                )));
            }
          }),
            le > 0 &&
              o("WALogger").LOG(
                R ||
                  (R = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] Dropped ",
                    " request welcome messages",
                  ])),
                le,
              ),
            se > 0 &&
              o("WALogger").LOG(
                L ||
                  (L = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] Dropped ",
                    " memu onboarding messages",
                  ])),
                se,
              ));
          var ue;
          if (O.size > 0) {
            var ce = o(
              "WAWebProcessMessageAssociationMessages",
            ).classifyAssociatedMsgsFromHistorySyncUsingMissingParentsCache(
              U,
              O,
            );
            ce != null &&
              ce.validAssociatedMsgs &&
              (ue = o("WAWebApiFilterAndReplaceMessages").validateMsgFn(
                ce == null ? void 0 : ce.validAssociatedMsgs,
              ));
          }
          ((P = o(
            "WAWebApiFilterAndReplaceMessages",
          ).filterAndReplaceMessagesInitialHistorySync(P, ue)),
            (P = P.reverse()));
          var de = o(
            "WAWebLimitSharingProtoUtils",
          ).getAcp2SettingFromProtocolHistorySyncConversation(t);
          if (
            de != null &&
            (W.set(_.toString(), de),
            o("WAWebLimitSharingProtoUtils").shouldInjectAcp2HistorySyncNotice(
              de,
              _,
              P,
            ))
          ) {
            var me = babelHelpers.extends(
              {},
              o("WAWebContactSystemMsg").genAcp2UpdateSystemMsg(_, de),
              { t: Math.floor(Number(de.settingTimestamp) / 1e3) },
            );
            P.push(me);
          }
          var pe = t.contactPrimaryIdentityKey;
          if (pe && r("WAWebWid").isUser(_)) {
            var _e = o("WAWebSignalCommonUtils").bufferToStr(
              o("WAWebCryptoCurve25519").toSignalCurvePubKey(pe),
            );
            Q.push({
              userId: o("WAWebWidFactory").asUserWidOrThrow(_),
              identityKey: _e,
              aeaAccountType: t.contactAccountEncryptionAttestationType,
              nonE2EeType: t.nonE2EeType,
            });
          }
          var fe = t.nonE2EeType;
          fe != null &&
            m.accountLid != null &&
            Y.push({ user: m.accountLid, nonE2EeType: fe });
          var ge, he, ye;
          if (((e = t.disappearingMode) == null ? void 0 : e.initiator) != null)
            switch (t.disappearingMode.initiator) {
              case o("WAWebProtobufsE2E.pb").DisappearingMode$Initiator
                .CHANGED_IN_CHAT:
                ((ge = o("WAWebEphemeralityTypes").DisappearingModeInitiator
                  .ChangedInChat),
                  (he = o("WAWebEphemeralityTypes").DisappearingModeTrigger
                    .ChatSettings));
                break;
              case o("WAWebProtobufsE2E.pb").DisappearingMode$Initiator
                .INITIATED_BY_ME:
                ((ge = o("WAWebEphemeralityTypes").DisappearingModeInitiator
                  .InitiatedByMe),
                  (he = o("WAWebEphemeralityTypes").DisappearingModeTrigger
                    .AccountSettings),
                  (ye = !0));
                break;
              case o("WAWebProtobufsE2E.pb").DisappearingMode$Initiator
                .INITIATED_BY_OTHER:
              case o("WAWebProtobufsE2E.pb").DisappearingMode$Initiator
                .BIZ_UPGRADE_FB_HOSTING:
                ((ge = o("WAWebEphemeralityTypes").DisappearingModeInitiator
                  .InitiatedByOther),
                  (he = o("WAWebEphemeralityTypes").DisappearingModeTrigger
                    .AccountSettings),
                  (ye = !1));
                break;
            }
          if (((n = t.disappearingMode) == null ? void 0 : n.trigger) != null) {
            var Ce = o(
              "WAWebEphemeralityUtils",
            ).getDisappearingModeTriggerFromProtobuf(
              t.disappearingMode.trigger,
            );
            Ce != null && (he = Ce);
          }
          ((a = t.disappearingMode) == null ? void 0 : a.initiatedByMe) !=
            null && (ye = t.disappearingMode.initiatedByMe);
          var be = t.tcToken != null && t.tcTokenTimestamp != null;
          if (o("WAWebCurrentUser").isEmployee()) {
            var ve;
            o("WALogger").LOG(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "handleInitialSyncMsgs: incoming chat info: protobufChatId=",
                  ", dbChatId=",
                  ", ",
                  ", ",
                  "",
                ])),
              d,
              _,
              (ve = m.accountLid) != null ? ve : "n/a",
              _.isRegularUser()
                ? o("WAWebApiContact").getAlternateUserWid(
                    o("WAWebWidFactory").asUserWidOrThrow(_),
                  )
                : "n/a",
            );
          }
          var Se = m.accountLid,
            Re = babelHelpers.extends(
              {
                t: o("WALongInt").maybeNumberOrThrowIfTooLarge(
                  (i = t.conversationTimestamp) != null
                    ? i
                    : t.lastMsgTimestamp,
                ),
                accountLid: Se,
                id: _,
                unreadCount: t.unreadCount,
                ephemeralDuration: t.ephemeralExpiration,
                ephemeralSettingTimestamp: t.ephemeralSettingTimestamp,
                disappearingModeInitiator: ge,
                disappearingModeTrigger: he,
                disappearingModeInitiatedByMe: ye,
                endOfHistoryTransferType:
                  (s = t.endOfHistoryTransferType) != null
                    ? s
                    : o("WAWebChatConstants")
                        .ConversationEndOfHistoryTransferModelPropType
                        .INCOMPLETE,
                name: t.name,
                notSpam: t.notSpam,
              },
              o("WAWebChatTrustReason").getHistoryChatTrustProps(t.notSpam),
              {
                isSenderNewAccount: t.isSenderNewAccount,
                isSenderSuspicious: t.isSenderSuspicious,
                pendingInitialLoading: !1,
                unreadMentionCount: t.unreadMentionCount,
                tcToken: be ? t.tcToken : null,
                tcTokenTimestamp: be ? t.tcTokenTimestamp : null,
                tcTokenSenderTimestamp: t.tcTokenSenderTimestamp,
                bizBotSystemMsgType: H,
                hasCtwaConsumerDataSharingDisclosureSystemMsg: G || void 0,
                isLocked: t.locked,
                limitSharing: o(
                  "WAWebLimitSharingProtoUtils",
                ).getLimitSharingFromProtocolHistorySyncConversation(t),
                capiThreadControl: z(t.maibaAiThreadEnabled),
                historyChatId: f,
              },
            );
          if (
            (_.isLid() && (Re.lidOriginType = j(t.lidOriginType)),
            t.archived != null && (Re.archive = t.archived),
            t.authAgentParentCompanyName != null)
          ) {
            var Le;
            ((Re.parentCompanyName = t.authAgentParentCompanyName),
              (Re.obaPhoneNumber =
                (Le = t.authAgentObaPhoneNumber) != null ? Le : ""));
          }
          ((u = ie) != null &&
            u.length &&
            (Re.mmSignalSharingExpirationWindow = o(
              "WAWebMmSignalSharingExpirationWindowUtils",
            ).getSortedMmSignalSharingExpirationWindowFromHistorySync(ie)),
            oe.push(
              o("WAWebHistorySyncNotificationUtils")
                .saveGroupMetadataForLeftGroup(t, Re.id)
                .catch(function (e) {
                  o("WALogger")
                    .WARN(
                      k ||
                        (k = babelHelpers.taggedTemplateLiteralLoose([
                          "[history sync] history_sync_notification_handler: saveGroupMetadataForLeftGroup failed",
                        ])),
                    )
                    .tags("history-sync");
                }),
            ));
          var Ee = _.toString(),
            ke = q.has(c);
          ke ? ne++ : q.add(c);
          var Ie = Object.prototype.hasOwnProperty.call(w, Ee);
          (Ie ? re++ : ke || B.push(Re),
            (w[Ee] = { chatInfo: Re, msgs: P, unifiedAddons: $ }));
        },
        le;
      for (var se of P.conversations) le = await ie(se);
      (te > 0 &&
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync] overriding ",
              " chat ids => ",
              "",
            ])),
          te,
          ee,
        ),
        ne > 0 &&
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] found ",
                " duplicated protobuf conversation ids during initial sync",
              ])),
            ne,
          ),
        re > 0 &&
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] found ",
                " duplicated db conversation ids during initial sync",
              ])),
            re,
          ));
      for (var ue of P.accounts) {
        var ce = H(ue);
        ce && $.push(ce);
      }
      var de = o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
        l,
        K,
        B.length,
      );
      (o("WALogger")
        .LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync][initial bootstrap] preprocessing completed, ",
              "",
            ])),
          de,
        )
        .tags("history-sync"),
        N.length > 0 &&
          (o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] saving ",
                " LIDxPN mappings obtained from conversations",
              ])),
            N.length,
          ),
          await o("WAWebDBCreateLidPnMappings").createLidPnMappings({
            mappings: N,
            write: "now",
            identityChangeHandlingEnabled: !1,
            learningSource: "history-msg-handler",
          })),
        (D.mdBootstrapMessagesCount = K),
        (D.mdBootstrapChatsCount = P.conversations.length),
        o("WAWebHistorySyncNotificationUtils").commitHistoryDownloadedMetric({
          chunkDownloadFinishTimestamp: i,
          historySyncDownloadMetric: D,
          isSuccess: !0,
          startTs: l.historySyncStepStartedTs,
        }),
        r("WAWebSyncBootstrap").markInitialHistorySyncCountDebugStats(
          K,
          B.length,
        ));
      var me = 0,
        pe = [],
        _e = [];
      (Q.forEach(function (e) {
        var t = e.aeaAccountType,
          n = e.identityKey,
          r = e.nonE2EeType,
          a = e.userId;
        !a.isLid() &&
          o("WAWebApiContact").getCurrentLid(a) == null &&
          a.isRegularUser() &&
          me++;
        try {
          var i = o("WAWebSignalCommonUtils").createSignalAddress(a).toString();
          o("WAWebUserUtils").isMeAccount(a)
            ? o("WAWebHistorySyncNotificationUtils")
                .checkSelfHistorySyncIdentity(i, n)
                .catch(function () {
                  o("WALogger")
                    .ERROR(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose(
                          [
                            "[history sync] handleInitialSyncMsgs: can't save the identity key.",
                          ],
                          [
                            "[history sync] handleInitialSyncMsgs: can\\'t save the identity key.",
                          ],
                        )),
                    )
                    .sendLogs("failed-self-identity-check-from-history-sync");
                })
            : (pe.push({ identifier: i, identityKey: n }),
              t != null &&
                _e.push({
                  user: a,
                  identityKey: n,
                  accountType: t,
                  nonE2EeType: r,
                }));
        } catch (e) {
          o("WALogger").ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose(
                [
                  "[history sync] handleInitialSyncMsgs: can't save the identity key.",
                ],
                [
                  "[history sync] handleInitialSyncMsgs: can\\'t save the identity key.",
                ],
              )),
          );
        }
      }),
        await o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .bulkCreateIdentity(pe),
        me > 0 &&
          o("WALogger")
            .ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] handleInitialSyncMsgs: there are Identities with missing LIDs: ",
                  "",
                ])),
              me,
            )
            .sendLogs(
              "handleInitialSyncMsgs: there are Identities with missing LIDs",
              { sampling: 0.01 },
            ));
      try {
        await Promise.all(oe);
      } catch (e) {
        o("WALogger")
          .WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] handleInitialSyncMsgs: saving group metadata failed",
              ])),
          )
          .tags("history-sync");
      }
      (await o(
        "WAWebSeedBotProfilesFromHistorySync",
      ).seedBotProfilesFromHistorySync(X),
        await r("WAWebHandleAddChats")(B),
        await ((n = O()) == null ? void 0 : n.applyAeaHistoryChatTypes(Y)),
        await o(
          "WAWebWorkAccountHistoryAction",
        ).rememberWorkAccountsFromHistory(Y),
        await o("WAWebLimitSharingProtoUtils").applyAcp2HistorySyncAdoptions(W),
        await o("WAWebGroupRootKeyEntryPoints").stageHistorySyncGroupRootKeys(
          P.conversations,
        ),
        await U(w, de),
        await ((a = O()) == null ? void 0 : a.applyAeaHistoryAccountStates(_e)),
        o("WALogger")
          .LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync][initial bootstrap] data applied, ",
                "",
              ])),
            de,
          )
          .tags("history-sync"),
        o("WAWebHistorySyncNotificationUtils").commitHistoryDataAppliedMetric({
          historySyncDataAppliedMetric: T,
          startTs: l.historySyncStepStartedTs,
          isSuccess: !0,
          forceFlushWamBuffer: !0,
        }),
        o("WALogger").LOG(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync] storing initial sync messages complete, ",
              "",
            ])),
          o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
            l,
            K,
            B.length,
          ),
        ),
        o("WALogger").LOG(
          b ||
            (b = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync] set history initial sync boundary with length ",
              "",
            ])),
          Object.keys(M).length,
        ),
        await Promise.all([
          o(
            "WAWebHistorySyncNotificationUtils",
          ).handleChatThreadLoggingMetadata(P),
          o("WAWebUserPrefsHistorySync").setHistoryInitialSyncBoundary(M),
          P.companionMetaNonce != null
            ? o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
                "WAWebCompanionMetaNonce",
                P.companionMetaNonce,
              )
            : null,
          G(P.nctSalt),
        ]),
        o("WAWebUserPrefsModelStorage").setInitialGroupPhash(F),
        o("WAWebHistorySyncNotificationCommonUtils").reportMissingMapping(Z));
    }
    async function W(e) {
      var t = e.chunkDownloadFinishTimestamp,
        n = e.chunkInfo,
        r = e.historySyncDataAppliedMetric,
        a = e.historySyncDownloadMetric,
        i = e.proto;
      (o("WALogger").LOG(
        I ||
          (I = babelHelpers.taggedTemplateLiteralLoose([
            "[history sync] processing history non blocking data",
          ])),
      ),
        o("WAWebHistorySyncNotificationUtils").commitHistoryDownloadedMetric({
          chunkDownloadFinishTimestamp: t,
          historySyncDownloadMetric: a,
          isSuccess: !0,
          startTs: n.historySyncStepStartedTs,
        }),
        i.pastParticipants != null &&
          i.pastParticipants.length > 0 &&
          (await o("WAWebHistorySyncNotificationUtils").processPastParticipants(
            i,
            n,
          )),
        i.callLogRecords != null &&
          i.callLogRecords.length > 0 &&
          (await q(i, n)),
        i.conversations != null &&
          (await o("WAWebMemberLabelHistorySync").processMemberLabels(i)),
        o("WAWebHistorySyncStickers").processRecentStickers(i, n),
        o("WAWebHistorySyncNotificationUtils").commitHistoryDataAppliedMetric({
          historySyncDataAppliedMetric: r,
          startTs: n.historySyncStepStartedTs,
          isSuccess: !0,
        }));
    }
    async function q(e, t) {
      (o("WALogger").LOG(
        T ||
          (T = babelHelpers.taggedTemplateLiteralLoose([
            "[history sync] start processing call log records",
          ])),
      ),
        e.callLogRecords.sort(function (e, t) {
          var n = e.startTime,
            r = t.startTime;
          return (
            o("WATimeUtils").castToUnixTime(parseInt(String(n), 10)) -
            o("WATimeUtils").castToUnixTime(parseInt(String(r), 10))
          );
        }),
        await Promise.all(
          e.callLogRecords.map(async function (e) {
            await o(
              "WAWebVoipActionWriteCallLogSync",
            ).generateCallLogFromCallSyncRecord({
              callLogRecord: e,
              fromHistorySync: !0,
            });
          }),
        ),
        o("WALogger").LOG(
          D ||
            (D = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync] storing call log records complete, ",
              "",
            ])),
          o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
            t,
            e.callLogRecords.length,
          ),
        ));
    }
    function U(e, t) {
      if (o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled())
        return Promise.resolve();
      var n = { add: "last", isHistory: !0 },
        a = Object.keys(e).map(function (t) {
          return o("WAWebBackendApi").frontendSendAndReceive(
            "processMultipleMessages",
            {
              chatId: o("WAWebWidFactory").createWid(t),
              msgObjs: e[t].msgs,
              meta: n,
              processMessagesOrigin: "historyMsgHandlerAction",
              chatMsgsCollection: null,
            },
          );
        });
      return Promise.all(
        [].concat(a, [
          o("WAWebDBProcessInitialHistorySyncMessage").storeInitialSyncMessages(
            e,
            t,
          ),
        ]),
      )
        .then(function () {
          var t,
            n = (t = Array.prototype).concat.apply(
              t,
              Object.keys(e).map(function (t) {
                return e[t].msgs.map(function (e) {
                  return e.id.toString();
                });
              }),
            );
          o("WAWebCheckUpdateOrphanReactions")
            .checkUpdateForOrphanReactions(n)
            .catch(function () {
              o("WALogger")
                .ERROR(
                  x ||
                    (x = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] Failed update for orphan reactions",
                    ])),
                )
                .sendLogs("failed-update-for-orphan-reactions");
            });
          var r = Object.keys(e).flatMap(function (t) {
            return e[t].msgs.flatMap(function (e) {
              var t;
              return ((t = e.threadIds) != null ? t : []).map(function (e) {
                return e.toString();
              });
            });
          });
          return o("WAWebSyncdOrphan").checkOrphanMutations(
            n,
            Object.keys(e),
            r,
          );
        })
        .then(async function () {
          var t = Object.keys(e).flatMap(function (t) {
            return e[t].msgs;
          });
          (await o(
            "WAWebDBDrainBotOrphansForHistoryMsgs",
          ).drainBotOrphansForHistoryMsgs(t),
            await o(
              "WAWebDBAssociatedMsgsAttachDetachAPI",
            ).attachDetachedChildrenAfterHistorySync(t));
        })
        .then(function () {
          var t;
          return Promise.all(
            (t = Array.prototype).concat.apply(
              t,
              Object.keys(e).map(function (t) {
                return e[t].unifiedAddons;
              }),
            ),
          ).then(function (e) {
            var t;
            return o("WAWebAddonProcessMsgs").processHistoryMsgs(
              (t = []).concat.apply(t, e),
            );
          });
        })
        .catch(
          o("WAFilteredCatch").filteredCatch(
            o("WAWebBackendErrors").LogoutDrop,
            r("WAWebNoop"),
          ),
        )
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] error occurred",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs(
              "msg_handler for MD: error storing/processing multiple messages",
            );
        });
    }
    function V(e, t) {
      if (!o("WAWebLidMigrationUtils").shouldHaveAccountLid(e))
        return { result: "not-needed" };
      if (t.accountLid != null) {
        var n = o("WAWebWidFactory").createUserLidOrThrow(t.accountLid);
        return { result: "extracted", accountLid: n };
      }
      return e.isLid()
        ? { result: "extracted", accountLid: e }
        : (o("WALogger")
            .ERROR(
              P ||
                (P = babelHelpers.taggedTemplateLiteralLoose([
                  "[history sync] handleInitialSyncMsgs: Migrated account not sending accountLid for a PN chat in history sync",
                ])),
            )
            .sendLogs("missing-account-lid-in-history-sync"),
          { result: "skip-chat" });
    }
    function H(e) {
      var t = e.lid,
        n = e.username,
        a = e.countryCode;
      if (!(t == null || (n == null && a == null))) {
        var i = o("WAWebWidFactory").createUserWidOrThrow(t),
          l;
        if (
          (a != null &&
            ((l = o("WAWebAsISOCountryCode").asISOCountryCode(a)),
            !l &&
              o("WAWebCurrentUser").isEmployee() &&
              o("WALogger")
                .WARN(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] invalid country code retrieved",
                    ])),
                )
                .sendLogs("invalid-country-code-for-username-history-sync", {
                  sampling: 0.01,
                })),
          n != null)
        )
          try {
            var s = {
              userId: i,
              username: o("WAWebUsernameTypes").asUsername(n),
            };
            return (l != null && (s.usernameCountryCode = l), s);
          } catch (e) {
            return (
              o("WALogger")
                .ERROR(
                  M ||
                    (M = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] handleInitialSyncMsgs: invalid username received.",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("invalid-username-history-sync"),
              l != null ? { userId: i, usernameCountryCode: l } : null
            );
          }
        else if (l != null) return { userId: i, usernameCountryCode: l };
      }
    }
    function G(e) {
      return e != null
        ? (o("WALogger").LOG(
            w ||
              (w = babelHelpers.taggedTemplateLiteralLoose([
                "[history sync] Stored NCT salt, size=",
                " bytes",
              ])),
            e.byteLength,
          ),
          o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
            "WAWebNctSalt",
            o("WABase64").encodeB64(e),
          ))
        : null;
    }
    function z(e) {
      return e === !0
        ? o("WAWebProtobufsE2E.pb")
            .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
            .CONTROL_TAKEN
        : e === !1 || e === void 0
          ? o("WAWebProtobufsE2E.pb")
              .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
              .UNKNOWN
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function j(e) {
      if (e != null) {
        var t = o("WAWebUsernameTypes").LidOriginType.cast(e);
        return t == null
          ? (o("WALogger")
              .ERROR(
                A ||
                  (A = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] handleInitialSyncMsgs: invalid lidOriginType received.",
                  ])),
              )
              .sendLogs(
                "handleInitialSyncMsgs: invalid lidOriginType received: " + e,
              ),
            o("WAWebUsernameTypes").LidOriginType.GENERAL)
          : t === o("WAWebUsernameTypes").LidOriginType.PNH_CTWA &&
              o(
                "WAWebUserPrefsPhoneNumberHidingThreadPromotionMigration",
              ).hasPhoneNumberHidingThreadPromotionMigrationStarted()
            ? (o("WALogger")
                .WARN(
                  F ||
                    (F = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] handleInitialSyncMsgs: overriding PNH_CTWA to GENERAL post-migration",
                    ])),
                )
                .sendLogs(
                  "handleInitialSyncMsgs: overriding PNH_CTWA lidOriginType to GENERAL post-migration",
                ),
              o("WAWebUsernameTypes").LidOriginType.GENERAL)
            : t;
      }
      return o("WAWebUsernameTypes").LidOriginType.GENERAL;
    }
    ((l.handleInitialSyncMsgs = B),
      (l.handleNonBlockingData = W),
      (l.getUsernameUpdate = H),
      (l.storeNctSaltFromHistorySync = G),
      (l.getCapiThreadControlForHistorySync = z),
      (l.determineLidOriginTypeForHistorySync = j));
  },
  98,
);
