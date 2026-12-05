__d(
  "EBAPIMinosVerifySingleEpoch",
  [
    "EBMinosErrors",
    "EBMinosLogger",
    "EBMinosWasmVerifySingleEpoch",
    "WACryptoUtils",
    "WmiErrorReport",
    "getSafeQplErrorMessage",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["epochHead"];
    function u(e) {
      return d(e, null);
    }
    function c(e) {
      var t = e.epochHead,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return d(n, t);
    }
    async function d(t, n) {
      o("EBMinosLogger").minosLogger.DEV(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "minosVerifySingleEpoch start",
          ])),
      );
      var r = t.qplFlow,
        a = t.minosEpochAnonId,
        i = t.minosMailboxAuthPublicKey,
        l = t.minosMailboxEncryptionPublicKey,
        s = t.minosMailboxSigningPublicKey,
        u = t.userId,
        c = t.selfEpochSignature,
        d = { loggerProject: "wmi_minos", loggerSubject: u };
      try {
        var m = {
          epochNumber: a,
          mailboxAuthPk: i,
          mailboxEncryptionPk: l,
          mailboxSigningPk: s,
          previousEpochHead:
            t.previousEpochHead == null ? void 0 : t.previousEpochHead,
          userFbid: u,
        };
        r.addPoint("verify_single_epoch_start");
        var p = await o("EBMinosWasmVerifySingleEpoch").verifySingleEpoch({
          epochPublicData: m,
          signature: c,
        });
        if ((r.addPoint("verify_single_epoch_end"), p.success)) {
          var _ = p.value,
            f = _.epochHead,
            g = _.valid;
          return g &&
            n != null &&
            (f == null || !o("WACryptoUtils").arrayBuffersEqual(f, n))
            ? (o("WmiErrorReport").reportWmiError(
                o("EBMinosErrors").EBMinosErrors.error(
                  "epoch_verification_failed",
                  "epoch head does not match its signed epoch",
                ),
                d,
              ),
              r.endFailWithError("epoch-head-mismatch"),
              !1)
            : (g ||
                o("WmiErrorReport").reportWmiError(
                  o("EBMinosErrors").EBMinosErrors.error(
                    "epoch_verification_failed",
                    "epoch self-signature does not verify",
                  ),
                  d,
                ),
              r.endSuccess(),
              g);
        }
        return (
          o("WmiErrorReport").reportWmiError(
            o("EBMinosErrors").EBMinosErrors.error(
              "epoch_verify_call_failed",
              "the WASM epoch verify call failed: %s",
              p.error,
            ),
            d,
          ),
          r.endFailWithError("invalid-result", p.error),
          !1
        );
      } catch (e) {
        return (
          o("WmiErrorReport").reportWmiError(
            o("EBMinosErrors").EBMinosErrors.classify(
              e,
              "verify_single_epoch",
              "epoch_verify_call_failed",
            ),
            d,
          ),
          r.endFailWithError(
            "runtime-error",
            o("getSafeQplErrorMessage").getSafeQPLErrorMessage(e),
          ),
          !1
        );
      }
    }
    ((l.minosVerifySingleEpoch = u),
      (l.minosVerifySingleEpochWithEpochHead = c));
  },
  98,
);
