__d(
  "WAWebWWAITeeTransport",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebProtobufsAITee.pb",
    "WAWebTeeClientProvider",
    "WAWebTeeRequestBuilder",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = new Set([
        (u = o("WAWebProtobufsAITee.pb")).TEEResponseStatus.SUCCESS,
        u.TEEResponseStatus.SUCCESS_NO_RESPONSE,
        u.TEEResponseStatus.SUCCESS_RATE_LIMITED,
      ]),
      d = new Set([
        u.TEEResponseStatus.FAILED_LOW_CONFIDENCE,
        u.TEEResponseStatus.FAILED_TOO_MANY_TOKENS,
        u.TEEResponseStatus.FAILED_VIOLATION,
        u.TEEResponseStatus.FAILED_UNKNOWN,
        u.TEEResponseStatus.FAILURE_NO_RESPONSE,
        u.TEEResponseStatus.FAILED_CANNED_RESPONSE,
        u.TEEResponseStatus.FAILURE_INCOMPLETE_RESPONSE,
      ]),
      m = (function () {
        function t() {}
        var n = t.prototype;
        return (
          (n.sendRequest = function (t) {
            var e = o("WAWebTeeRequestBuilder").buildWriteWithAIRequest(
              t.text,
              t.tone,
              t.numSuggestions,
            );
            return this.$1(e, t);
          }),
          (n.isAvailable = function () {
            try {
              return o("WAWebTeeClientProvider").getClient() != null;
            } catch (t) {
              return (
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[WWAI][TEE] Client unavailable",
                      ])),
                  )
                  .sendLogs("wwai-tee-client-unavailable"),
                !1
              );
            }
          }),
          (n.getName = function () {
            return "TeeWWAITransport";
          }),
          (n.$1 = async function (t, n) {
            var e = o("WAWebTeeClientProvider").getClient(),
              a = e.sendRequest(t),
              i = [],
              l = new Set(),
              u = !1,
              m = !1,
              p;
            try {
              for (
                var _ = babelHelpers.asyncIterator(a), f;
                (u = !(f = await _.next()).done);
                u = !1
              ) {
                var g = f.value;
                {
                  var h,
                    y = (h = g.commonMetadata) == null ? void 0 : h.status;
                  if (y == null)
                    throw r("err")("TEE response is missing a status");
                  var C = g.wwaiResponse;
                  if (C != null && C.suggestions.length > 0)
                    for (var b of C.suggestions)
                      l.has(b) || (l.add(b), i.push(b));
                  if (c.has(y)) break;
                  if (d.has(y))
                    throw r("err")(
                      "TEE request failed with status " + String(y),
                    );
                }
              }
            } catch (e) {
              ((m = !0), (p = e));
            } finally {
              try {
                u && _.return != null && (await _.return());
              } finally {
                if (m) throw p;
              }
            }
            var v = o("WATimeUtils").unixTime(),
              S = i.map(function (e, t) {
                return {
                  text: e,
                  tone: n.tone,
                  requestId: n.requestId,
                  timestamp: v + t,
                };
              });
            return (
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[WWAI][TEE] Received ",
                    " suggestions",
                  ])),
                String(S.length),
              ),
              { suggestions: S, requestId: n.requestId, inProgress: !1 }
            );
          }),
          t
        );
      })();
    l.default = m;
  },
  98,
);
