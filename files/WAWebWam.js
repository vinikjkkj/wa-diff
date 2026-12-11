__d(
  "WAWebWam",
  [
    "InsecureRandom",
    "SiteData",
    "WALogger",
    "WAResolvable",
    "WAShiftTimer",
    "WATimeUtils",
    "WAWebABPropsCache",
    "WAWebABPropsLocalStorage",
    "WAWebBrowserApi",
    "WAWebBrowserInfo",
    "WAWebBuildConstants",
    "WAWebCrashlog",
    "WAWebEnvironment",
    "WAWebEventSampling",
    "WAWebFalcoCanonicalDedupKey",
    "WAWebGuestCoreWamUtils",
    "WAWebIsOfficialClient",
    "WAWebUploadStatsBackend",
    "WAWebUserPrefsIsLoggedIn",
    "WAWebUserPrefsTabMutex",
    "WAWebWamClientErrorsWamEvent",
    "WAWebWamCodegenUtils",
    "WAWebWamConstants",
    "WAWebWamEnumDeviceClassification",
    "WAWebWamEnumPlatformType",
    "WAWebWamEnumWebcWebPlatformType",
    "WAWebWamFalcoABProps",
    "WAWebWamFalcoBatchRouter",
    "WAWebWamFalcoLogger",
    "WAWebWamFalcoModes",
    "WAWebWamGlobals",
    "WAWebWamInterop",
    "WAWebWamLibContext",
    "WAWebWamPlatform",
    "WAWebWamPrivateStats",
    "WAWebWamRuntimeProvider",
    "WAWebWamStorage",
    "WAWebWamUtils",
    "getErrorSafe",
    "gkx",
    "isStringNullOrEmpty",
    "justknobx",
    "nullthrows",
    "requireDeferred",
    "sumBy",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b = r("requireDeferred")("WAWebUploadPrivateStatsBackend").__setRef(
        "WAWebWam",
      ),
      v,
      S = [],
      R = [],
      L = !1,
      E = "1",
      k = { commit: T(J), set: T(re), resumeJobs: T(le), initialize: T(oe) };
    function I() {
      for (
        S = o("WAWebWamGlobals").PrivateStatsAllIds.map(function (e) {
          return e.key;
        }),
          o("WAWebWamPrivateStats")
            .initPrivateStats()
            .catch(function (t) {
              o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[WAM] failed to initialise private stats for wam runtime ",
                  ])),
              );
            }),
          o("WAWebWamInterop").startWamStore(),
          v = new (o("WAShiftTimer").ShiftTimer)(function (e) {
            var t =
              !r("WAWebEnvironment").isGuest &&
              !o("WAWebUserPrefsTabMutex").currentTabHasMutex() &&
              o("WAWebUserPrefsIsLoggedIn").isLoggedIn();
            if (t) {
              o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[wam] bg tab, skipping WAM processing",
                  ])),
              );
              return;
            }
            U(
              se(e).catch(function (e) {
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[WAM] failed to execute pending jobs for wam runtime ",
                    ])),
                );
              }),
            );
          }),
          o("WAWebWamRuntimeProvider").setWamRuntime(k);
        R.length;
      ) {
        var t = R.pop();
        t && t();
      }
      L = !0;
    }
    function T(e) {
      return function () {
        for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
          n[r] = arguments[r];
        if (L) return e.apply(void 0, n);
        R.push(function () {
          e.apply(void 0, n);
        });
      };
    }
    var D = {},
      x = 0,
      $ = [],
      P = !1,
      N = !1,
      M = null;
    function w() {
      var e,
        t = (e = M) == null ? void 0 : e.abKey2;
      return t == null ? null : String(t);
    }
    function A() {
      return $.filter(function (e) {
        return !Array.isArray(e);
      }).length;
    }
    var F = new Set();
    function O(e) {
      return (
        F.add(e),
        function () {
          F.delete(e);
        }
      );
    }
    var B = new Set(),
      W = !1,
      q = !1;
    function U(e) {
      B.add(e);
      var t = function () {
        return B.delete(e);
      };
      e.then(t, t);
    }
    async function V() {
      for (; B.size > 0; ) await Promise.allSettled(Array.from(B));
      if (!q || A() === 0) return { writeFailed: !1 };
      W = !0;
      var e = se(null)
        .then(function (e) {
          var t = e.writeFailed;
          return { writeFailed: t };
        })
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[wam] save-only pass failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            { writeFailed: !0 }
          );
        })
        .finally(function () {
          W = !1;
        });
      return (U(e), await e);
    }
    var H = null;
    function G(e) {
      H = e;
    }
    function z() {
      if (W) return !1;
      try {
        var e;
        return (e = H == null ? void 0 : H()) != null ? e : !0;
      } catch (e) {
        return (
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[wam] upload allowed check failed",
              ])),
          ),
          !1
        );
      }
    }
    function j(e) {
      F.forEach(function (t) {
        try {
          t(e);
        } catch (e) {
          o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[wam] pass listener failed",
              ])),
          );
        }
      });
    }
    var K = new (o("WAResolvable").Resolvable)(),
      Q = !1,
      X = !1;
    function Y(e, t) {
      if (!o("WAWebWamFalcoABProps").isFalcoLoggingEnabled())
        return { handled: !1, shouldUseLegacyBridge: !1 };
      var n = o("WAWebWamFalcoBatchRouter").resolveWamFalcoRoute(e);
      return n.sink === "wam"
        ? { handled: !1, shouldUseLegacyBridge: n.reason === "mode" }
        : t
          ? { handled: !1, shouldUseLegacyBridge: !1 }
          : {
              handled: o("WAWebWamFalcoLogger").logEventToGeneratedFalco(
                e,
                n.logger,
              ),
              shouldUseLegacyBridge: !1,
            };
    }
    function J(e, t) {
      var n;
      if (
        (t === void 0 && (t = !1), e.commitTime != null && e.commitTime !== 0)
      )
        return (
          o("WALogger").WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "wam:commit redundant commit! ",
                "",
              ])),
            e.$className,
          ),
          Promise.resolve()
        );
      e.wamChannel;
      var a = Y(e, t);
      if (a.handled) return (te(e), Promise.resolve());
      var i =
          (n = o("WAWebEventSampling").getClientEventSamplingWeight(e.id)) !=
          null
            ? n
            : e.weight,
        l = i !== 0 && r("InsecureRandom").random() * i > 1;
      if (
        (a.shouldUseLegacyBridge &&
          o("WAWebWamFalcoLogger").logEventToFalcoBridge(e, l),
        l || o("WAWebWamFalcoABProps").isWamLoggingDisabled())
      )
        return (
          (e.commitTime =
            o("WATimeUtils").unixTimeWithoutClockSkewCorrection()),
          Promise.resolve()
        );
      (ee(e), te(e), o("WAWebWamUtils").maybeForwardWamEventToJestE2e(e));
      var s;
      return (
        e.wamChannel === "realtime"
          ? (s = r("justknobx")._("4680") ? "realtime" : "all")
          : r("WAWebEnvironment").isGuest || t
            ? (s = "all")
            : (s = "none"),
        ae({ job: e, flushWamBuffers: s })
      );
    }
    var Z = new Set([462]);
    function ee(e) {
      e.wamChannel !== "private" &&
        o("WAWebWamCodegenUtils").getWamDedupKeyFieldId(e.id) != null &&
        (Z.has(e.id) ||
          (o("WAWebABPropsCache").isABPropConfigsReady() &&
            o("WAWebWamFalcoABProps").getWamFalcoMode() ===
              o("WAWebWamFalcoModes").FALCO_MODE_WAM_OR_FALCO)) &&
        e.setWamDedupKey(r("WAWebFalcoCanonicalDedupKey")() - Math.pow(2, 52));
    }
    function te(e, t) {
      e.commitTime =
        t != null ? t : o("WATimeUtils").unixTimeWithoutClockSkewCorrection();
    }
    function ne(e, t) {
      e.name === "memClass"
        ? o("WAWebBrowserApi").setMemClassOverride(
            typeof t == "number" ? t : null,
          )
        : e.name === "osVersion" &&
          o("WAWebBrowserApi").setOsVersionOverride(
            typeof t == "string" ? t : null,
          );
    }
    function re(e, t) {
      return (
        o("WAWebWamUtils").maybeForwardWamAttributeToJestE2e(e.name, String(t)),
        ne(e, t),
        ae({ job: [e, t], flushWamBuffers: "none" })
      );
    }
    async function oe() {
      var e;
      if (M) return Promise.resolve(M);
      var t = r("WAWebBrowserInfo")(),
        n = babelHelpers.extends(
          {
            appVersion: o("WAWebBuildConstants")
              .VERSION_BASE_WITH_WINDOWS_BUILD,
            appBuild: o("WAWebWamUtils").getAppBuild(),
            platform: o("WAWebWamEnumPlatformType").PLATFORM_TYPE.WEBCLIENT,
            webcWebArch: ye(),
            appIsBetaRelease: await o("WAWebWamUtils").getAppIsBetaRelease(),
            browser: t.name || null,
            browserVersion: t.ua || null,
            deviceName: t.os || null,
            deviceVersion: t.version || null,
            osVersion: t.version || null,
            memClass: o("WAWebBrowserApi").getMemClass(),
            numCpu: o("WAWebBrowserApi").getNumCpu(),
            webcEnv: o("WAWebWamUtils").getWamEnv(),
            webcTabId: o("WAWebUserPrefsTabMutex").THIS_TAB,
            webcWebPlatform: o("WAWebWamEnumWebcWebPlatformType")
              .WEBC_WEB_PLATFORM_TYPE[o("WAWebWamPlatform").getWamPlatform()],
            ocVersion: o("WAWebIsOfficialClient").isOfficialClient ? 1 : 0,
            deviceClassification: o("WAWebWamEnumDeviceClassification")
              .DEVICE_CLASSIFICATION.DESKTOP,
            webcRevision: r("SiteData").client_revision,
            abKey2:
              (e = o("WAWebABPropsLocalStorage").getABKey()) != null ? e : "",
          },
          r("WAWebEnvironment").isGuest
            ? o("WAWebGuestCoreWamUtils").getGuestWamOverrides()
            : {},
        );
      return (
        (M = n),
        (o("WAWebWamGlobals").Global.commitOnSet = !1),
        o("WAWebWamGlobals").Global.set(M),
        (o("WAWebWamGlobals").Global.commitOnSet = !0),
        Object.keys(n).forEach(function (e) {
          return o("WAWebWamUtils").maybeForwardWamAttributeToJestE2e(
            e,
            String(n[e]),
          );
        }),
        n
      );
    }
    function ae(e) {
      var t = e.flushWamBuffers,
        n = e.job;
      return (
        $.push(n),
        P
          ? t !== "none"
            ? ((Q = !1),
              (X = !0),
              self.setTimeout(function () {
                return v.forceRunNow(t);
              }, 1))
            : v.onOrBefore(
                o("WAWebWamUtils").getInMemoryBufferingDurationInSecs() * 1e3,
              )
          : t === "realtime" && r("justknobx")._("3237")
            ? self.setTimeout(function () {
                return v.forceRunNow("realtime");
              }, 1)
            : t !== "none" && (v.cancel(), (Q = !0), (X = !1)),
        K.promise
      );
    }
    function ie() {
      ((P = !1), v.cancel());
      var e = K;
      return ((K = new (o("WAResolvable").Resolvable)()), e);
    }
    function le() {
      ((P = !0),
        (q = !0),
        (X = !1),
        $.length > 0 &&
          v.onOrBefore(
            o("WAWebWamUtils").getInMemoryBufferingDurationInSecs() * 1e3,
          ),
        Q && ((Q = !1), (X = !0), v.forceRunNow()));
    }
    async function se(e) {
      var t = X,
        n = !(e === "realtime" && r("justknobx")._("3237")),
        a = n ? ie() : null,
        i,
        l;
      if (e === "realtime") {
        i = ["realtime"];
        var s = $.reduce(
          function (e, t) {
            var n = e[0],
              r = e[1];
            return (
              !Array.isArray(t) && t.wamChannel === "realtime"
                ? n.push(t)
                : r.push(t),
              [n, r]
            );
          },
          [[], []],
        );
        ((l = s[0]), ($ = s[1]));
      } else
        ((i = ["regular", "realtime", "none"].concat(S)),
          (l = [].concat($)),
          ($ = []));
      try {
        var u = await oe();
        if (e !== "realtime") {
          var c = await o("WAWebWamPrivateStats").maybeRotatePsIds();
          await Promise.all(
            c.map(function (e) {
              return ue(e, u);
            }),
          );
        }
        var d = {
          persistedEventCount: 0,
          uploadEventCount: 0,
          uploadStarted: !1,
          writeFailed: !1,
        };
        return (
          await Promise.all(
            i.map(function (e) {
              return me({
                forceFlushBuffers: t,
                key: e,
                localScopeLockedInGlobals: u,
                passCounts: d,
                toBeExecuted: l,
              });
            }),
          ),
          j(d),
          d
        );
      } finally {
        n && (a == null || a.resolve(), le());
      }
    }
    async function ue(e, t, n) {
      var r = await _e(e, t);
      return (n == null || n(r), (D[e] = await ce(e, t)), D[e]);
    }
    async function ce(e, t) {
      return new (o("WAWebWamLibContext").WamContext)(
        e,
        await r("WAWebWamStorage").getNextSequenceNumberForStream(E),
        t,
      );
    }
    async function de(e, t) {
      var n,
        r = (n = D[e]) != null ? n : await ce(e, t);
      return ((D[e] = r), r);
    }
    async function me(e) {
      var t = e.forceFlushBuffers,
        n = e.key,
        a = e.localScopeLockedInGlobals,
        i = e.passCounts,
        l = e.toBeExecuted,
        s = o("WAWebWamUtils").getChannelFromBufferKey(n),
        u;
      try {
        u = await de(n, a);
      } catch (e) {
        var c,
          d = r("getErrorSafe")(e);
        (o("WALogger").WARN(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[wam] executePendingForContext failed to get context ",
              "",
            ])),
          String((c = d.stack) != null ? c : d),
        ),
          (i.writeFailed = !0));
        return;
      }
      var m = 0,
        p = 0,
        g = function (t) {
          ((i.persistedEventCount += t ? p : 0),
            (i.writeFailed = i.writeFailed || !t),
            (p = 0));
        };
      try {
        for (var h = 0; h < l.length; h++) {
          if (u.size() > o("WAWebWamConstants").WAM_MAX_BUFFER_SIZE) {
            var y = await ue(n, a, g);
            if (y == null) break;
            u = y;
          }
          var C = l[h];
          if (Array.isArray(C)) {
            var v = C[0],
              S = C[1],
              R = s === "realtime" ? "regular" : s;
            v.channels.includes(R) &&
              ((a[v.name] = S), u.set(v.id, S), ne(v, S));
          } else {
            var b = C;
            (((b.wamChannel === "regular" || b.wamChannel === "realtime") &&
              b.wamChannel === s) ||
              (b.wamChannel === "private" &&
                n ===
                  o("WAWebWamPrivateStats").getPrivateStatsKeyFromInt(
                    b.privateStatsIdInt,
                  ))) &&
              (u.write(b), m++, p++);
          }
        }
        if (pe(u, t)) {
          var L = o("WAWebUserPrefsIsLoggedIn").isLoggedIn();
          if (!L) {
            u.buffer.size() > o("WAWebWamConstants").WAM_MAX_BUFFER_SIZE
              ? ((D[n] = null), (i.writeFailed = !0))
              : await _e(n, a);
            return;
          }
          ((i.uploadStarted = !0), (i.uploadEventCount += m), await fe(n));
        } else g(await _e(n, a));
      } catch (e) {
        var E,
          k = r("getErrorSafe")(e);
        (o("WALogger").WARN(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "[wam] _executePending error ",
              "",
            ])),
          String((E = k.stack) != null ? E : k),
        ),
          o("WAWebCrashlog").upload({ reason: "wam-error" }),
          new (o("WAWebWamClientErrorsWamEvent").WamClientErrorsWamEvent)({
            wamClientBufferDropErrorCount: 1,
          }).commit(),
          (D[n] = null),
          (i.writeFailed = !0));
      }
    }
    function pe(e, t) {
      var n = o("WATimeUtils").unixTimeWithoutClockSkewCorrection();
      return (
        e.eventsWritten > 0 &&
        (t ||
          e.size() > o("WAWebWamConstants").WAM_MAX_BUFFER_SIZE ||
          n >= x + o("WAWebWamUtils").getBufferRotateIntervalInSecs() ||
          !N) &&
        z()
      );
    }
    async function _e(e, t) {
      if (!D[e]) return !0;
      var n = D[e].stringBuffer();
      if (!n) return !0;
      var a = r("nullthrows")(D[e]).unsavedPortion;
      if (a && a.eventsWritten === 0) return !0;
      var i = r("nullthrows")(D[e]).saveKey;
      try {
        if (a) {
          var l = await r("WAWebWamStorage").update(i, e, n);
          if (!D[e]) return l;
          if (l) r("nullthrows")(D[e]).unsavedPortion = await ce(e, t);
          else return ((D[e] = D[e].unsavedPortion), await _e(e, t));
        } else {
          var s = await r("WAWebWamStorage").add(i, e, n);
          return (
            D[e] && (r("nullthrows")(D[e]).unsavedPortion = await ce(e, t)),
            s
          );
        }
        return !0;
      } catch (e) {
        var u = r("getErrorSafe")(e);
        return (
          o("WALogger").WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[wam] save WamStorage failed to save ",
                "",
              ])),
            String(u),
          ),
          !1
        );
      }
    }
    async function fe(e) {
      var t;
      try {
        t = await r("WAWebWamStorage").deleteAll(e);
      } catch (e) {
        var n = r("getErrorSafe")(e);
        ((t = {}),
          o("WALogger").WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[wam] sendAllLogs failed to read because ",
                "",
              ])),
            String(n),
          ));
      }
      var a = t;
      if (D[e]) {
        D[e].unsavedPortion &&
          !(D[e].saveKey in a) &&
          (D[e] = D[e].unsavedPortion);
        var i = r("nullthrows")(D[e]).saveKey;
        a[i] = r("nullthrows")(D[e]).stringBuffer();
      }
      var l = await Promise.all(
          Object.entries(a).map(function (t) {
            var n = t[0],
              r = t[1];
            return ge(r, n, o("WAWebWamUtils").getChannelFromBufferKey(e));
          }),
        ),
        s = l.filter(Boolean);
      if (
        (s.length !== l.length &&
          ((x = o("WATimeUtils").unixTimeWithoutClockSkewCorrection()),
          (N = !0)),
        D[e] && !s.includes(D[e].saveKey) && (D[e] = null),
        s.length !== 0)
      ) {
        var u = r("sumBy")(s, function (e) {
          return a[e].length;
        });
        u < o("WAWebWamConstants").WAM_MAX_BUFFER_SIZE
          ? await Promise.all(
              s.map(async function (t) {
                try {
                  await r("WAWebWamStorage").add(t, e, a[t]);
                } catch (e) {
                  o("WALogger").WARN(
                    y ||
                      (y = babelHelpers.taggedTemplateLiteralLoose([
                        "sendAllLogs: adding to WamStorage failed",
                      ])),
                  );
                }
              }),
            )
          : ((D[e] = null),
            new (o("WAWebWamClientErrorsWamEvent").WamClientErrorsWamEvent)({
              wamClientBufferDropErrorCount: 1,
            }).commit(),
            o("WALogger").WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "wam dropped ",
                  " buffers! (",
                  " bytes)",
                ])),
              s.length,
              u,
            ));
      }
    }
    async function ge(e, t, n) {
      return e === "" || e[0] === "["
        ? Promise.resolve(void 0)
        : o("WAWebWamUtils").isWamBufferTooBigToUpload(e)
          ? (new (o("WAWebWamClientErrorsWamEvent").WamClientErrorsWamEvent)({
              wamClientBufferDropErrorCount: 1,
            }).commit(),
            Promise.resolve(void 0))
          : n === "private"
            ? b.load().then(function (n) {
                return n(e, t);
              })
            : r("WAWebUploadStatsBackend")(e, t);
    }
    var he = new Map([
      ["sandcastle", "dev"],
      ["trunkstable", "C1"],
    ]);
    function ye() {
      var e = r("gkx")("26256");
      if (e) return "jest-e2e";
      if (!r("isStringNullOrEmpty")(o("WAWebBuildConstants").PUSH_PHASE)) {
        var t;
        return (t = he.get(o("WAWebBuildConstants").PUSH_PHASE)) != null
          ? t
          : o("WAWebBuildConstants").PUSH_PHASE;
      }
    }
    ((l.Wam = k),
      (l.initWamRuntime = I),
      (l.getSerializedAbKey2 = w),
      (l.getPendingWamEventCount = A),
      (l.addWamPassListener = O),
      (l.saveWamQueueWithoutUpload = V),
      (l.setWamUploadAllowedCheck = G),
      (l.sendAllLogs = fe),
      (l.getPushPhase = ye));
  },
  98,
);
