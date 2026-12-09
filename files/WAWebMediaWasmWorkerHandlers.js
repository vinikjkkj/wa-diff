__d(
  "WAWebMediaWasmWorkerHandlers",
  [
    "HandleTranscodeToMp4Request",
    "VideoTranscodeToMp4",
    "VideoTranscodeUtils",
    "WACryptoHmac",
    "WACryptoSha256",
    "WAErrorMessage",
    "WAMediaWasmWorkerMainThreadBridge",
    "WAMediaWasmWorkerQplProxy",
    "WAResultOrError",
    "WAWebNoop",
    "WorkerMessagePort",
    "WorkerSelf",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = new (o("WorkerMessagePort").WorkerSyncedMessagePort)(self, e);
      ((self.onerror = function (t) {
        var r = "Uncaught error in " + e + ": " + t.toString();
        s(n, "error", r);
      }),
        o("WorkerSelf").init(n),
        o("WAMediaWasmWorkerMainThreadBridge").initBridgePort(n),
        n.addMessageListener("calculateFilehashRequest", function (e) {
          return f(n, e);
        }),
        n.addMessageListener("calculateHmacSha256Request", function (e) {
          return g(n, e);
        }),
        n.addMessageListener("transcodeToMp4Request", function (e) {
          return h(n, t, e);
        }),
        n.addMessageListener("mediaOperationRequest", function (e) {
          return y(n, t, e);
        }),
        n.addMessageListener("prewarm", function (e) {
          return C(n, t, e);
        }),
        n.addMessageListener("kaleidoscopeClassifyRequest", function (e) {
          return b(n, t, e);
        }),
        n.addMessageListener("kaleidoscopeProvenanceRequest", function (e) {
          return v(n, t, e);
        }),
        n.addMessageListener(
          "kaleidoscopeProvenanceWriteRequest",
          function (e) {
            return R(n, t, e);
          },
        ));
    }
    async function s(e, t, n) {
      var r = await e.fullyConnected;
      r.postMessage({ type: "log", logType: t, message: n });
    }
    async function u(e, t) {
      var n = t.buffer,
        r = t.output,
        o = t.requestId,
        a = await e.fullyConnected;
      a.postMessage(
        {
          type: "calculateFilehashResponse",
          output: r,
          transferredBuffer: n,
          requestId: o,
        },
        [n],
      );
    }
    async function c(e, t) {
      var n = t.buffer,
        r = t.keyBuffer,
        o = t.output,
        a = t.requestId,
        i = await e.fullyConnected;
      i.postMessage(
        {
          type: "calculateHmacSha256Response",
          output: o,
          transferredKeyBuffer: r,
          transferredBuffer: n,
          requestId: a,
        },
        [r, n],
      );
    }
    async function d(e, t) {
      var n = t.output,
        r = t.requestId,
        o = await e.fullyConnected;
      o.postMessage(
        { output: n, requestId: r, type: "transcodeToMp4Response" },
        n.success ? [n.value] : void 0,
      );
    }
    async function m(e, t) {
      var n = t.operation,
        r = t.output,
        o = t.requestId,
        a = await e.fullyConnected;
      a.postMessage(
        {
          type: "mediaOperationResponse",
          operation: n,
          output: r,
          requestId: o,
        },
        r.success ? [r.value] : void 0,
      );
    }
    async function p(e, t) {
      var n = t.input,
        r = t.output,
        o = t.requestId,
        a = await e.fullyConnected;
      a.postMessage(
        {
          type: "kaleidoscopeClassifyResponse",
          output: r,
          transferredBuffer: n,
          requestId: o,
        },
        [n],
      );
    }
    async function _(e, t) {
      var n = t.engineErrorCode,
        r = t.input,
        o = t.mediaFormat,
        a = t.provenance,
        i = t.requestId,
        l = t.systemProvenance,
        s = await e.fullyConnected;
      s.postMessage(
        {
          type: "kaleidoscopeProvenanceResponse",
          provenance: a,
          engineErrorCode: n,
          mediaFormat: o,
          systemProvenance: l,
          transferredBuffer: r,
          requestId: i,
        },
        [r],
      );
    }
    function f(e, t) {
      return Promise.resolve()
        .then(async function () {
          var n = await o("WACryptoSha256").sha256Base64(t.buffer);
          return u(e, {
            output: o("WAResultOrError").makeResult(n),
            buffer: t.buffer,
            requestId: t.requestId,
          });
        })
        .catch(function (n) {
          var r =
            "calculateFilehash has runtime-error " +
            o("WAErrorMessage").maybeGetMessageFromError(n);
          return u(e, {
            output: o("WAResultOrError").makeError({
              errorMessage: r,
              errorType: "runtime-error",
            }),
            buffer: t.buffer,
            requestId: t.requestId,
          });
        });
    }
    function g(e, t) {
      return Promise.resolve()
        .then(async function () {
          var n = await o("WACryptoHmac").hmacSha256(
            t.keyBuffer,
            t.buffer,
            t.length,
          );
          return c(e, {
            output: o("WAResultOrError").makeResult(n),
            keyBuffer: t.keyBuffer,
            buffer: t.buffer,
            requestId: t.requestId,
          });
        })
        .catch(function (n) {
          var r =
            "calculateHmacSha256 has runtime-error " +
            o("WAErrorMessage").maybeGetMessageFromError(n);
          return c(e, {
            output: o("WAResultOrError").makeError({
              errorMessage: r,
              errorType: "runtime-error",
            }),
            keyBuffer: t.keyBuffer,
            buffer: t.buffer,
            requestId: t.requestId,
          });
        });
    }
    function h(e, t, n) {
      var r = n.input,
        a = n.mimeType,
        i = n.qplData,
        l = n.supportsHevc,
        s = o("WAMediaWasmWorkerQplProxy").continueQplMediaWasmWorkeQplFlow(
          i.event,
          i.instanceKey,
        );
      return Promise.resolve()
        .then(async function () {
          var i = await o(
            "HandleTranscodeToMp4Request",
          ).handleTranscodeToMp4Request({
            input: r,
            runMp4RepairMux: t.mp4RepairMux,
            transcodeToMp4Module: {
              getOptionalMetadata: o("VideoTranscodeToMp4").getOptionalMetadata,
              transcode: o("VideoTranscodeToMp4").transcode,
            },
            qplFlow: s,
            mimeType: a,
            supportsHevc: l,
          });
          return (
            o("VideoTranscodeUtils").annotateTranscodeReponse({
              maybeTranscodeResponse: i.success
                ? i.value.transcodeResponse
                : i.error.transcodeResponse,
              eventFlow: s,
            }),
            d(e, {
              output: i.success
                ? o("WAResultOrError").makeResult(i.value.buffer)
                : o("WAResultOrError").makeError(i.error.error),
              requestId: n.requestId,
            })
          );
        })
        .catch(function (t) {
          return (
            s.addPoint("handle_transcode_runtime_error"),
            d(e, {
              output: o("WAResultOrError").makeError({
                errorType: "runtime-error",
                errorMessage:
                  "operation: transcodeToMp4 has runtime-error " +
                  o("WAErrorMessage").maybeGetMessageFromError(t),
              }),
              requestId: n.requestId,
            })
          );
        });
    }
    function y(e, t, n) {
      return Promise.resolve()
        .then(async function () {
          var r = n.input,
            a = n.operation,
            i = n.requestId,
            l = await t.mp4RepairMux(r);
          if (l.success === !1) {
            s(e, "error", l.error);
            var u = o("WAResultOrError").makeError({
              errorType: l.error,
              errorMessage: "mp4RepairMux failed",
            });
            return m(e, { output: u, operation: a, requestId: i });
          }
          var c = o("WAResultOrError").makeResult(l.value);
          return m(e, { output: c, operation: a, requestId: i });
        })
        .catch(function (t) {
          var r =
            "operation: " +
            n.operation +
            " has runtime-error " +
            o("WAErrorMessage").maybeGetMessageFromError(t);
          return m(e, {
            output: o("WAResultOrError").makeError({
              errorType: "runtime-error",
              errorMessage: r,
            }),
            operation: n.operation,
            requestId: n.requestId,
          });
        });
    }
    function C(e, t, n) {
      return Promise.resolve()
        .then(async function () {
          switch (n.operation) {
            case "mp4RepairMux":
            case "kaleidoscopeClassify":
              await t.prewarm();
              break;
            default:
              n.operation;
          }
        })
        .catch(function (t) {
          s(
            e,
            "dev",
            "failed to prewarm operation: " +
              n.operation +
              ", error: " +
              r("getErrorSafe")(t).message,
          );
        });
    }
    function b(e, t, n) {
      return Promise.resolve()
        .then(async function () {
          var r = n.allowAv1VideoCodec,
            o = n.claimedTypeValidationEnabled,
            a = n.input,
            i = n.mediaType,
            l = n.rawMimeType,
            s = n.requestId,
            u = n.strictAacAdtsValidationEnabled,
            c = n.strictHeifValidationEnabled,
            d = n.strictJpegScanValidationEnabled,
            m = n.strictMp4ValidationEnabled,
            _ = n.strictOggOpusValidationEnabled,
            f = n.withStreamCheck,
            g = n.zipArchiveCheckEnabled,
            h = await t.classify({
              input: a,
              mediaType: i,
              rawMimeType: l,
              strictValidation: {
                strictJpegScanValidationEnabled: d,
                strictOggOpusValidationEnabled: _,
                strictMp4ValidationEnabled: m,
                zipArchiveCheckEnabled: g,
                allowAv1VideoCodec: r,
                claimedTypeValidationEnabled: o,
                strictAacAdtsValidationEnabled: u,
                strictHeifValidationEnabled: c,
                withStreamCheck: f,
              },
            });
          return p(e, { output: h, input: a, requestId: s });
        })
        .catch(function (t) {
          return (
            s(
              e,
              "error",
              "kaleidoscopeClassify has runtime-error " +
                o("WAErrorMessage").maybeGetMessageFromError(t),
            ),
            p(e, {
              output: o("WAResultOrError").makeError("wasm-runtime-error"),
              input: n.input,
              requestId: n.requestId,
            })
          );
        });
    }
    function v(e, t, n) {
      return Promise.resolve()
        .then(async function () {
          var r = n.allowlists,
            a = n.hints,
            i = n.input,
            l = n.logProvenanceDetails,
            s = n.qplData,
            u = n.requestId,
            c =
              s != null
                ? o(
                    "WAMediaWasmWorkerQplProxy",
                  ).continueQplMediaWasmWorkeQplFlow(s.event, s.instanceKey)
                : null,
            d = await t.detectAiProvenance({
              allowlists: r,
              hints: a,
              input: i,
              logProvenanceDetails: l,
              qpl: c,
            });
          return _(e, {
            provenance: d.provenance,
            engineErrorCode: d.engineErrorCode,
            mediaFormat: d.mediaFormat,
            systemProvenance: d.systemProvenance,
            input: i,
            requestId: u,
          });
        })
        .catch(function (t) {
          return (
            n.logProvenanceDetails &&
              s(
                e,
                "error",
                "kaleidoscopeProvenance has runtime-error " +
                  o("WAErrorMessage").maybeGetMessageFromError(t),
              ),
            _(e, { provenance: null, input: n.input, requestId: n.requestId })
          );
        });
    }
    async function S(e, t) {
      var n = t.output,
        r = t.requestId,
        o = await e.fullyConnected;
      o.postMessage(
        {
          type: "kaleidoscopeProvenanceWriteResponse",
          output: n,
          requestId: r,
        },
        n.success ? [n.value] : [],
      );
    }
    function R(e, t, n) {
      return Promise.resolve()
        .then(async function () {
          var r = n.fields,
            o = n.hints,
            a = n.input,
            i = n.logProvenanceDetails,
            l = n.requestId,
            s = await t.writeProvenance({
              fields: r,
              hints: o,
              input: a,
              logProvenanceDetails: i,
            });
          return S(e, { output: s, requestId: l });
        })
        .catch(function (t) {
          return (
            n.logProvenanceDetails &&
              s(
                e,
                "error",
                "kaleidoscopeProvenanceWrite has runtime-error " +
                  o("WAErrorMessage").maybeGetMessageFromError(t),
              ),
            S(e, {
              output: o("WAResultOrError").makeError("internal-error"),
              requestId: n.requestId,
            })
          );
        })
        .catch(r("WAWebNoop"));
    }
    l.startMediaWasmWorker = e;
  },
  98,
);
