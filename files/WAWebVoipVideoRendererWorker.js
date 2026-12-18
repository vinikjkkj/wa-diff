__d(
  "WAWebVoipVideoRendererWorker",
  [
    "WAWebVoipVideoRasterRenderer",
    "WAWebVoipVideoRendererInterface",
    "WAWebVoipVideoRendererLogging",
    "WAWebVoipVideoWebCodecsRenderer",
    "WAWebVoipVideoWebGLRenderer",
    "WAWebVoipVideoWebGPURenderer",
    "WAWebVoipWebCodecsDecoderFallback",
    "WAWebVoipWebCodecsDecoderFallbackWorkerEvent",
    "WAWebVoipWebCodecsFaultInjection",
    "WorkerMessagePort",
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
      b = new (o("WorkerMessagePort").WorkerMessagePort)(
        self,
        "WAWebVoipVideoRendererWorker",
      );
    function v() {
      (o("WAWebVoipVideoRendererLogging").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "voip: VideoRendererWorker init",
          ])),
      ),
        o("WAWebVoipVideoWebCodecsRenderer").setFatalErrorCallback(function () {
          b.postMessage({ type: "decoderFatalError" });
        }),
        b.addMessageListener("registerCanvas", function (e) {
          try {
            L.registerCanvas({
              canvas: e.offscreenCanvas,
              decoderFault: e.decoderFault,
              decoderReleaseReports: e.decoderReleaseReports,
              decoderStallRetryReports: e.decoderStallRetryReports,
              softwareDecoderFallback: e.softwareDecoderFallback,
              generation: e.generation,
              portalMode: e.portalMode,
              rendererId: e.rendererId,
              rendererType: e.rendererType,
            });
          } catch (e) {
            o("WAWebVoipVideoRendererLogging").ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to register canvas: ",
                  "",
                ])),
              e,
            );
          }
        }),
        b.addMessageListener("onVideoFrame", function (e) {
          try {
            L.renderFrame({
              format: e.format,
              frameBuffer: e.frameBuffer,
              height: e.height,
              isKeyFrame: e.isKeyFrame,
              mirror: e.mirror,
              orientation: e.orientation,
              rendererId: e.rendererId,
              timestamp: e.timestamp,
              width: e.width,
            });
          } catch (t) {
            if (
              t instanceof
              o("WAWebVoipVideoWebCodecsRenderer").KeyFrameNeededError
            ) {
              b.postMessage({
                type: "requestKeyFrame",
                rendererId: e.rendererId,
              });
              return;
            }
            o("WAWebVoipVideoRendererLogging").ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to render frame: ",
                  "",
                ])),
              t,
            );
          }
        }),
        b.addMessageListener("onVideoFrameObject", function (e) {
          var t = e.frame,
            n = e.rendererId,
            r = !1;
          try {
            L.renderVideoFrame(n, t, e.orientation, e.mirror);
          } catch (e) {
            ((r = !0),
              o("WAWebVoipVideoRendererLogging").ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: VideoRendererWorker: Failed to render VideoFrame: ",
                    "",
                  ])),
                e,
              ));
          } finally {
            (t.close(),
              b.postMessage({
                type: "videoFrameObjectReleased",
                rendererId: n,
                failed: r,
              }));
          }
        }),
        b.addMessageListener("onCanvasResize", function (e) {
          try {
            L.onCanvasResize({
              height: e.height,
              rendererId: e.rendererId,
              width: e.width,
            });
          } catch (e) {
            o("WAWebVoipVideoRendererLogging").ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to handle canvas resize: ",
                  "",
                ])),
              e,
            );
          }
        }),
        b.addMessageListener("unregisterCanvas", function (e) {
          try {
            L.unregisterCanvas(e.rendererId);
          } catch (e) {
            o("WAWebVoipVideoRendererLogging").ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to unregister canvas: ",
                  "",
                ])),
              e,
            );
          }
        }),
        b.addMessageListener("reset", function (e) {
          try {
            L.reset(e.rendererId, e.generation);
          } catch (e) {
            o("WAWebVoipVideoRendererLogging").ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to reset: ",
                  "",
                ])),
              e,
            );
          }
        }),
        b.addMessageListener("requireKeyframe", function (e) {
          try {
            L.requireKeyframe(e.rendererId);
          } catch (e) {
            o("WAWebVoipVideoRendererLogging").ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to requireKeyframe: ",
                  "",
                ])),
              e,
            );
          }
        }),
        b.addMessageListener("softwareDecoderSwitchFailed", function (e) {
          S(e.rendererId);
        }),
        b.addMessageListener("setCoverFit", function (e) {
          try {
            L.setCoverFit(e.rendererId, e.enabled);
          } catch (e) {
            o("WAWebVoipVideoRendererLogging").ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to set cover fit: ",
                  "",
                ])),
              e,
            );
          }
        }),
        b.addMessageListener("setZoom", function (e) {
          try {
            L.setZoom(e.rendererId, e.zoom);
          } catch (e) {
            o("WAWebVoipVideoRendererLogging").ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to set zoom: ",
                  "",
                ])),
              e,
            );
          }
        }),
        b.addMessageListener("setVideoEnhancement", function (e) {
          try {
            L.setVideoEnhancement(e.rendererId, e.brightness, e.sharpening);
          } catch (e) {
            o("WAWebVoipVideoRendererLogging").ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererWorker: Failed to set video enhancement: ",
                  "",
                ])),
              e,
            );
          }
        }),
        o("WAWebVoipVideoRendererLogging").LOG(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "voip: VideoRendererWorker: Video renderer worker initialized",
            ])),
        ));
    }
    function S(e) {
      try {
        L.onSoftwareDecoderSwitchFailed(e);
      } catch (e) {
        o("WAWebVoipVideoRendererLogging").ERROR(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "voip: VideoRendererWorker: Failed to resume decoder recovery: ",
              "",
            ])),
          e,
        );
      }
    }
    var R = (function () {
        function e() {
          this.$1 = new Map();
        }
        var t = e.prototype;
        return (
          (t.registerCanvas = function (t) {
            var e = this,
              n = t.canvas,
              a = t.decoderFault,
              i = t.decoderReleaseReports,
              l = i === void 0 ? !1 : i,
              s = t.decoderStallRetryReports,
              u = s === void 0 ? !1 : s,
              c = t.generation,
              d = t.portalMode,
              m = t.rendererId,
              p = t.rendererType,
              _ = t.softwareDecoderFallback,
              f = _ === void 0 ? !1 : _;
            if (!this.$1.has(m)) {
              var g =
                p ===
                o("WAWebVoipVideoRendererInterface").WAWebVoipVideoRendererType
                  .WEBCODECS_H264
                  ? this.$2({
                      canvas: n,
                      decoderFault: a,
                      decoderReleaseReports: l,
                      decoderStallRetryReports: u,
                      rendererId: m,
                      softwareDecoderFallback: f,
                    })
                  : p ===
                      o("WAWebVoipVideoRendererInterface")
                        .WAWebVoipVideoRendererType.WEBGPU
                    ? new (r("WAWebVoipVideoWebGPURenderer"))(n)
                    : p ===
                        o("WAWebVoipVideoRendererInterface")
                          .WAWebVoipVideoRendererType.WEBGL
                      ? new (r("WAWebVoipVideoWebGLRenderer"))(n)
                      : p ===
                          o("WAWebVoipVideoRendererInterface")
                            .WAWebVoipVideoRendererType.VIDEOFRAME
                        ? new (o(
                            "WAWebVoipVideoRasterRenderer",
                          ).WAWebVoipVideoFrameRenderer)(n)
                        : new (o(
                            "WAWebVoipVideoRasterRenderer",
                          ).WAWebVoipVideoRasterRenderer)(n);
              (g.setRenderCallback(function () {
                e.$3(m);
              }),
                this.$1.set(m, {
                  renderer: g,
                  canvas: n,
                  generation: c,
                  hasReportedFirstFrame: !1,
                  isResetting: !1,
                  portalMode: d,
                }));
            }
          }),
          (t.unregisterCanvas = function (t) {
            var e = this.$1.get(t);
            if (e)
              try {
                e.renderer.cleanup();
              } finally {
                (this.$1.delete(t),
                  this.$1.size === 0 && b.postMessage({ type: "shutdown" }));
              }
          }),
          (t.reset = function (t, n) {
            var e = this.$1.get(t);
            if (e) {
              ((e.generation = n),
                (e.hasReportedFirstFrame = !1),
                (e.isResetting = !0));
              try {
                (e.renderer.reset(), e.portalMode && this.$4(t, !1));
              } finally {
                e.isResetting = !1;
              }
            }
          }),
          (t.requireKeyframe = function (t) {
            var e = this.$1.get(t);
            e &&
              e.renderer instanceof
                o("WAWebVoipVideoWebCodecsRenderer")
                  .WAWebVoipVideoWebCodecsRenderer &&
              e.renderer.requireKeyframe();
          }),
          (t.onSoftwareDecoderSwitchFailed = function (t) {
            var e,
              n = (e = this.$1.get(t)) == null ? void 0 : e.renderer;
            n instanceof
              o("WAWebVoipVideoWebCodecsRenderer")
                .WAWebVoipVideoWebCodecsRenderer &&
              n.onSoftwareDecoderSwitchFailed();
          }),
          (t.onCanvasResize = function (t) {
            var e = t.height,
              n = t.rendererId,
              r = t.width,
              o = this.$1.get(n);
            o && o.renderer.onCanvasResize(r, e);
          }),
          (t.setCoverFit = function (t, n) {
            var e = this.$1.get(t);
            e && e.renderer.setCoverFit(n);
          }),
          (t.setZoom = function (t, n) {
            var e;
            (e = this.$1.get(t)) == null || e.renderer.setZoom(n);
          }),
          (t.setVideoEnhancement = function (t, n, r) {
            var e = this.$1.get(t);
            e && e.renderer.setVideoEnhancement(n, r);
          }),
          (t.renderFrame = function (t) {
            var e = t.format,
              n = t.frameBuffer,
              r = t.height,
              o = t.isKeyFrame,
              a = t.mirror,
              i = t.orientation,
              l = t.rendererId,
              s = t.timestamp,
              u = t.width,
              c = this.$1.get(l);
            c &&
              c.renderer.renderFrame({
                format: e,
                frameBuffer: n,
                height: r,
                isKeyFrame: o,
                mirror: a,
                orientation: i,
                timestamp: s,
                width: u,
              });
          }),
          (t.renderVideoFrame = function (t, n, r, a) {
            var e,
              i = (e = this.$1.get(t)) == null ? void 0 : e.renderer;
            i instanceof
              o("WAWebVoipVideoRasterRenderer").WAWebVoipVideoFrameRenderer &&
              i.renderVideoFrame({ frame: n, mirror: a, orientation: r });
          }),
          (t.$2 = function (t) {
            var e,
              n = t.canvas,
              r = t.decoderFault,
              a = t.decoderReleaseReports,
              i = t.decoderStallRetryReports,
              l = t.rendererId,
              s = t.softwareDecoderFallback,
              u = new (o(
                "WAWebVoipVideoWebCodecsRenderer",
              ).WAWebVoipVideoWebCodecsRenderer)(
                n,
                (e = o(
                  "WAWebVoipWebCodecsFaultInjection",
                ).withVideoDecoderFault(null, r)) != null
                  ? e
                  : void 0,
              );
            return (
              s &&
                u.enableSoftwareFallback(function (e) {
                  return new (o(
                    "WAWebVoipWebCodecsDecoderFallback",
                  ).WebCodecsDecoderFallback)(e, function (e) {
                    (e.type === "stall_retried" && !i) ||
                      (e.type === "released" && !a) ||
                      b.postMessage({
                        type: "decoderFallback",
                        event: o(
                          "WAWebVoipWebCodecsDecoderFallbackWorkerEvent",
                        ).toDecoderFallbackWorkerEvent(e),
                        rendererId: l,
                      });
                  });
                }),
              u
            );
          }),
          (t.$3 = function (t) {
            var e = this.$1.get(t);
            if (e != null && !e.isResetting) {
              if (e.portalMode) {
                this.$4(t, !0);
                return;
              }
              e.hasReportedFirstFrame ||
                ((e.hasReportedFirstFrame = !0),
                b.postMessage({
                  type: "frameRendered",
                  rendererId: t,
                  generation: e.generation,
                }));
            }
          }),
          (t.$4 = function (t, n) {
            var e = this.$1.get(t);
            if (e) {
              var r;
              try {
                r = e.canvas.transferToImageBitmap();
              } catch (e) {
                return;
              }
              try {
                b.postMessage(
                  {
                    type: "mainThreadRender",
                    rendererId: t,
                    generation: e.generation,
                    bitmap: r,
                    isReadyFrame: n,
                  },
                  [r],
                );
              } catch (e) {
                r.close();
              }
            }
          }),
          e
        );
      })(),
      L = new R();
    l.default = v;
  },
  98,
);
