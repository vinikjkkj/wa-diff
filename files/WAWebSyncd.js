__d(
  "WAWebSyncd",
  [
    "WALogger",
    "WAWebGetCollectionVersion",
    "WAWebGetMissingKey",
    "WAWebGetPendingMutation",
    "WAWebGetSyncAction",
    "WAWebGetSyncKey",
    "WAWebSyncdCollectionsStateMachine",
    "WAWebSyncdConst",
    "WAWebSyncdCriticalBootstrapProcessingApi",
    "WAWebSyncdDbCallbacksApi",
    "WAWebSyncdDisabled",
    "WAWebSyncdGatingUtils",
    "WAWebSyncdMetricFatalError",
    "WAWebSyncdOrphan",
    "WAWebSyncdServerSync",
    "WAWebSyncdWamAppState",
    "WAWebWamEnumBootstrapAppStateDataStageCode",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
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
      M = 1e3,
      w = 1e3 * 60 * 60,
      A = 2,
      F = new Set(),
      O = new Set(),
      B = new Set(),
      W,
      q = !1,
      U = 0,
      V = 0;
    async function H(t, n) {
      var a = n != null ? await G(t, n) : t,
        i = Array.from(new Set([].concat(a, Array.from(B))));
      return (
        (B = new Set()),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "syncd: marking for sync: ",
              "",
            ])),
          i,
        ),
        i.forEach(function (e) {
          var t = r("WAWebSyncdCollectionsStateMachine").getCollectionState(e);
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "syncd: ",
                " state before sync: ",
                "",
              ])),
            e,
            t,
          ),
            t === o("WAWebSyncdConst").CollectionSyncState.UpToDate
              ? r("WAWebSyncdCollectionsStateMachine").moveCollectionsToDirty([
                  e,
                ])
              : t === o("WAWebSyncdConst").CollectionSyncState.Dirty &&
                (O = new Set([].concat(Array.from(O), [e]))));
        }),
        await r("WAWebSyncdCollectionsStateMachine").persistToDb(),
        X()
      );
    }
    async function G(e, t) {
      o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "syncd: start filter collections: ",
            "",
          ])),
        e,
      );
      var n = await o(
          "WAWebGetCollectionVersion",
        ).bulkGetCollectionVersionsInTransaction(e),
        r = new Map(
          e.map(function (e, t) {
            var r;
            return [e, (r = n[t]) == null ? void 0 : r.version];
          }),
        );
      return e.filter(function (e) {
        var n = r.get(e);
        if (n == null)
          return (
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "syncd: local version for ",
                  " missing; will mark for sync.",
                ])),
              e,
            ),
            !0
          );
        var a = t.get(e);
        return a == null
          ? (o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "syncd: server version for ",
                  " missing; will mark for sync.",
                ])),
              e,
            ),
            !0)
          : n < a
            ? (o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "syncd: localV=",
                    " < serverV=",
                    " for ",
                    "; sync",
                  ])),
                n,
                a,
                e,
              ),
              !0)
            : (o("WALogger").LOG(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "syncd: localV=",
                    " >= serverV=",
                    " for ",
                    "; skip",
                  ])),
                n,
                a,
                e,
              ),
              !1);
      });
    }
    async function z() {
      var e,
        t = await o("WAWebGetSyncAction").countSyncActionsInTransaction();
      (e = o("WAWebSyncdWamAppState")).setStoredMutationCount(t);
      var n = await o(
        "WAWebGetSyncAction",
      ).getSyncActionsByActionStatesInTransaction([
        o("WAWebSyncdConst").SyncActionState.Malformed,
      ]);
      e.setInvalidActionCount(n.length);
      var r = await o(
        "WAWebGetSyncAction",
      ).getSyncActionsByActionStatesInTransaction([
        o("WAWebSyncdConst").SyncActionState.Unsupported,
      ]);
      e.setUnsupportedActionCount(r.length);
      var a = await o("WAWebGetMissingKey").getMissingKeyCountTransaction();
      e.setMissingKeyCount(a);
    }
    async function j() {}
    async function K() {}
    function Q() {
      var e = r(
        "WAWebSyncdCollectionsStateMachine",
      ).getCollectionsInStateBlocked();
      return (
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "syncd: sync blocked collections: ",
              "",
            ])),
          e,
        ),
        r("WAWebSyncdCollectionsStateMachine").moveCollectionsToDirty(e),
        (O = new Set([].concat(Array.from(O), Array.from(F)))),
        o("WALogger").LOG(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "syncd: syncBlockedCollections blocked=",
              " inflight=",
              "",
            ])),
          e,
          Array.from(F),
        ),
        X()
      );
    }
    async function X() {
      if (o("WAWebSyncdDisabled").isSyncdDisabled()) return Promise.resolve();
      var e = r(
        "WAWebSyncdCollectionsStateMachine",
      ).getCollectionsInStateDirty();
      o("WALogger").LOG(
        g ||
          (g = babelHelpers.taggedTemplateLiteralLoose([
            "syncd: dirty collections: ",
            "",
          ])),
        e,
      );
      var t = new Set(
        e.filter(function (e) {
          return !F.has(e);
        }),
      );
      if (t.size === 0)
        return (
          o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "syncd: no collections to sync",
              ])),
          ),
          Promise.resolve()
        );
      var n = [];
      try {
        ((F = new Set([].concat(Array.from(F), Array.from(t)))),
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "syncd: initiate server sync",
              ])),
          ),
          (n = await o("WAWebSyncdServerSync").serverSync(Array.from(t))),
          o("WALogger").LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "syncd: server sync successful",
              ])),
          ));
        var a = n.filter(function (e) {
          return e.state === o("WAWebSyncdConst").CollectionState.ErrorRetry;
        });
        (a.length > 0 && ((V = a[0].serverBackoff || 0), (U = 0)), oe(n));
      } catch (e) {
        (o("WALogger").LOG(
          b ||
            (b = babelHelpers.taggedTemplateLiteralLoose([
              "syncd: exception during sync(): ",
              "",
            ])),
          e,
        ),
          r("WAWebSyncdCollectionsStateMachine").moveCollectionsToFiniteRetry(
            Array.from(t),
          ));
      } finally {
        o("WALogger").LOG(
          v ||
            (v = babelHelpers.taggedTemplateLiteralLoose([
              "syncd: cleanup after sync()",
            ])),
        );
        var i = J();
        ((F = new Set(
          Array.from(F).filter(function (e) {
            return !t.has(e);
          }),
        )),
          re(),
          await o("WAWebSyncdDbCallbacksApi").handleSyncCompleted(n),
          i != null && (await i));
      }
    }
    function Y() {
      if (!o("WAWebSyncdDisabled").isSyncdDisabled()) {
        var e = new Set(
          r("WAWebSyncdCollectionsStateMachine").getCollectionsInStateRetry(),
        );
        e.size !== 0 &&
          (W = setTimeout(
            async function () {
              try {
                ((q = !0),
                  (U += 1),
                  o("WALogger").LOG(
                    S ||
                      (S = babelHelpers.taggedTemplateLiteralLoose([
                        "syncd: initiate server sync retry",
                      ])),
                  ));
                var t = await o("WAWebSyncdServerSync").serverSync(
                  Array.from(e),
                );
                (o("WALogger").LOG(
                  R ||
                    (R = babelHelpers.taggedTemplateLiteralLoose([
                      "syncd: server sync retry successful",
                    ])),
                ),
                  ee(t),
                  oe(t));
              } catch (t) {
                (o("WALogger").LOG(
                  L ||
                    (L = babelHelpers.taggedTemplateLiteralLoose([
                      "syncd: exception during handleRetry(): ",
                      "",
                    ])),
                  t,
                ),
                  r(
                    "WAWebSyncdCollectionsStateMachine",
                  ).moveCollectionsToFiniteRetry(Array.from(e)));
              } finally {
                (o("WALogger").LOG(
                  E ||
                    (E = babelHelpers.taggedTemplateLiteralLoose([
                      "syncd: cleanup after handleRetry()",
                    ])),
                ),
                  await ne(),
                  J(),
                  (q = !1),
                  re());
              }
            },
            te(U, V),
          ));
      }
    }
    function J() {
      return o(
        "WAWebSyncdGatingUtils",
      ).isSingleFlightCollectionStatePersistEnabled()
        ? Z()
        : (r("WAWebSyncdCollectionsStateMachine").persistToDb(), null);
    }
    async function Z() {
      try {
        await r("WAWebSyncdCollectionsStateMachine").persistToDb();
      } catch (e) {
        o("WALogger")
          .ERROR(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "syncd: persisting collection states failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("syncd: persist collection states failed");
      }
    }
    function ee(e) {
      var t = e.find(function (e) {
        return e.state === o("WAWebSyncdConst").CollectionState.ErrorRetry;
      });
      t != null && (V = t.serverBackoff || 0);
    }
    function te(e, t) {
      var n = Math.pow(A, e) * M;
      return Math.min(Math.max(n, t), w);
    }
    async function ne() {
      var e = r("WAWebSyncdCollectionsStateMachine").getExpiredCollections();
      e.length > 0 &&
        (r("WAWebSyncdCollectionsStateMachine").moveCollectionsToFatal(e),
        await o("WAWebSyncdDbCallbacksApi").printSyncdLog(),
        o("WALogger")
          .ERROR(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "syncd: fatal error: expired collections",
              ])),
          )
          .sendLogs("syncd: fatal error: expired collections"),
        o("WAWebSyncdMetricFatalError").reportSyncdFatalError(
          o("WAWebSyncdMetricFatalError").SyncdFatalErrorType
            .TOO_MANY_INTERNAL_SERVER_ERRORS_IN_7D,
          { collection: e[0] },
        ));
    }
    function re() {
      (o("WALogger").LOG(
        T ||
          (T = babelHelpers.taggedTemplateLiteralLoose([
            "syncd: state machine tick",
          ])),
      ),
        r("WAWebSyncdCollectionsStateMachine").getCollectionsInStateDirty()
          .length > 0 &&
          ((O = new Set(
            Array.from(O).filter(function (e) {
              return F.has(e);
            }),
          )),
          X()));
      var e = r(
        "WAWebSyncdCollectionsStateMachine",
      ).getCollectionsInStateRetry();
      if (e.length > 0) {
        if (q) {
          o("WALogger").LOG(
            D ||
              (D = babelHelpers.taggedTemplateLiteralLoose([
                "syncd: retry is in flight",
              ])),
          );
          return;
        }
        (W != null && clearTimeout(W),
          (O = new Set(
            Array.from(O).filter(function (t) {
              return !e.includes(t);
            }),
          )),
          Y());
      }
      r("WAWebSyncdCollectionsStateMachine").getCollectionsInStateFatal()
        .length > 0 &&
        o("WAWebSyncdDbCallbacksApi").handleSyncdFatal({
          collections: r(
            "WAWebSyncdCollectionsStateMachine",
          ).getCollectionsInStateFatal(),
        });
    }
    function oe(e) {
      return e.forEach(function (e) {
        if (
          e.state === o("WAWebSyncdConst").CollectionState.Success &&
          !O.has(e.name)
        )
          return r(
            "WAWebSyncdCollectionsStateMachine",
          ).moveCollectionsToUpToDate([e.name]);
        if (e.state === o("WAWebSyncdConst").CollectionState.ErrorRetry)
          return (
            o(
              "WAWebSyncdCriticalBootstrapProcessingApi",
            ).logCriticalBootstrapStageIfNecessary(
              o("WAWebWamEnumBootstrapAppStateDataStageCode")
                .BOOTSTRAP_APP_STATE_DATA_STAGE_CODE.ENTERED_RETRY_MODE,
            ),
            r("WAWebSyncdCollectionsStateMachine").moveCollectionsToFiniteRetry(
              [e.name],
            )
          );
        if (e.state === o("WAWebSyncdConst").CollectionState.ErrorFatal)
          return r("WAWebSyncdCollectionsStateMachine").moveCollectionsToFatal([
            e.name,
          ]);
        if (
          e.state === o("WAWebSyncdConst").CollectionState.ErrorResourceLimit &&
          !O.has(e.name)
        )
          return r("WAWebSyncdCollectionsStateMachine").hasFiniteFailureExpired(
            e.name,
          )
            ? (o("WALogger")
                .ERROR(
                  x ||
                    (x = babelHelpers.taggedTemplateLiteralLoose([
                      "syncd: fatal error: resource limit expired for ",
                      "",
                    ])),
                  e.name,
                )
                .sendLogs("syncd: fatal error: resource limit expired"),
              o("WAWebSyncdMetricFatalError").reportSyncdFatalError(
                o("WAWebSyncdMetricFatalError").SyncdFatalErrorType
                  .TOO_MANY_INTERNAL_SERVER_ERRORS_IN_7D,
                { collection: e.name },
              ),
              r("WAWebSyncdCollectionsStateMachine").moveCollectionsToFatal([
                e.name,
              ]))
            : (B.add(e.name),
              r(
                "WAWebSyncdCollectionsStateMachine",
              ).moveCollectionsToResourceLimited([e.name]));
        if (
          e.state === o("WAWebSyncdConst").CollectionState.Blocked &&
          !O.has(e.name)
        )
          return r(
            "WAWebSyncdCollectionsStateMachine",
          ).moveCollectionsToBlocked([e.name]);
      });
    }
    async function ae() {
      o("WALogger").LOG(
        $ ||
          ($ = babelHelpers.taggedTemplateLiteralLoose([
            "syncd: syncPendingMutationsAndBlockedCollections",
          ])),
      );
      var e = await o(
          "WAWebGetPendingMutation",
        ).getAllSyncPendingMutationsInTransaction(),
        t = r(
          "WAWebSyncdCollectionsStateMachine",
        ).getCollectionsInStateBlocked();
      r("WAWebSyncdCollectionsStateMachine").moveCollectionsToDirty(t);
      var n = e
        .map(function (e) {
          return e.collection;
        })
        .concat(t);
      n.length > 0 &&
        (o("WALogger").LOG(
          P ||
            (P = babelHelpers.taggedTemplateLiteralLoose([
              "syncd: syncPendingMutationsAndBlockedCollections: [",
              "]",
            ])),
          n,
        ),
        H(n));
    }
    function ie() {
      return r("WAWebSyncdCollectionsStateMachine")
        .loadStatesFromDb()
        .then(function () {
          return re();
        });
    }
    async function le() {
      (await o("WAWebSyncdOrphan").applyAllOrphansAndUnsupported(),
        o("WALogger").LOG(
          N ||
            (N = babelHelpers.taggedTemplateLiteralLoose([
              "syncd: sync pending mutations + blocked on app resume",
            ])),
        ),
        await ae());
    }
    function se() {
      return F;
    }
    function ue() {
      return O;
    }
    ((l.markCollectionsForSync = H),
      (l.reportWam = z),
      (l.logKeysInfoInIntern = K),
      (l.syncBlockedCollections = Q),
      (l.initializeStateMachine = ie),
      (l.processOnAppResume = le),
      (l.getInFlightCollections = se),
      (l.getPendingCollections = ue));
  },
  98,
);
