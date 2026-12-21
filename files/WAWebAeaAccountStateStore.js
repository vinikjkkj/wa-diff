__d(
  "WAWebAeaAccountStateStore",
  [
    "WAByteArray",
    "WAWebAeaAccountState",
    "WAWebCryptoCurve25519",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .getIdentityWithRowId(
          o("WAWebSignalCommonUtils").createSignalAddress(
            o("WAWebWidFactory").asUserWidOrThrow(e),
          ),
        );
      return u(t);
    }
    async function s(e, t) {
      var n = await o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .bulkGetIdentityWithRowId(
          e.map(function (e) {
            return o("WAWebSignalCommonUtils").createSignalAddress(
              o("WAWebWidFactory").asUserWidOrThrow(e),
            );
          }),
          t,
        );
      return n.map(u);
    }
    function u(e) {
      return {
        identityKey: e == null ? void 0 : e.identityKey,
        accountState: _(e == null ? void 0 : e.accountEncryptionState),
        rawAccountState: e == null ? void 0 : e.accountEncryptionState,
      };
    }
    function c(e, t, n, r) {
      return o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .compareAndSetAccountEncryptionState(
          o("WAWebSignalCommonUtils").createSignalAddress(
            o("WAWebWidFactory").asUserWidOrThrow(e),
          ),
          t,
          n,
          String(r),
        );
    }
    async function d(e, t) {
      var n = await o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .recordAccountStateWithoutSessionWrite(
          o("WAWebSignalCommonUtils").createSignalAddress(e),
          t,
          null,
          String(o("WAWebAeaAccountState").AeaAccountState.E2EE),
          { cacheIfNotStored: !1 },
        );
      return n === "conflict" ? "stale" : n === "cached" ? "not_stored" : n;
    }
    function m(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.joinPendingMissingRow,
        a = r === void 0 ? !1 : r;
      return o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .recordAccountStatesWithoutSessionWrite(
          e.map(function (e) {
            return {
              identifier: o("WAWebSignalCommonUtils")
                .createSignalAddress(e.user)
                .toString(),
              identityKey: e.identityKey,
              expectedState: e.expectedRawAccountState,
              nextState: String(e.accountState),
            };
          }),
          { cacheIfNotStored: !0, joinPendingMissingRow: a },
        );
    }
    function p(e) {
      return o("WAWebSignalCommonUtils").bufferToStr(
        o("WAWebCryptoCurve25519").toSignalCurvePubKey(
          o("WAByteArray").uint8ArrayToBuffer(e),
        ),
      );
    }
    function _(e) {
      var t;
      return e == null
        ? o("WAWebAeaAccountState").AeaAccountState.NOT_SET
        : (t = o("WAWebAeaAccountState").AeaAccountState.cast(e)) != null
          ? t
          : o("WAWebAeaAccountState").AeaAccountState.NOT_SET;
    }
    ((l.readAeaStoredAccount = e),
      (l.readAeaStoredAccounts = s),
      (l.compareAndSetAeaAccountState = c),
      (l.persistFirstE2eeAeaAccountState = d),
      (l.recordAeaAccountStates = m),
      (l.toAeaIdentityKey = p));
  },
  98,
);
