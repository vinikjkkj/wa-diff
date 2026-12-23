__d(
  "WAWebSocketModel",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebAddMeContactAction",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBaseModel",
    "WAWebCanonicalUtils",
    "WAWebClearCredentials",
    "WAWebConnModel",
    "WAWebDbErrors",
    "WAWebDeleteAllCacheStorage",
    "WAWebEnvironment",
    "WAWebFeatureDetectionDetermineIncognito",
    "WAWebGroupABPropsCache",
    "WAWebGroupMetaConfigCache",
    "WAWebInvocationInterface",
    "WAWebLocalStorage",
    "WAWebLocalWipeRecord",
    "WAWebLogStorageSizeForCrash",
    "WAWebLogoutReasonConstants",
    "WAWebMediaStore",
    "WAWebNetworkStatus",
    "WAWebNotifyWorkerUnregistered",
    "WAWebReleaseToEventLoop",
    "WAWebReloadAfterLogout",
    "WAWebSentinel",
    "WAWebSocketConstants",
    "WAWebSocketLogoutStorageUtils",
    "WAWebSocketLogoutUtils",
    "WAWebSubscribePushManagerAction",
    "WAWebSyncBootstrap",
    "WAWebUserPrefsAppStateSync",
    "WAWebUserPrefsCacheStorage",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsStore",
    "WAWebUserUtils",
    "WAWebWindowsHybridBridgeInitiator",
    "cr:17219",
    "cr:18917",
    "err",
    "getErrorSafe",
    "gkx",
    "nullthrows",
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
      O,
      B,
      W,
      q,
      U = r("requireDeferred")("WAWebClearAppStates").__setRef(
        "WAWebSocketModel",
      ),
      V = [
        (q = o("WAWebLogoutReasonConstants")).LogoutReason.WebFailAddChat,
        q.LogoutReason.WebFailEncSalt,
        q.LogoutReason.WebFailOfflineResume,
        q.LogoutReason.WebFailStorageInitialization,
      ],
      H = 5e3,
      G = [
        o("WAWebMediaStore").LRU_MEDIA_ARRAY_BUFFER_CACHE_NAME,
        o("WAWebUserPrefsCacheStorage").USER_PREFS_STORE_CACHE_NAME,
      ],
      z = (function (t) {
        function a() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.socket = o("WAWebBaseModel").session()),
            (e.launchGeneration = o("WAWebBaseModel").session(0)),
            (e.backoffGeneration = o("WAWebBaseModel").session(0)),
            (e.hasSynced = o("WAWebBaseModel").session()),
            (e.state = o("WAWebBaseModel").session(
              o("WAWebSocketConstants").SOCKET_STATE.UNLAUNCHED,
            )),
            (e.stream = o("WAWebBaseModel").session(
              o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED,
            )),
            (e.isIncognito = o("WAWebBaseModel").session()),
            (e.retryTimestamp = o("WAWebBaseModel").session()),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(a, t);
        var i = a.prototype;
        return (
          (i.initialize = function () {
            var t = this,
              n;
            ((this.clearAppStatesDeferred = U.load()),
              o("WAWebLogStorageSizeForCrash").initStorageSizeCrashLogging(),
              this.listenTo(this, "change:state", function () {
                return t.$SocketImpl$p_1();
              }),
              this.listenTo(this, "change:stream", function () {
                return t.$SocketImpl$p_2();
              }),
              o("WAWebReleaseToEventLoop")
                .releaseToEventLoop()
                .then(r("WAWebFeatureDetectionDetermineIncognito"))
                .then(function (e) {
                  t.isIncognito = e;
                }),
              (n = o("WAWebBackendEventBus")).BackendEventBus.onSetSocketState(
                function (e) {
                  t.state = e;
                },
              ),
              n.BackendEventBus.onOpenSocketStream(function () {
                (r("WAWebNetworkStatus").markOnline(),
                  r("WAWebNetworkStatus").checkOnline("socket_open"),
                  t.openStream().catch(function (t) {
                    o("WALogger")
                      .ERROR(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "[open socket stream] failed to open stream",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t))
                      .sendLogs("socket-model-failed-to-open-stream");
                  }),
                  t.hasSynced &&
                    t.set({
                      stream: o("WAWebSocketConstants").SOCKET_STREAM.CONNECTED,
                    }));
              }),
              n.BackendEventBus.onSocketStreamDisconnected(function () {
                (t.set({
                  stream: o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED,
                }),
                  r("WAWebNetworkStatus").checkOnline("socket_disconnect"));
              }),
              n.BackendEventBus.onCriticalSyncDone(function () {
                (o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[ws2] observed on_critical_sync_done",
                    ])),
                ),
                  t.$SocketImpl$p_3());
              }),
              n.BackendEventBus.onMainStreamModeReady(async function () {
                if (
                  (o("WALogger").LOG(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[ws2] observed main_stream_mode_ready",
                      ])),
                  ),
                  !(await o(
                    "WAWebUserPrefsAppStateSync",
                  ).getAllCriticalDataSynced()))
                ) {
                  o("WALogger").LOG(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[ws2] did not meet conditions to move to main screen",
                      ])),
                  );
                  return;
                }
                (o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[ws2] moving to main screen from main_stream_mode_ready",
                    ])),
                ),
                  t.set({
                    hasSynced: !0,
                    stream: o("WAWebSocketConstants").SOCKET_STREAM.CONNECTED,
                  }),
                  o("WAWebUserPrefsMeUser").getMaybeMeLidUser() == null &&
                    o("WALogger")
                      .ERROR(
                        m ||
                          (m = babelHelpers.taggedTemplateLiteralLoose([
                            "[lid] self LID is null when main app unlocked",
                          ])),
                      )
                      .sendLogs("self-lid-null-on-refresh"));
              }),
              n.BackendEventBus.onSocketStreamDisconnected(function () {
                t.stream = o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED;
              }));
          }),
          (i.reconnect = function () {
            o("WAWebBackendEventBus").BackendEventBus.triggerReconnectSocket();
          }),
          (i.takeover = function () {
            throw r("err")("Takeover called without conflict!");
          }),
          (i.clearCredentialsAndStoredData = async function (t, a, i) {
            i === void 0 && (i = "other");
            var e = o("WAWebLocalWipeRecord").startLocalWipeRecord(i);
            (o("WAWebNotifyWorkerUnregistered").notifyWorkerUnregistered(),
              o("WAWebInvocationInterface")
                .get()
                .setLogoutState(!0)
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      p ||
                        (p = babelHelpers.taggedTemplateLiteralLoose([
                          "[socket model] failed to set logout state",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("socket-model-set-logout-state-failed");
                }),
              o("WAWebBackendApi").frontendFireAndForget(
                "triggerLogoutDiagnosticFromBridge",
                { reason: t },
              ));
            var l = !1;
            if (r("WAWebEnvironment").isWindows) {
              var s,
                u =
                  n("cr:17219") == null ||
                  (s = n("cr:17219").getWindowsBridge(
                    r("WAWebWindowsHybridBridgeInitiator").WAWebSocketModel,
                  )) == null
                    ? void 0
                    : s.getClientKeyBridge();
              if (u != null)
                try {
                  await o("WAPromiseTimeout").promiseTimeout(
                    u.clearClientKey(),
                    5e3,
                  );
                } catch (e) {
                  o("WALogger")
                    .ERROR(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "clearCredentials: native logout failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .tags("logout")
                    .sendLogs("native-clear-credentials-failed");
                }
            }
            (t != null && V.includes(t) && (l = !0),
              o("WAWebSocketLogoutUtils").setLogoutDirtyBit());
            var c = Q("clear_credentials", t);
            try {
              l = await this.clearCredentials();
            } finally {
              self.clearTimeout(c);
            }
            if (o("WAWebSocketLogoutUtils").hasDirtyBitSet()) {
              l = !0;
              var d = o("WALogger")
                .ERROR(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "clearCredentials: dirty bit is still set",
                    ])),
                )
                .tags("logout");
              r("gkx")("26258") || d.sendLogs("Logout clearCredentials failed");
            }
            (o("WAWebSubscribePushManagerAction").unsubscribePushManager(),
              o("WAWebBackendApi").frontendFireAndForget(
                "updatePeriodicBackgroundSyncRegistration",
                { forceUnregister: !0 },
              ),
              o("WAWebSocketLogoutUtils").setLogoutDirtyBit());
            var m = Q("destroy_storage", t);
            try {
              await o("WAWebSocketLogoutStorageUtils").destroyStorage();
            } catch (e) {
              ((l = !0),
                r("gkx")("26258")
                  ? o("WALogger")
                      .ERROR(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "destroyStorage: failed with error",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .tags("logout")
                  : o("WALogger")
                      .ERROR(
                        h ||
                          (h = babelHelpers.taggedTemplateLiteralLoose([
                            "destroyStorage: failed with error",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .tags("logout")
                      .sendLogs("Logout destroyStorage failed"));
            } finally {
              self.clearTimeout(m);
            }
            (o("WAWebABPropsCache").clearABPropConfigs(),
              o("WAWebGroupABPropsCache").clearGroupABPropConfigs(),
              o("WAWebGroupMetaConfigCache").clearGroupMetaConfigCache(),
              l || o("WAWebSocketLogoutUtils").removeLogoutDirtyBit(),
              await e(),
              o("WAWebReloadAfterLogout").reloadAfterLogout(l, t, a));
          }),
          (i.logout = function (t, a) {
            var e = this;
            if (
              (t === void 0 &&
                (t = o("WAWebLogoutReasonConstants").LogoutReason
                  .UserInitiated),
              o("WAWebCanonicalUtils").setCanonicalReloadPending(!1),
              n("cr:18917") != null && n("cr:18917").endCanonicalAuthSession(),
              J(),
              Y(),
              o("WAWebNotifyWorkerUnregistered").notifyWorkerUnregistered(),
              o("WAWebInvocationInterface")
                .get()
                .setLogoutState(!0)
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "[socket model] failed to set logout state",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("socket-model-set-logout-state-failed");
                }),
              o("WAWebBackendEventBus").BackendEventBus.triggerStartingLogout(),
              !r("gkx")("26258"))
            )
              try {
                throw r("err")(
                  "Non Error - WS2 logout, thrown only for getting logout stack trace",
                );
              } catch (e) {
                var i = r("getErrorSafe")(e);
                o("WALogger")
                  .LOG(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose(
                        [
                          "WS2 logout debug, reason: ",
                          `, stack: 
 `,
                          "",
                        ],
                        ["WS2 logout debug, reason: ", ", stack: \\n ", ""],
                      )),
                    t,
                    i.stack,
                  )
                  .verbose();
              }
            o("WALogger").LOG(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:user logged out",
                ])),
            );
            var l = Promise.resolve(),
              s = 0,
              u = 20,
              c = Math.min(
                u,
                Math.max(
                  s,
                  o("WAWebABProps").getABPropConfigValue(
                    "syncd_sentinel_timeout_seconds",
                  ),
                ),
              );
            l = o("WAPromiseTimeout")
              .promiseTimeout(r("WAWebSentinel")(), c * 1e3)
              .catch(function () {
                return o("WALogger").WARN(
                  v ||
                    (v = babelHelpers.taggedTemplateLiteralLoose([
                      "ws2: multi-device logout sentinel patch failed",
                    ])),
                );
              });
            var d = "timeout_3s",
              m = function () {
                return X(t, d);
              },
              p = 3;
            o("WAPromiseTimeout")
              .promiseTimeout(
                l
                  .then(function () {
                    return o("WAWebSocketLogoutUtils").sendCurrentLogout(t, a);
                  })
                  .then(function (e) {
                    d = e ? "ok" : "error";
                  })
                  .catch(async function (n) {
                    ((d = "error"),
                      o("WALogger")
                        .ERROR(
                          S ||
                            (S = babelHelpers.taggedTemplateLiteralLoose([
                              "ws2: [logout error] sendCurrentLogoutPromise errored",
                            ])),
                        )
                        .catching(r("getErrorSafe")(n)),
                      await e.clearCredentialsAndStoredData(t, null, m()),
                      o(
                        "WAWebBackendEventBus",
                      ).BackendEventBus.triggerLogout());
                  }),
                p * 1e3,
                "network request took more than " + p + " seconds",
              )
              .then(async function () {
                (await e.clearCredentialsAndStoredData(t, null, m()),
                  e.state === o("WAWebSocketConstants").SOCKET_STATE.OPENING &&
                    e.trigger("change:state"),
                  o("WAWebBackendEventBus").BackendEventBus.triggerLogout());
              })
              .catch(async function (n) {
                (o("WALogger")
                  .ERROR(
                    R ||
                      (R = babelHelpers.taggedTemplateLiteralLoose([
                        "ws2: [logout] sentinel or sendCurrentLogout timed out",
                      ])),
                  )
                  .catching(r("getErrorSafe")(n)),
                  await e.clearCredentialsAndStoredData(t, null, m()),
                  o("WAWebBackendEventBus").BackendEventBus.triggerLogout());
              })
              .finally(function () {
                o("WAWebInvocationInterface")
                  .get()
                  .setLogoutState(!1)
                  .catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        L ||
                          (L = babelHelpers.taggedTemplateLiteralLoose([
                            "[socket model] failed to set logout state",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("socket-model-set-logout-state-failed");
                  });
              });
          }),
          (i.summary = function () {
            (o("WALogger").LOG(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "ws:summary --------------------------------",
                ])),
            ),
              o("WALogger").LOG(
                k ||
                  (k = babelHelpers.taggedTemplateLiteralLoose([
                    "ws state           ",
                    "",
                  ])),
                this.state,
              ),
              o("WALogger").LOG(
                I ||
                  (I = babelHelpers.taggedTemplateLiteralLoose([
                    "wd online:         ",
                    "",
                  ])),
                String(navigator.onLine),
              ),
              o("WALogger").LOG(
                T ||
                  (T = babelHelpers.taggedTemplateLiteralLoose([
                    "ws socket id:      ",
                    "",
                  ])),
                this.socket ? this.socket.id : "n/a",
              ),
              r("gkx")("26258") ||
                r("WAWebSyncBootstrap")
                  .getCriticalSyncDebugSummary()
                  .then(function (e) {
                    o("WALogger").LOG(
                      D ||
                        (D = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                      e,
                    );
                  }));
          }),
          (i.$SocketImpl$p_1 = function () {
            o("WALogger").LOG(
              x ||
                (x = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:state change: ",
                  "",
                ])),
              this.state,
            );
          }),
          (i.$SocketImpl$p_2 = function () {
            (o("WALogger").LOG(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:stream change: ",
                  "",
                ])),
              this.stream,
            ),
              this.stream ===
                o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED &&
                this.unset("resumePromise"));
          }),
          (i.$SocketImpl$p_3 = function () {
            (o("WALogger").LOG(
              P ||
                (P = babelHelpers.taggedTemplateLiteralLoose([
                  "[ws2] moving to main screen from onCriticalSyncDone",
                ])),
            ),
              this.set({
                hasSynced: !0,
                stream: o("WAWebSocketConstants").SOCKET_STREAM.CONNECTED,
              }));
          }),
          (i.openStream = function () {
            var e = o("WAWebUserUtils").getMeUserOrThrow();
            if (e) {
              var t;
              return (
                ((t = o("WAWebConnModel")).Conn.blockStoreAdds = !1),
                (t.Conn.id = "1"),
                t.Conn.trigger("me_ready"),
                (t.Conn.meReadyTriggered = !0),
                o("WAWebAddMeContactAction").addMeToContacts(e)
              );
            }
            return Promise.resolve();
          }),
          (i.clearCredentials = async function () {
            r("WAWebUserPrefsStore").updatePreservedUserKeys();
            var e = !1;
            try {
              e = await this.clearState();
            } catch (t) {
              e = !0;
            }
            var t = await r("WAWebClearCredentials")();
            return e || t;
          }),
          (i.clearState = async function () {
            o("WALogger").LOG(
              N ||
                (N = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:clearState",
                ])),
            );
            var e = !1;
            this.unset("hasSynced");
            try {
              await r("nullthrows")(await this.clearAppStatesDeferred)();
            } catch (n) {
              var t = r("getErrorSafe")(n);
              n instanceof o("WAWebDbErrors").DbOnLogoutAbort
                ? o("WALogger").WARN(
                    M ||
                      (M = babelHelpers.taggedTemplateLiteralLoose([
                        "ws2:clearState failed due to DB operations aborted: ",
                        "",
                      ])),
                    t.stack,
                  )
                : ((e = !0),
                  o("WALogger")
                    .ERROR(
                      w ||
                        (w = babelHelpers.taggedTemplateLiteralLoose([
                          "ws2:clearState error",
                        ])),
                    )
                    .catching(t)
                    .sendLogs("clear_session_app_state"));
            }
            try {
              await ee();
            } catch (t) {
              var n = r("getErrorSafe")(t);
              t instanceof o("WAWebDbErrors").DbOnLogoutAbort
                ? o("WALogger").WARN(
                    A ||
                      (A = babelHelpers.taggedTemplateLiteralLoose([
                        "ws2:clearState failed due to DB operations aborted: ",
                        "",
                      ])),
                    n.stack,
                  )
                : ((e = !0),
                  o("WALogger")
                    .ERROR(
                      F ||
                        (F = babelHelpers.taggedTemplateLiteralLoose([
                          "ws2:clearState error",
                        ])),
                    )
                    .catching(n)
                    .sendLogs("clear_persistent_app_state"));
            }
            return e;
          }),
          a
        );
      })(o("WAWebBaseModel").BaseModel),
      j = o("WAWebBaseModel").defineModel(z),
      K = new j();
    function Q(e, t) {
      return self.setTimeout(function () {
        var n = o("WALogger")
          .ERROR(
            O ||
              (O = babelHelpers.taggedTemplateLiteralLoose([
                "logout cleanup stalled: stage=",
                ", reason=",
                ", elapsed_threshold_ms=",
                "",
              ])),
            e,
            t != null ? t : "unknown",
            H,
          )
          .tags("logout");
        r("gkx")("26258") || n.sendLogs("logout-cleanup-stalled");
      }, H);
    }
    function X(e, t) {
      return e !== o("WAWebLogoutReasonConstants").LogoutReason.UserInitiated
        ? t === "ok"
          ? "fatal_logout.unlink_ok"
          : t === "error"
            ? "fatal_logout.unlink_error"
            : t === "timeout_3s"
              ? "fatal_logout.unlink_timeout_3s"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })()
        : t === "ok"
          ? "logout.unlink_ok"
          : t === "error"
            ? "logout.unlink_error"
            : t === "timeout_3s"
              ? "logout.unlink_timeout_3s"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function Y() {
      try {
        o("WAWebSocketLogoutUtils").setLogoutDirtyBit();
      } catch (e) {
        o("WALogger")
          .ERROR(
            B ||
              (B = babelHelpers.taggedTemplateLiteralLoose([
                "[logout] failed to set the logout dirty bit",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("logout");
      }
    }
    function J() {
      (r("WAWebLocalStorage") == null ||
        r("WAWebLocalStorage").removeItem(
          o("WAWebUserPrefsKeys").MD_KEYS.WEB_ENC_SALT,
        ),
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").removeItem(
            o("WAWebUserPrefsKeys").MD_NOISE_KEYS.WEB_ENC_SALT,
          ),
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").removeItem(
            o("WAWebUserPrefsKeys").MD_NOISE_KEYS.NOISE_INFO,
          ),
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").removeItem(
            o("WAWebUserPrefsKeys").MD_NOISE_KEYS.NOISE_INFO_IV,
          ),
        Z().catch(function (e) {
          o("WALogger")
            .ERROR(
              W ||
                (W = babelHelpers.taggedTemplateLiteralLoose([
                  "[logout] early cache storage delete failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("logout");
        }));
    }
    async function Z() {
      var e = window.caches;
      if (e != null) {
        var t = G.map(function (t) {
          return e.delete(t);
        });
        await Promise.all([].concat(t, [r("WAWebDeleteAllCacheStorage")()]));
      }
    }
    async function ee() {
      var e = await Promise.allSettled([
        r("WAWebDeleteAllCacheStorage")(),
        o("WAWebMediaStore").LruMediaStore.clear(),
      ]);
      e.forEach(function (e) {
        if (e.status === "rejected")
          throw e.reason instanceof Error
            ? e.reason
            : r("err")(String(e.reason));
      });
    }
    l.Socket = K;
  },
  98,
);
