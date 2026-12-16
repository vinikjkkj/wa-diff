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
      var t = await s([e]),
        n = t[0];
      return n;
    }
    async function s(e) {
      var t = await o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .bulkGetIdentityWithRowId(
          e.map(function (e) {
            return o("WAWebSignalCommonUtils").createSignalAddress(
              o("WAWebWidFactory").asUserWidOrThrow(e),
            );
          }),
        );
      return t.map(function (e) {
        return {
          identityKey: e == null ? void 0 : e.identityKey,
          accountState: p(e == null ? void 0 : e.accountEncryptionState),
          rawAccountState: e == null ? void 0 : e.accountEncryptionState,
        };
      });
    }
    function u(e, t, n, r) {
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
    async function c(e, t) {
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
    function d(e, t) {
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
    function m(e) {
      return o("WAWebSignalCommonUtils").bufferToStr(
        o("WAWebCryptoCurve25519").toSignalCurvePubKey(
          o("WAByteArray").uint8ArrayToBuffer(e),
        ),
      );
    }
    function p(e) {
      var t;
      return e == null
        ? o("WAWebAeaAccountState").AeaAccountState.NOT_SET
        : (t = o("WAWebAeaAccountState").AeaAccountState.cast(e)) != null
          ? t
          : o("WAWebAeaAccountState").AeaAccountState.NOT_SET;
    }
    ((l.readAeaStoredAccount = e),
      (l.readAeaStoredAccounts = s),
      (l.compareAndSetAeaAccountState = u),
      (l.persistFirstE2eeAeaAccountState = c),
      (l.recordAeaAccountStates = d),
      (l.toAeaIdentityKey = m));
  },
  98,
);
