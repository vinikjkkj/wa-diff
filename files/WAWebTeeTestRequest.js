__d(
  "WAWebTeeTestRequest",
  [
    "WACustomError",
    "WALogger",
    "WAWebTeeConnectionPhase",
    "WAWebTeeErrors",
    "WAWebTeeInnerHttp",
    "WAWebTeeSession",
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
        };
      try {
        return await o("WAWebTeeSession").withTeeConnection(
          { env: t, onPhase: m, sendLogs: c },
          async function (e) {
            try {
              return await h({
                connection: e,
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
                e
              );
            }
          },
        );
      } catch (e) {
        throw y(e, d);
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
        f = n.socket,
        g = crypto.randomUUID(),
        h = Date.now();
      s.failure = o(
        "WAWebWamEnumTeeResponseResult",
      ).TEE_RESPONSE_RESULT.FAILURE_OTHER_REASON;
      var y = o("WAWebTeeTestRequestProto").encodeTeeTestRequest({
        identifier: g,
        maxTokens: i,
        message: l,
        nowMs: h,
        testCase: _,
      });
      ((s.identifier = g),
        (s.requestBytes = y.length),
        (s.failure = o(
          "WAWebWamEnumTeeResponseResult",
        ).TEE_RESPONSE_RESULT.FAILURE_TLS_ENCAPSULATION_ERROR));
      var C = m.tlsEncapsulate(o("WAWebTeeInnerHttp").buildInferenceRequest(y));
      if (C == null)
        throw r("err")(
          "RA-TLS session refused to encapsulate the test request",
        );
      (f.send(C),
        (s.failure = o(
          "WAWebWamEnumTeeResponseResult",
        ).TEE_RESPONSE_RESULT.FAILURE_NO_RESPONSE),
        u("test-request.sent", { requestBytes: y.length, tlsBytes: C.length }));
      var v = await o("WAWebTeeSession").readInnerHttpReply({
          deadlineAtMs: Date.now() + p,
          parse: o("WAWebTeeInnerHttp").parseInnerHttpResponse,
          reader: d,
          session: m,
          timeoutMessage:
            "TEE did not answer the test request within " + p + " ms",
        }),
        S = Date.now() - h;
      if (
        (u("test-request.response", {
          bodyBytes: v.body.length,
          httpStatus: v.status,
        }),
        v.status !== 200)
      )
        throw (
          (s.failure = o(
            "WAWebWamEnumTeeResponseResult",
          ).TEE_RESPONSE_RESULT.FAILURE_TEE_HTTP_RESPONSE_STATUS_CODE_ERROR),
          r("err")("TEE answered the test request with HTTP " + v.status)
        );
      s.failure = o(
        "WAWebWamEnumTeeResponseResult",
      ).TEE_RESPONSE_RESULT.FAILURE_MALFORMED_RESPONSE_PROTO;
      var R = o("WAWebTeeTestRequestProto").decodeTeeTestResponse(v.body),
        L = b({
          env: a,
          httpStatus: v.status,
          identifier: g,
          response: R,
          requestBytes: y.length,
          responseBytes: v.body.length,
          roundTripMs: S,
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
          S,
        ),
        L
      );
    }
    function y(e, t) {
      var n,
        a = t.failure,
        i = t.identifier,
        l = t.requestBytes;
      return new (o("WAWebTeeErrors").TeeTestRequestError)({
        cause: e,
        failure: (n = C(e)) != null ? n : a,
        identifier: i,
        message: r("getErrorSafe")(e).message,
        requestBytes: l,
      });
    }
    function C(e) {
      return e instanceof o("WACustomError").TimeoutError
        ? o("WAWebWamEnumTeeResponseResult").TEE_RESPONSE_RESULT
            .FAILURE_NO_RESPONSE_TIMEOUT
        : e instanceof o("WAWebTeeErrors").TeeDecapsulationError
          ? o("WAWebWamEnumTeeResponseResult").TEE_RESPONSE_RESULT
              .FAILURE_TLS_DECAPSULATION_ERROR
          : null;
    }
    function b(e) {
      var t,
        n = e.env,
        r = e.httpStatus,
        a = e.identifier,
        i = e.requestBytes,
        l = e.response,
        s = e.responseBytes,
        u = e.roundTripMs,
        c = (t = l.response) != null ? t : "";
      return {
        env: n,
        httpStatus: r,
        identifier: a,
        identifierMatches: l.identifier === a,
        requestBytes: i,
        responseBytes: s,
        responseLength: c.length,
        responsePreview: c.slice(0, 80),
        roundTripMs: u,
        status: o("WAWebTeeSession").describeTeeResponseStatus(l.status),
      };
    }
    l.sendTeeTestRequest = g;
  },
  98,
);
