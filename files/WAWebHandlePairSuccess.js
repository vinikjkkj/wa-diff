__d(
  "WAWebHandlePairSuccess",
  [
    "invariant",
    "JSResourceForInteraction",
    "WABase64",
    "WABinary",
    "WACryptoHmac",
    "WALogger",
    "WASmaxMdSetRegRPC",
    "WATimeUtils",
    "WAWebABPropsCache",
    "WAWebAdvSignatureApi",
    "WAWebAdvSignatureConstants",
    "WAWebAltDeviceLinkingApi",
    "WAWebAltDeviceLinkingQpl",
    "WAWebAppTracker",
    "WAWebBackendWorkerInitState",
    "WAWebBizAgentLoginState",
    "WAWebBizCoexGatingUtils",
    "WAWebBotBaseGating",
    "WAWebCanonicalGating",
    "WAWebCanonicalUtils",
    "WAWebCompanionRegUtils",
    "WAWebConnModel",
    "WAWebCoreActionsODS",
    "WAWebCryptoCurve25519",
    "WAWebE2ETestPairingConstants",
    "WAWebEnvironment",
    "WAWebHandleCanonicalRegistration",
    "WAWebJidToWid",
    "WAWebLid11MigrationLifecycleWamEvent",
    "WAWebLid1X1MigrationGating",
    "WAWebLocalStorage",
    "WAWebLogoutReasonConstants",
    "WAWebMdClientSessionIdUtils",
    "WAWebMdSessionIdCache",
    "WAWebMobilePlatforms",
    "WAWebODS",
    "WAWebPairingPlatformPolicy",
    "WAWebPairingType",
    "WAWebProtobufSyncAction.pb",
    "WAWebProtobufsAdv.pb",
    "WAWebProtobufsCompanionReg.pb",
    "WAWebQrDeviceLinkingQpl",
    "WAWebSignalCommonUtils",
    "WAWebSignalStoreApi",
    "WAWebSocketLogoutJob",
    "WAWebSubscriptionSource",
    "WAWebSubscriptions",
    "WAWebSyncdSnapshotRecoveryGatingUtils",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsMultiDevice",
    "WAWebUserPrefsScreenLock",
    "WAWebWamDeviceLinkReporter",
    "WAWebWamEnumMdLinkDeviceCompanionStage",
    "WAWebWamEnumMigrationStageEnum",
    "WAWebWidFactory",
    "WAWebWorkAccount",
    "cr:1064",
    "cr:18918",
    "cr:19084",
    "decodeProtobuf",
    "encodeProtobuf",
    "getErrorSafe",
    "gkx",
    "justknobx",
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
      h = r("JSResourceForInteraction")(
        "WAWebReconcileBotSupportFields",
      ).__setRef("WAWebHandlePairSuccess"),
      y = !1;
    async function C(t) {
      if (
        (r("gkx")("26256") &&
          (r("WAWebLocalStorage") == null ||
            r("WAWebLocalStorage").removeItem(
              o("WAWebE2ETestPairingConstants").PAIRING_ATTEMPT_ONGOING_KEY,
            )),
        !(y || o("WAWebUserPrefsMultiDevice").isRegistered()))
      ) {
        y = !0;
        var a = o("WATimeUtils").unixTimeWithoutClockSkewCorrection(),
          i = null;
        try {
          i = o("WASmaxMdSetRegRPC").receiveSetRegRPC(t);
        } catch (t) {
          var l = r("getErrorSafe")(t);
          return (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Parsing Error",
                  ])),
              )
              .catching(l),
            (y = !1),
            Promise.reject(l)
          );
        }
        var d = i,
          m = d.makeSetRegResponseClientResponse,
          p = d.makeSetRegResponseError,
          _ = d.parsedRequest;
        try {
          (o("WAWebCompanionRegUtils").resetCompanionReg(),
            await o("WAWebUserPrefsMultiDevice").setPairingTimestamp(a),
            o("WAWebAppTracker").AppTracker.start(
              o("WAWebAppTracker").AppTrackerType.Registration,
            ),
            o("WAWebAltDeviceLinkingApi").getPairingType() ===
            o("WAWebPairingType").PairingType.ALT_DEVICE_LINKING
              ? (o("WAWebAltDeviceLinkingQpl").addPointToCurrentMarker(
                  "alt_linking_pair_success",
                ),
                o("WAWebAltDeviceLinkingQpl").endCurrentMarkerSuccess())
              : o("WAWebAltDeviceLinkingApi").getPairingType() ===
                  o("WAWebPairingType").PairingType.QR_CODE &&
                o(
                  "WAWebQrDeviceLinkingQpl",
                ).companionDeviceLinkingScreenQpl.pairStarted());
          var f = _.pairSuccessClientProps,
            g = _.pairSuccessDeviceIdentityElementValue,
            h = _.pairSuccessDeviceJid,
            C = _.pairSuccessDeviceLid,
            S = _.pairSuccessEncryptionMetadata,
            E = _.pairSuccessPlatformName;
          if (!o("WAWebPairingPlatformPolicy").isPrimaryPlatformAllowed(E))
            return (
              o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "pair-success: primary platform ",
                    " can't link on this host",
                  ])),
                E,
              ),
              o("WAWebCoreActionsODS").logPairError(),
              o("WAWebCoreActionsODS").logSessionForcedLogout(),
              o("WAWebCompanionRegUtils").logoutAfterPairingHostMismatch(),
              (y = !1),
              o(
                "WAWebQrDeviceLinkingQpl",
              ).companionDeviceLinkingScreenQpl.pairFailed({
                reason: "pairing_host_mismatch",
              }),
              p()
            );
          ((o("WAWebConnModel").Conn.blockStoreAdds = !1),
            (o("WAWebConnModel").Conn.platform = E),
            await o("WAWebMobilePlatforms").setMobilePlatform(E));
          var k = o("WAWebJidToWid").deviceJidToDeviceWid(C),
            I;
          (h == null && o("WAWebWorkAccount").isWorkAccount()
            ? (I = k)
            : ((I = o("WAWebJidToWid").deviceJidToDeviceWid(
                r("nullthrows")(
                  h,
                  "pair-success has no PN device JID and platform " +
                    E +
                    " is not supported",
                ),
              )),
              o("WAWebUserPrefsMeUser").setMePn(I)),
            o("WAWebUserPrefsMeUser").setMeLid(k),
            o("WAWebBackendWorkerInitState").resolveJidsReady());
          var T = null;
          (f && (T = await b(f)),
            o(
              "WAWebQrDeviceLinkingQpl",
            ).companionDeviceLinkingScreenQpl.clientPropsDone());
          var D = o("decodeProtobuf").decodeProtobuf(
              o("WAWebProtobufsAdv.pb").ADVSignedDeviceIdentityHMACSpec,
              g,
            ),
            x = D.details,
            $ = D.hmac;
          (x != null && $ != null) || s(0, 56299);
          var P = new (o("WABinary").Binary)(x).readByteArrayView();
          o("WAWebBizCoexGatingUtils").smbHostedPrimaryPairingAllowed() &&
            D.accountType ===
              o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED &&
            (await o("WAWebUserPrefsMultiDevice").setIsHostedMeAccount(),
            (P = o("WABinary")
              .Binary.build(
                o("WAWebAdvSignatureConstants")
                  .ADV_HOSTED_PREFIX_DEVICE_IDENTITY_ACCOUNT_SIGNATURE,
                r("nullthrows")(x),
              )
              .readByteArrayView()));
          var N = await o("WAWebAdvSignatureApi").getADVSecretKey(),
            M = await o("WACryptoHmac").hmacSha256(N, P),
            w = o("WABase64").encodeB64(M),
            A = o("WABase64").encodeB64($);
          if (w !== A)
            return (
              o("WAWebCoreActionsODS").logPairError(),
              o("WAWebCoreActionsODS").logSessionForcedLogout(),
              o("WAWebCompanionRegUtils").logoutAfterValidationFail(),
              (y = !1),
              o(
                "WAWebQrDeviceLinkingQpl",
              ).companionDeviceLinkingScreenQpl.pairFailed({
                reason: "hmac_mismatch",
              }),
              p()
            );
          var F = o("decodeProtobuf").decodeProtobuf(
              o("WAWebProtobufsAdv.pb").ADVSignedDeviceIdentitySpec,
              x,
            ),
            O = F.accountSignatureKey;
          O != null || s(0, 56344);
          var B = F.accountSignature;
          B != null || s(0, 56295);
          var W = await o(
            "WAWebSignalStoreApi",
          ).waSignalStore.getRegistrationInfo();
          W != null || s(0, 56296);
          var q = await o("WAWebWamDeviceLinkReporter").initDeviceLinkEvent(
            O,
            W.identityKeyPair.pubKey,
            a,
          );
          (o("WAWebMdSessionIdCache").setMdSessionId(q),
            await o("WAWebWamDeviceLinkReporter").setDeviceLinkPairStage(
              o("WAWebWamEnumMdLinkDeviceCompanionStage")
                .MD_LINK_DEVICE_COMPANION_STAGE.PAIR_SUCCESS_RECEIVED,
            ),
            o("WAWebCompanionRegUtils").initDevicePairingLatencyMeasurement());
          var U = o(
            "WAWebAdvSignatureApi",
          ).verifyDeviceIdentityAccountSignature(
            F,
            W.identityKeyPair.pubKey,
            null,
          );
          if (!U)
            return (
              o("WAWebCoreActionsODS").logPairError(),
              o("WAWebCoreActionsODS").logSessionForcedLogout(),
              await o("WAWebWamDeviceLinkReporter").commitDeviceLinkEvent(401),
              o("WAWebCompanionRegUtils").logoutAfterValidationFail(),
              (y = !1),
              o(
                "WAWebQrDeviceLinkingQpl",
              ).companionDeviceLinkingScreenQpl.pairFailed({
                reason: "account_signature_invalid",
              }),
              p()
            );
          o("WAWebUserPrefsScreenLock").setScreenLockDurationInSeconds(0);
          var V = await o("WAWebMdClientSessionIdUtils").genMdClientSessionId(
            O,
          );
          if (T != null) {
            var H;
            await ((H = v()) == null
              ? void 0
              : H.captureAddPeerPayload(N, T, a * 1e3));
          }
          ((F.deviceSignature = await o(
            "WAWebAdvSignatureApi",
          ).generateDeviceSignature({
            advSignedDeviceIdentity: F,
            identityKeyPair: W.identityKeyPair,
            primarySignatureKey: O,
          })),
            await o("WAWebSignalStoreApi").waSignalStore.putIdentity(
              o("WAWebSignalCommonUtils")
                .createSignalAddress(o("WAWebWidFactory").asUserWidOrThrow(I))
                .toString(),
              o("WAWebSignalCommonUtils").bufferToStr(
                o("WAWebCryptoCurve25519").toSignalCurvePubKey(O),
              ),
            ),
            await o("WAWebAdvSignatureApi").setADVSignedIdentity(F));
          var G = o("decodeProtobuf").decodeProtobuf(
              o("WAWebProtobufsAdv.pb").ADVDeviceIdentitySpec,
              F.details,
            ),
            z = G.keyIndex;
          (z != null || s(0, 56297), (F.accountSignatureKey = void 0));
          var j = o("encodeProtobuf")
              .encodeProtobuf(
                o("WAWebProtobufsAdv.pb").ADVSignedDeviceIdentitySpec,
                F,
              )
              .readByteArrayView(),
            K = m({ deviceIdentityElementValue: j, deviceIdentityKeyIndex: z });
          (r("WAWebEnvironment").isWindows &&
            (r("WAWebLocalStorage") == null ||
              r("WAWebLocalStorage").setItem(
                o("WAWebUserPrefsKeys").KEYS.WINDOWS_PENDING_CLIENT_KEY_SETUP,
                "true",
              )),
            await o("WAWebWamDeviceLinkReporter").setDeviceLinkPairStage(
              o("WAWebWamEnumMdLinkDeviceCompanionStage")
                .MD_LINK_DEVICE_COMPANION_STAGE.PAIR_DEVICE_SIGN_SENT,
            ));
          var Q = await o(
            "WAWebUserPrefsHistorySync",
          ).getInitialHistorySyncComplete();
          return (
            Q !== !0 &&
              o("WAWebCompanionRegUtils").startInitialHistorySyncTimeout(),
            (y = !1),
            o("WAWebBizAgentLoginState").setShouldLogAgentLogin({
              loginTimestamp: a,
            }),
            o(
              "WAWebQrDeviceLinkingQpl",
            ).companionDeviceLinkingScreenQpl.pairSuccess(),
            r("WAWebODS").incr("web.pair.success"),
            n("cr:1064") == null || n("cr:1064").setMdSessionId(q),
            V != null &&
              (n("cr:1064") == null || n("cr:1064").setMdClientSessionId(V)),
            n("cr:1064") == null || n("cr:1064").trigger("post_pair_success"),
            await R(N, S, C),
            L(),
            K
          );
        } catch (e) {
          var X = r("getErrorSafe")(e);
          (o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "error in handlePairSuccess",
                ])),
            )
            .catching(X)
            .verbose()
            .sendLogs("error in handlePairSuccess"),
            o("WAWebCoreActionsODS").logPairError(),
            o("WAWebCoreActionsODS").logSessionForcedLogout(),
            o(
              "WAWebQrDeviceLinkingQpl",
            ).companionDeviceLinkingScreenQpl.pairFailed({
              reason: "exception",
              error: X,
            }),
            await o("WAWebWamDeviceLinkReporter").commitDeviceLinkEvent(-1),
            await o("WAWebSocketLogoutJob").socketLogout(
              o("WAWebLogoutReasonConstants").LogoutReason.UnknownCompanion,
            ));
        } finally {
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.Registration,
          );
        }
      }
    }
    async function b(e) {
      var t = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsCompanionReg.pb").ClientPairingPropsSpec,
          e.elementValue,
        ),
        n = t.companionAddPeerPayload,
        a = t.isChatDbLidMigrated,
        i = t.isSyncdPureLidSession,
        l = t.isSyncdSnapshotRecoveryEnabled,
        s = t.subscriptionSyncPayload,
        u = a === !0;
      return (
        u ||
          (o("WAWebCoreActionsODS").logPairError(),
          o("WAWebCoreActionsODS").logSessionForcedLogout(),
          await o("WAWebSocketLogoutJob").socketLogout(
            o("WAWebLogoutReasonConstants").LogoutReason
              .LidMigrationUnmigratedPrimary,
          )),
        u &&
          (i != null &&
            (await o(
              "WAWebLid1X1MigrationGating",
            ).Lid1X1MigrationUtils.setIsPureLidSyncDSession(i)),
          new (o(
            "WAWebLid11MigrationLifecycleWamEvent",
          ).Lid11MigrationLifecycleWamEvent)({
            migrationStage: o("WAWebWamEnumMigrationStageEnum")
              .MIGRATION_STAGE_ENUM.COMPANION_MIGRATED_ON_NEW_PAIRING,
            webClientDidPairingStanzaIndicated1x1MigrationThisSession: !0,
            isLocally1x1MigratedFromDb: !0,
          }).commit()),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[syncd snapshot recovery] isSyncdSnapshotRecoveryEnabled: ",
              "",
            ])),
          l,
        ),
        await o(
          "WAWebSyncdSnapshotRecoveryGatingUtils",
        ).updatePrimaryDeviceSupportsSyncdRecovery(l === !0),
        s != null &&
          (r("WAWebODS").incr("web.app.subscription_sync.pairing.received"),
          await S(s)),
        n
      );
    }
    function v() {
      return n("cr:19084");
    }
    async function S(e) {
      if (r("justknobx")._("3785") === !0) {
        (o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[subscription sync] pairing payload skipped (killswitch enabled)",
            ])),
        ),
          r("WAWebODS").incr("web.app.subscription_sync.pairing.killswitch"));
        return;
      }
      try {
        var t,
          n,
          a = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufSyncAction.pb")
              .SyncActionValue$SubscriptionsSyncV2ActionSpec,
            e,
          ),
          i = ((t = a.subscriptions) != null ? t : []).map(function (e) {
            var t;
            return {
              id: (t = e.id) != null ? t : "",
              tier: e.tier,
              status: e.status,
              expirationDate: e.endTime != null ? Number(e.endTime) : null,
              startTime: e.startTime != null ? Number(e.startTime) : null,
              source:
                e.source != null
                  ? o("WAWebSubscriptionSource").SubscriptionSource.cast(
                      e.source,
                    )
                  : null,
              creationTime:
                e.creationTime != null ? Number(e.creationTime) : null,
            };
          }),
          l = ((n = a.paidFeature) != null ? n : []).map(function (e) {
            var t, n, r;
            return {
              name: (t = e.name) != null ? t : "",
              enabled: (n = e.enabled) != null ? n : !1,
              limit: (r = e.limit) != null ? r : null,
            };
          });
        (o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "[subscription sync] pairing payload: ",
              " subscriptions, ",
              " feature flags",
            ])),
          i.length,
          l.length,
        ),
          await o("WAWebSubscriptions").applySubscriptionsAndFeatureFlags(
            i,
            l,
            "rewrite",
          ),
          o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[subscription sync] pairing payload applied successfully",
              ])),
          ),
          r("WAWebODS").incr("web.app.subscription_sync.pairing.success"));
      } catch (e) {
        var s = r("getErrorSafe")(e);
        (o("WALogger")
          .ERROR(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[subscription sync] failed to process pairing payload",
              ])),
          )
          .catching(s),
          r("WAWebODS").incr("web.app.subscription_sync.pairing.error"));
      }
    }
    function R(e, t, r) {
      return n("cr:18918") != null &&
        o("WAWebCanonicalGating").isCanonicalAuthV2Enabled()
        ? (n("cr:18918").startCanonicalAuthV2Registration(), null)
        : o("WAWebHandleCanonicalRegistration").handleCanonicalRegistration(
            e,
            t,
            r,
          );
    }
    function L() {
      n("cr:18918") != null &&
      o("WAWebCanonicalGating").isCanonicalAuthV2Enabled()
        ? o("WAWebCanonicalUtils").waitForCanonicalPresent().then(E)
        : E();
    }
    async function E() {
      try {
        if (
          (await o("WAWebABPropsCache").waitForABPropConfigsReady(),
          !o("WAWebBotBaseGating").is3pAgentProductEnabled())
        )
          return;
        var e = await h.load(),
          t = e.reconcileBotSupportFields;
        await t();
      } catch (e) {
        o("WALogger")
          .ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[handlePairSuccess] 3p bot profile reconcile failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("sbp-pair-success-reconcile-error");
      }
    }
    l.default = C;
  },
  98,
);
