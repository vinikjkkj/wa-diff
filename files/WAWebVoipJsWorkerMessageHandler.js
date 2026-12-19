__d(
  "WAWebVoipJsWorkerMessageHandler",
  [
    "SecurePostMessage",
    "WAWebVoipIncomingSignalingFromHeap",
    "WAWebVoipJsWorkerMessageHandlerHelpers",
    "WAWebVoipSctpRingBufferWait",
    "WAWebVoipSelfPreviewSender",
    "WAWebVoipStatsTracker",
    "WAWebVoipVideoCaptureOffThread",
    "WAWebVoipWasmHeapBuffer",
    "WAWebVoipWebCodecsEncoder",
    "WAWebVoipWebTransportWorkerHandler",
    "WAWebVoipWorkerHandler",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["codecFormat"],
      s = new Map(),
      u = new Map(),
      c = !1,
      d = 1e4,
      m = 0,
      p = null,
      _ = null,
      f = 0,
      g = !1,
      h = null,
      y = null,
      C = 0,
      b = 250,
      v = 0,
      S = 0,
      R = new (o("WAWebVoipStatsTracker").VoipStatsTracker)(),
      L = 20,
      E = 0,
      k = 0;
    function I(e, t) {
      var n = t.bufferedAmount;
      (R.record(e, n), n > k && (k = n));
      var r = Date.now();
      if (r - E >= L) {
        var o;
        ((E = r),
          (o = V) == null ||
            o.updateSctpBufferedAmount == null ||
            o.updateSctpBufferedAmount(k, n),
          (k = 0));
      }
    }
    function T() {
      R.isPolling() ||
        R.startPolling({
          intervalMs: o("WAWebVoipStatsTracker").DEFAULT_POLL_INTERVAL_MS,
          resetPerInterval: !0,
          onInterval: function (t) {
            var e = t.getMostActiveId();
            if (e != null) {
              var n = s.get(e);
              if (n != null && n.channel.readyState === "open") {
                var r,
                  a = n.channel.bufferedAmount,
                  i = (r = t.formatStats(e)) != null ? r : "N/A";
                o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
                  3,
                  "voip: [SctpStats] " +
                    e +
                    " bufferedAmount=" +
                    a +
                    " (" +
                    i +
                    ")",
                );
              }
            }
          },
        });
    }
    function D() {
      var e = R.stopPolling();
      e != null &&
        o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
          3,
          "voip: [SctpStats] Call bufferedAmount summary: " + e,
        );
    }
    function x(e) {
      e.noFirstResponseWatchdog != null &&
        (self.clearTimeout(e.noFirstResponseWatchdog),
        (e.noFirstResponseWatchdog = null));
    }
    function $(e) {
      e.rxStallWatchdog != null &&
        (self.clearTimeout(e.rxStallWatchdog), (e.rxStallWatchdog = null));
    }
    function P(e) {
      var t = e.connectionId,
        n = e.delayMs,
        r = e.state;
      $(r);
      var o = n != null ? n : d;
      r.rxStallWatchdog = self.setTimeout(function () {
        r.rxStallWatchdog = null;
        var e = Date.now(),
          n = e - r.lastRxPacketTime;
        n >= d ? M(t) : P({ connectionId: t, delayMs: d - n, state: r });
      }, o);
    }
    function N(e, t, n) {
      if (m <= 0) return !1;
      var r = t.lastTxPacketTime === 0 ? null : n - t.lastTxPacketTime;
      if (r == null || r >= m) {
        var a = r == null ? "no TX yet" : "no TX for " + r + "ms";
        return (
          o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            3,
            "voip: [DCThread] Channel " +
              e +
              " rx_stall suppressed (relay parked, " +
              a +
              ")",
          ),
          P({ connectionId: e, state: t }),
          !0
        );
      }
      return n - t.txActiveSince < d
        ? (P({ connectionId: e, state: t }), !0)
        : !1;
    }
    function M(e) {
      var t = s.get(e);
      if (
        !(
          t == null ||
          t.lastRxPacketTime === 0 ||
          !t.receivedMedia ||
          t.channel.readyState !== "open"
        )
      ) {
        var n = Date.now();
        if (!N(e, t, n)) {
          var r = n - t.lastRxPacketTime;
          o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            1,
            "voip: [DCThread] Channel " +
              e +
              " rx_stall_timeout after " +
              r +
              "ms without RX (threshold=" +
              d +
              "ms, readyState=" +
              t.channel.readyState +
              ", bufferedAmount=" +
              t.channel.bufferedAmount +
              ")",
          );
          var a = Y({
            connectionId: e,
            errorReason: "rx_stall_timeout",
            event: "error",
          });
          if (a != null)
            try {
              a.channel.close();
            } catch (e) {}
        }
      }
    }
    function w(e, t) {
      t.noFirstResponseWatchdog != null ||
        t.stats.firstSendTime === 0 ||
        t.stats.firstResponseRecvTime !== 0 ||
        t.channel.readyState !== "open" ||
        (t.noFirstResponseWatchdog = self.setTimeout(function () {
          ((t.noFirstResponseWatchdog = null), J(e));
        }, d));
    }
    function A(e, t, n) {
      (t.stats.sentPackets++, (t.stats.sentBytes += n));
      var r = Date.now();
      (m > 0 && r - t.lastTxPacketTime >= m && (t.txActiveSince = r),
        (t.lastTxPacketTime = r),
        t.stats.firstSendTime === 0 && ((t.stats.firstSendTime = r), w(e, t)));
    }
    var F = new TextDecoder();
    function O() {
      if (g) {
        var e = p,
          t = _;
        if (!(e == null || t == null))
          for (var n = Atomics.load(e, 0), r = Atomics.load(e, 1); r !== n; ) {
            var a = o("WAWebVoipJsWorkerMessageHandlerHelpers").readRingU16LE(
              t,
              r,
              f,
            );
            if (
              a <
                o("WAWebVoipJsWorkerMessageHandlerHelpers")
                  .RING_BUFFER_ENTRY_HEADER_BYTES +
                  1 ||
              a > f
            ) {
              ("" + a + r, Atomics.store(e, 1, n));
              break;
            }
            var i = o("WAWebVoipJsWorkerMessageHandlerHelpers").readRingU16LE(
                t,
                r + 2,
                f,
              ),
              l = o("WAWebVoipJsWorkerMessageHandlerHelpers").readRingByte({
                dataU8: t,
                pos: r + 4,
                ringBufferDataSize: f,
              }),
              d =
                a -
                o("WAWebVoipJsWorkerMessageHandlerHelpers")
                  .RING_BUFFER_ENTRY_HEADER_BYTES -
                l;
            if (
              d < 0 ||
              o("WAWebVoipJsWorkerMessageHandlerHelpers")
                .RING_BUFFER_ENTRY_HEADER_BYTES +
                l >
                a
            ) {
              ("" + a + l, Atomics.store(e, 1, n));
              break;
            }
            var m =
                r +
                o("WAWebVoipJsWorkerMessageHandlerHelpers")
                  .RING_BUFFER_ENTRY_HEADER_BYTES,
              h = o("WAWebVoipJsWorkerMessageHandlerHelpers").readRingBytes(
                t,
                m,
                l,
                f,
              ),
              y = F.decode(h),
              C =
                r +
                o("WAWebVoipJsWorkerMessageHandlerHelpers")
                  .RING_BUFFER_ENTRY_HEADER_BYTES +
                l,
              b = o("WAWebVoipJsWorkerMessageHandlerHelpers").readRingBytes(
                t,
                C,
                d,
                f,
              ),
              R = o(
                "WAWebVoipJsWorkerMessageHandlerHelpers",
              ).getConnectionIdFromIpPort({
                ip: y,
                port: i,
                removeRelayPortOverride: c,
              }),
              L = s.get(R);
            if (L != null && L.channel.readyState === "open")
              try {
                (L.channel.send(b), I(R, L.channel), A(R, L, d), v++);
              } catch (e) {
                S++;
                break;
              }
            else if (L != null)
              (L.txBuffer.push(b.buffer), L.stats.txBufferedPackets++);
            else {
              var E = u.get(R);
              (E == null && ((E = []), u.set(R, E)), E.push(b.buffer));
            }
            var k = (r + a) % f;
            (Atomics.store(e, 1, k), (r = k), (n = Atomics.load(e, 0)));
          }
      }
    }
    function B() {
      var e = ++C;
      function t() {
        if (!(!g || e !== C)) {
          try {
            O();
          } catch (e) {}
          var n =
            y == null
              ? null
              : o("WAWebVoipSctpRingBufferWait").waitForRingWrite(y, b);
          if (n == null) {
            h = self.setTimeout(t, 0);
            return;
          }
          n.then(t);
        }
      }
      t();
    }
    function W(e, t, n, r) {
      (g && q(),
        (_ = new Uint8Array(
          e,
          t +
            o("WAWebVoipJsWorkerMessageHandlerHelpers")
              .RING_BUFFER_HEADER_BYTES,
          n,
        )),
        (p = new Uint32Array(e, t, 2)),
        (y =
          r && o("WAWebVoipSctpRingBufferWait").canWaitForRingWrites()
            ? new Int32Array(e, t, 2)
            : null),
        (f = n),
        (v = 0),
        (S = 0),
        (g = !0),
        B(),
        "" + n + (y != null ? "waits for writes" : "polls"));
    }
    function q() {
      if (g)
        try {
          O();
        } catch (e) {}
      ((g = !1),
        C++,
        h != null && (self.clearTimeout(h), (h = null)),
        y != null &&
          (o("WAWebVoipSctpRingBufferWait").wakeRingReader(y), (y = null)),
        p != null &&
          o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            3,
            "voip: [DCThread] Ring buffer stats - sent: " +
              v +
              ", dropped: " +
              S,
          ),
        (p = null),
        (_ = null));
    }
    function U(e, t, n) {
      var r = o(
          "WAWebVoipJsWorkerMessageHandlerHelpers",
        ).getConnectionIdFromIpPort({
          ip: e,
          port: t,
          removeRelayPortOverride: c,
        }),
        a = s.get(r);
      if (a == null) return !1;
      var i = a.channel;
      if (i.readyState !== "open") {
        var l = n instanceof ArrayBuffer ? n : new Uint8Array(n).buffer;
        return (a.txBuffer.push(l), a.stats.txBufferedPackets++, !0);
      }
      try {
        var u = n instanceof ArrayBuffer ? n : new Uint8Array(n).buffer,
          d = u.byteLength;
        return (i.send(u), I(r, i), A(r, a, d), !0);
      } catch (e) {
        return !1;
      }
    }
    var V = null;
    function H(e, t) {
      var n = s.get(e);
      if (n == null) {
        "" + e;
        return;
      }
      if (!n.standby) {
        (n.stats.receivedPackets++,
          (n.stats.receivedBytes += t.byteLength),
          (n.lastRxPacketTime = Date.now()),
          n.stats.firstResponseRecvTime === 0 &&
            ((n.stats.firstResponseRecvTime = n.lastRxPacketTime), x(n)),
          !n.receivedMedia &&
            !o("WAWebVoipJsWorkerMessageHandlerHelpers").isStunPacket(t) &&
            ((n.receivedMedia = !0), P({ connectionId: e, state: n })));
        var r = V;
        if (r == null) {
          n.rxBuffer.push(t);
          return;
        }
        var a = t.byteLength,
          i = o("WAWebVoipWasmHeapBuffer").ensureHeapBuffer(r, n.wasmBuffer, a);
        if (i === 0) {
          (o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            1,
            "voip: [DCThread] Failed to allocate WASM heap memory for packet (size=" +
              a +
              ", rxBuffered=" +
              n.rxBuffer.length +
              ")",
          ),
            n.rxBuffer.push(t));
          return;
        }
        try {
          var l = new Uint8Array(t);
          (r.GROWABLE_HEAP_U8().set(l, i),
            r.handleOnMessageFromHeap(i, a, n.ip, n.port));
        } catch (e) {}
      }
    }
    function G(e) {
      var t = s.get(e);
      if (t != null) {
        var n = t.channel;
        if (n.readyState === "open")
          for (; t.txBuffer.length > 0; ) {
            var r = t.txBuffer[0];
            if (r != null) {
              var a = r.byteLength;
              try {
                (n.send(r), t.txBuffer.shift(), A(e, t, a));
              } catch (e) {
                o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
                  1,
                  "voip: [DCThread] Error sending buffered TX packet: " +
                    String(e),
                );
                break;
              }
            } else t.txBuffer.shift();
          }
      }
    }
    function z(e) {
      var t = s.get(e);
      if (!(t == null || V == null)) {
        var n = t.rxBuffer.splice(0);
        for (var r of n) r != null && H(e, r);
      }
    }
    function j(e, t) {
      var n = t.channel;
      ((n.onmessage = function (t) {
        var n = t.data;
        (n instanceof ArrayBuffer && H(e, n), O());
      }),
        (n.onopen = function () {
          try {
            globalThis.postMessage({
              type: "waWasmWorkerCompatibleCallback",
              __name: "dataChannelStateCallback",
              event: "open",
              connectionId: e,
            });
          } catch (e) {}
          (G(e), z(e));
        }),
        (n.onclose = function () {
          K(e, n) &&
            Y({ connectionId: e, errorReason: "remote_close", event: "error" });
        }),
        (n.onerror = function (t) {
          var r = o(
            "WAWebVoipJsWorkerMessageHandlerHelpers",
          ).getDataChannelErrorDetails(n, t);
          (o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            1,
            "voip: [DCThread] Channel " +
              e +
              " error: " +
              o(
                "WAWebVoipJsWorkerMessageHandlerHelpers",
              ).formatDataChannelErrorDetails(r),
          ),
            K(e, n) && Y({ connectionId: e, event: "error" }));
        }));
    }
    function K(e, t) {
      var n;
      return ((n = s.get(e)) == null ? void 0 : n.channel) === t;
    }
    function Q(e, t, n) {
      var r = s.get(e);
      if (r != null)
        try {
          globalThis.postMessage(
            babelHelpers.extends(
              {
                type: "waWasmWorkerCompatibleCallback",
                __name: "dataChannelStateCallback",
                event: t,
                connectionId: e,
              },
              t === "error" && n != null ? { errorReason: n } : {},
              {
                stats: {
                  sentPackets: r.stats.sentPackets,
                  sentBytes: r.stats.sentBytes,
                  receivedPackets: r.stats.receivedPackets,
                  receivedBytes: r.stats.receivedBytes,
                  firstSendTime: r.stats.firstSendTime,
                  firstResponseRecvTime: r.stats.firstResponseRecvTime,
                },
              },
            ),
          );
        } catch (e) {}
    }
    function X(e) {
      var t = s.get(e);
      t != null &&
        o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
          3,
          "voip: [DCThread] Channel " +
            e +
            " stats - sent: " +
            t.stats.sentPackets +
            " (" +
            t.stats.sentBytes +
            " bytes), received: " +
            t.stats.receivedPackets +
            " (" +
            t.stats.receivedBytes +
            " bytes), txBuffered: " +
            t.stats.txBufferedPackets,
        );
    }
    function Y(e) {
      var t = e.connectionId,
        n = e.errorReason,
        r = e.event,
        a = s.get(t);
      return a == null
        ? null
        : (x(a),
          $(a),
          X(t),
          Q(t, r, n),
          V != null &&
            o("WAWebVoipWasmHeapBuffer").freeHeapBuffer(V, a.wasmBuffer),
          s.delete(t),
          R.remove(t),
          s.size === 0 && D(),
          a);
    }
    function J(e) {
      var t = s.get(e);
      if (
        !(
          t == null ||
          t.stats.firstSendTime === 0 ||
          t.stats.firstResponseRecvTime !== 0 ||
          t.channel.readyState !== "open"
        )
      ) {
        var n = Date.now() - t.stats.firstSendTime;
        o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
          1,
          "voip: [DCThread] Channel " +
            e +
            " no_first_response_timeout after " +
            n +
            "ms (threshold=" +
            d +
            "ms, readyState=" +
            t.channel.readyState +
            ", bufferedAmount=" +
            t.channel.bufferedAmount +
            ")",
        );
        var r = Y({
          connectionId: e,
          errorReason: "no_first_response_timeout",
          event: "error",
        });
        if (r != null)
          try {
            r.channel.close();
          } catch (e) {}
      }
    }
    function Z(e, t, n, r, a, i) {
      var l = {
        channel: n,
        ip: r,
        port: a,
        rxBuffer: [],
        txBuffer: [],
        noFirstResponseWatchdog: null,
        rxStallWatchdog: null,
        lastRxPacketTime: 0,
        receivedMedia: !1,
        lastTxPacketTime: 0,
        txActiveSince: 0,
        standby: i,
        wasmBuffer: o("WAWebVoipWasmHeapBuffer").createHeapBufferState(),
        stats: {
          sentPackets: 0,
          sentBytes: 0,
          receivedPackets: 0,
          receivedBytes: 0,
          txBufferedPackets: 0,
          firstSendTime: 0,
          firstResponseRecvTime: 0,
        },
      };
      s.set(t, l);
      var c = u.get(t);
      if (c != null) {
        u.delete(t);
        for (var d of c) (l.txBuffer.push(d), l.stats.txBufferedPackets++);
      }
      (j(t, l), T());
    }
    function ee(e) {
      var t = s.get(e);
      t != null && (t.standby = !1);
    }
    function te(e, t) {
      var n = s.get(e);
      if (n != null) {
        var r = n.channel;
        if (r.readyState !== "open") {
          (n.txBuffer.push(t), n.stats.txBufferedPackets++);
          return;
        }
        var a = t.byteLength;
        try {
          (r.send(t), I(e, r), A(e, n, a));
        } catch (e) {
          o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            1,
            "voip: [DCThread] Error sending packet: " + String(e),
          );
        }
      }
    }
    function ne(e) {
      if (e != null) {
        var t = s.get(e);
        if (t != null) {
          Y({ connectionId: e, event: "close" });
          try {
            t.channel.close();
          } catch (e) {}
        }
      } else {
        var n = [];
        for (var r of Array.from(s.entries())) {
          var o = r[0],
            a = r[1];
          (Y({ connectionId: o, event: "close" }), n.push(a.channel));
        }
        for (var i of n)
          try {
            i.close();
          } catch (e) {}
      }
    }
    function re(t, n) {
      if ((V == null && (V = t), n.jsWorkerCmd === "shutdown")) {
        try {
          (D(), q(), u.clear(), ne());
        } finally {
          o("WAWebVoipWebTransportWorkerHandler").closeWebTransport(t);
        }
        V = null;
        try {
          t.exitJsWorkerThread();
        } catch (e) {
          o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            2,
            "voip: [JsWorkerThread] exitJsWorkerThread error (expected during teardown): " +
              String(e),
          );
        }
      } else if (n.jsWorkerCmd !== "ping") {
        if (n.jsWorkerCmd === "startVideoCapture")
          (o("WAWebVoipVideoCaptureOffThread").updateInterruptCaptureOnStop(
            n.interruptCaptureOnStop,
          ),
            n.useWebCodecsEncoder === !0
              ? o("WAWebVoipWebCodecsEncoder")
                  .startVideoCaptureWithWebCodecsEncoderInWorker(
                    n.captureObject,
                    n.params,
                    t,
                    {
                      enableOutputWatchdog:
                        n.enableWebCodecsEncoderOutputWatchdog,
                      encoderFault: n.webCodecsEncoderFault,
                      fallbackToSoftwareCodec:
                        n.webCodecsEncoderFallback === !0,
                      initialOrientationValue: n.initialOrientationValue,
                      isScreenShare: n.isScreenShare === !0,
                      normalizeVideoElementPresentationFrames:
                        n.normalizeVideoElementPresentationFrames,
                      selfPreviewVideoFrame: n.selfPreviewVideoFrame === !0,
                      videoElementCapture: n.videoElementCapture,
                    },
                  )
                  .catch(function (e) {
                    o(
                      "WAWebVoipJsWorkerMessageHandlerHelpers",
                    ).logToPhysicalLogs(
                      2,
                      "voip: [AV:startVideoCaptureWithWebCodecsEncoderInWorker] unhandled error: " +
                        String(e),
                    );
                  })
              : n.captureObject != null
                ? o("WAWebVoipVideoCaptureOffThread")
                    .startVideoCaptureInWorker({
                      captureObject: n.captureObject,
                      initialOrientationValue: n.initialOrientationValue,
                      onVideoDataFnType: n.onVideoDataFnType,
                      params: n.params,
                      voipWasm: t,
                    })
                    .catch(function (e) {
                      o(
                        "WAWebVoipJsWorkerMessageHandlerHelpers",
                      ).logToPhysicalLogs(
                        2,
                        "voip: [AV:startVideoCaptureInWorker] unhandled error: " +
                          String(e),
                      );
                    })
                : o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
                    2,
                    "voip: [AV:startVideoCaptureInWorker] captureObject is null",
                  ));
        else if (n.jsWorkerCmd === "stopVideoCapture")
          o("WAWebVoipVideoCaptureOffThread")
            .stopVideoCaptureInWorker()
            .catch(function (e) {
              o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
                2,
                "voip: [AV:stopVideoCaptureInWorker] unhandled error: " +
                  String(e),
              );
            });
        else if (n.jsWorkerCmd === "updateWebCodecsEncodeParams") {
          var a = n.params,
            i = a.codecFormat,
            l = babelHelpers.objectWithoutPropertiesLoose(a, e);
          o("WAWebVoipWebCodecsEncoder").updateWebCodecsEncoderParams(
            babelHelpers.extends({}, l, {
              codec: o("WAWebVoipWebCodecsEncoder").encoderCodecFromStack(i),
            }),
          );
        } else if (n.jsWorkerCmd === "updateDeviceOrientation")
          o("WAWebVoipVideoCaptureOffThread").updateDeviceOrientationInWorker(
            n.orientationValue,
            n.diagnostics,
          );
        else if (n.jsWorkerCmd === "deliverVideoFrame")
          o("WAWebVoipVideoCaptureOffThread").deliverVideoFrameToWorker(
            n.frame,
            n.frameMetadata,
            n.captureAgeMs,
          );
        else if (n.jsWorkerCmd === "disableSelfPreviewVideoFrame")
          o("WAWebVoipSelfPreviewSender").disableSelfPreviewVideoFrame(
            "renderer transfer failed",
          );
        else if (n.jsWorkerCmd === "startVoipRpc") {
          o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            3,
            "voip: [JsWorkerThread] startVoipRpc received token=" + n.token,
          );
          try {
            o("WAWebVoipWorkerHandler").setupVoipRpcOnPort(
              n.rpcPort,
              t,
              n.reportProgress,
            );
          } catch (e) {
            (o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
              1,
              "voip: [JsWorkerThread] startVoipRpc setup failed token=" +
                n.token +
                ": " +
                String(e),
            ),
              n.rpcPort.close());
            return;
          }
          (o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            3,
            "voip: [JsWorkerThread] startVoipRpc ready token=" + n.token,
          ),
            r("SecurePostMessage").sendMessageForCurrentOrigin(self, {
              type: "voipRpcReady",
              token: n.token,
              incomingSignalingFromHeap: o(
                "WAWebVoipIncomingSignalingFromHeap",
              ).hasIncomingSignalingFromHeap(t),
            }));
        } else if (
          n.jsWorkerCmd === "transferDataChannel" ||
          n.jsWorkerCmd === "transferStandbyDataChannel"
        )
          Z(
            t,
            n.connectionId,
            n.channel,
            n.ip,
            n.port,
            n.jsWorkerCmd === "transferStandbyDataChannel",
          );
        else if (n.jsWorkerCmd === "activateDataChannel") ee(n.connectionId);
        else if (n.jsWorkerCmd === "sendPacket") te(n.connectionId, n.data);
        else if (n.jsWorkerCmd === "closeDataChannel") ne(n.connectionId);
        else if (n.jsWorkerCmd === "initRingBuffer")
          W(n.heapBuffer, n.heapBufferOffset, n.dataSize, n.wakeOnWrite === !0);
        else if (n.jsWorkerCmd === "shutdownRingBuffer") q();
        else if (n.jsWorkerCmd === "setRemoveRelayPortOverride") c = n.enabled;
        else if (n.jsWorkerCmd === "setSctpTimeoutMs") d = n.ms;
        else if (n.jsWorkerCmd === "setRelayParkedTxIdleMs") m = n.ms;
        else if (n.jsWorkerCmd === "openWebTransport")
          o("WAWebVoipWebTransportWorkerHandler").openWebTransport(
            t,
            n.connectionId,
            n.url,
            n.ip,
            n.port,
            n.relayGeneration,
            n.attemptId,
            n.sendRing,
            n.datagramConfig,
          );
        else if (n.jsWorkerCmd === "resetWebTransportDatagramHealth")
          o(
            "WAWebVoipWebTransportWorkerHandler",
          ).resetWebTransportDatagramHealth(n.relayGeneration);
        else if (n.jsWorkerCmd === "sendWebTransportDatagram")
          o("WAWebVoipWebTransportWorkerHandler").sendWebTransportDatagram(
            n.connectionId,
            n.data,
          );
        else if (n.jsWorkerCmd === "closeWebTransport")
          o("WAWebVoipWebTransportWorkerHandler").closeWebTransport(
            t,
            n.connectionId,
          );
        else if (n.jsWorkerCmd === "updateIceRtt") {
          var s;
          ((s = V) == null ? void 0 : s.updateIceRtt) != null &&
            V.updateIceRtt(n.rttMs, n.relayIp, n.relayPort);
        }
      }
    }
    ((l.trySendDirectOnTransferredChannel = U), (l.handleJsWorkerMessage = re));
  },
  98,
);
