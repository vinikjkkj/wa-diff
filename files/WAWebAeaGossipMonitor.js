__d(
  "WAWebAeaGossipMonitor",
  [
    "WALogger",
    "WAWebAeaAccountCategory",
    "WAWebAeaAccountState",
    "WAWebAeaAccountStateStore",
    "WAWebAeaAdvState",
    "WAWebAeaGossipRules",
    "WAWebAeaIdentityChangeBaseline",
    "WAWebAeaIdentityChangeNotice",
    "WAWebAeaOfflineResumeTiming",
    "WAWebAeaRefresh",
    "WAWebAeaRollout",
    "WAWebAeaSignalSaveOds",
    "WAWebAeaStallActivity",
    "WAWebAeaTelemetry",
    "WAWebAeaThreadStateStore",
    "WAWebCoexV2GatingUtils",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebSyncContactJob",
    "WAWebUserUtils",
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
      M = 32;
    async function w(e, t, n) {
      var r = n === void 0 ? {} : n,
        a = r.signalSaveFollows,
        i = a === void 0 ? !1 : a;
      if (o("WAWebAeaRollout").isAeaMonitoringEnabled()) {
        var l = o("WAWebAeaOfflineResumeTiming").startAeaOfflineTimer(
          e.offline != null,
        );
        o("WAWebAeaStallActivity").markAeaStallActivity("gossip");
        try {
          var s = F(e);
          if (s != null) {
            s.isLid() &&
              !o("WAWebUserUtils").isMeAccount(s) &&
              (await le(o("WAWebWidFactory").asUserWidOrThrow(s), t));
            return;
          }
          if (
            !o("WAWebAeaAccountCategory").isRegularUserOrAeaBot(e.author) ||
            o("WAWebUserUtils").isMeAccount(e.author)
          )
            return;
          await q(
            o("WAWebWidFactory").asUserWidOrThrow(e.author),
            t,
            e.offline != null,
            i,
            B(e, i),
            l,
          );
        } finally {
          (o("WAWebAeaStallActivity").markAeaStallActivity("gossip"),
            o("WAWebAeaOfflineResumeTiming").stopAeaOfflineTimer("gossip", l));
        }
      }
    }
    function A(t, n) {
      var r = F(t);
      if (r == null || !r.isRegularUser() || (n != null && O(n) != null))
        return !1;
      var a =
        (n == null ? void 0 : n.accountEncryptionAttestation) == null
          ? "no_attestation"
          : "invalid";
      if (o("WAWebAeaRollout").isAeaEnforcementEnabled()) {
        var i;
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] WASS drop account=",
                " msg=",
                " reason=",
                "",
              ])),
            r.toLogString(),
            (i = t.externalId) != null ? i : "n/a",
            a,
          ),
          !0
        );
      }
      return (o("WAWebAeaTelemetry").reportAeaWassWouldDrop(r, a), !1);
    }
    function F(e) {
      return o("WAWebCoexV2GatingUtils").isCoexV2RelayMessage(
        e.author,
        e.metaFrom,
      )
        ? e.metaFrom
        : null;
    }
    function O(e) {
      var t = o("WAWebAeaGossipRules").readAeaGossipClaims(e).fromAttestation,
        n = e.associatedPrimaryIdentityKey;
      return t != null &&
        o("WAWebAeaAccountState").isAeaNonE2eeAccountState(t) &&
        (n == null || n.byteLength === M)
        ? t
        : null;
    }
    function B(e, t) {
      var n;
      return (
        t &&
        e.offline == null &&
        ((n = e.chat) == null ? void 0 : n.isUser()) === !0 &&
        e.author.isRegularUser()
      );
    }
    function W(e, t, n) {
      return o(
        "WAWebAeaIdentityChangeBaseline",
      ).readAeaStoredAccountAfterIdentityChange(e, n ? t : void 0);
    }
    async function q(e, t, n, r, a, i) {
      var l = e.toLogString(),
        c = o("WAWebAeaGossipRules").readAeaGossipClaims(t),
        d = c.fromAttestation,
        m = c.fromIcdc;
      m != null &&
        d != null &&
        m !== d &&
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] gossip account=",
              " carriers_disagree icdc_state=",
              " attestation_state=",
              "",
            ])),
          l,
          m,
          d,
        );
      var p = d != null ? d : m;
      if (p != null) {
        var _ = o("WAWebAeaOfflineResumeTiming").startAeaOfflineChildTimer(i),
          f;
        try {
          f = await W(e, p, a);
        } finally {
          o("WAWebAeaOfflineResumeTiming").stopAeaOfflineTimer(
            "gossipIdentity",
            _,
          );
        }
        var g = f,
          h = g.baseline,
          y = g.stored,
          C = y.identityKey != null && h != null ? h : y,
          b = C.identityKey;
        if (b == null) {
          j(e, p) &&
            (await o("WAWebAeaAccountCategory").isAeaReceiveEnabledForAccount(
              e,
            )) &&
            (await Q(e, p));
          return;
        }
        var v = o("WAWebAeaGossipRules").decideAeaGossip(
          C.accountState,
          p,
          o("WAWebAeaAccountCategory").isAeaBotAccount(e),
        );
        if (v !== o("WAWebAeaGossipRules").AeaGossipDecision.UNCHANGED) {
          var S = o("WAWebAeaOfflineResumeTiming").startAeaOfflineChildTimer(i),
            R;
          try {
            R = await o("WAWebAeaAccountCategory").readAeaAccountGates(
              e,
              void 0,
              S,
            );
          } finally {
            o("WAWebAeaOfflineResumeTiming").stopAeaOfflineTimer(
              "gossipEligibility",
              S,
            );
          }
          var L = R,
            E = L.isEnforcementEnabled,
            k = L.isReceiveEnabled;
          if (k) {
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] gossip account=",
                  " stored_state=",
                  " claimed_state=",
                  " decision=",
                  "",
                ])),
              l,
              C.accountState,
              p,
              v,
            );
            e: {
              if (v === o("WAWebAeaGossipRules").AeaGossipDecision.UNCHANGED)
                return;
              if (v === o("WAWebAeaGossipRules").AeaGossipDecision.REFRESH) {
                (o("WAWebAeaTelemetry").reportAeaGossipMismatch(
                  C.accountState,
                  p,
                ),
                  ne(e));
                break e;
              }
              if (v === o("WAWebAeaGossipRules").AeaGossipDecision.STORE) {
                await U(e, E, b, C, p, n, r, i);
                break e;
              }
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  v,
              );
            }
          }
        }
      }
    }
    async function U(e, t, n, r, o, a, i, l) {
      var s = await H(e, n, r, o, i, l);
      s || (await X(e, t, n, r, o, a, i, l));
    }
    function V(e) {
      return (
        !o("WAWebAeaAccountCategory").isAeaBotAccount(e) &&
        o("WAWebAeaRollout").isAeaFieldOnlyReceiveSaveEnabled() &&
        o("WAWebAeaIdentityChangeBaseline").readAeaIdentityChangeBaseline(e) ==
          null
      );
    }
    async function H(e, t, n, r, a, i) {
      if (
        !a ||
        r !== o("WAWebAeaAccountState").AeaAccountState.E2EE ||
        n.rawAccountState != null ||
        !V(e) ||
        !(await o("WAWebAeaOfflineResumeTiming").timeAeaOfflineRead(
          "threadStateRead",
          i,
          function () {
            return o("WAWebAeaThreadStateStore").hasNoAeaThreadState(e);
          },
        ))
      )
        return !1;
      var l = o("WAWebAeaOfflineResumeTiming").startAeaOfflineChildTimer(i);
      try {
        var s = await o("WAWebAeaSignalSaveOds").countAeaFieldOnlyWrite(
          "gossip",
          function () {
            return o("WAWebSignalProtocolStore")
              .getPersistSignalProtocolStore()
              .recordAccountStateWithoutSessionWrite(
                o("WAWebSignalCommonUtils").createSignalAddress(e),
                t,
                null,
                String(o("WAWebAeaAccountState").AeaAccountState.E2EE),
                { cacheIfNotStored: !0 },
              );
          },
        );
        e: {
          if (s === "persisted" || s === "cached") {
            (o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] gossip account=",
                  " action=store save=field_only result=",
                  "",
                ])),
              e.toLogString(),
              s,
            ),
              o("WAWebAeaOfflineResumeTiming").countAeaOfflineStateWrite(
                l,
                o("WAWebAeaAccountState").AeaAccountState.NOT_SET,
              ),
              te(e));
            break e;
          }
          if (s === "stale") {
            (o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] gossip account=",
                  " action=refresh reason=stale_snapshot",
                ])),
              e.toLogString(),
            ),
              ne(e));
            break e;
          }
          if (s === "conflict" || s === "not_stored") {
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] gossip account=",
                  " action=ignore reason=",
                  "",
                ])),
              e.toLogString(),
              s,
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              s,
          );
        }
      } finally {
        o("WAWebAeaOfflineResumeTiming").stopAeaOfflineTimer("gossipWrite", l);
      }
      return !0;
    }
    var G = new Set(),
      z = new Set();
    function j(e, t) {
      return o("WAWebAeaAccountState").isAeaNonE2eeAccountState(t)
        ? o("WAWebAeaAccountCategory").isAeaBotAccount(e) ||
          G.has(K(e, t)) ||
          !o("WAWebAeaRollout").isAeaEnforcementEnabled()
          ? (o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] gossip account=",
                  " action=ignore reason=no_identity claimed_state=",
                  "",
                ])),
              e.toLogString(),
              t,
            ),
            !1)
          : !0
        : !1;
    }
    function K(e, t) {
      return e.toString() + ":" + t;
    }
    async function Q(e, t) {
      var n = e.toLogString(),
        a = K(e, t);
      z.has(a) ||
        (z.add(a),
        o("WAWebEventsWaitForOfflineDeliveryEnd")
          .waitForOfflineDeliveryEnd()
          .then(function () {
            return o("WAWebSyncContactJob").syncContactListJob(
              [e],
              !0,
              "query",
            );
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] contact sync after gossip without identity failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("aea-gossip-no-identity-sync-fail");
          }));
      var i = !1;
      try {
        i = await o("WAWebAeaThreadStateStore").hasAeaThreadStateChat(e);
      } catch (e) {
        o("WALogger")
          .WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] chat lookup for gossip without identity failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("aea-gossip-no-identity-chat-lookup-fail");
        return;
      }
      !i ||
        G.has(a) ||
        (G.add(a),
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] gossip account=",
              " action=thread_state reason=no_identity claimed_state=",
              "",
            ])),
          n,
          t,
        ),
        o("WAWebAeaThreadStateStore").updateAeaThreadStateInBackground(e, t, {
          shouldRestartCooldown: !1,
        }));
    }
    async function X(e, t, n, r, a, i, l, s) {
      var u = o("WAWebAeaOfflineResumeTiming").startAeaOfflineChildTimer(s);
      try {
        var c = Y(e)
          ? await J(e, n, r, a, l)
          : await ee(
              e,
              n,
              r,
              a,
              o("WAWebAeaRollout").isAeaFieldOnlyReceiveSaveEnabled()
                ? "gossip_kept_baseline"
                : "gossip_field_only_off",
            );
        if (!c) return;
        o("WAWebAeaOfflineResumeTiming").countAeaOfflineStateWrite(
          u,
          r.accountState,
        );
      } finally {
        o("WAWebAeaOfflineResumeTiming").stopAeaOfflineTimer("gossipWrite", u);
      }
      (r.accountState === o("WAWebAeaAccountState").AeaAccountState.E2EE &&
        (o("WAWebAeaTelemetry").reportAeaImplicitDowngrade(a),
        await o("WAWebAeaIdentityChangeNotice").showAeaIdentityChangeNotice(
          e,
          t,
          i,
        )),
        o("WAWebAeaThreadStateStore").updateAeaThreadStateInBackground(e, a, {
          shouldRestartCooldown: o(
            "WAWebAeaAccountState",
          ).isAeaNonE2eeAccountState(a),
          isReceiveEnabled: !0,
        }),
        te(e),
        o("WAWebAeaAccountState").isAeaNonE2eeAccountState(a) && ae(e));
    }
    function Y(e) {
      return (
        o("WAWebAeaRollout").isAeaFieldOnlyReceiveSaveEnabled() &&
        o("WAWebAeaIdentityChangeBaseline").readAeaIdentityChangeBaseline(e) ==
          null
      );
    }
    async function J(e, t, n, r, a) {
      var i = n.rawAccountState == null,
        l = await o("WAWebAeaAccountStateStore")
          .recordAeaAccountStates(
            [
              {
                user: e,
                identityKey: t,
                expectedRawAccountState: n.rawAccountState,
                accountState: r,
              },
            ],
            { joinPendingMissingRow: i && a },
          )
          .catch(function (e) {
            throw (
              o("WAWebAeaSignalSaveOds").incrAeaFieldOnlySaveOds(
                "gossip",
                "error",
              ),
              e
            );
          }),
        s = l[0],
        u = s.changed,
        c = s.result;
      return (
        o("WAWebAeaSignalSaveOds").incrAeaFieldOnlySaveOds("gossip", c),
        c === "persisted" || c === "cached"
          ? (o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] gossip account=",
                  " action=store save=field_only result=",
                  " changed=",
                  "",
                ])),
              e.toLogString(),
              c,
              String(u),
            ),
            u)
          : i && c !== "stale"
            ? (o("WALogger").LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] gossip account=",
                    " action=store save=full reason=",
                    "",
                  ])),
                e.toLogString(),
                c,
              ),
              ee(e, t, n, r, Z(c, a)))
            : (o("WALogger").LOG(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] gossip account=",
                    " action=refresh reason=",
                    "",
                  ])),
                e.toLogString(),
                c,
              ),
              ne(e),
              !1)
      );
    }
    function Z(e, t) {
      return e === "conflict"
        ? "gossip_first_conflict"
        : t
          ? "gossip_first_not_stored"
          : "gossip_first_not_stored_intake";
    }
    async function ee(e, t, n, r, a) {
      var i = await o("WAWebAeaAccountStateStore").compareAndSetAeaAccountState(
        e,
        t,
        n.rawAccountState,
        r,
      );
      return i.applied
        ? (i.changed && (await ie(a)), i.changed)
        : (o("WALogger").LOG(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] gossip account=",
                " action=refresh reason=stale_snapshot",
              ])),
            e.toLogString(),
          ),
          ne(e),
          !1);
    }
    function te(e) {
      o("WAWebAeaAdvState")
        .reportAeaAdvConflictForAccount(e)
        .catch(function (e) {
          o("WALogger")
            .WARN(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to compare gossiped state with ADV state",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-gossip-adv-report-fail");
        });
    }
    function ne(e) {
      o("WAWebAeaRefresh")
        .refreshAeaAccount(
          e,
          o("WAWebWamEnumPrekeysFetchContext").PREKEYS_FETCH_CONTEXT
            .AEA_GOSSIP_MISMATCH,
        )
        .catch(function (e) {
          o("WALogger")
            .WARN(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] refresh after gossip failed unexpectedly",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-gossip-refresh-fail");
        });
    }
    var re = new Set();
    function oe(e, t) {
      o("WAWebEventsWaitForOfflineDeliveryEnd")
        .waitForOfflineDeliveryEnd()
        .then(async function () {
          if (!o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd())
            return null;
          var n = await o("WAWebAeaAccountStateStore").readAeaStoredAccount(e),
            r = n.identityKey;
          if (r !== t)
            return (
              o("WALogger").LOG(
                R ||
                  (R = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] WASS gossip account=",
                    " action=ignore reason=rotation_resolved",
                  ])),
                e.toLogString(),
              ),
              null
            );
          var a = e.toString() + ":" + t,
            i = o("WAWebAeaRollout").isAeaEnforcementEnabled() && !re.has(a);
          return (
            i && re.add(a),
            o("WAWebAeaRefresh").refreshAeaAccount(
              e,
              o("WAWebWamEnumPrekeysFetchContext").PREKEYS_FETCH_CONTEXT
                .AEA_GOSSIP_MISMATCH,
              { ignoreBackoff: i },
            )
          );
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] refresh after key rotation failed unexpectedly",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-gossip-refresh-fail");
        });
    }
    function ae(e) {
      o("WAWebEventsWaitForOfflineDeliveryEnd")
        .waitForOfflineDeliveryEnd()
        .then(function () {
          return o("WAWebSyncContactJob").syncContactListJob([e], !0, "query");
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] contact sync after gossip failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-gossip-contact-sync-fail");
        });
    }
    async function ie(e) {
      try {
        (o("WAWebAeaSignalSaveOds").incrAeaFullSignalSaveOds("gossip", e),
          await o("WAWebSignalProtocolStore")
            .getPersistSignalProtocolStore()
            .flushBufferToDiskIfNotMemOnlyMode());
      } catch (e) {
        o("WALogger")
          .WARN(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] failed to flush gossiped state",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("aea-gossip-flush-fail");
      }
    }
    async function le(e, t) {
      var n = e.toLogString(),
        r = O(t),
        a = t.associatedPrimaryIdentityKey;
      if (r == null) {
        o("WALogger").LOG(
          I ||
            (I = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] WASS gossip account=",
              " action=ignore reason=invalid_evidence",
            ])),
          n,
        );
        return;
      }
      var i = await o(
          "WAWebAeaIdentityChangeBaseline",
        ).readAeaStoredAccountAfterIdentityChange(e),
        l = i.stored;
      if (
        l.identityKey == null &&
        !o("WAWebAeaRollout").isAeaEnforcementEnabled()
      ) {
        o("WALogger").LOG(
          T ||
            (T = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] WASS gossip account=",
              " action=ignore reason=no_identity_key",
            ])),
          n,
        );
        return;
      }
      if (a == null) {
        (o("WALogger").LOG(
          D ||
            (D = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] WASS gossip account=",
              " action=refresh reason=missing_primary_key",
            ])),
          n,
        ),
          ne(e));
        return;
      }
      if (
        l.identityKey == null ||
        !o("WAWebAeaAccountState").isAeaNonE2eeAccountState(l.accountState)
      ) {
        (o("WALogger").LOG(
          x ||
            (x = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] WASS gossip account=",
              " action=refresh reason=no_established_non_e2ee_state stored_state=",
              "",
            ])),
          n,
          l.accountState,
        ),
          ne(e));
        return;
      }
      var s = l.identityKey;
      if (
        s !== o("WAWebAeaAccountStateStore").toAeaIdentityKey(new Uint8Array(a))
      ) {
        (o("WALogger").LOG(
          $ ||
            ($ = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] WASS gossip account=",
              " action=refresh reason=primary_key_changed",
            ])),
          n,
        ),
          oe(e, s));
        return;
      }
      if (l.accountState !== r) {
        (o("WALogger").LOG(
          P ||
            (P = babelHelpers.taggedTemplateLiteralLoose([
              "[aea] WASS gossip account=",
              " action=refresh reason=state_conflict stored_state=",
              " claimed_state=",
              "",
            ])),
          n,
          l.accountState,
          r,
        ),
          o("WAWebAeaTelemetry").reportAeaGossipMismatch(l.accountState, r),
          ne(e));
        return;
      }
      o("WALogger").LOG(
        N ||
          (N = babelHelpers.taggedTemplateLiteralLoose([
            "[aea] WASS gossip account=",
            " action=unchanged state=",
            "",
          ])),
        n,
        r,
      );
    }
    ((l.monitorAeaMessageGossip = w), (l.shouldDropAeaWassMessage = A));
  },
  98,
);
