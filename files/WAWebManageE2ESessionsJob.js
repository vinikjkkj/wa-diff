__d(
  "WAWebManageE2ESessionsJob",
  [
    "WAJids",
    "WALogger",
    "WAResolvable",
    "WAWebAeaRollout",
    "WAWebAppTracker",
    "WAWebBackendErrors",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebFetchPrekeysJob",
    "WAWebHandleMsgError",
    "WAWebManagePhoneNumberMappingJob",
    "WAWebMetaAiBotSessionCleanupJob",
    "WAWebProcessKeyBundle",
    "WAWebReleaseToEventLoop",
    "WAWebRunInBatches",
    "WAWebSessionScope",
    "WAWebSharedPrekeyBundle",
    "WAWebSignal",
    "WAWebSignalCommonUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g;
    async function h(e) {
      var t = e.filter($),
        n = await Promise.all([
          o("WAWebSignal").Session.hasSignalSessions(
            e,
            o("WAWebSessionScope").SessionScope.DEFAULT,
          ),
          o("WAWebSignal").Session.hasSignalSessions(
            t,
            o("WAWebSessionScope").SessionScope.PQ,
          ),
        ]),
        r = n[0],
        a = n[1];
      return {
        default: e.filter(function (e, t) {
          return r[t] === !0;
        }),
        pq: t.filter(function (e, t) {
          return a[t] === !0;
        }),
      };
    }
    var y = 406,
      C = new Map(),
      b = { SESSION_CHECK: 50 };
    async function v(t) {
      var n = t.aeaOptions,
        r = t.identityChanged,
        a = r === void 0 ? !1 : r,
        i = t.onPartialFailure,
        l = t.options,
        h = t.sessionScope,
        y = t.wids;
      ((l == null ? void 0 : l.skipOfflineDeliveryWait) !== !0 &&
        (await o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd()),
        await o(
          "WAWebMetaAiBotSessionCleanupJob",
        ).maybeCleanupMetaAiBotSessionIfWidsHaveCleanedBotDevice(y),
        o("WAWebAppTracker").AppTracker.start(
          o("WAWebAppTracker").AppTrackerType.PreKeyProcessing,
        ),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "ensureE2ESessions: ",
              " wids: ",
              "",
            ])),
          y.length,
          y
            .map(function (e) {
              return e.toString();
            })
            .join(),
        ));
      try {
        await o(
          "WAWebManagePhoneNumberMappingJob",
        ).ensurePhoneNumberToLidMapping(y);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions: ",
                " wids: ensurePhoneNumberToLidMapping failed: ",
                "",
              ])),
            y.length,
            e,
          )
          .sendLogs("ensureE2ESessions", { sampling: 0.01 });
      }
      var v = new (o("WAResolvable").Resolvable)(),
        T = [],
        x = [],
        $ = [],
        M = [],
        w = 0,
        A = 0,
        F = 0,
        O = [],
        B = [],
        W = y.filter(function (e) {
          return !o(
            "WAWebSharedPrekeyBundle",
          ).shouldEncryptWithSharedPrekeyBundle(e);
        });
      o("WAWebSharedPrekeyBundle").warmSharedPrekeyBundleForAgentWids(y);
      try {
        if (
          (W.forEach(function (e) {
            var t, r;
            if (!e.isUserNotPSA()) {
              w++;
              return;
            }
            var a = o("WAWebSignalCommonUtils").createSignalAddress(e, h),
              i = o("WAWebAeaRollout").isAeaEnforcementEnabled()
                ? [
                    a,
                    String(n != null),
                    String(n == null ? void 0 : n.isMonitoredSend),
                    String(
                      (n == null ? void 0 : n.isBeforeEnforcedSendDecision) ===
                        !0,
                    ),
                    (t =
                      n == null || (r = n.sendRecipient) == null
                        ? void 0
                        : r.toString()) != null
                      ? t
                      : "",
                  ].join(":")
                : a,
              l = C.get(i);
            l
              ? (T.push(l), x.push(e))
              : (M.push(e), $.push(i), C.set(i, v.promise));
          }),
          w > 0 &&
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "ensureE2ESessions: ",
                  " wids: ",
                  " skipped (non-user)",
                ])),
              y.length,
              w,
            ),
          M.length > 0)
        ) {
          var q = [];
          await o("WAWebRunInBatches").runInBatches(
            M,
            async function (e) {
              var t = await P(e, h);
              q.push.apply(q, t);
            },
            { batchSize: b.SESSION_CHECK },
          );
          var U = [];
          if (
            (M.forEach(function (e, t) {
              if (!q[t]) {
                var n = o("WAWebSignalCommonUtils").resolveLidDeviceWid(e);
                n != null && (B.push(e), U.push(n));
              }
            }),
            B.length > 0)
          ) {
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "ensureE2ESessions: ",
                  " wids: fetch prekeys for ",
                  " wids",
                ])),
              y.length,
              B.length,
            );
            var V = new Map(
                B.map(function (e) {
                  return [
                    o("WAWebSignalCommonUtils").createSignalAddress(e),
                    e,
                  ];
                }),
              ),
              H = await o("WAWebFetchPrekeysJob").fetchPrekeys(U, a, void 0, {
                pqSupport: h === o("WAWebSessionScope").SessionScope.PQ,
              }),
              G = H.errors,
              z = H.prekeyBundles;
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "ensureE2ESessions: ",
                  " wids: prekeys ",
                  ": got ",
                  ", err ",
                  "",
                ])),
              y.length,
              B.length,
              z.length,
              G.length,
            );
            var j = await N(
              z.map(function (e) {
                var t;
                return babelHelpers.extends({}, e, {
                  wid:
                    (t = V.get(
                      o("WAWebSignalCommonUtils").createSignalAddress(e.wid),
                    )) != null
                      ? t
                      : e.wid,
                });
              }),
              h,
              n,
            );
            if (
              ((F += j.depletedPrekeyCount),
              o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "ensureE2ESessions: ",
                    " wids: ",
                    "/",
                    " E2E sessions +",
                  ])),
                y.length,
                j.processedPrekeyCount,
                y.length,
              ),
              j.aeaSkippedPrimaries.length > 0)
            )
              throw new I(j.aeaSkippedPrimaries, G[0]);
            if (G.length > 0) throw G[0];
            A = B.length;
          }
        }
        v.resolve();
      } catch (e) {
        if (L(e, B))
          (o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions: ",
                " wids: failed with 406 error code for companion devices: ",
                "",
              ])),
            y.length,
            B.map(function (e) {
              return e.toString();
            }).join(),
          ),
            (O = B),
            v.resolve(new E(O)));
        else {
          (o("WALogger").WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions: ",
                " wids: request failed: ",
                "",
              ])),
            y.length,
            e,
          ),
            v.resolve(e));
          var K = e,
            Q = R({
              aeaOptions: n,
              onPartialFailure: i,
              pendingRequestCount: T.length,
            });
          if (Q !== "none") {
            D($, v.promise);
            var X = await k(T, x, e);
            (i == null || i(X.deletedDevices), (K = Q === "aea" ? X.error : e));
          }
          throw (
            o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.PreKeyProcessing,
            ),
            K
          );
        }
      } finally {
        D($, v.promise);
      }
      try {
        var Y = await k(T, x);
        ((O = Array.from(new Set([].concat(O, Y.deletedDevices)))),
          S({ error: Y.error, deletedDevices: O, onPartialFailure: i }));
      } catch (e) {
        throw (
          o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions: ",
                " wids: deduped requests failed: ",
                "",
              ])),
            y.length,
            e,
          ),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.PreKeyProcessing,
          ),
          e
        );
      } finally {
        o("WAWebAppTracker").AppTracker.stop(
          o("WAWebAppTracker").AppTrackerType.PreKeyProcessing,
        );
      }
      return (
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "ensureE2ESessions: ",
              " wids: ",
              " existing, ",
              " req, ",
              " deduped",
            ])),
          y.length,
          M.length - A,
          A,
          T.length,
        ),
        { missedPrekeyCount: A, depletedPrekeyCount: F, deletedDevices: O }
      );
    }
    function S(e) {
      var t = e.deletedDevices,
        n = e.error,
        r = e.onPartialFailure;
      if (n != null) throw (r == null || r(t), n);
    }
    function R(e) {
      var t = e.aeaOptions,
        n = e.onPartialFailure,
        r = e.pendingRequestCount;
      return (t == null ? void 0 : t.isBeforeEnforcedSendDecision) === !0 &&
        o("WAWebAeaRollout").isAeaEnforcementEnabled()
        ? "aea"
        : n == null || r === 0
          ? "none"
          : "partial";
    }
    function L(e, t) {
      return (
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
        e.statusCode === y &&
        t.length > 0 &&
        t.every(function (e) {
          return e.device != null && e.device !== o("WAJids").DEFAULT_DEVICE_ID;
        })
      );
    }
    var E = function (t) {
      this.devices = t;
    };
    async function k(e, t, n) {
      var r,
        a,
        i = await Promise.allSettled(e),
        l = i.map(function (e, n) {
          return T(e.status === "fulfilled" ? e.value : e.reason, t[n]);
        }),
        s = t.filter(function (e, t) {
          var n = i[t],
            r = o("WAWebSignalCommonUtils").createSignalAddress(e);
          return (
            n.status === "fulfilled" &&
            n.value instanceof E &&
            n.value.devices.some(function (e) {
              return o("WAWebSignalCommonUtils").createSignalAddress(e) === r;
            })
          );
        });
      return {
        error:
          (r =
            (a = l.find(function (e) {
              return e instanceof o("WAWebHandleMsgError").AeaSendBlockedError;
            })) != null
              ? a
              : n) != null
            ? r
            : l.find(function (e) {
                return e != null;
              }),
        deletedDevices: s,
      };
    }
    var I = (function (e) {
      function t(t, n) {
        var r;
        return (
          (r = e.call(this) || this),
          (r.skippedPrimaries = t),
          (r.fetchError = n),
          r
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(o("WAWebHandleMsgError").AeaSendBlockedError);
    function T(e, t) {
      if (!(e instanceof E)) {
        if (!(e instanceof I)) return e;
        var n = o("WAWebSignalCommonUtils").createSignalAddress(t);
        return e.skippedPrimaries.some(function (e) {
          return o("WAWebSignalCommonUtils").createSignalAddress(e) === n;
        })
          ? new (o("WAWebHandleMsgError").AeaSendBlockedError)()
          : e.fetchError;
      }
    }
    function D(e, t) {
      e.forEach(function (e) {
        C.get(e) === t && C.delete(e);
      });
    }
    function x(e, t) {
      return t !== o("WAWebSessionScope").SessionScope.PQ
        ? t
        : e.kyberKey != null && $(e.wid)
          ? o("WAWebSessionScope").SessionScope.PQ
          : o("WAWebSessionScope").SessionScope.DEFAULT;
    }
    function $(e) {
      return (
        o("WAWebSignalCommonUtils").createSignalAddress(
          e,
          o("WAWebSessionScope").SessionScope.DEFAULT,
        ) !==
        o("WAWebSignalCommonUtils").createSignalAddress(
          e,
          o("WAWebSessionScope").SessionScope.PQ,
        )
      );
    }
    async function P(e, t) {
      if (t !== o("WAWebSessionScope").SessionScope.PQ)
        return o("WAWebSignal").Session.hasSignalSessions(e, t);
      var n = await h(e),
        r = n.default,
        a = n.pq,
        i = new Set([].concat(r, a));
      return e.map(function (e) {
        return i.has(e);
      });
    }
    async function N(e, t, n) {
      var a = 0,
        i = 0,
        l = [];
      for (var s of e) {
        var u,
          c,
          d,
          m = x(s, t),
          p = await o("WAWebProcessKeyBundle").processKeyBundles(
            [s],
            m,
            n,
            r("justknobx")._("2181"),
          );
        ((a += (u = p.depletedPrekeyCount) != null ? u : 0),
          (i += (c = p.processedPrekeyCount) != null ? c : 0),
          l.push.apply(l, (d = p.aeaSkippedPrimaries) != null ? d : []),
          await o("WAWebReleaseToEventLoop").releaseToEventLoop());
      }
      return {
        depletedPrekeyCount: a,
        processedPrekeyCount: i,
        aeaSkippedPrimaries: l,
      };
    }
    ((l.getSignalSessionWids = h),
      (l.ensureE2ESessions = v),
      (l.getPrekeyBundleSessionScope = x));
  },
  98,
);
