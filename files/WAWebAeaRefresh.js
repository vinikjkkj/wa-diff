__d(
  "WAWebAeaRefresh",
  [
    "$InternalEnum",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WATimeUtils",
    "WAWebAeaAccountCategory",
    "WAWebAeaAccountStateStore",
    "WAWebAeaSignalSaveOds",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebFetchPrekeysJob",
    "WAWebManageE2ESessionsJob",
    "WAWebPQGatingUtils",
    "WAWebPostPrekeysDepletionMetric",
    "WAWebProcessKeyBundle",
    "WAWebSignal",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumPrekeysFetchContext",
    "WAWebWidFactory",
    "getErrorSafe",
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
      g = 1e4,
      h = n("$InternalEnum")({
        SUCCESS: "success",
        FAILED: "failed",
        OFFLINE: "offline",
        TIMED_OUT: "timed_out",
        BACKED_OFF: "backed_off",
      }),
      y = n("$InternalEnum")({
        RESOLVED: "resolved",
        IDENTITY_CHANGED: "identity_changed",
        NO_ANSWER: "no_answer",
      }),
      C = new Map(),
      b = new Map();
    function v(e, t, n) {
      return o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd()
        ? L(e, S(e, t, (n == null ? void 0 : n.ignoreBackoff) === !0))
        : Promise.resolve(h.OFFLINE);
    }
    async function S(t, n, r) {
      var a = await o("WAWebAeaAccountStateStore").readAeaStoredAccount(t),
        i = a.identityKey,
        l = t.toString() + ":" + (i != null ? i : "") + ":" + n,
        d = t.toLogString(),
        m = String(n);
      if (!r && R(l))
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] refresh account=",
                " reason=",
                " status=backed_off",
              ])),
            d,
            m,
          ),
          h.BACKED_OFF
        );
      var p = t.toString() + ":" + n,
        _ = C.get(p);
      return (
        _ != null
          ? o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] refresh account=",
                  " reason=",
                  " status=joined",
                ])),
              d,
              m,
            )
          : (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] refresh account=",
                  " reason=",
                  " status=started",
                ])),
              d,
              m,
            ),
            (_ = k(t, n)
              .then(function (e) {
                return (
                  o("WALogger").LOG(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[aea] refresh account=",
                        " reason=",
                        " result=",
                        "",
                      ])),
                    d,
                    m,
                    e,
                  ),
                  b.set(l, { finishedAtMs: Date.now(), result: e }),
                  e
                );
              })
              .finally(function () {
                C.delete(p);
              })),
            C.set(p, _)),
        _
      );
    }
    function R(e) {
      var t = b.get(e);
      if (t == null) return !1;
      var n =
        t.result === h.SUCCESS
          ? o("WATimeUtils").DAY_MILLISECONDS
          : o("WATimeUtils").HOUR_MILLISECONDS;
      return Date.now() - t.finishedAtMs < n;
    }
    async function L(e, t) {
      try {
        return await o("WAPromiseTimeout").promiseTimeout(
          t,
          g,
          "AEA refresh timed out",
        );
      } catch (t) {
        if (!(t instanceof o("WACustomError").TimeoutError)) throw t;
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] refresh account=",
                " status=timed_out",
              ])),
            e.toLogString(),
          ),
          h.TIMED_OUT
        );
      }
    }
    async function E(e, t, n, r) {
      var a = await T(
          e,
          n != null
            ? n
            : await o(
                "WAWebAeaAccountCategory",
              ).isAeaEnforcementEnabledForAccount(
                o("WAWebWidFactory").asUserWidOrThrow(e.wid),
              ),
          {
            isBeforeEnforcedSendDecision:
              t ===
              o("WAWebWamEnumPrekeysFetchContext").PREKEYS_FETCH_CONTEXT
                .AEA_SEND_TIME_RECONCILATION,
          },
          r,
        ),
        i = a.depletedPrekeyCount,
        l = a.hasResolvedAeaPrimary,
        s = a.isIdentityKeyChanged;
      return (
        o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
          count: i,
          prekeysFetchReason: t,
          messageType:
            t ===
            o("WAWebWamEnumPrekeysFetchContext").PREKEYS_FETCH_CONTEXT
              .AEA_SEND_TIME_RECONCILATION
              ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL
              : null,
          deviceSizeBucket: null,
        }),
        l ? y.RESOLVED : s ? y.IDENTITY_CHANGED : y.NO_ANSWER
      );
    }
    async function k(e, t) {
      try {
        var n = await o("WAWebAeaAccountCategory").readAeaAccountGates(e),
          a = n.isEnforcementEnabled,
          i = n.isReceiveEnabled;
        if (!i)
          return (
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] refresh account=",
                  " status=receive_disabled",
                ])),
              e.toLogString(),
            ),
            h.FAILED
          );
        var l = o("WAWebSignalCommonUtils").resolveLidDeviceWid(e);
        if (l == null)
          return (
            o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] refresh account=",
                  " status=unmapped_pn",
                ])),
              e.toLogString(),
            ),
            h.FAILED
          );
        var s = await o("WAWebFetchPrekeysJob").fetchPrekeys([l], !1, t, {
            pqSupport: !0,
          }),
          u = s.errors,
          c = s.prekeyBundles,
          d = c.filter(function (e) {
            return !e.wid.isCompanion();
          });
        if (d.length === 0)
          return (
            o("WALogger")
              .WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] refresh returned no primary bundle errors=",
                    "",
                  ])),
                String(u.length),
              )
              .sendLogs("aea-refresh-no-primary-bundle"),
            h.FAILED
          );
        var g = d[0],
          C =
            !g.wid.equals(e) &&
            o("WAWebSignalCommonUtils").createSignalAddress(g.wid) ===
              o("WAWebSignalCommonUtils").createSignalAddress(e)
              ? babelHelpers.extends({}, g, { wid: e })
              : g,
          b = await I(C, t, a);
        return b === y.RESOLVED ? h.SUCCESS : h.FAILED;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] refresh failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-refresh-fail"),
          h.FAILED
        );
      }
    }
    async function I(e, t, n) {
      var r = !1,
        a = function () {
          r = !0;
        },
        i = await E(
          e,
          t,
          n,
          t ===
            o("WAWebWamEnumPrekeysFetchContext").PREKEYS_FETCH_CONTEXT
              .AEA_GOSSIP_MISMATCH
            ? a
            : void 0,
        );
      return (
        r ||
          (o("WAWebAeaSignalSaveOds").incrAeaFullSignalSaveOds("refresh"),
          await o("WAWebSignalProtocolStore")
            .getPersistSignalProtocolStore()
            .flushBufferToDiskIfNotMemOnlyMode()),
        i
      );
    }
    async function T(e, t, n, r) {
      var a = e.key == null ? 1 : 0,
        i = await o("WAWebAeaAccountStateStore").readAeaStoredAccount(
          o("WAWebWidFactory").asUserWidOrThrow(e.wid),
        ),
        l = i.identityKey,
        s = l === o("WAWebAeaAccountStateStore").toAeaIdentityKey(e.identity),
        u = o("WAWebManageE2ESessionsJob").getPrekeyBundleSessionScope(
          e,
          o("WAWebPQGatingUtils").getOneToOneChatSessionScope(),
        );
      if (t && !(s && (await x(e, u)))) {
        var c = await o("WAWebProcessKeyBundle").processKeyBundles([e], u, n),
          d = c.hasResolvedAeaPrimary === !0;
        return {
          depletedPrekeyCount: c.depletedPrekeyCount,
          hasResolvedAeaPrimary: d,
          isIdentityKeyChanged: !d && !s && l != null,
        };
      }
      if (!s)
        return {
          depletedPrekeyCount: a,
          hasResolvedAeaPrimary: !1,
          isIdentityKeyChanged: l != null,
        };
      var m = await o("WAWebProcessKeyBundle").prepareAeaKeyResponses([e]),
        p = m[0];
      return {
        depletedPrekeyCount: a,
        hasResolvedAeaPrimary: await D(p, n, r),
        isIdentityKeyChanged: !1,
      };
    }
    async function D(e, t, n) {
      if (n != null && e != null) {
        var r = await o(
          "WAWebProcessKeyBundle",
        ).tryCommitInitialE2eeKeyResponse(e);
        if (r !== "not_stored") return (n(), r === "persisted");
      }
      return o("WAWebProcessKeyBundle").commitAeaKeyResponse(e, t);
    }
    async function x(e, t) {
      return (
        (await o("WAWebSignal").Session.getRemoteRegId(e.wid, t)) === e.regId
      );
    }
    ((l.AeaRefreshResult = h),
      (l.AeaPrimaryBundleOutcome = y),
      (l.refreshAeaAccount = v),
      (l.processAeaPrimaryBundle = E));
  },
  98,
);
