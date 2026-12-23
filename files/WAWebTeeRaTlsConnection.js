__d(
  "WAWebTeeRaTlsConnection",
  [
    "WALogger",
    "WATheiaRaTls",
    "WAWebDebugTlsRecordParser",
    "WAWebTEENodeTokenFetcher",
    "WAWebTeeConnectionPhase",
    "WAWebTeeRequestConfig",
    "err",
    "getErrorSafe",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = new Uint8Array(0),
      _ = 100,
      f = 1e4,
      g = 3e4,
      h = 6e4,
      y = 32,
      C = Object.freeze({
        0: "CONNECTING",
        1: "OPEN",
        2: "CLOSING",
        3: "CLOSED",
      }),
      b = Object.freeze(
        ((e = {}),
        (e[(m = o("WATheiaRaTls")).WATheiaRaTlsState.INIT.valueOf()] = "INIT"),
        (e[m.WATheiaRaTlsState.CONNECTING.valueOf()] = "CONNECTING"),
        (e[m.WATheiaRaTlsState.CONNECTED.valueOf()] = "CONNECTED"),
        (e[m.WATheiaRaTlsState.CLOSED.valueOf()] = "CLOSED"),
        (e[m.WATheiaRaTlsState.ERROR.valueOf()] = "ERROR"),
        e),
      ),
      v = "wss://teellm.meta.com?x-tee-node-token=<redacted>",
      S = 1;
    async function R(e) {
      var t = e.clientPolicy,
        n = await L(e),
        a = n.logPhase,
        i = n.metrics,
        l = n.session;
      try {
        a("attestation-and-transparency.inspect.start", null);
        var c = A(l);
        a("attestation-and-transparency.inspect.complete", c);
        var d = w(t, i, c);
        return (
          a("handshake.success", d),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[ratls-wasm] connected policy=",
                " steps=",
                " sent=",
                " received=",
                "",
              ])),
            t,
            String(d.handshakeSteps),
            String(d.sentBytes),
            String(d.receivedBytes),
          ),
          d
        );
      } catch (e) {
        throw (
          a("handshake.failed", {
            error: ne(e),
            failedPhase: "attestation-and-transparency.inspect",
          }),
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[ratls-wasm] debug handshake failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("ratls-wasm-debug-handshake-failed"),
          e
        );
      } finally {
        n.close();
      }
    }
    async function L(e) {
      var t = e.clientPolicy,
        n = e.env,
        a = e.onPhase,
        i = e.sendLogs,
        l = i === void 0 ? !0 : i,
        s = e.shouldVerifyCert,
        u = S++,
        m = V(u, a),
        p = function (t, n) {
          return H(m, t, n);
        },
        y = null,
        C = null,
        b = null,
        v = function () {
          var e, t;
          (H(m, "cleanup.start", { sessionState: j(y), socket: W(C) }),
            (e = b) == null || e.dispose(),
            (t = y) == null || t.close(),
            F(C, u),
            H(m, "cleanup.complete", { socket: W(C) }));
        };
      H(m, "handshake.start", {
        clientPolicy: t,
        env: n,
        handshakeDeadlineMs: h,
        maxHandshakeSteps: _,
        openTimeoutMs: f,
        serverFlightTimeoutMs: g,
        shouldVerifyCert: s,
      });
      try {
        var R;
        H(
          m,
          o("WAWebTeeConnectionPhase").TEE_CONNECTION_PHASE
            .NODE_TOKEN_FETCH_START,
          { env: n },
        );
        var L = await o("WAWebTEENodeTokenFetcher").fetchNodeToken(n, {
            sendLogs: l,
          }),
          T = L.chipId,
          D = L.fetchedAtMs,
          x = L.nodeToken,
          $ = L.serializedTrustedNode;
        (H(m, "node-token.fetch.complete", {
          chipIdLength: (R = T == null ? void 0 : T.length) != null ? R : 0,
          nodeTokenLength: x.length,
          serializedTrustedNodeLength: $.length,
        }),
          H(m, "node-token.url-value.start", { nodeTokenLength: x.length }));
        var N = new TextDecoder().decode(x);
        H(m, "node-token.url-value.complete", {
          nodeTokenQueryValueLength: N.length,
        });
        var M = k(o("WAWebTeeRequestConfig").getTeeRequestConfig(n).teeHost, N);
        H(
          m,
          o("WAWebTeeConnectionPhase").TEE_CONNECTION_PHASE.WASM_LOAD_START,
          null,
        );
        var w = await o("WATheiaRaTls").loadWATheiaRaTls();
        (H(m, "wasm.load.complete", null),
          H(m, "session.create.start", {
            clientPolicy: t,
            enableTheiaV2Mode: !0,
            requestTransparencyReport: !0,
            serializedTrustedNodeLength: $.length,
            shouldVerifyCert: s,
          }),
          (y = w.createSession(t, {
            enableTheiaV2Mode: !0,
            requestTransparencyReport: !0,
            serializedTrustedNode: $,
            shouldVerifyCert: s,
            useFizzBackend: !0,
          })),
          H(m, "session.create.complete", { sessionState: j(y) }),
          H(
            m,
            o("WAWebTeeConnectionPhase").TEE_CONNECTION_PHASE
              .WEBSOCKET_OPEN_START,
            { endpoint: B(M) },
          ),
          (C = await E(M, u)),
          (b = P(C, u)),
          H(m, "websocket.open.complete", { socket: W(C) }),
          H(
            m,
            o("WAWebTeeConnectionPhase").TEE_CONNECTION_PHASE
              .TLS_HANDSHAKE_START,
            { sessionState: j(y), socket: W(C) },
          ));
        var A = await I(y, C, b, u);
        return (
          H(m, "tls.handshake.complete", {
            metrics: q(A),
            sessionState: j(y),
            socket: W(C),
          }),
          {
            close: v,
            logPhase: p,
            metrics: A,
            nodeToken: N,
            nodeTokenFetchedAtMs: D,
            reader: b,
            session: y,
            socket: C,
          }
        );
      } catch (e) {
        var O = m.currentPhase;
        throw (
          H(m, "handshake.failed", {
            error: ne(e),
            failedPhase: O,
            sessionState: j(y),
            socket: W(C),
          }),
          l
            ? o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[ratls-wasm] debug handshake failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("ratls-wasm-debug-handshake-failed")
            : o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[ratls-wasm] handshake failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
          v(),
          e
        );
      }
    }
    function E(e, t) {
      return new Promise(function (n, o) {
        var a = new WebSocket(e);
        a.binaryType = "arraybuffer";
        var i = null,
          l = function () {
            (i != null && self.clearTimeout(i),
              a.removeEventListener("open", s),
              a.removeEventListener("error", u),
              a.removeEventListener("close", c));
          },
          s = function () {
            (l(), n(a));
          },
          u = function (t) {
            (l(), o(r("err")("RA-TLS WebSocket open failed")));
          },
          c = function (t) {
            (r("vulture")("dzTyTjKzLuqvbll578jytu701nU="), l(), o(O(t)));
          };
        ((i = self.setTimeout(function () {
          (r("vulture")("23uYNgzMtwHJFLKkBScvgi7_4ek="),
            l(),
            F(a, t),
            o(r("err")("RA-TLS WebSocket open timed out")));
        }, f)),
          a.addEventListener("open", s),
          a.addEventListener("error", u),
          a.addEventListener("close", c));
      });
    }
    function k(e, t) {
      return (
        "wss://teellm.meta.com/" +
        e +
        "?x-tee-node-token=" +
        encodeURIComponent(t)
      );
    }
    async function I(e, t, n, r) {
      try {
        var o = await T(e, t, n, r);
        return o;
      } catch (e) {
        throw e;
      }
    }
    async function T(e, t, n, r) {
      var o = {
        finalAdditionalErrorCode: 0,
        handshakeSteps: 0,
        receivedBytes: 0,
        sentBytes: 0,
      };
      var a = e.performHandshake(p, p, p);
      return (
        $({ handshakeID: r, metrics: o, result: a, session: e, socket: t }),
        await D(e, t, n, o, r, Date.now() + h),
        o
      );
    }
    async function D(e, t, n, a, i, l) {
      var s = e.getState(),
        u = a.handshakeSteps;
      if (s === o("WATheiaRaTls").WATheiaRaTlsState.CONNECTED.valueOf()) {
        return;
      }
      if (a.handshakeSteps >= _)
        throw r("err")(
          "RA-TLS handshake did not connect after " +
            String(a.handshakeSteps) +
            " steps",
        );
      var c = u + 1;
      var d;
      try {
        d = await x(n, l);
      } catch (n) {
        throw (ne(n), n);
      }
      ((a.receivedBytes += d.length), z(d));
      var m = e.performHandshake(p, d, p);
      return (
        $({ handshakeID: i, metrics: a, result: m, session: e, socket: t }),
        D(e, t, n, a, i, l)
      );
    }
    async function x(e, t) {
      var n = t - Date.now(),
        o = n <= g,
        a = Math.max(0, Math.min(g, n)),
        i = null,
        l = new Promise(function (e, t) {
          i = self.setTimeout(function () {
            t(
              o
                ? r("err")(
                    "RA-TLS handshake exceeded its overall deadline of " +
                      h +
                      " ms",
                  )
                : r("err")(
                    "RA-TLS WebSocket timed out waiting for a server flight after " +
                      a +
                      " ms",
                  ),
            );
          }, a);
        });
      try {
        return await Promise.race([e.read(), l]);
      } finally {
        i != null && self.clearTimeout(i);
      }
    }
    function $(e) {
      var t = e.handshakeID,
        n = e.metrics,
        a = e.result,
        i = e.session,
        l = e.socket;
      ((n.handshakeSteps += 1),
        (n.finalAdditionalErrorCode = a.additionalErrorCode));
      var s = n.handshakeSteps,
        u = i.getState();
      if (
        (z(a.sendBuffer),
        U(a),
        (n.sentBytes += M(l, a.sendBuffer, t, s)),
        u === o("WATheiaRaTls").WATheiaRaTlsState.ERROR.valueOf())
      )
        throw (
          U(a),
          r("err")(
            "RA-TLS handshake failed with code " +
              String(a.additionalErrorCode),
          )
        );
    }
    function P(e, t) {
      var n = [],
        o = [],
        a = null,
        i = function () {
          for (; n.length > 0 && o.length > 0; ) {
            var e = n.shift(),
              t = o.shift();
            e != null && t != null && t.resolve(e);
          }
        },
        l = function (t) {
          for (a = t; o.length > 0; ) {
            var e = o.shift();
            e != null && e.reject(t);
          }
        },
        s = function (t) {
          N(t.data)
            .then(function (e) {
              e.length > 0 && (n.push(e), i());
            })
            .catch(function (e) {
              (r("vulture")("cJb3nL6S3MPMf8ehr8WFeS07W2U="),
                l(r("getErrorSafe")(e)));
            });
        },
        u = function (t) {
          (r("vulture")("G62Md_uRbepTIf37E5qAHQ-AQAU="),
            l(r("err")("RA-TLS WebSocket read failed")));
        },
        c = function (t) {
          (r("vulture")("WI8uadyTgdvSZ7r_WCeXbQgGZPk="), l(O(t)));
        };
      return (
        e.addEventListener("message", s),
        e.addEventListener("error", u),
        e.addEventListener("close", c),
        {
          read: function () {
            var e = n.shift();
            return e != null
              ? Promise.resolve(e)
              : a != null
                ? Promise.reject(a)
                : new Promise(function (e, t) {
                    o.push({ resolve: e, reject: t });
                  });
          },
          dispose: function () {
            (e.removeEventListener("message", s),
              e.removeEventListener("error", u),
              e.removeEventListener("close", c),
              l(r("err")("RA-TLS WebSocket byte reader disposed")));
          },
        }
      );
    }
    async function N(e) {
      if (e instanceof ArrayBuffer) return new Uint8Array(e);
      if (Blob !== void 0 && e instanceof Blob)
        return new Uint8Array(await e.arrayBuffer());
      throw r("err")("RA-TLS WebSocket returned non-binary data");
    }
    function M(e, t, n, r) {
      if (t.length === 0) return 0;
      try {
        e.send(t);
      } catch (e) {
        throw e;
      }
      return t.length;
    }
    function w(e, t, n) {
      return {
        attestationBundleCount: n.attestationBundleCount,
        clientPolicy: e,
        endpoint: v,
        finalAdditionalErrorCode: t.finalAdditionalErrorCode,
        handshakeSteps: t.handshakeSteps,
        localServiceTransparencyStreamCount:
          n.localServiceTransparencyStreamCount,
        receivedBytes: t.receivedBytes,
        sentBytes: t.sentBytes,
        state: "CONNECTED",
      };
    }
    function A(e) {
      var t = e.getLocalServiceTransparencyReport();
      return {
        attestationBundleCount: e.getAttestationBundles().length,
        localServiceTransparencyStreamCount: Object.keys(t).length,
      };
    }
    function F(e, t) {
      e != null && e.readyState !== WebSocket.CLOSED && e.close();
    }
    function O(e) {
      return (
        r("vulture")("AI-uJmOC6CCmrr4R6_RGAuMQH0M="),
        r("err")("RA-TLS WebSocket closed " + Z(e))
      );
    }
    function B(e) {
      try {
        var t = new URL(e),
          n = [];
        t.searchParams.forEach(function (e, t) {
          n.push(t);
        });
        var r = t.searchParams.get("x-tee-node-token");
        return {
          host: t.host,
          nodeTokenLength: r == null ? 0 : r.length,
          nodeTokenPresent: r != null && r.length > 0,
          pathname: t.pathname,
          protocol: t.protocol,
          redacted: v,
          searchParamNames: n.sort(),
        };
      } catch (e) {
        return { error: ne(e), redacted: v };
      }
    }
    function W(e) {
      return e == null
        ? null
        : {
            binaryType: e.binaryType,
            bufferedAmount: e.bufferedAmount,
            readyState: e.readyState,
            readyStateName: ee(e.readyState),
            url: v,
          };
    }
    function q(e) {
      return {
        finalAdditionalErrorCode: e.finalAdditionalErrorCode,
        handshakeSteps: e.handshakeSteps,
        receivedBytes: e.receivedBytes,
        sentBytes: e.sentBytes,
      };
    }
    function U(e) {
      return {
        additionalErrorCode: e.additionalErrorCode,
        recvBuffer: Q(e.recvBuffer),
        sendBuffer: Q(e.sendBuffer),
        state: e.state,
        stateName: te(e.state),
        transparencyReportDataBuffer: Q(e.transparencyReportDataBuffer),
      };
    }
    function V(e, t) {
      var n = Date.now();
      return {
        currentPhase: "created",
        handshakeID: e,
        onPhase: t,
        phaseStartedAtMs: n,
        sequence: 0,
        startedAtMs: n,
      };
    }
    function H(e, t, n) {
      var r = Date.now(),
        o = r - e.phaseStartedAtMs,
        a = r - e.startedAtMs;
      ((e.sequence += 1),
        e.onPhase == null ||
          e.onPhase({ phase: t, phaseElapsedMs: o, totalElapsedMs: a }),
        (e.currentPhase = t),
        (e.phaseStartedAtMs = r));
    }
    function G(e, t, n, r, o, a, i) {}
    function z(e) {
      return babelHelpers.extends(
        { bytes: Q(e) },
        o("WAWebDebugTlsRecordParser").parseTLSRecords(e),
      );
    }
    function j(e) {
      if (e == null) return null;
      try {
        return K(e.getState());
      } catch (e) {
        return { error: ne(e), state: null, stateName: "unavailable" };
      }
    }
    function K(e) {
      return { state: e, stateName: te(e) };
    }
    function Q(e) {
      var t = Math.min(e.length, y);
      if (e.length <= y)
        return { length: e.length, previewHex: X(e, 0, t), previewLength: t };
      var n = Math.max(t, e.length - y);
      return {
        length: e.length,
        previewHex: X(e, 0, t),
        previewLength: t,
        tailHex: X(e, n, e.length),
        tailLength: e.length - n,
        truncatedBytes: n - t,
      };
    }
    function X(e, t, n) {
      for (var r = [], o = t; o < n; o++)
        r.push(e[o].toString(16).padStart(2, "0"));
      return r.join("");
    }
    function Y(e) {
      return e instanceof ArrayBuffer
        ? "ArrayBuffer"
        : Blob !== void 0 && e instanceof Blob
          ? "Blob"
          : typeof e;
    }
    function J(e) {
      return (
        r("vulture")("SP5O8hczvOr2FSnm6WFjbdVHrUE="),
        CloseEvent !== void 0 && e instanceof CloseEvent
          ? {
              code: e.code,
              reason: e.reason,
              type: e.type,
              wasClean: e.wasClean,
            }
          : { type: e.type }
      );
    }
    function Z(e) {
      var t;
      r("vulture")("-ILB6KCusNt_azA0T9EKbVxmEBE=");
      var n = J(e);
      return n.code == null
        ? n.type
        : n.type +
            " code=" +
            String(n.code) +
            " wasClean=" +
            String(n.wasClean) +
            " reason=" +
            ((t = n.reason) != null ? t : "");
    }
    function ee(e) {
      var t;
      return (t = C[e]) != null ? t : "UNKNOWN";
    }
    function te(e) {
      var t;
      return (t = b[e]) != null ? t : "UNKNOWN";
    }
    function ne(e) {
      return e instanceof Error
        ? { message: e.message, name: e.name, stack: e.stack }
        : { message: String(e) };
    }
    ((l.checkTheiaRaTlsHandshake = R), (l.openTheiaRaTlsConnection = L));
  },
  98,
);
