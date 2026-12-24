__d(
  "WAWebPageLoadLoggingImpl",
  [
    "Env",
    "WACyrb53Hash",
    "WALogger",
    "WAWebABProps",
    "WAWebCoreActionsODS",
    "WAWebDeviceFeatures",
    "WAWebEncryptedRid",
    "WAWebEnvironment",
    "WAWebForceFlushWamBuffers",
    "WAWebLoggedOutSeparationGating",
    "WAWebMainThreadAnrStats",
    "WAWebODS",
    "WAWebPageLoadLogging",
    "WAWebPageLoadMainThreadStats",
    "WAWebPageLoadTierStats",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebQplFlowWrapper",
    "WAWebSharedDictionaryLink",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsMultiDevice",
    "WAWebUserPrefsStore",
    "WAWebWaUlCookieUtils",
    "WAWebWamPageLoadReporter",
    "WAWebWebcPageLoad2WamEvent",
    "WebWorkerV4DedicatedTierOnePreload",
    "gkx",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = r("qpl")._(891431414, "3268"),
      _,
      f = !1,
      g = { socket_error_count: 0 },
      h = r("WAWebPonyfillsCryptoRandomUUID")(),
      y = null,
      C = null,
      b = !1,
      v = !1,
      S = 12e4,
      R = 6e5;
    function L() {
      return f
        ? !1
        : (_ != null ||
            ((_ = o("WAWebQplFlowWrapper").QPL.markerStart(p, {
              annotations: {
                bool: {
                  mh_default_async_await_wa: r("gkx")("8891"),
                  wa_web_media_wasm_worker_split: r("gkx")("24042"),
                  wa_web_prefetch_startup_resources: r("gkx")("27710"),
                  wa_web_sw_prefetch_startup_resources: r("gkx")("27785"),
                  wa_web_rsrc_shared_dictionary_eligible:
                    (m || (m = r("Env"))).wa_web_rsrc_shared_dictionary != null,
                  wa_web_rsrc_shared_dictionary:
                    m.wa_web_rsrc_shared_dictionary === !0,
                },
                string: {
                  logged_out_separation: o(
                    "WAWebLoggedOutSeparationGating",
                  ).getLoggedOutSeparationExperiment(),
                  page_load_id: h,
                  sub_platform: N(),
                },
              },
              timestamp: 0,
            })),
            E(),
            y == null &&
              ((C = self.setTimeout(k, S)),
              (y = self.setTimeout(function () {
                f || (P(), (f = !0));
              }, R)))),
          !0);
    }
    function E() {
      var e;
      if ((m || (m = r("Env"))).wa_web_rsrc_shared_dictionary != null) {
        var t = o("WAWebSharedDictionaryLink").getSharedDictionaryState(),
          n = t.downloadAgeHours,
          a = t.linkAttempts,
          i = t.state;
        if (
          (o("WAWebMainThreadAnrStats").recordSharedDictionaryState(i),
          (e = _) == null ||
            e.annotate(
              babelHelpers.extends(
                { string: { wa_web_rsrc_shared_dictionary_state: i } },
                n != null
                  ? { int: { wa_web_rsrc_shared_dictionary_download_age_h: n } }
                  : {},
              ),
            ),
          a != null)
        ) {
          var l;
          (l = _) == null ||
            l.annotate({
              int: { wa_web_rsrc_shared_dictionary_link_attempts: a },
            });
        }
      }
    }
    function k() {
      f ||
        (o("WAWebCoreActionsODS").logPageLoadError(),
        o("WAWebSharedDictionaryLink").addSharedDictionaryLinkWhenIdle(),
        r("WAWebODS").incr("web.page_load.error.timeout"),
        o("WAWebCoreActionsODS").markPageLoadComplete(),
        (b = !0),
        I("error_timeout", {
          data: { bool: { is_foreground_at_error_timeout: !document.hidden } },
        }),
        U());
    }
    function I(e, t) {
      var n;
      (n = _) == null || n.addPoint(e, t);
    }
    function T(e) {
      var t;
      (t = _) == null || t.annotate(e);
    }
    function D(e, t, n) {
      var a;
      if (L()) {
        if (o("WAWebUserPrefsMultiDevice").isRegistered()) {
          var i = o("WAWebEncryptedRid").getEncryptedRid();
          i != null && O({ encrypted_rid: i });
        }
        var l = document.referrer;
        if (r("WAWebEnvironment").isWeb && l != null && l !== "")
          try {
            l = new URL(l).hostname;
          } catch (e) {
            l = "INVALID";
          }
        var s = o("WAWebWaUlCookieUtils").getWaUlCookieIfLoggedOut(),
          u = s != null ? r("WACyrb53Hash")(s) : null;
        (O(
          babelHelpers.extends(
            {
              qr_screen: e,
              qr_screen_experience: t != null ? t : -1,
              is_foreground: !document.hidden,
              page_load_id: h,
              sub_platform: N(),
              referrer: l,
              random_user_id: u != null ? u : -1,
              locale: n != null ? n : void 0,
              touch_presence: o(
                "WAWebDeviceFeatures",
              ).getTouchPresenceForTouchOnlyCallers(),
            },
            o("WAWebPageLoadMainThreadStats").getMainThreadStatsAnnotations(),
          ),
        ),
          U(),
          (a = _) == null || a.end(2),
          (_ = null),
          new (o("WAWebWebcPageLoad2WamEvent").WebcPageLoad2WamEvent)({
            webcPageLoadId: h,
          }).commit(),
          (f = !0),
          o("WAWebSharedDictionaryLink").addSharedDictionaryLinkWhenIdle(),
          x(),
          b || $(e),
          o("WAWebCoreActionsODS").markPageLoadComplete(),
          X(),
          !b &&
            o("WAWebABProps").getABPropConfigValue(
              "webc_page_load_early_commit_enabled",
            ) &&
            o("WAWebWamPageLoadReporter").logWamPageLoad(),
          self.setTimeout(function () {
            return o("WAWebForceFlushWamBuffers").forceFlushAllWamAndQplBuffers(
              !1,
            );
          }, 1e4));
      }
    }
    function x() {
      (C != null && (self.clearTimeout(C), (C = null)),
        y != null && (self.clearTimeout(y), (y = null)));
    }
    function $(e) {
      (r("WAWebODS").incr("web.page_load.success"),
        e
          ? r("WAWebODS").incr("web.page_load.success.qr")
          : r("WAWebODS").incr("web.page_load.success.main"));
    }
    function P() {
      var e;
      _ != null &&
        (O(
          babelHelpers.extends(
            {
              is_foreground: !document.hidden,
              page_load_id: h,
              sub_platform: N(),
            },
            o("WAWebPageLoadMainThreadStats").getMainThreadStatsAnnotations(),
          ),
        ),
        U(),
        (e = _) == null || e.end(113),
        (_ = null));
    }
    function N() {
      return r("WAWebEnvironment").isWindows
        ? "win_hybrid"
        : r("WAWebEnvironment").isWeb
          ? "web"
          : "";
    }
    var M = new Set();
    function w(e) {
      (L(), I(e + "_start"), M.add(e));
    }
    function A(t) {
      if (!M.has(t)) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[page load] ",
              " not started",
            ])),
          t,
        );
        return;
      }
      (L(), I(t + "_end"), M.delete(t));
    }
    function F(e, t) {
      var n = t != null ? t : Math.floor(self.performance.now());
      (Q(e, { qpl: n }), L(), I(e, { timestamp: n }));
    }
    function O(e) {
      g = babelHelpers.extends({}, g, e);
    }
    function B(e) {
      (O(e), L() && T(q(e)));
    }
    function W() {
      g.socket_error_count++;
    }
    function q(e) {
      var t = {};
      for (var n of Object.keys(e)) {
        var r = e[n];
        typeof r == "boolean"
          ? (t.bool == null && (t.bool = {}), (t.bool[n] = r))
          : typeof r == "number"
            ? (t.int == null && (t.int = {}), (t.int[n] = r))
            : typeof r == "string" &&
              (t.string == null && (t.string = {}), (t.string[n] = r));
      }
      return t;
    }
    function U() {
      (V(), T(q(g)));
    }
    function V() {
      v || ((v = !0), H(), G(), z());
    }
    function H() {
      var e;
      if (_ != null) {
        var t =
          (e = window) == null || (e = e.performance) == null
            ? void 0
            : e.getEntriesByType("navigation")[0];
        if (t == null) {
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[page load] no navigation timing entry",
              ])),
          );
          return;
        }
        (I("request_start", { timestamp: t.requestStart }),
          I("response_end", { timestamp: t.responseEnd }),
          I("dom_complete", { timestamp: t.domComplete }));
      }
    }
    function G() {
      if (_ != null) {
        var e = o("WAWebPageLoadTierStats").getTierStats(),
          t = e[0],
          n = e[1];
        O(babelHelpers.extends({}, n));
        for (var r of [
          "tierOne_start",
          "tierTwo_start",
          "tierThree_start",
          "tierOne_end",
          "tierTwo_end",
          "tierThree_end",
        ])
          if (t[r]) {
            var a = t[r];
            I(r, { timestamp: a });
          }
      }
    }
    function z() {
      if (_ != null) {
        var e = j(
          o("WebWorkerV4DedicatedTierOnePreload").getTierOnePreloadSrcs(),
        );
        e != null &&
          (I("worker_t1_preload_requested", {
            timestamp: Math.floor(e.allRequestedAt),
          }),
          I("worker_t1_preload_loaded", {
            timestamp: Math.floor(e.allLoadedAt),
          }));
      }
    }
    function j(e) {
      var t = null;
      for (var n of e) {
        var r,
          o,
          a,
          i,
          l = self.performance.getEntriesByName(n, "resource");
        if (l.length === 0) return null;
        var s = Math.min.apply(
            Math,
            l.map(function (e) {
              return e.startTime;
            }),
          ),
          u = Math.max.apply(
            Math,
            l.map(function (e) {
              return e.startTime + e.duration;
            }),
          );
        t = {
          allLoadedAt: Math.max(
            (r = (o = t) == null ? void 0 : o.allLoadedAt) != null ? r : u,
            u,
          ),
          allRequestedAt: Math.max(
            (a = (i = t) == null ? void 0 : i.allRequestedAt) != null ? a : s,
            s,
          ),
        };
      }
      return t;
    }
    var K = { wamComplete: !1, qplComplete: !1, timestamps: new Map() };
    function Q(e, t) {
      var n = K.timestamps.get(e);
      (n == null && ((n = {}), K.timestamps.set(e, n)),
        n.qpl == null && t.qpl != null && (n.qpl = t.qpl),
        n.wam == null && t.wam != null && (n.wam = t.wam));
    }
    function X() {
      ((K.qplComplete = !0), te());
    }
    function Y() {
      ((K.wamComplete = !0), te());
    }
    var J = 20,
      Z = 9e4,
      ee = null;
    function te() {
      if (!(K.wamComplete && K.qplComplete)) {
        ee == null &&
          (ee = self.setTimeout(function () {
            var e = K.wamComplete ? "qpl" : "wam",
              t = "page-load-validation-missing-" + e;
            if (e === "wam") {
              var n = o(
                  "WAWebWamPageLoadReporter",
                ).getWamPageLoadTimingCompletion(),
                r = n.uiTimingComplete,
                a = n.wsTimingComplete;
              !r && !a
                ? (t += "-incomplete-both-timings")
                : r
                  ? a
                    ? (t += "-completed-timings")
                    : (t += "-incomplete-ws-timing")
                  : (t += "-incomplete-ui-timing");
            }
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[page load] missing completion marker for ",
                    " after ",
                    "ms",
                  ])),
                e,
                Z,
              )
              .sendLogs(t, { sampling: 0.01 });
          }, Z));
        return;
      }
      ee != null && (self.clearTimeout(ee), (ee = null));
      var e = !1;
      for (var t of K.timestamps.entries()) {
        var n = t[0],
          r = t[1],
          a = r.qpl,
          i = r.wam;
        a != null &&
          i != null &&
          Math.abs(a - i) > J &&
          (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[page load] ",
                " qpl: ",
                " wam: ",
                " diff: ",
                "",
              ])),
            n,
            a,
            i,
            Math.abs(a - i),
          ),
          (e = !0));
      }
      e &&
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[page load] validation failed",
              ])),
          )
          .sendLogs("page-load-validation", { sampling: 0.01 });
    }
    function ne() {
      return null;
    }
    function re() {
      o("WAWebPageLoadLogging").setImpl({
        endPageLoadQpl: D,
        endPageLoadQplMeasure: A,
        startPageLoadQplMeasure: w,
        addPageLoadQplPoint: F,
        addPageLoadQplAnnotation: O,
        addPageLoadQplAnnotationNow: B,
        incrementPageLoadQplSocketError: W,
        addPageLoadValidationData: Q,
        setWamCompleteForValidation: Y,
        PAGE_LOAD_ID: h,
      });
    }
    l.setPageLoadLoggingImpl = re;
  },
  98,
);
