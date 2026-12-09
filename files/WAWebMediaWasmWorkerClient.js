__d(
  "WAWebMediaWasmWorkerClient",
  [
    "FBLogger",
    "QPLUserFlow",
    "WAByteArray",
    "WACustomError",
    "WAPromiseTimeout",
    "WAResultOrError",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebCallsOnlyGating",
    "WAWebMediaWasmComponentWorkerResource",
    "WAWebMediaWasmWorkerResource",
    "WAWebNoop",
    "WorkerBundleResource",
    "WorkerMessagePort",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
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
      M,
      w,
      A = function () {
        return r("FBLogger")("media_platform").tags([
          "WAWebMediaWasmWorkerClient",
        ]);
      },
      F = {
        resource: r("WAWebMediaWasmWorkerResource"),
        endpointName: "WAWebMediaWasmWorker",
      },
      O = {
        resource: r("WAWebMediaWasmComponentWorkerResource"),
        endpointName: "WAWebMediaWasmComponentWorker",
      },
      B = F,
      W = o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled() ? null : Y(B),
      q = new Map(),
      U = new Set(),
      V = new Set();
    o("WAWebABPropsCache")
      .waitForABPropConfigsReady()
      .then(function () {
        o("WAWebABProps").getABPropConfigValue("ks_web_component_enabled") &&
          G();
      })
      .catch(function (t) {
        A().WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "component worker switch failed: ",
              "",
            ])),
          r("getErrorSafe")(t).message,
        );
      });
    function H() {
      return (W == null && (W = Y(B)), W);
    }
    function G() {
      B = O;
      var e = W;
      e != null && ((W = Y(B)), V.forEach(de), U.add(e), K(e));
    }
    function z(e) {
      var t;
      q.set(e, ((t = q.get(e)) != null ? t : 0) + 1);
    }
    function j(e) {
      var t,
        n = ((t = q.get(e)) != null ? t : 1) - 1;
      if (n > 0) {
        q.set(e, n);
        return;
      }
      (q.delete(e), K(e));
    }
    function K(e) {
      U.has(e) && !q.has(e) && (U.delete(e), e.close());
    }
    var Q = 3e4,
      X = 1e4;
    function Y(e) {
      var t = e.endpointName,
        n = e.resource,
        r = o("WorkerBundleResource").createDedicatedWebWorker(n),
        a = new (o("WorkerMessagePort").WorkerSyncedMessagePort)(r, t);
      return (
        a.addMessageListener("log", function (e) {
          var t = e.logType,
            n = e.message;
          switch (t) {
            case "dev":
              A().DEBUG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "from worker: ",
                    "",
                  ])),
                n,
              );
              break;
            case "error":
              A().MUSTFIX(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "worker error: ",
                    "",
                  ])),
                n,
              );
              break;
            default:
          }
        }),
        a.addMessageListener("qpl", function (e) {
          J(e);
        }),
        a
      );
    }
    function J(e) {
      var t = e.action,
        n = e.event;
      switch (t.type) {
        case "point": {
          r("QPLUserFlow").addPoint(n, t.pointName, {
            instanceKey: t.instanceKey,
          });
          break;
        }
        case "annotations": {
          r("QPLUserFlow").addAnnotations(n, t.annotations, {
            instanceKey: t.instanceKey,
          });
          break;
        }
        default:
          A().MUSTFIX(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "Unknown QPL action type from worker: ",
                "",
              ])),
            t.type,
          );
      }
    }
    async function Z(e, t) {
      e == null || e.addPoint("get_connected_worker_port_start");
      var n = H();
      z(n);
      try {
        var r = await ee(n, e);
        return r.success
          ? o("WAResultOrError").makeResult(await t(r.value))
          : r;
      } finally {
        j(n);
      }
    }
    function ee(e, t) {
      return o("WAPromiseTimeout")
        .promiseTimeout(e.fullyConnected, Q)
        .then(function (e) {
          return (
            t == null || t.addPoint("get_connected_worker_port_end"),
            o("WAResultOrError").makeResult(e)
          );
        })
        .catch(function (e) {
          return (
            t == null ||
              t.addPoint("get_connected_worker_port_fail", {
                string: {
                  workerPortFailure:
                    e instanceof o("WACustomError").TimeoutError
                      ? "timeout"
                      : "runtime-error",
                },
              }),
            e instanceof o("WACustomError").TimeoutError
              ? o("WAResultOrError").makeError("worker-connection-timeout")
              : (A().MUSTFIX(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "worker-connection-runtime-error: ",
                      "",
                    ])),
                  r("getErrorSafe")(e).message,
                ),
                o("WAResultOrError").makeError(
                  "worker-connection-runtime-error",
                ))
          );
        });
    }
    var te = 0;
    function ne() {
      return ++te;
    }
    async function re(e) {
      var t = ne();
      A().INFO(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "calculateFilehashInWorker[",
            "]: sending ",
            "MB to worker",
          ])),
        t,
        Math.floor(e.byteLength / (1024 * 1024)),
      );
      var n = await Z(null, function (n) {
        var r = n.onMessageOnce("calculateFilehashResponse", function (e) {
          return e.requestId === t;
        });
        return (
          n.postMessage(
            { buffer: e, requestId: t, type: "calculateFilehashRequest" },
            [e],
          ),
          r
        );
      });
      if (!n.success)
        return {
          transferredBuffer: e,
          result: o("WAResultOrError").makeError(n.error),
        };
      var r = n.value,
        a = r.output,
        i = r.transferredBuffer;
      return a.success
        ? (A().INFO(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "calculateFilehashInWorker[",
                "]: received result from worker",
              ])),
            t,
          ),
          {
            transferredBuffer: i,
            result: o("WAResultOrError").makeResult({ filehash: a.value }),
          })
        : (A().MUSTFIX(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "calculateFilehashInWorker[",
                "]: failed: ",
                "",
              ])),
            t,
            a.error.errorMessage,
          ),
          {
            transferredBuffer: i,
            result: o("WAResultOrError").makeError(a.error.errorType),
          });
    }
    async function oe(e, t, n) {
      var r = ne();
      A().INFO(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose([
            "hmacSha256InWorker[",
            "]: sending ",
            "MB to worker",
          ])),
        r,
        Math.floor(t.byteLength / (1024 * 1024)),
      );
      var a = await Z(null, function (o) {
        var a = o.onMessageOnce("calculateHmacSha256Response", function (e) {
          return e.requestId === r;
        });
        return (
          o.postMessage(
            {
              keyBuffer: e,
              buffer: t,
              length: n,
              requestId: r,
              type: "calculateHmacSha256Request",
            },
            [e, t],
          ),
          a
        );
      });
      if (!a.success)
        return {
          transferredKeyBuffer: e,
          transferredBuffer: t,
          result: o("WAResultOrError").makeError(a.error),
        };
      var i = a.value,
        l = i.output,
        s = i.transferredBuffer,
        u = i.transferredKeyBuffer;
      return l.success
        ? (A().INFO(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "hmacSha256InWorker[",
                "]: received result from worker",
              ])),
            r,
          ),
          {
            transferredKeyBuffer: u,
            transferredBuffer: s,
            result: o("WAResultOrError").makeResult({ hmac: l.value }),
          })
        : (A().MUSTFIX(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "hmacSha256InWorker[",
                "]: failed: ",
                "",
              ])),
            r,
            l.error.errorMessage,
          ),
          {
            transferredKeyBuffer: u,
            transferredBuffer: s,
            result: o("WAResultOrError").makeError(l.error.errorType),
          });
    }
    async function ae(e) {
      var t = e.eventFlow,
        n = e.input,
        r = e.mimeType,
        a = e.supportsHevc;
      A().INFO(
        y ||
          (y = babelHelpers.taggedTemplateLiteralLoose([
            "transcodeToMp4InWorker processing video",
          ])),
      );
      var i = ne();
      A().INFO(
        C ||
          (C = babelHelpers.taggedTemplateLiteralLoose([
            "sending input bytes to worker, requestId: ",
            "",
          ])),
        i,
      );
      var l = await Z(t, function (e) {
        var l = e.onMessageOnce("transcodeToMp4Response", function (e) {
            return e.requestId === i;
          }),
          s = o("WAByteArray").uint8ArrayToBuffer(n),
          u = s ? [s] : void 0;
        return (
          e.postMessage(
            {
              input: s,
              requestId: i,
              mimeType: r,
              supportsHevc: a,
              type: "transcodeToMp4Request",
              qplData: t.flowDetails,
            },
            u,
          ),
          t == null || t.addPoint("sent_request_to_media_worker_start"),
          l
        );
      });
      if (!l.success) return o("WAResultOrError").makeError(l.error);
      var s = l.value.output;
      return (
        A().INFO(
          b ||
            (b = babelHelpers.taggedTemplateLiteralLoose([
              "received output from worker, requestId: ",
              ", success: ",
              "",
            ])),
          i,
          s.success,
        ),
        s.success
          ? (t == null || t.addPoint("sent_request_to_media_worker_end"), s)
          : (t == null || t.addPoint("sent_request_to_media_worker_end"),
            t == null ||
              t.addAnnotations({
                string: { errorMessage: s.error.errorMessage },
              }),
            o("WAResultOrError").makeError(s.error.errorType))
      );
    }
    async function ie(e) {
      var t = e.eventFlow,
        n = e.input;
      A().INFO(
        v ||
          (v = babelHelpers.taggedTemplateLiteralLoose([
            "mp4RepairMuxInWorker processing video",
          ])),
      );
      var r = ne();
      A().INFO(
        S ||
          (S = babelHelpers.taggedTemplateLiteralLoose([
            "sending input bytes to worker, requestId: ",
            "",
          ])),
        r,
      );
      var a = await Z(t, function (e) {
        var a = e.onMessageOnce("mediaOperationResponse", function (e) {
            return e.requestId === r;
          }),
          i = o("WAByteArray").uint8ArrayToBuffer(n),
          l = i ? [i] : void 0;
        return (
          e.postMessage(
            {
              operation: "mp4RepairMux",
              input: i,
              requestId: r,
              type: "mediaOperationRequest",
            },
            l,
          ),
          t == null || t.addPoint("sent_request_to_media_worker_start"),
          a
        );
      });
      if (!a.success) return o("WAResultOrError").makeError(a.error);
      var i = a.value.output;
      return i.success
        ? (A().INFO(
            R ||
              (R = babelHelpers.taggedTemplateLiteralLoose([
                "received output from worker, requestId: ",
                "",
              ])),
            r,
          ),
          t == null || t.addPoint("sent_request_to_media_worker_end"),
          o("WAResultOrError").makeResult(i.value))
        : (A().MUSTFIX(
            L ||
              (L = babelHelpers.taggedTemplateLiteralLoose([
                "requestId: ",
                ", error: ",
                "",
              ])),
            r,
            i.error.errorMessage,
          ),
          t == null || t.addPoint("sent_request_to_media_worker_fail"),
          o("WAResultOrError").makeError(i.error.errorType));
    }
    async function le(e) {
      var t = e.allowAv1VideoCodec,
        n = e.claimedTypeValidationEnabled,
        r = e.eventFlow,
        a = e.input,
        i = e.mediaType,
        l = e.rawMimeType,
        s = e.strictAacAdtsValidationEnabled,
        u = e.strictHeifValidationEnabled,
        c = e.strictJpegScanValidationEnabled,
        d = e.strictMp4ValidationEnabled,
        m = e.strictOggOpusValidationEnabled,
        p = e.withStreamCheck,
        _ = e.zipArchiveCheckEnabled,
        f = ne();
      A().INFO(
        E ||
          (E = babelHelpers.taggedTemplateLiteralLoose([
            "start kaleidoscope classify in worker, requestId: ",
            "",
          ])),
        f,
      );
      var g = await Z(r, function (e) {
        var o = e.onMessageOnce("kaleidoscopeClassifyResponse", function (e) {
          return e.requestId === f;
        });
        return (
          e.postMessage(
            {
              mediaType: i,
              rawMimeType: l,
              strictJpegScanValidationEnabled: c,
              strictOggOpusValidationEnabled: m,
              strictMp4ValidationEnabled: d,
              zipArchiveCheckEnabled: _,
              allowAv1VideoCodec: t,
              claimedTypeValidationEnabled: n,
              strictAacAdtsValidationEnabled: s,
              strictHeifValidationEnabled: u,
              withStreamCheck: p,
              input: a,
              requestId: f,
              type: "kaleidoscopeClassifyRequest",
            },
            [a],
          ),
          r.addPoint("sent_request_to_media_worker_start"),
          o
        );
      });
      if (!g.success)
        return {
          transferredBuffer: a,
          result: o("WAResultOrError").makeError({ errorName: g.error }),
        };
      var h = g.value,
        y = h.output,
        C = h.transferredBuffer;
      return y.success
        ? (A().INFO(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "received output from worker, requestId: ",
                "",
              ])),
            f,
          ),
          r == null || r.addPoint("sent_request_to_media_worker_end"),
          { transferredBuffer: C, result: y })
        : (r.addPoint("sent_request_to_media_worker_fail"),
          {
            transferredBuffer: C,
            result: o("WAResultOrError").makeError({ errorName: y.error }),
          });
    }
    async function se(e) {
      var t = e.allowlists,
        n = e.eventFlow,
        a = e.hints,
        i = e.input,
        l = e.logProvenanceDetails,
        s = ne();
      A().INFO(
        I ||
          (I = babelHelpers.taggedTemplateLiteralLoose([
            "start kaleidoscope provenance detection in worker, requestId: ",
            "",
          ])),
        s,
      );
      var u = await Z(n, async function (e) {
        var u = r("WAWebNoop"),
          c = new Promise(function (t) {
            var n = e.addMessageListener(
              "kaleidoscopeProvenanceResponse",
              function (e) {
                e.requestId === s &&
                  (u(),
                  l &&
                    A().INFO(
                      T ||
                        (T = babelHelpers.taggedTemplateLiteralLoose([
                          "received provenance from worker, requestId: ",
                          ", hasSignal: ",
                          "",
                        ])),
                      s,
                      e.provenance != null,
                    ),
                  t({
                    transferredBuffer: e.transferredBuffer,
                    provenance: e.provenance,
                    engineErrorCode: e.engineErrorCode,
                    systemProvenance: e.systemProvenance,
                  }));
              },
            );
            u = function () {
              e.removeMessageListener("kaleidoscopeProvenanceResponse", n);
            };
          });
        try {
          (n == null || n.addPoint("worker_roundtrip_start"),
            e.postMessage(
              {
                input: i,
                hints: a,
                allowlists: t,
                qplData: n == null ? void 0 : n.flowDetails,
                logProvenanceDetails: l,
                requestId: s,
                type: "kaleidoscopeProvenanceRequest",
              },
              [i],
            ));
          var d = await o("WAPromiseTimeout").promiseTimeout(c, X);
          return (n == null || n.addPoint("worker_roundtrip_end"), d);
        } catch (e) {
          u();
          var m =
            e instanceof o("WACustomError").TimeoutError
              ? "timeout"
              : "post_failed";
          return (
            A().WARN(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "provenance detection failed, requestId: ",
                  ", reason: ",
                  ", error: ",
                  "",
                ])),
              s,
              m,
              r("getErrorSafe")(e).message,
            ),
            n == null ||
              n.addPoint("worker_roundtrip_fail", {
                string: { failure_reason: m },
              }),
            { transferredBuffer: i, provenance: null }
          );
        }
      });
      return u.success
        ? u.value
        : (A().WARN(
            x ||
              (x = babelHelpers.taggedTemplateLiteralLoose([
                "provenance detection failed, requestId: ",
                ", reason: no-worker-port, error: ",
                "",
              ])),
            s,
            u.error,
          ),
          n == null ||
            n.addPoint("worker_roundtrip_fail", {
              string: { failure_reason: "no_worker_port" },
            }),
          { transferredBuffer: i, provenance: null });
    }
    async function ue(e) {
      var t = e.fields,
        n = e.hints,
        a = e.input,
        i = e.logProvenanceDetails,
        l = e.timeoutMs,
        s = l === void 0 ? X : l,
        u = ne();
      i &&
        A().INFO(
          $ ||
            ($ = babelHelpers.taggedTemplateLiteralLoose([
              "start kaleidoscope provenance write in worker, requestId: ",
              "",
            ])),
          u,
        );
      var c = await Z(null, async function (e) {
        var l = r("WAWebNoop"),
          c = new Promise(function (t) {
            var n = e.addMessageListener(
              "kaleidoscopeProvenanceWriteResponse",
              function (e) {
                e.requestId === u && (l(), t(e.output));
              },
            );
            l = function () {
              e.removeMessageListener("kaleidoscopeProvenanceWriteResponse", n);
            };
          });
        try {
          return (
            e.postMessage(
              {
                fields: t,
                hints: n,
                input: a,
                logProvenanceDetails: i,
                requestId: u,
                type: "kaleidoscopeProvenanceWriteRequest",
              },
              [a],
            ),
            await o("WAPromiseTimeout").promiseTimeout(c, s)
          );
        } catch (e) {
          l();
          var d =
            e instanceof o("WACustomError").TimeoutError
              ? "timeout"
              : "post_failed";
          return (
            i &&
              A().WARN(
                P ||
                  (P = babelHelpers.taggedTemplateLiteralLoose([
                    "provenance write failed, requestId: ",
                    ", reason: ",
                    ", error: ",
                    "",
                  ])),
                u,
                d,
                r("getErrorSafe")(e).message,
              ),
            o("WAResultOrError").makeError("worker-error")
          );
        }
      });
      return c.success
        ? c.value
        : (i &&
            A().WARN(
              N ||
                (N = babelHelpers.taggedTemplateLiteralLoose([
                  "provenance write failed, requestId: ",
                  ", reason: no-worker-port, error: ",
                  "",
                ])),
              u,
              c.error,
            ),
          o("WAResultOrError").makeError("worker-error"));
    }
    function ce(e) {
      (A().INFO(
        M ||
          (M = babelHelpers.taggedTemplateLiteralLoose([
            "start prewarming media wasm worker, operation: ",
            "",
          ])),
        e,
      ),
        V.add(e),
        de(e));
    }
    function de(e) {
      o("WAPromiseTimeout")
        .promiseTimeout(H().fullyConnected, Q)
        .then(function (t) {
          t.postMessage({ type: "prewarm", operation: e });
        })
        .catch(function (e) {
          A().WARN(
            w ||
              (w = babelHelpers.taggedTemplateLiteralLoose([
                "prewarm failed: ",
                "",
              ])),
            r("getErrorSafe")(e).message,
          );
        });
    }
    ((l.calculateFilehashInWorker = re),
      (l.hmacSha256InWorker = oe),
      (l.transcodeToMp4InWorker = ae),
      (l.mp4RepairMuxInWorker = ie),
      (l.kaleidoscopeClassifyInWorker = le),
      (l.detectAiProvenanceInWorker = se),
      (l.writeMediaMetadataInWorker = ue),
      (l.prewarmMediaWasmWorker = ce));
  },
  98,
);
