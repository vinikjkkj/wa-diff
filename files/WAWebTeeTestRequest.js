__d(
  "WAWebTeeTestRequest",
  [
    "WACustomError",
    "WALogger",
    "WAWebTeeConnectionPhase",
    "WAWebTeeEnums",
    "WAWebTeeErrors",
    "WAWebTeeInnerHttp",
    "WAWebTeeRaTlsConnection",
    "WAWebTeeRequestConfig",
    "WAWebTeeTestRequestProto",
    "WAWebWamEnumTeeResponseResult",
    "err",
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
      p = 6e4,
      _ = "latency",
      f =
        ((e = {}),
        (e[
          (d = o(
            "WAWebTeeConnectionPhase",
          )).TEE_CONNECTION_PHASE.NODE_TOKEN_FETCH_START
        ] = (m = o(
          "WAWebWamEnumTeeResponseResult",
        )).TEE_RESPONSE_RESULT.FAILURE_NODE_TOKEN_FETCH_FAILED),
        (e[d.TEE_CONNECTION_PHASE.WASM_LOAD_START] =
          m.TEE_RESPONSE_RESULT.FAILURE_SETUP_ERROR),
        (e[d.TEE_CONNECTION_PHASE.WEBSOCKET_OPEN_START] =
          m.TEE_RESPONSE_RESULT.FAILURE_NETWORK_ERROR),
        (e[d.TEE_CONNECTION_PHASE.TLS_HANDSHAKE_START] =
          m.TEE_RESPONSE_RESULT.FAILURE_HANDSHAKE_FAILED),
        e);
    async function g(e) {
      var t = e.env,
        n = e.maxTokens,
        a = e.message,
        i = e.onPhase,
        l = e.sendLogs,
        c = l === void 0 ? !0 : l,
        d = {
          failure: o("WAWebWamEnumTeeResponseResult").TEE_RESPONSE_RESULT
            .FAILURE_SETUP_ERROR,
          identifier: null,
          requestBytes: null,
        },
        m = function (t) {
          var e;
          ((d.failure = (e = f[t.phase]) != null ? e : d.failure),
            i == null || i(t));
        },
        p;
      try {
        p = await o("WAWebTeeRaTlsConnection").openTheiaRaTlsConnection({
          clientPolicy: o("WAWebTeeRequestConfig").getTeeRequestConfig(t)
            .clientPolicy,
          env: t,
          onPhase: m,
          sendLogs: c,
          shouldVerifyCert: !0,
        });
      } catch (e) {
        throw b(e, d);
      }
      try {
        return await h({
          connection: p,
          env: t,
          maxTokens: n,
          message: a,
          progress: d,
        });
      } catch (e) {
        throw (
          c
            ? o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[TEE][test-request] failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("tee-test-request-failed")
            : o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[TEE][test-request] failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
          b(e, d)
        );
      } finally {
        p.close();
      }
    }
    async function h(e) {
      var t,
        n = e.connection,
        a = e.env,
        i = e.maxTokens,
        l = e.message,
        s = e.progress,
        u = n.logPhase,
        d = n.reader,
        m = n.session,
        p = n.socket,
        f = crypto.randomUUID(),
        g = Date.now();
      s.failure = o(
        "WAWebWamEnumTeeResponseResult",
      ).TEE_RESPONSE_RESULT.FAILURE_OTHER_REASON;
      var h = o("WAWebTeeTestRequestProto").encodeTeeTestRequest({
        identifier: f,
        maxTokens: i,
        message: l,
        nowMs: g,
        testCase: _,
      });
      ((s.identifier = f),
        (s.requestBytes = h.length),
        (s.failure = o(
          "WAWebWamEnumTeeResponseResult",
        ).TEE_RESPONSE_RESULT.FAILURE_TLS_ENCAPSULATION_ERROR));
      var C = m.tlsEncapsulate(o("WAWebTeeInnerHttp").buildInferenceRequest(h));
      if (C == null)
        throw r("err")(
          "RA-TLS session refused to encapsulate the test request",
        );
      (p.send(C),
        (s.failure = o(
          "WAWebWamEnumTeeResponseResult",
        ).TEE_RESPONSE_RESULT.FAILURE_NO_RESPONSE),
        u("test-request.sent", { requestBytes: h.length, tlsBytes: C.length }));
      var b = await y(m, d),
        v = Date.now() - g;
      if (
        (u("test-request.response", {
          bodyBytes: b.body.length,
          httpStatus: b.status,
        }),
        b.status !== 200)
      )
        throw (
          (s.failure = o(
            "WAWebWamEnumTeeResponseResult",
          ).TEE_RESPONSE_RESULT.FAILURE_TEE_HTTP_RESPONSE_STATUS_CODE_ERROR),
          r("err")("TEE answered the test request with HTTP " + b.status)
        );
      s.failure = o(
        "WAWebWamEnumTeeResponseResult",
      ).TEE_RESPONSE_RESULT.FAILURE_MALFORMED_RESPONSE_PROTO;
      var R = o("WAWebTeeTestRequestProto").decodeTeeTestResponse(b.body),
        L = S({
          env: a,
          httpStatus: b.status,
          identifier: f,
          response: R,
          requestBytes: h.length,
          responseBytes: b.body.length,
          roundTripMs: v,
        });
      return (
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[TEE][test-request] status=",
              " responseLength=",
              " roundTripMs=",
              "",
            ])),
          (t = L.status) != null ? t : "none",
          L.responseLength,
          v,
        ),
        L
      );
    }
    async function y(e, t, n, r) {
      var a;
      (n === void 0 && (n = Date.now() + p),
        r === void 0 && (r = new Uint8Array(0)));
      var i = await C(t, n),
        l = e.tlsDecapsulate(i),
        s = l.data,
        u = l.resultCode;
      if (s == null) throw new (o("WAWebTeeErrors").TeeDecapsulationError)(u);
      var c = L(r, s);
      return (a = o("WAWebTeeInnerHttp").parseInnerHttpResponse(c)) != null
        ? a
        : y(e, t, n, c);
    }
    async function C(e, t) {
      var n = null,
        r = new Promise(function (e, r) {
          n = self.setTimeout(
            function () {
              return r(
                new (o("WACustomError").TimeoutError)(
                  "TEE did not answer the test request within " + p + " ms",
                ),
              );
            },
            Math.max(0, t - Date.now()),
          );
        });
      try {
        return await Promise.race([e.read(), r]);
      } finally {
        n != null && self.clearTimeout(n);
      }
    }
    function b(e, t) {
      var n,
        a = t.failure,
        i = t.identifier,
        l = t.requestBytes;
      return new (o("WAWebTeeErrors").TeeTestRequestError)({
        cause: e,
        failure: (n = v(e)) != null ? n : a,
        identifier: i,
        message: r("getErrorSafe")(e).message,
        requestBytes: l,
      });
    }
    function v(e) {
      return e instanceof o("WACustomError").TimeoutError
        ? o("WAWebWamEnumTeeResponseResult").TEE_RESPONSE_RESULT
            .FAILURE_NO_RESPONSE_TIMEOUT
        : e instanceof o("WAWebTeeErrors").TeeDecapsulationError
          ? o("WAWebWamEnumTeeResponseResult").TEE_RESPONSE_RESULT
              .FAILURE_TLS_DECAPSULATION_ERROR
          : null;
    }
    function S(e) {
      var t,
        n = e.env,
        r = e.httpStatus,
        o = e.identifier,
        a = e.requestBytes,
        i = e.response,
        l = e.responseBytes,
        s = e.roundTripMs,
        u = (t = i.response) != null ? t : "";
      return {
        env: n,
        httpStatus: r,
        identifier: o,
        identifierMatches: i.identifier === o,
        requestBytes: a,
        responseBytes: l,
        responseLength: u.length,
        responsePreview: u.slice(0, 80),
        roundTripMs: s,
        status: R(i.status),
      };
    }
    function R(e) {
      if (e == null) return null;
      var t = o("WAWebTeeEnums").TEEResponseStatus.cast(e);
      return t == null
        ? String(e)
        : o("WAWebTeeEnums").TEEResponseStatus.getName(t);
    }
    function L(e, t) {
      var n = new Uint8Array(e.length + t.length);
      return (n.set(e), n.set(t, e.length), n);
    }
    l.sendTeeTestRequest = g;
  },
  98,
);
