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
    "WAWebLocalStorage",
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
        "web_addon_delete_batched_parent_lookup",
        "web_contact_sort_letters_first_once_per_sort",
      ],
      v = new Map([
        ["130603", "control"],
        ["130604", "rollout_test"],
        ["130605", "stage_test"],
      ]),
      S = new Set(v.values()),
      R = "wa_crash_qe_group",
      L = "wa_crash_arms",
      E = /^(-|\d{1,6}=[\w.]{1,20}(,\d{1,6}=[\w.]{1,20}){0,19})$/,
      k = /^([A-Za-z]{1,40})\.([A-Za-z]{1,40})\.(-?\d{1,11})\.(\d{1,11})$/,
      I = null,
      T = null,
      D = null,
      x = null,
      $ = new Map();
    function P() {
      o("WAWebLogForCrash").onLogForCrashReady(function () {
        O();
      });
    }
    function N() {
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
            $.set("subplatform", e));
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
                $.set("wa:windowsBuild", t));
            }
          },
        ),
        o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
          "wa:prevFail",
          function () {
            if (r("WAWebEnvironment").isWindows) {
              var e = A();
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
                $.set("wa:prevFail", e));
            }
          },
        ));
    }
    function M() {
      o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:qeGroup",
        function () {
          var e =
            r("WAWebLocalStorage") == null
              ? void 0
              : r("WAWebLocalStorage").getItem(R);
          e == null ||
            !S.has(e) ||
            (o("WAWebLogForCrash").onLogForCrashReady(function () {
              return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                "wa:qeGroup",
                function () {
                  return o("WAWebLogForCrash").logForCrash("wa:qeGroup", e);
                },
              );
            }),
            $.set("wa:qeGroup", e),
            (D = e));
        },
      );
    }
    function w() {
      o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:crashArms",
        function () {
          var e =
            r("WAWebLocalStorage") == null
              ? void 0
              : r("WAWebLocalStorage").getItem(L);
          e == null ||
            !E.test(e) ||
            (o("WAWebLogForCrash").onLogForCrashReady(function () {
              return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                "wa:crashArms",
                function () {
                  return o("WAWebLogForCrash").logForCrash("wa:crashArms", e);
                },
              );
            }),
            $.set("wa:crashArms", e),
            (x = e));
        },
      );
    }
    function A() {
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
      var r = k.exec(n);
      return r == null
        ? JSON.stringify({ bad: 1 })
        : JSON.stringify({
            k: r[1],
            r: r[2],
            x: Number(r[3]),
            age: Math.round(Date.now() / 1e3) - Number(r[4]),
          });
    }
    function F() {
      var e;
      ((e = o("WAWebAICrashAnnotationGate")).runAICrashAnnotation(
        "wa:loadCount",
        function () {
          var e = K();
          (o("WAWebLogForCrash").onLogForCrashReady(function () {
            return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
              "wa:loadCount",
              function () {
                return o("WAWebLogForCrash").logForCrash("wa:loadCount", e);
              },
            );
          }),
            $.set("wa:loadCount", e));
        },
      ),
        e.runAICrashAnnotation("wa:loadsHr", function () {
          var e = Q();
          e <= 1 ||
            (o("WAWebLogForCrash").onLogForCrashReady(function () {
              return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
                "wa:loadsHr",
                function () {
                  return o("WAWebLogForCrash").logForCrash("wa:loadsHr", e);
                },
              );
            }),
            $.set("wa:loadsHr", e));
        }),
        e.runAICrashAnnotation("wa:vis0", function () {
          var e = j();
          (o("WAWebLogForCrash").onLogForCrashReady(function () {
            return o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
              "wa:vis0",
              function () {
                return o("WAWebLogForCrash").logForCrash("wa:vis0", e);
              },
            );
          }),
            $.set("wa:vis0", e));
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
            $.set("wa:reloadReason", e));
        }));
    }
    function O() {
      ($.forEach(function (e, t) {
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
            (z(),
              document.addEventListener("prerenderingchange", z, { once: !0 }));
          },
        ),
        o("WAWebNetworkCrashAnnotations").rewriteNetworkStateForCrash(),
        (I = x),
        (T = D),
        B(),
        self.setInterval(B, h));
    }
    function B() {
      (H(),
        W(),
        q(),
        o("WAWebSuspendCrashAnnotations").annotateCrashWithRefreshTick(h));
    }
    function W() {
      o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:crashArms",
        function () {
          var e = o("WAWebABPropsCache").isABPropConfigsReady();
          if (!(!e && x != null)) {
            var t =
              b
                .flatMap(function (e) {
                  var t = o("WAWebABPropsConfigs").ABPropConfigs[e],
                    n = t[0],
                    r = t[2],
                    a = o("WAWebABPropsCache").peekABPropConfigValue(e),
                    i = a.value;
                  return i === r
                    ? []
                    : [
                        n +
                          "=" +
                          (typeof i == "boolean" ? Number(i) : String(i)),
                      ];
                })
                .join(",") || "-";
            (t !== I &&
              (o("WAWebLogForCrash").logForCrash("wa:crashArms", t), (I = t)),
              e &&
                t !== x &&
                ((x = t),
                r("WAWebLocalStorage") == null ||
                  r("WAWebLocalStorage").setItem(L, t)));
          }
        },
      );
    }
    function q() {
      o("WAWebAICrashAnnotationGate").runAICrashAnnotation(
        "wa:qeGroup",
        function () {
          if (o("WAWebABPropsCache").isABPropConfigsReady()) {
            var e = V();
            e !== T &&
              (e == null
                ? o("WAWebLogForCrash").clearCrashLog("wa:qeGroup")
                : o("WAWebLogForCrash").logForCrash("wa:qeGroup", e),
              (T = e),
              U(e));
          }
        },
      );
    }
    function U(e) {
      e == null
        ? r("WAWebLocalStorage") == null || r("WAWebLocalStorage").removeItem(R)
        : r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").setItem(R, e);
    }
    function V() {
      for (var e of o("WAWebABPropsCache").getAllABPropsMap().values()) {
        var t = e.configExpoKey,
          n = t == null ? null : v.get(t);
        if (n != null) return n;
      }
      return null;
    }
    function H() {
      o("WAWebSafeCrashAnnotation").runCrashAnnotationSafely(
        "used_js_heap_size",
        function () {
          var e = J(self.performance, "memory");
          (G("used_js_heap_size", J(e, "usedJSHeapSize")),
            G("js_heap_size_limit", J(e, "jsHeapSizeLimit")));
          var t = J(navigator, "deviceMemory");
          (G("device_memory", typeof t == "number" ? t * C : void 0),
            o("WAWebHeapCrashAnnotations").noteUsedHeapMBForCrash(
              o("WAWebHeapCrashAnnotations").readUsedHeapMB(),
            ));
        },
      );
    }
    function G(e, t) {
      typeof t == "number" && o("WAWebLogForCrash").logForCrash(e, t, y);
    }
    function z() {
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
            r = J(t, "activationStart");
          o("WAWebLogForCrash").logForCrash(
            "wa:nav",
            JSON.stringify({
              type: J(t, "type"),
              act: typeof r == "number" && r > 0 ? Math.round(r) : void 0,
              pre: J(n, "prerendering") === !0 ? 1 : void 0,
              disc: J(n, "wasDiscarded") === !0 ? 1 : void 0,
              vis: document.visibilityState,
            }),
          );
        },
      );
    }
    function j() {
      var e,
        t =
          (e = self.PerformanceObserver) == null
            ? void 0
            : e.supportedEntryTypes,
        n =
          Array.isArray(t) && t.includes("visibility-state")
            ? self.performance.getEntriesByType("visibility-state")[0]
            : void 0,
        r = J(n, "name");
      return JSON.stringify({
        n: typeof r == "string" ? r.charAt(0) : void 0,
        v: document.visibilityState.charAt(0),
        f: document.hasFocus() ? 1 : 0,
        ms: Math.round(self.performance.now()),
      });
    }
    function K() {
      var t = Date.now(),
        n = []
          .concat(Y(), [t])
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
    function Q() {
      var e = Math.floor(Date.now() / g),
        t = X().filter(function (t) {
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
    function X() {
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
    function Y() {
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
    function J(e, t) {
      return e != null && typeof e == "object" ? e[t] : void 0;
    }
    function Z(e) {
      o("WAWebLogForCrash").onLogForCrashReady(function () {
        o("WAWebLogForCrash").logForCrash(
          "wa:voipBootstrapMode",
          e ? "pre-init" : "legacy-pj",
        );
      });
    }
    ((l.initCrashAnnotations = P),
      (l.annotateCrashWithPlatform = N),
      (l.annotateCrashWithSavedQeGroup = M),
      (l.annotateCrashWithSavedCrashArms = w),
      (l.annotateCrashWithRecentLoads = F),
      (l.logVoipWorkerBootstrapModeForCrash = Z));
  },
  98,
);
