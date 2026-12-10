__d(
  "WAWebTeeScheduledTestRequest",
  [
    "WABase64",
    "WALogger",
    "WATimeUtils",
    "WAWebChatThreadLoggingUtils",
    "WAWebTeeErrors",
    "WAWebTeeRequestConfig",
    "WAWebTeeRequestWamEvent",
    "WAWebTeeTestRequest",
    "WAWebUserPrefsMultiDevice",
    "WAWebWamEnumTeeRequestType",
    "WAWebWamEnumTeeResponseResult",
    "WAWebWamEnumTeeResponseResultSubtype",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 4e3,
      c = 6e3,
      d = 8e3,
      m = 12e3,
      p = "abcdefghijklmnopqrstuvwxyz",
      _ = 100,
      f = {
        SUCCESS: o("WAWebWamEnumTeeResponseResultSubtype")
          .TEE_RESPONSE_RESULT_SUBTYPE.BOT_RESPONSE_EXPECTED,
        SUCCESS_NO_RESPONSE: o("WAWebWamEnumTeeResponseResultSubtype")
          .TEE_RESPONSE_RESULT_SUBTYPE.BOT_RESPONSE_DECLINED,
        SUCCESS_RATE_LIMITED: o("WAWebWamEnumTeeResponseResultSubtype")
          .TEE_RESPONSE_RESULT_SUBTYPE.UNKNOWN,
      };
    async function g() {
      var t = o("WATimeUtils").monotonicTime(),
        n = R(S(u, c)),
        a = null,
        i = null;
      try {
        a = await o("WAWebTeeTestRequest").sendTeeTestRequest({
          env: o("WAWebTeeRequestConfig").DEFAULT_TEE_ENV,
          maxTokens: S(d, m),
          message: n,
          sendLogs: !1,
        });
      } catch (t) {
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[TEE][test-request] scheduled request failed",
              ])),
          )
          .catching(r("getErrorSafe")(t)),
          t instanceof o("WAWebTeeErrors").TeeTestRequestError && (i = t));
      }
      await h({
        failure: i,
        result: a,
        roundTripMs: o("WATimeUtils").monotonicTimeSince(t),
      });
    }
    async function h(e) {
      var t = e.failure,
        n = e.result,
        r = e.roundTripMs,
        a = new (o("WAWebTeeRequestWamEvent").TeeRequestWamEvent)({
          teeRequestType: o("WAWebWamEnumTeeRequestType").TEE_REQUEST_TYPE
            .TEST_REQUEST,
          teeResponseResult: o("WAWebWamEnumTeeResponseResult")
            .TEE_RESPONSE_RESULT.FAILURE_OTHER_REASON,
        });
      if (n != null) {
        var i = v(n);
        (i != null
          ? ((a.teeResponseResult = o(
              "WAWebWamEnumTeeResponseResult",
            ).TEE_RESPONSE_RESULT.SUCCESS),
            (a.teeResponseResultSubtype = i))
          : (a.teeResponseResult = o(
              "WAWebWamEnumTeeResponseResult",
            ).TEE_RESPONSE_RESULT.FAILURE_TEE_RESPONSE_STATUS_FAILED),
          (a.teeTimeToLastToken = r),
          (a.teeResponseSize = b(n.responseBytes)),
          await y({
            event: a,
            identifier: n.identifier,
            requestBytes: n.requestBytes,
          }));
      } else
        t != null &&
          ((a.teeResponseResult = t.failure),
          await y({
            event: a,
            identifier: t.identifier,
            requestBytes: t.requestBytes,
          }));
      a.commit();
    }
    async function y(e) {
      var t = e.event,
        n = e.identifier,
        r = e.requestBytes;
      if ((r != null && (t.teeRequestSize = b(r)), n != null)) {
        var o = await C(n);
        o != null && (t.teeRequestId = o);
      }
    }
    async function C(e) {
      try {
        var t = await o(
          "WAWebUserPrefsMultiDevice",
        ).getChatThreadLoggingSecretB64();
        if (t == null) return;
        var n = o("WABase64").decodeB64(t);
        return n.byteLength === 0
          ? void 0
          : await o("WAWebChatThreadLoggingUtils").generateMessageIDHMAC(n, e);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[TEE][test-request] request ID hashing failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
        return;
      }
    }
    function b(e) {
      return Math.ceil(e / _) * _;
    }
    function v(e) {
      return e.identifierMatches
        ? e.status == null
          ? o("WAWebWamEnumTeeResponseResultSubtype")
              .TEE_RESPONSE_RESULT_SUBTYPE.UNKNOWN
          : f[e.status]
        : null;
    }
    function S(e, t) {
      var n = crypto.getRandomValues(new Uint32Array(1)),
        r = n[0];
      return e + (r % (t - e + 1));
    }
    function R(e) {
      return Array.from(
        crypto.getRandomValues(new Uint8Array(e)),
        function (e) {
          return p[e % p.length];
        },
      ).join("");
    }
    l.sendScheduledTeeTestRequest = g;
  },
  98,
);
