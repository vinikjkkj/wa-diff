__d(
  "WAWebFetchAdAccountToken",
  [
    "JSResourceForInteraction",
    "WACustomError",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseTimeout",
    "WAResolvable",
    "WASmaxBizCtwaAdAccountGetAccessTokenAndSessionCookiesRPC",
    "WAWebABProps",
    "WAWebAdAccountTokenThrottle",
    "WAWebCTWABizAccessTokenNonceManager",
    "WAWebCanonicalGating",
    "WAWebCanonicalUtils",
    "WAWebCommonAdsTypes",
    "WAWebFailureErrorCodes",
    "WAWebGraphQLServerError",
    "WAWebNoop",
    "WAWebNullFunc",
    "WAWebQplFlowWrapper",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebUserPrefsCTWA",
    "justknobx",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c() {
      return r("JSResourceForInteraction")(
        "WAWebBPAccessTokenAndSessionCookiesMutation",
      )
        .__setRef("WAWebFetchAdAccountToken")
        .load();
    }
    var d = r("qpl")._(1029388606, "2771");
    function m(e) {
      switch (e == null ? void 0 : e.elementValue) {
        case "Weak":
          return o("WAWebCommonAdsTypes").WAAIdentityTokenStrengthEnum.WEAK;
        case "Strong":
        default:
          return o("WAWebCommonAdsTypes").WAAIdentityTokenStrengthEnum.STRONG;
      }
    }
    var p = null,
      _ = null,
      f = null,
      g = 0,
      h = 1,
      y = 2,
      C = 1e3,
      b = 1e4,
      v = 1e4;
    function S(e) {
      if (p != null && e !== !0) return p.promise;
      var t = _;
      if (t != null && D()) return t;
      var n = new (o("WAResolvable").Resolvable)();
      p = n;
      var r = o("WAWebUserPrefsCTWA").getAdAccountToken();
      return e !== !0 && r != null && r.bp_id !== ""
        ? ((f = r), n.resolve({ token: r, type: "success" }), n.promise)
        : o("WAWebAdAccountTokenThrottle").isAdAccountTokenFetchThrottled()
          ? (I(n), n.resolve({ type: "too-many-attempts" }), n.promise)
          : (R(n), n.promise);
    }
    function R(e) {
      var t = e.promise,
        n = g;
      _ = t;
      var a = function () {
        _ === t && (_ = null);
      };
      (o("WAPromiseTimeout")
        .promiseTimeout(t.then(r("WAWebNoop"), r("WAWebNoop")), X())
        .catch(function (t) {
          t instanceof o("WACustomError").TimeoutError && (a(), D() && L(e, n));
        }),
        o("WAWebQplFlowWrapper").QPL.markerStart(d),
        o("WAWebQplFlowWrapper").QPL.markerPoint(d, "request_token_start"));
      var i = { retriedAfterIncorrectNonce: !1 };
      A(h, i)
        .then(function (t) {
          (a(),
            o("WAWebAdAccountTokenThrottle").recordAdAccountTokenFetchResult(
              t.type,
            ),
            E(e, t, i, n));
        })
        .catch(function (t) {
          (a(), k(e, t));
        });
    }
    function L(e, t) {
      var n = g !== t ? f : null;
      if ((I(e), n == null)) {
        (Q("timeout"), e.resolve({ type: "error" }));
        return;
      }
      (o("WAWebQplFlowWrapper").QPL.markerAnnotate(d, {
        bool: { timed_out: !0 },
      }),
        K(),
        e.resolve({ token: n, type: "success" }));
    }
    function E(e, t, n, r) {
      var a = p == null || p === e;
      if (e.isSettled) {
        t.type === "success" && a && g === r && N(t.token);
        return;
      }
      (z(t, n),
        t.type === "success"
          ? a &&
            (o("WAWebUserPrefsCTWA").setAdAccountToken(t.token),
            (f = t.token),
            g++,
            (p = e))
          : (t.type, I(e)),
        e.resolve(t));
    }
    function k(e, t) {
      e.isSettled || (Q("error"), I(e), e.reject(t));
    }
    function I(e) {
      p === e && (p = null);
    }
    function T() {
      return o("WAWebRuntimeEnvironmentUtils").isServiceWorker()
        ? !1
        : r("justknobx")._("9215") ||
            (o("WAWebABProps").getABPropConfigValue("is_internal_tester") &&
              r("justknobx")._("9216"));
    }
    function D() {
      return r("justknobx")._("6864");
    }
    function x(e) {
      if (!D()) return (P(), S(!0));
      var t = $(e);
      return t != null
        ? Promise.resolve(t)
        : (P(),
          S(!0).then(
            function (t) {
              var n;
              return (n = $(e)) != null ? n : t;
            },
            function (t) {
              var n = $(e);
              if (n == null) throw t;
              return n;
            },
          ));
    }
    function $(e) {
      var t = f;
      return t != null && t.bp_id === e.bp_id && t.token !== e.token
        ? { token: t, type: "success" }
        : null;
    }
    function P() {
      ((p = null), (f = null), o("WAWebUserPrefsCTWA").clearAdAccountToken());
    }
    function N(e) {
      (o("WAWebUserPrefsCTWA").setAdAccountToken(e), (f = e), g++);
      var t = new (o("WAResolvable").Resolvable)();
      (t.resolve({ token: e, type: "success" }), (p = t));
    }
    function M(e) {
      if (e instanceof o("WAWebGraphQLServerError").GraphQLServerError) {
        var t = e.source.errors.some(function (e) {
          return (
            o("WAWebGraphQLServerError").GraphQLErrorCode.cast(e.code) ===
              o("WAWebGraphQLServerError").GraphQLErrorCode
                .INVALID_ACCESS_TOKEN ||
            e.code ===
              o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_GENERIC_FAILURE
          );
        });
        return t;
      }
      return !1;
    }
    function w(e) {
      return e instanceof o("WAWebGraphQLServerError").GraphQLServerError
        ? e.source.errors.some(function (e) {
            var t = o("WAWebGraphQLServerError").GraphQLErrorCode.cast(e.code);
            return (
              t ===
                o("WAWebGraphQLServerError").GraphQLErrorCode
                  .BUSINESS_BANHAMMERED ||
              t ===
                o("WAWebGraphQLServerError").GraphQLErrorCode
                  .AD_ACCOUNT_LINKING_DISABLED
            );
          })
        : !1;
    }
    function A(e, t) {
      return T()
        ? o("WAWebCTWABizAccessTokenNonceManager").hasUnusedNonce()
          ? (V("nonce"), H(e, t))
          : F().then(function (n) {
              return n != null ? (V("graphql"), n) : (V("nonce"), H(e, t));
            })
        : H(e, t);
    }
    async function F() {
      var e = new AbortController();
      try {
        return await o("WAPromiseTimeout").promiseTimeout(O(e), J() * 1e3);
      } catch (t) {
        if (!(t instanceof o("WACustomError").TimeoutError)) throw t;
        return (e.abort(), U("graphql_budget_exceeded"), null);
      }
    }
    async function O(e) {
      var t = await B(e.signal);
      if (!t || e.signal.aborted) return null;
      var n = await o("WAPromiseTimeout")
        .promiseTimeout(c(), v)
        .catch(o("WAWebNullFunc").returnNull);
      return e.signal.aborted
        ? null
        : n == null
          ? (U("request_error"), null)
          : W(y, e, function (e) {
              return n.fetchBPAccessTokenAndSessionCookies(null, {
                includeSessionCookies: !1,
                signal: e,
              });
            });
    }
    async function B(t) {
      if (!o("WAWebCanonicalGating").isCanonicalEnabled())
        return (U("canonical_disabled"), !1);
      if (o("WAWebCanonicalUtils").isCanonicalPresent()) return !0;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[ad-account-token] waiting for canonical credentials",
          ])),
      );
      try {
        return (
          await o("WAPromiseTimeout").promiseTimeout(
            o("WAWebCanonicalUtils").waitForCanonicalPresent(),
            b,
          ),
          !0
        );
      } catch (e) {
        return (t.aborted || U("canonical_wait_timed_out"), !1);
      }
    }
    async function W(e, t, n) {
      var r, a, i, l, s;
      try {
        s = await o("WAPromiseTimeout").promiseTimeout(n(t.signal), v);
      } catch (e) {
        return (
          t.signal.aborted ||
            (t.abort(),
            U(
              e instanceof o("WACustomError").TimeoutError
                ? "request_timeout"
                : "request_error",
            )),
          null
        );
      }
      if (t.signal.aborted) return null;
      var u =
        (r = (a = s) == null ? void 0 : a.status) != null ? r : "null_response";
      return (
        U(u),
        u === "OK"
          ? q(s)
          : u === "NOT_READY"
            ? e > 0
              ? o("WAPromiseDelays")
                  .delayMs(C)
                  .then(function () {
                    return t.signal.aborted ? null : W(e - 1, t, n);
                  })
              : null
            : u === "RECOVERY_REQUIRED"
              ? {
                  emailMask:
                    (i = (l = s) == null ? void 0 : l.email_attr) != null
                      ? i
                      : "",
                  type: "recovery-required",
                }
              : u === "TOO_MANY_ATTEMPTS"
                ? { type: "too-many-attempts" }
                : null
      );
    }
    function q(e) {
      var t = e == null ? void 0 : e.bp_id,
        n = e == null ? void 0 : e.access_token;
      return t == null || t === "" || n == null || n === ""
        ? (U("ok_missing_token"), null)
        : {
            token: o("WAWebCommonAdsTypes").asAdAccountToken({
              bp_id: t,
              token: n,
              tokenStrength:
                (e == null ? void 0 : e.access_token_type) === "WEAK"
                  ? o("WAWebCommonAdsTypes").WAAIdentityTokenStrengthEnum.WEAK
                  : o("WAWebCommonAdsTypes").WAAIdentityTokenStrengthEnum
                      .STRONG,
              type: "WAA",
            }),
            type: "success",
          };
    }
    function U(e) {
      (o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "[ad-account-token] graphql token status: ",
            "",
          ])),
        e,
      ),
        o("WAWebQplFlowWrapper").QPL.markerAnnotate(d, {
          string: { graphql_token_status: e },
        }));
    }
    function V(e) {
      (o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[ad-account-token] token path: ",
            "",
          ])),
        e,
      ),
        o("WAWebQplFlowWrapper").QPL.markerAnnotate(d, {
          string: { token_path: e },
        }));
    }
    function H(e, t) {
      return o("WAWebCTWABizAccessTokenNonceManager")
        .fetchNonce()
        .then(function (n) {
          switch (n.type) {
            case "error":
            case "recovery-required":
              return n;
            default:
              return (
                n.type,
                G(n.nonce).then(function (n) {
                  return n.type === "incorrect-nonce" && e > 0
                    ? ((t.retriedAfterIncorrectNonce = !0),
                      H(e - 1, t).then(function (e) {
                        return e.type === "success" ||
                          (e.type === "too-many-attempts" &&
                            o(
                              "WAWebAdAccountTokenThrottle",
                            ).isAdAccountTokenThrottleBackoffEnabled())
                          ? e
                          : (e.type, n);
                      }))
                    : n;
                })
              );
          }
        });
    }
    function G(e) {
      return (
        o("WAWebCTWABizAccessTokenNonceManager").markNonceAsUsed(),
        o("WASmaxBizCtwaAdAccountGetAccessTokenAndSessionCookiesRPC")
          .sendGetAccessTokenAndSessionCookiesRPC({ codeElementValue: e })
          .then(function (e) {
            switch (e.name) {
              case "GetAccessTokenAndSessionCookiesResponseTooManyAttempts":
                return { type: "too-many-attempts" };
              case "GetAccessTokenAndSessionCookiesResponseIncorrectNonce":
                return { type: "incorrect-nonce" };
              case "GetAccessTokenAndSessionCookiesResponseError":
                return { type: "error" };
              default:
                return (
                  e.name,
                  {
                    token: o("WAWebCommonAdsTypes").asAdAccountToken({
                      bp_id: e.value.businessPersonId,
                      token: e.value.accessTokenElementValue,
                      tokenStrength: m(e.value.tokenType),
                      type: "WAA",
                    }),
                    type: "success",
                  }
                );
            }
          })
      );
    }
    function z(e, t) {
      (t.retriedAfterIncorrectNonce &&
        o("WAWebQplFlowWrapper").QPL.markerAnnotate(d, {
          bool: { incorrect_nonce_retried: !0 },
        }),
        e.type === "success" ? K() : Q(e.type));
    }
    function j(e) {
      (o("WAWebQplFlowWrapper").QPL.markerPoint(d, "request_token_end"),
        o("WAWebQplFlowWrapper").QPL.markerEnd(d, e));
    }
    function K() {
      j(2);
    }
    function Q(e) {
      (o("WAWebQplFlowWrapper").QPL.markerAnnotate(d, {
        string: { failure_reason: e },
      }),
        j(3));
    }
    function X() {
      return 2 * Y() * 1e3;
    }
    function Y() {
      var e =
        o(
          "WAWebCTWABizAccessTokenNonceManager",
        ).getMaximumNonceFetchTimeoutSeconds() *
        (h + 1);
      return T() ? e + J() : e;
    }
    function J() {
      return o(
        "WAWebCTWABizAccessTokenNonceManager",
      ).getMaximumNonceFetchTimeoutSeconds();
    }
    ((l.FETCH_AD_ACCOUNT_TOKEN_MAX_RETRIES = h),
      (l.GRAPHQL_TOKEN_NOT_READY_RETRIES = y),
      (l.GRAPHQL_TOKEN_NOT_READY_BACKOFF_MS = C),
      (l.CANONICAL_CREDENTIALS_WAIT_MS = b),
      (l.GRAPHQL_TOKEN_REQUEST_TIMEOUT_MS = v),
      (l.fetchToken = S),
      (l.refreshRejectedToken = x),
      (l.markTokenAsInvalid = P),
      (l.setToken = N),
      (l.hasGraphQLAuthError = M),
      (l.hasTerminalIntegrityDenial = w),
      (l.getMaximumAdAccountFetchTimeoutSeconds = Y));
  },
  98,
);
