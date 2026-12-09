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
    async function E(e, t, n) {
      var r = await I(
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
        ),
        a = r.depletedPrekeyCount,
        i = r.hasResolvedAeaPrimary,
        l = r.isIdentityKeyChanged;
      return (
        o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
          count: a,
          prekeysFetchReason: t,
          messageType:
            t ===
            o("WAWebWamEnumPrekeysFetchContext").PREKEYS_FETCH_CONTEXT
              .AEA_SEND_TIME_RECONCILATION
              ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL
              : null,
          deviceSizeBucket: null,
        }),
        i ? y.RESOLVED : l ? y.IDENTITY_CHANGED : y.NO_ANSWER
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
          b = await E(C, t, a);
        return (
          await o("WAWebSignalProtocolStore")
            .getPersistSignalProtocolStore()
            .flushBufferToDiskIfNotMemOnlyMode(),
          b === y.RESOLVED ? h.SUCCESS : h.FAILED
        );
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
      var r = e.key == null ? 1 : 0,
        a = await o("WAWebAeaAccountStateStore").readAeaStoredAccount(
          o("WAWebWidFactory").asUserWidOrThrow(e.wid),
        ),
        i = a.identityKey,
        l = i === o("WAWebAeaAccountStateStore").toAeaIdentityKey(e.identity),
        s = o("WAWebManageE2ESessionsJob").getPrekeyBundleSessionScope(
          e,
          o("WAWebPQGatingUtils").getOneToOneChatSessionScope(),
        );
      if (t && !(l && (await T(e, s)))) {
        var u = await o("WAWebProcessKeyBundle").processKeyBundles([e], s, n),
          c = u.hasResolvedAeaPrimary === !0;
        return {
          depletedPrekeyCount: u.depletedPrekeyCount,
          hasResolvedAeaPrimary: c,
          isIdentityKeyChanged: !c && !l && i != null,
        };
      }
      if (!l)
        return {
          depletedPrekeyCount: r,
          hasResolvedAeaPrimary: !1,
          isIdentityKeyChanged: i != null,
        };
      var d = await o("WAWebProcessKeyBundle").prepareAeaKeyResponses([e]),
        m = d[0];
      return {
        depletedPrekeyCount: r,
        hasResolvedAeaPrimary: await o(
          "WAWebProcessKeyBundle",
        ).commitAeaKeyResponse(m, n),
        isIdentityKeyChanged: !1,
      };
    }
    async function T(e, t) {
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
