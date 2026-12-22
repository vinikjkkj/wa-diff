__d(
  "WAWebVoipWebWasmLoader",
  [
    "WAWebVoipQplHelpers",
    "WAWebVoipWasmArtifactRegistry",
    "WAWebVoipWebWasmWorkerResource",
    "WAWebVoipWorkerPolicy",
    "WAWebVoipWorkerShell",
    "WorkerBundleResource",
    "WorkerClient",
    "WorkerMessagePort",
    "bx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["type", "__name"],
      s = "2b71971ea48ad01004cfc660879655ec4da40f1d17ea4560277a2b395b1fa1a0",
      u = null,
      c = r("bx").getURL(r("bx")("32180"), { cacheBreaker: "1797922787330" }),
      d = (function (t) {
        var n =
            (t = globalThis.document) == null || (t = t.currentScript) == null
              ? void 0
              : t.src,
          a;
        return async function (t) {
          var i,
            l,
            d,
            m = this;
          (t === void 0 && (t = {}), (i = a) == null || i.dispose());
          var p, _;
          (function (e, t, n, r) {
            function o(e) {
              e = e.split("-")[0];
              for (var t = e.split(".").slice(0, 3); t.length < 3; )
                t.push("00");
              return (
                (t = t.map(function (e, t, n) {
                  return e.padStart(2, "0");
                })),
                t.join("")
              );
            }
            var a = function (t) {
                return [(t / 1e4) | 0, ((t / 100) | 0) % 100, t % 100].join(
                  ".",
                );
              },
              i = 2147483647,
              l =
                typeof process != "undefined" &&
                (e = process.versions) != null &&
                e.node
                  ? o(process.versions.node)
                  : i;
            if (l < i)
              throw new Error(
                "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
              );
            if (l < 2147483647)
              throw new Error(
                "This emscripten-generated code requires node v" +
                  a(2147483647) +
                  " (detected v" +
                  a(l) +
                  ")",
              );
            var s =
              typeof navigator != "undefined" &&
              (t = navigator.userAgent) != null &&
              t.includes("Safari/") &&
              navigator.userAgent.match(/Version\/(\d+\.?\d*\.?\d*)/)
                ? o(navigator.userAgent.match(/Version\/(\d+\.?\d*\.?\d*)/)[1])
                : i;
            if (s < 15e4)
              throw new Error(
                "This emscripten-generated code requires Safari v" +
                  a(15e4) +
                  " (detected v" +
                  s +
                  ")",
              );
            var u =
              typeof navigator != "undefined" &&
              (n = navigator.userAgent) != null &&
              n.match(/Firefox\/(\d+(?:\.\d+)?)/)
                ? parseFloat(
                    navigator.userAgent.match(/Firefox\/(\d+(?:\.\d+)?)/)[1],
                  )
                : i;
            if (u < 100)
              throw new Error(
                "This emscripten-generated code requires Firefox v100 (detected v" +
                  u +
                  ")",
              );
            var c =
              typeof navigator != "undefined" &&
              (r = navigator.userAgent) != null &&
              r.match(/Chrome\/(\d+(?:\.\d+)?)/)
                ? parseFloat(
                    navigator.userAgent.match(/Chrome\/(\d+(?:\.\d+)?)/)[1],
                  )
                : i;
            if (c < 95)
              throw new Error(
                "This emscripten-generated code requires Chrome v95 (detected v" +
                  c +
                  ")",
              );
          })();
          var f = t;
          o("WAWebVoipWasmArtifactRegistry").recordSelectedVoipWasmUri(c);
          var g = !!globalThis.window,
            h = !!globalThis.WorkerGlobalScope,
            y =
              ((l = globalThis.process) == null || (l = l.versions) == null
                ? void 0
                : l.node) &&
              ((d = globalThis.process) == null ? void 0 : d.type) !=
                "renderer",
            C = !g && !y && !h,
            b = f.ENVIRONMENT_IS_PTHREAD || !1;
          b &&
            (M(
              !globalThis.moduleLoaded,
              "module should only be loaded once on each pthread worker",
            ),
            (globalThis.moduleLoaded = !0));
          var v = [],
            S = "./this.program",
            R = function (t, n) {
              throw n;
            };
          h && (n = self.location.href);
          var L = "";
          function E(e) {
            return f.locateFile ? f.locateFile(e, L) : L + e;
          }
          var k, I;
          if (!C)
            if (g || h) {
              try {
                L = new URL(".", n).href;
              } catch (e) {}
              if (!(globalThis.window || globalThis.WorkerGlobalScope))
                throw new Error(
                  "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
                );
              (h &&
                (I = function (t) {
                  var e = new XMLHttpRequest();
                  return (
                    e.open("GET", t, !1),
                    (e.responseType = "arraybuffer"),
                    e.send(null),
                    new Uint8Array(e.response)
                  );
                }),
                (k = async function (t) {
                  M(!w(t), "readAsync does not work with file:// URLs");
                  var e = await fetch(t, { credentials: "same-origin" });
                  if (e.ok) return e.arrayBuffer();
                  throw new Error(e.status + " : " + e.url);
                }));
            } else throw new Error("environment detection error");
          var T = console.log.bind(console),
            D = console.error.bind(console);
          (M(
            g || h || y,
            "Pthreads do not work in this environment yet (need Web Workers, or an alternative to them)",
          ),
            M(
              !y,
              "node environment detected but not enabled at build time.  Add `node` to `-sENVIRONMENT` to enable.",
            ),
            M(
              !C,
              "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.",
            ));
          var x;
          globalThis.WebAssembly || D("no native wasm support detected");
          var $,
            P = !1,
            N;
          function M(e, t) {
            e || _e("Assertion failed" + (t ? ": " + t : ""));
          }
          var w = function (t) {
            return t.startsWith("file://");
          };
          function A() {
            var e = fi();
            (M((e & 3) == 0),
              e == 0 && (e += 4),
              ((j(), re)[e >> 2] = 34821223),
              ((j(), re)[(e + 4) >> 2] = 2310721022),
              ((j(), re)[0] = 1668509029));
          }
          function F() {
            if (!P) {
              var e = fi();
              e == 0 && (e += 4);
              var t = (j(), re)[e >> 2],
                n = (j(), re)[(e + 4) >> 2];
              ((t != 34821223 || n != 2310721022) &&
                _e(
                  "Stack overflow! Stack cookie has been overwritten at " +
                    je(e) +
                    ", expected hex dwords 0x89BACDFE and 0x2135467, but received " +
                    je(n) +
                    " " +
                    je(t),
                ),
                (j(), re)[0] != 1668509029 &&
                  _e(
                    "Runtime error: The application has corrupted its heap memory area (address zero)!",
                  ));
            }
          }
          var O = !0;
          function B() {
            var e;
            (e = console).warn.apply(e, arguments);
          }
          (function () {
            var e = new Int16Array(1),
              t = new Int8Array(e.buffer);
            ((e[0] = 25459),
              (t[0] !== 115 || t[1] !== 99) &&
                _e(
                  "Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)",
                ));
          })();
          function W(e) {
            Object.getOwnPropertyDescriptor(f, e) ||
              Object.defineProperty(f, e, {
                configurable: !0,
                set: function () {
                  _e(
                    "Attempt to set `Module." +
                      e +
                      "` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'",
                  );
                },
              });
          }
          function q(e) {
            return function () {
              return M(
                !1,
                "call to '" +
                  e +
                  "' via reference taken before Wasm module initialization",
              );
            };
          }
          function U(e) {
            Object.getOwnPropertyDescriptor(f, e) &&
              _e(
                "`Module." +
                  e +
                  "` was supplied but `" +
                  e +
                  "` not included in INCOMING_MODULE_JS_API",
              );
          }
          function V(e) {
            return (
              e === "FS_createPath" ||
              e === "FS_createDataFile" ||
              e === "FS_createPreloadedFile" ||
              e === "FS_preloadFile" ||
              e === "FS_unlink" ||
              e === "addRunDependency" ||
              e === "FS_createLazyFile" ||
              e === "FS_createDevice" ||
              e === "removeRunDependency"
            );
          }
          function H(e) {
            G(e);
          }
          function G(e) {
            b ||
              Object.getOwnPropertyDescriptor(f, e) ||
              Object.defineProperty(f, e, {
                configurable: !0,
                get: function () {
                  var t =
                    "'" +
                    e +
                    "' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)";
                  (V(e) &&
                    (t +=
                      ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                    _e(t));
                },
              });
          }
          function z() {
            function e() {
              var e = 0;
              return (
                se && typeof ei != "undefined" && (e = ei()),
                "w:" + X + ",t:" + je(e) + ":"
              );
            }
            var t = B;
            B = function () {
              for (
                var n = arguments.length, r = new Array(n), o = 0;
                o < n;
                o++
              )
                r[o] = arguments[o];
              return t.apply(void 0, [e()].concat(r));
            };
          }
          z();
          function j() {
            rt.buffer != J.buffer && ue();
          }
          var K,
            Q,
            X = 0,
            Y = function () {
              return self.startWorker(f);
            },
            J,
            Z,
            ee,
            te,
            ne,
            re,
            oe,
            ae,
            ie,
            le,
            se = !1;
          function ue() {
            var e = rt.buffer;
            ((J = new Int8Array(e)),
              (ee = new Int16Array(e)),
              (Z = new Uint8Array(e)),
              (te = new Uint16Array(e)),
              (ne = new Int32Array(e)),
              (re = new Uint32Array(e)),
              (oe = new Float32Array(e)),
              (ae = new Float64Array(e)),
              (ie = new BigInt64Array(e)),
              (le = new BigUint64Array(e)));
          }
          function ce() {
            if (b) {
              ((rt = f.wasmMemory), ue());
              return;
            }
            if (f.wasmMemory) rt = f.wasmMemory;
            else {
              var e = f.INITIAL_MEMORY || 11534336;
              (M(
                e >= 1048576,
                "INITIAL_MEMORY should be larger than STACK_SIZE, was " +
                  e +
                  "! (STACK_SIZE=1048576)",
              ),
                (rt = new WebAssembly.Memory({
                  initial: e / 65536,
                  maximum: 32768,
                  shared: !0,
                })));
            }
            ue();
          }
          M(
            globalThis.Int32Array &&
              globalThis.Float64Array &&
              Int32Array.prototype.subarray &&
              Int32Array.prototype.set,
            "JS engine does not provide full typed array support",
          );
          function de() {
            if ((M(!b), f.preRun))
              for (
                typeof f.preRun == "function" && (f.preRun = [f.preRun]);
                f.preRun.length;
              )
                De(f.preRun.shift());
            (W("preRun"), Ie(Te));
          }
          function me() {
            if ((M(!se), (se = !0), b)) return Y();
            (F(),
              !f.noFSInit && !qt.initialized && qt.init(),
              Lt.init(),
              Ui.__wasm_call_ctors(),
              (qt.ignorePermissions = !1));
          }
          function pe() {
            if ((F(), !b)) {
              if (f.postRun)
                for (
                  typeof f.postRun == "function" && (f.postRun = [f.postRun]);
                  f.postRun.length;
                )
                  Xe(f.postRun.shift());
              (W("postRun"), Ie(Qe));
            }
          }
          function _e(e) {
            var t, n;
            ((t = p) == null || t.dispose(),
              (n = f.onAbort) == null || n.call(f, e),
              (e = "Aborted(" + e + ")"),
              D(e),
              (P = !0),
              se && Si());
            var r = new WebAssembly.RuntimeError(e);
            throw (Q == null || Q(r), r);
          }
          function fe(e, t) {
            return function () {
              M(
                se,
                "native function `" +
                  e +
                  "` called before runtime initialization",
              );
              var n = Ui[e];
              return (
                M(n, "exported native function `" + e + "` not found"),
                M(
                  arguments.length <= t,
                  "native function `" +
                    e +
                    "` called with " +
                    arguments.length +
                    " args but expects " +
                    t,
                ),
                n.apply(void 0, arguments)
              );
            };
          }
          var ge = c;
          function he() {
            return E("wa_voip_shared.wasm");
          }
          function ye(e) {
            if (e == ge && x) return new Uint8Array(x);
            if (I) return I(e);
            throw "both async and sync fetching of the wasm failed";
          }
          async function Ce(e) {
            if (!x)
              try {
                var t = await k(e);
                return new Uint8Array(t);
              } catch (e) {}
            return ye(e);
          }
          async function be(e, t) {
            try {
              var n = await Ce(e),
                r = await WebAssembly.instantiate(n, t);
              return r;
            } catch (t) {
              (D("failed to asynchronously prepare wasm: " + t),
                w(e) &&
                  D(
                    "warning: Loading from a file URI (" +
                      e +
                      ") is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing",
                  ),
                _e(t));
            }
          }
          async function ve(e, t, n) {
            if (!e)
              try {
                var r = fetch(t, { credentials: "same-origin" }),
                  o = await WebAssembly.instantiateStreaming(r, n);
                return o;
              } catch (e) {
                (D("wasm streaming compile failed: " + e),
                  D("falling back to ArrayBuffer instantiation"));
              }
            return be(t, n);
          }
          function Se() {
            Fi();
            var e = { env: Ai, wasi_snapshot_preview1: Ai };
            return e;
          }
          async function Re() {
            function e(e, t) {
              return (
                (Ui = e.exports),
                tt(Ui._emscripten_tls_init),
                wi(Ui),
                ($ = t),
                o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                  o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_FETCH_END,
                ),
                Ui
              );
            }
            o("WAWebVoipQplHelpers").voipInitQplAddPoint(
              o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_FETCH_START,
            );
            var t = f;
            function n(n) {
              return (
                M(
                  f === t,
                  "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?",
                ),
                (t = null),
                e(n.instance, n.module)
              );
            }
            var r = Se();
            if (f.instantiateWasm)
              return new Promise(function (t, n) {
                try {
                  f.instantiateWasm(r, function (n, r) {
                    t(e(n, r));
                  });
                } catch (e) {
                  (D("Module.instantiateWasm callback failed with error: " + e),
                    n(e));
                }
              });
            if (b) {
              M($, "wasmModule should have been received via postMessage");
              var a = new WebAssembly.Instance($, Se());
              return e(a, $);
            }
            ge != null || (ge = he());
            var i = await ve(x, ge, r),
              l = n(i);
            return l;
          }
          var Le = function (t) {
              ((this.name = "ExitStatus"),
                (this.message = "Program terminated with exit(" + t + ")"),
                (this.status = t));
            },
            Ee = function (t) {
              (t.terminate(),
                t.removeAllMessageListeners("cmd"),
                t.addMessageListener("cmd", function (e) {
                  var n = e.cmd;
                  D(
                    'received "' +
                      n +
                      '" command from terminated worker: ' +
                      t.workerID,
                  );
                }));
            },
            ke = function (t) {
              (M(
                !b,
                "Internal Error! cleanupThread() can only ever be called from main application thread!",
              ),
                M(t, "Internal Error! Null pthread_ptr in cleanupThread!"));
              var e = Ke.pthreads[t];
              (M(e), Ke.returnWorkerToPool(e));
            },
            Ie = function (t) {
              for (; t.length > 0; ) t.shift()(f);
            },
            Te = [],
            De = function (t) {
              return Te.push(t);
            },
            xe = 0,
            $e = null,
            Pe = {},
            Ne = null,
            Me = function (t) {
              var e;
              if (
                (xe--,
                (e = f.monitorRunDependencies) == null || e.call(f, xe),
                M(t, "removeRunDependency requires an ID"),
                M(Pe[t]),
                delete Pe[t],
                xe == 0 &&
                  (Ne !== null && (clearInterval(Ne), (Ne = null)), $e))
              ) {
                var n = $e;
                (($e = null), n());
              }
            },
            we = function (t) {
              var e;
              (xe++,
                (e = f.monitorRunDependencies) == null || e.call(f, xe),
                M(t, "addRunDependency requires an ID"),
                M(!Pe[t]),
                (Pe[t] = 1),
                Ne === null &&
                  globalThis.setInterval &&
                  (Ne = setInterval(function () {
                    if (P) {
                      (clearInterval(Ne), (Ne = null));
                      return;
                    }
                    var e = !1;
                    for (var t in Pe)
                      (e || ((e = !0), D("still waiting on run dependencies:")),
                        D("dependency: " + t));
                    e && D("(end of list)");
                  }, 1e4)));
            },
            Ae = function (t) {
              (M(
                !b,
                "Internal Error! spawnThread() can only ever be called from main application thread!",
              ),
                M(t.pthread_ptr, "Internal error, no pthread ptr!"));
              var e = Ke.getNewWorker();
              if (!e) return 6;
              (M(!e.pthread_ptr, "Internal error!"),
                Ke.runningWorkers.push(e),
                (Ke.pthreads[t.pthread_ptr] = e),
                (e.pthread_ptr = t.pthread_ptr));
              var n = {
                cmd: "run",
                start_routine: t.startRoutine,
                arg: t.arg,
                pthread_ptr: t.pthread_ptr,
              };
              return (
                e.postMessage(
                  babelHelpers.extends({}, n, { type: "cmd" }),
                  t.transferList,
                ),
                0
              );
            },
            Fe = 0,
            Oe = function () {
              return et || Fe > 0;
            },
            Be = function () {
              return Ti();
            },
            We = function (t) {
              return ki(t);
            },
            qe = function (t) {
              return Ii(t);
            },
            Ue = function (t, n, r) {
              for (
                var e = (arguments.length <= 3 ? 0 : arguments.length - 3) * 2,
                  o = Be(),
                  a = qe(e * 8),
                  i = a >> 3,
                  l = 0;
                l < (arguments.length <= 3 ? 0 : arguments.length - 3);
                l++
              ) {
                var s =
                  l + 3 < 3 || arguments.length <= l + 3
                    ? void 0
                    : arguments[l + 3];
                typeof s == "bigint"
                  ? (((j(), ie)[i + 2 * l] = BigInt(1)),
                    ((j(), ie)[i + 2 * l + 1] = s))
                  : (((j(), ie)[i + 2 * l] = BigInt(0)),
                    ((j(), ae)[i + 2 * l + 1] = s));
              }
              var u = hi(t, n, e, a, r);
              return (We(o), u);
            };
          function Ve(e) {
            if (b) return Ue(0, 0, 1, e);
            if (((N = e), !Oe())) {
              var t;
              (Ke.terminateAllThreads(),
                (t = f.onExit) == null || t.call(f, e),
                (P = !0));
            }
            R(e, new Le(e));
          }
          function He(e) {
            if (b) return Ue(1, 0, 0, e);
            ze(e);
          }
          var Ge = function (t, n) {
              if (((N = t), qi(), b)) throw (M(!n), He(t), "unwind");
              if (Oe() && !n) {
                var e =
                  "program exited (with status: " +
                  t +
                  "), but keepRuntimeAlive() is set (counter=" +
                  Fe +
                  ") due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)";
                (Q == null || Q(e), D(e));
              }
              Ve(t);
            },
            ze = Ge,
            je = function (t) {
              return (
                M(
                  typeof t == "number",
                  "ptrToString expects a number, got " + typeof t,
                ),
                (t >>>= 0),
                "0x" + t.toString(16).padStart(8, "0")
              );
            },
            Ke = {
              unusedWorkers: [],
              runningWorkers: [],
              tlsInitFunctions: [],
              pthreads: {},
              nextWorkerID: 1,
              init: function () {
                b || Ke.initMainThread();
              },
              initMainThread: function () {
                var e =
                  typeof f.pthreadPoolSizeOverride == "number"
                    ? f.pthreadPoolSizeOverride
                    : 20;
                for (
                  o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                    o("WAWebVoipQplHelpers").VoipInitQplPoint
                      .WORKER_POOL_ALLOC_START,
                  );
                  e--;
                )
                  Ke.allocateUnusedWorker();
                De(function () {
                  we("loading-workers");
                  var e = 15e3,
                    t = !1,
                    n = function (a, i) {
                      if (!t) {
                        ((t = !0), clearTimeout(r));
                        var n = 0;
                        try {
                          if (a) {
                            var l = [],
                              s = [];
                            for (var u of Ke.unusedWorkers)
                              u.loaded ? l.push(u) : s.push(u);
                            for (var u of s)
                              try {
                                Ee(u);
                              } catch (e) {
                                D(
                                  "voip: ThreadPoolManager: failed to terminate timed-out pthread worker " +
                                    u.workerID +
                                    ": " +
                                    e,
                                );
                              }
                            ((n = s.length),
                              (Ke.unusedWorkers = l),
                              D(
                                "voip: ThreadPoolManager: " +
                                  (i === void 0
                                    ? "pthread worker prewarm timed out after " +
                                      e +
                                      "ms"
                                    : "pthread worker prewarm failed: " + i) +
                                  "; continuing with " +
                                  l.length +
                                  " ready workers",
                              ));
                          }
                        } finally {
                          (Me("loading-workers"),
                            o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                              o("WAWebVoipQplHelpers").VoipInitQplPoint
                                .WORKER_POOL_ALLOC_END,
                              {
                                bool: { worker_pool_alloc_timed_out: a },
                                int: {
                                  worker_pool_ready_count:
                                    Ke.unusedWorkers.length,
                                  worker_pool_timed_out_count: n,
                                },
                              },
                            ));
                        }
                      }
                    },
                    r = setTimeout(function () {
                      return n(!0);
                    }, e);
                  Ke.loadWasmModuleToAllWorkers().then(
                    function () {
                      return n(!1);
                    },
                    function (e) {
                      return n(!0, e);
                    },
                  );
                });
              },
              terminateAllThreads: function () {
                var e;
                ((e = p) == null || e.dispose(),
                  M(
                    !b,
                    "Internal Error! terminateAllThreads() can only ever be called from main application thread!",
                  ));
                for (var t of Ke.runningWorkers) Ee(t);
                for (var t of Ke.unusedWorkers) Ee(t);
                ((Ke.unusedWorkers = []),
                  (Ke.runningWorkers = []),
                  (Ke.pthreads = {}));
              },
              returnWorkerToPool: function (t) {
                var e = t.pthread_ptr;
                (delete Ke.pthreads[e],
                  Ke.unusedWorkers.push(t),
                  Ke.runningWorkers.splice(Ke.runningWorkers.indexOf(t), 1),
                  (t.pthread_ptr = 0),
                  yi(e));
              },
              threadInitTLS: function () {
                Ke.tlsInitFunctions.forEach(function (e) {
                  return e();
                });
              },
              loadWasmModuleToWorker: function (n) {
                return new Promise(function (t) {
                  (n.addMessageListener("cmd", function (e) {
                    var r = e,
                      o = r.cmd;
                    if (r.targetThread && r.targetThread != ei()) {
                      var a = Ke.pthreads[r.targetThread];
                      a
                        ? a.postMessage(
                            babelHelpers.extends({}, r, { type: "cmd" }),
                            r.transferList,
                          )
                        : D(
                            'Internal error! Worker sent a message "' +
                              o +
                              '" to target pthread ' +
                              r.targetThread +
                              ", but that thread no longer exists!",
                          );
                      return;
                    }
                    if (o === "checkMailbox") to();
                    else if (o === "spawnThread") Ae(r);
                    else if (o === "cleanupThread")
                      Zr(function () {
                        return ke(r.thread);
                      });
                    else if (
                      o === "wasmGlueBuildMismatch" ||
                      o === "pinnedWasmGlueLoadFailed"
                    ) {
                      var i =
                        o === "wasmGlueBuildMismatch"
                          ? "voip: worker glue build mismatch source=" +
                            r.source +
                            " expected=" +
                            r.expectedBuildSha +
                            " actual=" +
                            r.actualBuildSha
                          : "voip: pinned worker glue load failed: " + r.error;
                      if (Oi && typeof f.onPthreadGlueFailure == "function")
                        f.onPthreadGlueFailure(
                          o === "wasmGlueBuildMismatch"
                            ? {
                                kind: "build_mismatch",
                                actualBuildSha: r.actualBuildSha,
                                expectedBuildSha: r.expectedBuildSha,
                                source: r.source,
                              }
                            : {
                                kind: "pinned_load_failed",
                                error: r.error,
                                workerID: n.workerID,
                              },
                        );
                      else
                        try {
                          _e(i);
                        } catch (e) {}
                    } else
                      o === "wasmGlueBuildSkewObserved"
                        ? typeof f.onWasmGlueBuildSkewObserved == "function" &&
                          f.onWasmGlueBuildSkewObserved(r)
                        : o === "loaded"
                          ? ((n.loaded = !0), t(n))
                          : r.target === "setimmediate"
                            ? n.postMessage(
                                babelHelpers.extends({}, r, { type: "cmd" }),
                              )
                            : o === "callHandler"
                              ? f[r.handler].apply(f, r.args)
                              : o && D("worker sent an unknown command " + o);
                  }),
                    n.addMessageListener(
                      "waWasmWorkerCompatibleCallback",
                      function (t) {
                        var n = t.type,
                          r = t.__name,
                          o = babelHelpers.objectWithoutPropertiesLoose(t, e);
                        m.WhatsAppVoipWasmWorkerCompatibleCallbacks[r](o);
                      },
                    ),
                    (n.onerror = function (e) {
                      var t = "worker sent an error!";
                      throw (
                        n.pthread_ptr &&
                          (t =
                            "Pthread " + je(n.pthread_ptr) + " sent an error!"),
                        D(
                          t +
                            " " +
                            e.filename +
                            ":" +
                            e.lineno +
                            ": " +
                            e.message,
                        ),
                        e
                      );
                    }),
                    M(
                      rt instanceof WebAssembly.Memory,
                      "WebAssembly memory should have been loaded by now!",
                    ),
                    M(
                      $ instanceof WebAssembly.Module,
                      "WebAssembly Module should have been loaded by now!",
                    ));
                  var r = [],
                    o = ["onExit", "onAbort", "print", "printErr"];
                  for (var a of o) f.propertyIsEnumerable(a) && r.push(a);
                  n.postMessage({
                    cmd: "load",
                    handlers: r,
                    wasmMemory: rt,
                    wasmModule: $,
                    workerID: n.workerID,
                    wasmVariant: "prod-nonlab",
                    expectedBuildSha: s,
                    pinnedWorkerGlueUrl:
                      f.pinWorkerGlue === !0 && typeof u == "string" ? u : null,
                    type: "cmd",
                  });
                });
              },
              loadWasmModuleToAllWorkers: async function () {
                if (!b) {
                  var e = Promise.all(
                    Ke.unusedWorkers.map(Ke.loadWasmModuleToWorker),
                  );
                  return e;
                }
              },
              allocateUnusedWorker: function () {
                if (p != null) {
                  var e = p;
                  if (((p = null), e.tryAllocate(Ke.initializeWorker))) return;
                }
                Ke.initializeWorker(
                  o("WorkerBundleResource").createDedicatedWebWorker(
                    r("WAWebVoipWebWasmWorkerResource"),
                  ),
                );
              },
              initializeWorker: function (t) {
                var e;
                ((e = new (o("WorkerMessagePort").WorkerMessagePort)(
                  t,
                  "WAWebVoipWebWasmWorker",
                )),
                  o("WorkerClient").init(e),
                  (e.workerID = Ke.nextWorkerID++),
                  Ke.unusedWorkers.push(e));
              },
              getNewWorker: function () {
                return (
                  Ke.unusedWorkers.length == 0 &&
                    (D(
                      "Tried to spawn a new thread, but the thread pool is exhausted.\nThis might result in a deadlock unless some threads eventually exit or the code explicitly breaks out to the event loop.\nIf you want to increase the pool size, use setting `-sPTHREAD_POOL_SIZE=...`.\nIf you want to throw an explicit error instead of the risk of deadlocking in those cases, use setting `-sPTHREAD_POOL_SIZE_STRICT=2`.",
                    ),
                    Ke.allocateUnusedWorker(),
                    Ke.loadWasmModuleToWorker(Ke.unusedWorkers[0])),
                  Ke.unusedWorkers.pop()
                );
              },
            },
            Qe = [],
            Xe = function (t) {
              return Qe.push(t);
            };
          function Ye(e) {
            var t = (j(), re)[(e + 52) >> 2],
              n = (j(), re)[(e + 56) >> 2],
              r = t - n;
            (M(t != 0),
              M(r != 0),
              M(t > r, "stackHigh must be higher then stackLow"),
              Li(t, r),
              We(t),
              A());
          }
          var Je = function (t) {
              return Mi.get(t);
            },
            Ze = function (t, n) {
              ((Fe = 0), (et = 0));
              var e = Je(t)(n);
              F();
              function r(e) {
                if (Oe()) {
                  N = e;
                  return;
                }
                Ci(e);
              }
              r(e);
            },
            et = !0,
            tt = function (t) {
              return Ke.tlsInitFunctions.push(t);
            },
            nt = function (t) {
              (nt.shown || (nt.shown = {}),
                nt.shown[t] || ((nt.shown[t] = 1), D(t)));
            },
            rt,
            ot = new TextDecoder(),
            at = function (t, n, r, o) {
              var e = n + r;
              if (o) return e;
              for (; t[n] && !(n >= e); ) ++n;
              return n;
            },
            it = function (t, n, r) {
              if (
                (M(
                  typeof t == "number",
                  "UTF8ToString expects a number (got " + typeof t + ")",
                ),
                !t)
              )
                return "";
              var e = at((j(), Z), t, n, r);
              return ot.decode((j(), Z).slice(t, e));
            },
            lt = function (t, n, r, o) {
              return _e(
                "Assertion failed: " +
                  it(t) +
                  ", at: " +
                  [
                    n ? it(n) : "unknown filename",
                    r,
                    o ? it(o) : "unknown function",
                  ],
              );
            },
            st = function (t, n) {
              return Je(t)(n);
            };
          function ut(e, t, n, r) {
            return b ? Ue(2, 0, 1, e, t, n, r) : dt(e, t, n, r);
          }
          var ct = function () {
              return !!globalThis.SharedArrayBuffer;
            },
            dt = function (t, n, r, o) {
              if (!ct())
                return (
                  B(
                    "pthread_create: environment does not support SharedArrayBuffer, pthreads are not available",
                  ),
                  6
                );
              var e = [],
                a = 0;
              if (b && (e.length === 0 || a)) return ut(t, n, r, o);
              var i = {
                startRoutine: r,
                pthread_ptr: t,
                arg: o,
                transferList: e,
              };
              return b
                ? ((i.cmd = "spawnThread"),
                  postMessage(babelHelpers.extends({}, i, { type: "cmd" }), e),
                  0)
                : Ae(i);
            },
            mt = function () {
              M(Ut.varargs != null);
              var e = (j(), ne)[+Ut.varargs >> 2];
              return ((Ut.varargs += 4), e);
            },
            pt = mt,
            _t = {
              isAbs: function (t) {
                return t.charAt(0) === "/";
              },
              splitPath: function (t) {
                var e =
                  /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
                return e.exec(t).slice(1);
              },
              normalizeArray: function (t, n) {
                for (var e = 0, r = t.length - 1; r >= 0; r--) {
                  var o = t[r];
                  o === "."
                    ? t.splice(r, 1)
                    : o === ".."
                      ? (t.splice(r, 1), e++)
                      : e && (t.splice(r, 1), e--);
                }
                if (n) for (; e; e--) t.unshift("..");
                return t;
              },
              normalize: function (t) {
                var e = _t.isAbs(t),
                  n = t.slice(-1) === "/";
                return (
                  (t = _t
                    .normalizeArray(
                      t.split("/").filter(function (e) {
                        return !!e;
                      }),
                      !e,
                    )
                    .join("/")),
                  !t && !e && (t = "."),
                  t && n && (t += "/"),
                  (e ? "/" : "") + t
                );
              },
              dirname: function (t) {
                var e = _t.splitPath(t),
                  n = e[0],
                  r = e[1];
                return !n && !r ? "." : (r && (r = r.slice(0, -1)), n + r);
              },
              basename: function (t) {
                return t && t.match(/([^\/]+|\/)\/*$/)[1];
              },
              join: function () {
                for (
                  var e = arguments.length, t = new Array(e), n = 0;
                  n < e;
                  n++
                )
                  t[n] = arguments[n];
                return _t.normalize(t.join("/"));
              },
              join2: function (t, n) {
                return _t.normalize(t + "/" + n);
              },
            },
            ft = function () {
              return function (e) {
                return e.set(
                  crypto.getRandomValues(new Uint8Array(e.byteLength)),
                );
              };
            },
            gt = function (t) {
              (gt = ft())(t);
            },
            ht = {
              resolve: function () {
                for (
                  var e = "", t = !1, n = arguments.length - 1;
                  n >= -1 && !t;
                  n--
                ) {
                  var r =
                    n >= 0
                      ? n < 0 || arguments.length <= n
                        ? void 0
                        : arguments[n]
                      : qt.cwd();
                  if (typeof r != "string")
                    throw new TypeError(
                      "Arguments to path.resolve must be strings",
                    );
                  if (!r) return "";
                  ((e = r + "/" + e), (t = _t.isAbs(r)));
                }
                return (
                  (e = _t
                    .normalizeArray(
                      e.split("/").filter(function (e) {
                        return !!e;
                      }),
                      !t,
                    )
                    .join("/")),
                  (t ? "/" : "") + e || "."
                );
              },
              relative: function (t, n) {
                ((t = ht.resolve(t).slice(1)), (n = ht.resolve(n).slice(1)));
                function e(e) {
                  for (var t = 0; t < e.length && e[t] === ""; t++);
                  for (var n = e.length - 1; n >= 0 && e[n] === ""; n--);
                  return t > n ? [] : e.slice(t, n - t + 1);
                }
                for (
                  var r = e(t.split("/")),
                    o = e(n.split("/")),
                    a = Math.min(r.length, o.length),
                    i = a,
                    l = 0;
                  l < a;
                  l++
                )
                  if (r[l] !== o[l]) {
                    i = l;
                    break;
                  }
                for (var s = [], l = i; l < r.length; l++) s.push("..");
                return ((s = s.concat(o.slice(i))), s.join("/"));
              },
            },
            yt = function (t, n, r, o) {
              n === void 0 && (n = 0);
              var e = at(t, n, r, o);
              return ot.decode(
                t.buffer ? t.slice(n, e) : new Uint8Array(t.slice(n, e)),
              );
            },
            Ct = [],
            bt = function (t) {
              for (var e = 0, n = 0; n < t.length; ++n) {
                var r = t.charCodeAt(n);
                r <= 127
                  ? e++
                  : r <= 2047
                    ? (e += 2)
                    : r >= 55296 && r <= 57343
                      ? ((e += 4), ++n)
                      : (e += 3);
              }
              return e;
            },
            vt = function (t, n, r, o) {
              if (
                (M(
                  typeof t == "string",
                  "stringToUTF8Array expects a string (got " + typeof t + ")",
                ),
                !(o > 0))
              )
                return 0;
              for (var e = r, a = r + o - 1, i = 0; i < t.length; ++i) {
                var l = t.codePointAt(i);
                if (l <= 127) {
                  if (r >= a) break;
                  n[r++] = l;
                } else if (l <= 2047) {
                  if (r + 1 >= a) break;
                  ((n[r++] = 192 | (l >> 6)), (n[r++] = 128 | (l & 63)));
                } else if (l <= 65535) {
                  if (r + 2 >= a) break;
                  ((n[r++] = 224 | (l >> 12)),
                    (n[r++] = 128 | ((l >> 6) & 63)),
                    (n[r++] = 128 | (l & 63)));
                } else {
                  if (r + 3 >= a) break;
                  (l > 1114111 &&
                    nt(
                      "Invalid Unicode code point " +
                        je(l) +
                        " encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).",
                    ),
                    (n[r++] = 240 | (l >> 18)),
                    (n[r++] = 128 | ((l >> 12) & 63)),
                    (n[r++] = 128 | ((l >> 6) & 63)),
                    (n[r++] = 128 | (l & 63)),
                    i++);
                }
              }
              return ((n[r] = 0), r - e);
            },
            St = function (t, n, r) {
              var e = r > 0 ? r : bt(t) + 1,
                o = new Array(e),
                a = vt(t, o, 0, o.length);
              return (n && (o.length = a), o);
            },
            Rt = function () {
              if (!Ct.length) {
                var e,
                  t = null;
                if (
                  ((e = globalThis.window) != null &&
                    e.prompt &&
                    ((t = window.prompt("Input: ")),
                    t !== null &&
                      (t += `
`)),
                  !t)
                )
                  return null;
                Ct = St(t, !0);
              }
              return Ct.shift();
            },
            Lt = {
              ttys: [],
              init: function () {},
              shutdown: function () {},
              register: function (t, n) {
                ((Lt.ttys[t] = { input: [], output: [], ops: n }),
                  qt.registerDevice(t, Lt.stream_ops));
              },
              stream_ops: {
                open: function (t) {
                  var e = Lt.ttys[t.node.rdev];
                  if (!e) throw new qt.ErrnoError(43);
                  ((t.tty = e), (t.seekable = !1));
                },
                close: function (t) {
                  t.tty.ops.fsync(t.tty);
                },
                fsync: function (t) {
                  t.tty.ops.fsync(t.tty);
                },
                read: function (t, n, r, o, a) {
                  if (!t.tty || !t.tty.ops.get_char)
                    throw new qt.ErrnoError(60);
                  for (var e = 0, i = 0; i < o; i++) {
                    var l;
                    try {
                      l = t.tty.ops.get_char(t.tty);
                    } catch (e) {
                      throw new qt.ErrnoError(29);
                    }
                    if (l === void 0 && e === 0) throw new qt.ErrnoError(6);
                    if (l == null) break;
                    (e++, (n[r + i] = l));
                  }
                  return (e && (t.node.atime = Date.now()), e);
                },
                write: function (t, n, r, o, a) {
                  if (!t.tty || !t.tty.ops.put_char)
                    throw new qt.ErrnoError(60);
                  try {
                    for (var e = 0; e < o; e++)
                      t.tty.ops.put_char(t.tty, n[r + e]);
                  } catch (e) {
                    throw new qt.ErrnoError(29);
                  }
                  return (o && (t.node.mtime = t.node.ctime = Date.now()), e);
                },
              },
              default_tty_ops: {
                get_char: function (t) {
                  return Rt();
                },
                put_char: function (t, n) {
                  n === null || n === 10
                    ? (T(yt(t.output)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  var e;
                  ((e = t.output) == null ? void 0 : e.length) > 0 &&
                    (T(yt(t.output)), (t.output = []));
                },
                ioctl_tcgets: function (t) {
                  return {
                    c_iflag: 25856,
                    c_oflag: 5,
                    c_cflag: 191,
                    c_lflag: 35387,
                    c_cc: [
                      3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22,
                      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                    ],
                  };
                },
                ioctl_tcsets: function (t, n, r) {
                  return 0;
                },
                ioctl_tiocgwinsz: function (t) {
                  return [24, 80];
                },
              },
              default_tty1_ops: {
                put_char: function (t, n) {
                  n === null || n === 10
                    ? (D(yt(t.output)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  var e;
                  ((e = t.output) == null ? void 0 : e.length) > 0 &&
                    (D(yt(t.output)), (t.output = []));
                },
              },
            },
            Et = function (t, n) {
              return (j(), Z).fill(0, t, t + n);
            },
            kt = function (t, n) {
              return (
                M(n, "alignment argument is required"),
                Math.ceil(t / n) * n
              );
            },
            It = function (t) {
              t = kt(t, 65536);
              var e = mi(65536, t);
              return (e && Et(e, t), e);
            },
            Tt = {
              ops_table: null,
              mount: function (t) {
                return Tt.createNode(null, "/", 16895, 0);
              },
              createNode: function (t, n, r, o) {
                if (qt.isBlkdev(r) || qt.isFIFO(r)) throw new qt.ErrnoError(63);
                Tt.ops_table ||
                  (Tt.ops_table = {
                    dir: {
                      node: {
                        getattr: Tt.node_ops.getattr,
                        setattr: Tt.node_ops.setattr,
                        lookup: Tt.node_ops.lookup,
                        mknod: Tt.node_ops.mknod,
                        rename: Tt.node_ops.rename,
                        unlink: Tt.node_ops.unlink,
                        rmdir: Tt.node_ops.rmdir,
                        readdir: Tt.node_ops.readdir,
                        symlink: Tt.node_ops.symlink,
                      },
                      stream: { llseek: Tt.stream_ops.llseek },
                    },
                    file: {
                      node: {
                        getattr: Tt.node_ops.getattr,
                        setattr: Tt.node_ops.setattr,
                      },
                      stream: {
                        llseek: Tt.stream_ops.llseek,
                        read: Tt.stream_ops.read,
                        write: Tt.stream_ops.write,
                        mmap: Tt.stream_ops.mmap,
                        msync: Tt.stream_ops.msync,
                      },
                    },
                    link: {
                      node: {
                        getattr: Tt.node_ops.getattr,
                        setattr: Tt.node_ops.setattr,
                        readlink: Tt.node_ops.readlink,
                      },
                      stream: {},
                    },
                    chrdev: {
                      node: {
                        getattr: Tt.node_ops.getattr,
                        setattr: Tt.node_ops.setattr,
                      },
                      stream: qt.chrdev_stream_ops,
                    },
                  });
                var e = qt.createNode(t, n, r, o);
                return (
                  qt.isDir(e.mode)
                    ? ((e.node_ops = Tt.ops_table.dir.node),
                      (e.stream_ops = Tt.ops_table.dir.stream),
                      (e.contents = {}))
                    : qt.isFile(e.mode)
                      ? ((e.node_ops = Tt.ops_table.file.node),
                        (e.stream_ops = Tt.ops_table.file.stream),
                        (e.usedBytes = 0),
                        (e.contents = null))
                      : qt.isLink(e.mode)
                        ? ((e.node_ops = Tt.ops_table.link.node),
                          (e.stream_ops = Tt.ops_table.link.stream))
                        : qt.isChrdev(e.mode) &&
                          ((e.node_ops = Tt.ops_table.chrdev.node),
                          (e.stream_ops = Tt.ops_table.chrdev.stream)),
                  (e.atime = e.mtime = e.ctime = Date.now()),
                  t &&
                    ((t.contents[n] = e),
                    (t.atime = t.mtime = t.ctime = e.atime)),
                  e
                );
              },
              getFileDataAsTypedArray: function (t) {
                return t.contents
                  ? t.contents.subarray
                    ? t.contents.subarray(0, t.usedBytes)
                    : new Uint8Array(t.contents)
                  : new Uint8Array(0);
              },
              expandFileStorage: function (t, n) {
                var e = t.contents ? t.contents.length : 0;
                if (!(e >= n)) {
                  var r = 1024 * 1024;
                  ((n = Math.max(n, (e * (e < r ? 2 : 1.125)) >>> 0)),
                    e != 0 && (n = Math.max(n, 256)));
                  var o = t.contents;
                  ((t.contents = new Uint8Array(n)),
                    t.usedBytes > 0 &&
                      t.contents.set(o.subarray(0, t.usedBytes), 0));
                }
              },
              resizeFileStorage: function (t, n) {
                if (t.usedBytes != n)
                  if (n == 0) ((t.contents = null), (t.usedBytes = 0));
                  else {
                    var e = t.contents;
                    ((t.contents = new Uint8Array(n)),
                      e &&
                        t.contents.set(e.subarray(0, Math.min(n, t.usedBytes))),
                      (t.usedBytes = n));
                  }
              },
              node_ops: {
                getattr: function (t) {
                  var e = {};
                  return (
                    (e.dev = qt.isChrdev(t.mode) ? t.id : 1),
                    (e.ino = t.id),
                    (e.mode = t.mode),
                    (e.nlink = 1),
                    (e.uid = 0),
                    (e.gid = 0),
                    (e.rdev = t.rdev),
                    qt.isDir(t.mode)
                      ? (e.size = 4096)
                      : qt.isFile(t.mode)
                        ? (e.size = t.usedBytes)
                        : qt.isLink(t.mode)
                          ? (e.size = t.link.length)
                          : (e.size = 0),
                    (e.atime = new Date(t.atime)),
                    (e.mtime = new Date(t.mtime)),
                    (e.ctime = new Date(t.ctime)),
                    (e.blksize = 4096),
                    (e.blocks = Math.ceil(e.size / e.blksize)),
                    e
                  );
                },
                setattr: function (t, n) {
                  for (var e of ["mode", "atime", "mtime", "ctime"])
                    n[e] != null && (t[e] = n[e]);
                  n.size !== void 0 && Tt.resizeFileStorage(t, n.size);
                },
                lookup: function (t, n) {
                  throw new qt.ErrnoError(44);
                },
                mknod: function (t, n, r, o) {
                  return Tt.createNode(t, n, r, o);
                },
                rename: function (t, n, r) {
                  var e;
                  try {
                    e = qt.lookupNode(n, r);
                  } catch (e) {}
                  if (e) {
                    if (qt.isDir(t.mode))
                      for (var o in e.contents) throw new qt.ErrnoError(55);
                    qt.hashRemoveNode(e);
                  }
                  (delete t.parent.contents[t.name],
                    (n.contents[r] = t),
                    (t.name = r),
                    (n.ctime =
                      n.mtime =
                      t.parent.ctime =
                      t.parent.mtime =
                        Date.now()));
                },
                unlink: function (t, n) {
                  (delete t.contents[n], (t.ctime = t.mtime = Date.now()));
                },
                rmdir: function (t, n) {
                  var e = qt.lookupNode(t, n);
                  for (var r in e.contents) throw new qt.ErrnoError(55);
                  (delete t.contents[n], (t.ctime = t.mtime = Date.now()));
                },
                readdir: function (t) {
                  return [".", ".."].concat(Object.keys(t.contents));
                },
                symlink: function (t, n, r) {
                  var e = Tt.createNode(t, n, 41471, 0);
                  return ((e.link = r), e);
                },
                readlink: function (t) {
                  if (!qt.isLink(t.mode)) throw new qt.ErrnoError(28);
                  return t.link;
                },
              },
              stream_ops: {
                read: function (t, n, r, o, a) {
                  var e = t.node.contents;
                  if (a >= t.node.usedBytes) return 0;
                  var i = Math.min(t.node.usedBytes - a, o);
                  if ((M(i >= 0), i > 8 && e.subarray))
                    n.set(e.subarray(a, a + i), r);
                  else for (var l = 0; l < i; l++) n[r + l] = e[a + l];
                  return i;
                },
                write: function (t, n, r, o, a, i) {
                  if (
                    (M(!(n instanceof ArrayBuffer)),
                    n.buffer === (j(), J).buffer && (i = !1),
                    !o)
                  )
                    return 0;
                  var e = t.node;
                  if (
                    ((e.mtime = e.ctime = Date.now()),
                    n.subarray && (!e.contents || e.contents.subarray))
                  ) {
                    if (i)
                      return (
                        M(
                          a === 0,
                          "canOwn must imply no weird position inside the file",
                        ),
                        (e.contents = n.subarray(r, r + o)),
                        (e.usedBytes = o),
                        o
                      );
                    if (e.usedBytes === 0 && a === 0)
                      return (
                        (e.contents = n.slice(r, r + o)),
                        (e.usedBytes = o),
                        o
                      );
                    if (a + o <= e.usedBytes)
                      return (e.contents.set(n.subarray(r, r + o), a), o);
                  }
                  if (
                    (Tt.expandFileStorage(e, a + o),
                    e.contents.subarray && n.subarray)
                  )
                    e.contents.set(n.subarray(r, r + o), a);
                  else for (var l = 0; l < o; l++) e.contents[a + l] = n[r + l];
                  return ((e.usedBytes = Math.max(e.usedBytes, a + o)), o);
                },
                llseek: function (t, n, r) {
                  var e = n;
                  if (
                    (r === 1
                      ? (e += t.position)
                      : r === 2 &&
                        qt.isFile(t.node.mode) &&
                        (e += t.node.usedBytes),
                    e < 0)
                  )
                    throw new qt.ErrnoError(28);
                  return e;
                },
                mmap: function (t, n, r, o, a) {
                  if (!qt.isFile(t.node.mode)) throw new qt.ErrnoError(43);
                  var e,
                    i,
                    l = t.node.contents;
                  if (!(a & 2) && l && l.buffer === (j(), J).buffer)
                    ((i = !1), (e = l.byteOffset));
                  else {
                    if (((i = !0), (e = It(n)), !e))
                      throw new qt.ErrnoError(48);
                    l &&
                      ((r > 0 || r + n < l.length) &&
                        (l.subarray
                          ? (l = l.subarray(r, r + n))
                          : (l = Array.prototype.slice.call(l, r, r + n))),
                      (j(), J).set(l, e));
                  }
                  return { ptr: e, allocated: i };
                },
                msync: function (t, n, r, o, a) {
                  return (Tt.stream_ops.write(t, n, 0, o, r, !1), 0);
                },
              },
            },
            Dt = function (t) {
              var e = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 },
                n = e[t];
              if (typeof n == "undefined")
                throw new Error("Unknown file open mode: " + t);
              return n;
            },
            xt = function (t, n) {
              var e = 0;
              return (t && (e |= 365), n && (e |= 146), e);
            },
            $t = {
              dbs: {},
              indexedDB: (function (e) {
                function t() {
                  return e.apply(this, arguments);
                }
                return (
                  (t.toString = function () {
                    return e.toString();
                  }),
                  t
                );
              })(function () {
                return (
                  M(
                    typeof indexedDB != "undefined",
                    "IDBFS used, but indexedDB not supported",
                  ),
                  indexedDB
                );
              }),
              DB_VERSION: 21,
              DB_STORE_NAME: "FILE_DATA",
              queuePersist: function (t) {
                function e() {
                  t.idbPersistState === "again" ? n() : (t.idbPersistState = 0);
                }
                function n() {
                  ((t.idbPersistState = "idb"), $t.syncfs(t, !1, e));
                }
                t.idbPersistState
                  ? t.idbPersistState === "idb" && (t.idbPersistState = "again")
                  : (t.idbPersistState = setTimeout(n, 0));
              },
              mount: function (t) {
                var e,
                  n = Tt.mount(t);
                if (t != null && (e = t.opts) != null && e.autoPersist) {
                  t.idbPersistState = 0;
                  var r = n.node_ops;
                  ((n.node_ops = babelHelpers.extends({}, n.node_ops)),
                    (n.node_ops.mknod = function (e, t, o, a) {
                      var i = r.mknod(e, t, o, a);
                      return (
                        (i.node_ops = n.node_ops),
                        (i.idbfs_mount = n.mount),
                        (i.memfs_stream_ops = i.stream_ops),
                        (i.stream_ops = babelHelpers.extends({}, i.stream_ops)),
                        (i.stream_ops.write = function (e, t, n, r, o, a) {
                          return (
                            (e.node.isModified = !0),
                            i.memfs_stream_ops.write(e, t, n, r, o, a)
                          );
                        }),
                        (i.stream_ops.close = function (e) {
                          var t = e.node;
                          if (
                            (t.isModified &&
                              ($t.queuePersist(t.idbfs_mount),
                              (t.isModified = !1)),
                            t.memfs_stream_ops.close)
                          )
                            return t.memfs_stream_ops.close(e);
                        }),
                        $t.queuePersist(n.mount),
                        i
                      );
                    }),
                    (n.node_ops.rmdir = function () {
                      return (
                        $t.queuePersist(n.mount),
                        r.rmdir.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.symlink = function () {
                      return (
                        $t.queuePersist(n.mount),
                        r.symlink.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.unlink = function () {
                      return (
                        $t.queuePersist(n.mount),
                        r.unlink.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.rename = function () {
                      return (
                        $t.queuePersist(n.mount),
                        r.rename.apply(r, arguments)
                      );
                    }));
                }
                return n;
              },
              syncfs: function (t, n, r) {
                $t.getLocalSet(t, function (e, o) {
                  if (e) return r(e);
                  $t.getRemoteSet(t, function (e, t) {
                    if (e) return r(e);
                    var a = n ? t : o,
                      i = n ? o : t;
                    $t.reconcile(a, i, r);
                  });
                });
              },
              quit: function () {
                for (var e of Object.values($t.dbs)) e.close();
                $t.dbs = {};
              },
              getDB: function (t, n) {
                var e = $t.dbs[t];
                if (e) return n(null, e);
                var r;
                try {
                  r = $t.indexedDB().open(t, $t.DB_VERSION);
                } catch (e) {
                  return n(e);
                }
                if (!r) return n("Unable to connect to IndexedDB");
                ((r.onupgradeneeded = function (e) {
                  var t = e.target.result,
                    n = e.target.transaction,
                    r;
                  (t.objectStoreNames.contains($t.DB_STORE_NAME)
                    ? (r = n.objectStore($t.DB_STORE_NAME))
                    : (r = t.createObjectStore($t.DB_STORE_NAME)),
                    r.indexNames.contains("timestamp") ||
                      r.createIndex("timestamp", "timestamp", { unique: !1 }));
                }),
                  (r.onsuccess = function () {
                    ((e = r.result), ($t.dbs[t] = e), n(null, e));
                  }),
                  (r.onerror = function (e) {
                    (n(e.target.error), e.preventDefault());
                  }));
              },
              getLocalSet: function (t, n) {
                var e = {};
                function r(e) {
                  return e !== "." && e !== "..";
                }
                function o(e) {
                  return function (t) {
                    return _t.join2(e, t);
                  };
                }
                for (
                  var a = qt
                    .readdir(t.mountpoint)
                    .filter(r)
                    .map(o(t.mountpoint));
                  a.length;
                ) {
                  var i = a.pop(),
                    l;
                  try {
                    l = qt.stat(i);
                  } catch (e) {
                    return n(e);
                  }
                  (qt.isDir(l.mode) &&
                    a.push.apply(a, qt.readdir(i).filter(r).map(o(i))),
                    (e[i] = { timestamp: l.mtime }));
                }
                return n(null, { type: "local", entries: e });
              },
              getRemoteSet: function (t, n) {
                var e = {};
                $t.getDB(t.mountpoint, function (t, r) {
                  if (t) return n(t);
                  try {
                    var o = r.transaction([$t.DB_STORE_NAME], "readonly");
                    o.onerror = function (e) {
                      (n(e.target.error), e.preventDefault());
                    };
                    var a = o.objectStore($t.DB_STORE_NAME),
                      i = a.index("timestamp");
                    i.openKeyCursor().onsuccess = function (t) {
                      var o = t.target.result;
                      if (!o)
                        return n(null, { type: "remote", db: r, entries: e });
                      ((e[o.primaryKey] = { timestamp: o.key }), o.continue());
                    };
                  } catch (e) {
                    return n(e);
                  }
                });
              },
              loadLocalEntry: function (t, n) {
                var e, r;
                try {
                  var o = qt.lookupPath(t);
                  ((r = o.node), (e = qt.stat(t)));
                } catch (e) {
                  return n(e);
                }
                return qt.isDir(e.mode)
                  ? n(null, { timestamp: e.mtime, mode: e.mode })
                  : qt.isFile(e.mode)
                    ? ((r.contents = Tt.getFileDataAsTypedArray(r)),
                      n(null, {
                        timestamp: e.mtime,
                        mode: e.mode,
                        contents: r.contents,
                      }))
                    : n(new Error("node type not supported"));
              },
              storeLocalEntry: function (t, n, r) {
                try {
                  if (qt.isDir(n.mode)) qt.mkdirTree(t, n.mode);
                  else if (qt.isFile(n.mode))
                    qt.writeFile(t, n.contents, { canOwn: !0 });
                  else return r(new Error("node type not supported"));
                  (qt.chmod(t, n.mode), qt.utime(t, n.timestamp, n.timestamp));
                } catch (e) {
                  return r(e);
                }
                r(null);
              },
              removeLocalEntry: function (t, n) {
                try {
                  var e = qt.stat(t);
                  qt.isDir(e.mode)
                    ? qt.rmdir(t)
                    : qt.isFile(e.mode) && qt.unlink(t);
                } catch (e) {
                  return n(e);
                }
                n(null);
              },
              loadRemoteEntry: function (t, n, r) {
                var e = t.get(n);
                ((e.onsuccess = function (e) {
                  return r(null, e.target.result);
                }),
                  (e.onerror = function (e) {
                    (r(e.target.error), e.preventDefault());
                  }));
              },
              storeRemoteEntry: function (t, n, r, o) {
                try {
                  var e = t.put(r, n);
                } catch (e) {
                  o(e);
                  return;
                }
                ((e.onsuccess = function (e) {
                  return o();
                }),
                  (e.onerror = function (e) {
                    (o(e.target.error), e.preventDefault());
                  }));
              },
              removeRemoteEntry: function (t, n, r) {
                var e = t.delete(n);
                ((e.onsuccess = function (e) {
                  return r();
                }),
                  (e.onerror = function (e) {
                    (r(e.target.error), e.preventDefault());
                  }));
              },
              reconcile: function (t, n, r) {
                var e = 0,
                  o = [];
                for (var a of Object.entries(t.entries)) {
                  var i = a[0],
                    l = a[1],
                    s = n.entries[i];
                  (!s || l.timestamp.getTime() != s.timestamp.getTime()) &&
                    (o.push(i), e++);
                }
                var u = [];
                for (var i of Object.keys(n.entries))
                  t.entries[i] || (u.push(i), e++);
                if (!e) return r(null);
                var c = !1,
                  d = t.type === "remote" ? t.db : n.db,
                  m = d.transaction([$t.DB_STORE_NAME], "readwrite"),
                  p = m.objectStore($t.DB_STORE_NAME);
                function _(e) {
                  if (e && !c) return ((c = !0), r(e));
                }
                ((m.onerror = m.onabort =
                  function (e) {
                    (_(e.target.error), e.preventDefault());
                  }),
                  (m.oncomplete = function (e) {
                    c || r(null);
                  }));
                var f = function (t) {
                  n.type === "local"
                    ? $t.loadRemoteEntry(p, t, function (e, n) {
                        if (e) return _(e);
                        $t.storeLocalEntry(t, n, _);
                      })
                    : $t.loadLocalEntry(t, function (e, n) {
                        if (e) return _(e);
                        $t.storeRemoteEntry(p, t, n, _);
                      });
                };
                for (var g of o.sort()) f(g);
                for (var h of u.sort().reverse())
                  n.type === "local"
                    ? $t.removeLocalEntry(h, _)
                    : $t.removeRemoteEntry(p, h, _);
              },
            },
            Pt = function (t) {
              return it(oi(t));
            },
            Nt = {
              EPERM: 63,
              ENOENT: 44,
              ESRCH: 71,
              EINTR: 27,
              EIO: 29,
              ENXIO: 60,
              E2BIG: 1,
              ENOEXEC: 45,
              EBADF: 8,
              ECHILD: 12,
              EAGAIN: 6,
              EWOULDBLOCK: 6,
              ENOMEM: 48,
              EACCES: 2,
              EFAULT: 21,
              ENOTBLK: 105,
              EBUSY: 10,
              EEXIST: 20,
              EXDEV: 75,
              ENODEV: 43,
              ENOTDIR: 54,
              EISDIR: 31,
              EINVAL: 28,
              ENFILE: 41,
              EMFILE: 33,
              ENOTTY: 59,
              ETXTBSY: 74,
              EFBIG: 22,
              ENOSPC: 51,
              ESPIPE: 70,
              EROFS: 69,
              EMLINK: 34,
              EPIPE: 64,
              EDOM: 18,
              ERANGE: 68,
              ENOMSG: 49,
              EIDRM: 24,
              ECHRNG: 106,
              EL2NSYNC: 156,
              EL3HLT: 107,
              EL3RST: 108,
              ELNRNG: 109,
              EUNATCH: 110,
              ENOCSI: 111,
              EL2HLT: 112,
              EDEADLK: 16,
              ENOLCK: 46,
              EBADE: 113,
              EBADR: 114,
              EXFULL: 115,
              ENOANO: 104,
              EBADRQC: 103,
              EBADSLT: 102,
              EDEADLOCK: 16,
              EBFONT: 101,
              ENOSTR: 100,
              ENODATA: 116,
              ETIME: 117,
              ENOSR: 118,
              ENONET: 119,
              ENOPKG: 120,
              EREMOTE: 121,
              ENOLINK: 47,
              EADV: 122,
              ESRMNT: 123,
              ECOMM: 124,
              EPROTO: 65,
              EMULTIHOP: 36,
              EDOTDOT: 125,
              EBADMSG: 9,
              ENOTUNIQ: 126,
              EBADFD: 127,
              EREMCHG: 128,
              ELIBACC: 129,
              ELIBBAD: 130,
              ELIBSCN: 131,
              ELIBMAX: 132,
              ELIBEXEC: 133,
              ENOSYS: 52,
              ENOTEMPTY: 55,
              ENAMETOOLONG: 37,
              ELOOP: 32,
              EOPNOTSUPP: 138,
              EPFNOSUPPORT: 139,
              ECONNRESET: 15,
              ENOBUFS: 42,
              EAFNOSUPPORT: 5,
              EPROTOTYPE: 67,
              ENOTSOCK: 57,
              ENOPROTOOPT: 50,
              ESHUTDOWN: 140,
              ECONNREFUSED: 14,
              EADDRINUSE: 3,
              ECONNABORTED: 13,
              ENETUNREACH: 40,
              ENETDOWN: 38,
              ETIMEDOUT: 73,
              EHOSTDOWN: 142,
              EHOSTUNREACH: 23,
              EINPROGRESS: 26,
              EALREADY: 7,
              EDESTADDRREQ: 17,
              EMSGSIZE: 35,
              EPROTONOSUPPORT: 66,
              ESOCKTNOSUPPORT: 137,
              EADDRNOTAVAIL: 4,
              ENETRESET: 39,
              EISCONN: 30,
              ENOTCONN: 53,
              ETOOMANYREFS: 141,
              EUSERS: 136,
              EDQUOT: 19,
              ESTALE: 72,
              ENOTSUP: 138,
              ENOMEDIUM: 148,
              EILSEQ: 25,
              EOVERFLOW: 61,
              ECANCELED: 11,
              ENOTRECOVERABLE: 56,
              EOWNERDEAD: 62,
              ESTRPIPE: 135,
            },
            Mt = async function (t) {
              var e = await k(t);
              return (
                M(e, 'Loading data file "' + t + '" failed (no arrayBuffer).'),
                new Uint8Array(e)
              );
            },
            wt = function () {
              return qt.createDataFile.apply(qt, arguments);
            },
            At = function (t) {
              for (var e = t; ; ) {
                if (!Pe[t]) return t;
                t = e + Math.random();
              }
            },
            Ft = [],
            Ot = async function (t, n) {
              typeof Browser != "undefined" && Browser.init();
              for (var e of Ft)
                if (e.canHandle(n))
                  return (
                    M(
                      e.handle.constructor.name === "AsyncFunction",
                      "Filesystem plugin handlers must be async functions (See #24914)",
                    ),
                    e.handle(t, n)
                  );
              return t;
            },
            Bt = async function (t, n, r, o, a, i, l, s) {
              var e = n ? ht.resolve(_t.join2(t, n)) : t,
                u = At("cp " + e);
              we(u);
              try {
                var c = r;
                (typeof r == "string" && (c = await Mt(r)),
                  (c = await Ot(c, e)),
                  s == null || s(),
                  i || wt(t, n, c, o, a, l));
              } finally {
                Me(u);
              }
            },
            Wt = function (t, n, r, o, a, i, l, s, u, c) {
              Bt(t, n, r, o, a, s, u, c).then(i).catch(l);
            },
            qt = {
              root: null,
              mounts: [],
              devices: {},
              streams: [],
              nextInode: 1,
              nameTable: null,
              currentPath: "/",
              initialized: !1,
              ignorePermissions: !0,
              filesystems: null,
              syncFSRequests: 0,
              readFiles: {},
              ErrnoError: (function (e) {
                function t(t) {
                  var n;
                  ((n = e.call(this, se ? Pt(t) : "") || this),
                    (n.name = "ErrnoError"),
                    (n.errno = t));
                  for (var r in Nt)
                    if (Nt[r] === t) {
                      n.code = r;
                      break;
                    }
                  return n;
                }
                return (babelHelpers.inheritsLoose(t, e), t);
              })(babelHelpers.wrapNativeSuper(Error)),
              FSStream: (function () {
                function e() {
                  this.shared = {};
                }
                return babelHelpers.createClass(e, [
                  {
                    key: "object",
                    get: function () {
                      return this.node;
                    },
                    set: function (t) {
                      this.node = t;
                    },
                  },
                  {
                    key: "isRead",
                    get: function () {
                      return (this.flags & 2097155) !== 1;
                    },
                  },
                  {
                    key: "isWrite",
                    get: function () {
                      return (this.flags & 2097155) !== 0;
                    },
                  },
                  {
                    key: "isAppend",
                    get: function () {
                      return this.flags & 1024;
                    },
                  },
                  {
                    key: "flags",
                    get: function () {
                      return this.shared.flags;
                    },
                    set: function (t) {
                      this.shared.flags = t;
                    },
                  },
                  {
                    key: "position",
                    get: function () {
                      return this.shared.position;
                    },
                    set: function (t) {
                      this.shared.position = t;
                    },
                  },
                ]);
              })(),
              FSNode: (function () {
                function e(e, t, n, r) {
                  ((this.node_ops = {}),
                    (this.stream_ops = {}),
                    (this.readMode = 365),
                    (this.writeMode = 146),
                    (this.mounted = null),
                    e || (e = this),
                    (this.parent = e),
                    (this.mount = e.mount),
                    (this.id = qt.nextInode++),
                    (this.name = t),
                    (this.mode = n),
                    (this.rdev = r),
                    (this.atime = this.mtime = this.ctime = Date.now()));
                }
                return babelHelpers.createClass(e, [
                  {
                    key: "read",
                    get: function () {
                      return (this.mode & this.readMode) === this.readMode;
                    },
                    set: function (t) {
                      t
                        ? (this.mode |= this.readMode)
                        : (this.mode &= ~this.readMode);
                    },
                  },
                  {
                    key: "write",
                    get: function () {
                      return (this.mode & this.writeMode) === this.writeMode;
                    },
                    set: function (t) {
                      t
                        ? (this.mode |= this.writeMode)
                        : (this.mode &= ~this.writeMode);
                    },
                  },
                  {
                    key: "isFolder",
                    get: function () {
                      return qt.isDir(this.mode);
                    },
                  },
                  {
                    key: "isDevice",
                    get: function () {
                      return qt.isChrdev(this.mode);
                    },
                  },
                ]);
              })(),
              lookupPath: function (t, n) {
                var e, r;
                if ((n === void 0 && (n = {}), !t)) throw new qt.ErrnoError(44);
                ((r = (e = n).follow_mount) != null || (e.follow_mount = !0),
                  _t.isAbs(t) || (t = qt.cwd() + "/" + t));
                e: for (var o = 0; o < 40; o++) {
                  for (
                    var a = t.split("/").filter(function (e) {
                        return !!e;
                      }),
                      i = qt.root,
                      l = "/",
                      s = 0;
                    s < a.length;
                    s++
                  ) {
                    var u = s === a.length - 1;
                    if (u && n.parent) break;
                    if (a[s] !== ".") {
                      if (a[s] === "..") {
                        if (((l = _t.dirname(l)), qt.isRoot(i))) {
                          ((t = l + "/" + a.slice(s + 1).join("/")), o--);
                          continue e;
                        } else i = i.parent;
                        continue;
                      }
                      l = _t.join2(l, a[s]);
                      try {
                        i = qt.lookupNode(i, a[s]);
                      } catch (e) {
                        if (
                          (e == null ? void 0 : e.errno) === 44 &&
                          u &&
                          n.noent_okay
                        )
                          return { path: l };
                        throw e;
                      }
                      if (
                        (qt.isMountpoint(i) &&
                          (!u || n.follow_mount) &&
                          (i = i.mounted.root),
                        qt.isLink(i.mode) && (!u || n.follow))
                      ) {
                        if (!i.node_ops.readlink) throw new qt.ErrnoError(52);
                        var c = i.node_ops.readlink(i);
                        (_t.isAbs(c) || (c = _t.dirname(l) + "/" + c),
                          (t = c + "/" + a.slice(s + 1).join("/")));
                        continue e;
                      }
                    }
                  }
                  return { path: l, node: i };
                }
                throw new qt.ErrnoError(32);
              },
              getPath: function (t) {
                for (var e; ; ) {
                  if (qt.isRoot(t)) {
                    var n = t.mount.mountpoint;
                    return e
                      ? n[n.length - 1] !== "/"
                        ? n + "/" + e
                        : n + e
                      : n;
                  }
                  ((e = e ? t.name + "/" + e : t.name), (t = t.parent));
                }
              },
              hashName: function (t, n) {
                for (var e = 0, r = 0; r < n.length; r++)
                  e = ((e << 5) - e + n.charCodeAt(r)) | 0;
                return ((t + e) >>> 0) % qt.nameTable.length;
              },
              hashAddNode: function (t) {
                var e = qt.hashName(t.parent.id, t.name);
                ((t.name_next = qt.nameTable[e]), (qt.nameTable[e] = t));
              },
              hashRemoveNode: function (t) {
                var e = qt.hashName(t.parent.id, t.name);
                if (qt.nameTable[e] === t) qt.nameTable[e] = t.name_next;
                else
                  for (var n = qt.nameTable[e]; n; ) {
                    if (n.name_next === t) {
                      n.name_next = t.name_next;
                      break;
                    }
                    n = n.name_next;
                  }
              },
              lookupNode: function (t, n) {
                var e = qt.mayLookup(t);
                if (e) throw new qt.ErrnoError(e);
                for (
                  var r = qt.hashName(t.id, n), o = qt.nameTable[r];
                  o;
                  o = o.name_next
                ) {
                  var a = o.name;
                  if (o.parent.id === t.id && a === n) return o;
                }
                return qt.lookup(t, n);
              },
              createNode: function (t, n, r, o) {
                M(typeof t == "object");
                var e = new qt.FSNode(t, n, r, o);
                return (qt.hashAddNode(e), e);
              },
              destroyNode: function (t) {
                qt.hashRemoveNode(t);
              },
              isRoot: function (t) {
                return t === t.parent;
              },
              isMountpoint: function (t) {
                return !!t.mounted;
              },
              isFile: function (t) {
                return (t & 61440) === 32768;
              },
              isDir: function (t) {
                return (t & 61440) === 16384;
              },
              isLink: function (t) {
                return (t & 61440) === 40960;
              },
              isChrdev: function (t) {
                return (t & 61440) === 8192;
              },
              isBlkdev: function (t) {
                return (t & 61440) === 24576;
              },
              isFIFO: function (t) {
                return (t & 61440) === 4096;
              },
              isSocket: function (t) {
                return (t & 49152) === 49152;
              },
              flagsToPermissionString: function (t) {
                var e = ["r", "w", "rw"][t & 3];
                return (t & 512 && (e += "w"), e);
              },
              nodePermissions: function (t, n) {
                return qt.ignorePermissions
                  ? 0
                  : (n.includes("r") && !(t.mode & 292)) ||
                      (n.includes("w") && !(t.mode & 146)) ||
                      (n.includes("x") && !(t.mode & 73))
                    ? 2
                    : 0;
              },
              mayLookup: function (t) {
                if (!qt.isDir(t.mode)) return 54;
                var e = qt.nodePermissions(t, "x");
                return e || (t.node_ops.lookup ? 0 : 2);
              },
              mayCreate: function (t, n) {
                if (!qt.isDir(t.mode)) return 54;
                try {
                  var e = qt.lookupNode(t, n);
                  return 20;
                } catch (e) {}
                return qt.nodePermissions(t, "wx");
              },
              mayDelete: function (t, n, r) {
                var e;
                try {
                  e = qt.lookupNode(t, n);
                } catch (e) {
                  return e.errno;
                }
                var o = qt.nodePermissions(t, "wx");
                if (o) return o;
                if (r) {
                  if (!qt.isDir(e.mode)) return 54;
                  if (qt.isRoot(e) || qt.getPath(e) === qt.cwd()) return 10;
                } else if (qt.isDir(e.mode)) return 31;
                return 0;
              },
              mayOpen: function (t, n) {
                return t
                  ? qt.isLink(t.mode)
                    ? 32
                    : qt.isDir(t.mode) &&
                        (qt.flagsToPermissionString(n) !== "r" || n & 576)
                      ? 31
                      : qt.nodePermissions(t, qt.flagsToPermissionString(n))
                  : 44;
              },
              checkOpExists: function (t, n) {
                if (!t) throw new qt.ErrnoError(n);
                return t;
              },
              MAX_OPEN_FDS: 4096,
              nextfd: function () {
                for (var e = 0; e <= qt.MAX_OPEN_FDS; e++)
                  if (!qt.streams[e]) return e;
                throw new qt.ErrnoError(33);
              },
              getStreamChecked: function (t) {
                var e = qt.getStream(t);
                if (!e) throw new qt.ErrnoError(8);
                return e;
              },
              getStream: function (t) {
                return qt.streams[t];
              },
              createStream: function (t, n) {
                return (
                  n === void 0 && (n = -1),
                  M(n >= -1),
                  (t = Object.assign(new qt.FSStream(), t)),
                  n == -1 && (n = qt.nextfd()),
                  (t.fd = n),
                  (qt.streams[n] = t),
                  t
                );
              },
              closeStream: function (t) {
                qt.streams[t] = null;
              },
              dupStream: function (t, n) {
                var e;
                n === void 0 && (n = -1);
                var r = qt.createStream(t, n);
                return (
                  (e = r.stream_ops) == null || e.dup == null || e.dup(r),
                  r
                );
              },
              doSetAttr: function (t, n, r) {
                var e = t == null ? void 0 : t.stream_ops.setattr,
                  o = e ? t : n;
                (e != null || (e = n.node_ops.setattr),
                  qt.checkOpExists(e, 63),
                  e(o, r));
              },
              chrdev_stream_ops: {
                open: function (t) {
                  var e = qt.getDevice(t.node.rdev);
                  ((t.stream_ops = e.stream_ops),
                    t.stream_ops.open == null || t.stream_ops.open(t));
                },
                llseek: function () {
                  throw new qt.ErrnoError(70);
                },
              },
              major: function (t) {
                return t >> 8;
              },
              minor: function (t) {
                return t & 255;
              },
              makedev: function (t, n) {
                return (t << 8) | n;
              },
              registerDevice: function (t, n) {
                qt.devices[t] = { stream_ops: n };
              },
              getDevice: function (t) {
                return qt.devices[t];
              },
              getMounts: function (t) {
                for (var e = [], n = [t]; n.length; ) {
                  var r = n.pop();
                  (e.push(r), n.push.apply(n, r.mounts));
                }
                return e;
              },
              syncfs: function (t, n) {
                (typeof t == "function" && ((n = t), (t = !1)),
                  qt.syncFSRequests++,
                  qt.syncFSRequests > 1 &&
                    D(
                      "warning: " +
                        qt.syncFSRequests +
                        " FS.syncfs operations in flight at once, probably just doing extra work",
                    ));
                var e = qt.getMounts(qt.root.mount),
                  r = 0;
                function o(e) {
                  return (M(qt.syncFSRequests > 0), qt.syncFSRequests--, n(e));
                }
                function a(t) {
                  if (t) return a.errored ? void 0 : ((a.errored = !0), o(t));
                  ++r >= e.length && o(null);
                }
                for (var i of e)
                  i.type.syncfs ? i.type.syncfs(i, t, a) : a(null);
              },
              mount: function (t, n, r) {
                if (typeof t == "string") throw t;
                var e = r === "/",
                  o = !r,
                  a;
                if (e && qt.root) throw new qt.ErrnoError(10);
                if (!e && !o) {
                  var i = qt.lookupPath(r, { follow_mount: !1 });
                  if (((r = i.path), (a = i.node), qt.isMountpoint(a)))
                    throw new qt.ErrnoError(10);
                  if (!qt.isDir(a.mode)) throw new qt.ErrnoError(54);
                }
                var l = { type: t, opts: n, mountpoint: r, mounts: [] },
                  s = t.mount(l);
                return (
                  (s.mount = l),
                  (l.root = s),
                  e
                    ? (qt.root = s)
                    : a && ((a.mounted = l), a.mount && a.mount.mounts.push(l)),
                  s
                );
              },
              unmount: function (t) {
                var e = qt.lookupPath(t, { follow_mount: !1 });
                if (!qt.isMountpoint(e.node)) throw new qt.ErrnoError(28);
                var n = e.node,
                  r = n.mounted,
                  o = qt.getMounts(r);
                for (var a of Object.entries(qt.nameTable))
                  for (var i = a[0], l = a[1]; l; ) {
                    var s = l.name_next;
                    (o.includes(l.mount) && qt.destroyNode(l), (l = s));
                  }
                n.mounted = null;
                var u = n.mount.mounts.indexOf(r);
                (M(u !== -1), n.mount.mounts.splice(u, 1));
              },
              lookup: function (t, n) {
                return t.node_ops.lookup(t, n);
              },
              mknod: function (t, n, r) {
                var e = qt.lookupPath(t, { parent: !0 }),
                  o = e.node,
                  a = _t.basename(t);
                if (!a) throw new qt.ErrnoError(28);
                if (a === "." || a === "..") throw new qt.ErrnoError(20);
                var i = qt.mayCreate(o, a);
                if (i) throw new qt.ErrnoError(i);
                if (!o.node_ops.mknod) throw new qt.ErrnoError(63);
                return o.node_ops.mknod(o, a, n, r);
              },
              statfs: function (t) {
                return qt.statfsNode(qt.lookupPath(t, { follow: !0 }).node);
              },
              statfsStream: function (t) {
                return qt.statfsNode(t.node);
              },
              statfsNode: function (t) {
                var e = {
                  bsize: 4096,
                  frsize: 4096,
                  blocks: 1e6,
                  bfree: 5e5,
                  bavail: 5e5,
                  files: qt.nextInode,
                  ffree: qt.nextInode - 1,
                  fsid: 42,
                  flags: 2,
                  namelen: 255,
                };
                return (
                  t.node_ops.statfs &&
                    Object.assign(e, t.node_ops.statfs(t.mount.opts.root)),
                  e
                );
              },
              create: function (t, n) {
                return (
                  n === void 0 && (n = 438),
                  (n &= 4095),
                  (n |= 32768),
                  qt.mknod(t, n, 0)
                );
              },
              mkdir: function (t, n) {
                return (
                  n === void 0 && (n = 511),
                  (n &= 1023),
                  (n |= 16384),
                  qt.mknod(t, n, 0)
                );
              },
              mkdirTree: function (t, n) {
                var e = t.split("/"),
                  r = "";
                for (var o of e)
                  if (o) {
                    ((r || _t.isAbs(t)) && (r += "/"), (r += o));
                    try {
                      qt.mkdir(r, n);
                    } catch (e) {
                      if (e.errno != 20) throw e;
                    }
                  }
              },
              mkdev: function (t, n, r) {
                return (
                  typeof r == "undefined" && ((r = n), (n = 438)),
                  (n |= 8192),
                  qt.mknod(t, n, r)
                );
              },
              symlink: function (t, n) {
                if (!ht.resolve(t)) throw new qt.ErrnoError(44);
                var e = qt.lookupPath(n, { parent: !0 }),
                  r = e.node;
                if (!r) throw new qt.ErrnoError(44);
                var o = _t.basename(n),
                  a = qt.mayCreate(r, o);
                if (a) throw new qt.ErrnoError(a);
                if (!r.node_ops.symlink) throw new qt.ErrnoError(63);
                return r.node_ops.symlink(r, o, t);
              },
              rename: function (t, n) {
                var e = _t.dirname(t),
                  r = _t.dirname(n),
                  o = _t.basename(t),
                  a = _t.basename(n),
                  i,
                  l,
                  s;
                if (
                  ((i = qt.lookupPath(t, { parent: !0 })),
                  (l = i.node),
                  (i = qt.lookupPath(n, { parent: !0 })),
                  (s = i.node),
                  !l || !s)
                )
                  throw new qt.ErrnoError(44);
                if (l.mount !== s.mount) throw new qt.ErrnoError(75);
                var u = qt.lookupNode(l, o),
                  c = ht.relative(t, r);
                if (c.charAt(0) !== ".") throw new qt.ErrnoError(28);
                if (((c = ht.relative(n, e)), c.charAt(0) !== "."))
                  throw new qt.ErrnoError(55);
                var d;
                try {
                  d = qt.lookupNode(s, a);
                } catch (e) {}
                if (u !== d) {
                  var m = qt.isDir(u.mode),
                    p = qt.mayDelete(l, o, m);
                  if (p) throw new qt.ErrnoError(p);
                  if (((p = d ? qt.mayDelete(s, a, m) : qt.mayCreate(s, a)), p))
                    throw new qt.ErrnoError(p);
                  if (!l.node_ops.rename) throw new qt.ErrnoError(63);
                  if (qt.isMountpoint(u) || (d && qt.isMountpoint(d)))
                    throw new qt.ErrnoError(10);
                  if (s !== l && ((p = qt.nodePermissions(l, "w")), p))
                    throw new qt.ErrnoError(p);
                  qt.hashRemoveNode(u);
                  try {
                    (l.node_ops.rename(u, s, a), (u.parent = s));
                  } catch (e) {
                    throw e;
                  } finally {
                    qt.hashAddNode(u);
                  }
                }
              },
              rmdir: function (t) {
                var e = qt.lookupPath(t, { parent: !0 }),
                  n = e.node,
                  r = _t.basename(t),
                  o = qt.lookupNode(n, r),
                  a = qt.mayDelete(n, r, !0);
                if (a) throw new qt.ErrnoError(a);
                if (!n.node_ops.rmdir) throw new qt.ErrnoError(63);
                if (qt.isMountpoint(o)) throw new qt.ErrnoError(10);
                (n.node_ops.rmdir(n, r), qt.destroyNode(o));
              },
              readdir: function (t) {
                var e = qt.lookupPath(t, { follow: !0 }),
                  n = e.node,
                  r = qt.checkOpExists(n.node_ops.readdir, 54);
                return r(n);
              },
              unlink: function (t) {
                var e = qt.lookupPath(t, { parent: !0 }),
                  n = e.node;
                if (!n) throw new qt.ErrnoError(44);
                var r = _t.basename(t),
                  o = qt.lookupNode(n, r),
                  a = qt.mayDelete(n, r, !1);
                if (a) throw new qt.ErrnoError(a);
                if (!n.node_ops.unlink) throw new qt.ErrnoError(63);
                if (qt.isMountpoint(o)) throw new qt.ErrnoError(10);
                (n.node_ops.unlink(n, r), qt.destroyNode(o));
              },
              readlink: function (t) {
                var e = qt.lookupPath(t),
                  n = e.node;
                if (!n) throw new qt.ErrnoError(44);
                if (!n.node_ops.readlink) throw new qt.ErrnoError(28);
                return n.node_ops.readlink(n);
              },
              stat: function (t, n) {
                var e = qt.lookupPath(t, { follow: !n }),
                  r = e.node,
                  o = qt.checkOpExists(r.node_ops.getattr, 63);
                return o(r);
              },
              fstat: function (t) {
                var e = qt.getStreamChecked(t),
                  n = e.node,
                  r = e.stream_ops.getattr,
                  o = r ? e : n;
                return (
                  r != null || (r = n.node_ops.getattr),
                  qt.checkOpExists(r, 63),
                  r(o)
                );
              },
              lstat: function (t) {
                return qt.stat(t, !0);
              },
              doChmod: function (t, n, r, o) {
                qt.doSetAttr(t, n, {
                  mode: (r & 4095) | (n.mode & -4096),
                  ctime: Date.now(),
                  dontFollow: o,
                });
              },
              chmod: function (t, n, r) {
                var e;
                if (typeof t == "string") {
                  var o = qt.lookupPath(t, { follow: !r });
                  e = o.node;
                } else e = t;
                qt.doChmod(null, e, n, r);
              },
              lchmod: function (t, n) {
                qt.chmod(t, n, !0);
              },
              fchmod: function (t, n) {
                var e = qt.getStreamChecked(t);
                qt.doChmod(e, e.node, n, !1);
              },
              doChown: function (t, n, r) {
                qt.doSetAttr(t, n, { timestamp: Date.now(), dontFollow: r });
              },
              chown: function (t, n, r, o) {
                var e;
                if (typeof t == "string") {
                  var a = qt.lookupPath(t, { follow: !o });
                  e = a.node;
                } else e = t;
                qt.doChown(null, e, o);
              },
              lchown: function (t, n, r) {
                qt.chown(t, n, r, !0);
              },
              fchown: function (t, n, r) {
                var e = qt.getStreamChecked(t);
                qt.doChown(e, e.node, !1);
              },
              doTruncate: function (t, n, r) {
                if (qt.isDir(n.mode)) throw new qt.ErrnoError(31);
                if (!qt.isFile(n.mode)) throw new qt.ErrnoError(28);
                var e = qt.nodePermissions(n, "w");
                if (e) throw new qt.ErrnoError(e);
                qt.doSetAttr(t, n, { size: r, timestamp: Date.now() });
              },
              truncate: function (t, n) {
                if (n < 0) throw new qt.ErrnoError(28);
                var e;
                if (typeof t == "string") {
                  var r = qt.lookupPath(t, { follow: !0 });
                  e = r.node;
                } else e = t;
                qt.doTruncate(null, e, n);
              },
              ftruncate: function (t, n) {
                var e = qt.getStreamChecked(t);
                if (n < 0 || (e.flags & 2097155) === 0)
                  throw new qt.ErrnoError(28);
                qt.doTruncate(e, e.node, n);
              },
              utime: function (t, n, r) {
                var e = qt.lookupPath(t, { follow: !0 }),
                  o = e.node,
                  a = qt.checkOpExists(o.node_ops.setattr, 63);
                a(o, { atime: n, mtime: r });
              },
              open: function (t, n, r) {
                if ((r === void 0 && (r = 438), t === ""))
                  throw new qt.ErrnoError(44);
                ((n = typeof n == "string" ? Dt(n) : n),
                  n & 64 ? (r = (r & 4095) | 32768) : (r = 0));
                var e, o;
                if (typeof t == "object") e = t;
                else {
                  o = t.endsWith("/");
                  var a = qt.lookupPath(t, {
                    follow: !(n & 131072),
                    noent_okay: !0,
                  });
                  ((e = a.node), (t = a.path));
                }
                var i = !1;
                if (n & 64)
                  if (e) {
                    if (n & 128) throw new qt.ErrnoError(20);
                  } else {
                    if (o) throw new qt.ErrnoError(31);
                    ((e = qt.mknod(t, r | 511, 0)), (i = !0));
                  }
                if (!e) throw new qt.ErrnoError(44);
                if (
                  (qt.isChrdev(e.mode) && (n &= -513),
                  n & 65536 && !qt.isDir(e.mode))
                )
                  throw new qt.ErrnoError(54);
                if (!i) {
                  var l = qt.mayOpen(e, n);
                  if (l) throw new qt.ErrnoError(l);
                }
                (n & 512 && !i && qt.truncate(e, 0), (n &= -131713));
                var s = qt.createStream({
                  node: e,
                  path: qt.getPath(e),
                  flags: n,
                  seekable: !0,
                  position: 0,
                  stream_ops: e.stream_ops,
                  ungotten: [],
                  error: !1,
                });
                return (
                  s.stream_ops.open && s.stream_ops.open(s),
                  i && qt.chmod(e, r & 511),
                  f.logReadFiles &&
                    !(n & 1) &&
                    (t in qt.readFiles || (qt.readFiles[t] = 1)),
                  s
                );
              },
              close: function (t) {
                if (qt.isClosed(t)) throw new qt.ErrnoError(8);
                t.getdents && (t.getdents = null);
                try {
                  t.stream_ops.close && t.stream_ops.close(t);
                } catch (e) {
                  throw e;
                } finally {
                  qt.closeStream(t.fd);
                }
                t.fd = null;
              },
              isClosed: function (t) {
                return t.fd === null;
              },
              llseek: function (t, n, r) {
                if (qt.isClosed(t)) throw new qt.ErrnoError(8);
                if (!t.seekable || !t.stream_ops.llseek)
                  throw new qt.ErrnoError(70);
                if (r != 0 && r != 1 && r != 2) throw new qt.ErrnoError(28);
                return (
                  (t.position = t.stream_ops.llseek(t, n, r)),
                  (t.ungotten = []),
                  t.position
                );
              },
              read: function (t, n, r, o, a) {
                if ((M(r >= 0), o < 0 || a < 0)) throw new qt.ErrnoError(28);
                if (qt.isClosed(t)) throw new qt.ErrnoError(8);
                if ((t.flags & 2097155) === 1) throw new qt.ErrnoError(8);
                if (qt.isDir(t.node.mode)) throw new qt.ErrnoError(31);
                if (!t.stream_ops.read) throw new qt.ErrnoError(28);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new qt.ErrnoError(70);
                var i = t.stream_ops.read(t, n, r, o, a);
                return (e || (t.position += i), i);
              },
              write: function (t, n, r, o, a, i) {
                if ((M(r >= 0), o < 0 || a < 0)) throw new qt.ErrnoError(28);
                if (qt.isClosed(t)) throw new qt.ErrnoError(8);
                if ((t.flags & 2097155) === 0) throw new qt.ErrnoError(8);
                if (qt.isDir(t.node.mode)) throw new qt.ErrnoError(31);
                if (!t.stream_ops.write) throw new qt.ErrnoError(28);
                t.seekable && t.flags & 1024 && qt.llseek(t, 0, 2);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new qt.ErrnoError(70);
                var l = t.stream_ops.write(t, n, r, o, a, i);
                return (e || (t.position += l), l);
              },
              mmap: function (t, n, r, o, a) {
                if ((o & 2) !== 0 && (a & 2) === 0 && (t.flags & 2097155) !== 2)
                  throw new qt.ErrnoError(2);
                if ((t.flags & 2097155) === 1) throw new qt.ErrnoError(2);
                if (!t.stream_ops.mmap) throw new qt.ErrnoError(43);
                if (!n) throw new qt.ErrnoError(28);
                return t.stream_ops.mmap(t, n, r, o, a);
              },
              msync: function (t, n, r, o, a) {
                return (
                  M(r >= 0),
                  t.stream_ops.msync ? t.stream_ops.msync(t, n, r, o, a) : 0
                );
              },
              ioctl: function (t, n, r) {
                if (!t.stream_ops.ioctl) throw new qt.ErrnoError(59);
                return t.stream_ops.ioctl(t, n, r);
              },
              readFile: function (t, n) {
                (n === void 0 && (n = {}),
                  (n.flags = n.flags || 0),
                  (n.encoding = n.encoding || "binary"),
                  n.encoding !== "utf8" &&
                    n.encoding !== "binary" &&
                    _e('Invalid encoding type "' + n.encoding + '"'));
                var e = qt.open(t, n.flags),
                  r = qt.stat(t),
                  o = r.size,
                  a = new Uint8Array(o);
                return (
                  qt.read(e, a, 0, o, 0),
                  n.encoding === "utf8" && (a = yt(a)),
                  qt.close(e),
                  a
                );
              },
              writeFile: function (t, n, r) {
                (r === void 0 && (r = {}), (r.flags = r.flags || 577));
                var e = qt.open(t, r.flags, r.mode);
                (typeof n == "string" && (n = new Uint8Array(St(n, !0))),
                  ArrayBuffer.isView(n)
                    ? qt.write(e, n, 0, n.byteLength, void 0, r.canOwn)
                    : _e("Unsupported data type"),
                  qt.close(e));
              },
              cwd: function () {
                return qt.currentPath;
              },
              chdir: function (t) {
                var e = qt.lookupPath(t, { follow: !0 });
                if (e.node === null) throw new qt.ErrnoError(44);
                if (!qt.isDir(e.node.mode)) throw new qt.ErrnoError(54);
                var n = qt.nodePermissions(e.node, "x");
                if (n) throw new qt.ErrnoError(n);
                qt.currentPath = e.path;
              },
              createDefaultDirectories: function () {
                (qt.mkdir("/tmp"),
                  qt.mkdir("/home"),
                  qt.mkdir("/home/web_user"));
              },
              createDefaultDevices: function () {
                (qt.mkdir("/dev"),
                  qt.registerDevice(qt.makedev(1, 3), {
                    read: function () {
                      return 0;
                    },
                    write: function (t, n, r, o, a) {
                      return o;
                    },
                    llseek: function () {
                      return 0;
                    },
                  }),
                  qt.mkdev("/dev/null", qt.makedev(1, 3)),
                  Lt.register(qt.makedev(5, 0), Lt.default_tty_ops),
                  Lt.register(qt.makedev(6, 0), Lt.default_tty1_ops),
                  qt.mkdev("/dev/tty", qt.makedev(5, 0)),
                  qt.mkdev("/dev/tty1", qt.makedev(6, 0)));
                var e = new Uint8Array(1024),
                  t = 0,
                  n = function () {
                    return (t === 0 && (gt(e), (t = e.byteLength)), e[--t]);
                  };
                (qt.createDevice("/dev", "random", n),
                  qt.createDevice("/dev", "urandom", n),
                  qt.mkdir("/dev/shm"),
                  qt.mkdir("/dev/shm/tmp"));
              },
              createSpecialDirectories: function () {
                qt.mkdir("/proc");
                var e = qt.mkdir("/proc/self");
                (qt.mkdir("/proc/self/fd"),
                  qt.mount(
                    {
                      mount: function () {
                        var t = qt.createNode(e, "fd", 16895, 73);
                        return (
                          (t.stream_ops = { llseek: Tt.stream_ops.llseek }),
                          (t.node_ops = {
                            lookup: function (t, n) {
                              var e = +n,
                                r = qt.getStreamChecked(e),
                                o = {
                                  parent: null,
                                  mount: { mountpoint: "fake" },
                                  node_ops: {
                                    readlink: function () {
                                      return r.path;
                                    },
                                  },
                                  id: e + 1,
                                };
                              return ((o.parent = o), o);
                            },
                            readdir: function () {
                              return Array.from(qt.streams.entries())
                                .filter(function (e) {
                                  var t = e[0],
                                    n = e[1];
                                  return n;
                                })
                                .map(function (e) {
                                  var t = e[0],
                                    n = e[1];
                                  return t.toString();
                                });
                            },
                          }),
                          t
                        );
                      },
                    },
                    {},
                    "/proc/self/fd",
                  ));
              },
              createStandardStreams: function (t, n, r) {
                (t
                  ? qt.createDevice("/dev", "stdin", t)
                  : qt.symlink("/dev/tty", "/dev/stdin"),
                  n
                    ? qt.createDevice("/dev", "stdout", null, n)
                    : qt.symlink("/dev/tty", "/dev/stdout"),
                  r
                    ? qt.createDevice("/dev", "stderr", null, r)
                    : qt.symlink("/dev/tty1", "/dev/stderr"));
                var e = qt.open("/dev/stdin", 0),
                  o = qt.open("/dev/stdout", 1),
                  a = qt.open("/dev/stderr", 1);
                (M(e.fd === 0, "invalid handle for stdin (" + e.fd + ")"),
                  M(o.fd === 1, "invalid handle for stdout (" + o.fd + ")"),
                  M(a.fd === 2, "invalid handle for stderr (" + a.fd + ")"));
              },
              staticInit: function () {
                ((qt.nameTable = new Array(4096)),
                  qt.mount(Tt, {}, "/"),
                  qt.createDefaultDirectories(),
                  qt.createDefaultDevices(),
                  qt.createSpecialDirectories(),
                  (qt.filesystems = { MEMFS: Tt, IDBFS: $t }));
              },
              init: function (t, n, r) {
                (M(
                  !qt.initialized,
                  "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)",
                ),
                  (qt.initialized = !0),
                  t != null || (t = f.stdin),
                  n != null || (n = f.stdout),
                  r != null || (r = f.stderr),
                  qt.createStandardStreams(t, n, r));
              },
              quit: function () {
                ((qt.initialized = !1), ri(0));
                for (var e of qt.streams) e && qt.close(e);
              },
              findObject: function (t, n) {
                var e = qt.analyzePath(t, n);
                return e.exists ? e.object : null;
              },
              analyzePath: function (t, n) {
                try {
                  var e = qt.lookupPath(t, { follow: !n });
                  t = e.path;
                } catch (e) {}
                var r = {
                  isRoot: !1,
                  exists: !1,
                  error: 0,
                  name: null,
                  path: null,
                  object: null,
                  parentExists: !1,
                  parentPath: null,
                  parentObject: null,
                };
                try {
                  var e = qt.lookupPath(t, { parent: !0 });
                  ((r.parentExists = !0),
                    (r.parentPath = e.path),
                    (r.parentObject = e.node),
                    (r.name = _t.basename(t)),
                    (e = qt.lookupPath(t, { follow: !n })),
                    (r.exists = !0),
                    (r.path = e.path),
                    (r.object = e.node),
                    (r.name = e.node.name),
                    (r.isRoot = e.path === "/"));
                } catch (e) {
                  r.error = e.errno;
                }
                return r;
              },
              createPath: function (t, n, r, o) {
                t = typeof t == "string" ? t : qt.getPath(t);
                for (var e = n.split("/").reverse(); e.length; ) {
                  var a = e.pop();
                  if (a) {
                    var i = _t.join2(t, a);
                    try {
                      qt.mkdir(i);
                    } catch (e) {
                      if (e.errno != 20) throw e;
                    }
                    t = i;
                  }
                }
                return i;
              },
              createFile: function (t, n, r, o, a) {
                var e = _t.join2(typeof t == "string" ? t : qt.getPath(t), n),
                  i = xt(o, a);
                return qt.create(e, i);
              },
              createDataFile: function (t, n, r, o, a, i) {
                var e = n;
                t &&
                  ((t = typeof t == "string" ? t : qt.getPath(t)),
                  (e = n ? _t.join2(t, n) : t));
                var l = xt(o, a),
                  s = qt.create(e, l);
                if (r) {
                  if (typeof r == "string") {
                    for (
                      var u = new Array(r.length), c = 0, d = r.length;
                      c < d;
                      ++c
                    )
                      u[c] = r.charCodeAt(c);
                    r = u;
                  }
                  qt.chmod(s, l | 146);
                  var m = qt.open(s, 577);
                  (qt.write(m, r, 0, r.length, 0, i),
                    qt.close(m),
                    qt.chmod(s, l));
                }
              },
              createDevice: function (t, n, r, o) {
                var e,
                  a,
                  i = _t.join2(typeof t == "string" ? t : qt.getPath(t), n),
                  l = xt(!!r, !!o);
                (a = (e = qt.createDevice).major) != null || (e.major = 64);
                var s = qt.makedev(qt.createDevice.major++, 0);
                return (
                  qt.registerDevice(s, {
                    open: function (t) {
                      t.seekable = !1;
                    },
                    close: function (t) {
                      var e;
                      o != null && (e = o.buffer) != null && e.length && o(10);
                    },
                    read: function (t, n, o, a, i) {
                      for (var e = 0, l = 0; l < a; l++) {
                        var s;
                        try {
                          s = r();
                        } catch (e) {
                          throw new qt.ErrnoError(29);
                        }
                        if (s === void 0 && e === 0) throw new qt.ErrnoError(6);
                        if (s == null) break;
                        (e++, (n[o + l] = s));
                      }
                      return (e && (t.node.atime = Date.now()), e);
                    },
                    write: function (t, n, r, a, i) {
                      for (var e = 0; e < a; e++)
                        try {
                          o(n[r + e]);
                        } catch (e) {
                          throw new qt.ErrnoError(29);
                        }
                      return (
                        a && (t.node.mtime = t.node.ctime = Date.now()),
                        e
                      );
                    },
                  }),
                  qt.mkdev(i, l, s)
                );
              },
              forceLoadFile: function (t) {
                if (t.isDevice || t.isFolder || t.link || t.contents) return !0;
                if (globalThis.XMLHttpRequest)
                  _e(
                    "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                  );
                else
                  try {
                    t.contents = I(t.url);
                  } catch (e) {
                    throw new qt.ErrnoError(29);
                  }
              },
              createLazyFile: function (t, n, r, o, a) {
                var e = (function () {
                  function e() {
                    ((this.lengthKnown = !1), (this.chunks = []));
                  }
                  var t = e.prototype;
                  return (
                    (t.get = function (t) {
                      if (!(t > this.length - 1 || t < 0)) {
                        var e = t % this.chunkSize,
                          n = (t / this.chunkSize) | 0;
                        return this.getter(n)[e];
                      }
                    }),
                    (t.setDataGetter = function (t) {
                      this.getter = t;
                    }),
                    (t.cacheLength = function () {
                      var e = new XMLHttpRequest();
                      (e.open("HEAD", r, !1),
                        e.send(null),
                        (e.status >= 200 && e.status < 300) ||
                          e.status === 304 ||
                          _e("Couldn't load " + r + ". Status: " + e.status));
                      var t = Number(e.getResponseHeader("Content-length")),
                        n,
                        o =
                          (n = e.getResponseHeader("Accept-Ranges")) &&
                          n === "bytes",
                        a =
                          (n = e.getResponseHeader("Content-Encoding")) &&
                          n === "gzip",
                        i = 1024 * 1024;
                      o || (i = t);
                      var l = function (n, o) {
                          (n > o &&
                            _e(
                              "invalid range (" +
                                n +
                                ", " +
                                o +
                                ") or no bytes requested!",
                            ),
                            o > t - 1 &&
                              _e(
                                "only " +
                                  t +
                                  " bytes available! programmer error!",
                              ));
                          var e = new XMLHttpRequest();
                          return (
                            e.open("GET", r, !1),
                            t !== i &&
                              e.setRequestHeader(
                                "Range",
                                "bytes=" + n + "-" + o,
                              ),
                            (e.responseType = "arraybuffer"),
                            e.overrideMimeType &&
                              e.overrideMimeType(
                                "text/plain; charset=x-user-defined",
                              ),
                            e.send(null),
                            (e.status >= 200 && e.status < 300) ||
                              e.status === 304 ||
                              _e(
                                "Couldn't load " + r + ". Status: " + e.status,
                              ),
                            e.response !== void 0
                              ? new Uint8Array(e.response || [])
                              : St(e.responseText || "", !0)
                          );
                        },
                        s = this;
                      (s.setDataGetter(function (e) {
                        var n = e * i,
                          r = (e + 1) * i - 1;
                        return (
                          (r = Math.min(r, t - 1)),
                          typeof s.chunks[e] == "undefined" &&
                            (s.chunks[e] = l(n, r)),
                          typeof s.chunks[e] == "undefined" &&
                            _e("doXHR failed!"),
                          s.chunks[e]
                        );
                      }),
                        (a || !t) &&
                          ((i = t = 1),
                          (t = this.getter(0).length),
                          (i = t),
                          T(
                            "LazyFiles on gzip forces download of the whole file when length is accessed",
                          )),
                        (this.$1 = t),
                        (this.$2 = i),
                        (this.lengthKnown = !0));
                    }),
                    babelHelpers.createClass(e, [
                      {
                        key: "length",
                        get: function () {
                          return (
                            this.lengthKnown || this.cacheLength(),
                            this.$1
                          );
                        },
                      },
                      {
                        key: "chunkSize",
                        get: function () {
                          return (
                            this.lengthKnown || this.cacheLength(),
                            this.$2
                          );
                        },
                      },
                    ])
                  );
                })();
                if (globalThis.XMLHttpRequest) {
                  h ||
                    _e(
                      "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc",
                    );
                  var i = new e(),
                    l = { isDevice: !1, contents: i };
                } else var l = { isDevice: !1, url: r };
                var s = qt.createFile(t, n, l, o, a);
                (l.contents
                  ? (s.contents = l.contents)
                  : l.url && ((s.contents = null), (s.url = l.url)),
                  Object.defineProperties(s, {
                    usedBytes: {
                      get: function () {
                        return this.contents.length;
                      },
                    },
                  }));
                var u = {},
                  c = function () {
                    var e = d[0],
                      t = d[1];
                    u[e] = function () {
                      return (qt.forceLoadFile(s), t.apply(void 0, arguments));
                    };
                  };
                for (var d of Object.entries(s.stream_ops)) c();
                function m(e, t, n, r, o) {
                  var a = e.node.contents;
                  if (o >= a.length) return 0;
                  var i = Math.min(a.length - o, r);
                  if ((M(i >= 0), a.slice))
                    for (var l = 0; l < i; l++) t[n + l] = a[o + l];
                  else for (var l = 0; l < i; l++) t[n + l] = a.get(o + l);
                  return i;
                }
                return (
                  (u.read = function (e, t, n, r, o) {
                    return (qt.forceLoadFile(s), m(e, t, n, r, o));
                  }),
                  (u.mmap = function (e, t, n, r, o) {
                    qt.forceLoadFile(s);
                    var a = It(t);
                    if (!a) throw new qt.ErrnoError(48);
                    return (m(e, (j(), J), a, t, n), { ptr: a, allocated: !0 });
                  }),
                  (s.stream_ops = u),
                  s
                );
              },
              absolutePath: function () {
                _e(
                  "FS.absolutePath has been removed; use PATH_FS.resolve instead",
                );
              },
              createFolder: function () {
                _e("FS.createFolder has been removed; use FS.mkdir instead");
              },
              createLink: function () {
                _e("FS.createLink has been removed; use FS.symlink instead");
              },
              joinPath: function () {
                _e("FS.joinPath has been removed; use PATH.join instead");
              },
              mmapAlloc: function () {
                _e(
                  "FS.mmapAlloc has been replaced by the top level function mmapAlloc",
                );
              },
              standardizePath: function () {
                _e(
                  "FS.standardizePath has been removed; use PATH.normalize instead",
                );
              },
            },
            Ut = {
              DEFAULT_POLLMASK: 5,
              calculateAt: function (t, n, r) {
                if (_t.isAbs(n)) return n;
                var e;
                if (t === -100) e = qt.cwd();
                else {
                  var o = Ut.getStreamFromFD(t);
                  e = o.path;
                }
                if (n.length == 0) {
                  if (!r) throw new qt.ErrnoError(44);
                  return e;
                }
                return e + "/" + n;
              },
              writeStat: function (t, n) {
                (((j(), re)[t >> 2] = n.dev),
                  ((j(), re)[(t + 4) >> 2] = n.mode),
                  ((j(), re)[(t + 8) >> 2] = n.nlink),
                  ((j(), re)[(t + 12) >> 2] = n.uid),
                  ((j(), re)[(t + 16) >> 2] = n.gid),
                  ((j(), re)[(t + 20) >> 2] = n.rdev),
                  ((j(), ie)[(t + 24) >> 3] = BigInt(n.size)),
                  ((j(), ne)[(t + 32) >> 2] = 4096),
                  ((j(), ne)[(t + 36) >> 2] = n.blocks));
                var e = n.atime.getTime(),
                  r = n.mtime.getTime(),
                  o = n.ctime.getTime();
                return (
                  ((j(), ie)[(t + 40) >> 3] = BigInt(Math.floor(e / 1e3))),
                  ((j(), re)[(t + 48) >> 2] = (e % 1e3) * 1e3 * 1e3),
                  ((j(), ie)[(t + 56) >> 3] = BigInt(Math.floor(r / 1e3))),
                  ((j(), re)[(t + 64) >> 2] = (r % 1e3) * 1e3 * 1e3),
                  ((j(), ie)[(t + 72) >> 3] = BigInt(Math.floor(o / 1e3))),
                  ((j(), re)[(t + 80) >> 2] = (o % 1e3) * 1e3 * 1e3),
                  ((j(), ie)[(t + 88) >> 3] = BigInt(n.ino)),
                  0
                );
              },
              writeStatFs: function (t, n) {
                (((j(), re)[(t + 4) >> 2] = n.bsize),
                  ((j(), re)[(t + 60) >> 2] = n.bsize),
                  ((j(), ie)[(t + 8) >> 3] = BigInt(n.blocks)),
                  ((j(), ie)[(t + 16) >> 3] = BigInt(n.bfree)),
                  ((j(), ie)[(t + 24) >> 3] = BigInt(n.bavail)),
                  ((j(), ie)[(t + 32) >> 3] = BigInt(n.files)),
                  ((j(), ie)[(t + 40) >> 3] = BigInt(n.ffree)),
                  ((j(), re)[(t + 48) >> 2] = n.fsid),
                  ((j(), re)[(t + 64) >> 2] = n.flags),
                  ((j(), re)[(t + 56) >> 2] = n.namelen));
              },
              doMsync: function (t, n, r, o, a) {
                if (!qt.isFile(n.node.mode)) throw new qt.ErrnoError(43);
                if (o & 2) return 0;
                var e = (j(), Z).slice(t, t + r);
                qt.msync(n, e, a, r, o);
              },
              getStreamFromFD: function (t) {
                var e = qt.getStreamChecked(t);
                return e;
              },
              varargs: void 0,
              getStr: function (t) {
                var e = it(t);
                return e;
              },
            };
          function Vt(e, t, n) {
            if (b) return Ue(3, 0, 1, e, t, n);
            Ut.varargs = n;
            try {
              var r = Ut.getStreamFromFD(e);
              switch (t) {
                case 0: {
                  var o = mt();
                  if (o < 0) return -28;
                  for (; qt.streams[o]; ) o++;
                  var a;
                  return ((a = qt.dupStream(r, o)), a.fd);
                }
                case 1:
                case 2:
                  return 0;
                case 3:
                  return r.flags;
                case 4: {
                  var o = mt();
                  return ((r.flags |= o), 0);
                }
                case 12: {
                  var o = pt(),
                    i = 0;
                  return (((j(), ee)[(o + i) >> 1] = 2), 0);
                }
                case 13:
                case 14:
                  return 0;
              }
              return -28;
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Ht(e, t) {
            if (b) return Ue(4, 0, 1, e, t);
            try {
              return Ut.writeStat(t, qt.fstat(e));
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Gt = 9007199254740992,
            zt = -9007199254740992,
            jt = function (t) {
              return t < zt || t > Gt ? NaN : Number(t);
            };
          function Kt(e, t) {
            if (b) return Ue(5, 0, 1, e, t);
            t = jt(t);
            try {
              return isNaN(t) ? -61 : (qt.ftruncate(e, t), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Qt = function (t, n, r) {
            return (
              M(
                typeof r == "number",
                "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
              ),
              vt(t, (j(), Z), n, r)
            );
          };
          function Xt(e, t) {
            if (b) return Ue(6, 0, 1, e, t);
            try {
              if (t === 0) return -28;
              var n = qt.cwd(),
                r = bt(n) + 1;
              return t < r ? -68 : (Qt(n, e, t), r);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Yt(e, t, n) {
            if (b) return Ue(7, 0, 1, e, t, n);
            try {
              var r = Ut.getStreamFromFD(e);
              r.getdents || (r.getdents = qt.readdir(r.path));
              for (
                var o = 280,
                  a = 0,
                  i = qt.llseek(r, 0, 1),
                  l = Math.floor(i / o),
                  s = Math.min(r.getdents.length, l + Math.floor(n / o)),
                  u = l;
                u < s;
                u++
              ) {
                var c,
                  d,
                  m = r.getdents[u];
                if (m === ".") ((c = r.node.id), (d = 4));
                else if (m === "..") {
                  var p = qt.lookupPath(r.path, { parent: !0 });
                  ((c = p.node.id), (d = 4));
                } else {
                  var _;
                  try {
                    _ = qt.lookupNode(r.node, m);
                  } catch (e) {
                    if ((e == null ? void 0 : e.errno) === 28) continue;
                    throw e;
                  }
                  ((c = _.id),
                    (d = qt.isChrdev(_.mode)
                      ? 2
                      : qt.isDir(_.mode)
                        ? 4
                        : qt.isLink(_.mode)
                          ? 10
                          : 8));
                }
                (M(c),
                  ((j(), ie)[(t + a) >> 3] = BigInt(c)),
                  ((j(), ie)[(t + a + 8) >> 3] = BigInt((u + 1) * o)),
                  ((j(), ee)[(t + a + 16) >> 1] = 280),
                  ((j(), J)[t + a + 18] = d),
                  Qt(m, t + a + 19, 256),
                  (a += o));
              }
              return (qt.llseek(r, u * o, 0), a);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Jt(e, t, n) {
            if (b) return Ue(8, 0, 1, e, t, n);
            Ut.varargs = n;
            try {
              var r = Ut.getStreamFromFD(e);
              switch (t) {
                case 21509:
                  return r.tty ? 0 : -59;
                case 21505: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tcgets) {
                    var o = r.tty.ops.ioctl_tcgets(r),
                      a = pt();
                    (((j(), ne)[a >> 2] = o.c_iflag || 0),
                      ((j(), ne)[(a + 4) >> 2] = o.c_oflag || 0),
                      ((j(), ne)[(a + 8) >> 2] = o.c_cflag || 0),
                      ((j(), ne)[(a + 12) >> 2] = o.c_lflag || 0));
                    for (var i = 0; i < 32; i++)
                      (j(), J)[a + i + 17] = o.c_cc[i] || 0;
                    return 0;
                  }
                  return 0;
                }
                case 21510:
                case 21511:
                case 21512:
                  return r.tty ? 0 : -59;
                case 21506:
                case 21507:
                case 21508: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tcsets) {
                    for (
                      var a = pt(),
                        l = (j(), ne)[a >> 2],
                        s = (j(), ne)[(a + 4) >> 2],
                        u = (j(), ne)[(a + 8) >> 2],
                        c = (j(), ne)[(a + 12) >> 2],
                        d = [],
                        i = 0;
                      i < 32;
                      i++
                    )
                      d.push((j(), J)[a + i + 17]);
                    return r.tty.ops.ioctl_tcsets(r.tty, t, {
                      c_iflag: l,
                      c_oflag: s,
                      c_cflag: u,
                      c_lflag: c,
                      c_cc: d,
                    });
                  }
                  return 0;
                }
                case 21519: {
                  if (!r.tty) return -59;
                  var a = pt();
                  return (((j(), ne)[a >> 2] = 0), 0);
                }
                case 21520:
                  return r.tty ? -28 : -59;
                case 21537:
                case 21531: {
                  var a = pt();
                  return qt.ioctl(r, t, a);
                }
                case 21523: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tiocgwinsz) {
                    var m = r.tty.ops.ioctl_tiocgwinsz(r.tty),
                      a = pt();
                    (((j(), ee)[a >> 1] = m[0]),
                      ((j(), ee)[(a + 2) >> 1] = m[1]));
                  }
                  return 0;
                }
                case 21524:
                  return r.tty ? 0 : -59;
                case 21515:
                  return r.tty ? 0 : -59;
                default:
                  return -28;
              }
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Zt(e, t) {
            if (b) return Ue(9, 0, 1, e, t);
            try {
              return ((e = Ut.getStr(e)), Ut.writeStat(t, qt.lstat(e)));
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function en(e, t, n) {
            if (b) return Ue(10, 0, 1, e, t, n);
            try {
              return (
                (t = Ut.getStr(t)),
                (t = Ut.calculateAt(e, t)),
                qt.mkdir(t, n, 0),
                0
              );
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function tn(e, t, n, r) {
            if (b) return Ue(11, 0, 1, e, t, n, r);
            try {
              t = Ut.getStr(t);
              var o = r & 256,
                a = r & 4096;
              return (
                (r = r & -6401),
                M(!r, "unknown flags in __syscall_newfstatat: " + r),
                (t = Ut.calculateAt(e, t, a)),
                Ut.writeStat(n, o ? qt.lstat(t) : qt.stat(t))
              );
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function nn(e, t, n, r) {
            if (b) return Ue(12, 0, 1, e, t, n, r);
            Ut.varargs = r;
            try {
              ((t = Ut.getStr(t)), (t = Ut.calculateAt(e, t)));
              var o = r ? mt() : 0;
              return qt.open(t, n, o).fd;
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function rn(e) {
            if (b) return Ue(13, 0, 1, e);
            try {
              return ((e = Ut.getStr(e)), qt.rmdir(e), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function on(e, t) {
            if (b) return Ue(14, 0, 1, e, t);
            try {
              return ((e = Ut.getStr(e)), Ut.writeStat(t, qt.stat(e)));
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function an(e, t, n) {
            if (b) return Ue(15, 0, 1, e, t, n);
            try {
              if (((t = Ut.getStr(t)), (t = Ut.calculateAt(e, t)), !n))
                qt.unlink(t);
              else if (n === 512) qt.rmdir(t);
              else return -28;
              return 0;
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var ln = function () {
              return Ni;
            },
            sn = function (t) {
              var e = t.getArg(ln(), 0);
              return xi(e);
            },
            un = function (t) {
              var e = Be(),
                n = qe(4),
                r = qe(4);
              $i(t, n, r);
              var o = (j(), re)[n >> 2],
                a = (j(), re)[r >> 2],
                i = it(o);
              ti(o);
              var l;
              return (a && ((l = it(a)), ti(a)), We(e), [i, l]);
            },
            cn = function (t) {
              var e = sn(t);
              return un(e);
            },
            dn = function (t) {
              var e = new WebAssembly.Exception(ln(), [t], { traceStack: !0 });
              throw ((e.message = cn(e)), e);
            },
            mn = function () {
              return _e("native code called abort()");
            },
            pn = function (t) {
              for (var e = ""; ; ) {
                var n = (j(), Z)[t++];
                if (!n) return e;
                e += String.fromCharCode(n);
              }
            },
            _n = {},
            fn = {},
            gn = {},
            hn = (function (e) {
              function t(t) {
                var n;
                return (
                  (n = e.call(this, t) || this),
                  (n.name = "BindingError"),
                  n
                );
              }
              return (babelHelpers.inheritsLoose(t, e), t);
            })(babelHelpers.wrapNativeSuper(Error)),
            yn = function (t) {
              throw new hn(t);
            };
          function Cn(e, t, n) {
            n === void 0 && (n = {});
            var r = t.name;
            if (
              (e ||
                yn(
                  'type "' +
                    r +
                    '" must have a positive integer typeid pointer',
                ),
              Object.prototype.hasOwnProperty.call(fn, e))
            ) {
              if (n.ignoreDuplicateRegistrations) return;
              yn("Cannot register type '" + r + "' twice");
            }
            if (
              ((fn[e] = t),
              delete gn[e],
              Object.prototype.hasOwnProperty.call(_n, e))
            ) {
              var o = _n[e];
              (delete _n[e],
                o.forEach(function (e) {
                  return e();
                }));
            }
          }
          function bn(e, t, n) {
            return (n === void 0 && (n = {}), Cn(e, t, n));
          }
          var vn = function (t, n, r) {
              switch (n) {
                case 1:
                  return r
                    ? function (e) {
                        return (j(), J)[e];
                      }
                    : function (e) {
                        return (j(), Z)[e];
                      };
                case 2:
                  return r
                    ? function (e) {
                        return (j(), ee)[e >> 1];
                      }
                    : function (e) {
                        return (j(), te)[e >> 1];
                      };
                case 4:
                  return r
                    ? function (e) {
                        return (j(), ne)[e >> 2];
                      }
                    : function (e) {
                        return (j(), re)[e >> 2];
                      };
                case 8:
                  return r
                    ? function (e) {
                        return (j(), ie)[e >> 3];
                      }
                    : function (e) {
                        return (j(), le)[e >> 3];
                      };
                default:
                  throw new TypeError(
                    "invalid integer width (" + n + "): " + t,
                  );
              }
            },
            Sn = function (t) {
              if (t === null) return "null";
              var e = typeof t;
              return e === "object" || e === "array" || e === "function"
                ? t.toString()
                : "" + t;
            },
            Rn = function (t, n, r, o) {
              if (n < r || n > o)
                throw new TypeError(
                  'Passing a number "' +
                    Sn(n) +
                    '" from JS side to C/C++ side to an argument of type "' +
                    t +
                    '", which is outside the valid range [' +
                    r +
                    ", " +
                    o +
                    "]!",
                );
            },
            Ln = function (t, n, r, o, a) {
              n = pn(n);
              var e = o === BigInt(0),
                i = function (t) {
                  return t;
                };
              if (e) {
                var l = r * 8;
                ((i = function (t) {
                  return BigInt.asUintN(l, t);
                }),
                  (a = i(a)));
              }
              bn(t, {
                name: n,
                fromWireType: i,
                toWireType: function (t, r) {
                  if (typeof r == "number") r = BigInt(r);
                  else if (typeof r != "bigint")
                    throw new TypeError(
                      'Cannot convert "' + Sn(r) + '" to ' + m.name,
                    );
                  return (Rn(n, r, o, a), r);
                },
                readValueFromPointer: vn(n, r, !e),
                destructorFunction: null,
              });
            },
            En = function (t, n, r, o) {
              ((n = pn(n)),
                bn(t, {
                  name: n,
                  fromWireType: function (t) {
                    return !!t;
                  },
                  toWireType: function (t, n) {
                    return n ? r : o;
                  },
                  readValueFromPointer: function (t) {
                    return this.fromWireType((j(), Z)[t]);
                  },
                  destructorFunction: null,
                  jsType: "boolean",
                }));
            },
            kn = function (t) {
              return {
                count: t.count,
                deleteScheduled: t.deleteScheduled,
                preservePointerOnDelete: t.preservePointerOnDelete,
                ptr: t.ptr,
                ptrType: t.ptrType,
                smartPtr: t.smartPtr,
                smartPtrType: t.smartPtrType,
              };
            },
            In = function (t) {
              function e(e) {
                return e.$$.ptrType.registeredClass.name;
              }
              yn(e(t) + " instance already deleted");
            },
            Tn = !1,
            Dn = function (t) {},
            xn = function (t) {
              t.smartPtr
                ? t.smartPtrType.rawDestructor(t.smartPtr)
                : t.ptrType.registeredClass.rawDestructor(t.ptr);
            },
            $n = function (t) {
              t.count.value -= 1;
              var e = t.count.value === 0;
              e && xn(t);
            },
            Pn = function (t, n, r) {
              if (n === r) return t;
              if (r.baseClass === void 0) return null;
              var e = Pn(t, n, r.baseClass);
              return e === null ? null : r.downcast(e);
            },
            Nn = {},
            Mn = {},
            wn = function (t, n) {
              for (
                n === void 0 && yn("ptr should not be undefined");
                t.baseClass;
              )
                ((n = t.upcast(n)), (t = t.baseClass));
              return n;
            },
            An = function (t, n) {
              return ((n = wn(t, n)), Mn[n]);
            },
            Fn = (function (e) {
              function t(t) {
                var n;
                return (
                  (n = e.call(this, t) || this),
                  (n.name = "InternalError"),
                  n
                );
              }
              return (babelHelpers.inheritsLoose(t, e), t);
            })(babelHelpers.wrapNativeSuper(Error)),
            On = function (t) {
              throw new Fn(t);
            },
            Bn = function (t, n) {
              (!n.ptrType || !n.ptr) &&
                On("makeClassHandle requires ptr and ptrType");
              var e = !!n.smartPtrType,
                r = !!n.smartPtr;
              return (
                e !== r &&
                  On("Both smartPtrType and smartPtr must be specified"),
                (n.count = { value: 1 }),
                qn(Object.create(t, { $$: { value: n, writable: !0 } }))
              );
            };
          function Wn(e) {
            var t = this.getPointee(e);
            if (!t) return (this.destructor(e), null);
            var n = An(this.registeredClass, t);
            if (n !== void 0) {
              if (n.$$.count.value === 0)
                return ((n.$$.ptr = t), (n.$$.smartPtr = e), n.clone());
              var r = n.clone();
              return (this.destructor(e), r);
            }
            function o() {
              return this.isSmartPointer
                ? Bn(this.registeredClass.instancePrototype, {
                    ptrType: this.pointeeType,
                    ptr: t,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : Bn(this.registeredClass.instancePrototype, {
                    ptrType: this,
                    ptr: e,
                  });
            }
            var a = this.registeredClass.getActualType(t),
              i = Nn[a];
            if (!i) return o.call(this);
            var l;
            this.isConst ? (l = i.constPointerType) : (l = i.pointerType);
            var s = Pn(t, this.registeredClass, l.registeredClass);
            return s === null
              ? o.call(this)
              : this.isSmartPointer
                ? Bn(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : Bn(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                  });
          }
          var qn = function (t) {
              return globalThis.FinalizationRegistry
                ? ((Tn = new FinalizationRegistry(function (e) {
                    (e.leakWarning, $n(e.$$));
                  })),
                  (qn = function (t) {
                    var e = t.$$,
                      n = !!e.smartPtr;
                    if (n) {
                      var r = { $$: e },
                        o = e.ptrType.registeredClass,
                        a = new Error(
                          "Embind found a leaked C++ instance " +
                            o.name +
                            " <" +
                            je(e.ptr) +
                            `>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`,
                        );
                      ("captureStackTrace" in Error &&
                        Error.captureStackTrace(a, Wn),
                        (r.leakWarning = a.stack.replace(/^Error: /, "")),
                        Tn.register(t, r, t));
                    }
                    return t;
                  }),
                  (Dn = function (t) {
                    return Tn.unregister(t);
                  }),
                  qn(t))
                : ((qn = function (t) {
                    return t;
                  }),
                  t);
            },
            Un = [],
            Vn = function () {
              for (; Un.length; ) {
                var e = Un.pop();
                ((e.$$.deleteScheduled = !1), e.delete());
              }
            },
            Hn,
            Gn = function () {
              var e = zn.prototype;
              Object.assign(e, {
                isAliasOf: function (t) {
                  if (!(this instanceof zn) || !(t instanceof zn)) return !1;
                  var e = this.$$.ptrType.registeredClass,
                    n = this.$$.ptr;
                  t.$$ = t.$$;
                  for (
                    var r = t.$$.ptrType.registeredClass, o = t.$$.ptr;
                    e.baseClass;
                  )
                    ((n = e.upcast(n)), (e = e.baseClass));
                  for (; r.baseClass; ) ((o = r.upcast(o)), (r = r.baseClass));
                  return e === r && n === o;
                },
                clone: function () {
                  if (
                    (this.$$.ptr || In(this), this.$$.preservePointerOnDelete)
                  )
                    return ((this.$$.count.value += 1), this);
                  var e = qn(
                    Object.create(Object.getPrototypeOf(this), {
                      $$: { value: kn(this.$$) },
                    }),
                  );
                  return (
                    (e.$$.count.value += 1),
                    (e.$$.deleteScheduled = !1),
                    e
                  );
                },
                delete: function () {
                  (this.$$.ptr || In(this),
                    this.$$.deleteScheduled &&
                      !this.$$.preservePointerOnDelete &&
                      yn("Object already scheduled for deletion"),
                    Dn(this),
                    $n(this.$$),
                    this.$$.preservePointerOnDelete ||
                      ((this.$$.smartPtr = void 0), (this.$$.ptr = void 0)));
                },
                isDeleted: function () {
                  return !this.$$.ptr;
                },
                deleteLater: function () {
                  return (
                    this.$$.ptr || In(this),
                    this.$$.deleteScheduled &&
                      !this.$$.preservePointerOnDelete &&
                      yn("Object already scheduled for deletion"),
                    Un.push(this),
                    Un.length === 1 && Hn && Hn(Vn),
                    (this.$$.deleteScheduled = !0),
                    this
                  );
                },
              });
              var t =
                typeof Symbol == "function" ? Symbol.dispose : "@@dispose";
              t && (e[t] = e.delete);
            };
          function zn() {}
          var jn = function (t, n) {
              return Object.defineProperty(n, "name", { value: t });
            },
            Kn = function (t, n, r) {
              if (t[n].overloadTable === void 0) {
                var e = t[n];
                ((t[n] = function () {
                  for (
                    var e = arguments.length, o = new Array(e), a = 0;
                    a < e;
                    a++
                  )
                    o[a] = arguments[a];
                  return (
                    Object.prototype.hasOwnProperty.call(
                      t[n].overloadTable,
                      o.length,
                    ) ||
                      yn(
                        "Function '" +
                          r +
                          "' called with an invalid number of arguments (" +
                          o.length +
                          ") - expects one of (" +
                          t[n].overloadTable +
                          ")!",
                      ),
                    t[n].overloadTable[o.length].apply(this, o)
                  );
                }),
                  (t[n].overloadTable = []),
                  (t[n].overloadTable[e.argCount] = e));
              }
            },
            Qn = function (t, n, r) {
              Object.prototype.hasOwnProperty.call(f, t)
                ? ((r === void 0 ||
                    (f[t].overloadTable !== void 0 &&
                      f[t].overloadTable[r] !== void 0)) &&
                    yn("Cannot register public name '" + t + "' twice"),
                  Kn(f, t, t),
                  Object.prototype.hasOwnProperty.call(f[t].overloadTable, r) &&
                    yn(
                      "Cannot register multiple overloads of a function with the same number of arguments (" +
                        r +
                        ")!",
                    ),
                  (f[t].overloadTable[r] = n))
                : ((f[t] = n), (f[t].argCount = r));
            },
            Xn = 48,
            Yn = 57,
            Jn = function (t) {
              (M(typeof t == "string"), (t = t.replace(/[^a-zA-Z0-9_]/g, "$")));
              var e = t.charCodeAt(0);
              return e >= Xn && e <= Yn ? "_" + t : t;
            };
          function Zn(e, t, n, r, o, a, i, l) {
            ((this.name = e),
              (this.constructor = t),
              (this.instancePrototype = n),
              (this.rawDestructor = r),
              (this.baseClass = o),
              (this.getActualType = a),
              (this.upcast = i),
              (this.downcast = l),
              (this.pureVirtualFunctions = []));
          }
          var er = function (t, n, r) {
            for (; n !== r; )
              (n.upcast ||
                yn(
                  "Expected null or instance of " +
                    r.name +
                    ", got an instance of " +
                    n.name,
                ),
                (t = n.upcast(t)),
                (n = n.baseClass));
            return t;
          };
          function tr(e, t) {
            if (t === null)
              return (
                this.isReference && yn("null is not a valid " + this.name),
                0
              );
            (t.$$ || yn('Cannot pass "' + Sn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                yn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = er(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function nr(e, t) {
            var n;
            if (t === null)
              return (
                this.isReference && yn("null is not a valid " + this.name),
                this.isSmartPointer
                  ? ((n = this.rawConstructor()),
                    e !== null && e.push(this.rawDestructor, n),
                    n)
                  : 0
              );
            ((!t || !t.$$) &&
              yn('Cannot pass "' + Sn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                yn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              !this.isConst &&
                t.$$.ptrType.isConst &&
                yn(
                  "Cannot convert argument of type " +
                    (t.$$.smartPtrType
                      ? t.$$.smartPtrType.name
                      : t.$$.ptrType.name) +
                    " to parameter type " +
                    this.name,
                ));
            var r = t.$$.ptrType.registeredClass;
            if (
              ((n = er(t.$$.ptr, r, this.registeredClass)), this.isSmartPointer)
            )
              switch (
                (t.$$.smartPtr === void 0 &&
                  yn("Passing raw pointer to smart pointer is illegal"),
                this.sharingPolicy)
              ) {
                case 0:
                  t.$$.smartPtrType === this
                    ? (n = t.$$.smartPtr)
                    : yn(
                        "Cannot convert argument of type " +
                          (t.$$.smartPtrType
                            ? t.$$.smartPtrType.name
                            : t.$$.ptrType.name) +
                          " to parameter type " +
                          this.name,
                      );
                  break;
                case 1:
                  n = t.$$.smartPtr;
                  break;
                case 2:
                  if (t.$$.smartPtrType === this) n = t.$$.smartPtr;
                  else {
                    var o = t.clone();
                    ((n = this.rawShare(
                      n,
                      kr.toHandle(function () {
                        return o.delete();
                      }),
                    )),
                      e !== null && e.push(this.rawDestructor, n));
                  }
                  break;
                default:
                  yn("Unsupporting sharing policy");
              }
            return n;
          }
          function rr(e, t) {
            if (t === null)
              return (
                this.isReference && yn("null is not a valid " + this.name),
                0
              );
            (t.$$ || yn('Cannot pass "' + Sn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                yn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              t.$$.ptrType.isConst &&
                yn(
                  "Cannot convert argument of type " +
                    t.$$.ptrType.name +
                    " to parameter type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = er(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function or(e) {
            return this.fromWireType((j(), re)[e >> 2]);
          }
          var ar = function () {
            Object.assign(ir.prototype, {
              getPointee: function (t) {
                return (this.rawGetPointee && (t = this.rawGetPointee(t)), t);
              },
              destructor: function (t) {
                var e;
                (e = this.rawDestructor) == null || e.call(this, t);
              },
              readValueFromPointer: or,
              fromWireType: Wn,
            });
          };
          function ir(e, t, n, r, o, a, i, l, s, u, c) {
            ((this.name = e),
              (this.registeredClass = t),
              (this.isReference = n),
              (this.isConst = r),
              (this.isSmartPointer = o),
              (this.pointeeType = a),
              (this.sharingPolicy = i),
              (this.rawGetPointee = l),
              (this.rawConstructor = s),
              (this.rawShare = u),
              (this.rawDestructor = c),
              !o && t.baseClass === void 0
                ? r
                  ? ((this.toWireType = tr), (this.destructorFunction = null))
                  : ((this.toWireType = rr), (this.destructorFunction = null))
                : (this.toWireType = nr));
          }
          var lr = function (t, n, r) {
              (Object.prototype.hasOwnProperty.call(f, t) ||
                On("Replacing nonexistent public symbol"),
                f[t].overloadTable !== void 0 && r !== void 0
                  ? (f[t].overloadTable[r] = n)
                  : ((f[t] = n), (f[t].argCount = r)));
            },
            sr = function (t, n, r) {
              (r === void 0 && (r = !1),
                M(!r, "Async bindings are only supported with JSPI."),
                (t = pn(t)));
              function e() {
                var e = Je(n);
                return e;
              }
              var o = e();
              return (
                typeof o != "function" &&
                  yn("unknown function pointer with signature " + t + ": " + n),
                o
              );
            },
            ur = (function (e) {
              function t() {
                return e.apply(this, arguments) || this;
              }
              return (babelHelpers.inheritsLoose(t, e), t);
            })(babelHelpers.wrapNativeSuper(Error)),
            cr = function (t) {
              var e = Ya(t),
                n = pn(e);
              return (ti(e), n);
            },
            dr = function (t, n) {
              var e = [],
                r = {};
              function o(t) {
                if (!r[t] && !fn[t]) {
                  if (gn[t]) {
                    gn[t].forEach(o);
                    return;
                  }
                  (e.push(t), (r[t] = !0));
                }
              }
              throw (n.forEach(o), new ur(t + ": " + e.map(cr).join([", "])));
            },
            mr = function (t, n, r) {
              t.forEach(function (e) {
                return (gn[e] = n);
              });
              function e(e) {
                var n = r(e);
                n.length !== t.length && On("Mismatched type converter count");
                for (var o = 0; o < t.length; ++o) bn(t[o], n[o]);
              }
              var o = new Array(n.length),
                a = [],
                i = 0,
                l = function () {
                  var t = s[0],
                    n = s[1];
                  Object.prototype.hasOwnProperty.call(fn, n)
                    ? (o[t] = fn[n])
                    : (a.push(n),
                      Object.prototype.hasOwnProperty.call(_n, n) ||
                        (_n[n] = []),
                      _n[n].push(function () {
                        ((o[t] = fn[n]), ++i, i === a.length && e(o));
                      }));
                };
              for (var s of n.entries()) l();
              a.length === 0 && e(o);
            },
            pr = function (t, n, r, o, a, i, l, s, u, c, d, m, p) {
              ((d = pn(d)),
                (i = sr(a, i)),
                s && (s = sr(l, s)),
                c && (c = sr(u, c)),
                (p = sr(m, p)));
              var e = Jn(d);
              (Qn(e, function () {
                dr("Cannot construct " + d + " due to unbound types", [o]);
              }),
                mr([t, n, r], o ? [o] : [], function (n) {
                  n = n[0];
                  var r, a;
                  o
                    ? ((r = n.registeredClass), (a = r.instancePrototype))
                    : (a = zn.prototype);
                  var l = jn(d, function () {
                      if (Object.getPrototypeOf(this) !== u)
                        throw new hn("Use 'new' to construct " + d);
                      if (m.constructor_body === void 0)
                        throw new hn(d + " has no accessible constructor");
                      for (
                        var e = arguments.length, t = new Array(e), n = 0;
                        n < e;
                        n++
                      )
                        t[n] = arguments[n];
                      var r = m.constructor_body[t.length];
                      if (r === void 0)
                        throw new hn(
                          "Tried to invoke ctor of " +
                            d +
                            " with invalid number of parameters (" +
                            t.length +
                            ") - expected (" +
                            Object.keys(m.constructor_body).toString() +
                            ") parameters instead!",
                        );
                      return r.apply(this, t);
                    }),
                    u = Object.create(a, { constructor: { value: l } });
                  l.prototype = u;
                  var m = new Zn(d, l, u, p, r, i, s, c);
                  if (m.baseClass) {
                    var _, f;
                    ((f = (_ = m.baseClass).__derivedClasses) != null ||
                      (_.__derivedClasses = []),
                      m.baseClass.__derivedClasses.push(m));
                  }
                  var g = new ir(d, m, !0, !1, !1),
                    h = new ir(d + "*", m, !1, !1, !1),
                    y = new ir(d + " const*", m, !1, !0, !1);
                  return (
                    (Nn[t] = { pointerType: h, constPointerType: y }),
                    lr(e, l),
                    [g, h, y]
                  );
                }));
            },
            _r = function (t, n) {
              for (var e = [], r = 0; r < t; r++)
                e.push((j(), re)[(n + r * 4) >> 2]);
              return e;
            },
            fr = function (t) {
              for (; t.length; ) {
                var e = t.pop(),
                  n = t.pop();
                n(e);
              }
            };
          function gr(e) {
            for (var t = 1; t < e.length; ++t)
              if (e[t] !== null && e[t].destructorFunction === void 0)
                return !0;
            return !1;
          }
          function hr(e) {
            for (
              var t = e.length - 2, n = e.length - 1;
              n >= 2 && e[n].optional;
              --n
            )
              t--;
            return t;
          }
          function yr(e, t, n, r, o) {
            if (e < t || e > n) {
              var a = t == n ? t : t + " to " + n;
              o(
                "function " +
                  r +
                  " called with " +
                  e +
                  " arguments, expected " +
                  a,
              );
            }
          }
          function Cr(e, t, n, r, o, a) {
            var i = t.length;
            (i < 2 &&
              yn(
                "argTypes array size mismatch! Must at least get return value and 'this' types!",
              ),
              M(!a, "Async bindings are only supported with JSPI."));
            var l = t[1] !== null && n !== null,
              s = gr(t),
              u = !t[0].isVoid,
              c = i - 2,
              d = hr(t),
              m = new Array(c),
              p = [],
              _ = [],
              f = function () {
                (yr(arguments.length, d, c, e, yn), (_.length = 0));
                var n;
                ((p.length = l ? 2 : 1),
                  (p[0] = o),
                  l && ((n = t[1].toWireType(_, this)), (p[1] = n)));
                for (var a = 0; a < c; ++a)
                  ((m[a] = t[a + 2].toWireType(
                    _,
                    a < 0 || arguments.length <= a ? void 0 : arguments[a],
                  )),
                    p.push(m[a]));
                var i = r.apply(void 0, p);
                function f(e) {
                  if (s) fr(_);
                  else
                    for (var r = l ? 1 : 2; r < t.length; r++) {
                      var o = r === 1 ? n : m[r - 2];
                      t[r].destructorFunction !== null &&
                        t[r].destructorFunction(o);
                    }
                  if (u) return t[0].fromWireType(e);
                }
                return f(i);
              };
            return jn(e, f);
          }
          var br = function (t, n, r, o, a, i) {
              M(n > 0);
              var e = _r(n, r);
              ((a = sr(o, a)),
                mr([], [t], function (t) {
                  t = t[0];
                  var r = "constructor " + t.name;
                  if (
                    (t.registeredClass.constructor_body === void 0 &&
                      (t.registeredClass.constructor_body = []),
                    t.registeredClass.constructor_body[n - 1] !== void 0)
                  )
                    throw new hn(
                      "Cannot register multiple constructors with identical number of parameters (" +
                        (n - 1) +
                        ") for class '" +
                        t.name +
                        "'! Overload resolution is currently only performed using the parameter count, not actual type info!",
                    );
                  return (
                    (t.registeredClass.constructor_body[n - 1] = function () {
                      dr(
                        "Cannot construct " + t.name + " due to unbound types",
                        e,
                      );
                    }),
                    mr([], e, function (e) {
                      return (
                        e.splice(1, 0, null),
                        (t.registeredClass.constructor_body[n - 1] = Cr(
                          r,
                          e,
                          null,
                          a,
                          i,
                        )),
                        []
                      );
                    }),
                    []
                  );
                }));
            },
            vr = function (t) {
              t = t.trim();
              var e = t.indexOf("(");
              return e === -1
                ? t
                : (M(
                    t.endsWith(")"),
                    "Parentheses for argument names should match.",
                  ),
                  t.slice(0, e));
            },
            Sr = function (t, n, r, o, a, i, l, s, u, c) {
              var e = _r(r, o);
              ((n = pn(n)),
                (n = vr(n)),
                (i = sr(a, i, u)),
                mr([], [t], function (t) {
                  t = t[0];
                  var o = t.name + "." + n;
                  (n.startsWith("@@") && (n = Symbol[n.substring(2)]),
                    s && t.registeredClass.pureVirtualFunctions.push(n));
                  function a() {
                    dr("Cannot call " + o + " due to unbound types", e);
                  }
                  var c = t.registeredClass.instancePrototype,
                    d = c[n];
                  return (
                    d === void 0 ||
                    (d.overloadTable === void 0 &&
                      d.className !== t.name &&
                      d.argCount === r - 2)
                      ? ((a.argCount = r - 2),
                        (a.className = t.name),
                        (c[n] = a))
                      : (Kn(c, n, o), (c[n].overloadTable[r - 2] = a)),
                    mr([], e, function (e) {
                      var a = Cr(o, e, t, i, l, u);
                      return (
                        c[n].overloadTable === void 0
                          ? ((a.argCount = r - 2), (c[n] = a))
                          : (c[n].overloadTable[r - 2] = a),
                        []
                      );
                    }),
                    []
                  );
                }));
            },
            Rr = [],
            Lr = [0, 1, , 1, null, 1, !0, 1, !1, 1],
            Er = function (t) {
              t > 9 &&
                --Lr[t + 1] === 0 &&
                (M(Lr[t] !== void 0, "Decref for unallocated handle."),
                (Lr[t] = void 0),
                Rr.push(t));
            },
            kr = {
              toValue: function (t) {
                return (
                  t || yn("Cannot use deleted val. handle = " + t),
                  M(
                    t === 2 || (Lr[t] !== void 0 && t % 2 === 0),
                    "invalid handle: " + t,
                  ),
                  Lr[t]
                );
              },
              toHandle: function (t) {
                switch (t) {
                  case void 0:
                    return 2;
                  case null:
                    return 4;
                  case !0:
                    return 6;
                  case !1:
                    return 8;
                  default: {
                    var e = Rr.pop() || Lr.length;
                    return ((Lr[e] = t), (Lr[e + 1] = 1), e);
                  }
                }
              },
            },
            Ir = {
              name: "emscripten::val",
              fromWireType: function (t) {
                var e = kr.toValue(t);
                return (Er(t), e);
              },
              toWireType: function (t, n) {
                return kr.toHandle(n);
              },
              readValueFromPointer: or,
              destructorFunction: null,
            },
            Tr = function (t) {
              return bn(t, Ir);
            },
            Dr = function (t, n) {
              switch (n) {
                case 4:
                  return function (e) {
                    return this.fromWireType((j(), oe)[e >> 2]);
                  };
                case 8:
                  return function (e) {
                    return this.fromWireType((j(), ae)[e >> 3]);
                  };
                default:
                  throw new TypeError("invalid float width (" + n + "): " + t);
              }
            },
            xr = function (t, n, r) {
              ((n = pn(n)),
                bn(t, {
                  name: n,
                  fromWireType: function (t) {
                    return t;
                  },
                  toWireType: function (t, n) {
                    if (typeof n != "number" && typeof n != "boolean")
                      throw new TypeError(
                        "Cannot convert " + Sn(n) + " to " + m.name,
                      );
                    return n;
                  },
                  readValueFromPointer: Dr(n, r),
                  destructorFunction: null,
                  jsType: "number",
                }));
            },
            $r = function (t, n, r, o, a, i, l, s) {
              var e = _r(n, r);
              ((t = pn(t)),
                (t = vr(t)),
                (a = sr(o, a, l)),
                Qn(
                  t,
                  function () {
                    dr("Cannot call " + t + " due to unbound types", e);
                  },
                  n - 1,
                ),
                mr([], e, function (e) {
                  var r = [e[0], null].concat(e.slice(1));
                  return (
                    lr(t, Cr(t, r, null, a, i, l), n - 1),
                    f.__WA_INVOKER_FUNCS == null &&
                      (f.__WA_INVOKER_FUNCS = new Map()),
                    f.__WA_INVOKER_FUNCS.set(t, {
                      argTypes: e.slice(1),
                      returnType: e[0],
                    }),
                    []
                  );
                }));
            },
            Pr = function (t, n, r, o, a) {
              n = pn(n);
              var e = o === 0,
                i = function (t) {
                  return t;
                };
              if (e) {
                var l = 32 - 8 * r;
                ((i = function (t) {
                  return (t << l) >>> l;
                }),
                  (a = i(a)));
              }
              bn(t, {
                name: n,
                fromWireType: i,
                toWireType: function (t, r) {
                  if (typeof r != "number" && typeof r != "boolean")
                    throw new TypeError(
                      'Cannot convert "' + Sn(r) + '" to ' + n,
                    );
                  return (Rn(n, r, o, a), r);
                },
                readValueFromPointer: vn(n, r, o !== 0),
                destructorFunction: null,
                jsType: "number",
              });
            },
            Nr = function (t, n, r) {
              var e = [
                  Int8Array,
                  Uint8Array,
                  Int16Array,
                  Uint16Array,
                  Int32Array,
                  Uint32Array,
                  Float32Array,
                  Float64Array,
                  BigInt64Array,
                  BigUint64Array,
                ],
                o = e[n];
              function a(e) {
                var t = (j(), re)[e >> 2],
                  n = (j(), re)[(e + 4) >> 2];
                return new o((j(), J).buffer, n, t);
              }
              ((r = pn(r)),
                bn(
                  t,
                  { name: r, fromWireType: a, readValueFromPointer: a },
                  { ignoreDuplicateRegistrations: !0 },
                ));
            },
            Mr = Object.assign({ optional: !0 }, Ir),
            wr = function (t, n) {
              bn(t, Mr);
            },
            Ar = function (t, n) {
              n = pn(n);
              var e = !0;
              bn(t, {
                name: n,
                fromWireType: function (t) {
                  var e = (j(), re)[t >> 2],
                    n = t + 4,
                    r;
                  return ((r = it(n, e, !0)), ti(t), r);
                },
                toWireType: function (n, r) {
                  r instanceof ArrayBuffer && (r = new Uint8Array(r));
                  var t,
                    o = typeof r == "string";
                  (o ||
                    (ArrayBuffer.isView(r) && r.BYTES_PER_ELEMENT == 1) ||
                    yn("Cannot pass non-string to std::string"),
                    e && o ? (t = bt(r)) : (t = r.length));
                  var a = ni(4 + t + 1),
                    i = a + 4;
                  return (
                    ((j(), re)[a >> 2] = t),
                    o ? Qt(r, i, t + 1) : (j(), Z).set(r, i),
                    n !== null && n.push(ti, a),
                    a
                  );
                },
                readValueFromPointer: or,
                destructorFunction: function (t) {
                  ti(t);
                },
                jsType: "string",
              });
            },
            Fr = new TextDecoder("utf-16le"),
            Or = function (t, n, r) {
              M(
                t % 2 == 0,
                "Pointer passed to UTF16ToString must be aligned to two bytes!",
              );
              var e = t >> 1,
                o = at((j(), te), e, n / 2, r);
              return Fr.decode((j(), te).slice(e, o));
            },
            Br = function (t, n, r) {
              if (
                (M(
                  n % 2 == 0,
                  "Pointer passed to stringToUTF16 must be aligned to two bytes!",
                ),
                M(
                  typeof r == "number",
                  "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
                ),
                r != null || (r = 2147483647),
                r < 2)
              )
                return 0;
              r -= 2;
              for (
                var e = n, o = r < t.length * 2 ? r / 2 : t.length, a = 0;
                a < o;
                ++a
              ) {
                var i = t.charCodeAt(a);
                (((j(), ee)[n >> 1] = i), (n += 2));
              }
              return (((j(), ee)[n >> 1] = 0), n - e);
            },
            Wr = function (t) {
              return t.length * 2;
            },
            qr = function (t, n, r) {
              M(
                t % 4 == 0,
                "Pointer passed to UTF32ToString must be aligned to four bytes!",
              );
              for (var e = "", o = t >> 2, a = 0; !(a >= n / 4); a++) {
                var i = (j(), re)[o + a];
                if (!i && !r) break;
                e += String.fromCodePoint(i);
              }
              return e;
            },
            Ur = function (t, n, r) {
              if (
                (M(
                  n % 4 == 0,
                  "Pointer passed to stringToUTF32 must be aligned to four bytes!",
                ),
                M(
                  typeof r == "number",
                  "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
                ),
                r != null || (r = 2147483647),
                r < 4)
              )
                return 0;
              for (var e = n, o = e + r - 4, a = 0; a < t.length; ++a) {
                var i = t.codePointAt(a);
                if (
                  (i > 65535 && a++,
                  ((j(), ne)[n >> 2] = i),
                  (n += 4),
                  n + 4 > o)
                )
                  break;
              }
              return (((j(), ne)[n >> 2] = 0), n - e);
            },
            Vr = function (t) {
              for (var e = 0, n = 0; n < t.length; ++n) {
                var r = t.codePointAt(n);
                (r > 65535 && n++, (e += 4));
              }
              return e;
            },
            Hr = function (t, n, r) {
              r = pn(r);
              var e, o, a;
              (n === 2
                ? ((e = Or), (o = Br), (a = Wr))
                : (M(
                    n === 4,
                    "only 2-byte and 4-byte strings are currently supported",
                  ),
                  (e = qr),
                  (o = Ur),
                  (a = Vr)),
                bn(t, {
                  name: r,
                  fromWireType: function (r) {
                    var t = (j(), re)[r >> 2],
                      o = e(r + 4, t * n, !0);
                    return (ti(r), o);
                  },
                  toWireType: function (t, i) {
                    typeof i != "string" &&
                      yn("Cannot pass non-string to C++ string type " + r);
                    var e = a(i),
                      l = ni(4 + e + n);
                    return (
                      ((j(), re)[l >> 2] = e / n),
                      o(i, l + 4, e + n),
                      t !== null && t.push(ti, l),
                      l
                    );
                  },
                  readValueFromPointer: or,
                  destructorFunction: function (t) {
                    ti(t);
                  },
                  jsType: "string",
                }));
            },
            Gr = function (t, n) {
              ((n = pn(n)),
                bn(t, {
                  isVoid: !0,
                  name: n,
                  fromWireType: function () {},
                  toWireType: function (t, n) {},
                  jsType: "void",
                }));
            },
            zr = function (t) {
              (pi(t, !h, 1, !g, 1048576, !1), Ke.threadInitTLS());
            },
            jr = function (t) {
              for (var e = t.split("."), n = 0; n < 4; n++) {
                var r = Number(e[n]);
                if (isNaN(r)) return null;
                e[n] = r;
              }
              return (e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24)) >>> 0;
            },
            Kr = function (t) {
              var e,
                n,
                r,
                o,
                a =
                  /^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i,
                i = [];
              if (!a.test(t)) return null;
              if (t === "::") return [0, 0, 0, 0, 0, 0, 0, 0];
              for (
                t.startsWith("::")
                  ? (t = t.replace("::", "Z:"))
                  : (t = t.replace("::", ":Z:")),
                  t.indexOf(".") > 0
                    ? ((t = t.replace(new RegExp("[.]", "g"), ":")),
                      (e = t.split(":")),
                      (e[e.length - 4] =
                        Number(e[e.length - 4]) +
                        Number(e[e.length - 3]) * 256),
                      (e[e.length - 3] =
                        Number(e[e.length - 2]) +
                        Number(e[e.length - 1]) * 256),
                      (e = e.slice(0, e.length - 2)))
                    : (e = t.split(":")),
                  r = 0,
                  o = 0,
                  n = 0;
                n < e.length;
                n++
              )
                if (typeof e[n] == "string")
                  if (e[n] === "Z") {
                    for (o = 0; o < 8 - e.length + 1; o++) i[n + o] = 0;
                    r = o - 1;
                  } else i[n + r] = ii(parseInt(e[n], 16));
                else i[n + r] = e[n];
              return [
                (i[1] << 16) | i[0],
                (i[3] << 16) | i[2],
                (i[5] << 16) | i[4],
                (i[7] << 16) | i[6],
              ];
            },
            Qr = {
              address_map: { id: 1, addrs: {}, names: {} },
              lookup_name: function (t) {
                var e = jr(t);
                if (e !== null || ((e = Kr(t)), e !== null)) return t;
                var n;
                if (Qr.address_map.addrs[t]) n = Qr.address_map.addrs[t];
                else {
                  var r = Qr.address_map.id++;
                  (M(r < 65535, "exceeded max address mappings of 65535"),
                    (n = "172.29." + (r & 255) + "." + (r & 65280)),
                    (Qr.address_map.names[n] = t),
                    (Qr.address_map.addrs[t] = n));
                }
                return n;
              },
              lookup_addr: function (t) {
                return Qr.address_map.names[t] ? Qr.address_map.names[t] : null;
              },
            },
            Xr = function (t) {
              var e = it(t);
              return jr(Qr.lookup_name(e));
            },
            Yr = function (t) {
              if (t instanceof Le || t == "unwind") return N;
              (F(),
                t instanceof WebAssembly.RuntimeError &&
                  Ti() <= 0 &&
                  D(
                    "Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 1048576)",
                  ),
                R(1, t));
            },
            Jr = function () {
              if (!Oe())
                try {
                  if (b) {
                    ei() && Ci(N);
                    return;
                  }
                  ze(N);
                } catch (e) {
                  Yr(e);
                }
            },
            Zr = function (t) {
              if (P) {
                D(
                  "user callback triggered after runtime exited or application aborted.  Ignoring.",
                );
                return;
              }
              try {
                (t(), Jr());
              } catch (e) {
                Yr(e);
              }
            },
            eo = function (t) {
              if (Atomics.waitAsync) {
                var e = Atomics.waitAsync((j(), ne), t >> 2, t);
                (M(e.async), e.value.then(to));
                var n = t + 128;
                Atomics.store((j(), ne), n >> 2, 1);
              }
            },
            to = function () {
              return Zr(function () {
                var e = ei();
                e && (eo(e), vi());
              });
            },
            no = function (t, n) {
              if (t == n) setTimeout(to);
              else if (b)
                postMessage({
                  targetThread: t,
                  cmd: "checkMailbox",
                  type: "cmd",
                });
              else {
                var e = Ke.pthreads[t];
                if (!e) {
                  D(
                    "Cannot send message to thread with ID " +
                      t +
                      ", unknown thread ID!",
                  );
                  return;
                }
                e.postMessage({ cmd: "checkMailbox", type: "cmd" });
              }
            },
            ro = [],
            oo = function (t, n, r, o, a) {
              ((o /= 2), (ro.length = o));
              for (var e = a >> 3, i = 0; i < o; i++)
                (j(), ie)[e + 2 * i]
                  ? (ro[i] = (j(), ie)[e + 2 * i + 1])
                  : (ro[i] = (j(), ae)[e + 2 * i + 1]);
              var l = n ? Ta[n] : ka[t];
              (M(!(t && n)),
                M(
                  l.length == o,
                  "Call args mismatch in _emscripten_receive_on_main_thread_js",
                ),
                (Ke.currentProxiedOperationCallerThread = r));
              var s = l.apply(void 0, ro);
              return (
                (Ke.currentProxiedOperationCallerThread = 0),
                M(typeof s != "bigint"),
                s
              );
            },
            ao = function () {
              ((et = !1), (Fe = 0));
            },
            io = function (t) {
              b
                ? postMessage({ cmd: "cleanupThread", thread: t, type: "cmd" })
                : ke(t);
            },
            lo = function (t) {},
            so = [],
            uo = function (t) {
              var e = so.length;
              return (so.push(t), e);
            },
            co = function (t, n) {
              var e = fn[t];
              return (e === void 0 && yn(n + " has unknown type " + cr(t)), e);
            },
            mo = function (t, n) {
              for (var e = new Array(t), r = 0; r < t; ++r)
                e[r] = co((j(), re)[(n + r * 4) >> 2], "parameter " + r);
              return e;
            },
            po = function (t, n, r) {
              var e = [],
                o = t(e, r);
              return (e.length && ((j(), re)[n >> 2] = kr.toHandle(e)), o);
            },
            _o = {},
            fo = function (t) {
              var e = _o[t];
              return e === void 0 ? pn(t) : e;
            },
            go = function (t, n, r) {
              var e = 8,
                o = mo(t, n),
                a = o[0],
                i = babelHelpers.arrayLikeToArray(o).slice(1),
                l = a.toWireType.bind(a),
                s = i.map(function (e) {
                  return e.readValueFromPointer.bind(e);
                });
              t--;
              var u = new Array(t),
                c = function (o, a, i, c) {
                  for (var n, d = 0, m = 0; m < t; ++m)
                    ((u[m] = s[m](c + d)), (d += e));
                  var p;
                  switch (r) {
                    case 0:
                      p = kr.toValue(o).apply(null, u);
                      break;
                    case 2:
                      p = Reflect.construct(kr.toValue(o), u);
                      break;
                    case 3:
                      p = u[0];
                      break;
                    case 1:
                      p = (n = kr.toValue(o))[fo(a)].apply(n, u);
                      break;
                  }
                  return po(l, i, p);
                },
                d =
                  "methodCaller<(" +
                  i.map(function (e) {
                    return e.name;
                  }) +
                  ") => " +
                  a.name +
                  ">";
              return uo(jn(d, c));
            },
            ho = function (t, n, r, o, a) {
              return so[t](n, r, o, a);
            },
            yo = function (t) {
              var e = kr.toValue(t);
              (fr(e), Er(t));
            };
          function Co(e, t) {
            e = jt(e);
            var n = new Date(e * 1e3);
            (((j(), ne)[t >> 2] = n.getUTCSeconds()),
              ((j(), ne)[(t + 4) >> 2] = n.getUTCMinutes()),
              ((j(), ne)[(t + 8) >> 2] = n.getUTCHours()),
              ((j(), ne)[(t + 12) >> 2] = n.getUTCDate()),
              ((j(), ne)[(t + 16) >> 2] = n.getUTCMonth()),
              ((j(), ne)[(t + 20) >> 2] = n.getUTCFullYear() - 1900),
              ((j(), ne)[(t + 24) >> 2] = n.getUTCDay()));
            var r = Date.UTC(n.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
              o = ((n.getTime() - r) / (1e3 * 60 * 60 * 24)) | 0;
            (j(), ne)[(t + 28) >> 2] = o;
          }
          var bo = function (t) {
              return t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0);
            },
            vo = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335],
            So = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
            Ro = function (t) {
              var e = bo(t.getFullYear()),
                n = e ? vo : So,
                r = n[t.getMonth()] + t.getDate() - 1;
              return r;
            };
          function Lo(e, t) {
            e = jt(e);
            var n = new Date(e * 1e3);
            (((j(), ne)[t >> 2] = n.getSeconds()),
              ((j(), ne)[(t + 4) >> 2] = n.getMinutes()),
              ((j(), ne)[(t + 8) >> 2] = n.getHours()),
              ((j(), ne)[(t + 12) >> 2] = n.getDate()),
              ((j(), ne)[(t + 16) >> 2] = n.getMonth()),
              ((j(), ne)[(t + 20) >> 2] = n.getFullYear() - 1900),
              ((j(), ne)[(t + 24) >> 2] = n.getDay()));
            var r = Ro(n) | 0;
            (((j(), ne)[(t + 28) >> 2] = r),
              ((j(), ne)[(t + 36) >> 2] = -(n.getTimezoneOffset() * 60)));
            var o = new Date(n.getFullYear(), 0, 1),
              a = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(),
              i = o.getTimezoneOffset(),
              l = (a != i && n.getTimezoneOffset() == Math.min(i, a)) | 0;
            (j(), ne)[(t + 32) >> 2] = l;
          }
          var Eo = function (t) {
            var e = (function () {
              var e = new Date(
                  (j(), ne)[(t + 20) >> 2] + 1900,
                  (j(), ne)[(t + 16) >> 2],
                  (j(), ne)[(t + 12) >> 2],
                  (j(), ne)[(t + 8) >> 2],
                  (j(), ne)[(t + 4) >> 2],
                  (j(), ne)[t >> 2],
                  0,
                ),
                n = (j(), ne)[(t + 32) >> 2],
                r = e.getTimezoneOffset(),
                o = new Date(e.getFullYear(), 0, 1),
                a = new Date(e.getFullYear(), 6, 1).getTimezoneOffset(),
                i = o.getTimezoneOffset(),
                l = Math.min(i, a);
              if (n < 0) (j(), ne)[(t + 32) >> 2] = +(a != i && l == r);
              else if (n > 0 != (l == r)) {
                var s = Math.max(i, a),
                  u = n > 0 ? l : s;
                e.setTime(e.getTime() + (u - r) * 6e4);
              }
              (j(), ne)[(t + 24) >> 2] = e.getDay();
              var c = Ro(e) | 0;
              (((j(), ne)[(t + 28) >> 2] = c),
                ((j(), ne)[t >> 2] = e.getSeconds()),
                ((j(), ne)[(t + 4) >> 2] = e.getMinutes()),
                ((j(), ne)[(t + 8) >> 2] = e.getHours()),
                ((j(), ne)[(t + 12) >> 2] = e.getDate()),
                ((j(), ne)[(t + 16) >> 2] = e.getMonth()),
                ((j(), ne)[(t + 20) >> 2] = e.getYear()));
              var d = e.getTime();
              return isNaN(d) ? -1 : d / 1e3;
            })();
            return BigInt(e);
          };
          function ko(e, t, n, r, o, a, i) {
            if (b) return Ue(16, 0, 1, e, t, n, r, o, a, i);
            o = jt(o);
            try {
              M(!isNaN(o));
              var l = Ut.getStreamFromFD(r),
                s = qt.mmap(l, e, o, t, n),
                u = s.ptr;
              return (
                ((j(), ne)[a >> 2] = s.allocated),
                ((j(), re)[i >> 2] = u),
                0
              );
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Io(e, t, n, r, o, a) {
            if (b) return Ue(17, 0, 1, e, t, n, r, o, a);
            a = jt(a);
            try {
              return isNaN(a)
                ? -61
                : (Ut.doMsync(e, Ut.getStreamFromFD(o), t, r, a), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function To(e, t, n, r, o, a) {
            if (b) return Ue(18, 0, 1, e, t, n, r, o, a);
            a = jt(a);
            try {
              var i = Ut.getStreamFromFD(o);
              n & 2 && Ut.doMsync(e, i, t, r, a);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Do = {},
            xo = function () {
              return performance.timeOrigin + performance.now();
            };
          function $o(e, t) {
            if (b) return Ue(19, 0, 1, e, t);
            if ((Do[e] && (clearTimeout(Do[e].id), delete Do[e]), !t)) return 0;
            var n = setTimeout(function () {
              (M(e in Do),
                delete Do[e],
                Zr(function () {
                  return bi(e, xo());
                }));
            }, t);
            return ((Do[e] = { id: n, timeout_ms: t }), 0);
          }
          var Po = function (t, n, r, o) {
              var e = new Date().getFullYear(),
                a = new Date(e, 0, 1),
                i = new Date(e, 6, 1),
                l = a.getTimezoneOffset(),
                s = i.getTimezoneOffset(),
                u = Math.max(l, s);
              (((j(), re)[t >> 2] = u * 60), ((j(), ne)[n >> 2] = +(l != s)));
              var c = function (t) {
                  var e = t >= 0 ? "-" : "+",
                    n = Math.abs(t),
                    r = String(Math.floor(n / 60)).padStart(2, "0"),
                    o = String(n % 60).padStart(2, "0");
                  return "UTC" + e + r + o;
                },
                d = c(l),
                m = c(s);
              (M(d),
                M(m),
                M(
                  bt(d) <= 16,
                  "timezone name truncated to fit in TZNAME_MAX (" + d + ")",
                ),
                M(
                  bt(m) <= 16,
                  "timezone name truncated to fit in TZNAME_MAX (" + m + ")",
                ),
                s < l
                  ? (Qt(d, r, 17), Qt(m, o, 17))
                  : (Qt(d, o, 17), Qt(m, r, 17)));
            },
            No = function () {
              return Date.now();
            },
            Mo = 1,
            wo = function (t) {
              return t >= 0 && t <= 3;
            };
          function Ao(e, t, n) {
            if (((t = jt(t)), !wo(e))) return 28;
            var r;
            e === 0 ? (r = No()) : (r = xo());
            var o = Math.round(r * 1e3 * 1e3);
            return (((j(), ie)[n >> 3] = BigInt(o)), 0);
          }
          var Fo = [],
            Oo = function (t, n) {
              (M(Array.isArray(Fo)), M(n % 16 == 0), (Fo.length = 0));
              for (var e; (e = (j(), Z)[t++]); ) {
                var r = String.fromCharCode(e),
                  o = ["d", "f", "i", "p"];
                (o.push("j"),
                  M(
                    o.includes(r),
                    "Invalid character " +
                      e +
                      '("' +
                      r +
                      '") in readEmAsmArgs! Use only [' +
                      o +
                      '], and do not specify "v" for void return argument.',
                  ));
                var a = e != 105;
                ((a &= e != 112),
                  (n += a && n % 8 ? 4 : 0),
                  Fo.push(
                    e == 112
                      ? (j(), re)[n >> 2]
                      : e == 106
                        ? (j(), ie)[n >> 3]
                        : e == 105
                          ? (j(), ne)[n >> 2]
                          : (j(), ae)[n >> 3],
                  ),
                  (n += a ? 8 : 4));
              }
              return Fo;
            },
            Bo = function (t, n, r) {
              var e = Oo(n, r);
              return (
                M(
                  Object.prototype.hasOwnProperty.call(Ta, t),
                  "No EM_ASM constant found at address " +
                    t +
                    ".  The loaded WebAssembly file is likely out of sync with the generated JavaScript.",
                ),
                Ta[t].apply(Ta, e)
              );
            },
            Wo = function (t, n, r) {
              return Bo(t, n, r);
            },
            qo = function (t, n, r) {
              return Bo(t, n, r);
            },
            Uo = function () {
              Fe += 1;
            },
            Vo = function () {
              (M(Fe > 0), (Fe -= 1));
            },
            Ho = function (t, n) {
              return (
                Uo(),
                setTimeout(function () {
                  (Vo(), Zr(t));
                }, n)
              );
            },
            Go = function (t, n) {
              if (((jo.timingMode = t), (jo.timingValue = n), !jo.func))
                return (
                  D(
                    "emscripten_set_main_loop_timing: Cannot set timing mode for main loop since a main loop does not exist! Call emscripten_set_main_loop first to set one up.",
                  ),
                  1
                );
              if ((jo.running || (Uo(), (jo.running = !0)), t == 0))
                ((jo.scheduler = function () {
                  var e = Math.max(0, jo.tickStartTime + n - xo()) | 0;
                  setTimeout(jo.runner, e);
                }),
                  (jo.method = "timeout"));
              else if (t == 1)
                ((jo.scheduler = function () {
                  jo.requestAnimationFrame(jo.runner);
                }),
                  (jo.method = "rAF"));
              else if (t == 2) {
                if (!jo.setImmediate)
                  if (globalThis.setImmediate) jo.setImmediate = setImmediate;
                  else {
                    var e = [],
                      r = "setimmediate",
                      o = function (n) {
                        (n.data === r || n.data.target === r) &&
                          (n.stopPropagation(), e.shift()());
                      };
                    (addEventListener("message", o, !0),
                      (jo.setImmediate = function (t) {
                        if ((e.push(t), h)) {
                          var n, o;
                          ((o = f[(n = "setImmediates")]) != null ||
                            (f[n] = []),
                            f.setImmediates.push(t),
                            postMessage({ target: r, type: "cmd" }));
                        } else
                          postMessage(
                            babelHelpers.extends({}, r, { type: "cmd" }),
                            "*",
                          );
                      }));
                  }
                ((jo.scheduler = function () {
                  jo.setImmediate(jo.runner);
                }),
                  (jo.method = "immediate"));
              }
              return 0;
            },
            zo = function (t, n, r, o, a) {
              (M(
                !jo.func,
                "emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters.",
              ),
                (jo.func = t),
                (jo.arg = o));
              var e = jo.currentlyRunningMainloop;
              function i() {
                return e < jo.currentlyRunningMainloop ? (Vo(), Jr(), !1) : !0;
              }
              if (
                ((jo.running = !1),
                (jo.runner = function () {
                  if (!P) {
                    if (jo.queue.length > 0) {
                      var e = Date.now(),
                        n = jo.queue.shift();
                      if ((n.func(n.arg), jo.remainingBlockers)) {
                        var r = jo.remainingBlockers,
                          o = r % 1 == 0 ? r - 1 : Math.floor(r);
                        n.counted
                          ? (jo.remainingBlockers = o)
                          : ((o = o + 0.5),
                            (jo.remainingBlockers = (8 * r + o) / 9));
                      }
                      if ((jo.updateStatus(), !i())) return;
                      setTimeout(jo.runner, 0);
                      return;
                    }
                    if (i()) {
                      if (
                        ((jo.currentFrameNumber =
                          (jo.currentFrameNumber + 1) | 0),
                        jo.timingMode == 1 &&
                          jo.timingValue > 1 &&
                          jo.currentFrameNumber % jo.timingValue != 0)
                      ) {
                        jo.scheduler();
                        return;
                      } else jo.timingMode == 0 && (jo.tickStartTime = xo());
                      (jo.method === "timeout" &&
                        f.ctx &&
                        (nt(
                          "Looks like you are rendering without using requestAnimationFrame for the main loop. You should use 0 for the frame rate in emscripten_set_main_loop in order to use requestAnimationFrame, as that can greatly improve your frame rates!",
                        ),
                        (jo.method = "")),
                        jo.runIter(t),
                        i() && jo.scheduler());
                    }
                  }
                }),
                a || (n > 0 ? Go(0, 1e3 / n) : Go(1, 1), jo.scheduler()),
                r)
              )
                throw "unwind";
            },
            jo = {
              running: !1,
              scheduler: null,
              method: "",
              currentlyRunningMainloop: 0,
              func: null,
              arg: 0,
              timingMode: 0,
              timingValue: 0,
              currentFrameNumber: 0,
              queue: [],
              preMainLoop: [],
              postMainLoop: [],
              pause: function () {
                ((jo.scheduler = null), jo.currentlyRunningMainloop++);
              },
              resume: function () {
                jo.currentlyRunningMainloop++;
                var e = jo.timingMode,
                  t = jo.timingValue,
                  n = jo.func;
                ((jo.func = null),
                  zo(n, 0, !1, jo.arg, !0),
                  Go(e, t),
                  jo.scheduler());
              },
              updateStatus: function () {
                if (f.setStatus) {
                  var e,
                    t,
                    n = f.statusMessage || "Please wait...",
                    r = (e = jo.remainingBlockers) != null ? e : 0,
                    o = (t = jo.expectedBlockers) != null ? t : 0;
                  r
                    ? r < o
                      ? f.setStatus(
                          "{message} ({expected - remaining}/{expected})",
                        )
                      : f.setStatus(n)
                    : f.setStatus("");
                }
              },
              init: function () {
                (f.preMainLoop && jo.preMainLoop.push(f.preMainLoop),
                  f.postMainLoop && jo.postMainLoop.push(f.postMainLoop));
              },
              runIter: function (t) {
                if (!P) {
                  for (var e of jo.preMainLoop) if (e() === !1) return;
                  Zr(t);
                  for (var n of jo.postMainLoop) n();
                  F();
                }
              },
              nextRAF: 0,
              fakeRequestAnimationFrame: function (t) {
                var e = Date.now();
                if (jo.nextRAF === 0) jo.nextRAF = e + 1e3 / 60;
                else for (; e + 2 >= jo.nextRAF; ) jo.nextRAF += 1e3 / 60;
                var n = Math.max(jo.nextRAF - e, 0);
                setTimeout(t, n);
              },
              requestAnimationFrame: (function (e) {
                function t(t) {
                  return e.apply(this, arguments);
                }
                return (
                  (t.toString = function () {
                    return e.toString();
                  }),
                  t
                );
              })(function (e) {
                globalThis.requestAnimationFrame
                  ? requestAnimationFrame(e)
                  : jo.fakeRequestAnimationFrame(e);
              }),
            },
            Ko = function (t) {
              return (
                Uo(),
                jo.requestAnimationFrame(function () {
                  (Vo(), Zr(t));
                })
              );
            },
            Qo = function (t, n, r) {
              var e = function () {
                return Je(t)(n);
              };
              r >= 0 ? Ho(e, r) : Ko(e);
            },
            Xo = function () {
              h ||
                nt(
                  "Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread",
                );
            },
            Yo = function (t) {
              return D(it(t));
            },
            Jo = function () {
              throw (Uo(), "unwind");
            },
            Zo = function () {
              return 2147483648;
            },
            ea = function () {
              return Zo();
            },
            ta = function () {
              return navigator.hardwareConcurrency;
            },
            na = function (t) {
              var e = rt.buffer.byteLength,
                n = ((t - e + 65535) / 65536) | 0;
              try {
                return (rt.grow(n), ue(), 1);
              } catch (n) {
                D(
                  "growMemory: Attempted to grow heap from " +
                    e +
                    " bytes to " +
                    t +
                    " bytes, but got error: " +
                    n,
                );
              }
            },
            ra = function (t) {
              var e = (j(), Z).length;
              if (((t >>>= 0), t <= e)) return !1;
              var n = Zo();
              if (t > n)
                return (
                  D(
                    "Cannot enlarge memory, requested " +
                      t +
                      " bytes, but the limit is " +
                      n +
                      " bytes!",
                  ),
                  !1
                );
              for (var r = 1; r <= 4; r *= 2) {
                var o = e * (1 + 0.2 / r);
                o = Math.min(o, t + 100663296);
                var a = Math.min(n, kt(Math.max(t, o), 65536)),
                  i = na(a);
                if (i) return !0;
              }
              return (
                D(
                  "Failed to grow the heap from " +
                    e +
                    " bytes to " +
                    a +
                    " bytes, not enough memory!",
                ),
                !1
              );
            },
            oa = Vo,
            aa = Uo,
            ia = {},
            la = function () {
              return S || "./this.program";
            },
            sa = function () {
              if (!sa.strings) {
                var e =
                    (
                      (typeof navigator == "object" && navigator.language) ||
                      "C"
                    ).replace("-", "_") + ".UTF-8",
                  t = {
                    USER: "web_user",
                    LOGNAME: "web_user",
                    PATH: "/",
                    PWD: "/",
                    HOME: "/home/web_user",
                    LANG: e,
                    _: la(),
                  };
                for (var n in ia)
                  ia[n] === void 0 ? delete t[n] : (t[n] = ia[n]);
                var r = [];
                for (var n in t) r.push(n + "=" + t[n]);
                sa.strings = r;
              }
              return sa.strings;
            };
          function ua(e, t) {
            if (b) return Ue(20, 0, 1, e, t);
            var n = 0,
              r = 0;
            for (var o of sa()) {
              var a = t + n;
              (((j(), re)[(e + r) >> 2] = a),
                (n += Qt(o, a, 1 / 0) + 1),
                (r += 4));
            }
            return 0;
          }
          function ca(e, t) {
            if (b) return Ue(21, 0, 1, e, t);
            var n = sa();
            (j(), re)[e >> 2] = n.length;
            var r = 0;
            for (var o of n) r += bt(o) + 1;
            return (((j(), re)[t >> 2] = r), 0);
          }
          function da(e) {
            if (b) return Ue(22, 0, 1, e);
            try {
              var t = Ut.getStreamFromFD(e);
              return (qt.close(t), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var ma = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var i = (j(), re)[n >> 2],
                l = (j(), re)[(n + 4) >> 2];
              n += 8;
              var s = qt.read(t, (j(), J), i, l, o);
              if (s < 0) return -1;
              if (((e += s), s < l)) break;
              typeof o != "undefined" && (o += s);
            }
            return e;
          };
          function pa(e, t, n, r, o) {
            if (b) return Ue(23, 0, 1, e, t, n, r, o);
            r = jt(r);
            try {
              if (isNaN(r)) return 61;
              var a = Ut.getStreamFromFD(e),
                i = ma(a, t, n, r);
              return (((j(), re)[o >> 2] = i), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var _a = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var i = (j(), re)[n >> 2],
                l = (j(), re)[(n + 4) >> 2];
              n += 8;
              var s = qt.write(t, (j(), J), i, l, o);
              if (s < 0) return -1;
              if (((e += s), s < l)) break;
              typeof o != "undefined" && (o += s);
            }
            return e;
          };
          function fa(e, t, n, r, o) {
            if (b) return Ue(24, 0, 1, e, t, n, r, o);
            r = jt(r);
            try {
              if (isNaN(r)) return 61;
              var a = Ut.getStreamFromFD(e),
                i = _a(a, t, n, r);
              return (((j(), re)[o >> 2] = i), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ga(e, t, n, r) {
            if (b) return Ue(25, 0, 1, e, t, n, r);
            try {
              var o = Ut.getStreamFromFD(e),
                a = ma(o, t, n);
              return (((j(), re)[r >> 2] = a), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ha(e, t, n, r) {
            if (b) return Ue(26, 0, 1, e, t, n, r);
            t = jt(t);
            try {
              if (isNaN(t)) return 61;
              var o = Ut.getStreamFromFD(e);
              return (
                qt.llseek(o, t, n),
                ((j(), ie)[r >> 3] = BigInt(o.position)),
                o.getdents && t === 0 && n === 0 && (o.getdents = null),
                0
              );
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ya(e) {
            if (b) return Ue(27, 0, 1, e);
            try {
              var t,
                n = Ut.getStreamFromFD(e);
              return (t = n.stream_ops) != null && t.fsync
                ? n.stream_ops.fsync(n)
                : 0;
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Ca(e, t, n, r) {
            if (b) return Ue(28, 0, 1, e, t, n, r);
            try {
              var o = Ut.getStreamFromFD(e),
                a = _a(o, t, n);
              return (((j(), re)[r >> 2] = a), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ba(e, t) {
            try {
              return (gt((j(), Z).subarray(e, e + t)), 0);
            } catch (e) {
              if (typeof qt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var va = function (t, n) {
              (M(
                t.length >= 0,
                "writeArrayToMemory array must have a length (should be an array or typed array)",
              ),
                (j(), J).set(t, n));
            },
            Sa = function (t) {
              var e = sn(t);
              ci(e);
            },
            Ra = function (t) {
              var e = sn(t);
              Di(e);
            };
          (Ke.init(),
            (qt.createPreloadedFile = Wt),
            (qt.preloadFile = Bt),
            qt.staticInit(),
            Gn(),
            ar(),
            M(Lr.length === 10),
            (f.requestAnimationFrame = jo.requestAnimationFrame),
            (f.pauseMainLoop = jo.pause),
            (f.resumeMainLoop = jo.resume),
            jo.init());
          {
            if (
              (ce(),
              f.noExitRuntime && (et = f.noExitRuntime),
              f.preloadPlugins && (Ft = f.preloadPlugins),
              f.print && (T = f.print),
              f.printErr && (D = f.printErr),
              f.wasmBinary && (x = f.wasmBinary),
              Ia(),
              f.arguments && (v = f.arguments),
              f.thisProgram && (S = f.thisProgram),
              M(
                typeof f.memoryInitializerPrefixURL == "undefined",
                "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead",
              ),
              M(
                typeof f.pthreadMainPrefixURL == "undefined",
                "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead",
              ),
              M(
                typeof f.cdInitializerPrefixURL == "undefined",
                "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead",
              ),
              M(
                typeof f.filePackagePrefixURL == "undefined",
                "Module.filePackagePrefixURL option was removed, use Module.locateFile instead",
              ),
              M(typeof f.read == "undefined", "Module.read option was removed"),
              M(
                typeof f.readAsync == "undefined",
                "Module.readAsync option was removed (modify readAsync in JS)",
              ),
              M(
                typeof f.readBinary == "undefined",
                "Module.readBinary option was removed (modify readBinary in JS)",
              ),
              M(
                typeof f.setWindowTitle == "undefined",
                "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)",
              ),
              M(
                typeof f.TOTAL_MEMORY == "undefined",
                "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY",
              ),
              M(
                typeof f.ENVIRONMENT == "undefined",
                "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)",
              ),
              M(
                typeof f.STACK_SIZE == "undefined",
                "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time",
              ),
              f.preInit)
            )
              for (
                typeof f.preInit == "function" && (f.preInit = [f.preInit]);
                f.preInit.length > 0;
              )
                f.preInit.shift()();
            W("preInit");
          }
          ((f.FS = qt), (f.registeredTypes = fn));
          var La = [
            "writeI53ToI64",
            "writeI53ToI64Clamped",
            "writeI53ToI64Signaling",
            "writeI53ToU64Clamped",
            "writeI53ToU64Signaling",
            "readI53FromI64",
            "readI53FromU64",
            "convertI32PairToI53",
            "convertI32PairToI53Checked",
            "convertU32PairToI53",
            "getTempRet0",
            "setTempRet0",
            "withStackSave",
            "inetNtop4",
            "inetNtop6",
            "readSockaddr",
            "writeSockaddr",
            "runMainThreadEmAsm",
            "jstoi_q",
            "autoResumeAudioContext",
            "getDynCaller",
            "dynCall",
            "setWasmTableEntry",
            "asmjsMangle",
            "HandleAllocator",
            "addOnInit",
            "addOnPostCtor",
            "addOnPreMain",
            "addOnExit",
            "STACK_SIZE",
            "STACK_ALIGN",
            "POINTER_SIZE",
            "ASSERTIONS",
            "ccall",
            "cwrap",
            "convertJsFunctionToWasm",
            "getEmptyTableSlot",
            "updateTableMap",
            "getFunctionAddress",
            "addFunction",
            "removeFunction",
            "intArrayToString",
            "stringToAscii",
            "stringToNewUTF8",
            "stringToUTF8OnStack",
            "registerKeyEventCallback",
            "maybeCStringToJsString",
            "findEventTarget",
            "getBoundingClientRect",
            "fillMouseEventData",
            "registerMouseEventCallback",
            "registerWheelEventCallback",
            "registerUiEventCallback",
            "registerFocusEventCallback",
            "fillDeviceOrientationEventData",
            "registerDeviceOrientationEventCallback",
            "fillDeviceMotionEventData",
            "registerDeviceMotionEventCallback",
            "screenOrientation",
            "fillOrientationChangeEventData",
            "registerOrientationChangeEventCallback",
            "fillFullscreenChangeEventData",
            "registerFullscreenChangeEventCallback",
            "JSEvents_requestFullscreen",
            "JSEvents_resizeCanvasForFullscreen",
            "registerRestoreOldStyle",
            "hideEverythingExceptGivenElement",
            "restoreHiddenElements",
            "setLetterbox",
            "softFullscreenResizeWebGLRenderTarget",
            "doRequestFullscreen",
            "fillPointerlockChangeEventData",
            "registerPointerlockChangeEventCallback",
            "registerPointerlockErrorEventCallback",
            "requestPointerLock",
            "fillVisibilityChangeEventData",
            "registerVisibilityChangeEventCallback",
            "registerTouchEventCallback",
            "fillGamepadEventData",
            "registerGamepadEventCallback",
            "registerBeforeUnloadEventCallback",
            "fillBatteryEventData",
            "registerBatteryEventCallback",
            "setCanvasElementSizeCallingThread",
            "setCanvasElementSizeMainThread",
            "setCanvasElementSize",
            "getCanvasSizeCallingThread",
            "getCanvasSizeMainThread",
            "getCanvasElementSize",
            "jsStackTrace",
            "getCallstack",
            "convertPCtoSourceLocation",
            "wasiRightsToMuslOFlags",
            "wasiOFlagsToMuslOFlags",
            "setImmediateWrapped",
            "clearImmediateWrapped",
            "registerPostMainLoop",
            "registerPreMainLoop",
            "getPromise",
            "makePromise",
            "idsToPromises",
            "makePromiseCallback",
            "Browser_asyncPrepareDataCounter",
            "arraySum",
            "addDays",
            "getSocketFromFD",
            "getSocketAddress",
            "FS_mkdirTree",
            "_setNetworkCallback",
            "heapObjectForWebGLType",
            "toTypedArrayIndex",
            "webgl_enable_ANGLE_instanced_arrays",
            "webgl_enable_OES_vertex_array_object",
            "webgl_enable_WEBGL_draw_buffers",
            "webgl_enable_WEBGL_multi_draw",
            "webgl_enable_EXT_polygon_offset_clamp",
            "webgl_enable_EXT_clip_control",
            "webgl_enable_WEBGL_polygon_mode",
            "emscriptenWebGLGet",
            "computeUnpackAlignedImageSize",
            "colorChannelsInGlTextureFormat",
            "emscriptenWebGLGetTexPixelData",
            "emscriptenWebGLGetUniform",
            "webglGetUniformLocation",
            "webglPrepareUniformLocationsBeforeFirstUse",
            "webglGetLeftBracePos",
            "emscriptenWebGLGetVertexAttrib",
            "__glGetActiveAttribOrUniform",
            "writeGLArray",
            "emscripten_webgl_destroy_context_before_on_calling_thread",
            "registerWebGlEventCallback",
            "runAndAbortIfError",
            "ALLOC_NORMAL",
            "ALLOC_STACK",
            "allocate",
            "writeStringToMemory",
            "writeAsciiToMemory",
            "allocateUTF8",
            "allocateUTF8OnStack",
            "demangle",
            "stackTrace",
            "getNativeTypeSize",
            "getFunctionArgsName",
            "createJsInvokerSignature",
            "createJsInvoker",
            "PureVirtualError",
            "registerInheritedInstance",
            "unregisterInheritedInstance",
            "getInheritedInstanceCount",
            "getLiveInheritedInstances",
            "enumReadValueFromPointer",
            "setDelayFunction",
            "validateThis",
            "count_emval_handles",
          ];
          La.forEach(H);
          var Ea = [
            "run",
            "out",
            "err",
            "callMain",
            "abort",
            "wasmExports",
            "HEAPF32",
            "HEAPF64",
            "HEAP8",
            "HEAPU8",
            "HEAP16",
            "HEAPU16",
            "HEAP32",
            "HEAPU32",
            "HEAP64",
            "HEAPU64",
            "writeStackCookie",
            "checkStackCookie",
            "INT53_MAX",
            "INT53_MIN",
            "bigintToI53Checked",
            "stackSave",
            "stackRestore",
            "stackAlloc",
            "createNamedFunction",
            "ptrToString",
            "zeroMemory",
            "exitJS",
            "getHeapMax",
            "growMemory",
            "ENV",
            "ERRNO_CODES",
            "strError",
            "inetPton4",
            "inetPton6",
            "DNS",
            "Protocols",
            "Sockets",
            "timers",
            "warnOnce",
            "readEmAsmArgsArray",
            "readEmAsmArgs",
            "runEmAsmFunction",
            "getExecutableName",
            "getWasmTableEntry",
            "handleException",
            "keepRuntimeAlive",
            "runtimeKeepalivePush",
            "runtimeKeepalivePop",
            "callUserCallback",
            "maybeExit",
            "asyncLoad",
            "alignMemory",
            "mmapAlloc",
            "wasmTable",
            "wasmMemory",
            "getUniqueRunDependency",
            "noExitRuntime",
            "addRunDependency",
            "removeRunDependency",
            "addOnPreRun",
            "addOnPostRun",
            "freeTableIndexes",
            "functionsInTableMap",
            "setValue",
            "getValue",
            "PATH",
            "PATH_FS",
            "UTF8Decoder",
            "UTF8ArrayToString",
            "UTF8ToString",
            "stringToUTF8Array",
            "stringToUTF8",
            "lengthBytesUTF8",
            "intArrayFromString",
            "AsciiToString",
            "UTF16Decoder",
            "UTF16ToString",
            "stringToUTF16",
            "lengthBytesUTF16",
            "UTF32ToString",
            "stringToUTF32",
            "lengthBytesUTF32",
            "writeArrayToMemory",
            "JSEvents",
            "specialHTMLTargets",
            "findCanvasEventTarget",
            "currentFullscreenStrategy",
            "restoreOldWindowedStyle",
            "UNWIND_CACHE",
            "ExitStatus",
            "getEnvStrings",
            "checkWasiClock",
            "doReadv",
            "doWritev",
            "initRandomFill",
            "randomFill",
            "safeSetTimeout",
            "safeRequestAnimationFrame",
            "emSetImmediate",
            "emClearImmediate_deps",
            "emClearImmediate",
            "promiseMap",
            "getExceptionMessageCommon",
            "getCppExceptionTag",
            "getCppExceptionThrownObjectFromWebAssemblyException",
            "Browser",
            "requestFullscreen",
            "requestFullScreen",
            "setCanvasSize",
            "getUserMedia",
            "createContext",
            "getPreloadedImageData__data",
            "wget",
            "MONTH_DAYS_REGULAR",
            "MONTH_DAYS_LEAP",
            "MONTH_DAYS_REGULAR_CUMULATIVE",
            "MONTH_DAYS_LEAP_CUMULATIVE",
            "isLeapYear",
            "ydayFromDate",
            "SYSCALLS",
            "preloadPlugins",
            "FS_createPreloadedFile",
            "FS_preloadFile",
            "FS_modeStringToFlags",
            "FS_getMode",
            "FS_stdin_getChar_buffer",
            "FS_stdin_getChar",
            "FS_unlink",
            "FS_createPath",
            "FS_createDevice",
            "FS_readFile",
            "FS_root",
            "FS_mounts",
            "FS_devices",
            "FS_streams",
            "FS_nextInode",
            "FS_nameTable",
            "FS_currentPath",
            "FS_initialized",
            "FS_ignorePermissions",
            "FS_filesystems",
            "FS_syncFSRequests",
            "FS_readFiles",
            "FS_lookupPath",
            "FS_getPath",
            "FS_hashName",
            "FS_hashAddNode",
            "FS_hashRemoveNode",
            "FS_lookupNode",
            "FS_createNode",
            "FS_destroyNode",
            "FS_isRoot",
            "FS_isMountpoint",
            "FS_isFile",
            "FS_isDir",
            "FS_isLink",
            "FS_isChrdev",
            "FS_isBlkdev",
            "FS_isFIFO",
            "FS_isSocket",
            "FS_flagsToPermissionString",
            "FS_nodePermissions",
            "FS_mayLookup",
            "FS_mayCreate",
            "FS_mayDelete",
            "FS_mayOpen",
            "FS_checkOpExists",
            "FS_nextfd",
            "FS_getStreamChecked",
            "FS_getStream",
            "FS_createStream",
            "FS_closeStream",
            "FS_dupStream",
            "FS_doSetAttr",
            "FS_chrdev_stream_ops",
            "FS_major",
            "FS_minor",
            "FS_makedev",
            "FS_registerDevice",
            "FS_getDevice",
            "FS_getMounts",
            "FS_syncfs",
            "FS_mount",
            "FS_unmount",
            "FS_lookup",
            "FS_mknod",
            "FS_statfs",
            "FS_statfsStream",
            "FS_statfsNode",
            "FS_create",
            "FS_mkdir",
            "FS_mkdev",
            "FS_symlink",
            "FS_rename",
            "FS_rmdir",
            "FS_readdir",
            "FS_readlink",
            "FS_stat",
            "FS_fstat",
            "FS_lstat",
            "FS_doChmod",
            "FS_chmod",
            "FS_lchmod",
            "FS_fchmod",
            "FS_doChown",
            "FS_chown",
            "FS_lchown",
            "FS_fchown",
            "FS_doTruncate",
            "FS_truncate",
            "FS_ftruncate",
            "FS_utime",
            "FS_open",
            "FS_close",
            "FS_isClosed",
            "FS_llseek",
            "FS_read",
            "FS_write",
            "FS_mmap",
            "FS_msync",
            "FS_ioctl",
            "FS_writeFile",
            "FS_cwd",
            "FS_chdir",
            "FS_createDefaultDirectories",
            "FS_createDefaultDevices",
            "FS_createSpecialDirectories",
            "FS_createStandardStreams",
            "FS_staticInit",
            "FS_init",
            "FS_quit",
            "FS_findObject",
            "FS_analyzePath",
            "FS_createFile",
            "FS_createDataFile",
            "FS_forceLoadFile",
            "FS_createLazyFile",
            "FS_absolutePath",
            "FS_createFolder",
            "FS_createLink",
            "FS_joinPath",
            "FS_mmapAlloc",
            "FS_standardizePath",
            "MEMFS",
            "TTY",
            "PIPEFS",
            "SOCKFS",
            "tempFixedLengthArray",
            "miniTempWebGLFloatBuffers",
            "miniTempWebGLIntBuffers",
            "GL",
            "AL",
            "GLUT",
            "EGL",
            "GLEW",
            "IDBStore",
            "SDL",
            "SDL_gfx",
            "print",
            "printErr",
            "jstoi_s",
            "PThread",
            "terminateWorker",
            "cleanupThread",
            "registerTLSInit",
            "spawnThread",
            "exitOnMainThread",
            "proxyToMainThread",
            "proxiedJSCallArgs",
            "invokeEntryPoint",
            "checkMailbox",
            "InternalError",
            "BindingError",
            "throwInternalError",
            "throwBindingError",
            "awaitingDependencies",
            "typeDependencies",
            "tupleRegistrations",
            "structRegistrations",
            "sharedRegisterType",
            "whenDependentTypesAreResolved",
            "getTypeName",
            "getFunctionName",
            "heap32VectorToArray",
            "requireRegisteredType",
            "usesDestructorStack",
            "checkArgCount",
            "getRequiredArgCount",
            "UnboundTypeError",
            "EmValType",
            "EmValOptionalType",
            "throwUnboundTypeError",
            "ensureOverloadTable",
            "exposePublicSymbol",
            "replacePublicSymbol",
            "embindRepr",
            "registeredInstances",
            "getBasestPointer",
            "getInheritedInstance",
            "registeredPointers",
            "registerType",
            "integerReadValueFromPointer",
            "floatReadValueFromPointer",
            "assertIntegerRange",
            "readPointer",
            "runDestructors",
            "craftInvokerFunction",
            "embind__requireFunction",
            "genericPointerToWireType",
            "constNoSmartPtrRawPointerToWireType",
            "nonConstNoSmartPtrRawPointerToWireType",
            "init_RegisteredPointer",
            "RegisteredPointer",
            "RegisteredPointer_fromWireType",
            "runDestructor",
            "releaseClassHandle",
            "finalizationRegistry",
            "detachFinalizer_deps",
            "detachFinalizer",
            "attachFinalizer",
            "makeClassHandle",
            "init_ClassHandle",
            "ClassHandle",
            "throwInstanceAlreadyDeleted",
            "deletionQueue",
            "flushPendingDeletes",
            "delayFunction",
            "RegisteredClass",
            "shallowCopyInternalPointer",
            "downcastPointer",
            "upcastPointer",
            "char_0",
            "char_9",
            "makeLegalFunctionName",
            "emval_freelist",
            "emval_handles",
            "emval_symbols",
            "getStringOrSymbol",
            "Emval",
            "emval_returnValue",
            "emval_lookupTypes",
            "emval_methodCallers",
            "emval_addMethodCaller",
            "IDBFS",
          ];
          (Ea.forEach(G),
            (f.getExceptionMessage = cn),
            (f.incrementExceptionRefcount = Sa),
            (f.decrementExceptionRefcount = Ra));
          var ka = [
            Ve,
            He,
            ut,
            Vt,
            Ht,
            Kt,
            Xt,
            Yt,
            Jt,
            Zt,
            en,
            tn,
            nn,
            rn,
            on,
            an,
            ko,
            Io,
            To,
            $o,
            ua,
            ca,
            da,
            pa,
            fa,
            ga,
            ha,
            ya,
            Ca,
          ];
          function Ia() {
            U("fetchSettings");
          }
          var Ta = {
            1494754: function (t, n) {
              var e =
                "voip: [WasmTimestampCalibration] backgrounding detected: skew_old=" +
                t.toFixed(1) +
                "ms, skew_new=" +
                n.toFixed(1) +
                "ms, delta=" +
                (n - t).toFixed(1) +
                "ms";
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
                level: 2,
                message: e,
              });
            },
            1495041: function () {
              return Date.now();
            },
            1495064: function () {
              return typeof performance != "undefined" &&
                performance.timeOrigin > 0
                ? performance.timeOrigin + performance.now()
                : 0;
            },
          };
          function Da(e, t) {
            var n = t ? it(t) : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onCallEvent({
              eventType: e,
              userData: "",
              eventDataJson: n,
            });
          }
          function xa(e) {
            if (e && !self.__mlAbortPatched) {
              self.__mlAbortPatched = !0;
              var t = _e;
              _e = function (n) {
                if (self.__inMLInference && f._wasm_throw_ml_abort) {
                  (f.onAbort && f.onAbort(n), (n = "Aborted(" + n + ")"), D(n));
                  var e = bt(n) + 1,
                    r = Be(),
                    o = qe(e);
                  (Qt(n, o, e), f._wasm_throw_ml_abort(o), We(r));
                  return;
                }
                t(n);
              };
            }
            self.__inMLInference = e;
          }
          function $a(e, t) {
            if (!e || t <= 0) return 0;
            var n =
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getPersistentDirectoryPath();
            if (n) {
              var r = bt(n) + 1;
              return (Qt(n, e, t), r);
            }
            return 0;
          }
          function Pa(e) {
            var t = e ? it(e) : null,
              n =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBweModelPath({
                  versionName: t,
                });
            if (n) {
              var r = bt(n) + 1,
                o = ni(r);
              return (Qt(n, o, r), o);
            }
            return null;
          }
          function Na(e, t) {
            var n = t ? it(t) : null,
              r =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getMLModelPathForType(
                  { modelType: e, versionName: n },
                );
            if (r) {
              var o = bt(r) + 1,
                a = ni(o);
              return (Qt(r, a, o), a);
            }
            return null;
          }
          function Ma(e, t) {
            if (t == null) {
              var n = new Error("get_random_bytes_js: rawBytesPtr is null");
              throw (n.stack, n);
            }
            var r = new Uint8Array(e),
              o = self.crypto.getRandomValues(r);
            va(o, t);
          }
          function wa(e) {
            var t = it(e);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.isParticipantKnownContact(
              { jid: t },
            );
          }
          function Aa(e, t, n, r) {
            var o = (j(), Z),
              a = new Uint8Array(r);
            a.set(o.subarray(n, n + r));
            var i = it(t),
              l = it(e);
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onSignalingXmpp({
              peerJid: l,
              callId: i,
              xmlPayload: a,
            });
          }
          function Fa(e, t) {
            var n = t ? it(t).trim() : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
              level: e,
              message: n,
            });
          }
          function Oa(e, t, n, r, o) {
            var a = (j(), Z),
              i = a.length;
            if (e < 0 || e >= i || t < 0 || e + t > i) return -1;
            var l = a.subarray(e, e + t);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.sendDataToRelay(
              { data: l, len: t, ip: it(n), port: r, copyBeforePost: o !== 0 },
            );
          }
          function Ba(e, t, n, r, o, a, i, l, s, u) {
            if (
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks ||
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks
                .onVideoFrameWasmToJs
            )
              return 1;
            var c = (j(), Z),
              d = new Uint8Array(n);
            d.set(c.subarray(t, t + n));
            var m = it(e);
            return (
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onVideoFrameWasmToJs(
                {
                  userJid: m,
                  frameBuffer: d.buffer,
                  width: r,
                  height: o,
                  orientation: a,
                  format: i,
                  timestamp: l,
                  isKeyFrame: s,
                  isScreenShare: u,
                },
              ),
              0
            );
          }
          function Wa(e, t, n, r, o, a) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initCaptureDriverJS({
              sample_rate: e,
              channels: t,
              bits_per_sample: n,
              frames_per_chunk: r,
              device_type: o,
              auto_gain_control: !!a,
            });
          }
          function qa(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startCaptureJS({
              device_type: e,
            });
          }
          function Ua(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopCaptureJS({
              device_type: e,
            });
          }
          function Va(e, t, n, r) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initPlaybackDriverJS(
              {
                sample_rate: e,
                channels: t,
                bits_per_sample: n,
                frames_per_chunk: r,
              },
            );
          }
          function Ha() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startPlaybackJS();
          }
          function Ga() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopPlaybackJS();
          }
          function za() {
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBrowserAudioProcessingStatus();
          }
          function ja(e, t, n, r) {
            var o = { width: e, height: t, max_fps: n };
            (r >= 0 && (o.encoded = r !== 0),
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startDesktopCaptureJS(
                o,
              ));
          }
          function Ka() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopDesktopCaptureJS();
          }
          function Qa(e, t, n, r, o, a) {
            var i = {
              camera_id: it(e),
              width: t,
              height: n,
              max_fps: r,
              isAVUpgrade: !!o,
            };
            (a >= 0 && (i.encoded = a !== 0),
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startVideoCaptureJS(
                i,
              ));
          }
          function Xa() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopVideoCaptureJS();
          }
          var Ya = q("___getTypeName"),
            Ja = q("__embind_initialize_bindings"),
            Za = (f._wasm_throw_ml_abort = q("_wasm_throw_ml_abort")),
            ei = q("_pthread_self"),
            ti = (f._free = q("_free")),
            ni = (f._malloc = q("_malloc")),
            ri = q("_fflush"),
            oi = q("_strerror"),
            ai = q("_ntohs"),
            ii = q("_htons"),
            li = q("_htonl"),
            si =
              (f.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                q(
                  "__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            ui =
              (f.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                q(
                  "__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            ci = q("___cxa_increment_exception_refcount"),
            di = q("__emscripten_tls_init"),
            mi = q("_emscripten_builtin_memalign"),
            pi = q("__emscripten_thread_init"),
            _i = q("__emscripten_thread_crashed"),
            fi = q("_emscripten_stack_get_end"),
            gi = q("_emscripten_stack_get_base"),
            hi = q("__emscripten_run_js_on_main_thread"),
            yi = q("__emscripten_thread_free_data"),
            Ci = q("__emscripten_thread_exit"),
            bi = q("__emscripten_timeout"),
            vi = q("__emscripten_check_mailbox"),
            Si = q("___trap"),
            Ri = q("_emscripten_stack_init"),
            Li = q("_emscripten_stack_set_limits"),
            Ei = q("_emscripten_stack_get_free"),
            ki = q("__emscripten_stack_restore"),
            Ii = q("__emscripten_stack_alloc"),
            Ti = q("_emscripten_stack_get_current"),
            Di = q("___cxa_decrement_exception_refcount"),
            xi = q("___thrown_object_from_unwind_exception"),
            $i = q("___get_exception_message"),
            Pi = q("__indirect_function_table"),
            Ni = q("___cpp_exception"),
            Mi = q("wasmTable");
          function wi(e) {
            (M(
              typeof e.__getTypeName != "undefined",
              "missing Wasm export: __getTypeName",
            ),
              (Ya = fe("__getTypeName", 1)),
              M(
                typeof e._embind_initialize_bindings != "undefined",
                "missing Wasm export: _embind_initialize_bindings",
              ),
              (Ja = fe("_embind_initialize_bindings", 0)),
              M(
                typeof e.wasm_throw_ml_abort != "undefined",
                "missing Wasm export: wasm_throw_ml_abort",
              ),
              (Za = f._wasm_throw_ml_abort = fe("wasm_throw_ml_abort", 1)),
              M(
                typeof e.pthread_self != "undefined",
                "missing Wasm export: pthread_self",
              ),
              (ei = fe("pthread_self", 0)),
              M(typeof e.free != "undefined", "missing Wasm export: free"),
              (ti = f._free = fe("free", 1)),
              M(typeof e.malloc != "undefined", "missing Wasm export: malloc"),
              (ni = f._malloc = fe("malloc", 1)),
              M(typeof e.fflush != "undefined", "missing Wasm export: fflush"),
              (ri = fe("fflush", 1)),
              M(
                typeof e.strerror != "undefined",
                "missing Wasm export: strerror",
              ),
              (oi = fe("strerror", 1)),
              M(typeof e.ntohs != "undefined", "missing Wasm export: ntohs"),
              (ai = fe("ntohs", 1)),
              M(typeof e.htons != "undefined", "missing Wasm export: htons"),
              (ii = fe("htons", 1)),
              M(typeof e.htonl != "undefined", "missing Wasm export: htonl"),
              (li = fe("htonl", 1)),
              M(
                typeof e._ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj !=
                  "undefined",
                "missing Wasm export: _ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              ),
              (si =
                f.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                  fe(
                    "_ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                    3,
                  )),
              M(
                typeof e._ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj !=
                  "undefined",
                "missing Wasm export: _ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              ),
              (ui =
                f.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                  fe(
                    "_ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                    3,
                  )),
              M(
                typeof e.__cxa_increment_exception_refcount != "undefined",
                "missing Wasm export: __cxa_increment_exception_refcount",
              ),
              (ci = fe("__cxa_increment_exception_refcount", 1)),
              M(
                typeof e._emscripten_tls_init != "undefined",
                "missing Wasm export: _emscripten_tls_init",
              ),
              (di = fe("_emscripten_tls_init", 0)),
              M(
                typeof e.emscripten_builtin_memalign != "undefined",
                "missing Wasm export: emscripten_builtin_memalign",
              ),
              (mi = fe("emscripten_builtin_memalign", 2)),
              M(
                typeof e._emscripten_thread_init != "undefined",
                "missing Wasm export: _emscripten_thread_init",
              ),
              (pi = fe("_emscripten_thread_init", 6)),
              M(
                typeof e._emscripten_thread_crashed != "undefined",
                "missing Wasm export: _emscripten_thread_crashed",
              ),
              (_i = fe("_emscripten_thread_crashed", 0)),
              M(
                typeof e.emscripten_stack_get_end != "undefined",
                "missing Wasm export: emscripten_stack_get_end",
              ),
              (fi = e.emscripten_stack_get_end),
              M(
                typeof e.emscripten_stack_get_base != "undefined",
                "missing Wasm export: emscripten_stack_get_base",
              ),
              (gi = e.emscripten_stack_get_base),
              M(
                typeof e._emscripten_run_js_on_main_thread != "undefined",
                "missing Wasm export: _emscripten_run_js_on_main_thread",
              ),
              (hi = fe("_emscripten_run_js_on_main_thread", 5)),
              M(
                typeof e._emscripten_thread_free_data != "undefined",
                "missing Wasm export: _emscripten_thread_free_data",
              ),
              (yi = fe("_emscripten_thread_free_data", 1)),
              M(
                typeof e._emscripten_thread_exit != "undefined",
                "missing Wasm export: _emscripten_thread_exit",
              ),
              (Ci = fe("_emscripten_thread_exit", 1)),
              M(
                typeof e._emscripten_timeout != "undefined",
                "missing Wasm export: _emscripten_timeout",
              ),
              (bi = fe("_emscripten_timeout", 2)),
              M(
                typeof e._emscripten_check_mailbox != "undefined",
                "missing Wasm export: _emscripten_check_mailbox",
              ),
              (vi = fe("_emscripten_check_mailbox", 0)),
              M(typeof e.__trap != "undefined", "missing Wasm export: __trap"),
              (Si = e.__trap),
              M(
                typeof e.emscripten_stack_init != "undefined",
                "missing Wasm export: emscripten_stack_init",
              ),
              (Ri = e.emscripten_stack_init),
              M(
                typeof e.emscripten_stack_set_limits != "undefined",
                "missing Wasm export: emscripten_stack_set_limits",
              ),
              (Li = e.emscripten_stack_set_limits),
              M(
                typeof e.emscripten_stack_get_free != "undefined",
                "missing Wasm export: emscripten_stack_get_free",
              ),
              (Ei = e.emscripten_stack_get_free),
              M(
                typeof e._emscripten_stack_restore != "undefined",
                "missing Wasm export: _emscripten_stack_restore",
              ),
              (ki = e._emscripten_stack_restore),
              M(
                typeof e._emscripten_stack_alloc != "undefined",
                "missing Wasm export: _emscripten_stack_alloc",
              ),
              (Ii = e._emscripten_stack_alloc),
              M(
                typeof e.emscripten_stack_get_current != "undefined",
                "missing Wasm export: emscripten_stack_get_current",
              ),
              (Ti = e.emscripten_stack_get_current),
              M(
                typeof e.__cxa_decrement_exception_refcount != "undefined",
                "missing Wasm export: __cxa_decrement_exception_refcount",
              ),
              (Di = fe("__cxa_decrement_exception_refcount", 1)),
              M(
                typeof e.__thrown_object_from_unwind_exception != "undefined",
                "missing Wasm export: __thrown_object_from_unwind_exception",
              ),
              (xi = fe("__thrown_object_from_unwind_exception", 1)),
              M(
                typeof e.__get_exception_message != "undefined",
                "missing Wasm export: __get_exception_message",
              ),
              ($i = fe("__get_exception_message", 3)),
              M(
                typeof e.__indirect_function_table != "undefined",
                "missing Wasm export: __indirect_function_table",
              ),
              (Pi = Mi = e.__indirect_function_table),
              M(
                typeof e.__cpp_exception != "undefined",
                "missing Wasm export: __cpp_exception",
              ),
              (Ni = e.__cpp_exception));
          }
          var Ai;
          function Fi() {
            Ai = {
              __assert_fail: lt,
              __call_sighandler: st,
              __pthread_create_js: dt,
              __syscall_fcntl64: Vt,
              __syscall_fstat64: Ht,
              __syscall_ftruncate64: Kt,
              __syscall_getcwd: Xt,
              __syscall_getdents64: Yt,
              __syscall_ioctl: Jt,
              __syscall_lstat64: Zt,
              __syscall_mkdirat: en,
              __syscall_newfstatat: tn,
              __syscall_openat: nn,
              __syscall_rmdir: rn,
              __syscall_stat64: on,
              __syscall_unlinkat: an,
              __throw_exception_with_stack_trace: dn,
              _abort_js: mn,
              _embind_register_bigint: Ln,
              _embind_register_bool: En,
              _embind_register_class: pr,
              _embind_register_class_constructor: br,
              _embind_register_class_function: Sr,
              _embind_register_emval: Tr,
              _embind_register_float: xr,
              _embind_register_function: $r,
              _embind_register_integer: Pr,
              _embind_register_memory_view: Nr,
              _embind_register_optional: wr,
              _embind_register_std_string: Ar,
              _embind_register_std_wstring: Hr,
              _embind_register_void: Gr,
              _emscripten_init_main_thread_js: zr,
              _emscripten_lookup_name: Xr,
              _emscripten_notify_mailbox_postmessage: no,
              _emscripten_receive_on_main_thread_js: oo,
              _emscripten_runtime_keepalive_clear: ao,
              _emscripten_thread_cleanup: io,
              _emscripten_thread_mailbox_await: eo,
              _emscripten_thread_set_strongref: lo,
              _emval_create_invoker: go,
              _emval_decref: Er,
              _emval_invoke: ho,
              _emval_run_destructors: yo,
              _gmtime_js: Co,
              _localtime_js: Lo,
              _mktime_js: Eo,
              _mmap_js: ko,
              _msync_js: Io,
              _munmap_js: To,
              _setitimer_js: $o,
              _tzset_js: Po,
              call_init_capture_driver_js_sync: Wa,
              call_init_playback_driver_js_sync: Va,
              call_sendto: Oa,
              call_start_capture_js_sync: qa,
              call_start_desktop_capture_js_sync: ja,
              call_start_playback_js_sync: Ha,
              call_start_video_capture_js_sync: Qa,
              call_stop_capture_js_sync: Ua,
              call_stop_desktop_capture_js_sync: Ka,
              call_stop_playback_js_sync: Ga,
              call_stop_video_capture_js_sync: Xa,
              clock_time_get: Ao,
              emscripten_asm_const_double: Wo,
              emscripten_asm_const_int: qo,
              emscripten_async_call: Qo,
              emscripten_check_blocking_allowed: Xo,
              emscripten_date_now: No,
              emscripten_err: Yo,
              emscripten_exit_with_live_runtime: Jo,
              emscripten_get_heap_max: ea,
              emscripten_get_now: xo,
              emscripten_num_logical_cores: ta,
              emscripten_resize_heap: ra,
              emscripten_runtime_keepalive_pop: oa,
              emscripten_runtime_keepalive_push: aa,
              environ_get: ua,
              environ_sizes_get: ca,
              exit: ze,
              fd_close: da,
              fd_pread: pa,
              fd_pwrite: fa,
              fd_read: ga,
              fd_seek: ha,
              fd_sync: ya,
              fd_write: Ca,
              get_bwe_ml_model_path_js: Pa,
              get_ml_model_path_for_type_js: Na,
              get_random_bytes_js: Ma,
              is_participant_known_contact_js: wa,
              loggingCallback_js_sync: Fa,
              memory: rt,
              on_call_event_js_sync: Da,
              proc_exit: Ve,
              query_browser_audio_processing_status_js_sync: za,
              random_get: ba,
              renderVideoFrame_js: Ba,
              sendSignalingXMPP_js_sync: Aa,
              set_ml_inference_flag: xa,
              write_persistent_directory_path_js: $a,
            };
          }
          var Oi;
          function Bi() {
            (M(!b), Ri(), A());
          }
          function Wi() {
            if (xe > 0) {
              $e = Wi;
              return;
            }
            if (b) {
              (K == null || K(f), me());
              return;
            }
            if ((Bi(), de(), xe > 0)) {
              $e = Wi;
              return;
            }
            function e() {
              var e;
              (M(!Oi),
                (Oi = !0),
                (f.calledRun = !0),
                !P &&
                  (me(),
                  K == null || K(f),
                  (e = f.onRuntimeInitialized) == null || e.call(f),
                  W("onRuntimeInitialized"),
                  M(
                    !f._main,
                    'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]',
                  ),
                  pe()));
            }
            (f.setStatus
              ? (f.setStatus("Running..."),
                setTimeout(function () {
                  (setTimeout(function () {
                    return f.setStatus("");
                  }, 1),
                    e());
                }, 1))
              : e(),
              F());
          }
          function qi() {
            var e = T,
              t = D,
              n = !1;
            T = D = function (t) {
              n = !0;
            };
            try {
              ri(0);
              for (var r of ["stdout", "stderr"]) {
                var o,
                  a = qt.analyzePath("/dev/" + r);
                if (!a) return;
                var i = a.object,
                  l = i.rdev,
                  s = Lt.ttys[l];
                (o = s) != null &&
                  (o = o.output) != null &&
                  o.length &&
                  (n = !0);
              }
            } catch (e) {}
            ((T = e),
              (D = t),
              n &&
                nt(
                  "stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.",
                ));
          }
          var Ui,
            Vi =
              !b &&
              f.pthreadPoolSizeOverride === 0 &&
              o("WAWebVoipWorkerPolicy").getVoipWorkerPolicy() === 3,
            Hi = Re();
          Vi &&
            (p = a =
              o("WAWebVoipWorkerShell").prestartVoipWorker(function () {
                return o("WorkerBundleResource").createDedicatedWebWorker(
                  r("WAWebVoipWebWasmWorkerResource"),
                );
              }));
          try {
            ((Ui = await Hi),
              Object.defineProperty(f, "PThread", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: Ke,
              }),
              Object.defineProperty(f, "checkMailbox", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: to,
              }),
              Object.defineProperty(f, "establishStackSpace", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: Ye,
              }),
              Object.defineProperty(f, "getExceptionMessage", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: cn,
              }),
              Object.defineProperty(f, "invokeEntryPoint", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: Ze,
              }),
              Object.defineProperty(f, "_pthread_self", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: ei,
              }),
              Object.defineProperty(f, "__embind_initialize_bindings", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: Ja,
              }),
              Object.defineProperty(f, "__emscripten_thread_crashed", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: _i,
              }),
              Object.defineProperty(f, "__emscripten_thread_exit", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: Ci,
              }),
              Object.defineProperty(f, "__emscripten_thread_init", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: pi,
              }),
              Object.defineProperty(f, "__emscripten_thread_mailbox_await", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: eo,
              }),
              Wi());
            for (var Gi of [
              [
                "GROWABLE_HEAP_U8",
                function () {
                  return (j(), Z);
                },
              ],
              [
                "GROWABLE_HEAP_F32",
                function () {
                  return (j(), oe);
                },
              ],
            ]) {
              var zi = Gi[0],
                ji = Gi[1];
              Object.defineProperty(f, zi, {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: ji,
              });
            }
            se
              ? (_ = f)
              : (_ = new Promise(function (e, t) {
                  ((K = e), (Q = t));
                }));
            var Ki = async function (n) {
              n in t ||
                Object.defineProperty(t, n, {
                  configurable: !0,
                  get: function () {
                    _e(
                      "Access to module property ('" +
                        n +
                        "') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.",
                    );
                  },
                });
            };
            for (var Qi of Object.keys(f)) await Ki(Qi);
            return p != null ? await _ : _;
          } catch (e) {
            var Xi;
            throw ((Xi = p) == null || Xi.dispose(), e);
          }
        };
      })();
    ((d.BUILD_SHA = s),
      typeof l == "object" && typeof i == "object"
        ? ((i.exports = d), (i.exports.default = d))
        : typeof define == "function" &&
          define.amd &&
          define([], function () {
            return d;
          }));
  },
  34,
);
