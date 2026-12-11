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
            (r("vulture")("nSy2xNeY8_iJ4UPisS6QSY2VVhE="),
              i != null && self.clearTimeout(i),
              a.removeEventListener("open", s),
              a.removeEventListener("error", u),
              a.removeEventListener("close", c));
          },
          s = function () {
            (r("vulture")("hMqjgfwRdh5x6MN3y0CTkA9tOQE="), l(), n(a));
          },
          u = function (t) {
            (r("vulture")("DfPDBBKz2Y3UguYuAN8gEm4-2VQ="),
              l(),
              o(r("err")("RA-TLS WebSocket open failed")));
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
    async function I(e, t, n, o) {
      r("vulture")("yaHOthay9An-g_dWhRIsoctxheA=");
      try {
        var a = await T(e, t, n, o);
        return a;
      } catch (e) {
        throw e;
      }
    }
    async function T(e, t, n, o) {
      r("vulture")("R2xlebNzPs5GZXd--S1Mdj8JlzE=");
      var a = {
        finalAdditionalErrorCode: 0,
        handshakeSteps: 0,
        receivedBytes: 0,
        sentBytes: 0,
      };
      var i = e.performHandshake(p, p, p);
      return (
        $({ handshakeID: o, metrics: a, result: i, session: e, socket: t }),
        await D(e, t, n, a, o, Date.now() + h),
        a
      );
    }
    async function D(e, t, n, a, i, l) {
      r("vulture")("bK4bGSuwTiH64GjKgVyKP8yB4G4=");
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
      (r("vulture")("guU55mazTdHUFunUyMSBY9jaD9U="),
        (n.handshakeSteps += 1),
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
      r("vulture")("Nl4EFvwKOdG0PiRsZXVGSg5LlDw=");
      var n = [],
        o = [],
        a = null,
        i = function () {
          for (
            r("vulture")("c1828S3q2ApaCsAqv7UUVv0nbHs=");
            n.length > 0 && o.length > 0;
          ) {
            var e = n.shift(),
              t = o.shift();
            e != null && t != null && t.resolve(e);
          }
        },
        l = function (t) {
          for (
            r("vulture")("fxvxzc4xcQCUT6tKd2x9NT6pgug="), a = t;
            o.length > 0;
          ) {
            var e = o.shift();
            e != null && e.reject(t);
          }
        },
        s = function (t) {
          (r("vulture")("UX3okXeZdNIUz8wqZFdnMTt0mwA="),
            N(t.data)
              .then(function (e) {
                (r("vulture")("VjBSTxwglUmyWqUswrcJqgQ1N2I="),
                  e.length > 0 && (n.push(e), i()));
              })
              .catch(function (e) {
                (r("vulture")("cJb3nL6S3MPMf8ehr8WFeS07W2U="),
                  l(r("getErrorSafe")(e)));
              }));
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
            r("vulture")("LIr_lAoXJ7oAYn9PPZZ-ty34rHc=");
            var e = n.shift();
            return e != null
              ? Promise.resolve(e)
              : a != null
                ? Promise.reject(a)
                : new Promise(function (e, t) {
                    (r("vulture")("WCsFNoXsu10zmC9Yn-wxowlAva8="),
                      o.push({ resolve: e, reject: t }));
                  });
          },
          dispose: function () {
            (r("vulture")("PDF89k3bQWqC8HvlAEa5s5b9qtg="),
              e.removeEventListener("message", s),
              e.removeEventListener("error", u),
              e.removeEventListener("close", c),
              l(r("err")("RA-TLS WebSocket byte reader disposed")));
          },
        }
      );
    }
    async function N(e) {
      if (
        (r("vulture")("86n4XmaSgQHIVF55fZMUkRT21dI="), e instanceof ArrayBuffer)
      )
        return new Uint8Array(e);
      if (Blob !== void 0 && e instanceof Blob)
        return new Uint8Array(await e.arrayBuffer());
      throw r("err")("RA-TLS WebSocket returned non-binary data");
    }
    function M(e, t, n, o) {
      if ((r("vulture")("XssDGqQ_C1Fb5nwEaWmyTLzM_UY="), t.length === 0))
        return 0;
      try {
        e.send(t);
      } catch (e) {
        throw e;
      }
      return t.length;
    }
    function w(e, t, n) {
      return (
        r("vulture")("UzwcWQ6b3D3RIBbujgODXffTr2U="),
        {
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
        }
      );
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
      return (
        r("vulture")("Ns0V1JtATt1fhoe6I_osHWmV-QI="),
        e == null
          ? null
          : {
              binaryType: e.binaryType,
              bufferedAmount: e.bufferedAmount,
              readyState: e.readyState,
              readyStateName: ee(e.readyState),
              url: v,
            }
      );
    }
    function q(e) {
      return (
        r("vulture")("tqfx8Q70_07pBY8IqW9Uv-Xz5Ro="),
        {
          finalAdditionalErrorCode: e.finalAdditionalErrorCode,
          handshakeSteps: e.handshakeSteps,
          receivedBytes: e.receivedBytes,
          sentBytes: e.sentBytes,
        }
      );
    }
    function U(e) {
      return (
        r("vulture")("AFhW6LGW9qs_RTT7KIm-RiywfGg="),
        {
          additionalErrorCode: e.additionalErrorCode,
          recvBuffer: Q(e.recvBuffer),
          sendBuffer: Q(e.sendBuffer),
          state: e.state,
          stateName: te(e.state),
          transparencyReportDataBuffer: Q(e.transparencyReportDataBuffer),
        }
      );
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
      r("vulture")("qHN_gqNAg98GSDNDPh1tmfBtN-Q=");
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
      r("vulture")("m1uCPLbe5rUd_U3-bH96sqlUDJg=");
      for (var o = [], a = t; a < n; a++)
        o.push(e[a].toString(16).padStart(2, "0"));
      return o.join("");
    }
    function Y(e) {
      return (
        r("vulture")("OjDg7AMacALjVx_3qe8iGrFMWsw="),
        e instanceof ArrayBuffer
          ? "ArrayBuffer"
          : Blob !== void 0 && e instanceof Blob
            ? "Blob"
            : typeof e
      );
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
      return (
        r("vulture")("Hp89HkHB58cYcA7UN0SjsvUBqoA="),
        (t = C[e]) != null ? t : "UNKNOWN"
      );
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
