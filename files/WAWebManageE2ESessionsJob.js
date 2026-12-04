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
    "WAWebProcessKeyBundle",
    "WAWebReleaseToEventLoop",
    "WAWebRunInBatches",
    "WAWebSessionScope",
    "WAWebSignal",
    "WAWebSignalAddress",
    "WAWebSignalCommonUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g;
    async function h(e) {
      var t = e.filter(I),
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
        a = t.identityChanged,
        i = a === void 0 ? !1 : a,
        l = t.options,
        h = t.sessionScope,
        v = t.wids;
      ((l == null ? void 0 : l.skipOfflineDeliveryWait) !== !0 &&
        (await o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd()),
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
          v.length,
          v
            .map(function (e) {
              return e.toString();
            })
            .join(),
        ));
      try {
        await o(
          "WAWebManagePhoneNumberMappingJob",
        ).ensurePhoneNumberToLidMapping(v);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions: ",
                " wids: ensurePhoneNumberToLidMapping failed: ",
                "",
              ])),
            v.length,
            e,
          )
          .sendLogs("ensureE2ESessions", { sampling: 0.01 });
      }
      var L = new (o("WAResolvable").Resolvable)(),
        k = [],
        I = [],
        x = [],
        $ = [],
        P = 0,
        N = 0,
        M = 0,
        w = [],
        A = [];
      try {
        if (
          (v.forEach(function (e) {
            var t, r;
            if (!e.isUserNotPSA()) {
              P++;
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
              ? (k.push(l), I.push(e))
              : ($.push(e), x.push(i), C.set(i, L.promise));
          }),
          P > 0 &&
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "ensureE2ESessions: ",
                  " wids: ",
                  " skipped (non-user)",
                ])),
              v.length,
              P,
            ),
          $.length > 0)
        ) {
          var F = [];
          if (
            (await o("WAWebRunInBatches").runInBatches(
              $,
              async function (e) {
                var t = await T(e, h);
                F.push.apply(F, t);
              },
              { batchSize: b.SESSION_CHECK },
            ),
            $.forEach(function (e, t) {
              F[t] || A.push(e);
            }),
            A.length > 0)
          ) {
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "ensureE2ESessions: ",
                  " wids: fetch prekeys for ",
                  " wids",
                ])),
              v.length,
              A.length,
            );
            var O = new Map(
                A.map(function (e) {
                  return [
                    o("WAWebSignalCommonUtils").createSignalAddress(e),
                    e,
                  ];
                }),
              ),
              B = await o("WAWebFetchPrekeysJob").fetchPrekeys(
                r("justknobx")._("8850")
                  ? A.map(o("WAWebSignalAddress").resolveLidDeviceWid)
                  : A,
                i,
                void 0,
                { pqSupport: h === o("WAWebSessionScope").SessionScope.PQ },
              ),
              W = B.errors,
              q = B.prekeyBundles;
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "ensureE2ESessions: ",
                  " wids: prekeys ",
                  ": got ",
                  ", err ",
                  "",
                ])),
              v.length,
              A.length,
              q.length,
              W.length,
            );
            var U = await D(
              q.map(function (e) {
                var t;
                return babelHelpers.extends({}, e, {
                  wid:
                    (t = O.get(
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
              ((M += U.depletedPrekeyCount),
              o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "ensureE2ESessions: ",
                    " wids: ",
                    "/",
                    " E2E sessions +",
                  ])),
                v.length,
                U.processedPrekeyCount,
                v.length,
              ),
              U.aeaSkippedPrimaries.length > 0)
            )
              throw new R(U.aeaSkippedPrimaries, W[0]);
            if (W.length > 0) throw W[0];
            N = A.length;
          }
        }
        L.resolve();
      } catch (e) {
        if (
          e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
          e.statusCode === y &&
          A.every(function (e) {
            return (
              e.device != null && e.device !== o("WAJids").DEFAULT_DEVICE_ID
            );
          })
        )
          (o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions: ",
                " wids: failed with 406 error code for companion devices: ",
                "",
              ])),
            v.length,
            A.map(function (e) {
              return e.toString();
            }).join(),
          ),
            (w = A),
            L.resolve());
        else {
          (o("WALogger").WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions: ",
                " wids: request failed: ",
                "",
              ])),
            v.length,
            e,
          ),
            L.resolve(e));
          var V = e;
          throw (
            (n == null ? void 0 : n.isBeforeEnforcedSendDecision) === !0 &&
              o("WAWebAeaRollout").isAeaEnforcementEnabled() &&
              (E(x, L.promise), (V = await S(k, I, e))),
            o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.PreKeyProcessing,
            ),
            V
          );
        }
      } finally {
        E(x, L.promise);
      }
      try {
        var H = await S(k, I);
        if (H != null) throw H;
      } catch (e) {
        throw (
          o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions: ",
                " wids: deduped requests failed: ",
                "",
              ])),
            v.length,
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
          v.length,
          $.length - N,
          N,
          k.length,
        ),
        { missedPrekeyCount: N, depletedPrekeyCount: M, deletedDevices: w }
      );
    }
    async function S(e, t, n) {
      var r,
        a,
        i = await Promise.allSettled(e),
        l = i.map(function (e, n) {
          return L(e.status === "fulfilled" ? e.value : e.reason, t[n]);
        });
      return (r =
        (a = l.find(function (e) {
          return e instanceof o("WAWebHandleMsgError").AeaSendBlockedError;
        })) != null
          ? a
          : n) != null
        ? r
        : l.find(function (e) {
            return e != null;
          });
    }
    var R = (function (e) {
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
    function L(e, t) {
      if (!(e instanceof R)) return e;
      var n = o("WAWebSignalCommonUtils").createSignalAddress(t);
      return e.skippedPrimaries.some(function (e) {
        return o("WAWebSignalCommonUtils").createSignalAddress(e) === n;
      })
        ? new (o("WAWebHandleMsgError").AeaSendBlockedError)()
        : e.fetchError;
    }
    function E(e, t) {
      e.forEach(function (e) {
        C.get(e) === t && C.delete(e);
      });
    }
    function k(e, t) {
      return t !== o("WAWebSessionScope").SessionScope.PQ
        ? t
        : e.kyberKey != null && I(e.wid)
          ? o("WAWebSessionScope").SessionScope.PQ
          : o("WAWebSessionScope").SessionScope.DEFAULT;
    }
    function I(e) {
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
    async function T(e, t) {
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
    async function D(e, t, n) {
      var a = 0,
        i = 0,
        l = [];
      for (var s of e) {
        var u,
          c,
          d,
          m = k(s, t),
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
      (l.getPrekeyBundleSessionScope = k));
  },
  98,
);
