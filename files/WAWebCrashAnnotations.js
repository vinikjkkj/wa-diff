__d(
  "WAWebCrashAnnotations",
  [
    "WALogger",
    "WAWebABPropsCache",
    "WAWebABPropsConfigs",
    "WAWebAICrashAnnotationGate",
    "WAWebBuildConstants",
    "WAWebEnvironment",
    "WAWebHeapCrashAnnotations",
    "WAWebLogForCrash",
    "WAWebNetworkCrashAnnotations",
    "WAWebReloadCrashAnnotations",
    "WAWebSafeCrashAnnotation",
    "WAWebSuspendCrashAnnotations",
    "WAWebTemporaryStorage",
    "WAWebWindowsQueryParams",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = "wa_crash_recent_load_times",
      m = 6e5,
      p = 20,
      _ = "wa_crash_load_minutes",
      f = 60,
      g = 60 * 1e3,
      h = 60 * 1e3,
      y = { isSystem: !0 },
      C = 1024 * 1024 * 1024,
      b = [
        "web_syncd_individual_mutation_index_lookup",
        "web_voip_main_thread_lock_fixes",
        "web_syncd_batched_orphan_apply",
        "web_filtered_contacts_coalesce_recompute",
        "web_db_upgrade_from_stored_version",
      ],
      v = new Map([
        ["130603", "control"],
        ["130604", "rollout_test"],
        ["130605", "stage_test"],
      ]),
      S = /^([A-Za-z]{1,40})\.([A-Za-z]{1,40})\.(-?\d{1,11})\.(\d{1,11})$/,
      R = null,
      L = null,
      E = new Map();
    function k() {
      o("WAWebLogForCrash").onLogForCrashReady(function () {
        x();
      });
    }
    function I() {
      (o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
        "subplatform",
        function () {
          var e = r("WAWebEnvironment").isWindows ? "hybrid" : "web";
          (o("WAWebLogForCrash").onLogForCrashReady(function () {
            return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
              "subplatform",
              function () {
                return o("WAWebLogForCrash").logForCrash("subplatform", e);
              },
            );
          }),
            E.set("subplatform", e));
        },
      ),
        o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
          "wa:windowsBuild",
          function () {
            var e;
            if (r("WAWebEnvironment").isWindows) {
              var t =
                (e = o("WAWebBuildConstants").getWindowsBuild()) != null
                  ? e
                  : "unknown";
              (o("WAWebLogForCrash").onLogForCrashReady(function () {
                return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                  "wa:windowsBuild",
                  function () {
                    return o("WAWebLogForCrash").logForCrash(
                      "wa:windowsBuild",
                      t,
                    );
                  },
                );
              }),
                E.set("wa:windowsBuild", t));
            }
          },
        ),
        o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
          "wa:prevFail",
          function () {
            if (r("WAWebEnvironment").isWindows) {
              var e = T();
              e != null &&
                (o("WAWebLogForCrash").onLogForCrashReady(function () {
                  return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                    "wa:prevFail",
                    function () {
                      return o("WAWebLogForCrash").logForCrash(
                        "wa:prevFail",
                        e,
                      );
                    },
                  );
                }),
                E.set("wa:prevFail", e));
            }
          },
        ));
    }
    function T() {
      var e,
        t,
        n =
          (e = new URLSearchParams(
            (t = self.location.search) != null ? t : "",
          ).get(
            o("WAWebWindowsQueryParams").WindowsQueryParam
              .PREV_RENDERER_FAILURE,
          )) != null
            ? e
            : "";
      if (n === "") return null;
      var r = S.exec(n);
      return r == null
        ? JSON.stringify({ bad: 1 })
        : JSON.stringify({
            k: r[1],
            r: r[2],
            x: Number(r[3]),
            age: Math.round(Date.now() / 1e3) - Number(r[4]),
          });
    }
    function D() {
      var e;
      ((e = o("WAWebAICrashAnnotationGate")).runAICrashAnnotation(
        "wa:loadCount",
        function () {
          var e = B();
          (o("WAWebLogForCrash").onLogForCrashReady(function () {
            return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
              "wa:loadCount",
              function () {
                return o("WAWebLogForCrash").logForCrash("wa:loadCount", e);
              },
            );
          }),
            E.set("wa:loadCount", e));
        },
      ),
        e.runAICrashAnnotation("wa:loadsHr", function () {
          var e = W();
          e <= 1 ||
            (o("WAWebLogForCrash").onLogForCrashReady(function () {
              return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                "wa:loadsHr",
                function () {
                  return o("WAWebLogForCrash").logForCrash("wa:loadsHr", e);
                },
              );
            }),
            E.set("wa:loadsHr", e));
        }),
        e.runAICrashAnnotation("wa:vis0", function () {
          var e = O();
          (o("WAWebLogForCrash").onLogForCrashReady(function () {
            return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
              "wa:vis0",
              function () {
                return o("WAWebLogForCrash").logForCrash("wa:vis0", e);
              },
            );
          }),
            E.set("wa:vis0", e));
        }),
        e.runAICrashAnnotation("wa:reloadReason", function () {
          var e = o("WAWebReloadCrashAnnotations").takeReloadReasonForCrash();
          e != null &&
            (o("WAWebLogForCrash").onLogForCrashReady(function () {
              return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                "wa:reloadReason",
                function () {
                  return o("WAWebLogForCrash").logForCrash(
                    "wa:reloadReason",
                    e,
                  );
                },
              );
            }),
            E.set("wa:reloadReason", e));
        }));
    }
    function x() {
      (E.forEach(function (e, t) {
        return (
          t === "subplatform"
            ? o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely
            : o("WAWebAICrashAnnotationGate").runAICrashAnnotation
        )(t, function () {
          return o("WAWebLogForCrash").logForCrash(t, e);
        });
      }),
        o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
          "wa:nav",
          function () {
            (F(),
              document.addEventListener("prerenderingchange", F, { once: !0 }));
          },
        ),
        o("WAWebNetworkCrashAnnotations").rewriteNetworkStateForCrash(),
        (R = null),
        (L = null),
        $(),
        self.setInterval($, h));
    }
    function $() {
      (w(),
        P(),
        N(),
        o("WAWebSuspendCrashAnnotations").annotateCrashWithRefreshTick(h));
    }
    function P() {
      o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:crashArms",
        function () {
          var e =
            b
              .flatMap(function (e) {
                var t = o("WAWebABPropsConfigs").ABPropConfigs[e],
                  n = t[0],
                  r = t[2],
                  a = o("WAWebABPropsCache").peekABPropConfigValue(e),
                  i = a.value;
                return i === r
                  ? []
                  : [n + "=" + (typeof i == "boolean" ? Number(i) : String(i))];
              })
              .join(",") || "-";
          e !== R &&
            (o("WAWebLogForCrash").logForCrash("wa:crashArms", e), (R = e));
        },
      );
    }
    function N() {
      o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:qeGroup",
        function () {
          var e = M();
          e == null ||
            e === L ||
            (o("WAWebLogForCrash").logForCrash("wa:qeGroup", e), (L = e));
        },
      );
    }
    function M() {
      for (var e of o("WAWebABPropsCache").getAllABPropsMap().values()) {
        var t = e.configExpoKey,
          n = t == null ? null : v.get(t);
        if (n != null) return n;
      }
      return null;
    }
    function w() {
      o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
        "used_js_heap_size",
        function () {
          var e = V(self.performance, "memory");
          (A("used_js_heap_size", V(e, "usedJSHeapSize")),
            A("js_heap_size_limit", V(e, "jsHeapSizeLimit")));
          var t = V(navigator, "deviceMemory");
          (A("device_memory", typeof t == "number" ? t * C : void 0),
            o("WAWebHeapCrashAnnotations").noteUsedHeapMBForCrash(
              o("WAWebHeapCrashAnnotations").readUsedHeapMB(),
            ));
        },
      );
    }
    function A(e, t) {
      typeof t == "number" && o("WAWebLogForCrash").logForCrash(e, t, y);
    }
    function F() {
      o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
        "wa:nav",
        function () {
          var e,
            t =
              (e = self.performance) == null ||
              e.getEntriesByType == null ||
              (e = e.getEntriesByType("navigation")) == null
                ? void 0
                : e[0],
            n = document,
            r = V(t, "activationStart");
          o("WAWebLogForCrash").logForCrash(
            "wa:nav",
            JSON.stringify({
              type: V(t, "type"),
              act: typeof r == "number" && r > 0 ? Math.round(r) : void 0,
              pre: V(n, "prerendering") === !0 ? 1 : void 0,
              disc: V(n, "wasDiscarded") === !0 ? 1 : void 0,
              vis: document.visibilityState,
            }),
          );
        },
      );
    }
    function O() {
      var e,
        t =
          (e = self.PerformanceObserver) == null
            ? void 0
            : e.supportedEntryTypes,
        n =
          Array.isArray(t) && t.includes("visibility-state")
            ? self.performance.getEntriesByType("visibility-state")[0]
            : void 0,
        r = V(n, "name");
      return JSON.stringify({
        n: typeof r == "string" ? r.charAt(0) : void 0,
        v: document.visibilityState.charAt(0),
        f: document.hasFocus() ? 1 : 0,
        ms: Math.round(self.performance.now()),
      });
    }
    function B() {
      var t = Date.now(),
        n = []
          .concat(U(), [t])
          .filter(function (e) {
            return e <= t && t - e < m;
          })
          .slice(-p);
      try {
        r("WAWebTemporaryStorage").setItem(d, JSON.stringify(n));
      } catch (t) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[crash-annotations] failed to store recent load times: ",
              "",
            ])),
          t,
        );
      }
      return n.length;
    }
    function W() {
      var e = Math.floor(Date.now() / g),
        t = q().filter(function (t) {
          var n = t[0];
          return n <= e && e - n < f;
        }),
        n = t.find(function (t) {
          var n = t[0];
          return n === e;
        });
      n == null ? t.push([e, 1]) : n[1]++;
      try {
        r("WAWebTemporaryStorage").setItem(_, JSON.stringify(t));
      } catch (e) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[crash-annotations] failed to store page loads per minute: ",
              "",
            ])),
          e,
        );
      }
      return t.reduce(function (e, t) {
        var n = t[1];
        return e + n;
      }, 0);
    }
    function q() {
      try {
        var e,
          t = JSON.parse(
            (e = r("WAWebTemporaryStorage").getItem(_)) != null ? e : "[]",
          );
        return Array.isArray(t)
          ? t.flatMap(function (e) {
              return Array.isArray(e) &&
                typeof e[0] == "number" &&
                typeof e[1] == "number"
                ? [[e[0], e[1]]]
                : [];
            })
          : [];
      } catch (e) {
        return (
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[crash-annotations] failed to read page loads per minute: ",
                "",
              ])),
            e,
          ),
          []
        );
      }
    }
    function U() {
      try {
        var e,
          t = JSON.parse(
            (e = r("WAWebTemporaryStorage").getItem(d)) != null ? e : "[]",
          );
        return Array.isArray(t)
          ? t.filter(function (e) {
              return typeof e == "number";
            })
          : [];
      } catch (e) {
        return (
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[crash-annotations] failed to read recent load times: ",
                "",
              ])),
            e,
          ),
          []
        );
      }
    }
    function V(e, t) {
      return e != null && typeof e == "object" ? e[t] : void 0;
    }
    function H(e) {
      o("WAWebLogForCrash").onLogForCrashReady(function () {
        o("WAWebLogForCrash").logForCrash(
          "wa:voipBootstrapMode",
          e ? "pre-init" : "legacy-pj",
        );
      });
    }
    ((l.initCrashAnnotations = k),
      (l.annotateCrashWithPlatform = I),
      (l.annotateCrashWithRecentLoads = D),
      (l.logVoipWorkerBootstrapModeForCrash = H));
  },
  98,
);
