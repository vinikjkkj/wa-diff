__d(
  "WAWebHatchNoiseVmTransport",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebHatchNoiseFramer",
    "WAWebHatchNoiseServiceCodec",
    "WAWebHatchNoiseVmHeaders",
    "WAWebHatchVmTransport",
    "WAWebNoop",
    "cr:23103",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Uint8Array(0),
      c = 16 * 1024 * 1024,
      d = 4294967295,
      m = 1024 * 1024,
      p = 1,
      _ = 2,
      f = 3;
    function g(e) {
      return e === "authd"
        ? o("WAWebHatchNoiseServiceCodec").WAWebHatchNoiseService.AUTHD
        : e === "sentinel"
          ? o("WAWebHatchNoiseServiceCodec").WAWebHatchNoiseService.SENTINEL
          : e === "daemon" || e === null || e === void 0
            ? o("WAWebHatchNoiseServiceCodec").WAWebHatchNoiseService.DAEMON
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    var h = (function () {
      function t(e, t, n, r) {
        ((this.$1 = null),
          (this.$2 = new (o("WAWebHatchNoiseFramer").FrameDecoder)()),
          (this.$3 = 1),
          (this.$4 = new Map()),
          (this.$5 = new Map()),
          (this.$8 = !1),
          (this.$10 = Promise.resolve()),
          (this.$1 = e),
          (this.$6 = t),
          (this.$7 = n),
          (this.$9 = r));
      }
      t.create = function (n, r, o, a) {
        var e = new t(n, r, o, a);
        return (
          n.attach({
            onClose: function (n) {
              return e.$11("Noise channel closed", n);
            },
            onFailure: function (n, r) {
              return e.$11(n, r);
            },
            onMessage: function (n) {
              e.$12(n).catch(function () {
                return e.$11("Noise response processing failed");
              });
            },
          }),
          e
        );
      };
      var a = t.prototype;
      return (
        (a.hasFailed = function () {
          return this.$8;
        }),
        (a.send = function (t) {
          var e = this,
            r = n("cr:23103") == null ? void 0 : n("cr:23103").startRequest(t);
          if (this.$8)
            return b(r, {
              detail: "Noise channel is unavailable",
              kind: "failure",
              reason: "NO_CHANNEL",
            });
          var o = this.$13();
          if (o == null)
            return (
              this.$11("Noise stream ID space exhausted"),
              b(r, {
                detail: "Noise stream ID space exhausted",
                kind: "failure",
                reason: "TRANSPORT",
              })
            );
          var a = g(t.service);
          return new Promise(function (i) {
            var l = self.setTimeout(function () {
              var t,
                l = ((t = e.$4.get(o)) == null ? void 0 : t.isWritten) === !0;
              e.$4.delete(o);
              var s = {
                detail: "VM request timed out",
                kind: "failure",
                reason: "TIMEOUT",
              };
              (i(s),
                n("cr:23103") == null || n("cr:23103").finishRequest(r, s),
                l && e.$14(o, a, _, "timeout"));
            }, t.timeoutMs);
            (e.$4.set(o, {
              bodyParts: [],
              bodySize: 0,
              debug: r,
              headers: new Map(),
              isWritten: !1,
              resolve: i,
              service: a,
              statusCode: null,
              timeout: l,
            }),
              e.$15(o, t, a).then(
                function () {
                  return e.$16(o);
                },
                function () {
                  e.$17(o, {
                    detail: "Noise request send failed",
                    kind: "failure",
                    reason: "TRANSPORT",
                  });
                },
              ));
          });
        }),
        (a.openStream = function (t, r) {
          var e,
            a = this,
            i = n("cr:23103") == null ? void 0 : n("cr:23103").startStream(t);
          if (this.$8)
            return (
              n("cr:23103") == null ||
                n("cr:23103").endStream(
                  i,
                  "Noise channel is unavailable",
                  "server",
                ),
              null
            );
          var l = this.$13();
          if (l == null)
            return (
              this.$11("Noise stream ID space exhausted"),
              n("cr:23103") == null ||
                n("cr:23103").endStream(
                  i,
                  "Noise stream ID space exhausted",
                  "server",
                ),
              null
            );
          var s = g(t.service),
            u = {
              debug: i,
              handlers: r,
              isBodyEnded: t.body != null,
              isWritten: !1,
              queuedBytes: 0,
              service: s,
              statusCode: null,
            };
          return (
            this.$5.set(l, u),
            this.$18(
              s,
              {
                kind: "request",
                streamId: l,
                value: {
                  body: (e = t.body) != null ? e : new Uint8Array(0),
                  endBody: u.isBodyEnded,
                  headers: C(this.$6, this.$7, t),
                  path: o("WAWebHatchVmTransport").serializeJarvisPath(t.path),
                  verb: t.method,
                },
              },
              function () {
                return ((u.isWritten = a.$5.get(l) === u), u.isWritten);
              },
            ).then(
              function () {
                return (
                  u.isWritten &&
                  (n("cr:23103") == null ? void 0 : n("cr:23103").markSent(i))
                );
              },
              function () {
                return a.$19(l, "Noise request send failed");
              },
            ),
            {
              close: function () {
                a.$5.get(l) === u &&
                  (a.$5.delete(l),
                  u.isWritten &&
                    (n("cr:23103") == null || n("cr:23103").markSent(i)),
                  n("cr:23103") == null ||
                    n("cr:23103").endStream(i, null, "client"),
                  a
                    .$18(
                      s,
                      {
                        kind: "reset",
                        streamId: l,
                        value: { code: p, reason: "cancelled" },
                      },
                      function () {
                        return u.isWritten;
                      },
                    )
                    .catch(function () {
                      return a.$11("Noise reset send failed");
                    }));
              },
              write: function (t) {
                return a.$20(l, u, t);
              },
            }
          );
        }),
        (a.$20 = function (t, r, o) {
          var e = this;
          if (
            this.$5.get(t) !== r ||
            r.isBodyEnded ||
            o.length > m - r.queuedBytes
          )
            return !1;
          var a = o.slice();
          return (
            (r.queuedBytes += a.length),
            n("cr:23103") == null ||
              n("cr:23103").noteStreamData(r.debug, "out", a.length),
            this.$18(
              r.service,
              {
                kind: "bodyChunk",
                streamId: t,
                value: { data: a, endBody: !1 },
              },
              function () {
                return e.$5.get(t) === r;
              },
            ).then(
              function () {
                r.queuedBytes -= a.length;
              },
              function () {
                return e.$19(t, "Noise stream write failed");
              },
            ),
            !0
          );
        }),
        (a.$15 = function (t, n, r) {
          var e,
            a = this;
          return this.$18(
            r,
            {
              kind: "request",
              streamId: t,
              value: {
                body: (e = n.body) != null ? e : new Uint8Array(0),
                endBody: !0,
                headers: y(this.$6, this.$7, n.method),
                path: o("WAWebHatchVmTransport").serializeJarvisPath(n.path),
                verb: n.method,
              },
            },
            function () {
              return a.$21(t);
            },
          );
        }),
        (a.$21 = function (t) {
          var e = this.$4.get(t);
          return e == null ? !1 : ((e.isWritten = !0), !0);
        }),
        (a.$16 = function (t) {
          var e = this.$4.get(t);
          (e == null ? void 0 : e.isWritten) === !0 &&
            (n("cr:23103") == null || n("cr:23103").markSent(e.debug));
        }),
        (a.$14 = function (t, n, r, a) {
          var e = this;
          this.$18(
            n,
            { kind: "reset", streamId: t, value: { code: r, reason: a } },
            o("WAWebBoolFunc").returnTrue,
          ).catch(function () {
            return e.$11("Noise reset send failed");
          });
        }),
        (a.$18 = function (t, n, o) {
          var e = this,
            a = this.$10.then(function () {
              return e.$22(t, n, o);
            });
          return ((this.$10 = a.then(r("WAWebNoop"), r("WAWebNoop"))), a);
        }),
        (a.$22 = async function (t, n, a) {
          if (this.$8)
            throw r("err")("WAWebHatchNoiseVmTransport: channel failed");
          if (a()) {
            var e = this.$23(),
              i = o("WAWebHatchNoiseFramer").encodeFrames(
                o("WAWebHatchNoiseServiceCodec").encodeServiceRequest(
                  t,
                  o("WAWebHatchNoiseServiceCodec").encodeServiceFrame(n),
                ),
              );
            try {
              var l = await Promise.all(
                i.map(function (t) {
                  return e.encryptCipher.encryptWithAd(u, t);
                }),
              );
              if (this.$8)
                throw r("err")("WAWebHatchNoiseVmTransport: channel failed");
              for (var s of l) e.socket.send(s);
            } catch (e) {
              throw (this.$11("Noise request send failed"), e);
            }
          }
        }),
        (a.$12 = async function (t) {
          if (!(t instanceof ArrayBuffer))
            throw r("err")("WAWebHatchNoiseVmTransport: expected binary data");
          var e = await this.$23().decryptCipher.decryptWithAd(
              u,
              new Uint8Array(t),
            ),
            n = this.$2.decode(e);
          if (n != null) {
            var a = o("WAWebHatchNoiseServiceCodec").decodeServiceFrame(
              o("WAWebHatchNoiseServiceCodec").decodeServiceResponse(n),
            );
            if (a.kind === "request")
              throw r("err")(
                "WAWebHatchNoiseVmTransport: unexpected request frame",
              );
            var i = this.$5.get(a.streamId);
            if (i != null) {
              e: {
                var l = a;
                if (
                  ((typeof l == "object" && l !== null) ||
                    typeof l == "function") &&
                  l.kind === "response" &&
                  "streamId" in l &&
                  "value" in l
                ) {
                  var s = l.streamId,
                    c = l.value;
                  this.$24(s, i, c);
                  break e;
                }
                if (
                  ((typeof l == "object" && l !== null) ||
                    typeof l == "function") &&
                  l.kind === "bodyChunk" &&
                  "streamId" in l &&
                  "value" in l
                ) {
                  var d = l.streamId,
                    m = l.value;
                  if (i.statusCode == null) {
                    this.$25(d, i, "VM response body arrived before headers");
                    return;
                  }
                  this.$26(d, i, m.data, m.endBody);
                  break e;
                }
                if (
                  ((typeof l == "object" && l !== null) ||
                    typeof l == "function") &&
                  l.kind === "reset" &&
                  "streamId" in l &&
                  "value" in l
                ) {
                  var p = l.streamId,
                    _ = l.value;
                  this.$19(p, _.reason);
                  break e;
                }
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    l,
                );
              }
              return;
            }
            var g = this.$4.get(a.streamId);
            if (g != null)
              e: {
                var h = a;
                if (
                  ((typeof h == "object" && h !== null) ||
                    typeof h == "function") &&
                  h.kind === "response" &&
                  "streamId" in h &&
                  "value" in h
                ) {
                  var y = h.streamId,
                    C = h.value;
                  if (g.statusCode != null) {
                    this.$27(y, "VM sent a second response for one request", f);
                    return;
                  }
                  if (
                    ((g.statusCode = C.status),
                    (g.headers = o("WAWebHatchNoiseVmHeaders").responseHeaders(
                      C.headers,
                    )),
                    !this.$28(y, g, C.body))
                  )
                    return;
                  C.endBody && this.$29(y, g);
                  break e;
                }
                if (
                  ((typeof h == "object" && h !== null) ||
                    typeof h == "function") &&
                  h.kind === "bodyChunk" &&
                  "streamId" in h &&
                  "value" in h
                ) {
                  var b = h.streamId,
                    v = h.value;
                  if (g.statusCode == null) {
                    this.$27(b, "VM response body arrived before headers", f);
                    return;
                  }
                  if (!this.$28(b, g, v.data)) return;
                  v.endBody && this.$29(b, g);
                  break e;
                }
                if (
                  ((typeof h == "object" && h !== null) ||
                    typeof h == "function") &&
                  h.kind === "reset" &&
                  "streamId" in h &&
                  "value" in h
                ) {
                  var S = h.streamId,
                    R = h.value;
                  this.$17(S, {
                    detail: R.reason,
                    kind: "failure",
                    reason: "TRANSPORT",
                  });
                  break e;
                }
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    h,
                );
              }
          }
        }),
        (a.$24 = function (t, r, a) {
          if (r.statusCode != null) {
            this.$25(t, r, "VM sent a second response for one request");
            return;
          }
          ((r.statusCode = a.status),
            n("cr:23103") == null ||
              n("cr:23103").noteStreamStatus(r.debug, a.status),
            this.$30(t, r, function () {
              return r.handlers.onResponse(
                a.status,
                o("WAWebHatchNoiseVmHeaders").responseHeaders(a.headers),
              );
            }) && this.$26(t, r, a.body, a.endBody));
        }),
        (a.$26 = function (t, r, o, a) {
          (o.length > 0 &&
            this.$5.get(t) === r &&
            (n("cr:23103") == null ||
              n("cr:23103").noteStreamData(r.debug, "in", o.length),
            this.$30(t, r, function () {
              return r.handlers.onData(o.slice());
            })),
            a &&
              this.$5.get(t) === r &&
              (this.$19(t, null),
              r.isBodyEnded || this.$14(t, r.service, p, "cancelled")));
        }),
        (a.$30 = function (n, a, i) {
          try {
            return (i(), !0);
          } catch (t) {
            return (
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-noise/stream-handler-failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("hatch-noise-stream-handler-failed"),
              this.$25(n, a, "Stream handler failed"),
              !1
            );
          }
        }),
        (a.$25 = function (t, n, r) {
          (this.$19(t, r), this.$14(t, n.service, f, r));
        }),
        (a.$19 = function (t, a) {
          var e = this.$5.get(t);
          if (e != null) {
            (this.$5.delete(t),
              n("cr:23103") == null ||
                n("cr:23103").endStream(e.debug, a, "server"));
            try {
              e.handlers.onClose(a);
            } catch (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-noise/stream-close-handler-failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("hatch-noise-stream-close-handler-failed");
            }
          }
        }),
        (a.$28 = function (t, n, r) {
          return r.length > c - n.bodySize
            ? (this.$27(t, "VM response exceeds size limit", p, "TOO_LARGE"),
              !1)
            : ((n.bodySize += r.length), n.bodyParts.push(r.slice()), !0);
        }),
        (a.$29 = function (t, n) {
          var e = n.statusCode;
          if (e == null) {
            this.$17(t, {
              detail: "VM response body arrived before headers",
              kind: "failure",
              reason: "TRANSPORT",
            });
            return;
          }
          var r = new Uint8Array(n.bodySize),
            o = 0;
          for (var a of n.bodyParts) (r.set(a, o), (o += a.length));
          this.$17(t, {
            body: r,
            headers: n.headers,
            kind: "response",
            statusCode: e,
          });
        }),
        (a.$27 = function (t, n, r, o) {
          var e;
          o === void 0 && (o = "TRANSPORT");
          var a = (e = this.$4.get(t)) == null ? void 0 : e.service;
          (this.$17(t, { detail: n, kind: "failure", reason: o }),
            a != null && this.$14(t, a, r, n));
        }),
        (a.$17 = function (t, r) {
          var e = this.$4.get(t);
          e != null &&
            (this.$4.delete(t),
            self.clearTimeout(e.timeout),
            e.resolve(r),
            n("cr:23103") == null || n("cr:23103").finishRequest(e.debug, r));
        }),
        (a.$11 = function (t, n) {
          var e;
          if ((n === void 0 && (n = null), !this.$8)) {
            this.$8 = !0;
            var r = this.$23();
            r.close();
            for (var o of this.$4.keys())
              this.$17(o, { detail: t, kind: "failure", reason: "TRANSPORT" });
            for (var a of this.$5.keys()) this.$19(a, t);
            (e = this.$9) == null || e.call(this, n);
          }
        }),
        (a.$23 = function () {
          var e = this.$1;
          if (e == null)
            throw r("err")(
              "WAWebHatchNoiseVmTransport: channel is not initialized",
            );
          return e;
        }),
        (a.$13 = function () {
          if (this.$3 > d) return null;
          var e = this.$3;
          return ((this.$3 += 1), e);
        }),
        t
      );
    })();
    function y(e, t, n) {
      var r = o("WAWebHatchNoiseVmHeaders").authorizationHeaders(e);
      return (
        n !== "GET" &&
          r.push({ key: "Content-Type", value: "application/json" }),
        t != null && r.push({ key: "Accept-Language", value: t }),
        r
      );
    }
    function C(e, t, n) {
      var r = o("WAWebHatchNoiseVmHeaders").authorizationHeaders(e);
      return (
        n.body != null &&
          r.push({ key: "Content-Type", value: "application/json" }),
        n.accept != null && r.push({ key: "Accept", value: n.accept }),
        t != null && r.push({ key: "Accept-Language", value: t }),
        r
      );
    }
    function b(e, t) {
      return (
        n("cr:23103") == null || n("cr:23103").finishRequest(e, t),
        Promise.resolve(t)
      );
    }
    l.default = h;
  },
  98,
);
