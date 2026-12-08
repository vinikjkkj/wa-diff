__d(
  "WAWebLabyrinthCompanionRegistration",
  [
    "WABase64",
    "WAResultOrError",
    "WAWebAddLabyrinthPeerDeviceJob",
    "WAWebCryptoCurve25519CalculateSignature",
    "WAWebFetchLabyrinthEpochChainJob",
    "WAWebLabyrinthCanonicalUserFbid",
    "WAWebLabyrinthDebugDeviceStateStore",
    "WAWebLabyrinthDebugHasBackup",
    "WAWebLabyrinthEnrollmentGQLFields",
    "WAWebLabyrinthLocalIdentity",
    "WAWebLabyrinthOpaqueTypes",
    "WAWebLabyrinthReportedHistoryStart",
    "WAWebLabyrinthWasmPrepareAddPeerDevice",
    "WAWebSignalStoreApi",
    "err",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("7031");
    }
    async function s(e) {
      var t = await d(e);
      if (!t.success) return t;
      var n = await m(t.value);
      if (!n.success) return n;
      var r = n.value;
      if (!o("WAWebLabyrinthLocalIdentity").isCurrentLabyrinthIdentity(t.value))
        return o("WAResultOrError").makeError({
          kind: "local-account-changed-after-registration",
          registeredDevice: r,
        });
      var a = await o(
        "WAWebLabyrinthDebugDeviceStateStore",
      ).saveLabyrinthDebugBackup(_(t.value, r));
      return a.success
        ? (await o(
            "WAWebLabyrinthReportedHistoryStart",
          ).keepLabyrinthReportedHistoryStartFromPairing(
            t.value.reportedHistoryStartSec,
          ),
          o("WAResultOrError").makeResult(r))
        : o("WAResultOrError").makeError({
            error: a.error,
            kind: "persist-device-state-error",
            registeredDevice: r,
          });
    }
    async function u(e) {
      var t,
        n = o("WAWebLabyrinthLocalIdentity").getLabyrinthCompanionIdentity();
      if (!n.success) return n;
      var r = await o("WAWebLabyrinthDebugDeviceStateStore").loadOwnedState(
        o("WAWebLabyrinthDebugHasBackup").hasBackup,
      );
      if (!r.success)
        return o("WAResultOrError").makeError({
          error: r.error,
          kind: "load-device-state-error",
        });
      if (r.value === !0)
        return o("WAResultOrError").makeError({ kind: "already-registered" });
      var a = await c();
      if (!a.success) return a;
      if (e != null && e())
        return o("WAResultOrError").makeError({ kind: "join-window-expired" });
      var i = o(
          "WAWebLabyrinthCanonicalUserFbid",
        ).getMaybeWaCanonicalUserFbid(),
        l = await o(
          "WAWebFetchLabyrinthEpochChainJob",
        ).fetchLabyrinthEpochChain({ includeViewerId: i == null });
      if (!l.success)
        return o("WAResultOrError").makeError({
          error: l.error,
          kind: "fetch-epoch-chain-error",
        });
      var s = l.value.activeEpochId;
      if (s == null)
        return o("WAResultOrError").makeError({ kind: "no-active-epoch" });
      var u =
        (t = i != null ? i : l.value.viewerId) != null
          ? t
          : o("WAWebLabyrinthCanonicalUserFbid").getMaybeWaCanonicalUserFbid();
      return u == null
        ? o("WAResultOrError").makeError({
            kind: "missing-wa-canonical-user-fbid",
          })
        : o("WAResultOrError").makeResult({
            activeEpochId: s,
            chain: l.value,
            identityKeyPair: a.value,
            localIdentity: babelHelpers.extends({}, n.value, {
              waCanonicalUserFbid: u,
            }),
          });
    }
    async function c() {
      try {
        var e = await o(
          "WAWebSignalStoreApi",
        ).waSignalStore.getRegistrationInfo();
        return e == null
          ? o("WAResultOrError").makeError({
              error: r("err")("This browser has no WhatsApp identity key"),
              kind: "identity-key-error",
            })
          : o("WAResultOrError").makeResult(e.identityKeyPair);
      } catch (e) {
        return o("WAResultOrError").makeError({
          error: r("getErrorSafe")(e),
          kind: "identity-key-error",
        });
      }
    }
    async function d(e, t) {
      var n = f();
      if (!n.success) return n;
      var a = await u(t);
      if (!a.success) return a;
      var i = a.value,
        l = i.activeEpochId,
        s = i.chain,
        c = i.identityKeyPair,
        d = i.localIdentity,
        m = o("WAWebLabyrinthOpaqueTypes").makeCompanionIdentityPublicKey(
          c.pubKey,
        ),
        p = await o(
          "WAWebLabyrinthWasmPrepareAddPeerDevice",
        ).prepareAddPeerDeviceWasm({
          advSecret: e.advSecret,
          sealedPayload: e.sealedPayload,
          backupId: s.backupId,
          waCanonicalUserFbid: d.waCanonicalUserFbid,
          companionIdentityPublicKey: m,
          activeEpochId: l,
        });
      if (!p.success)
        return o("WAResultOrError").makeError({
          error: p.error,
          kind: "prepare-add-peer-device-error",
        });
      var _;
      try {
        _ = await o(
          "WAWebCryptoCurve25519CalculateSignature",
        ).calculateSignature(c, p.value.identityBindingBlob);
      } catch (e) {
        return o("WAResultOrError").makeError({
          error: r("getErrorSafe")(e),
          kind: "sign-binding-error",
        });
      }
      return o("WAResultOrError").makeResult({
        activeEpochId: l,
        bindingSigByLabyrinthDevice: p.value.bindingSigByLabyrinthDevice,
        bindingSigByWaIdentity: o(
          "WAWebLabyrinthOpaqueTypes",
        ).makeBindingSigByWaIdentity(_),
        enrollment: p.value.enrollment,
        identityPublicKey: m,
        localDeviceId: d.localDeviceId,
        localState: p.value.localState,
        ownerAccountId: d.ownerAccountId,
        reportedHistoryStartSec: p.value.reportedHistoryStartSec,
        serverDataId: p.value.serverDataId,
      });
    }
    async function m(e, t) {
      var n = f();
      if (!n.success) return n;
      if (!o("WAWebLabyrinthLocalIdentity").isCurrentLabyrinthIdentity(e))
        return o("WAResultOrError").makeError({
          kind: "local-account-changed",
        });
      var r = await o("WAWebAddLabyrinthPeerDeviceJob").addLabyrinthPeerDevice(
        babelHelpers.extends(
          {},
          o("WAWebLabyrinthEnrollmentGQLFields").enrollmentToGQLFields({
            activeEpochId: e.activeEpochId,
            enrollment: e.enrollment,
            localDeviceId: e.localDeviceId,
          }),
          p(e),
          {
            server_data_id: e.serverDataId,
            wa_identity_public_key: o("WABase64").encodeB64(
              e.identityPublicKey,
            ),
          },
        ),
        t,
      );
      if (!r.success)
        return o("WAResultOrError").makeError({
          error: r.error,
          kind: "add-peer-device-error",
        });
      var a = r.value;
      return o("WAWebLabyrinthLocalIdentity").getLabyrinthIdentityStatus(e) ===
        "changed"
        ? o("WAResultOrError").makeError({
            kind: "local-account-changed-after-registration",
            registeredDevice: a,
          })
        : o("WAResultOrError").makeResult(a);
    }
    function p(e) {
      var t = e.bindingSigByLabyrinthDevice,
        n = e.bindingSigByWaIdentity,
        r = e.bindingSignature;
      return n != null && t != null
        ? {
            binding_sig_by_labyrinth_device: o("WABase64").encodeB64(t),
            binding_sig_by_wa_identity: o("WABase64").encodeB64(n),
          }
        : r == null
          ? {}
          : { wa_identity_key_signature: o("WABase64").encodeB64(r) };
    }
    function _(e, t) {
      var n = e.localDeviceId,
        r = e.localState;
      return {
        activeEpoch: r.currentEpoch,
        backupId: t.backupId,
        device: {
          ebDeviceId: t.ebDeviceId,
          epochStorageAuthPrivateKey: null,
          epochStoragePrivateKey: r.epochStoragePrivateKey,
          localDeviceId: n,
          mailboxRootSalt: r.mailboxRootSalt,
          orfClientState: r.orfClientState,
        },
        virtualDevice: null,
        waLabyrinthAccountId: null,
      };
    }
    function f() {
      return e()
        ? o("WAResultOrError").makeResult(void 0)
        : o("WAResultOrError").makeError({ kind: "onboarding-disabled" });
    }
    ((l.isLabyrinthCompanionOnboardingEnabled = e),
      (l.registerLabyrinthCompanion = s),
      (l.prepareLabyrinthCompanion = d),
      (l.enrolLabyrinthCompanion = m),
      (l.labyrinthCompanionBackup = _));
  },
  98,
);
