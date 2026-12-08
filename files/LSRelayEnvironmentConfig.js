__d(
  "LSRelayEnvironmentConfig",
  [
    "LSRelayEntryPointQueryPreload",
    "LSRelayEntryPointQueryPreloader",
    "LSRelaySharedServerRequests",
    "ReactiveExecutorImplementation",
    "nullthrows",
    "performance",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t, n, r, a, i, l, s) {
      return !o("ReactiveExecutorImplementation")
        .reportsServerResponseEmitted ||
        !Array.isArray(n.metadata.server_variables) ||
        (t == null ? void 0 : t()) !== !0
        ? null
        : o("LSRelaySharedServerRequests").getServerRequestKey(
            e,
            n,
            r,
            a,
            i,
            l,
            s,
          );
    }
    function u(t, n, a, i, l, u, m, p) {
      (i === void 0 && (i = !1), l === void 0 && (l = !1));
      var _ = o("ReactiveExecutorImplementation").createExecutor(n, a, i),
        f = o("LSRelaySharedServerRequests").createSharedServerRequests();
      function g(e, n, r, a, i, l, s) {
        var u = o("LSRelaySharedServerRequests").getServerRequestKey(
          f,
          e,
          n,
          r,
          a,
          l,
          s,
        );
        return u == null || (p == null ? void 0 : p()) !== !0
          ? t.execute(e, n, r, a, i, l, s)
          : d(f, u, c(t, e, n, r, a, i, l, s));
      }
      function h(e, t, n, r, o, a, i, l) {
        return C(e, t, n, r, o, a, i, l, null);
      }
      function y(e, t, n, r, o) {
        return C(e, t, n, null, null, null, null, o, r);
      }
      function C(a, i, h, y, C, b, v, S, R) {
        var L = a.metadata.is_ls_relay_request === !0,
          E = a.metadata.operation;
        if (!L && E == null) {
          if (R != null) return R;
          var k =
            S != null && S.parentOperation == null
              ? s(f, p, a, i, h, y, b, v)
              : null;
          return k != null
            ? d(f, k, c(t, a, i, h, y, C, b, v))
            : t.execute(a, i, h, y, C, b, v, S);
        }
        var I = { kind: "Request", operation: r("nullthrows")(E), params: a };
        return o("relay-runtime").Observable.create(function (d) {
          var L,
            E = R == null && a.id == null && a.text == null,
            k = !1;
          if (R == null && !E && S != null) {
            var T = S.checkOperation,
              D = S.parentOperation;
            if (D != null) {
              if (I.operation.has_server_to_client_resolvers !== !0)
                E = T(D).status === "available";
              else if (
                o("ReactiveExecutorImplementation").supportsStoreBackedS2C &&
                (m == null ? void 0 : m.isEnabled()) === !0
              ) {
                var x = (e || (e = r("performance"))).now(),
                  $ = T(D),
                  P = $.status;
                P === "available"
                  ? (k = !0)
                  : n == null ||
                    n({
                      endTime: (e || (e = r("performance"))).now(),
                      executionCount: 0,
                      outcome: P,
                      startTime: x,
                      type: "store_backed_s2c",
                    });
              }
            }
          }
          var N =
              l ||
              ((L = I.operation.use_network_normalization_provider) == null
                ? void 0
                : L.get()) === !0 ||
              I.operation.has_server_to_client_resolvers === !0 ||
              I.operation.has_client_to_server_resolvers === !0,
            M = E ? null : s(f, p, a, i, h, y, b, v),
            w =
              M == null
                ? null
                : o("LSRelaySharedServerRequests").createServerRequestShare(
                    f,
                    M,
                    R != null ? R : c(t, a, i, h, y, C, b, v),
                    R != null,
                  );
          if (E && !N) {
            var A = o("relay-runtime").__internal.getOperationVariables(
                I.operation,
                I.params.providedVariables,
                i,
              ),
              F = _.execute(
                o("relay-runtime").createRequestDescriptor(I, A),
              ).subscribe({
                complete: d.complete,
                error: d.error,
                next: function (t) {
                  if (t.kind !== "WAITING") {
                    var e = t.payload,
                      n = e.extensions;
                    (n != null &&
                      ((n.is_client_only = !0), (n.is_ls_relay_response = !0)),
                      d.next(e));
                  }
                },
              }),
              O = F.unsubscribe;
            return function () {
              O();
            };
          }
          var B = o("relay-runtime").__internal.getOperationVariables(
            I.operation,
            I.params.providedVariables,
            i,
          );
          if (N) {
            var W;
            E
              ? (W = o("relay-runtime").Observable.create(function (e) {
                  e.complete();
                }))
              : w != null
                ? (W = o(
                    "LSRelaySharedServerRequests",
                  ).observeServerRequestShare(w))
                : k
                  ? (W = c(t, a, i, h, y, C, b, v))
                  : (W = R != null ? R : t.execute(a, i, h, y, C, b, v));
            var q = _.executeWithNetwork(
                o("relay-runtime").createRequestDescriptor(I, B),
                W,
                {
                  checkOperation: S == null ? void 0 : S.checkOperation,
                  checkOperationWithUnpublished:
                    S == null ? void 0 : S.checkOperationWithUnpublished,
                  network: { execute: g },
                  normalizeResponse:
                    o("relay-runtime").__internal.normalizeResponse,
                  onServerResponseEmitted:
                    w == null
                      ? null
                      : function () {
                          return o(
                            "LSRelaySharedServerRequests",
                          ).markServerResponseEmitted(w);
                        },
                  operationLoader: u,
                  storeBackedS2C: k ? m : null,
                },
              ).subscribe({
                complete: d.complete,
                error: d.error,
                next: d.next,
              }),
              U = q.unsubscribe;
            return function () {
              (U(),
                w != null &&
                  o("LSRelaySharedServerRequests").releaseServerRequestShare(
                    w,
                  ));
            };
          }
          var V = !1;
          function H() {
            V ? d.complete() : (V = !0);
          }
          var G = !1,
            z = null,
            j = null;
          function K() {
            G ||
              ((G = !0),
              z == null || z(),
              j == null || j(),
              w != null &&
                o("LSRelaySharedServerRequests").releaseServerRequestShare(w));
          }
          function Q(e) {
            G || (d.error(e), K());
          }
          var X =
              w != null
                ? o("LSRelaySharedServerRequests").observeServerRequestShare(w)
                : R != null
                  ? R
                  : t.execute(a, i, h, y, C, b, v),
            Y = X.subscribe({
              complete: function () {
                (w != null &&
                  o("LSRelaySharedServerRequests").markServerResponseEmitted(w),
                  H());
              },
              error: Q,
              next: d.next,
            }),
            J = Y.unsubscribe;
          if (((z = J), G)) return K;
          var Z = _.execute(
              o("relay-runtime").createRequestDescriptor(I, B),
            ).subscribe({
              complete: H,
              error: Q,
              next: function (t) {
                if (t.kind !== "WAITING") {
                  var e = t.payload,
                    n = e.extensions;
                  (n != null && (n.is_ls_relay_response = !0), d.next(e));
                }
              },
            }),
            ee = Z.unsubscribe;
          return ((j = ee), K);
        });
      }
      var b = r("LSRelayEntryPointQueryPreloader")(h);
      function v(e, t, n, r, o, a, i, l) {
        return b.execute(e, t, n, r, o, a, i, l);
      }
      function S(e, t, n, r, o) {
        return b.executeWithPreloadedSource(e, t, n, function () {
          return y(e, t, n, r, o);
        });
      }
      return {
        UNSTABLE_preloadQueryOnQueryAstLoad: function (t, n) {
          b.preloadQueryOnQueryAstLoad(t, n);
        },
        execute: v,
        executeWithPreloadedSource: S,
      };
    }
    function c(e, t, n, r, a, i, l, s) {
      return o("relay-runtime").Observable.create(function (o) {
        return e.execute(t, n, r, a, i, l, s).subscribe(o);
      });
    }
    function d(e, t, n) {
      return o("relay-runtime").Observable.create(function (r) {
        var a = o("LSRelaySharedServerRequests").createServerRequestShare(
            e,
            t,
            n,
            !1,
          ),
          i = o("LSRelaySharedServerRequests")
            .observeServerRequestShare(a)
            .subscribe(r);
        return function () {
          (i.unsubscribe(),
            o("LSRelaySharedServerRequests").releaseServerRequestShare(a));
        };
      });
    }
    var m = function (t) {
      var e, n;
      if (((e = t.extensions) == null ? void 0 : e.is_ls_relay_response) !== !0)
        return o("relay-runtime").__internal.normalizeResponse.apply(
          null,
          arguments,
        );
      var r = new (o("relay-runtime").RecordSource)(t.data);
      return {
        errors: [],
        fieldPayloads: [],
        followupPayloads: [],
        incrementalPlaceholders: [],
        isFinal: ((n = t.extensions) == null ? void 0 : n.is_final) === !0,
        source: r,
      };
    };
    ((l.preloadQueryOnQueryAstLoad = o(
      "LSRelayEntryPointQueryPreload",
    ).preloadQueryOnQueryAstLoad),
      (l.injectLSRelayHandler = u),
      (l.normalizeResponse = m));
  },
  98,
);
