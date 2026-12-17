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
        var a = o("WAWebAeaOfflineResumeTiming").startAeaOfflineTimer(
          n,
          "identityBaseline",
        );
        try {
          var i,
            l = await v(t),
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
              .getIdentityWithRowId(w(t)),
            _ = M();
          (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
            o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
              .AEA_IDENTITY_CHANGE_BASELINES,
            babelHelpers.extends(
              {},
              _,
              ((i = {}),
              (i[w(t)] = {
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
    var C = new WeakMap(),
      b = new WeakMap();
    async function v(e, t) {
      var n = await o("WAWebAeaAccountStateStore").readAeaStoredAccount(e),
        r = x(e);
      return r == null
        ? { stored: n, baseline: null }
        : R(t, n, r)
          ? (await L(e, r))
            ? { stored: r, baseline: null }
            : (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] identity change baseline account=",
                    " action=cache_restore_fallback",
                  ])),
                e.toLogString(),
              ),
              v(e))
          : S(e, n, r);
    }
    async function S(e, t, n) {
      var a = t.identityKey;
      if (a == null) return { stored: t, baseline: n };
      var i = w(e),
        l = a === n.identityKey,
        s = l && t.rawAccountState == null;
      try {
        var u = "superseded";
        if (s) {
          var m = await o(
              "WAWebAeaAccountStateStore",
            ).compareAndSetAeaAccountState(e, a, null, n.accountState),
            p = m.applied;
          u = p ? "restored" : "superseded";
        }
        return (
          l && (await N(i, n)),
          o("WAWebAeaSignalSaveOds").incrAeaFullSignalSaveOds(
            "baseline_restore",
          ),
          await o("WAWebSignalProtocolStore")
            .getPersistSignalProtocolStore()
            .flushBufferToDiskIfNotMemOnlyMode(),
          await P(i, n),
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[aea] identity change baseline account=",
                " action=",
                " state=",
                "",
              ])),
            e.toLogString(),
            u,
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
              String(s),
            )
            .catching(r("getErrorSafe")(a))
            .sendLogs("aea-identity-change-baseline-fail"),
          { stored: t, baseline: s ? n : null }
        );
      }
    }
    function R(e, t, n) {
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
    async function L(e, t) {
      var n = w(e),
        a = M()[n];
      if (
        a == null ||
        a.identityKey !== t.identityKey ||
        a.accountState !== t.rawAccountState
      )
        return !1;
      var i = function () {
        return M()[n] === a;
      };
      try {
        var l = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore(),
          s = b.get(a);
        if (s != null && (await l.getIdentityWithRowId(n)) === s)
          return i() && l.isPersistingIdentityMetadata();
        if (!(await E(n, a))) return !1;
        var u = {
          identityKey: a.identityKey,
          accountEncryptionState: a.accountState,
        };
        (a.rowId != null && (u.rowId = a.rowId),
          a.sentAddonRowId != null && (u.sentAddonRowId = a.sentAddonRowId));
        var c = await l.restoreRetainedIdentityMetadataInCache(n, u, i);
        return c == null || !i()
          ? !1
          : (b.set(a, c),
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
    async function E(e, t) {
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
    function k(e) {
      var t;
      return o("WAWebSignalCommonUtils").createSignalAddress(e).toString() ===
        w(e)
        ? (t = M()[w(e)]) == null
          ? void 0
          : t.identityKey
        : null;
    }
    function I(e) {
      return D(w(e));
    }
    async function T() {
      await Promise.all(Object.keys(M()).map(D));
    }
    async function D(e) {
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
        var n = M(),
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
        await v(t);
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
    function x(e) {
      var t = M()[w(e)];
      if (t == null) return null;
      var n = o("WAWebAeaAccountState").AeaAccountState.cast(t.accountState);
      if (n == null) return null;
      var r = {
        identityKey: t.identityKey,
        accountState: n,
        rawAccountState: t.accountState,
      };
      return (C.set(r, t), r);
    }
    async function $(e, t, n, r, a) {
      var i = w(e),
        l = C.get(n);
      if (!(l == null || M()[i] !== l)) {
        if (l.identityKey === t) {
          await N(i, n);
          var s = a || l.rowId != null || l.sentAddonRowId != null;
          (o("WAWebAeaSignalSaveOds").incrAeaFullSignalSaveOds(
            "baseline_clear",
            o("WAWebAeaSignalSaveOds").getAeaBaselineClearCause(r, s),
          ),
            await o("WAWebSignalProtocolStore")
              .getPersistSignalProtocolStore()
              .flushBufferToDiskIfNotMemOnlyMode());
        }
        await P(i, n);
      }
    }
    async function P(e, t) {
      var n = M(),
        r = n[e],
        a = babelHelpers.objectWithoutPropertiesLoose(n, [e].map(g));
      r != null &&
        r === C.get(t) &&
        (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
          o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
            .AEA_IDENTITY_CHANGE_BASELINES,
          a,
        ));
    }
    async function N(e, t) {
      var n = C.get(t);
      if (!(n == null || M()[e] !== n)) {
        var r = n.identityKey,
          a = n.rowId,
          i = n.sentAddonRowId,
          l = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore(),
          s = [e];
        (a != null &&
          (await l.updateIdentityRangeAfterEncryption("rowId", a, s, r)),
          i != null &&
            (await l.updateIdentityRangeAfterEncryption(
              "sentAddonRowId",
              i,
              s,
              r,
            )));
      }
    }
    function M() {
      var e;
      return (e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS.AEA_IDENTITY_CHANGE_BASELINES,
      )) != null
        ? e
        : {};
    }
    function w(e) {
      return o("WAWebSignalCommonUtils")
        .createSignalAddress(o("WAWebWidFactory").asUserWidOrThrow(e))
        .toString();
    }
    ((l.saveAeaIdentityChangeBaseline = y),
      (l.readAeaStoredAccountAfterIdentityChange = v),
      (l.readAeaIdentityChangeBaselineKey = k),
      (l.restoreAeaIdentityChangeBaseline = I),
      (l.restoreAeaIdentityChangeBaselines = T),
      (l.readAeaIdentityChangeBaseline = x),
      (l.clearAeaIdentityChangeBaseline = $));
  },
  98,
);
