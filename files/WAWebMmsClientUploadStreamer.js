__d(
  "WAWebMmsClientUploadStreamer",
  [
    "WAExponentialBackoff",
    "WALogger",
    "WARaceSignal",
    "WARetryPromise",
    "WAWebHttpErrors",
    "WAWebMediaHostsRouteSelection",
    "WAWebMmsClientIsErrorRetryable",
    "WAWebMmsClientMmsBackoffOptions",
    "WAWebMmsClientMmsUploadStream",
    "WAWebMmsClientPollMediaHosts",
    "WAWebMmsClientSelectHost",
    "WAWebMmsClientWaitForNetworkBeforeAttempt",
    "WAWebMmsMediaTypes",
    "WAWebWamEnumOverallLastUploadRetryPhaseType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["auth"],
      s,
      u,
      c;
    function d(e, t) {
      var n = f(t);
      return (
        t === o("WAWebMmsMediaTypes").MEDIA_TYPES.DOCUMENT && n > 0 && e > n
      );
    }
    var m = (function () {
      function t(e, t) {
        var n,
          r,
          o = t.mediaHosts,
          a = t.networkStatus;
        ((this.$2 = Date.now()),
          (this.$3 = 0),
          (this.$4 = 0),
          (this.$9 = Promise.resolve()),
          (this.$13 = o),
          (this.$14 = a),
          (this.$6 = e.encFilehash),
          (this.$5 = e.type),
          (this.$7 = e.signal),
          (this.$3 = (n = e.byteOffset) != null ? n : 0),
          (this.$1 = e.encFilehash.slice(0, 10)),
          (this.$11 = e.token),
          (this.$12 = (r = e.generateThumbnailOnServer) != null ? r : !1),
          (this.$15 = e.onUploadHostFound),
          (this.$16 = e.onUploadAttemptSuccess),
          (this.$17 = e.onUploadAttemptError),
          (this.$18 = e.onProgress),
          (this.$19 = e.onFinalize),
          (this.$20 = e.onStreamUploadStart),
          (this.$10 = e.mediaId));
      }
      var n = t.prototype;
      return (
        (n.uploadCompleteFile = async function (t) {
          var e,
            n,
            r = t.ciphertextHmac,
            a = new Uint8Array(r);
          this.$8 = a.byteLength;
          var i = f(this.$5),
            l = i === 0 ? a.byteLength : i;
          ((e = this.$20) == null || e.call(this),
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "uploadStreamer: [",
                  "] start upload",
                ])),
              this.$1,
            ),
            await o(
              "WAWebMmsClientWaitForNetworkBeforeAttempt",
            ).waitForNetworkBeforeAttempt({
              failCount: 0,
              networkStatus: this.$14,
              uploadQpl: null,
            }));
          for (
            var u = Math.ceil((a.byteLength - this.$3) / l), c = 0;
            c < u;
            c++
          ) {
            this.$21(c, u);
            var d = this.$3 + c * l,
              m = d + l,
              p = a.subarray(d, m);
            (await this.$22(p, d), (this.$4 += p.byteLength));
          }
          var _ = await this.$23(this.$6);
          return (
            (n = this.$16) == null || n.call(this, Date.now() - this.$2),
            _
          );
        }),
        (n.startUploadFromClient = async function () {
          var e;
          (await o(
            "WAWebMmsClientWaitForNetworkBeforeAttempt",
          ).waitForNetworkBeforeAttempt({
            failCount: 0,
            networkStatus: this.$14,
            uploadQpl: null,
          }),
            (e = this.$20) == null || e.call(this));
        }),
        (n.uploadChunkFromClient = async function (t) {
          var e = this;
          ((this.$9 = this.$9.then(async function () {
            (await e.$22(t, e.$3),
              (e.$4 += t.byteLength),
              (e.$3 += t.byteLength));
          })),
            await this.$9);
        }),
        (n.finalizeUploadFromClient = async function (t) {
          var e = this,
            n,
            r = await this.$9.then(function () {
              return e.$23(t);
            });
          return (
            (n = this.$16) == null || n.call(this, Date.now() - this.$2),
            r
          );
        }),
        (n.$24 = function () {
          this.$2 = Date.now();
        }),
        (n.$25 = function () {
          return Date.now() - this.$2;
        }),
        (n.$26 = function () {
          if (this.$8 != null) return this.$8 - this.$4;
        }),
        (n.$21 = function (t, n) {
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "uploadStreamer: [",
                "] uploading chunk ",
                "/",
                "",
              ])),
            this.$1,
            t + 1,
            n,
          );
        }),
        (n.$22 = function (t, n) {
          var e = this;
          return o("WAExponentialBackoff").exponentialBackoff(
            babelHelpers.extends({}, r("WAWebMmsClientMmsBackoffOptions"), {
              signal: this.$7,
            }),
            async function (a, i) {
              try {
                await e.$27(t, n, i);
              } catch (t) {
                var l = r("getErrorSafe")(t);
                if (p(l, i))
                  return (
                    e.$17 == null ||
                      e.$17({
                        error: l,
                        failCount: i,
                        overallLastUploadRetryPhase: o(
                          "WAWebWamEnumOverallLastUploadRetryPhaseType",
                        ).OVERALL_LAST_UPLOAD_RETRY_PHASE_TYPE.UPLOAD,
                        overallT: e.$25(),
                      }),
                    e.$24(),
                    a(l)
                  );
                throw l;
              }
            },
          );
        }),
        (n.$23 = function (t) {
          var e = this;
          return o("WAExponentialBackoff").exponentialBackoff(
            babelHelpers.extends({}, r("WAWebMmsClientMmsBackoffOptions"), {
              signal: this.$7,
            }),
            async function (n, a) {
              try {
                return (e.$19 == null || e.$19(), await e.$28(t, a));
              } catch (t) {
                var i = r("getErrorSafe")(t);
                if (_(i, a))
                  return (
                    e.$17 == null ||
                      e.$17({
                        error: i,
                        failCount: a,
                        overallLastUploadRetryPhase: o(
                          "WAWebWamEnumOverallLastUploadRetryPhaseType",
                        ).OVERALL_LAST_UPLOAD_RETRY_PHASE_TYPE.FINALIZE,
                        overallT: e.$25(),
                      }),
                    e.$24(),
                    n(i)
                  );
                throw i;
              }
            },
          );
        }),
        (n.$27 = async function (n, a, i) {
          var t = this,
            l = null,
            s = !1;
          await o(
            "WAWebMmsClientWaitForNetworkBeforeAttempt",
          ).waitForNetworkBeforeAttempt({
            failCount: i,
            networkStatus: this.$14,
            uploadQpl: null,
          });
          var u = await this.$29(i),
            c = u.auth,
            d = babelHelpers.objectWithoutPropertiesLoose(u, e),
            m = (l = r("WAWebMmsClientSelectHost")({
              selectedHost: d.selectedHost,
              fallbackHost: d.fallbackHost,
              lastHostUsed: l,
              lastFetchMadeProgress: s,
              attemptCount: i,
            })),
            p = function (n) {
              ((s = !0), t.$18 == null || t.$18(n, a));
            };
          return r("WARetryPromise")(async function (e) {
            var s = e.retry,
              u = new AbortController(),
              _ = u.signal,
              f = await r("WARaceSignal")([_, t.$7], function (e) {
                var r =
                    t.$8 != null &&
                    o("WAWebMmsClientPollMediaHosts").shouldPollUploadHosts(
                      t.$5,
                      t.$8,
                    )
                      ? o("WAWebMmsClientPollMediaHosts")
                          .pollMediaHosts({
                            connectionBlock: d,
                            signal: e,
                            getHost: function () {
                              return m;
                            },
                            getMediaHosts: function () {
                              return t.$29(i, !0);
                            },
                            getRemainingBytes: function () {
                              return t.$26();
                            },
                          })
                          .then(function (e) {
                            return { host: e, kind: "host-changed" };
                          })
                      : null,
                  l = o("WAWebMmsClientMmsUploadStream")
                    .mmsUploadStream({
                      auth: c,
                      encFilehash: t.$6,
                      type: t.$5,
                      hostname: m.hostname,
                      byteStart: a,
                      byteEnd: a + n.byteLength,
                      chunk: n,
                      signal: e,
                      onProgress: p,
                      mediaId: t.$10,
                      token: t.$11,
                      generateThumbnailOnServer: t.$12,
                    })
                    .then(function () {
                      return { kind: "upload-completed" };
                    });
                return Promise.race([l, r].filter(Boolean)).finally(
                  function () {
                    return u.abort();
                  },
                );
              });
            if (f.kind === "host-changed") return ((l = m), (m = f.host), s());
          });
        }),
        (n.$28 = async function (t, n) {
          await o(
            "WAWebMmsClientWaitForNetworkBeforeAttempt",
          ).waitForNetworkBeforeAttempt({
            failCount: n,
            networkStatus: this.$14,
            uploadQpl: null,
          });
          var e = await this.$29(n),
            r = e.auth,
            a = e.selectedHost;
          return (
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "uploadStreamer: [",
                  "] finalizing",
                ])),
              this.$1,
            ),
            o("WAWebMmsClientMmsUploadStream").mmsUploadStreamFinalize({
              auth: r,
              hostname: a.hostname,
              encFilehash: this.$6,
              finalHash: t,
              type: this.$5,
              signal: this.$7,
              mediaId: this.$10,
              generateThumbnailOnServer: this.$12,
            })
          );
        }),
        (n.$29 = async function (t, n) {
          var e;
          n === void 0 && (n = !1);
          var r = await this.$13.getHostsInfo({
            operation: o("WAWebMediaHostsRouteSelection").OPERATIONS.UPLOAD,
            encFilehash: this.$6,
            type: this.$5,
            signal: this.$7,
            forceRefresh: n,
          });
          return (
            (e = this.$15) == null ||
              e.call(this, {
                failCount: t,
                hostName: r.selectedHost.hostname,
                hostClass: r.selectedHost.class,
              }),
            r
          );
        }),
        t
      );
    })();
    function p(e, t) {
      return (
        o("WAWebMmsClientIsErrorRetryable").isErrorRetryable(e) &&
        t < r("WAWebMmsClientMmsBackoffOptions").retries
      );
    }
    function _(e, t) {
      return e instanceof o("WAWebHttpErrors").HttpStatusCodeError &&
        e.status >= 500
        ? !1
        : p(e, t);
    }
    function f(e) {
      return e === o("WAWebMmsMediaTypes").MEDIA_TYPES.DOCUMENT
        ? 50 * 1024 * 1024
        : 0;
    }
    ((l.shouldUseStreamingUpload = d), (l.UploadStreamer = m));
  },
  98,
);
