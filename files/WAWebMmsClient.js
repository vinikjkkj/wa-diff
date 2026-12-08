__d(
  "WAWebMmsClient",
  [
    "WAExponentialBackoff",
    "WALogger",
    "WARaceSignal",
    "WARetryPromise",
    "WAWebMediaHosts",
    "WAWebMmsClientIsErrorRetryable",
    "WAWebMmsClientMmsBackoffOptions",
    "WAWebMmsClientMmsDeleteMdHistorySyncBlob",
    "WAWebMmsClientMmsDownload",
    "WAWebMmsClientMmsLogError",
    "WAWebMmsClientPollMediaHosts",
    "WAWebMmsClientSelectHost",
    "WAWebMmsClientUsingDependencies",
    "WAWebMmsMediaTypes",
    "WAWebMmsOperationsConst",
    "WAWebNetworkStatus",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p;
    async function _(t) {
      var n = t.debugString,
        a = t.directPath,
        i = t.filehash,
        l = t.onDownloadAttemptSuccess,
        u = t.staticUrl,
        c = t.type,
        d = { directPath: a, filehash: i, type: c, staticUrl: u };
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "mmsClient.download: [",
            "] start",
          ])),
        n,
      );
      try {
        var m = await C(t),
          p = m.response,
          _ = m.retryStartTime;
        return (
          l(Date.now() - _),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "mmsClient.download: [",
                "] success",
              ])),
            n,
          ),
          p
        );
      } catch (e) {
        var f = r("getErrorSafe")(e);
        throw (
          o("WAWebMmsClientMmsLogError").mmsLogError({
            debug: d,
            error: f,
            source: "mmsClient.download",
          }),
          f
        );
      }
    }
    function f(e) {
      return h(function (t) {
        return o("WAWebMmsClientMmsDownload").mmsCheckExistence(
          babelHelpers.extends({}, e, { hostname: t }),
        );
      }, e);
    }
    function g(e) {
      return h(function (t) {
        return o("WAWebMmsClientMmsDownload").mmsGetEncryptedMediaSize(
          babelHelpers.extends({}, e, { hostname: t }),
        );
      }, e);
    }
    function h(e, t) {
      var n = t.directPath,
        a = t.encFilehash,
        i = t.signal,
        l = t.type,
        s = { directPath: n, type: l };
      return (
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "runTaskWithBackoff: start",
            ])),
        ),
        o("WAExponentialBackoff").exponentialBackoff(
          babelHelpers.extends({}, r("WAWebMmsClientMmsBackoffOptions"), {
            signal: i,
          }),
          async function (t, s) {
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "runMmsTaskWithBackoff: attempt #",
                  "",
                ])),
              s + 1,
            );
            try {
              var u = await y({
                  operation: r("WAWebMmsOperationsConst").DOWNLOAD,
                  directPath: n,
                  encFilehash: a,
                  type: l,
                  signal: i,
                  failCount: s,
                }),
                d = await e(u);
              return d;
            } catch (e) {
              var m = r("getErrorSafe")(e);
              if (o("WAWebMmsClientIsErrorRetryable").isErrorRetryable(m))
                return t(m);
              throw m;
            }
          },
        )
      );
    }
    async function y(e) {
      var t = e.directPath,
        n = e.encFilehash,
        r = e.failCount,
        a = e.operation,
        i = e.signal,
        l = e.type,
        s = await o("WAWebMediaHosts").mediaHosts.getHostsInfo({
          operation: a,
          directPath: t,
          encFilehash: n,
          type: l,
          signal: i,
        }),
        u = s.fallbackHost,
        c = s.selectedHost,
        d = r >= 2 && u ? u : c;
      return d.hostname;
    }
    async function C(e) {
      var t = e.byteRange,
        n = e.debugString,
        a = e.directPath,
        i = e.filehash,
        l = e.maxBytes,
        s = e.mode,
        u = e.onData,
        c = e.onDownloadAttemptError,
        m = e.onDownloadHostFound,
        p = e.onProgress,
        _ = e.signal,
        f = e.staticUrl,
        g = e.type,
        h = Date.now(),
        y = !1,
        C = { directPath: a, filehash: i, type: g, staticUrl: f },
        b = null,
        v = await o("WAExponentialBackoff").exponentialBackoff(
          babelHelpers.extends({}, r("WAWebMmsClientMmsBackoffOptions"), {
            signal: _,
          }),
          async function (e, C) {
            ((h = Date.now()),
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "mmsClient.download: [",
                    "] attempt #",
                    "",
                  ])),
                n,
                C + 1,
              ));
            var v = function (t) {
              return o("WAWebMediaHosts").mediaHosts.getHostsInfo({
                operation: r("WAWebMmsOperationsConst").DOWNLOAD,
                directPath: a,
                encFilehash: i,
                type: g,
                signal: _,
                forceRefresh: t,
              });
            };
            try {
              var S = await v(),
                R = S.fallbackHost,
                L = S.selectedHost,
                E = r("WAWebMmsClientSelectHost")({
                  selectedHost: L,
                  fallbackHost: R,
                  attemptCount: C,
                  lastHostUsed: b,
                  lastFetchMadeProgress: y,
                });
              ((b = E),
                m({ hostName: E.hostname, hostClass: E.class, failCount: C }));
              var k = 0,
                I = null,
                T = { selectedHost: L, fallbackHost: R },
                D = function (t) {
                  if (t != null && I == null) {
                    var e = t.get("Content-Length"),
                      n = parseInt(String(e), 10);
                    I = Number.isNaN(n) ? null : n;
                  }
                };
              return await r("WARetryPromise")(async function (e) {
                var c = e.failCount,
                  d = e.retry,
                  m = function (t) {
                    (p == null || p(t),
                      (y = !0),
                      t.lengthComputable && (k = t.loaded));
                  };
                k = 0;
                var h = new AbortController(),
                  C = h.signal,
                  S = await r("WARaceSignal")([_, C], function (e) {
                    var r = o("WAWebMmsClientMmsDownload")
                        .mms4Download({
                          directPath: a,
                          encFilehash: i,
                          staticUrl: f,
                          hostname: E.hostname,
                          type: g,
                          signal: e,
                          mode: s,
                          byteRange: t,
                          debugString: n,
                          onHeadersReceived: D,
                          onProgress: m,
                          onData: u,
                          downloadBucket: E.selectedBucket,
                          maxBytes: l,
                        })
                        .then(function (e) {
                          return { kind: "download-completed", arrayBuffer: e };
                        }),
                      c = o(
                        "WAWebMmsClientPollMediaHosts",
                      ).shouldPollDownloadHosts(g, I)
                        ? o("WAWebMmsClientPollMediaHosts")
                            .pollMediaHosts({
                              connectionBlock: T,
                              getHost: function () {
                                return E;
                              },
                              getMediaHosts: function () {
                                return v(!0);
                              },
                              getRemainingBytes: function () {
                                return I != null ? I - k : null;
                              },
                              signal: e,
                            })
                            .then(function (e) {
                              return { kind: "host-changed", host: e };
                            })
                        : null;
                    return Promise.race([r, c].filter(Boolean)).finally(
                      function () {
                        return h.abort();
                      },
                    );
                  });
                return S.kind === "host-changed"
                  ? ((E = S.host), (b = E), d())
                  : S.arrayBuffer;
              });
            } catch (t) {
              var x = r("getErrorSafe")(t);
              y = !1;
              var $ = o("WAWebMmsClientIsErrorRetryable").isErrorRetryable(x),
                P = !$ || C === r("WAWebMmsClientMmsBackoffOptions").retries;
              if (
                (P || c({ error: x, overallT: Date.now() - h, failCount: C }),
                $)
              )
                return e(x);
              throw x;
            }
          },
        );
      return { response: r("nullthrows")(v), retryStartTime: h };
    }
    function b(e) {
      var t = e.companionUserSecret,
        n = e.directPath,
        a = e.encFilehash,
        i = e.encHandle;
      return v(
        function (e, o) {
          return r("WAWebMmsClientMmsDeleteMdHistorySyncBlob")({
            directPath: n,
            hostname: e,
            encFilehash: a,
            auth: o,
            encHandle: i,
            companionUserSecret: t,
          });
        },
        babelHelpers.extends({}, e, {
          type: o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE,
          operation: r("WAWebMmsOperationsConst").UPLOAD,
        }),
      );
    }
    function v(e, t) {
      var n = t.directPath,
        a = t.encFilehash,
        i = t.operation,
        l = t.signal,
        s = t.type,
        u = { directPath: n, type: s };
      return (
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "runTaskWithBackoff: start",
            ])),
        ),
        o("WAExponentialBackoff").exponentialBackoff(
          babelHelpers.extends({}, r("WAWebMmsClientMmsBackoffOptions"), {
            signal: l,
          }),
          async function (t, u) {
            o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "runMmsTaskWithBackoff: attempt #",
                  "",
                ])),
              u + 1,
            );
            try {
              var c = await S({
                  operation: i,
                  directPath: n,
                  encFilehash: a,
                  type: s,
                  signal: l,
                  failCount: u,
                }),
                d = c.auth,
                m = c.hostname,
                _ = await e(m, d);
              return _;
            } catch (e) {
              var f = r("getErrorSafe")(e);
              if (o("WAWebMmsClientIsErrorRetryable").isErrorRetryable(f))
                return t(f);
              throw f;
            }
          },
        )
      );
    }
    async function S(e) {
      var t = e.directPath,
        n = e.encFilehash,
        r = e.failCount,
        a = e.operation,
        i = e.signal,
        l = e.type,
        s = await o("WAWebMediaHosts").mediaHosts.getHostsInfo({
          operation: a,
          directPath: t,
          encFilehash: n,
          type: l,
          signal: i,
        }),
        u = s.auth,
        c = s.fallbackHost,
        d = s.selectedHost,
        m = r >= 2 && c ? c : d;
      return { hostname: m.hostname, auth: u };
    }
    var R = o(
        "WAWebMmsClientUsingDependencies",
      ).createPartialMmsClientUsingDependencies({
        mediaHosts: o("WAWebMediaHosts").mediaHosts,
        networkStatus: r("WAWebNetworkStatus"),
      }),
      L = babelHelpers.extends(
        {
          download: _,
          checkExistence: f,
          getEncryptedMediaSize: g,
          deleteMdHistorySyncBlob: b,
        },
        R,
      ),
      E = L;
    l.default = E;
  },
  98,
);
