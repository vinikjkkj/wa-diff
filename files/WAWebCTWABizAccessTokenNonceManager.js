__d(
  "WAWebCTWABizAccessTokenNonceManager",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseRetryLoop",
    "WAPromiseTimeout",
    "WAResolvable",
    "WASmaxBizAccessTokenRequestSilentNonceRPC",
    "WAWebCTWAGatingUtils",
    "WAWebQplFlowWrapper",
    "justknobx",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("qpl")._(1029383287, "3456"),
      d = 250,
      m = 1e3,
      p = null;
    function _(e) {
      if (p != null && e !== !0) return p.promise;
      var t = o(
          "WAWebCTWAGatingUtils",
        ).adAccountTokenNoncePushWaitTimeoutSeconds(),
        n = o("WAWebCTWAGatingUtils").adAccountTokenNonceMaxRetries(),
        a = r("justknobx")._("8599");
      (o("WAWebQplFlowWrapper").QPL.markerStart(c),
        o("WAWebQplFlowWrapper").QPL.markerAnnotate(c, {
          int: { fetch_nonce_max_retries: n, fetch_nonce_timeout: t },
        }));
      var i = n,
        l = function (r) {
          return (
            o("WAWebQplFlowWrapper").QPL.markerAnnotate(c, {
              int: { fetch_nonce_retry: n - i },
            }),
            o("WAPromiseTimeout")
              .promiseTimeout(f(a), t * 1e3)
              .then(function (e) {
                r(e);
              })
              .catch(function (e) {
                var t = i > 0;
                if ((i--, !t))
                  throw (
                    e instanceof o("WACustomError").TimeoutError
                      ? (o("WAWebQplFlowWrapper").QPL.markerEnd(c, 105),
                        (p = null))
                      : a && o("WAWebQplFlowWrapper").QPL.markerEnd(c, 3),
                    e
                  );
              })
          );
        },
        s = new (o("WAPromiseRetryLoop").PromiseRetryLoop)({
          code: l,
          name: "fetchAdAccountNonce",
          timer: { algo: { first: d, type: "exponential" }, max: m },
        });
      return (s.start(), s.promise());
    }
    function f(e) {
      o("WAWebQplFlowWrapper").QPL.markerPoint(c, "request_nonce_start");
      var t = (p = new (o("WAResolvable").Resolvable)());
      return o("WASmaxBizAccessTokenRequestSilentNonceRPC")
        .sendRequestSilentNonceRPC({})
        .then(function (e) {
          switch (e.name) {
            case "RequestSilentNonceResponseError":
              return (
                o("WAWebQplFlowWrapper").QPL.markerPoint(
                  c,
                  "request_nonce_end",
                ),
                o("WAWebQplFlowWrapper").QPL.markerEnd(c, 3),
                (p = null),
                { type: "error" }
              );
            case "RequestSilentNonceResponseRecoveryRequired":
              return (
                o("WAWebQplFlowWrapper").QPL.markerAnnotate(c, {
                  bool: { fetch_nonce_recovery_needed: !0 },
                }),
                o("WAWebQplFlowWrapper").QPL.markerPoint(
                  c,
                  "request_nonce_end",
                ),
                o("WAWebQplFlowWrapper").QPL.markerEnd(c, 3),
                (p = null),
                { emailMask: e.value.resultEmail, type: "recovery-required" }
              );
            default:
              return (
                e.name,
                o("WAWebQplFlowWrapper").QPL.markerPoint(
                  c,
                  "request_nonce_end",
                ),
                o("WAWebQplFlowWrapper").QPL.markerPoint(c, "push_nonce_start"),
                t.promise
              );
          }
        })
        .catch(function (t) {
          throw (
            o("WAWebQplFlowWrapper").QPL.markerPoint(c, "request_nonce_end"),
            e || o("WAWebQplFlowWrapper").QPL.markerEnd(c, 3),
            (p = null),
            t
          );
        });
    }
    function g() {
      p != null &&
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[ad-email] awaitPushNonce overwriting cachedNonce",
            ])),
        );
      var t = (p = new (o("WAResolvable").Resolvable)());
      return o("WAPromiseTimeout")
        .promiseTimeout(t.promise, S() * 1e3)
        .then(function (e) {
          return (p === t && (p = null), e);
        })
        .catch(function (e) {
          if (e instanceof o("WACustomError").TimeoutError)
            return (
              p === t && (p = null),
              o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[ad-email] silent nonce push timeout",
                  ])),
              ),
              { type: "error" }
            );
          throw e;
        });
    }
    function h(e) {
      p == null
        ? (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Received a biz token nonce without asking for it",
              ])),
          ),
          (p = null),
          o("WAWebQplFlowWrapper").QPL.markerStart(c),
          o("WAWebQplFlowWrapper").QPL.markerPoint(c, "push_nonce_end"),
          o("WAWebQplFlowWrapper").QPL.markerEnd(c, 216))
        : (p.resolve({ nonce: e, type: "success" }),
          o("WAWebQplFlowWrapper").QPL.markerPoint(c, "push_nonce_end"),
          o("WAWebQplFlowWrapper").QPL.markerEnd(c, 2));
    }
    function y(e) {
      (p == null && (p = new (o("WAResolvable").Resolvable)()),
        p.resolve({ nonce: e, type: "success" }));
    }
    function C() {
      var e;
      return ((e = p) == null ? void 0 : e.isSettled) === !0;
    }
    function b() {
      p = null;
    }
    function v(e) {
      return e;
    }
    function S() {
      return (
        o("WAWebCTWAGatingUtils").adAccountTokenNoncePushWaitTimeoutSeconds() *
        (o("WAWebCTWAGatingUtils").adAccountTokenNonceMaxRetries() + 1)
      );
    }
    ((l.fetchNonce = _),
      (l.awaitPushNonce = g),
      (l.setNonceFromPushNotification = h),
      (l.setNonceFromRecoveryCode = y),
      (l.hasUnusedNonce = C),
      (l.markNonceAsUsed = b),
      (l.castToNonce = v),
      (l.getMaximumNonceFetchTimeoutSeconds = S));
  },
  98,
);
