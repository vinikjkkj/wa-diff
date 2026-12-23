__d(
  "WAWebCreateChat",
  [
    "JSResourceForInteraction",
    "WAFilterObjectNullishProps",
    "WALogger",
    "WAWebAeaModuleLoadObserver",
    "WAWebApiBusinessProfile",
    "WAWebApiChat",
    "WAWebApiChatCommon",
    "WAWebApiContact",
    "WAWebApiContactUsernameFields",
    "WAWebApiOrphanTcToken",
    "WAWebApiVerifiedBusinessName",
    "WAWebBackendApi",
    "WAWebBotStaticProfiles",
    "WAWebBotTypes",
    "WAWebBusinessHoldoutsNewChatPrefetch",
    "WAWebChatOpeningNotice",
    "WAWebChatTrustReason",
    "WAWebChatViewMode.flow",
    "WAWebContactSystemMsg",
    "WAWebCtwaAGMUtils",
    "WAWebEphemeralityResolver",
    "WAWebEphemeralityTypes",
    "WAWebEphemeralityUtils",
    "WAWebFMXGatingUtils",
    "WAWebFetchAndSetIntegritySignals",
    "WAWebFetchLearnedPnStateOnNewChat",
    "WAWebGetCTWAEligibilityFromConversion",
    "WAWebGetMessageCache",
    "WAWebHandleMsgTypes",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebInitialSystemMsg",
    "WAWebIsUserInitiatedOutgoingMsg",
    "WAWebLidAwareContactsDB",
    "WAWebLidMigrationUtils",
    "WAWebMsgEphemerality",
    "WAWebPrivacyModeSystemMsg",
    "WAWebPsFmxActionWamEvent",
    "WAWebQueryBusinessProfile",
    "WAWebUpdateLidMetadataJob",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebWamEnumFmxEntryPoint",
    "WAWebWamEnumFmxEvent",
    "WAWebWidFactory",
    "WAWebWorkerSafeBackendApi",
    "cr:17538",
    "getErrorSafe",
    "nullthrows",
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
      C = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "ThreadStateStore",
        function () {
          return n("cr:17538");
        },
      ),
      b = r("JSResourceForInteraction")(
        "WAWebFetchBotProfileOnChatAdd",
      ).__setRef("WAWebCreateChat");
    async function v(t) {
      if (!(!t.isFbidBot() || o("WAWebBotStaticProfiles").isStaticProfile(t)))
        try {
          var n = await b.load(),
            a = n.fetchBotProfileOnChatAdd;
          await a(t);
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "createChat: loading the bot profile fetch failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bot-chat-add-profile-load-failed");
        }
    }
    async function S(e) {
      var t,
        n = e.createChatOrigin,
        a = e.destination,
        i = e.initialProps,
        l = e.options,
        g = l != null ? l : {},
        h = g.createdOffline,
        y = h === void 0 ? !1 : h,
        b = g.firstIncomingMsg,
        S = g.forceUsync,
        E = S === void 0 ? !1 : S,
        D = g.nextPrivacyMode,
        N = g.suppressInitialE2EENotice,
        M = N === void 0 ? !1 : N;
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose(["createChat: ", ""])),
        n,
      );
      var w = a.chatId;
      if (w.isLid()) {
        r("nullthrows")(
          i == null ? void 0 : i.lidOriginType,
          "Origin type is missing when creating LID chat",
        );
        var A = await o("WAWebApiContact").getContactRecord(
          o("WAWebUserUtils").getMeLidUserOrThrow(),
        );
        n === "username_contactless_search" &&
          (A == null ? void 0 : A.username) == null &&
          (await o("WAWebUpdateLidMetadataJob").updateLidMetadataJob([
            { lid: w, data: { shareOwnPn: !0 } },
          ]));
      }
      var F =
          w.isUser() && E
            ? await o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
                "getOrQueryUsyncInfo",
                { wid: w, forceUsync: !0 },
              )
            : null,
        O = F == null ? w : F.wid;
      if (!w.equals(O)) {
        var B = await o("WAWebApiChatCommon").getChatRecord(O);
        if (B != null) return;
      }
      var W = !1,
        q = !1,
        U = null;
      if ((F == null ? void 0 : F.bizInfo) != null) {
        var V, H;
        ((W = (V = F.bizInfo) == null ? void 0 : V.verifiedName.isApi),
          (q = (H = F.bizInfo) == null ? void 0 : H.verifiedName.isSmb),
          (U = o(
            "WAWebPrivacyModeSystemMsg",
          ).getPrivacyModeFromQueryExistResponse(F)));
      } else if (F == null) {
        var G = await o(
          "WAWebApiVerifiedBusinessName",
        ).getVerifiedBusinessNameRecordLidAware(O);
        G != null &&
          ((q = G.isSmb),
          (W = G.isApi),
          (U =
            G.privacyMode != null
              ? o(
                  "WAWebApiVerifiedBusinessName",
                ).convertPrivacyModeFromStorageType(G.privacyMode)
              : null));
      }
      var z = i != null ? babelHelpers.extends({}, i, { id: O }) : { id: O },
        j = null;
      if (o("WAWebLidMigrationUtils").shouldHaveAccountLid(O)) {
        var K,
          Q,
          X,
          Y = r("nullthrows")(
            a.accountLid,
            "account lid not provided for one on one chat creation",
          );
        ((z.accountLid = Y),
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "createChat: new chat id=",
                " lid=",
                " pn=",
                "",
              ])),
            O.toLogString(),
            Y.toLogString(),
            (K =
              (Q = o("WAWebLidMigrationUtils").toPn(O)) == null
                ? void 0
                : Q.toLogString()) != null
              ? K
              : "n/a",
          ),
          (j = await ((X = C()) == null
            ? void 0
            : X.readNewChatNonE2eeState(Y))),
          j != null && (z.aeaThreadState = String(j.state)));
      }
      var J =
        O.isUser() && !O.isBot()
          ? await $({ firstIncomingMsg: b, id: O, userIsEnterprise: W })
          : null;
      J != null &&
        (o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[DMResolve] DM settings found for new chat",
            ])),
        ),
        (z.ephemeralDuration = J.duration),
        (z.ephemeralSettingTimestamp = J.settingTimestamp),
        (z.disappearingModeInitiator = J.initiator),
        (z.disappearingModeTrigger = J.disappearingModeTrigger),
        (z.disappearingModeInitiatedByMe = J.initiatedByMe),
        J.afterReadDuration != null &&
          (z.afterReadDuration = J.afterReadDuration));
      var Z = o("WAWebPrivacyModeSystemMsg").getLatestPrivacyMode(D, U);
      O.isUser() &&
        o("WAWebBackendApi").frontendFireAndForget("updateBusinessInfo", {
          contactId: O,
          businessInfo: { privacyMode: Z },
        });
      var ee;
      (b == null ? void 0 : b.subtype) !== "ephemeral_setting" &&
        (ee = x(
          O,
          J == null ? void 0 : J.duration,
          J == null ? void 0 : J.initiator,
          J == null ? void 0 : J.afterReadDuration,
        ));
      var te =
          (b == null ? void 0 : b.ctwaContext) != null
            ? o(
                "WAWebGetCTWAEligibilityFromConversion",
              ).getCTWAEligibilityFromConversion({
                conversionData: b.ctwaContext.conversionData,
                conversionSource: b.ctwaContext.conversionSource,
                ctwaSignals: b.ctwaContext.ctwaSignals,
              })
            : null,
        ne = b == null ? void 0 : b.ctwaContext,
        re =
          (ne == null ? void 0 : ne.sourceApp) !==
          o("WAWebCtwaAGMUtils").AGM_SOURCE_APP.WHATSAPP,
        oe = n === "signupAGM",
        ae = ne != null && te != null && !te.is3pdag,
        ie = L(b),
        le = ne != null && re,
        se = await o("WAWebContactSystemMsg").genContactInfoCardMsg(O, {
          isSmb: q,
          isEnterprise:
            W ||
            (b == null ? void 0 : b.senderOrRecipientAccountTypeHosted) === !0,
          iAmStartingChat: ie,
          isWASupportStartingChat: b != null && O.isCAPISupportAccount(),
          isFromCTWA: ae,
          isFMXCtWA: le,
          isSignupDeeplink: oe,
        });
      if (O.isUser()) {
        var ue = R(b, le);
        ((z.notSpam = ue == null ? void 0 : ue.notSpam),
          (z.notSpamReason = ue == null ? void 0 : ue.notSpamReason));
      }
      se != null &&
        new (o("WAWebPsFmxActionWamEvent").PsFmxActionWamEvent)({
          fmxEntryPoint: o("WAWebWamEnumFmxEntryPoint").FMX_ENTRY_POINT
            .FMX_CARD,
          fmxEvent: o("WAWebWamEnumFmxEvent").FMX_EVENT.FMX_CARD_INSERTED,
          isSenderSmb: q,
        }).commit();
      var ce;
      (q || W) && (ce = await P(O));
      var de = k(Z, j),
        me = (await r("WAWebInitialSystemMsg")(O, de, ce)).filter(function (e) {
          return !M || e.subtype !== "encrypt";
        });
      (j != null &&
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] createChat chat=",
              " thread_state=",
              " enforced=",
              " e2ee_notice=",
              "",
            ])),
          O.toLogString(),
          j.state,
          String(j.isEnforced),
          String(
            me.some(function (e) {
              return e.subtype === "encrypt";
            }),
          ),
        ),
        me.some(function (e) {
          return e.subtype === "biz_bot_3p_disclosure";
        })
          ? (z.bizBotSystemMsgType = o("WAWebBotTypes").BizBotType.BIZ_3P)
          : me.some(function (e) {
              return e.subtype === "biz_bot_1p_disclosure";
            }) &&
            (z.bizBotSystemMsgType = o("WAWebBotTypes").BizBotType.BIZ_1P));
      var pe = await o("WAWebApiOrphanTcToken").getOrphanTcToken(O);
      if (pe) {
        var _e, fe;
        (o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "createChat: found orphan tc token for ",
              "",
            ])),
          O.toLogString(),
        ),
          (z.tcToken = (_e = pe.tcToken) != null ? _e : null),
          (z.tcTokenTimestamp = (fe = pe.tcTokenTimestamp) != null ? fe : null),
          await o("WAWebApiOrphanTcToken").removeOrphanTcToken(O));
      }
      var ge;
      if (
        O.isLid() &&
        o(
          "WAWebUsernameGatingUtils",
        ).usernameAdoptionAndEngagementMonitoringEnabled()
      ) {
        var he = o("WAWebLidMigrationUtils").toPn(O) != null;
        if (he) z.isUsernameThreadAtCreation = !1;
        else {
          var ye;
          ((ge = await o("WAWebApiContact").getContactRecord(O)),
            (z.isUsernameThreadAtCreation =
              ((ye = ge) == null ? void 0 : ye.username) != null));
        }
      }
      (await o("WAWebBackendApi").frontendFireAndForget("chatCollectionGadd", {
        chat: z,
      }),
        await o("WAWebApiChat").createChatRecord(O, T(z)));
      var Ce = z.accountLid,
        be =
          Ce != null && j == null
            ? await ((t = C()) == null
                ? void 0
                : t.settleNewChatNonE2eeState(Ce))
            : null;
      if (
        ((q || W) &&
          Ce != null &&
          o(
            "WAWebBusinessHoldoutsNewChatPrefetch",
          ).prefetchBusinessHoldoutsForNewChat(Ce),
        se != null &&
          !q &&
          !W &&
          o("WAWebFMXGatingUtils").isExpandFmxMexEnabled())
      ) {
        var ve = o(
          "WAWebFetchAndSetIntegritySignals",
        ).fetchAndSetIntegritySignals(O);
        o("WAWebBackendApi").frontendFireAndForget("chatCollectionUpdate", {
          updates: [{ id: O, integritySignalsPromise: ve }],
        });
      }
      var Se = o("WAWebHandleMsgTypes").MessageOverwriteOption.NO_OVERWRITE,
        Re = !1,
        Le = [j, be].find(function (e) {
          return (e == null ? void 0 : e.isEnforced) === !0;
        }),
        Ee = []
          .concat(
            Le != null ? I(O, me, { userIsEnterprise: W, userIsSmb: q }) : me,
            [se, ee],
          )
          .filter(Boolean);
      if (
        (be != null &&
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] createChat chat=",
                " settled_state=",
                " enforced=",
                " e2ee_notice_replaced=",
                "",
              ])),
            O.toLogString(),
            be.state,
            String(be.isEnforced),
            String(
              be.isEnforced &&
                me.some(function (e) {
                  return e.subtype === "encrypt";
                }),
            ),
          ),
        y)
      )
        o("WAWebGetMessageCache")
          .getMessageCache()
          .addMessages(
            Ee.map(function (e) {
              return { msg: e };
            }),
            !1,
          )
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "createChat: failed to add messages to the message cache",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("createChat-add-messages-failed");
          });
      else {
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "createChat: will add ",
              " messages to chat ",
              "",
            ])),
          Ee.length,
          O.toLogString(),
        );
        for (var ke of Ee)
          await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
            chatId: O,
            newMsg: ke,
            handleSingleMsgOrigin: "createChat",
            messageOverwriteOption: Se,
            preserveOrder: Re,
          });
        var Ie = Ee.find(function (e) {
          return (
            e.subtype ===
              o("WAWebChatOpeningNotice").CHAT_OPENING_NOTICE.META_PRIVACY ||
            e.subtype ===
              o("WAWebChatOpeningNotice").CHAT_OPENING_NOTICE.NON_E2EE_PRIVACY
          );
        });
        if (Ce != null && Le != null && Ie != null) {
          var Te;
          await ((Te = C()) == null
            ? void 0
            : Te.recordAeaNewChatDisclosure(Ce, Le.state, Ie.id.toString()));
        }
      }
      if (a.chatId.isUser()) {
        var De = o("WAWebWidFactory").createUserWidOrThrow(a.chatId.toString()),
          xe = De.toJid(),
          $e = o("WAWebApiContact").getContactHash(xe),
          Pe = { id: xe, contactHash: $e },
          Ne;
        if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
          var Me, we;
          ((Ne =
            (Me = (we = ge) == null ? void 0 : we.usernameCountryCode) != null
              ? Me
              : await o(
                  "WAWebApiContactUsernameFields",
                ).getOrFetchContactUsernameCountryCode(O)),
            Ne != null && (Pe.usernameCountryCode = Ne));
        }
        await r("WAWebLidAwareContactsDB").createOrMerge(xe, Pe);
      }
      (v(a.chatId),
        Ce != null &&
          o("WAWebFetchLearnedPnStateOnNewChat").fetchLearnedPnStateOnNewChat(
            Ce,
          ));
    }
    function R(e, t) {
      return e != null &&
        o("WAWebIsUserInitiatedOutgoingMsg").isUserInitiatedOutgoingMsg(e) &&
        !t
        ? o("WAWebChatTrustReason").getChatTrustProps(
            o("WAWebChatTrustReason").ChatTrustReason.UserSent,
          )
        : void 0;
    }
    function L(e) {
      return (
        e == null ||
        o("WAWebIsUserInitiatedOutgoingMsg").isUserInitiatedOutgoingMsg(e)
      );
    }
    var E = {
      actualActors: o("WAWebHandleMsgTypes").ActualActorsEnumType.Bsp,
      hostStorage: o("WAWebHandleMsgTypes").HostStorageEnumType.Facebook,
      privacyModeTs: 0,
    };
    function k(e, t) {
      return (t == null ? void 0 : t.isEnforced) === !0 &&
        o("WAWebPrivacyModeSystemMsg").getReducedPrivacyMode(e) ===
          o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.E2EE
        ? E
        : e;
    }
    function I(e, t, n) {
      var r = n.userIsEnterprise,
        a = n.userIsSmb,
        i =
          a || r
            ? o("WAWebChatOpeningNotice").CHAT_OPENING_NOTICE.META_PRIVACY
            : o("WAWebChatOpeningNotice").CHAT_OPENING_NOTICE.NON_E2EE_PRIVACY;
      return t.map(function (t) {
        return t.subtype ===
          o("WAWebChatOpeningNotice").CHAT_OPENING_NOTICE.ENCRYPT ||
          t.subtype ===
            o("WAWebChatOpeningNotice").CHAT_OPENING_NOTICE.META_PRIVACY
          ? o("WAWebContactSystemMsg").genNonE2ENotificationMsg(e, i)
          : t;
      });
    }
    function T(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        u,
        c,
        d = {
          id: e.id.toString(),
          accountLid: (t = e.accountLid) == null ? void 0 : t.toString(),
          aeaThreadState: e.aeaThreadState,
          t: e.t,
          isAutoMuted: !1,
          unreadCount: (n = e.unreadCount) != null ? n : 0,
          notSpam: e.notSpam,
          notSpamReason: e.notSpamReason,
          ephemeralDuration: e.ephemeralDuration,
          ephemeralSettingTimestamp: e.ephemeralSettingTimestamp,
          disappearingModeInitiator:
            (e.disappearingModeInitiator != null, e.disappearingModeInitiator),
          tcToken: (a = e.tcToken) != null ? a : void 0,
          tcTokenTimestamp: (i = e.tcTokenTimestamp) != null ? i : void 0,
          tcTokenSenderTimestamp:
            (l = e.tcTokenSenderTimestamp) != null ? l : void 0,
          bizBotSystemMsgType: e.bizBotSystemMsgType,
          chatViewMode:
            (s = e.chatViewMode) != null
              ? s
              : o("WAWebChatViewMode.flow").ChatViewModeType.VISIBLE,
          lidOriginType: e.lidOriginType,
          createdLocally: (u = e.createdLocally) != null ? u : !1,
        };
      ((d.disappearingModeTrigger =
        (e.disappearingModeTrigger != null, e.disappearingModeTrigger)),
        (d.disappearingModeInitiatedByMe =
          (c = e.disappearingModeInitiatedByMe) != null ? c : void 0));
      var m = e;
      (m.isUsernameThreadAtCreation != null &&
        (d.isUsernameThreadAtCreation = m.isUsernameThreadAtCreation),
        m.isSenderNewAccount != null &&
          (d.isSenderNewAccount = m.isSenderNewAccount),
        e.name != null && (d.name = e.name),
        e.isReadOnly != null && (d.isReadOnly = e.isReadOnly),
        e.muteExpiration != null && (d.muteExpiration = e.muteExpiration));
      try {
        var p = e;
        p.originalLid != null && (d.originalLid = p.originalLid.toString());
      } catch (e) {
        o("WALogger")
          .ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "createChatObjectForStorage: failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs(
            "createChat-lid-offline-resume-workaround-failed-conversion",
          );
      }
      return d;
    }
    function D(e) {
      var t;
      return o("WAFilterObjectNullishProps").filterObjectNullishProps(
        babelHelpers.extends({}, T(e), {
          unreadCount: (t = e.unreadCount) != null ? t : void 0,
        }),
      );
    }
    function x(e, t, n, r) {
      var a = null;
      return (
        t != null &&
          (n ===
          o("WAWebEphemeralityTypes").DisappearingModeInitiator.ChangedInChat
            ? (a = o(
                "WAWebContactSystemMsg",
              ).genDisappearingModeUpdateSystemMsg(e, t, null))
            : (a = o(
                "WAWebContactSystemMsg",
              ).genDefaultDisappearingModeSystemMsg({
                afterReadDuration: r,
                chatId: e,
                duration: t,
                initiatedByMe:
                  n ===
                  o("WAWebEphemeralityTypes").DisappearingModeInitiator
                    .InitiatedByMe,
              }))),
        a
      );
    }
    async function $(e) {
      var t = e.firstIncomingMsg,
        n = e.id,
        r = e.userIsEnterprise;
      o("WALogger").LOG(
        h ||
          (h = babelHelpers.taggedTemplateLiteralLoose([
            "getDisappearingModeSettingForNewChat",
          ])),
      );
      var a = await Promise.all([
          o("WAWebApiContact").getContactRecord(
            o("WAWebUserUtils").getMeLidUserOrThrow(),
          ),
          o("WAWebApiContact").getContactRecord(n),
        ]),
        i = a[0],
        l = a[1];
      if (
        l &&
        o(
          "WAWebEphemeralityUtils",
        ).isEphemeralityDisabledForMessagingWithContact(l)
      )
        return (
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "getDisappearingModeSettingForNewChat: ephemerality disabled",
              ])),
          ),
          null
        );
      if (!r && n.isUser() && !n.isPSA()) {
        var s = L(t);
        if (s)
          return o("WAWebEphemeralityResolver").resolveNewChatDMSettings(i, l);
        var u = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(i);
        return o("WAWebEphemeralityResolver").resolveNewIncomingChatDMSettings(
          t ? o("WAWebMsgEphemerality").getMsgEphemeralitySettings(t) : null,
          u,
        );
      }
    }
    async function P(e) {
      var t,
        n = await o("WAWebApiBusinessProfile").getBusinessProfileRow(
          e.toString(),
        );
      if (n)
        return o("WAWebBotTypes").BizBotAutomatedType.cast(n.automatedType);
      var r = await o("WAWebQueryBusinessProfile").queryBusinessProfile([
        { wid: e },
      ]);
      return (t = r[0]) == null || (t = t.profile) == null
        ? void 0
        : t.automated_type;
    }
    ((l.createChat = S), (l.createNewsletterObjectForStorage = D));
  },
  98,
);
