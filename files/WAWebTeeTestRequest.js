__d(
  "WAWebTeeTestRequest",
  [
    "WALogger",
    "WAWebTeeEnums",
    "WAWebTeeInnerHttp",
    "WAWebTeeRaTlsConnection",
    "WAWebTeeRequestConfig",
    "WAWebTeeTestRequestProto",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 6e4,
      c = "latency";
    async function d(t) {
      var n = t.env,
        a = t.maxTokens,
        i = t.message,
        l = t.onPhase,
        s = await o("WAWebTeeRaTlsConnection").openTheiaRaTlsConnection({
          clientPolicy: o("WAWebTeeRequestConfig").getTeeRequestConfig(n)
            .clientPolicy,
          env: n,
          onPhase: l,
          shouldVerifyCert: !0,
        });
      try {
        return await m({ connection: s, env: n, maxTokens: a, message: i });
      } catch (t) {
        throw (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[TEE][test-request] failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("tee-test-request-failed"),
          t
        );
      } finally {
        s.close();
      }
    }
    async function m(e) {
      var t,
        n = e.connection,
        a = e.env,
        i = e.maxTokens,
        l = e.message,
        u = n.logPhase,
        d = n.reader,
        m = n.session,
        _ = n.socket,
        g = crypto.randomUUID(),
        h = Date.now(),
        y = o("WAWebTeeTestRequestProto").encodeTeeTestRequest({
          identifier: g,
          maxTokens: i,
          message: l,
          nowMs: h,
          testCase: c,
        }),
        C = m.tlsEncapsulate(o("WAWebTeeInnerHttp").buildInferenceRequest(y));
      if (C == null)
        throw r("err")(
          "RA-TLS session refused to encapsulate the test request",
        );
      (_.send(C),
        u("test-request.sent", { requestBytes: y.length, tlsBytes: C.length }));
      var b = await p(m, d),
        v = Date.now() - h;
      if (
        (u("test-request.response", {
          bodyBytes: b.body.length,
          httpStatus: b.status,
        }),
        b.status !== 200)
      )
        throw r("err")("TEE answered the test request with HTTP " + b.status);
      var S = o("WAWebTeeTestRequestProto").decodeTeeTestResponse(b.body),
        R = f({
          env: a,
          httpStatus: b.status,
          identifier: g,
          response: S,
          roundTripMs: v,
        });
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[TEE][test-request] status=",
              " responseLength=",
              " roundTripMs=",
              "",
            ])),
          (t = R.status) != null ? t : "none",
          R.responseLength,
          v,
        ),
        R
      );
    }
    async function p(e, t, n, a) {
      var i;
      (n === void 0 && (n = Date.now() + u),
        a === void 0 && (a = new Uint8Array(0)));
      var l = await _(t, n),
        s = e.tlsDecapsulate(l),
        c = s.data,
        d = s.resultCode;
      if (c == null) throw r("err")("RA-TLS decapsulate failed with code " + d);
      var m = h(a, c);
      return (i = o("WAWebTeeInnerHttp").parseInnerHttpResponse(m)) != null
        ? i
        : p(e, t, n, m);
    }
    async function _(e, t) {
      var n = null,
        o = new Promise(function (e, o) {
          n = self.setTimeout(
            function () {
              return o(
                r("err")(
                  "TEE did not answer the test request within " + u + " ms",
                ),
              );
            },
            Math.max(0, t - Date.now()),
          );
        });
      try {
        return await Promise.race([e.read(), o]);
      } finally {
        n != null && self.clearTimeout(n);
      }
    }
    function f(e) {
      var t,
        n = e.env,
        r = e.httpStatus,
        o = e.identifier,
        a = e.response,
        i = e.roundTripMs,
        l = (t = a.response) != null ? t : "";
      return {
        env: n,
        httpStatus: r,
        identifier: o,
        identifierMatches: a.identifier === o,
        responseLength: l.length,
        responsePreview: l.slice(0, 80),
        roundTripMs: i,
        status: g(a.status),
      };
    }
    function g(e) {
      if (e == null) return null;
      var t = o("WAWebTeeEnums").TEEResponseStatus.cast(e);
      return t == null
        ? String(e)
        : o("WAWebTeeEnums").TEEResponseStatus.getName(t);
    }
    function h(e, t) {
      var n = new Uint8Array(e.length + t.length);
      return (n.set(e), n.set(t, e.length), n);
    }
    l.sendTeeTestRequest = d;
  },
  98,
);
