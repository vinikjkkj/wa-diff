__d(
  "WAWebAeaIdentityChangeBaseline",
  [
    "WALogger",
    "WAWebAeaAccountState",
    "WAWebAeaAccountStateStore",
    "WAWebAeaOfflineResumeTiming",
    "WAWebAeaRollout",
    "WAWebAeaSignalSaveOds",
    "WAWebSchemaUserPrefs",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsKeys",
    "WAWebWidFactory",
    "WAWebWidFromSignalAddress",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f;
    function g(e) {
      var t = h(e, "string");
      return typeof t == "symbol" ? t : t + "";
    }
    function h(e, t) {
      if (typeof e != "object" || !e) return e;
      var n =
        e[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
      if (n !== void 0) {
        var r = n.call(e, t || "default");
        if (typeof r != "object") return r;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (t === "string" ? String : Number)(e);
    }
    async function y(t, n) {
      if (
        (n === void 0 && (n = !1),
        !!o("WAWebAeaRollout").isAeaMonitoringEnabled())
      ) {
        var a = o("WAWebAeaOfflineResumeTiming").startAeaOfflineTimer(n);
        try {
          var i,
            l = await b(t),
            u = l.stored,
            c = u.accountState,
            d = u.identityKey,
            m = u.rawAccountState;
          if (
            d == null ||
            m == null ||
            c === o("WAWebAeaAccountState").AeaAccountState.NOT_SET
          )
            return;
          var p = await o("WAWebSignalProtocolStore")
              .getPersistSignalProtocolStore()
              .getIdentityWithRowId(N(t)),
            _ = P();
          (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
            o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
              .AEA_IDENTITY_CHANGE_BASELINES,
            babelHelpers.extends(
              {},
              _,
              ((i = {}),
              (i[N(t)] = {
                identityKey: d,
                accountState: m,
                rowId: p == null ? void 0 : p.rowId,
                sentAddonRowId: p == null ? void 0 : p.sentAddonRowId,
              }),
              i),
            ),
          ),
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] identity change baseline account=",
                  " action=saved state=",
                  "",
                ])),
              t.toLogString(),
              c,
            ));
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to keep the account state across an identity change",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-identity-change-baseline-fail");
        } finally {
          o("WAWebAeaOfflineResumeTiming").stopAeaOfflineTimer(
            "identityBaseline",
            a,
          );
        }
      }
    }
    var C = new WeakMap();
    async function b(e, t) {
      var n = await o("WAWebAeaAccountStateStore").readAeaStoredAccount(e),
        r = D(e);
      return r == null
        ? { stored: n, baseline: null }
        : S(t, n, r)
          ? (await R(e, r))
            ? { stored: r, baseline: null }
            : (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] identity change baseline account=",
                    " action=cache_restore_fallback",
                  ])),
                e.toLogString(),
              ),
              b(e))
          : v(e, n, r);
    }
    async function v(e, t, n) {
      if (t.identityKey == null) return { stored: t, baseline: n };
      var a = t.identityKey === n.identityKey,
        i = a && t.rawAccountState == null;
      try {
        var l = "superseded";
        if (i) {
          var s = await o(
              "WAWebAeaAccountStateStore",
            ).compareAndSetAeaAccountState(
              e,
              t.identityKey,
              null,
              n.accountState,
            ),
            u = s.applied;
          l = u ? "restored" : "superseded";
        }
        return (
          a && (await $(e)),
          o("WAWebAeaSignalSaveOds").incrAeaFullSignalSaveOds(
            "baseline_restore",
          ),
          await o("WAWebSignalProtocolStore")
            .getPersistSignalProtocolStore()
            .flushBufferToDiskIfNotMemOnlyMode(),
          await x(e),
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] identity change baseline account=",
                " action=",
                " state=",
                "",
              ])),
            e.toLogString(),
            l,
            n.accountState,
          ),
          {
            stored: await o("WAWebAeaAccountStateStore").readAeaStoredAccount(
              e,
            ),
            baseline: null,
          }
        );
      } catch (a) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] identity change baseline account=",
                  " action=restore_failed still_used=",
                  "",
                ])),
              e.toLogString(),
              String(i),
            )
            .catching(r("getErrorSafe")(a))
            .sendLogs("aea-identity-change-baseline-fail"),
          { stored: t, baseline: i ? n : null }
        );
      }
    }
    function S(e, t, n) {
      return (
        e === n.accountState &&
        t.identityKey === n.identityKey &&
        (t.rawAccountState == null ||
          t.rawAccountState === n.rawAccountState) &&
        o("WAWebAeaRollout").isAeaFieldOnlyReceiveSaveEnabled() &&
        o("WAWebUserPrefsHistorySync").getInitialHistorySyncComplete() &&
        o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .isPersistingIdentityMetadata()
      );
    }
    async function R(e, t) {
      var n = N(e),
        a = P()[n];
      if (
        a == null ||
        a.identityKey !== t.identityKey ||
        a.accountState !== t.rawAccountState
      )
        return !1;
      var i = function () {
        return P()[n] === a;
      };
      try {
        var l = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore(),
          s = C.get(a);
        if (s != null && (await l.getIdentityWithRowId(n)) === s)
          return i() && l.isPersistingIdentityMetadata();
        if (!(await L(n, a))) return !1;
        var u = {
          identityKey: a.identityKey,
          accountEncryptionState: a.accountState,
        };
        (a.rowId != null && (u.rowId = a.rowId),
          a.sentAddonRowId != null && (u.sentAddonRowId = a.sentAddonRowId));
        var c = await l.restoreRetainedIdentityMetadataInCache(n, u, i);
        return c == null || !i()
          ? !1
          : (C.set(a, c),
            o("WAWebAeaSignalSaveOds").incrAeaCacheOnlyRestoreOds(),
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] identity change baseline account=",
                  " action=restored_in_cache state=",
                  "",
                ])),
              e.toLogString(),
              t.accountState,
            ),
            !0);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] failed to restore matching receive metadata independently",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("aea-identity-change-baseline-fail"),
          !1
        );
      }
    }
    async function L(e, t) {
      var n,
        r,
        a,
        i,
        l,
        s,
        u =
          (n = await o("WAWebSchemaUserPrefs")
            .getUserPrefsTable()
            .get(
              o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
                .AEA_IDENTITY_CHANGE_BASELINES,
            )) == null
            ? void 0
            : n.value;
      if (u == null || typeof u != "object") return !1;
      var c =
        (r = Object.getOwnPropertyDescriptor(u, e)) == null ? void 0 : r.value;
      return c == null || typeof c != "object"
        ? !1
        : ((a = Object.getOwnPropertyDescriptor(c, "identityKey")) == null
            ? void 0
            : a.value) === t.identityKey &&
            ((i = Object.getOwnPropertyDescriptor(c, "accountState")) == null
              ? void 0
              : i.value) === t.accountState &&
            ((l = Object.getOwnPropertyDescriptor(c, "rowId")) == null
              ? void 0
              : l.value) === t.rowId &&
            ((s = Object.getOwnPropertyDescriptor(c, "sentAddonRowId")) == null
              ? void 0
              : s.value) === t.sentAddonRowId;
    }
    function E(e) {
      var t;
      return o("WAWebSignalCommonUtils").createSignalAddress(e).toString() ===
        N(e)
        ? (t = P()[N(e)]) == null
          ? void 0
          : t.identityKey
        : null;
    }
    function k(e) {
      return T(N(e));
    }
    async function I() {
      await Promise.all(Object.keys(P()).map(T));
    }
    async function T(e) {
      var t;
      try {
        t = o("WAWebWidFromSignalAddress").widFromSignalAddress(e);
      } catch (t) {
        o("WALogger")
          .WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] dropped an unusable identity-change baseline",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("aea-identity-change-baseline-fail");
        var n = P(),
          a = n[e],
          i = babelHelpers.objectWithoutPropertiesLoose(n, [e].map(g));
        await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
            .AEA_IDENTITY_CHANGE_BASELINES,
          i,
        );
        return;
      }
      try {
        await b(t);
      } catch (e) {
        o("WALogger")
          .WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] failed to restore an identity-change baseline",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("aea-identity-change-baseline-fail");
      }
    }
    function D(e) {
      var t = P()[N(e)];
      if (t == null) return null;
      var n = o("WAWebAeaAccountState").AeaAccountState.cast(t.accountState);
      return n == null
        ? null
        : {
            identityKey: t.identityKey,
            accountState: n,
            rawAccountState: t.accountState,
          };
    }
    async function x(e, t) {
      var n;
      t != null &&
        ((n = P()[N(e)]) == null ? void 0 : n.identityKey) === t &&
        (await $(e),
        o("WAWebAeaSignalSaveOds").incrAeaFullSignalSaveOds("baseline_clear"),
        await o("WAWebSignalProtocolStore")
          .getPersistSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode());
      var r = P(),
        a = N(e),
        i = r[a],
        l = babelHelpers.objectWithoutPropertiesLoose(r, [a].map(g));
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.AEA_IDENTITY_CHANGE_BASELINES,
        l,
      );
    }
    async function $(e) {
      var t = P()[N(e)];
      if (t != null) {
        var n = t.identityKey,
          r = t.rowId,
          a = t.sentAddonRowId,
          i = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore(),
          l = [N(e)];
        (r != null &&
          (await i.updateIdentityRangeAfterEncryption("rowId", r, l, n)),
          a != null &&
            (await i.updateIdentityRangeAfterEncryption(
              "sentAddonRowId",
              a,
              l,
              n,
            )));
      }
    }
    function P() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.AEA_IDENTITY_CHANGE_BASELINES,
      )) != null
        ? e
        : {};
    }
    function N(e) {
      return o("WAWebSignalCommonUtils")
        .createSignalAddress(o("WAWebWidFactory").asUserWidOrThrow(e))
        .toString();
    }
    ((l.saveAeaIdentityChangeBaseline = y),
      (l.readAeaStoredAccountAfterIdentityChange = b),
      (l.readAeaIdentityChangeBaselineKey = E),
      (l.restoreAeaIdentityChangeBaseline = k),
      (l.restoreAeaIdentityChangeBaselines = I),
      (l.readAeaIdentityChangeBaseline = D),
      (l.clearAeaIdentityChangeBaseline = x));
  },
  98,
);
