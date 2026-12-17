__d(
  "WAWebGroupRootKeyCandidate",
  [
    "WALogger",
    "WAPromiseQueue",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyDistribution",
    "WAWebGroupRootKeyFeatures",
    "WAWebGroupRootKeyRecoveryTelemetry",
    "WAWebGroupRootKeyRemovalFence",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 0,
      u = 1e3,
      c = new (o("WAPromiseQueue").PromiseQueueMap)();
    function d(e, t) {
      return c.enqueue(e.toString(), t);
    }
    function m(e, t, n) {
      return (
        t === void 0 &&
          (t = function () {
            return !0;
          }),
        n === void 0 &&
          (n = function () {
            return Promise.resolve(!0);
          }),
        c.enqueue(e.toString(), async function () {
          t() &&
            (await n()) &&
            (await o("WAWebGroupRootKeyStore").deleteGroupRootKeyData(e, t));
        })
      );
    }
    function p(e) {
      return c.enqueue(e.toString(), function () {
        return _(e);
      });
    }
    async function _(e) {
      var t = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
      if (t == null) return !1;
      var n = t.pendingKeyId,
        r = t.pendingRootKey,
        a = t.serverKeyId;
      if (n == null || r == null || a == null || a < n) return !1;
      var i = new Uint8Array(r);
      return a === n &&
        (await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
          i,
          t.serverGroupPublicKey,
        ))
        ? g(e, n, i)
        : (await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
            pendingKeyId: null,
            pendingRootKey: null,
          }),
          !1);
    }
    async function f(e, t) {
      var n = t.pendingKeyId,
        r = t.pendingRootKey;
      if (n === s && r != null) return new Uint8Array(r);
      var a = o("WAWebGroupRootKeyTelemetry").startTimer(),
        i;
      try {
        i = o("WAWebGroupRootKeyCrypto").generateRootKey();
      } catch (t) {
        throw (
          o("WAWebGroupRootKeyTelemetry").logKeyOperation(
            e,
            "generation",
            "cryptographic_failure",
            a,
          ),
          t
        );
      }
      return (
        o("WAWebGroupRootKeyTelemetry").logKeyOperation(
          e,
          "generation",
          null,
          a,
        ),
        await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
          pendingKeyId: s,
          pendingRootKey: i.slice().buffer,
        }),
        i
      );
    }
    async function g(t, n, r) {
      var a = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(t),
        i = a != null && a.serverKeyId === n ? a.serverKeyUpdateTime : null,
        l = Date.now();
      return (
        await o("WAWebGroupRootKeyStore").storeCurrentGroupRootKey({
          groupWid: t,
          keyCreatedTs: i != null ? i * u : null,
          keyId: n,
          now: l,
          rootKey: r,
          source: "self_created",
        }),
        await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(t, {
          highestVerifiedKeyId: n,
          pendingKeyId: null,
          pendingRootKey: null,
          pendingFirstShare:
            n === s
              ? { keyId: n, startedAtMs: l, nextAttemptAtMs: l, attempts: 0 }
              : null,
        }),
        (await o(
          "WAWebGroupRootKeyRemovalFence",
        ).purgeGroupRootKeyDataIfRemoved(t))
          ? !1
          : (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] activated key ",
                  " it published in ",
                  "",
                ])),
              n,
              t.toLogString(),
            ),
            o("WAWebGroupRootKeyFeatures").notifyCurrentRootKeyAvailable(t),
            o("WAWebGroupRootKeyRecoveryTelemetry").closeRootKeyRecoveryEpisode(
              t,
              n,
            ),
            n === s
              ? o("WAWebGroupRootKeyDistribution").retryPublishedFirstShare(t)
              : o("WAWebGroupRootKeyDistribution").distributeCurrentRootKey(t),
            !0)
      );
    }
    ((l.FIRST_KEY_ID = s),
      (l.runGroupRootKeyWrite = d),
      (l.deleteGroupRootKeyDataAfterAdoptions = m),
      (l.adoptPublishedCandidate = p),
      (l.getOrCreateFirstKeyCandidate = f));
  },
  98,
);
