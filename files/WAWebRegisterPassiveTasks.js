__d(
  "WAWebRegisterPassiveTasks",
  [
    "WALogger",
    "WAWebABPropsLocalStorage",
    "WAWebABPropsWamGlobals",
    "WAWebAbPropsSyncJob",
    "WAWebNoop",
    "WAWebPQGatingUtils",
    "WAWebPassiveModeManager",
    "WAWebSignalStoreApi",
    "WAWebUploadPrekeysForRegTask",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsMultiDevice",
    "WAWebWamDeviceLinkReporter",
    "WAWebWamEnumMdLinkDeviceCompanionStage",
    "getErrorSafe",
    "gkx",
    "requireDeferred",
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
      S = r("requireDeferred")("WAPQRollbackProtocol").__setRef(
        "WAWebRegisterPassiveTasks",
      ),
      R = r("requireDeferred")("WAWebKyberPreKeyStore").__setRef(
        "WAWebRegisterPassiveTasks",
      ),
      L = r("requireDeferred")("WAWebUploadPQPrekeysJob").__setRef(
        "WAWebRegisterPassiveTasks",
      );
    async function E() {
      var t = await o(
          "WAWebSignalStoreApi",
        ).waSignalStore.getServerHasPreKeys(),
        n = null;
      if (t) o("WAWebWamDeviceLinkReporter").reportSkippedPrekeyUpload();
      else {
        (await k(),
          await o("WAWebWamDeviceLinkReporter").setDeviceLinkPairStage(
            o("WAWebWamEnumMdLinkDeviceCompanionStage")
              .MD_LINK_DEVICE_COMPANION_STAGE.UPLOAD_PREKEYS,
          ));
        var a = r("WAWebUploadPrekeysForRegTask")();
        a.startKeyGenerationStage();
        var i = null,
          l = async function () {
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[passive] start key upload",
                ])),
            );
            try {
              var t = await a.startKeyUploadStage();
              return (t == null ? void 0 : t.success) === !0
                ? (o("WALogger").LOG(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[passive] key upload complete",
                      ])),
                  ),
                  await o("WAWebWamDeviceLinkReporter").setDeviceLinkPairStage(
                    o("WAWebWamEnumMdLinkDeviceCompanionStage")
                      .MD_LINK_DEVICE_COMPANION_STAGE.COMPLETE,
                  ),
                  await o("WAWebWamDeviceLinkReporter").commitDeviceLinkEvent(),
                  !0)
                : (o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[passive] key upload did not complete successfully",
                      ])),
                  ),
                  await o("WAWebWamDeviceLinkReporter").commitDeviceLinkEvent(
                    -1,
                  ),
                  !1);
            } catch (e) {
              return (
                o("WALogger")
                  .ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "error while uploading prekeys, ",
                        "",
                      ])),
                    e,
                  )
                  .verbose()
                  .sendLogs("error while uploading prekeys"),
                await o("WAWebWamDeviceLinkReporter").commitDeviceLinkEvent(-1),
                !1
              );
            }
          };
        ((n = function () {
          return (i == null && (i = l()), i);
        }),
          o("WAWebPassiveModeManager").PassiveTaskManager.registerPassiveTask(
            "KeyUpload",
            function (e) {
              var t;
              return (t = n == null ? void 0 : n().then(r("WAWebNoop"))) != null
                ? t
                : Promise.resolve();
            },
          ));
      }
      var v = o("WAWebPQGatingUtils").isPqKeysUploadEnabled();
      v &&
      (n != null ||
        (await R.load()
          .then(async function (e) {
            var t = e.isPQMigrated;
            return !(await t());
          })
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[passive] could not check PQ migration state",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              !0
            );
          })))
        ? o("WAWebPassiveModeManager").PassiveTaskManager.registerPassiveTask(
            "PQKeyUpload",
            async function (e) {
              if (n != null) {
                var t = await n();
                if (!t) {
                  o("WALogger").WARN(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "[passive] skip PQ key upload because legacy key upload failed",
                      ])),
                  );
                  return;
                }
              }
              return (
                o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[passive] start PQ key upload",
                    ])),
                ),
                L.load()
                  .then(function (e) {
                    var t = e.generateAndUploadPQPreKeys;
                    return t();
                  })
                  .then(function () {
                    o("WALogger").LOG(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "[passive] PQ key upload complete",
                        ])),
                    );
                  })
                  .catch(function (e) {
                    o("WALogger").WARN(
                      f ||
                        (f = babelHelpers.taggedTemplateLiteralLoose([
                          "[passive] PQ key upload failed: ",
                          "",
                        ])),
                      e,
                    );
                  })
              );
            },
          )
        : !v &&
          o("WAWebPQGatingUtils").isPqKeyRollbackEnabled() &&
          o("WAWebPassiveModeManager").PassiveTaskManager.registerPassiveTask(
            "PQKeyRollback",
            async function (e) {
              var t = await R.load(),
                n = t.clearKyberPreKeysAndMigrationState,
                a = t.hasPQMigrationState;
              if (await a()) {
                o("WALogger").LOG(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "[passive] start PQ key rollback",
                    ])),
                );
                try {
                  var i = await S.load(),
                    l = i.deletePQPreKeysProtocol,
                    s = await l();
                  s.success
                    ? (await n(),
                      o("WALogger").LOG(
                        h ||
                          (h = babelHelpers.taggedTemplateLiteralLoose([
                            "[passive] PQ key rollback complete",
                          ])),
                      ))
                    : o("WALogger")
                        .WARN(
                          y ||
                            (y = babelHelpers.taggedTemplateLiteralLoose([
                              "[passive] PQ key rollback failed",
                            ])),
                        )
                        .sendLogs("pq-rollback-failed");
                } catch (e) {
                  o("WALogger")
                    .WARN(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "[passive] PQ key rollback failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("pq-rollback-error");
                }
              }
            },
          );
      var E = !0;
      ((E =
        r("gkx")("26259") ||
        !o("WAWebABPropsLocalStorage").isABPropsAfterFirstSync() ||
        (await o(
          "WAWebUserPrefsGeneral",
        ).getWhatsAppWebExternalBetaDirtyBitIdb())),
        E &&
          (await o(
            "WAWebPassiveModeManager",
          ).PassiveTaskManager.registerPassiveTask("SyncABProps", function (e) {
            return o("WAWebAbPropsSyncJob")
              .syncABPropsTask()
              .catch(function (e) {
                o("WALogger")
                  .WARN(
                    b ||
                      (b = babelHelpers.taggedTemplateLiteralLoose([
                        "error while sync ab props prekeys, ",
                        "",
                      ])),
                    e,
                  )
                  .verbose();
              });
          }),
          o("WAWebUserPrefsGeneral").setWhatsAppWebExternalBetaDirtyBitIdb(!1),
          o("WAWebABPropsWamGlobals").setAbPropDependingGlobalWamAttributes()));
    }
    async function k() {
      var e = o("WAWebUserPrefsMultiDevice").getPairingTimestamp();
      if (
        !(
          o("WAWebUserPrefsHistorySync").getInitialHistorySyncComplete() ||
          e == null
        )
      )
        try {
          var t = await Promise.all([
              o("WAWebSignalStoreApi").waSignalStore.getADVSignedIdentity(),
              o("WAWebSignalStoreApi").waSignalStore.getRegistrationInfo(),
            ]),
            n = t[0],
            a = t[1],
            i = n == null ? void 0 : n.accountSignatureKey;
          if (i == null || a == null) return;
          await o("WAWebWamDeviceLinkReporter").resumeDeviceLinkEvent(
            i,
            a.identityKeyPair.pubKey,
            e,
          );
        } catch (e) {
          o("WALogger")
            .WARN(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[passive] could not resume the device link event",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        }
    }
    l.registerPassiveTaskForStartUp = E;
  },
  98,
);
