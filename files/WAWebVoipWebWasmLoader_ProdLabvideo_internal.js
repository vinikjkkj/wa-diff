__d(
  "WAWebVoipWebWasmLoader_ProdLabvideo_internal",
  [
    "WAWebVoipQplHelpers",
    "WAWebVoipWasmArtifactRegistry",
    "WAWebVoipWebWasmWorkerResource",
    "WorkerBundleResource",
    "WorkerClient",
    "WorkerMessagePort",
    "bx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["type", "__name"],
      s = "b49a1f7c2cfcf89e65ed674565b1cb3947a5bf394bb4ac31531be2a160588975",
      u = null,
      c = r("bx").getURL(r("bx")("78865"), { cacheBreaker: "1796800002649" }),
      d = (function (t) {
        var n =
          (t = globalThis.document) == null || (t = t.currentScript) == null
            ? void 0
            : t.src;
        return async function (t) {
          var a,
            i,
            l = this;
          t === void 0 && (t = {});
          var d;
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
            if (s < 150200)
              throw new Error(
                "This emscripten-generated code requires Safari v" +
                  a(150200) +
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
          var m = t;
          o("WAWebVoipWasmArtifactRegistry").recordSelectedVoipWasmUri(c);
          var p = !!globalThis.window,
            _ = !!globalThis.WorkerGlobalScope,
            f =
              ((a = globalThis.process) == null || (a = a.versions) == null
                ? void 0
                : a.node) &&
              ((i = globalThis.process) == null ? void 0 : i.type) !=
                "renderer",
            g = !p && !f && !_,
            h = m.ENVIRONMENT_IS_PTHREAD || !1;
          h &&
            ($(
              !globalThis.moduleLoaded,
              "module should only be loaded once on each pthread worker",
            ),
            (globalThis.moduleLoaded = !0));
          var y = [],
            C = "./this.program",
            b = function (t, n) {
              throw n;
            };
          _ && (n = self.location.href);
          var v = "";
          function S(e) {
            return m.locateFile ? m.locateFile(e, v) : v + e;
          }
          var R, L;
          if (!g)
            if (p || _) {
              try {
                v = new URL(".", n).href;
              } catch (e) {}
              if (!(globalThis.window || globalThis.WorkerGlobalScope))
                throw new Error(
                  "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
                );
              (_ &&
                (L = function (t) {
                  var e = new XMLHttpRequest();
                  return (
                    e.open("GET", t, !1),
                    (e.responseType = "arraybuffer"),
                    e.send(null),
                    new Uint8Array(e.response)
                  );
                }),
                (R = async function (t) {
                  $(!P(t), "readAsync does not work with file:// URLs");
                  var e = await fetch(t, { credentials: "same-origin" });
                  if (e.ok) return e.arrayBuffer();
                  throw new Error(e.status + " : " + e.url);
                }));
            } else throw new Error("environment detection error");
          var E = console.log.bind(console),
            k = console.error.bind(console);
          ($(
            p || _ || f,
            "Pthreads do not work in this environment yet (need Web Workers, or an alternative to them)",
          ),
            $(
              !f,
              "node environment detected but not enabled at build time.  Add `node` to `-sENVIRONMENT` to enable.",
            ),
            $(
              !g,
              "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.",
            ));
          var I;
          globalThis.WebAssembly || k("no native wasm support detected");
          var T,
            D = !1,
            x;
          function $(e, t) {
            e || de("Assertion failed" + (t ? ": " + t : ""));
          }
          var P = function (t) {
            return t.startsWith("file://");
          };
          function N() {
            var e = _i();
            ($((e & 3) == 0),
              e == 0 && (e += 4),
              ((H(), ee)[e >> 2] = 34821223),
              ((H(), ee)[(e + 4) >> 2] = 2310721022),
              ((H(), ee)[0] = 1668509029));
          }
          function M() {
            if (!D) {
              var e = _i();
              e == 0 && (e += 4);
              var t = (H(), ee)[e >> 2],
                n = (H(), ee)[(e + 4) >> 2];
              ((t != 34821223 || n != 2310721022) &&
                de(
                  "Stack overflow! Stack cookie has been overwritten at " +
                    He(e) +
                    ", expected hex dwords 0x89BACDFE and 0x2135467, but received " +
                    He(n) +
                    " " +
                    He(t),
                ),
                (H(), ee)[0] != 1668509029 &&
                  de(
                    "Runtime error: The application has corrupted its heap memory area (address zero)!",
                  ));
            }
          }
          var w = !0;
          function A() {
            var e;
            (e = console).warn.apply(e, arguments);
          }
          (function () {
            var e = new Int16Array(1),
              t = new Int8Array(e.buffer);
            ((e[0] = 25459),
              (t[0] !== 115 || t[1] !== 99) &&
                de(
                  "Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)",
                ));
          })();
          function F(e) {
            Object.getOwnPropertyDescriptor(m, e) ||
              Object.defineProperty(m, e, {
                configurable: !0,
                set: function () {
                  de(
                    "Attempt to set `Module." +
                      e +
                      "` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'",
                  );
                },
              });
          }
          function O(e) {
            return function () {
              return $(
                !1,
                "call to '" +
                  e +
                  "' via reference taken before Wasm module initialization",
              );
            };
          }
          function B(e) {
            Object.getOwnPropertyDescriptor(m, e) &&
              de(
                "`Module." +
                  e +
                  "` was supplied but `" +
                  e +
                  "` not included in INCOMING_MODULE_JS_API",
              );
          }
          function W(e) {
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
          function q(e) {
            U(e);
          }
          function U(e) {
            h ||
              Object.getOwnPropertyDescriptor(m, e) ||
              Object.defineProperty(m, e, {
                configurable: !0,
                get: function () {
                  var t =
                    "'" +
                    e +
                    "' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)";
                  (W(e) &&
                    (t +=
                      ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                    de(t));
                },
              });
          }
          function V() {
            function e() {
              var e = 0;
              return (
                ae && typeof Za != "undefined" && (e = Za()),
                "w:" + j + ",t:" + He(e) + ":"
              );
            }
            var t = A;
            A = function () {
              for (
                var n = arguments.length, r = new Array(n), o = 0;
                o < n;
                o++
              )
                r[o] = arguments[o];
              return t.apply(void 0, [e()].concat(r));
            };
          }
          V();
          function H() {
            et.buffer != Q.buffer && ie();
          }
          var G,
            z,
            j = 0,
            K = function () {
              return self.startWorker(m);
            },
            Q,
            X,
            Y,
            J,
            Z,
            ee,
            te,
            ne,
            re,
            oe,
            ae = !1;
          function ie() {
            var e = et.buffer;
            ((Q = new Int8Array(e)),
              (Y = new Int16Array(e)),
              (X = new Uint8Array(e)),
              (J = new Uint16Array(e)),
              (Z = new Int32Array(e)),
              (ee = new Uint32Array(e)),
              (te = new Float32Array(e)),
              (ne = new Float64Array(e)),
              (re = new BigInt64Array(e)),
              (oe = new BigUint64Array(e)));
          }
          function le() {
            if (h) {
              ((et = m.wasmMemory), ie());
              return;
            }
            if (m.wasmMemory) et = m.wasmMemory;
            else {
              var e = m.INITIAL_MEMORY || 11534336;
              ($(
                e >= 1048576,
                "INITIAL_MEMORY should be larger than STACK_SIZE, was " +
                  e +
                  "! (STACK_SIZE=1048576)",
              ),
                (et = new WebAssembly.Memory({
                  initial: e / 65536,
                  maximum: 32768,
                  shared: !0,
                })));
            }
            ie();
          }
          $(
            globalThis.Int32Array &&
              globalThis.Float64Array &&
              Int32Array.prototype.subarray &&
              Int32Array.prototype.set,
            "JS engine does not provide full typed array support",
          );
          function se() {
            if (($(!h), m.preRun))
              for (
                typeof m.preRun == "function" && (m.preRun = [m.preRun]);
                m.preRun.length;
              )
                ke(m.preRun.shift());
            (F("preRun"), Le(Ee));
          }
          function ue() {
            if (($(!ae), (ae = !0), h)) return K();
            (M(),
              !m.noFSInit && !Ot.initialized && Ot.init(),
              vt.init(),
              qi.__wasm_call_ctors(),
              (Ot.ignorePermissions = !1));
          }
          function ce() {
            if ((M(), !h)) {
              if (m.postRun)
                for (
                  typeof m.postRun == "function" && (m.postRun = [m.postRun]);
                  m.postRun.length;
                )
                  je(m.postRun.shift());
              (F("postRun"), Le(ze));
            }
          }
          function de(e) {
            var t;
            ((t = m.onAbort) == null || t.call(m, e),
              (e = "Aborted(" + e + ")"),
              k(e),
              (D = !0),
              ae && vi());
            var n = new WebAssembly.RuntimeError(e);
            throw (z == null || z(n), n);
          }
          function me(e, t) {
            return function () {
              $(
                ae,
                "native function `" +
                  e +
                  "` called before runtime initialization",
              );
              var n = qi[e];
              return (
                $(n, "exported native function `" + e + "` not found"),
                $(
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
          var pe = c;
          function _e() {
            return S("wa_voip_shared.wasm");
          }
          function fe(e) {
            if (e == pe && I) return new Uint8Array(I);
            if (L) return L(e);
            throw "both async and sync fetching of the wasm failed";
          }
          async function ge(e) {
            if (!I)
              try {
                var t = await R(e);
                return new Uint8Array(t);
              } catch (e) {}
            return fe(e);
          }
          async function he(e, t) {
            try {
              var n = await ge(e),
                r = await WebAssembly.instantiate(n, t);
              return r;
            } catch (t) {
              (k("failed to asynchronously prepare wasm: " + t),
                P(e) &&
                  k(
                    "warning: Loading from a file URI (" +
                      e +
                      ") is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing",
                  ),
                de(t));
            }
          }
          async function ye(e, t, n) {
            if (!e)
              try {
                var r = fetch(t, { credentials: "same-origin" }),
                  o = await WebAssembly.instantiateStreaming(r, n);
                return o;
              } catch (e) {
                (k("wasm streaming compile failed: " + e),
                  k("falling back to ArrayBuffer instantiation"));
              }
            return he(t, n);
          }
          function Ce() {
            Ai();
            var e = { env: wi, wasi_snapshot_preview1: wi };
            return e;
          }
          async function be() {
            function e(e, t) {
              return (
                (qi = e.exports),
                Je(qi._emscripten_tls_init),
                Mi(qi),
                (T = t),
                o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                  o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_FETCH_END,
                ),
                qi
              );
            }
            o("WAWebVoipQplHelpers").voipInitQplAddPoint(
              o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_FETCH_START,
            );
            var t = m;
            function n(n) {
              return (
                $(
                  m === t,
                  "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?",
                ),
                (t = null),
                e(n.instance, n.module)
              );
            }
            var r = Ce();
            if (m.instantiateWasm)
              return new Promise(function (t, n) {
                try {
                  m.instantiateWasm(r, function (n, r) {
                    t(e(n, r));
                  });
                } catch (e) {
                  (k("Module.instantiateWasm callback failed with error: " + e),
                    n(e));
                }
              });
            if (h) {
              $(T, "wasmModule should have been received via postMessage");
              var a = new WebAssembly.Instance(T, Ce());
              return e(a, T);
            }
            pe != null || (pe = _e());
            var i = await ye(I, pe, r),
              l = n(i);
            return l;
          }
          var ve = function (t) {
              ((this.name = "ExitStatus"),
                (this.message = "Program terminated with exit(" + t + ")"),
                (this.status = t));
            },
            Se = function (t) {
              (t.terminate(),
                t.removeAllMessageListeners("cmd"),
                t.addMessageListener("cmd", function (e) {
                  var n = e.cmd;
                  k(
                    'received "' +
                      n +
                      '" command from terminated worker: ' +
                      t.workerID,
                  );
                }));
            },
            Re = function (t) {
              ($(
                !h,
                "Internal Error! cleanupThread() can only ever be called from main application thread!",
              ),
                $(t, "Internal Error! Null pthread_ptr in cleanupThread!"));
              var e = Ge.pthreads[t];
              ($(e), Ge.returnWorkerToPool(e));
            },
            Le = function (t) {
              for (; t.length > 0; ) t.shift()(m);
            },
            Ee = [],
            ke = function (t) {
              return Ee.push(t);
            },
            Ie = 0,
            Te = null,
            De = {},
            xe = null,
            $e = function (t) {
              var e;
              if (
                (Ie--,
                (e = m.monitorRunDependencies) == null || e.call(m, Ie),
                $(t, "removeRunDependency requires an ID"),
                $(De[t]),
                delete De[t],
                Ie == 0 &&
                  (xe !== null && (clearInterval(xe), (xe = null)), Te))
              ) {
                var n = Te;
                ((Te = null), n());
              }
            },
            Pe = function (t) {
              var e;
              (Ie++,
                (e = m.monitorRunDependencies) == null || e.call(m, Ie),
                $(t, "addRunDependency requires an ID"),
                $(!De[t]),
                (De[t] = 1),
                xe === null &&
                  globalThis.setInterval &&
                  (xe = setInterval(function () {
                    if (D) {
                      (clearInterval(xe), (xe = null));
                      return;
                    }
                    var e = !1;
                    for (var t in De)
                      (e || ((e = !0), k("still waiting on run dependencies:")),
                        k("dependency: " + t));
                    e && k("(end of list)");
                  }, 1e4)));
            },
            Ne = function (t) {
              ($(
                !h,
                "Internal Error! spawnThread() can only ever be called from main application thread!",
              ),
                $(t.pthread_ptr, "Internal error, no pthread ptr!"));
              var e = Ge.getNewWorker();
              if (!e) return 6;
              ($(!e.pthread_ptr, "Internal error!"),
                Ge.runningWorkers.push(e),
                (Ge.pthreads[t.pthread_ptr] = e),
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
            Me = 0,
            we = function () {
              return Ye || Me > 0;
            },
            Ae = function () {
              return Ii();
            },
            Fe = function (t) {
              return Ei(t);
            },
            Oe = function (t) {
              return ki(t);
            },
            Be = function (t, n, r) {
              for (
                var e = (arguments.length <= 3 ? 0 : arguments.length - 3) * 2,
                  o = Ae(),
                  a = Oe(e * 8),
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
                  ? (((H(), re)[i + 2 * l] = BigInt(1)),
                    ((H(), re)[i + 2 * l + 1] = s))
                  : (((H(), re)[i + 2 * l] = BigInt(0)),
                    ((H(), ne)[i + 2 * l + 1] = s));
              }
              var u = gi(t, n, e, a, r);
              return (Fe(o), u);
            };
          function We(e) {
            if (h) return Be(0, 0, 1, e);
            if (((x = e), !we())) {
              var t;
              (Ge.terminateAllThreads(),
                (t = m.onExit) == null || t.call(m, e),
                (D = !0));
            }
            b(e, new ve(e));
          }
          function qe(e) {
            if (h) return Be(1, 0, 0, e);
            Ve(e);
          }
          var Ue = function (t, n) {
              if (((x = t), Wi(), h)) throw ($(!n), qe(t), "unwind");
              if (we() && !n) {
                var e =
                  "program exited (with status: " +
                  t +
                  "), but keepRuntimeAlive() is set (counter=" +
                  Me +
                  ") due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)";
                (z == null || z(e), k(e));
              }
              We(t);
            },
            Ve = Ue,
            He = function (t) {
              return (
                $(
                  typeof t == "number",
                  "ptrToString expects a number, got " + typeof t,
                ),
                (t >>>= 0),
                "0x" + t.toString(16).padStart(8, "0")
              );
            },
            Ge = {
              unusedWorkers: [],
              runningWorkers: [],
              tlsInitFunctions: [],
              pthreads: {},
              nextWorkerID: 1,
              init: function () {
                h || Ge.initMainThread();
              },
              initMainThread: function () {
                var e =
                  typeof m.pthreadPoolSizeOverride == "number"
                    ? m.pthreadPoolSizeOverride
                    : 20;
                for (
                  o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                    o("WAWebVoipQplHelpers").VoipInitQplPoint
                      .WORKER_POOL_ALLOC_START,
                  );
                  e--;
                )
                  Ge.allocateUnusedWorker();
                ke(function () {
                  Pe("loading-workers");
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
                            for (var u of Ge.unusedWorkers)
                              u.loaded ? l.push(u) : s.push(u);
                            for (var u of s)
                              try {
                                Se(u);
                              } catch (e) {
                                k(
                                  "voip: ThreadPoolManager: failed to terminate timed-out pthread worker " +
                                    u.workerID +
                                    ": " +
                                    e,
                                );
                              }
                            ((n = s.length),
                              (Ge.unusedWorkers = l),
                              k(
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
                          ($e("loading-workers"),
                            o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                              o("WAWebVoipQplHelpers").VoipInitQplPoint
                                .WORKER_POOL_ALLOC_END,
                              {
                                bool: { worker_pool_alloc_timed_out: a },
                                int: {
                                  worker_pool_ready_count:
                                    Ge.unusedWorkers.length,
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
                  Ge.loadWasmModuleToAllWorkers().then(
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
                $(
                  !h,
                  "Internal Error! terminateAllThreads() can only ever be called from main application thread!",
                );
                for (var e of Ge.runningWorkers) Se(e);
                for (var e of Ge.unusedWorkers) Se(e);
                ((Ge.unusedWorkers = []),
                  (Ge.runningWorkers = []),
                  (Ge.pthreads = {}));
              },
              returnWorkerToPool: function (t) {
                var e = t.pthread_ptr;
                (delete Ge.pthreads[e],
                  Ge.unusedWorkers.push(t),
                  Ge.runningWorkers.splice(Ge.runningWorkers.indexOf(t), 1),
                  (t.pthread_ptr = 0),
                  hi(e));
              },
              threadInitTLS: function () {
                Ge.tlsInitFunctions.forEach(function (e) {
                  return e();
                });
              },
              loadWasmModuleToWorker: function (n) {
                return new Promise(function (t) {
                  (n.addMessageListener("cmd", function (e) {
                    var r = e,
                      o = r.cmd;
                    if (r.targetThread && r.targetThread != Za()) {
                      var a = Ge.pthreads[r.targetThread];
                      a
                        ? a.postMessage(
                            babelHelpers.extends({}, r, { type: "cmd" }),
                            r.transferList,
                          )
                        : k(
                            'Internal error! Worker sent a message "' +
                              o +
                              '" to target pthread ' +
                              r.targetThread +
                              ", but that thread no longer exists!",
                          );
                      return;
                    }
                    if (o === "checkMailbox") Jr();
                    else if (o === "spawnThread") Ne(r);
                    else if (o === "cleanupThread")
                      Xr(function () {
                        return Re(r.thread);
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
                      if (Fi && typeof m.onPthreadGlueFailure == "function")
                        m.onPthreadGlueFailure(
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
                          de(i);
                        } catch (e) {}
                    } else
                      o === "wasmGlueBuildSkewObserved"
                        ? typeof m.onWasmGlueBuildSkewObserved == "function" &&
                          m.onWasmGlueBuildSkewObserved(r)
                        : o === "loaded"
                          ? ((n.loaded = !0), t(n))
                          : r.target === "setimmediate"
                            ? n.postMessage(
                                babelHelpers.extends({}, r, { type: "cmd" }),
                              )
                            : o === "callHandler"
                              ? m[r.handler].apply(m, r.args)
                              : o && k("worker sent an unknown command " + o);
                  }),
                    n.addMessageListener(
                      "waWasmWorkerCompatibleCallback",
                      function (t) {
                        var n = t.type,
                          r = t.__name,
                          o = babelHelpers.objectWithoutPropertiesLoose(t, e);
                        l.WhatsAppVoipWasmWorkerCompatibleCallbacks[r](o);
                      },
                    ),
                    (n.onerror = function (e) {
                      var t = "worker sent an error!";
                      throw (
                        n.pthread_ptr &&
                          (t =
                            "Pthread " + He(n.pthread_ptr) + " sent an error!"),
                        k(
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
                    $(
                      et instanceof WebAssembly.Memory,
                      "WebAssembly memory should have been loaded by now!",
                    ),
                    $(
                      T instanceof WebAssembly.Module,
                      "WebAssembly Module should have been loaded by now!",
                    ));
                  var r = [],
                    o = ["onExit", "onAbort", "print", "printErr"];
                  for (var a of o) m.propertyIsEnumerable(a) && r.push(a);
                  n.postMessage({
                    cmd: "load",
                    handlers: r,
                    wasmMemory: et,
                    wasmModule: T,
                    workerID: n.workerID,
                    wasmVariant: "prod-labvideo",
                    expectedBuildSha: s,
                    pinnedWorkerGlueUrl:
                      m.pinWorkerGlue === !0 && typeof u == "string" ? u : null,
                    type: "cmd",
                  });
                });
              },
              loadWasmModuleToAllWorkers: async function () {
                if (!h) {
                  var e = Promise.all(
                    Ge.unusedWorkers.map(Ge.loadWasmModuleToWorker),
                  );
                  return e;
                }
              },
              allocateUnusedWorker: function () {
                var e,
                  t = o("WorkerBundleResource").createDedicatedWebWorker(
                    r("WAWebVoipWebWasmWorkerResource"),
                  );
                ((e = new (o("WorkerMessagePort").WorkerMessagePort)(
                  t,
                  "WAWebVoipWebWasmWorker",
                )),
                  o("WorkerClient").init(e),
                  (e.workerID = Ge.nextWorkerID++),
                  Ge.unusedWorkers.push(e));
              },
              getNewWorker: function () {
                return (
                  Ge.unusedWorkers.length == 0 &&
                    (k(
                      "Tried to spawn a new thread, but the thread pool is exhausted.\nThis might result in a deadlock unless some threads eventually exit or the code explicitly breaks out to the event loop.\nIf you want to increase the pool size, use setting `-sPTHREAD_POOL_SIZE=...`.\nIf you want to throw an explicit error instead of the risk of deadlocking in those cases, use setting `-sPTHREAD_POOL_SIZE_STRICT=2`.",
                    ),
                    Ge.allocateUnusedWorker(),
                    Ge.loadWasmModuleToWorker(Ge.unusedWorkers[0])),
                  Ge.unusedWorkers.pop()
                );
              },
            },
            ze = [],
            je = function (t) {
              return ze.push(t);
            };
          function Ke(e) {
            var t = (H(), ee)[(e + 52) >> 2],
              n = (H(), ee)[(e + 56) >> 2],
              r = t - n;
            ($(t != 0),
              $(r != 0),
              $(t > r, "stackHigh must be higher then stackLow"),
              Ri(t, r),
              Fe(t),
              N());
          }
          var Qe = function (t) {
              return Ni.get(t);
            },
            Xe = function (t, n) {
              ((Me = 0), (Ye = 0));
              var e = Qe(t)(n);
              M();
              function r(e) {
                if (we()) {
                  x = e;
                  return;
                }
                yi(e);
              }
              r(e);
            },
            Ye = !0,
            Je = function (t) {
              return Ge.tlsInitFunctions.push(t);
            },
            Ze = function (t) {
              (Ze.shown || (Ze.shown = {}),
                Ze.shown[t] || ((Ze.shown[t] = 1), k(t)));
            },
            et,
            tt = new TextDecoder(),
            nt = function (t, n, r, o) {
              var e = n + r;
              if (o) return e;
              for (; t[n] && !(n >= e); ) ++n;
              return n;
            },
            rt = function (t, n, r) {
              if (
                ($(
                  typeof t == "number",
                  "UTF8ToString expects a number (got " + typeof t + ")",
                ),
                !t)
              )
                return "";
              var e = nt((H(), X), t, n, r);
              return tt.decode((H(), X).slice(t, e));
            },
            ot = function (t, n, r, o) {
              return de(
                "Assertion failed: " +
                  rt(t) +
                  ", at: " +
                  [
                    n ? rt(n) : "unknown filename",
                    r,
                    o ? rt(o) : "unknown function",
                  ],
              );
            },
            at = function (t, n) {
              return Qe(t)(n);
            };
          function it(e, t, n, r) {
            return h ? Be(2, 0, 1, e, t, n, r) : st(e, t, n, r);
          }
          var lt = function () {
              return !!globalThis.SharedArrayBuffer;
            },
            st = function (t, n, r, o) {
              if (!lt())
                return (
                  A(
                    "pthread_create: environment does not support SharedArrayBuffer, pthreads are not available",
                  ),
                  6
                );
              var e = [],
                a = 0;
              if (h && (e.length === 0 || a)) return it(t, n, r, o);
              var i = {
                startRoutine: r,
                pthread_ptr: t,
                arg: o,
                transferList: e,
              };
              return h
                ? ((i.cmd = "spawnThread"),
                  postMessage(babelHelpers.extends({}, i, { type: "cmd" }), e),
                  0)
                : Ne(i);
            },
            ut = function () {
              $(Bt.varargs != null);
              var e = (H(), Z)[+Bt.varargs >> 2];
              return ((Bt.varargs += 4), e);
            },
            ct = ut,
            dt = {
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
                var e = dt.isAbs(t),
                  n = t.slice(-1) === "/";
                return (
                  (t = dt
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
                var e = dt.splitPath(t),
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
                return dt.normalize(t.join("/"));
              },
              join2: function (t, n) {
                return dt.normalize(t + "/" + n);
              },
            },
            mt = function () {
              return function (e) {
                return e.set(
                  crypto.getRandomValues(new Uint8Array(e.byteLength)),
                );
              };
            },
            pt = function (t) {
              (pt = mt())(t);
            },
            _t = {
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
                      : Ot.cwd();
                  if (typeof r != "string")
                    throw new TypeError(
                      "Arguments to path.resolve must be strings",
                    );
                  if (!r) return "";
                  ((e = r + "/" + e), (t = dt.isAbs(r)));
                }
                return (
                  (e = dt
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
                ((t = _t.resolve(t).slice(1)), (n = _t.resolve(n).slice(1)));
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
            ft = function (t, n, r, o) {
              n === void 0 && (n = 0);
              var e = nt(t, n, r, o);
              return tt.decode(
                t.buffer ? t.slice(n, e) : new Uint8Array(t.slice(n, e)),
              );
            },
            gt = [],
            ht = function (t) {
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
            yt = function (t, n, r, o) {
              if (
                ($(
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
                    Ze(
                      "Invalid Unicode code point " +
                        He(l) +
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
            Ct = function (t, n, r) {
              var e = r > 0 ? r : ht(t) + 1,
                o = new Array(e),
                a = yt(t, o, 0, o.length);
              return (n && (o.length = a), o);
            },
            bt = function () {
              if (!gt.length) {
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
                gt = Ct(t, !0);
              }
              return gt.shift();
            },
            vt = {
              ttys: [],
              init: function () {},
              shutdown: function () {},
              register: function (t, n) {
                ((vt.ttys[t] = { input: [], output: [], ops: n }),
                  Ot.registerDevice(t, vt.stream_ops));
              },
              stream_ops: {
                open: function (t) {
                  var e = vt.ttys[t.node.rdev];
                  if (!e) throw new Ot.ErrnoError(43);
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
                    throw new Ot.ErrnoError(60);
                  for (var e = 0, i = 0; i < o; i++) {
                    var l;
                    try {
                      l = t.tty.ops.get_char(t.tty);
                    } catch (e) {
                      throw new Ot.ErrnoError(29);
                    }
                    if (l === void 0 && e === 0) throw new Ot.ErrnoError(6);
                    if (l == null) break;
                    (e++, (n[r + i] = l));
                  }
                  return (e && (t.node.atime = Date.now()), e);
                },
                write: function (t, n, r, o, a) {
                  if (!t.tty || !t.tty.ops.put_char)
                    throw new Ot.ErrnoError(60);
                  try {
                    for (var e = 0; e < o; e++)
                      t.tty.ops.put_char(t.tty, n[r + e]);
                  } catch (e) {
                    throw new Ot.ErrnoError(29);
                  }
                  return (o && (t.node.mtime = t.node.ctime = Date.now()), e);
                },
              },
              default_tty_ops: {
                get_char: function (t) {
                  return bt();
                },
                put_char: function (t, n) {
                  n === null || n === 10
                    ? (E(ft(t.output)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  var e;
                  ((e = t.output) == null ? void 0 : e.length) > 0 &&
                    (E(ft(t.output)), (t.output = []));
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
                    ? (k(ft(t.output)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  var e;
                  ((e = t.output) == null ? void 0 : e.length) > 0 &&
                    (k(ft(t.output)), (t.output = []));
                },
              },
            },
            St = function (t, n) {
              return (H(), X).fill(0, t, t + n);
            },
            Rt = function (t, n) {
              return (
                $(n, "alignment argument is required"),
                Math.ceil(t / n) * n
              );
            },
            Lt = function (t) {
              t = Rt(t, 65536);
              var e = di(65536, t);
              return (e && St(e, t), e);
            },
            Et = {
              ops_table: null,
              mount: function (t) {
                return Et.createNode(null, "/", 16895, 0);
              },
              createNode: function (t, n, r, o) {
                if (Ot.isBlkdev(r) || Ot.isFIFO(r)) throw new Ot.ErrnoError(63);
                Et.ops_table ||
                  (Et.ops_table = {
                    dir: {
                      node: {
                        getattr: Et.node_ops.getattr,
                        setattr: Et.node_ops.setattr,
                        lookup: Et.node_ops.lookup,
                        mknod: Et.node_ops.mknod,
                        rename: Et.node_ops.rename,
                        unlink: Et.node_ops.unlink,
                        rmdir: Et.node_ops.rmdir,
                        readdir: Et.node_ops.readdir,
                        symlink: Et.node_ops.symlink,
                      },
                      stream: { llseek: Et.stream_ops.llseek },
                    },
                    file: {
                      node: {
                        getattr: Et.node_ops.getattr,
                        setattr: Et.node_ops.setattr,
                      },
                      stream: {
                        llseek: Et.stream_ops.llseek,
                        read: Et.stream_ops.read,
                        write: Et.stream_ops.write,
                        mmap: Et.stream_ops.mmap,
                        msync: Et.stream_ops.msync,
                      },
                    },
                    link: {
                      node: {
                        getattr: Et.node_ops.getattr,
                        setattr: Et.node_ops.setattr,
                        readlink: Et.node_ops.readlink,
                      },
                      stream: {},
                    },
                    chrdev: {
                      node: {
                        getattr: Et.node_ops.getattr,
                        setattr: Et.node_ops.setattr,
                      },
                      stream: Ot.chrdev_stream_ops,
                    },
                  });
                var e = Ot.createNode(t, n, r, o);
                return (
                  Ot.isDir(e.mode)
                    ? ((e.node_ops = Et.ops_table.dir.node),
                      (e.stream_ops = Et.ops_table.dir.stream),
                      (e.contents = {}))
                    : Ot.isFile(e.mode)
                      ? ((e.node_ops = Et.ops_table.file.node),
                        (e.stream_ops = Et.ops_table.file.stream),
                        (e.usedBytes = 0),
                        (e.contents = null))
                      : Ot.isLink(e.mode)
                        ? ((e.node_ops = Et.ops_table.link.node),
                          (e.stream_ops = Et.ops_table.link.stream))
                        : Ot.isChrdev(e.mode) &&
                          ((e.node_ops = Et.ops_table.chrdev.node),
                          (e.stream_ops = Et.ops_table.chrdev.stream)),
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
                    (e.dev = Ot.isChrdev(t.mode) ? t.id : 1),
                    (e.ino = t.id),
                    (e.mode = t.mode),
                    (e.nlink = 1),
                    (e.uid = 0),
                    (e.gid = 0),
                    (e.rdev = t.rdev),
                    Ot.isDir(t.mode)
                      ? (e.size = 4096)
                      : Ot.isFile(t.mode)
                        ? (e.size = t.usedBytes)
                        : Ot.isLink(t.mode)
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
                  n.size !== void 0 && Et.resizeFileStorage(t, n.size);
                },
                lookup: function (t, n) {
                  throw new Ot.ErrnoError(44);
                },
                mknod: function (t, n, r, o) {
                  return Et.createNode(t, n, r, o);
                },
                rename: function (t, n, r) {
                  var e;
                  try {
                    e = Ot.lookupNode(n, r);
                  } catch (e) {}
                  if (e) {
                    if (Ot.isDir(t.mode))
                      for (var o in e.contents) throw new Ot.ErrnoError(55);
                    Ot.hashRemoveNode(e);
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
                  var e = Ot.lookupNode(t, n);
                  for (var r in e.contents) throw new Ot.ErrnoError(55);
                  (delete t.contents[n], (t.ctime = t.mtime = Date.now()));
                },
                readdir: function (t) {
                  return [".", ".."].concat(Object.keys(t.contents));
                },
                symlink: function (t, n, r) {
                  var e = Et.createNode(t, n, 41471, 0);
                  return ((e.link = r), e);
                },
                readlink: function (t) {
                  if (!Ot.isLink(t.mode)) throw new Ot.ErrnoError(28);
                  return t.link;
                },
              },
              stream_ops: {
                read: function (t, n, r, o, a) {
                  var e = t.node.contents;
                  if (a >= t.node.usedBytes) return 0;
                  var i = Math.min(t.node.usedBytes - a, o);
                  if (($(i >= 0), i > 8 && e.subarray))
                    n.set(e.subarray(a, a + i), r);
                  else for (var l = 0; l < i; l++) n[r + l] = e[a + l];
                  return i;
                },
                write: function (t, n, r, o, a, i) {
                  if (
                    ($(!(n instanceof ArrayBuffer)),
                    n.buffer === (H(), Q).buffer && (i = !1),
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
                        $(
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
                    (Et.expandFileStorage(e, a + o),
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
                        Ot.isFile(t.node.mode) &&
                        (e += t.node.usedBytes),
                    e < 0)
                  )
                    throw new Ot.ErrnoError(28);
                  return e;
                },
                mmap: function (t, n, r, o, a) {
                  if (!Ot.isFile(t.node.mode)) throw new Ot.ErrnoError(43);
                  var e,
                    i,
                    l = t.node.contents;
                  if (!(a & 2) && l && l.buffer === (H(), Q).buffer)
                    ((i = !1), (e = l.byteOffset));
                  else {
                    if (((i = !0), (e = Lt(n)), !e))
                      throw new Ot.ErrnoError(48);
                    l &&
                      ((r > 0 || r + n < l.length) &&
                        (l.subarray
                          ? (l = l.subarray(r, r + n))
                          : (l = Array.prototype.slice.call(l, r, r + n))),
                      (H(), Q).set(l, e));
                  }
                  return { ptr: e, allocated: i };
                },
                msync: function (t, n, r, o, a) {
                  return (Et.stream_ops.write(t, n, 0, o, r, !1), 0);
                },
              },
            },
            kt = function (t) {
              var e = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 },
                n = e[t];
              if (typeof n == "undefined")
                throw new Error("Unknown file open mode: " + t);
              return n;
            },
            It = function (t, n) {
              var e = 0;
              return (t && (e |= 365), n && (e |= 146), e);
            },
            Tt = {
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
                  $(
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
                  ((t.idbPersistState = "idb"), Tt.syncfs(t, !1, e));
                }
                t.idbPersistState
                  ? t.idbPersistState === "idb" && (t.idbPersistState = "again")
                  : (t.idbPersistState = setTimeout(n, 0));
              },
              mount: function (t) {
                var e,
                  n = Et.mount(t);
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
                              (Tt.queuePersist(t.idbfs_mount),
                              (t.isModified = !1)),
                            t.memfs_stream_ops.close)
                          )
                            return t.memfs_stream_ops.close(e);
                        }),
                        Tt.queuePersist(n.mount),
                        i
                      );
                    }),
                    (n.node_ops.rmdir = function () {
                      return (
                        Tt.queuePersist(n.mount),
                        r.rmdir.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.symlink = function () {
                      return (
                        Tt.queuePersist(n.mount),
                        r.symlink.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.unlink = function () {
                      return (
                        Tt.queuePersist(n.mount),
                        r.unlink.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.rename = function () {
                      return (
                        Tt.queuePersist(n.mount),
                        r.rename.apply(r, arguments)
                      );
                    }));
                }
                return n;
              },
              syncfs: function (t, n, r) {
                Tt.getLocalSet(t, function (e, o) {
                  if (e) return r(e);
                  Tt.getRemoteSet(t, function (e, t) {
                    if (e) return r(e);
                    var a = n ? t : o,
                      i = n ? o : t;
                    Tt.reconcile(a, i, r);
                  });
                });
              },
              quit: function () {
                for (var e of Object.values(Tt.dbs)) e.close();
                Tt.dbs = {};
              },
              getDB: function (t, n) {
                var e = Tt.dbs[t];
                if (e) return n(null, e);
                var r;
                try {
                  r = Tt.indexedDB().open(t, Tt.DB_VERSION);
                } catch (e) {
                  return n(e);
                }
                if (!r) return n("Unable to connect to IndexedDB");
                ((r.onupgradeneeded = function (e) {
                  var t = e.target.result,
                    n = e.target.transaction,
                    r;
                  (t.objectStoreNames.contains(Tt.DB_STORE_NAME)
                    ? (r = n.objectStore(Tt.DB_STORE_NAME))
                    : (r = t.createObjectStore(Tt.DB_STORE_NAME)),
                    r.indexNames.contains("timestamp") ||
                      r.createIndex("timestamp", "timestamp", { unique: !1 }));
                }),
                  (r.onsuccess = function () {
                    ((e = r.result), (Tt.dbs[t] = e), n(null, e));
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
                    return dt.join2(e, t);
                  };
                }
                for (
                  var a = Ot.readdir(t.mountpoint)
                    .filter(r)
                    .map(o(t.mountpoint));
                  a.length;
                ) {
                  var i = a.pop(),
                    l;
                  try {
                    l = Ot.stat(i);
                  } catch (e) {
                    return n(e);
                  }
                  (Ot.isDir(l.mode) &&
                    a.push.apply(a, Ot.readdir(i).filter(r).map(o(i))),
                    (e[i] = { timestamp: l.mtime }));
                }
                return n(null, { type: "local", entries: e });
              },
              getRemoteSet: function (t, n) {
                var e = {};
                Tt.getDB(t.mountpoint, function (t, r) {
                  if (t) return n(t);
                  try {
                    var o = r.transaction([Tt.DB_STORE_NAME], "readonly");
                    o.onerror = function (e) {
                      (n(e.target.error), e.preventDefault());
                    };
                    var a = o.objectStore(Tt.DB_STORE_NAME),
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
                  var o = Ot.lookupPath(t);
                  ((r = o.node), (e = Ot.stat(t)));
                } catch (e) {
                  return n(e);
                }
                return Ot.isDir(e.mode)
                  ? n(null, { timestamp: e.mtime, mode: e.mode })
                  : Ot.isFile(e.mode)
                    ? ((r.contents = Et.getFileDataAsTypedArray(r)),
                      n(null, {
                        timestamp: e.mtime,
                        mode: e.mode,
                        contents: r.contents,
                      }))
                    : n(new Error("node type not supported"));
              },
              storeLocalEntry: function (t, n, r) {
                try {
                  if (Ot.isDir(n.mode)) Ot.mkdirTree(t, n.mode);
                  else if (Ot.isFile(n.mode))
                    Ot.writeFile(t, n.contents, { canOwn: !0 });
                  else return r(new Error("node type not supported"));
                  (Ot.chmod(t, n.mode), Ot.utime(t, n.timestamp, n.timestamp));
                } catch (e) {
                  return r(e);
                }
                r(null);
              },
              removeLocalEntry: function (t, n) {
                try {
                  var e = Ot.stat(t);
                  Ot.isDir(e.mode)
                    ? Ot.rmdir(t)
                    : Ot.isFile(e.mode) && Ot.unlink(t);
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
                  m = d.transaction([Tt.DB_STORE_NAME], "readwrite"),
                  p = m.objectStore(Tt.DB_STORE_NAME);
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
                    ? Tt.loadRemoteEntry(p, t, function (e, n) {
                        if (e) return _(e);
                        Tt.storeLocalEntry(t, n, _);
                      })
                    : Tt.loadLocalEntry(t, function (e, n) {
                        if (e) return _(e);
                        Tt.storeRemoteEntry(p, t, n, _);
                      });
                };
                for (var g of o.sort()) f(g);
                for (var h of u.sort().reverse())
                  n.type === "local"
                    ? Tt.removeLocalEntry(h, _)
                    : Tt.removeRemoteEntry(p, h, _);
              },
            },
            Dt = function (t) {
              return rt(ri(t));
            },
            xt = {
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
            $t = async function (t) {
              var e = await R(t);
              return (
                $(e, 'Loading data file "' + t + '" failed (no arrayBuffer).'),
                new Uint8Array(e)
              );
            },
            Pt = function () {
              return Ot.createDataFile.apply(Ot, arguments);
            },
            Nt = function (t) {
              for (var e = t; ; ) {
                if (!De[t]) return t;
                t = e + Math.random();
              }
            },
            Mt = [],
            wt = async function (t, n) {
              typeof Browser != "undefined" && Browser.init();
              for (var e of Mt)
                if (e.canHandle(n))
                  return (
                    $(
                      e.handle.constructor.name === "AsyncFunction",
                      "Filesystem plugin handlers must be async functions (See #24914)",
                    ),
                    e.handle(t, n)
                  );
              return t;
            },
            At = async function (t, n, r, o, a, i, l, s) {
              var e = n ? _t.resolve(dt.join2(t, n)) : t,
                u = Nt("cp " + e);
              Pe(u);
              try {
                var c = r;
                (typeof r == "string" && (c = await $t(r)),
                  (c = await wt(c, e)),
                  s == null || s(),
                  i || Pt(t, n, c, o, a, l));
              } finally {
                $e(u);
              }
            },
            Ft = function (t, n, r, o, a, i, l, s, u, c) {
              At(t, n, r, o, a, s, u, c).then(i).catch(l);
            },
            Ot = {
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
                  ((n = e.call(this, ae ? Dt(t) : "") || this),
                    (n.name = "ErrnoError"),
                    (n.errno = t));
                  for (var r in xt)
                    if (xt[r] === t) {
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
                    (this.id = Ot.nextInode++),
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
                      return Ot.isDir(this.mode);
                    },
                  },
                  {
                    key: "isDevice",
                    get: function () {
                      return Ot.isChrdev(this.mode);
                    },
                  },
                ]);
              })(),
              lookupPath: function (t, n) {
                var e, r;
                if ((n === void 0 && (n = {}), !t)) throw new Ot.ErrnoError(44);
                ((r = (e = n).follow_mount) != null || (e.follow_mount = !0),
                  dt.isAbs(t) || (t = Ot.cwd() + "/" + t));
                e: for (var o = 0; o < 40; o++) {
                  for (
                    var a = t.split("/").filter(function (e) {
                        return !!e;
                      }),
                      i = Ot.root,
                      l = "/",
                      s = 0;
                    s < a.length;
                    s++
                  ) {
                    var u = s === a.length - 1;
                    if (u && n.parent) break;
                    if (a[s] !== ".") {
                      if (a[s] === "..") {
                        if (((l = dt.dirname(l)), Ot.isRoot(i))) {
                          ((t = l + "/" + a.slice(s + 1).join("/")), o--);
                          continue e;
                        } else i = i.parent;
                        continue;
                      }
                      l = dt.join2(l, a[s]);
                      try {
                        i = Ot.lookupNode(i, a[s]);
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
                        (Ot.isMountpoint(i) &&
                          (!u || n.follow_mount) &&
                          (i = i.mounted.root),
                        Ot.isLink(i.mode) && (!u || n.follow))
                      ) {
                        if (!i.node_ops.readlink) throw new Ot.ErrnoError(52);
                        var c = i.node_ops.readlink(i);
                        (dt.isAbs(c) || (c = dt.dirname(l) + "/" + c),
                          (t = c + "/" + a.slice(s + 1).join("/")));
                        continue e;
                      }
                    }
                  }
                  return { path: l, node: i };
                }
                throw new Ot.ErrnoError(32);
              },
              getPath: function (t) {
                for (var e; ; ) {
                  if (Ot.isRoot(t)) {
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
                return ((t + e) >>> 0) % Ot.nameTable.length;
              },
              hashAddNode: function (t) {
                var e = Ot.hashName(t.parent.id, t.name);
                ((t.name_next = Ot.nameTable[e]), (Ot.nameTable[e] = t));
              },
              hashRemoveNode: function (t) {
                var e = Ot.hashName(t.parent.id, t.name);
                if (Ot.nameTable[e] === t) Ot.nameTable[e] = t.name_next;
                else
                  for (var n = Ot.nameTable[e]; n; ) {
                    if (n.name_next === t) {
                      n.name_next = t.name_next;
                      break;
                    }
                    n = n.name_next;
                  }
              },
              lookupNode: function (t, n) {
                var e = Ot.mayLookup(t);
                if (e) throw new Ot.ErrnoError(e);
                for (
                  var r = Ot.hashName(t.id, n), o = Ot.nameTable[r];
                  o;
                  o = o.name_next
                ) {
                  var a = o.name;
                  if (o.parent.id === t.id && a === n) return o;
                }
                return Ot.lookup(t, n);
              },
              createNode: function (t, n, r, o) {
                $(typeof t == "object");
                var e = new Ot.FSNode(t, n, r, o);
                return (Ot.hashAddNode(e), e);
              },
              destroyNode: function (t) {
                Ot.hashRemoveNode(t);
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
                return Ot.ignorePermissions
                  ? 0
                  : (n.includes("r") && !(t.mode & 292)) ||
                      (n.includes("w") && !(t.mode & 146)) ||
                      (n.includes("x") && !(t.mode & 73))
                    ? 2
                    : 0;
              },
              mayLookup: function (t) {
                if (!Ot.isDir(t.mode)) return 54;
                var e = Ot.nodePermissions(t, "x");
                return e || (t.node_ops.lookup ? 0 : 2);
              },
              mayCreate: function (t, n) {
                if (!Ot.isDir(t.mode)) return 54;
                try {
                  var e = Ot.lookupNode(t, n);
                  return 20;
                } catch (e) {}
                return Ot.nodePermissions(t, "wx");
              },
              mayDelete: function (t, n, r) {
                var e;
                try {
                  e = Ot.lookupNode(t, n);
                } catch (e) {
                  return e.errno;
                }
                var o = Ot.nodePermissions(t, "wx");
                if (o) return o;
                if (r) {
                  if (!Ot.isDir(e.mode)) return 54;
                  if (Ot.isRoot(e) || Ot.getPath(e) === Ot.cwd()) return 10;
                } else if (Ot.isDir(e.mode)) return 31;
                return 0;
              },
              mayOpen: function (t, n) {
                return t
                  ? Ot.isLink(t.mode)
                    ? 32
                    : Ot.isDir(t.mode) &&
                        (Ot.flagsToPermissionString(n) !== "r" || n & 576)
                      ? 31
                      : Ot.nodePermissions(t, Ot.flagsToPermissionString(n))
                  : 44;
              },
              checkOpExists: function (t, n) {
                if (!t) throw new Ot.ErrnoError(n);
                return t;
              },
              MAX_OPEN_FDS: 4096,
              nextfd: function () {
                for (var e = 0; e <= Ot.MAX_OPEN_FDS; e++)
                  if (!Ot.streams[e]) return e;
                throw new Ot.ErrnoError(33);
              },
              getStreamChecked: function (t) {
                var e = Ot.getStream(t);
                if (!e) throw new Ot.ErrnoError(8);
                return e;
              },
              getStream: function (t) {
                return Ot.streams[t];
              },
              createStream: function (t, n) {
                return (
                  n === void 0 && (n = -1),
                  $(n >= -1),
                  (t = Object.assign(new Ot.FSStream(), t)),
                  n == -1 && (n = Ot.nextfd()),
                  (t.fd = n),
                  (Ot.streams[n] = t),
                  t
                );
              },
              closeStream: function (t) {
                Ot.streams[t] = null;
              },
              dupStream: function (t, n) {
                var e;
                n === void 0 && (n = -1);
                var r = Ot.createStream(t, n);
                return (
                  (e = r.stream_ops) == null || e.dup == null || e.dup(r),
                  r
                );
              },
              doSetAttr: function (t, n, r) {
                var e = t == null ? void 0 : t.stream_ops.setattr,
                  o = e ? t : n;
                (e != null || (e = n.node_ops.setattr),
                  Ot.checkOpExists(e, 63),
                  e(o, r));
              },
              chrdev_stream_ops: {
                open: function (t) {
                  var e = Ot.getDevice(t.node.rdev);
                  ((t.stream_ops = e.stream_ops),
                    t.stream_ops.open == null || t.stream_ops.open(t));
                },
                llseek: function () {
                  throw new Ot.ErrnoError(70);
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
                Ot.devices[t] = { stream_ops: n };
              },
              getDevice: function (t) {
                return Ot.devices[t];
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
                  Ot.syncFSRequests++,
                  Ot.syncFSRequests > 1 &&
                    k(
                      "warning: " +
                        Ot.syncFSRequests +
                        " FS.syncfs operations in flight at once, probably just doing extra work",
                    ));
                var e = Ot.getMounts(Ot.root.mount),
                  r = 0;
                function o(e) {
                  return ($(Ot.syncFSRequests > 0), Ot.syncFSRequests--, n(e));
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
                if (e && Ot.root) throw new Ot.ErrnoError(10);
                if (!e && !o) {
                  var i = Ot.lookupPath(r, { follow_mount: !1 });
                  if (((r = i.path), (a = i.node), Ot.isMountpoint(a)))
                    throw new Ot.ErrnoError(10);
                  if (!Ot.isDir(a.mode)) throw new Ot.ErrnoError(54);
                }
                var l = { type: t, opts: n, mountpoint: r, mounts: [] },
                  s = t.mount(l);
                return (
                  (s.mount = l),
                  (l.root = s),
                  e
                    ? (Ot.root = s)
                    : a && ((a.mounted = l), a.mount && a.mount.mounts.push(l)),
                  s
                );
              },
              unmount: function (t) {
                var e = Ot.lookupPath(t, { follow_mount: !1 });
                if (!Ot.isMountpoint(e.node)) throw new Ot.ErrnoError(28);
                var n = e.node,
                  r = n.mounted,
                  o = Ot.getMounts(r);
                for (var a of Object.entries(Ot.nameTable))
                  for (var i = a[0], l = a[1]; l; ) {
                    var s = l.name_next;
                    (o.includes(l.mount) && Ot.destroyNode(l), (l = s));
                  }
                n.mounted = null;
                var u = n.mount.mounts.indexOf(r);
                ($(u !== -1), n.mount.mounts.splice(u, 1));
              },
              lookup: function (t, n) {
                return t.node_ops.lookup(t, n);
              },
              mknod: function (t, n, r) {
                var e = Ot.lookupPath(t, { parent: !0 }),
                  o = e.node,
                  a = dt.basename(t);
                if (!a) throw new Ot.ErrnoError(28);
                if (a === "." || a === "..") throw new Ot.ErrnoError(20);
                var i = Ot.mayCreate(o, a);
                if (i) throw new Ot.ErrnoError(i);
                if (!o.node_ops.mknod) throw new Ot.ErrnoError(63);
                return o.node_ops.mknod(o, a, n, r);
              },
              statfs: function (t) {
                return Ot.statfsNode(Ot.lookupPath(t, { follow: !0 }).node);
              },
              statfsStream: function (t) {
                return Ot.statfsNode(t.node);
              },
              statfsNode: function (t) {
                var e = {
                  bsize: 4096,
                  frsize: 4096,
                  blocks: 1e6,
                  bfree: 5e5,
                  bavail: 5e5,
                  files: Ot.nextInode,
                  ffree: Ot.nextInode - 1,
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
                  Ot.mknod(t, n, 0)
                );
              },
              mkdir: function (t, n) {
                return (
                  n === void 0 && (n = 511),
                  (n &= 1023),
                  (n |= 16384),
                  Ot.mknod(t, n, 0)
                );
              },
              mkdirTree: function (t, n) {
                var e = t.split("/"),
                  r = "";
                for (var o of e)
                  if (o) {
                    ((r || dt.isAbs(t)) && (r += "/"), (r += o));
                    try {
                      Ot.mkdir(r, n);
                    } catch (e) {
                      if (e.errno != 20) throw e;
                    }
                  }
              },
              mkdev: function (t, n, r) {
                return (
                  typeof r == "undefined" && ((r = n), (n = 438)),
                  (n |= 8192),
                  Ot.mknod(t, n, r)
                );
              },
              symlink: function (t, n) {
                if (!_t.resolve(t)) throw new Ot.ErrnoError(44);
                var e = Ot.lookupPath(n, { parent: !0 }),
                  r = e.node;
                if (!r) throw new Ot.ErrnoError(44);
                var o = dt.basename(n),
                  a = Ot.mayCreate(r, o);
                if (a) throw new Ot.ErrnoError(a);
                if (!r.node_ops.symlink) throw new Ot.ErrnoError(63);
                return r.node_ops.symlink(r, o, t);
              },
              rename: function (t, n) {
                var e = dt.dirname(t),
                  r = dt.dirname(n),
                  o = dt.basename(t),
                  a = dt.basename(n),
                  i,
                  l,
                  s;
                if (
                  ((i = Ot.lookupPath(t, { parent: !0 })),
                  (l = i.node),
                  (i = Ot.lookupPath(n, { parent: !0 })),
                  (s = i.node),
                  !l || !s)
                )
                  throw new Ot.ErrnoError(44);
                if (l.mount !== s.mount) throw new Ot.ErrnoError(75);
                var u = Ot.lookupNode(l, o),
                  c = _t.relative(t, r);
                if (c.charAt(0) !== ".") throw new Ot.ErrnoError(28);
                if (((c = _t.relative(n, e)), c.charAt(0) !== "."))
                  throw new Ot.ErrnoError(55);
                var d;
                try {
                  d = Ot.lookupNode(s, a);
                } catch (e) {}
                if (u !== d) {
                  var m = Ot.isDir(u.mode),
                    p = Ot.mayDelete(l, o, m);
                  if (p) throw new Ot.ErrnoError(p);
                  if (((p = d ? Ot.mayDelete(s, a, m) : Ot.mayCreate(s, a)), p))
                    throw new Ot.ErrnoError(p);
                  if (!l.node_ops.rename) throw new Ot.ErrnoError(63);
                  if (Ot.isMountpoint(u) || (d && Ot.isMountpoint(d)))
                    throw new Ot.ErrnoError(10);
                  if (s !== l && ((p = Ot.nodePermissions(l, "w")), p))
                    throw new Ot.ErrnoError(p);
                  Ot.hashRemoveNode(u);
                  try {
                    (l.node_ops.rename(u, s, a), (u.parent = s));
                  } catch (e) {
                    throw e;
                  } finally {
                    Ot.hashAddNode(u);
                  }
                }
              },
              rmdir: function (t) {
                var e = Ot.lookupPath(t, { parent: !0 }),
                  n = e.node,
                  r = dt.basename(t),
                  o = Ot.lookupNode(n, r),
                  a = Ot.mayDelete(n, r, !0);
                if (a) throw new Ot.ErrnoError(a);
                if (!n.node_ops.rmdir) throw new Ot.ErrnoError(63);
                if (Ot.isMountpoint(o)) throw new Ot.ErrnoError(10);
                (n.node_ops.rmdir(n, r), Ot.destroyNode(o));
              },
              readdir: function (t) {
                var e = Ot.lookupPath(t, { follow: !0 }),
                  n = e.node,
                  r = Ot.checkOpExists(n.node_ops.readdir, 54);
                return r(n);
              },
              unlink: function (t) {
                var e = Ot.lookupPath(t, { parent: !0 }),
                  n = e.node;
                if (!n) throw new Ot.ErrnoError(44);
                var r = dt.basename(t),
                  o = Ot.lookupNode(n, r),
                  a = Ot.mayDelete(n, r, !1);
                if (a) throw new Ot.ErrnoError(a);
                if (!n.node_ops.unlink) throw new Ot.ErrnoError(63);
                if (Ot.isMountpoint(o)) throw new Ot.ErrnoError(10);
                (n.node_ops.unlink(n, r), Ot.destroyNode(o));
              },
              readlink: function (t) {
                var e = Ot.lookupPath(t),
                  n = e.node;
                if (!n) throw new Ot.ErrnoError(44);
                if (!n.node_ops.readlink) throw new Ot.ErrnoError(28);
                return n.node_ops.readlink(n);
              },
              stat: function (t, n) {
                var e = Ot.lookupPath(t, { follow: !n }),
                  r = e.node,
                  o = Ot.checkOpExists(r.node_ops.getattr, 63);
                return o(r);
              },
              fstat: function (t) {
                var e = Ot.getStreamChecked(t),
                  n = e.node,
                  r = e.stream_ops.getattr,
                  o = r ? e : n;
                return (
                  r != null || (r = n.node_ops.getattr),
                  Ot.checkOpExists(r, 63),
                  r(o)
                );
              },
              lstat: function (t) {
                return Ot.stat(t, !0);
              },
              doChmod: function (t, n, r, o) {
                Ot.doSetAttr(t, n, {
                  mode: (r & 4095) | (n.mode & -4096),
                  ctime: Date.now(),
                  dontFollow: o,
                });
              },
              chmod: function (t, n, r) {
                var e;
                if (typeof t == "string") {
                  var o = Ot.lookupPath(t, { follow: !r });
                  e = o.node;
                } else e = t;
                Ot.doChmod(null, e, n, r);
              },
              lchmod: function (t, n) {
                Ot.chmod(t, n, !0);
              },
              fchmod: function (t, n) {
                var e = Ot.getStreamChecked(t);
                Ot.doChmod(e, e.node, n, !1);
              },
              doChown: function (t, n, r) {
                Ot.doSetAttr(t, n, { timestamp: Date.now(), dontFollow: r });
              },
              chown: function (t, n, r, o) {
                var e;
                if (typeof t == "string") {
                  var a = Ot.lookupPath(t, { follow: !o });
                  e = a.node;
                } else e = t;
                Ot.doChown(null, e, o);
              },
              lchown: function (t, n, r) {
                Ot.chown(t, n, r, !0);
              },
              fchown: function (t, n, r) {
                var e = Ot.getStreamChecked(t);
                Ot.doChown(e, e.node, !1);
              },
              doTruncate: function (t, n, r) {
                if (Ot.isDir(n.mode)) throw new Ot.ErrnoError(31);
                if (!Ot.isFile(n.mode)) throw new Ot.ErrnoError(28);
                var e = Ot.nodePermissions(n, "w");
                if (e) throw new Ot.ErrnoError(e);
                Ot.doSetAttr(t, n, { size: r, timestamp: Date.now() });
              },
              truncate: function (t, n) {
                if (n < 0) throw new Ot.ErrnoError(28);
                var e;
                if (typeof t == "string") {
                  var r = Ot.lookupPath(t, { follow: !0 });
                  e = r.node;
                } else e = t;
                Ot.doTruncate(null, e, n);
              },
              ftruncate: function (t, n) {
                var e = Ot.getStreamChecked(t);
                if (n < 0 || (e.flags & 2097155) === 0)
                  throw new Ot.ErrnoError(28);
                Ot.doTruncate(e, e.node, n);
              },
              utime: function (t, n, r) {
                var e = Ot.lookupPath(t, { follow: !0 }),
                  o = e.node,
                  a = Ot.checkOpExists(o.node_ops.setattr, 63);
                a(o, { atime: n, mtime: r });
              },
              open: function (t, n, r) {
                if ((r === void 0 && (r = 438), t === ""))
                  throw new Ot.ErrnoError(44);
                ((n = typeof n == "string" ? kt(n) : n),
                  n & 64 ? (r = (r & 4095) | 32768) : (r = 0));
                var e, o;
                if (typeof t == "object") e = t;
                else {
                  o = t.endsWith("/");
                  var a = Ot.lookupPath(t, {
                    follow: !(n & 131072),
                    noent_okay: !0,
                  });
                  ((e = a.node), (t = a.path));
                }
                var i = !1;
                if (n & 64)
                  if (e) {
                    if (n & 128) throw new Ot.ErrnoError(20);
                  } else {
                    if (o) throw new Ot.ErrnoError(31);
                    ((e = Ot.mknod(t, r | 511, 0)), (i = !0));
                  }
                if (!e) throw new Ot.ErrnoError(44);
                if (
                  (Ot.isChrdev(e.mode) && (n &= -513),
                  n & 65536 && !Ot.isDir(e.mode))
                )
                  throw new Ot.ErrnoError(54);
                if (!i) {
                  var l = Ot.mayOpen(e, n);
                  if (l) throw new Ot.ErrnoError(l);
                }
                (n & 512 && !i && Ot.truncate(e, 0), (n &= -131713));
                var s = Ot.createStream({
                  node: e,
                  path: Ot.getPath(e),
                  flags: n,
                  seekable: !0,
                  position: 0,
                  stream_ops: e.stream_ops,
                  ungotten: [],
                  error: !1,
                });
                return (
                  s.stream_ops.open && s.stream_ops.open(s),
                  i && Ot.chmod(e, r & 511),
                  m.logReadFiles &&
                    !(n & 1) &&
                    (t in Ot.readFiles || (Ot.readFiles[t] = 1)),
                  s
                );
              },
              close: function (t) {
                if (Ot.isClosed(t)) throw new Ot.ErrnoError(8);
                t.getdents && (t.getdents = null);
                try {
                  t.stream_ops.close && t.stream_ops.close(t);
                } catch (e) {
                  throw e;
                } finally {
                  Ot.closeStream(t.fd);
                }
                t.fd = null;
              },
              isClosed: function (t) {
                return t.fd === null;
              },
              llseek: function (t, n, r) {
                if (Ot.isClosed(t)) throw new Ot.ErrnoError(8);
                if (!t.seekable || !t.stream_ops.llseek)
                  throw new Ot.ErrnoError(70);
                if (r != 0 && r != 1 && r != 2) throw new Ot.ErrnoError(28);
                return (
                  (t.position = t.stream_ops.llseek(t, n, r)),
                  (t.ungotten = []),
                  t.position
                );
              },
              read: function (t, n, r, o, a) {
                if (($(r >= 0), o < 0 || a < 0)) throw new Ot.ErrnoError(28);
                if (Ot.isClosed(t)) throw new Ot.ErrnoError(8);
                if ((t.flags & 2097155) === 1) throw new Ot.ErrnoError(8);
                if (Ot.isDir(t.node.mode)) throw new Ot.ErrnoError(31);
                if (!t.stream_ops.read) throw new Ot.ErrnoError(28);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new Ot.ErrnoError(70);
                var i = t.stream_ops.read(t, n, r, o, a);
                return (e || (t.position += i), i);
              },
              write: function (t, n, r, o, a, i) {
                if (($(r >= 0), o < 0 || a < 0)) throw new Ot.ErrnoError(28);
                if (Ot.isClosed(t)) throw new Ot.ErrnoError(8);
                if ((t.flags & 2097155) === 0) throw new Ot.ErrnoError(8);
                if (Ot.isDir(t.node.mode)) throw new Ot.ErrnoError(31);
                if (!t.stream_ops.write) throw new Ot.ErrnoError(28);
                t.seekable && t.flags & 1024 && Ot.llseek(t, 0, 2);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new Ot.ErrnoError(70);
                var l = t.stream_ops.write(t, n, r, o, a, i);
                return (e || (t.position += l), l);
              },
              mmap: function (t, n, r, o, a) {
                if ((o & 2) !== 0 && (a & 2) === 0 && (t.flags & 2097155) !== 2)
                  throw new Ot.ErrnoError(2);
                if ((t.flags & 2097155) === 1) throw new Ot.ErrnoError(2);
                if (!t.stream_ops.mmap) throw new Ot.ErrnoError(43);
                if (!n) throw new Ot.ErrnoError(28);
                return t.stream_ops.mmap(t, n, r, o, a);
              },
              msync: function (t, n, r, o, a) {
                return (
                  $(r >= 0),
                  t.stream_ops.msync ? t.stream_ops.msync(t, n, r, o, a) : 0
                );
              },
              ioctl: function (t, n, r) {
                if (!t.stream_ops.ioctl) throw new Ot.ErrnoError(59);
                return t.stream_ops.ioctl(t, n, r);
              },
              readFile: function (t, n) {
                (n === void 0 && (n = {}),
                  (n.flags = n.flags || 0),
                  (n.encoding = n.encoding || "binary"),
                  n.encoding !== "utf8" &&
                    n.encoding !== "binary" &&
                    de('Invalid encoding type "' + n.encoding + '"'));
                var e = Ot.open(t, n.flags),
                  r = Ot.stat(t),
                  o = r.size,
                  a = new Uint8Array(o);
                return (
                  Ot.read(e, a, 0, o, 0),
                  n.encoding === "utf8" && (a = ft(a)),
                  Ot.close(e),
                  a
                );
              },
              writeFile: function (t, n, r) {
                (r === void 0 && (r = {}), (r.flags = r.flags || 577));
                var e = Ot.open(t, r.flags, r.mode);
                (typeof n == "string" && (n = new Uint8Array(Ct(n, !0))),
                  ArrayBuffer.isView(n)
                    ? Ot.write(e, n, 0, n.byteLength, void 0, r.canOwn)
                    : de("Unsupported data type"),
                  Ot.close(e));
              },
              cwd: function () {
                return Ot.currentPath;
              },
              chdir: function (t) {
                var e = Ot.lookupPath(t, { follow: !0 });
                if (e.node === null) throw new Ot.ErrnoError(44);
                if (!Ot.isDir(e.node.mode)) throw new Ot.ErrnoError(54);
                var n = Ot.nodePermissions(e.node, "x");
                if (n) throw new Ot.ErrnoError(n);
                Ot.currentPath = e.path;
              },
              createDefaultDirectories: function () {
                (Ot.mkdir("/tmp"),
                  Ot.mkdir("/home"),
                  Ot.mkdir("/home/web_user"));
              },
              createDefaultDevices: function () {
                (Ot.mkdir("/dev"),
                  Ot.registerDevice(Ot.makedev(1, 3), {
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
                  Ot.mkdev("/dev/null", Ot.makedev(1, 3)),
                  vt.register(Ot.makedev(5, 0), vt.default_tty_ops),
                  vt.register(Ot.makedev(6, 0), vt.default_tty1_ops),
                  Ot.mkdev("/dev/tty", Ot.makedev(5, 0)),
                  Ot.mkdev("/dev/tty1", Ot.makedev(6, 0)));
                var e = new Uint8Array(1024),
                  t = 0,
                  n = function () {
                    return (t === 0 && (pt(e), (t = e.byteLength)), e[--t]);
                  };
                (Ot.createDevice("/dev", "random", n),
                  Ot.createDevice("/dev", "urandom", n),
                  Ot.mkdir("/dev/shm"),
                  Ot.mkdir("/dev/shm/tmp"));
              },
              createSpecialDirectories: function () {
                Ot.mkdir("/proc");
                var e = Ot.mkdir("/proc/self");
                (Ot.mkdir("/proc/self/fd"),
                  Ot.mount(
                    {
                      mount: function () {
                        var t = Ot.createNode(e, "fd", 16895, 73);
                        return (
                          (t.stream_ops = { llseek: Et.stream_ops.llseek }),
                          (t.node_ops = {
                            lookup: function (t, n) {
                              var e = +n,
                                r = Ot.getStreamChecked(e),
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
                              return Array.from(Ot.streams.entries())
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
                  ? Ot.createDevice("/dev", "stdin", t)
                  : Ot.symlink("/dev/tty", "/dev/stdin"),
                  n
                    ? Ot.createDevice("/dev", "stdout", null, n)
                    : Ot.symlink("/dev/tty", "/dev/stdout"),
                  r
                    ? Ot.createDevice("/dev", "stderr", null, r)
                    : Ot.symlink("/dev/tty1", "/dev/stderr"));
                var e = Ot.open("/dev/stdin", 0),
                  o = Ot.open("/dev/stdout", 1),
                  a = Ot.open("/dev/stderr", 1);
                ($(e.fd === 0, "invalid handle for stdin (" + e.fd + ")"),
                  $(o.fd === 1, "invalid handle for stdout (" + o.fd + ")"),
                  $(a.fd === 2, "invalid handle for stderr (" + a.fd + ")"));
              },
              staticInit: function () {
                ((Ot.nameTable = new Array(4096)),
                  Ot.mount(Et, {}, "/"),
                  Ot.createDefaultDirectories(),
                  Ot.createDefaultDevices(),
                  Ot.createSpecialDirectories(),
                  (Ot.filesystems = { MEMFS: Et, IDBFS: Tt }));
              },
              init: function (t, n, r) {
                ($(
                  !Ot.initialized,
                  "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)",
                ),
                  (Ot.initialized = !0),
                  t != null || (t = m.stdin),
                  n != null || (n = m.stdout),
                  r != null || (r = m.stderr),
                  Ot.createStandardStreams(t, n, r));
              },
              quit: function () {
                ((Ot.initialized = !1), ni(0));
                for (var e of Ot.streams) e && Ot.close(e);
              },
              findObject: function (t, n) {
                var e = Ot.analyzePath(t, n);
                return e.exists ? e.object : null;
              },
              analyzePath: function (t, n) {
                try {
                  var e = Ot.lookupPath(t, { follow: !n });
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
                  var e = Ot.lookupPath(t, { parent: !0 });
                  ((r.parentExists = !0),
                    (r.parentPath = e.path),
                    (r.parentObject = e.node),
                    (r.name = dt.basename(t)),
                    (e = Ot.lookupPath(t, { follow: !n })),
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
                t = typeof t == "string" ? t : Ot.getPath(t);
                for (var e = n.split("/").reverse(); e.length; ) {
                  var a = e.pop();
                  if (a) {
                    var i = dt.join2(t, a);
                    try {
                      Ot.mkdir(i);
                    } catch (e) {
                      if (e.errno != 20) throw e;
                    }
                    t = i;
                  }
                }
                return i;
              },
              createFile: function (t, n, r, o, a) {
                var e = dt.join2(typeof t == "string" ? t : Ot.getPath(t), n),
                  i = It(o, a);
                return Ot.create(e, i);
              },
              createDataFile: function (t, n, r, o, a, i) {
                var e = n;
                t &&
                  ((t = typeof t == "string" ? t : Ot.getPath(t)),
                  (e = n ? dt.join2(t, n) : t));
                var l = It(o, a),
                  s = Ot.create(e, l);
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
                  Ot.chmod(s, l | 146);
                  var m = Ot.open(s, 577);
                  (Ot.write(m, r, 0, r.length, 0, i),
                    Ot.close(m),
                    Ot.chmod(s, l));
                }
              },
              createDevice: function (t, n, r, o) {
                var e,
                  a,
                  i = dt.join2(typeof t == "string" ? t : Ot.getPath(t), n),
                  l = It(!!r, !!o);
                (a = (e = Ot.createDevice).major) != null || (e.major = 64);
                var s = Ot.makedev(Ot.createDevice.major++, 0);
                return (
                  Ot.registerDevice(s, {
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
                          throw new Ot.ErrnoError(29);
                        }
                        if (s === void 0 && e === 0) throw new Ot.ErrnoError(6);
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
                          throw new Ot.ErrnoError(29);
                        }
                      return (
                        a && (t.node.mtime = t.node.ctime = Date.now()),
                        e
                      );
                    },
                  }),
                  Ot.mkdev(i, l, s)
                );
              },
              forceLoadFile: function (t) {
                if (t.isDevice || t.isFolder || t.link || t.contents) return !0;
                if (globalThis.XMLHttpRequest)
                  de(
                    "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                  );
                else
                  try {
                    t.contents = L(t.url);
                  } catch (e) {
                    throw new Ot.ErrnoError(29);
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
                          de("Couldn't load " + r + ". Status: " + e.status));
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
                            de(
                              "invalid range (" +
                                n +
                                ", " +
                                o +
                                ") or no bytes requested!",
                            ),
                            o > t - 1 &&
                              de(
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
                              de(
                                "Couldn't load " + r + ". Status: " + e.status,
                              ),
                            e.response !== void 0
                              ? new Uint8Array(e.response || [])
                              : Ct(e.responseText || "", !0)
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
                            de("doXHR failed!"),
                          s.chunks[e]
                        );
                      }),
                        (a || !t) &&
                          ((i = t = 1),
                          (t = this.getter(0).length),
                          (i = t),
                          E(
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
                  _ ||
                    de(
                      "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc",
                    );
                  var i = new e(),
                    l = { isDevice: !1, contents: i };
                } else var l = { isDevice: !1, url: r };
                var s = Ot.createFile(t, n, l, o, a);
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
                      return (Ot.forceLoadFile(s), t.apply(void 0, arguments));
                    };
                  };
                for (var d of Object.entries(s.stream_ops)) c();
                function m(e, t, n, r, o) {
                  var a = e.node.contents;
                  if (o >= a.length) return 0;
                  var i = Math.min(a.length - o, r);
                  if (($(i >= 0), a.slice))
                    for (var l = 0; l < i; l++) t[n + l] = a[o + l];
                  else for (var l = 0; l < i; l++) t[n + l] = a.get(o + l);
                  return i;
                }
                return (
                  (u.read = function (e, t, n, r, o) {
                    return (Ot.forceLoadFile(s), m(e, t, n, r, o));
                  }),
                  (u.mmap = function (e, t, n, r, o) {
                    Ot.forceLoadFile(s);
                    var a = Lt(t);
                    if (!a) throw new Ot.ErrnoError(48);
                    return (m(e, (H(), Q), a, t, n), { ptr: a, allocated: !0 });
                  }),
                  (s.stream_ops = u),
                  s
                );
              },
              absolutePath: function () {
                de(
                  "FS.absolutePath has been removed; use PATH_FS.resolve instead",
                );
              },
              createFolder: function () {
                de("FS.createFolder has been removed; use FS.mkdir instead");
              },
              createLink: function () {
                de("FS.createLink has been removed; use FS.symlink instead");
              },
              joinPath: function () {
                de("FS.joinPath has been removed; use PATH.join instead");
              },
              mmapAlloc: function () {
                de(
                  "FS.mmapAlloc has been replaced by the top level function mmapAlloc",
                );
              },
              standardizePath: function () {
                de(
                  "FS.standardizePath has been removed; use PATH.normalize instead",
                );
              },
            },
            Bt = {
              DEFAULT_POLLMASK: 5,
              calculateAt: function (t, n, r) {
                if (dt.isAbs(n)) return n;
                var e;
                if (t === -100) e = Ot.cwd();
                else {
                  var o = Bt.getStreamFromFD(t);
                  e = o.path;
                }
                if (n.length == 0) {
                  if (!r) throw new Ot.ErrnoError(44);
                  return e;
                }
                return e + "/" + n;
              },
              writeStat: function (t, n) {
                (((H(), ee)[t >> 2] = n.dev),
                  ((H(), ee)[(t + 4) >> 2] = n.mode),
                  ((H(), ee)[(t + 8) >> 2] = n.nlink),
                  ((H(), ee)[(t + 12) >> 2] = n.uid),
                  ((H(), ee)[(t + 16) >> 2] = n.gid),
                  ((H(), ee)[(t + 20) >> 2] = n.rdev),
                  ((H(), re)[(t + 24) >> 3] = BigInt(n.size)),
                  ((H(), Z)[(t + 32) >> 2] = 4096),
                  ((H(), Z)[(t + 36) >> 2] = n.blocks));
                var e = n.atime.getTime(),
                  r = n.mtime.getTime(),
                  o = n.ctime.getTime();
                return (
                  ((H(), re)[(t + 40) >> 3] = BigInt(Math.floor(e / 1e3))),
                  ((H(), ee)[(t + 48) >> 2] = (e % 1e3) * 1e3 * 1e3),
                  ((H(), re)[(t + 56) >> 3] = BigInt(Math.floor(r / 1e3))),
                  ((H(), ee)[(t + 64) >> 2] = (r % 1e3) * 1e3 * 1e3),
                  ((H(), re)[(t + 72) >> 3] = BigInt(Math.floor(o / 1e3))),
                  ((H(), ee)[(t + 80) >> 2] = (o % 1e3) * 1e3 * 1e3),
                  ((H(), re)[(t + 88) >> 3] = BigInt(n.ino)),
                  0
                );
              },
              writeStatFs: function (t, n) {
                (((H(), ee)[(t + 4) >> 2] = n.bsize),
                  ((H(), ee)[(t + 60) >> 2] = n.bsize),
                  ((H(), re)[(t + 8) >> 3] = BigInt(n.blocks)),
                  ((H(), re)[(t + 16) >> 3] = BigInt(n.bfree)),
                  ((H(), re)[(t + 24) >> 3] = BigInt(n.bavail)),
                  ((H(), re)[(t + 32) >> 3] = BigInt(n.files)),
                  ((H(), re)[(t + 40) >> 3] = BigInt(n.ffree)),
                  ((H(), ee)[(t + 48) >> 2] = n.fsid),
                  ((H(), ee)[(t + 64) >> 2] = n.flags),
                  ((H(), ee)[(t + 56) >> 2] = n.namelen));
              },
              doMsync: function (t, n, r, o, a) {
                if (!Ot.isFile(n.node.mode)) throw new Ot.ErrnoError(43);
                if (o & 2) return 0;
                var e = (H(), X).slice(t, t + r);
                Ot.msync(n, e, a, r, o);
              },
              getStreamFromFD: function (t) {
                var e = Ot.getStreamChecked(t);
                return e;
              },
              varargs: void 0,
              getStr: function (t) {
                var e = rt(t);
                return e;
              },
            };
          function Wt(e, t, n) {
            if (h) return Be(3, 0, 1, e, t, n);
            Bt.varargs = n;
            try {
              var r = Bt.getStreamFromFD(e);
              switch (t) {
                case 0: {
                  var o = ut();
                  if (o < 0) return -28;
                  for (; Ot.streams[o]; ) o++;
                  var a;
                  return ((a = Ot.dupStream(r, o)), a.fd);
                }
                case 1:
                case 2:
                  return 0;
                case 3:
                  return r.flags;
                case 4: {
                  var o = ut();
                  return ((r.flags |= o), 0);
                }
                case 12: {
                  var o = ct(),
                    i = 0;
                  return (((H(), Y)[(o + i) >> 1] = 2), 0);
                }
                case 13:
                case 14:
                  return 0;
              }
              return -28;
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function qt(e, t) {
            if (h) return Be(4, 0, 1, e, t);
            try {
              return Bt.writeStat(t, Ot.fstat(e));
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Ut = 9007199254740992,
            Vt = -9007199254740992,
            Ht = function (t) {
              return t < Vt || t > Ut ? NaN : Number(t);
            };
          function Gt(e, t) {
            if (h) return Be(5, 0, 1, e, t);
            t = Ht(t);
            try {
              return isNaN(t) ? -61 : (Ot.ftruncate(e, t), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var zt = function (t, n, r) {
            return (
              $(
                typeof r == "number",
                "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
              ),
              yt(t, (H(), X), n, r)
            );
          };
          function jt(e, t) {
            if (h) return Be(6, 0, 1, e, t);
            try {
              if (t === 0) return -28;
              var n = Ot.cwd(),
                r = ht(n) + 1;
              return t < r ? -68 : (zt(n, e, t), r);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Kt(e, t, n) {
            if (h) return Be(7, 0, 1, e, t, n);
            try {
              var r = Bt.getStreamFromFD(e);
              r.getdents || (r.getdents = Ot.readdir(r.path));
              for (
                var o = 280,
                  a = 0,
                  i = Ot.llseek(r, 0, 1),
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
                  var p = Ot.lookupPath(r.path, { parent: !0 });
                  ((c = p.node.id), (d = 4));
                } else {
                  var _;
                  try {
                    _ = Ot.lookupNode(r.node, m);
                  } catch (e) {
                    if ((e == null ? void 0 : e.errno) === 28) continue;
                    throw e;
                  }
                  ((c = _.id),
                    (d = Ot.isChrdev(_.mode)
                      ? 2
                      : Ot.isDir(_.mode)
                        ? 4
                        : Ot.isLink(_.mode)
                          ? 10
                          : 8));
                }
                ($(c),
                  ((H(), re)[(t + a) >> 3] = BigInt(c)),
                  ((H(), re)[(t + a + 8) >> 3] = BigInt((u + 1) * o)),
                  ((H(), Y)[(t + a + 16) >> 1] = 280),
                  ((H(), Q)[t + a + 18] = d),
                  zt(m, t + a + 19, 256),
                  (a += o));
              }
              return (Ot.llseek(r, u * o, 0), a);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Qt(e, t, n) {
            if (h) return Be(8, 0, 1, e, t, n);
            Bt.varargs = n;
            try {
              var r = Bt.getStreamFromFD(e);
              switch (t) {
                case 21509:
                  return r.tty ? 0 : -59;
                case 21505: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tcgets) {
                    var o = r.tty.ops.ioctl_tcgets(r),
                      a = ct();
                    (((H(), Z)[a >> 2] = o.c_iflag || 0),
                      ((H(), Z)[(a + 4) >> 2] = o.c_oflag || 0),
                      ((H(), Z)[(a + 8) >> 2] = o.c_cflag || 0),
                      ((H(), Z)[(a + 12) >> 2] = o.c_lflag || 0));
                    for (var i = 0; i < 32; i++)
                      (H(), Q)[a + i + 17] = o.c_cc[i] || 0;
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
                      var a = ct(),
                        l = (H(), Z)[a >> 2],
                        s = (H(), Z)[(a + 4) >> 2],
                        u = (H(), Z)[(a + 8) >> 2],
                        c = (H(), Z)[(a + 12) >> 2],
                        d = [],
                        i = 0;
                      i < 32;
                      i++
                    )
                      d.push((H(), Q)[a + i + 17]);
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
                  var a = ct();
                  return (((H(), Z)[a >> 2] = 0), 0);
                }
                case 21520:
                  return r.tty ? -28 : -59;
                case 21537:
                case 21531: {
                  var a = ct();
                  return Ot.ioctl(r, t, a);
                }
                case 21523: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tiocgwinsz) {
                    var m = r.tty.ops.ioctl_tiocgwinsz(r.tty),
                      a = ct();
                    (((H(), Y)[a >> 1] = m[0]),
                      ((H(), Y)[(a + 2) >> 1] = m[1]));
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
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Xt(e, t) {
            if (h) return Be(9, 0, 1, e, t);
            try {
              return ((e = Bt.getStr(e)), Bt.writeStat(t, Ot.lstat(e)));
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Yt(e, t, n) {
            if (h) return Be(10, 0, 1, e, t, n);
            try {
              return (
                (t = Bt.getStr(t)),
                (t = Bt.calculateAt(e, t)),
                Ot.mkdir(t, n, 0),
                0
              );
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Jt(e, t, n, r) {
            if (h) return Be(11, 0, 1, e, t, n, r);
            try {
              t = Bt.getStr(t);
              var o = r & 256,
                a = r & 4096;
              return (
                (r = r & -6401),
                $(!r, "unknown flags in __syscall_newfstatat: " + r),
                (t = Bt.calculateAt(e, t, a)),
                Bt.writeStat(n, o ? Ot.lstat(t) : Ot.stat(t))
              );
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Zt(e, t, n, r) {
            if (h) return Be(12, 0, 1, e, t, n, r);
            Bt.varargs = r;
            try {
              ((t = Bt.getStr(t)), (t = Bt.calculateAt(e, t)));
              var o = r ? ut() : 0;
              return Ot.open(t, n, o).fd;
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function en(e) {
            if (h) return Be(13, 0, 1, e);
            try {
              return ((e = Bt.getStr(e)), Ot.rmdir(e), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function tn(e, t) {
            if (h) return Be(14, 0, 1, e, t);
            try {
              return ((e = Bt.getStr(e)), Bt.writeStat(t, Ot.stat(e)));
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function nn(e, t, n) {
            if (h) return Be(15, 0, 1, e, t, n);
            try {
              if (((t = Bt.getStr(t)), (t = Bt.calculateAt(e, t)), !n))
                Ot.unlink(t);
              else if (n === 512) Ot.rmdir(t);
              else return -28;
              return 0;
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var rn = function () {
              return Pi;
            },
            on = function (t) {
              var e = t.getArg(rn(), 0);
              return Di(e);
            },
            an = function (t) {
              var e = Ae(),
                n = Oe(4),
                r = Oe(4);
              xi(t, n, r);
              var o = (H(), ee)[n >> 2],
                a = (H(), ee)[r >> 2],
                i = rt(o);
              ei(o);
              var l;
              return (a && ((l = rt(a)), ei(a)), Fe(e), [i, l]);
            },
            ln = function (t) {
              var e = on(t);
              return an(e);
            },
            sn = function (t) {
              var e = new WebAssembly.Exception(rn(), [t], { traceStack: !0 });
              throw ((e.message = ln(e)), e);
            },
            un = function () {
              return de("native code called abort()");
            },
            cn = function (t) {
              for (var e = ""; ; ) {
                var n = (H(), X)[t++];
                if (!n) return e;
                e += String.fromCharCode(n);
              }
            },
            dn = {},
            mn = {},
            pn = {},
            _n = (function (e) {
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
            fn = function (t) {
              throw new _n(t);
            };
          function gn(e, t, n) {
            n === void 0 && (n = {});
            var r = t.name;
            if (
              (e ||
                fn(
                  'type "' +
                    r +
                    '" must have a positive integer typeid pointer',
                ),
              Object.prototype.hasOwnProperty.call(mn, e))
            ) {
              if (n.ignoreDuplicateRegistrations) return;
              fn("Cannot register type '" + r + "' twice");
            }
            if (
              ((mn[e] = t),
              delete pn[e],
              Object.prototype.hasOwnProperty.call(dn, e))
            ) {
              var o = dn[e];
              (delete dn[e],
                o.forEach(function (e) {
                  return e();
                }));
            }
          }
          function hn(e, t, n) {
            return (n === void 0 && (n = {}), gn(e, t, n));
          }
          var yn = function (t, n, r) {
              switch (n) {
                case 1:
                  return r
                    ? function (e) {
                        return (H(), Q)[e];
                      }
                    : function (e) {
                        return (H(), X)[e];
                      };
                case 2:
                  return r
                    ? function (e) {
                        return (H(), Y)[e >> 1];
                      }
                    : function (e) {
                        return (H(), J)[e >> 1];
                      };
                case 4:
                  return r
                    ? function (e) {
                        return (H(), Z)[e >> 2];
                      }
                    : function (e) {
                        return (H(), ee)[e >> 2];
                      };
                case 8:
                  return r
                    ? function (e) {
                        return (H(), re)[e >> 3];
                      }
                    : function (e) {
                        return (H(), oe)[e >> 3];
                      };
                default:
                  throw new TypeError(
                    "invalid integer width (" + n + "): " + t,
                  );
              }
            },
            Cn = function (t) {
              if (t === null) return "null";
              var e = typeof t;
              return e === "object" || e === "array" || e === "function"
                ? t.toString()
                : "" + t;
            },
            bn = function (t, n, r, o) {
              if (n < r || n > o)
                throw new TypeError(
                  'Passing a number "' +
                    Cn(n) +
                    '" from JS side to C/C++ side to an argument of type "' +
                    t +
                    '", which is outside the valid range [' +
                    r +
                    ", " +
                    o +
                    "]!",
                );
            },
            vn = function (t, n, r, o, a) {
              n = cn(n);
              var e = o === BigInt(0),
                i = function (t) {
                  return t;
                };
              if (e) {
                var s = r * 8;
                ((i = function (t) {
                  return BigInt.asUintN(s, t);
                }),
                  (a = i(a)));
              }
              hn(t, {
                name: n,
                fromWireType: i,
                toWireType: function (t, r) {
                  if (typeof r == "number") r = BigInt(r);
                  else if (typeof r != "bigint")
                    throw new TypeError(
                      'Cannot convert "' + Cn(r) + '" to ' + l.name,
                    );
                  return (bn(n, r, o, a), r);
                },
                readValueFromPointer: yn(n, r, !e),
                destructorFunction: null,
              });
            },
            Sn = function (t, n, r, o) {
              ((n = cn(n)),
                hn(t, {
                  name: n,
                  fromWireType: function (t) {
                    return !!t;
                  },
                  toWireType: function (t, n) {
                    return n ? r : o;
                  },
                  readValueFromPointer: function (t) {
                    return this.fromWireType((H(), X)[t]);
                  },
                  destructorFunction: null,
                  jsType: "boolean",
                }));
            },
            Rn = function (t) {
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
            Ln = function (t) {
              function e(e) {
                return e.$$.ptrType.registeredClass.name;
              }
              fn(e(t) + " instance already deleted");
            },
            En = !1,
            kn = function (t) {},
            In = function (t) {
              t.smartPtr
                ? t.smartPtrType.rawDestructor(t.smartPtr)
                : t.ptrType.registeredClass.rawDestructor(t.ptr);
            },
            Tn = function (t) {
              t.count.value -= 1;
              var e = t.count.value === 0;
              e && In(t);
            },
            Dn = function (t, n, r) {
              if (n === r) return t;
              if (r.baseClass === void 0) return null;
              var e = Dn(t, n, r.baseClass);
              return e === null ? null : r.downcast(e);
            },
            xn = {},
            $n = {},
            Pn = function (t, n) {
              for (
                n === void 0 && fn("ptr should not be undefined");
                t.baseClass;
              )
                ((n = t.upcast(n)), (t = t.baseClass));
              return n;
            },
            Nn = function (t, n) {
              return ((n = Pn(t, n)), $n[n]);
            },
            Mn = (function (e) {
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
            wn = function (t) {
              throw new Mn(t);
            },
            An = function (t, n) {
              (!n.ptrType || !n.ptr) &&
                wn("makeClassHandle requires ptr and ptrType");
              var e = !!n.smartPtrType,
                r = !!n.smartPtr;
              return (
                e !== r &&
                  wn("Both smartPtrType and smartPtr must be specified"),
                (n.count = { value: 1 }),
                On(Object.create(t, { $$: { value: n, writable: !0 } }))
              );
            };
          function Fn(e) {
            var t = this.getPointee(e);
            if (!t) return (this.destructor(e), null);
            var n = Nn(this.registeredClass, t);
            if (n !== void 0) {
              if (n.$$.count.value === 0)
                return ((n.$$.ptr = t), (n.$$.smartPtr = e), n.clone());
              var r = n.clone();
              return (this.destructor(e), r);
            }
            function o() {
              return this.isSmartPointer
                ? An(this.registeredClass.instancePrototype, {
                    ptrType: this.pointeeType,
                    ptr: t,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : An(this.registeredClass.instancePrototype, {
                    ptrType: this,
                    ptr: e,
                  });
            }
            var a = this.registeredClass.getActualType(t),
              i = xn[a];
            if (!i) return o.call(this);
            var l;
            this.isConst ? (l = i.constPointerType) : (l = i.pointerType);
            var s = Dn(t, this.registeredClass, l.registeredClass);
            return s === null
              ? o.call(this)
              : this.isSmartPointer
                ? An(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : An(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                  });
          }
          var On = function (t) {
              return globalThis.FinalizationRegistry
                ? ((En = new FinalizationRegistry(function (e) {
                    (e.leakWarning, Tn(e.$$));
                  })),
                  (On = function (t) {
                    var e = t.$$,
                      n = !!e.smartPtr;
                    if (n) {
                      var r = { $$: e },
                        o = e.ptrType.registeredClass,
                        a = new Error(
                          "Embind found a leaked C++ instance " +
                            o.name +
                            " <" +
                            He(e.ptr) +
                            `>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`,
                        );
                      ("captureStackTrace" in Error &&
                        Error.captureStackTrace(a, Fn),
                        (r.leakWarning = a.stack.replace(/^Error: /, "")),
                        En.register(t, r, t));
                    }
                    return t;
                  }),
                  (kn = function (t) {
                    return En.unregister(t);
                  }),
                  On(t))
                : ((On = function (t) {
                    return t;
                  }),
                  t);
            },
            Bn = [],
            Wn = function () {
              for (; Bn.length; ) {
                var e = Bn.pop();
                ((e.$$.deleteScheduled = !1), e.delete());
              }
            },
            qn,
            Un = function () {
              var e = Vn.prototype;
              Object.assign(e, {
                isAliasOf: function (t) {
                  if (!(this instanceof Vn) || !(t instanceof Vn)) return !1;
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
                    (this.$$.ptr || Ln(this), this.$$.preservePointerOnDelete)
                  )
                    return ((this.$$.count.value += 1), this);
                  var e = On(
                    Object.create(Object.getPrototypeOf(this), {
                      $$: { value: Rn(this.$$) },
                    }),
                  );
                  return (
                    (e.$$.count.value += 1),
                    (e.$$.deleteScheduled = !1),
                    e
                  );
                },
                delete: function () {
                  (this.$$.ptr || Ln(this),
                    this.$$.deleteScheduled &&
                      !this.$$.preservePointerOnDelete &&
                      fn("Object already scheduled for deletion"),
                    kn(this),
                    Tn(this.$$),
                    this.$$.preservePointerOnDelete ||
                      ((this.$$.smartPtr = void 0), (this.$$.ptr = void 0)));
                },
                isDeleted: function () {
                  return !this.$$.ptr;
                },
                deleteLater: function () {
                  return (
                    this.$$.ptr || Ln(this),
                    this.$$.deleteScheduled &&
                      !this.$$.preservePointerOnDelete &&
                      fn("Object already scheduled for deletion"),
                    Bn.push(this),
                    Bn.length === 1 && qn && qn(Wn),
                    (this.$$.deleteScheduled = !0),
                    this
                  );
                },
              });
              var t =
                typeof Symbol == "function" ? Symbol.dispose : "@@dispose";
              t && (e[t] = e.delete);
            };
          function Vn() {}
          var Hn = function (t, n) {
              return Object.defineProperty(n, "name", { value: t });
            },
            Gn = function (t, n, r) {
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
                      fn(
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
            zn = function (t, n, r) {
              Object.prototype.hasOwnProperty.call(m, t)
                ? ((r === void 0 ||
                    (m[t].overloadTable !== void 0 &&
                      m[t].overloadTable[r] !== void 0)) &&
                    fn("Cannot register public name '" + t + "' twice"),
                  Gn(m, t, t),
                  Object.prototype.hasOwnProperty.call(m[t].overloadTable, r) &&
                    fn(
                      "Cannot register multiple overloads of a function with the same number of arguments (" +
                        r +
                        ")!",
                    ),
                  (m[t].overloadTable[r] = n))
                : ((m[t] = n), (m[t].argCount = r));
            },
            jn = 48,
            Kn = 57,
            Qn = function (t) {
              ($(typeof t == "string"), (t = t.replace(/[^a-zA-Z0-9_]/g, "$")));
              var e = t.charCodeAt(0);
              return e >= jn && e <= Kn ? "_" + t : t;
            };
          function Xn(e, t, n, r, o, a, i, l) {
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
          var Yn = function (t, n, r) {
            for (; n !== r; )
              (n.upcast ||
                fn(
                  "Expected null or instance of " +
                    r.name +
                    ", got an instance of " +
                    n.name,
                ),
                (t = n.upcast(t)),
                (n = n.baseClass));
            return t;
          };
          function Jn(e, t) {
            if (t === null)
              return (
                this.isReference && fn("null is not a valid " + this.name),
                0
              );
            (t.$$ || fn('Cannot pass "' + Cn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                fn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = Yn(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function Zn(e, t) {
            var n;
            if (t === null)
              return (
                this.isReference && fn("null is not a valid " + this.name),
                this.isSmartPointer
                  ? ((n = this.rawConstructor()),
                    e !== null && e.push(this.rawDestructor, n),
                    n)
                  : 0
              );
            ((!t || !t.$$) &&
              fn('Cannot pass "' + Cn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                fn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              !this.isConst &&
                t.$$.ptrType.isConst &&
                fn(
                  "Cannot convert argument of type " +
                    (t.$$.smartPtrType
                      ? t.$$.smartPtrType.name
                      : t.$$.ptrType.name) +
                    " to parameter type " +
                    this.name,
                ));
            var r = t.$$.ptrType.registeredClass;
            if (
              ((n = Yn(t.$$.ptr, r, this.registeredClass)), this.isSmartPointer)
            )
              switch (
                (t.$$.smartPtr === void 0 &&
                  fn("Passing raw pointer to smart pointer is illegal"),
                this.sharingPolicy)
              ) {
                case 0:
                  t.$$.smartPtrType === this
                    ? (n = t.$$.smartPtr)
                    : fn(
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
                      Rr.toHandle(function () {
                        return o.delete();
                      }),
                    )),
                      e !== null && e.push(this.rawDestructor, n));
                  }
                  break;
                default:
                  fn("Unsupporting sharing policy");
              }
            return n;
          }
          function er(e, t) {
            if (t === null)
              return (
                this.isReference && fn("null is not a valid " + this.name),
                0
              );
            (t.$$ || fn('Cannot pass "' + Cn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                fn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              t.$$.ptrType.isConst &&
                fn(
                  "Cannot convert argument of type " +
                    t.$$.ptrType.name +
                    " to parameter type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = Yn(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function tr(e) {
            return this.fromWireType((H(), ee)[e >> 2]);
          }
          var nr = function () {
            Object.assign(rr.prototype, {
              getPointee: function (t) {
                return (this.rawGetPointee && (t = this.rawGetPointee(t)), t);
              },
              destructor: function (t) {
                var e;
                (e = this.rawDestructor) == null || e.call(this, t);
              },
              readValueFromPointer: tr,
              fromWireType: Fn,
            });
          };
          function rr(e, t, n, r, o, a, i, l, s, u, c) {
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
                  ? ((this.toWireType = Jn), (this.destructorFunction = null))
                  : ((this.toWireType = er), (this.destructorFunction = null))
                : (this.toWireType = Zn));
          }
          var or = function (t, n, r) {
              (Object.prototype.hasOwnProperty.call(m, t) ||
                wn("Replacing nonexistent public symbol"),
                m[t].overloadTable !== void 0 && r !== void 0
                  ? (m[t].overloadTable[r] = n)
                  : ((m[t] = n), (m[t].argCount = r)));
            },
            ar = function (t, n, r) {
              (r === void 0 && (r = !1),
                $(!r, "Async bindings are only supported with JSPI."),
                (t = cn(t)));
              function e() {
                var e = Qe(n);
                return e;
              }
              var o = e();
              return (
                typeof o != "function" &&
                  fn("unknown function pointer with signature " + t + ": " + n),
                o
              );
            },
            ir = (function (e) {
              function t() {
                return e.apply(this, arguments) || this;
              }
              return (babelHelpers.inheritsLoose(t, e), t);
            })(babelHelpers.wrapNativeSuper(Error)),
            lr = function (t) {
              var e = Xa(t),
                n = cn(e);
              return (ei(e), n);
            },
            sr = function (t, n) {
              var e = [],
                r = {};
              function o(t) {
                if (!r[t] && !mn[t]) {
                  if (pn[t]) {
                    pn[t].forEach(o);
                    return;
                  }
                  (e.push(t), (r[t] = !0));
                }
              }
              throw (n.forEach(o), new ir(t + ": " + e.map(lr).join([", "])));
            },
            ur = function (t, n, r) {
              t.forEach(function (e) {
                return (pn[e] = n);
              });
              function e(e) {
                var n = r(e);
                n.length !== t.length && wn("Mismatched type converter count");
                for (var o = 0; o < t.length; ++o) hn(t[o], n[o]);
              }
              var o = new Array(n.length),
                a = [],
                i = 0,
                l = function () {
                  var t = s[0],
                    n = s[1];
                  Object.prototype.hasOwnProperty.call(mn, n)
                    ? (o[t] = mn[n])
                    : (a.push(n),
                      Object.prototype.hasOwnProperty.call(dn, n) ||
                        (dn[n] = []),
                      dn[n].push(function () {
                        ((o[t] = mn[n]), ++i, i === a.length && e(o));
                      }));
                };
              for (var s of n.entries()) l();
              a.length === 0 && e(o);
            },
            cr = function (t, n, r, o, a, i, l, s, u, c, d, m, p) {
              ((d = cn(d)),
                (i = ar(a, i)),
                s && (s = ar(l, s)),
                c && (c = ar(u, c)),
                (p = ar(m, p)));
              var e = Qn(d);
              (zn(e, function () {
                sr("Cannot construct " + d + " due to unbound types", [o]);
              }),
                ur([t, n, r], o ? [o] : [], function (n) {
                  n = n[0];
                  var r, a;
                  o
                    ? ((r = n.registeredClass), (a = r.instancePrototype))
                    : (a = Vn.prototype);
                  var l = Hn(d, function () {
                      if (Object.getPrototypeOf(this) !== u)
                        throw new _n("Use 'new' to construct " + d);
                      if (m.constructor_body === void 0)
                        throw new _n(d + " has no accessible constructor");
                      for (
                        var e = arguments.length, t = new Array(e), n = 0;
                        n < e;
                        n++
                      )
                        t[n] = arguments[n];
                      var r = m.constructor_body[t.length];
                      if (r === void 0)
                        throw new _n(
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
                  var m = new Xn(d, l, u, p, r, i, s, c);
                  if (m.baseClass) {
                    var _, f;
                    ((f = (_ = m.baseClass).__derivedClasses) != null ||
                      (_.__derivedClasses = []),
                      m.baseClass.__derivedClasses.push(m));
                  }
                  var g = new rr(d, m, !0, !1, !1),
                    h = new rr(d + "*", m, !1, !1, !1),
                    y = new rr(d + " const*", m, !1, !0, !1);
                  return (
                    (xn[t] = { pointerType: h, constPointerType: y }),
                    or(e, l),
                    [g, h, y]
                  );
                }));
            },
            dr = function (t, n) {
              for (var e = [], r = 0; r < t; r++)
                e.push((H(), ee)[(n + r * 4) >> 2]);
              return e;
            },
            mr = function (t) {
              for (; t.length; ) {
                var e = t.pop(),
                  n = t.pop();
                n(e);
              }
            };
          function pr(e) {
            for (var t = 1; t < e.length; ++t)
              if (e[t] !== null && e[t].destructorFunction === void 0)
                return !0;
            return !1;
          }
          function _r(e) {
            for (
              var t = e.length - 2, n = e.length - 1;
              n >= 2 && e[n].optional;
              --n
            )
              t--;
            return t;
          }
          function fr(e, t, n, r, o) {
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
          function gr(e, t, n, r, o, a) {
            var i = t.length;
            (i < 2 &&
              fn(
                "argTypes array size mismatch! Must at least get return value and 'this' types!",
              ),
              $(!a, "Async bindings are only supported with JSPI."));
            var l = t[1] !== null && n !== null,
              s = pr(t),
              u = !t[0].isVoid,
              c = i - 2,
              d = _r(t),
              m = new Array(c),
              p = [],
              _ = [],
              f = function () {
                (fr(arguments.length, d, c, e, fn), (_.length = 0));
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
                  if (s) mr(_);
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
            return Hn(e, f);
          }
          var hr = function (t, n, r, o, a, i) {
              $(n > 0);
              var e = dr(n, r);
              ((a = ar(o, a)),
                ur([], [t], function (t) {
                  t = t[0];
                  var r = "constructor " + t.name;
                  if (
                    (t.registeredClass.constructor_body === void 0 &&
                      (t.registeredClass.constructor_body = []),
                    t.registeredClass.constructor_body[n - 1] !== void 0)
                  )
                    throw new _n(
                      "Cannot register multiple constructors with identical number of parameters (" +
                        (n - 1) +
                        ") for class '" +
                        t.name +
                        "'! Overload resolution is currently only performed using the parameter count, not actual type info!",
                    );
                  return (
                    (t.registeredClass.constructor_body[n - 1] = function () {
                      sr(
                        "Cannot construct " + t.name + " due to unbound types",
                        e,
                      );
                    }),
                    ur([], e, function (e) {
                      return (
                        e.splice(1, 0, null),
                        (t.registeredClass.constructor_body[n - 1] = gr(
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
            yr = function (t) {
              t = t.trim();
              var e = t.indexOf("(");
              return e === -1
                ? t
                : ($(
                    t.endsWith(")"),
                    "Parentheses for argument names should match.",
                  ),
                  t.slice(0, e));
            },
            Cr = function (t, n, r, o, a, i, l, s, u, c) {
              var e = dr(r, o);
              ((n = cn(n)),
                (n = yr(n)),
                (i = ar(a, i, u)),
                ur([], [t], function (t) {
                  t = t[0];
                  var o = t.name + "." + n;
                  (n.startsWith("@@") && (n = Symbol[n.substring(2)]),
                    s && t.registeredClass.pureVirtualFunctions.push(n));
                  function a() {
                    sr("Cannot call " + o + " due to unbound types", e);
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
                      : (Gn(c, n, o), (c[n].overloadTable[r - 2] = a)),
                    ur([], e, function (e) {
                      var a = gr(o, e, t, i, l, u);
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
            br = [],
            vr = [0, 1, , 1, null, 1, !0, 1, !1, 1],
            Sr = function (t) {
              t > 9 &&
                --vr[t + 1] === 0 &&
                ($(vr[t] !== void 0, "Decref for unallocated handle."),
                (vr[t] = void 0),
                br.push(t));
            },
            Rr = {
              toValue: function (t) {
                return (
                  t || fn("Cannot use deleted val. handle = " + t),
                  $(
                    t === 2 || (vr[t] !== void 0 && t % 2 === 0),
                    "invalid handle: " + t,
                  ),
                  vr[t]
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
                    var e = br.pop() || vr.length;
                    return ((vr[e] = t), (vr[e + 1] = 1), e);
                  }
                }
              },
            },
            Lr = {
              name: "emscripten::val",
              fromWireType: function (t) {
                var e = Rr.toValue(t);
                return (Sr(t), e);
              },
              toWireType: function (t, n) {
                return Rr.toHandle(n);
              },
              readValueFromPointer: tr,
              destructorFunction: null,
            },
            Er = function (t) {
              return hn(t, Lr);
            },
            kr = function (t, n) {
              switch (n) {
                case 4:
                  return function (e) {
                    return this.fromWireType((H(), te)[e >> 2]);
                  };
                case 8:
                  return function (e) {
                    return this.fromWireType((H(), ne)[e >> 3]);
                  };
                default:
                  throw new TypeError("invalid float width (" + n + "): " + t);
              }
            },
            Ir = function (t, n, r) {
              ((n = cn(n)),
                hn(t, {
                  name: n,
                  fromWireType: function (t) {
                    return t;
                  },
                  toWireType: function (t, n) {
                    if (typeof n != "number" && typeof n != "boolean")
                      throw new TypeError(
                        "Cannot convert " + Cn(n) + " to " + l.name,
                      );
                    return n;
                  },
                  readValueFromPointer: kr(n, r),
                  destructorFunction: null,
                  jsType: "number",
                }));
            },
            Tr = function (t, n, r, o, a, i, l, s) {
              var e = dr(n, r);
              ((t = cn(t)),
                (t = yr(t)),
                (a = ar(o, a, l)),
                zn(
                  t,
                  function () {
                    sr("Cannot call " + t + " due to unbound types", e);
                  },
                  n - 1,
                ),
                ur([], e, function (e) {
                  var r = [e[0], null].concat(e.slice(1));
                  return (
                    or(t, gr(t, r, null, a, i, l), n - 1),
                    m.__WA_INVOKER_FUNCS == null &&
                      (m.__WA_INVOKER_FUNCS = new Map()),
                    m.__WA_INVOKER_FUNCS.set(t, {
                      argTypes: e.slice(1),
                      returnType: e[0],
                    }),
                    []
                  );
                }));
            },
            Dr = function (t, n, r, o, a) {
              n = cn(n);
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
              hn(t, {
                name: n,
                fromWireType: i,
                toWireType: function (t, r) {
                  if (typeof r != "number" && typeof r != "boolean")
                    throw new TypeError(
                      'Cannot convert "' + Cn(r) + '" to ' + n,
                    );
                  return (bn(n, r, o, a), r);
                },
                readValueFromPointer: yn(n, r, o !== 0),
                destructorFunction: null,
                jsType: "number",
              });
            },
            xr = function (t, n, r) {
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
                var t = (H(), ee)[e >> 2],
                  n = (H(), ee)[(e + 4) >> 2];
                return new o((H(), Q).buffer, n, t);
              }
              ((r = cn(r)),
                hn(
                  t,
                  { name: r, fromWireType: a, readValueFromPointer: a },
                  { ignoreDuplicateRegistrations: !0 },
                ));
            },
            $r = Object.assign({ optional: !0 }, Lr),
            Pr = function (t, n) {
              hn(t, $r);
            },
            Nr = function (t, n) {
              n = cn(n);
              var e = !0;
              hn(t, {
                name: n,
                fromWireType: function (t) {
                  var e = (H(), ee)[t >> 2],
                    n = t + 4,
                    r;
                  return ((r = rt(n, e, !0)), ei(t), r);
                },
                toWireType: function (n, r) {
                  r instanceof ArrayBuffer && (r = new Uint8Array(r));
                  var t,
                    o = typeof r == "string";
                  (o ||
                    (ArrayBuffer.isView(r) && r.BYTES_PER_ELEMENT == 1) ||
                    fn("Cannot pass non-string to std::string"),
                    e && o ? (t = ht(r)) : (t = r.length));
                  var a = ti(4 + t + 1),
                    i = a + 4;
                  return (
                    ((H(), ee)[a >> 2] = t),
                    o ? zt(r, i, t + 1) : (H(), X).set(r, i),
                    n !== null && n.push(ei, a),
                    a
                  );
                },
                readValueFromPointer: tr,
                destructorFunction: function (t) {
                  ei(t);
                },
                jsType: "string",
              });
            },
            Mr = new TextDecoder("utf-16le"),
            wr = function (t, n, r) {
              $(
                t % 2 == 0,
                "Pointer passed to UTF16ToString must be aligned to two bytes!",
              );
              var e = t >> 1,
                o = nt((H(), J), e, n / 2, r);
              return Mr.decode((H(), J).slice(e, o));
            },
            Ar = function (t, n, r) {
              if (
                ($(
                  n % 2 == 0,
                  "Pointer passed to stringToUTF16 must be aligned to two bytes!",
                ),
                $(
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
                (((H(), Y)[n >> 1] = i), (n += 2));
              }
              return (((H(), Y)[n >> 1] = 0), n - e);
            },
            Fr = function (t) {
              return t.length * 2;
            },
            Or = function (t, n, r) {
              $(
                t % 4 == 0,
                "Pointer passed to UTF32ToString must be aligned to four bytes!",
              );
              for (var e = "", o = t >> 2, a = 0; !(a >= n / 4); a++) {
                var i = (H(), ee)[o + a];
                if (!i && !r) break;
                e += String.fromCodePoint(i);
              }
              return e;
            },
            Br = function (t, n, r) {
              if (
                ($(
                  n % 4 == 0,
                  "Pointer passed to stringToUTF32 must be aligned to four bytes!",
                ),
                $(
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
                  ((H(), Z)[n >> 2] = i),
                  (n += 4),
                  n + 4 > o)
                )
                  break;
              }
              return (((H(), Z)[n >> 2] = 0), n - e);
            },
            Wr = function (t) {
              for (var e = 0, n = 0; n < t.length; ++n) {
                var r = t.codePointAt(n);
                (r > 65535 && n++, (e += 4));
              }
              return e;
            },
            qr = function (t, n, r) {
              r = cn(r);
              var e, o, a;
              (n === 2
                ? ((e = wr), (o = Ar), (a = Fr))
                : ($(
                    n === 4,
                    "only 2-byte and 4-byte strings are currently supported",
                  ),
                  (e = Or),
                  (o = Br),
                  (a = Wr)),
                hn(t, {
                  name: r,
                  fromWireType: function (r) {
                    var t = (H(), ee)[r >> 2],
                      o = e(r + 4, t * n, !0);
                    return (ei(r), o);
                  },
                  toWireType: function (t, i) {
                    typeof i != "string" &&
                      fn("Cannot pass non-string to C++ string type " + r);
                    var e = a(i),
                      l = ti(4 + e + n);
                    return (
                      ((H(), ee)[l >> 2] = e / n),
                      o(i, l + 4, e + n),
                      t !== null && t.push(ei, l),
                      l
                    );
                  },
                  readValueFromPointer: tr,
                  destructorFunction: function (t) {
                    ei(t);
                  },
                  jsType: "string",
                }));
            },
            Ur = function (t, n) {
              ((n = cn(n)),
                hn(t, {
                  isVoid: !0,
                  name: n,
                  fromWireType: function () {},
                  toWireType: function (t, n) {},
                  jsType: "void",
                }));
            },
            Vr = function (t) {
              (mi(t, !_, 1, !p, 1048576, !1), Ge.threadInitTLS());
            },
            Hr = function (t) {
              for (var e = t.split("."), n = 0; n < 4; n++) {
                var r = Number(e[n]);
                if (isNaN(r)) return null;
                e[n] = r;
              }
              return (e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24)) >>> 0;
            },
            Gr = function (t) {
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
                  } else i[n + r] = ai(parseInt(e[n], 16));
                else i[n + r] = e[n];
              return [
                (i[1] << 16) | i[0],
                (i[3] << 16) | i[2],
                (i[5] << 16) | i[4],
                (i[7] << 16) | i[6],
              ];
            },
            zr = {
              address_map: { id: 1, addrs: {}, names: {} },
              lookup_name: function (t) {
                var e = Hr(t);
                if (e !== null || ((e = Gr(t)), e !== null)) return t;
                var n;
                if (zr.address_map.addrs[t]) n = zr.address_map.addrs[t];
                else {
                  var r = zr.address_map.id++;
                  ($(r < 65535, "exceeded max address mappings of 65535"),
                    (n = "172.29." + (r & 255) + "." + (r & 65280)),
                    (zr.address_map.names[n] = t),
                    (zr.address_map.addrs[t] = n));
                }
                return n;
              },
              lookup_addr: function (t) {
                return zr.address_map.names[t] ? zr.address_map.names[t] : null;
              },
            },
            jr = function (t) {
              var e = rt(t);
              return Hr(zr.lookup_name(e));
            },
            Kr = function (t) {
              if (t instanceof ve || t == "unwind") return x;
              (M(),
                t instanceof WebAssembly.RuntimeError &&
                  Ii() <= 0 &&
                  k(
                    "Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 1048576)",
                  ),
                b(1, t));
            },
            Qr = function () {
              if (!we())
                try {
                  if (h) {
                    Za() && yi(x);
                    return;
                  }
                  Ve(x);
                } catch (e) {
                  Kr(e);
                }
            },
            Xr = function (t) {
              if (D) {
                k(
                  "user callback triggered after runtime exited or application aborted.  Ignoring.",
                );
                return;
              }
              try {
                (t(), Qr());
              } catch (e) {
                Kr(e);
              }
            },
            Yr = function (t) {
              if (Atomics.waitAsync) {
                var e = Atomics.waitAsync((H(), Z), t >> 2, t);
                ($(e.async), e.value.then(Jr));
                var n = t + 128;
                Atomics.store((H(), Z), n >> 2, 1);
              }
            },
            Jr = function () {
              return Xr(function () {
                var e = Za();
                e && (Yr(e), bi());
              });
            },
            Zr = function (t, n) {
              if (t == n) setTimeout(Jr);
              else if (h)
                postMessage({
                  targetThread: t,
                  cmd: "checkMailbox",
                  type: "cmd",
                });
              else {
                var e = Ge.pthreads[t];
                if (!e) {
                  k(
                    "Cannot send message to thread with ID " +
                      t +
                      ", unknown thread ID!",
                  );
                  return;
                }
                e.postMessage({ cmd: "checkMailbox", type: "cmd" });
              }
            },
            eo = [],
            to = function (t, n, r, o, a) {
              ((o /= 2), (eo.length = o));
              for (var e = a >> 3, i = 0; i < o; i++)
                (H(), re)[e + 2 * i]
                  ? (eo[i] = (H(), re)[e + 2 * i + 1])
                  : (eo[i] = (H(), ne)[e + 2 * i + 1]);
              var l = n ? Ia[n] : Ea[t];
              ($(!(t && n)),
                $(
                  l.length == o,
                  "Call args mismatch in _emscripten_receive_on_main_thread_js",
                ),
                (Ge.currentProxiedOperationCallerThread = r));
              var s = l.apply(void 0, eo);
              return (
                (Ge.currentProxiedOperationCallerThread = 0),
                $(typeof s != "bigint"),
                s
              );
            },
            no = function () {
              ((Ye = !1), (Me = 0));
            },
            ro = function (t) {
              h
                ? postMessage({ cmd: "cleanupThread", thread: t, type: "cmd" })
                : Re(t);
            },
            oo = function (t) {},
            ao = [],
            io = function (t) {
              var e = ao.length;
              return (ao.push(t), e);
            },
            lo = function (t, n) {
              var e = mn[t];
              return (e === void 0 && fn(n + " has unknown type " + lr(t)), e);
            },
            so = function (t, n) {
              for (var e = new Array(t), r = 0; r < t; ++r)
                e[r] = lo((H(), ee)[(n + r * 4) >> 2], "parameter " + r);
              return e;
            },
            uo = function (t, n, r) {
              var e = [],
                o = t(e, r);
              return (e.length && ((H(), ee)[n >> 2] = Rr.toHandle(e)), o);
            },
            co = {},
            mo = function (t) {
              var e = co[t];
              return e === void 0 ? cn(t) : e;
            },
            po = function (t, n, r) {
              var e = 8,
                o = so(t, n),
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
                      p = Rr.toValue(o).apply(null, u);
                      break;
                    case 2:
                      p = Reflect.construct(Rr.toValue(o), u);
                      break;
                    case 3:
                      p = u[0];
                      break;
                    case 1:
                      p = (n = Rr.toValue(o))[mo(a)].apply(n, u);
                      break;
                  }
                  return uo(l, i, p);
                },
                d =
                  "methodCaller<(" +
                  i.map(function (e) {
                    return e.name;
                  }) +
                  ") => " +
                  a.name +
                  ">";
              return io(Hn(d, c));
            },
            _o = function (t, n, r, o, a) {
              return ao[t](n, r, o, a);
            },
            fo = function (t) {
              var e = Rr.toValue(t);
              (mr(e), Sr(t));
            };
          function go(e, t) {
            e = Ht(e);
            var n = new Date(e * 1e3);
            (((H(), Z)[t >> 2] = n.getUTCSeconds()),
              ((H(), Z)[(t + 4) >> 2] = n.getUTCMinutes()),
              ((H(), Z)[(t + 8) >> 2] = n.getUTCHours()),
              ((H(), Z)[(t + 12) >> 2] = n.getUTCDate()),
              ((H(), Z)[(t + 16) >> 2] = n.getUTCMonth()),
              ((H(), Z)[(t + 20) >> 2] = n.getUTCFullYear() - 1900),
              ((H(), Z)[(t + 24) >> 2] = n.getUTCDay()));
            var r = Date.UTC(n.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
              o = ((n.getTime() - r) / (1e3 * 60 * 60 * 24)) | 0;
            (H(), Z)[(t + 28) >> 2] = o;
          }
          var ho = function (t) {
              return t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0);
            },
            yo = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335],
            Co = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
            bo = function (t) {
              var e = ho(t.getFullYear()),
                n = e ? yo : Co,
                r = n[t.getMonth()] + t.getDate() - 1;
              return r;
            };
          function vo(e, t) {
            e = Ht(e);
            var n = new Date(e * 1e3);
            (((H(), Z)[t >> 2] = n.getSeconds()),
              ((H(), Z)[(t + 4) >> 2] = n.getMinutes()),
              ((H(), Z)[(t + 8) >> 2] = n.getHours()),
              ((H(), Z)[(t + 12) >> 2] = n.getDate()),
              ((H(), Z)[(t + 16) >> 2] = n.getMonth()),
              ((H(), Z)[(t + 20) >> 2] = n.getFullYear() - 1900),
              ((H(), Z)[(t + 24) >> 2] = n.getDay()));
            var r = bo(n) | 0;
            (((H(), Z)[(t + 28) >> 2] = r),
              ((H(), Z)[(t + 36) >> 2] = -(n.getTimezoneOffset() * 60)));
            var o = new Date(n.getFullYear(), 0, 1),
              a = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(),
              i = o.getTimezoneOffset(),
              l = (a != i && n.getTimezoneOffset() == Math.min(i, a)) | 0;
            (H(), Z)[(t + 32) >> 2] = l;
          }
          var So = function (t) {
            var e = (function () {
              var e = new Date(
                  (H(), Z)[(t + 20) >> 2] + 1900,
                  (H(), Z)[(t + 16) >> 2],
                  (H(), Z)[(t + 12) >> 2],
                  (H(), Z)[(t + 8) >> 2],
                  (H(), Z)[(t + 4) >> 2],
                  (H(), Z)[t >> 2],
                  0,
                ),
                n = (H(), Z)[(t + 32) >> 2],
                r = e.getTimezoneOffset(),
                o = new Date(e.getFullYear(), 0, 1),
                a = new Date(e.getFullYear(), 6, 1).getTimezoneOffset(),
                i = o.getTimezoneOffset(),
                l = Math.min(i, a);
              if (n < 0) (H(), Z)[(t + 32) >> 2] = +(a != i && l == r);
              else if (n > 0 != (l == r)) {
                var s = Math.max(i, a),
                  u = n > 0 ? l : s;
                e.setTime(e.getTime() + (u - r) * 6e4);
              }
              (H(), Z)[(t + 24) >> 2] = e.getDay();
              var c = bo(e) | 0;
              (((H(), Z)[(t + 28) >> 2] = c),
                ((H(), Z)[t >> 2] = e.getSeconds()),
                ((H(), Z)[(t + 4) >> 2] = e.getMinutes()),
                ((H(), Z)[(t + 8) >> 2] = e.getHours()),
                ((H(), Z)[(t + 12) >> 2] = e.getDate()),
                ((H(), Z)[(t + 16) >> 2] = e.getMonth()),
                ((H(), Z)[(t + 20) >> 2] = e.getYear()));
              var d = e.getTime();
              return isNaN(d) ? -1 : d / 1e3;
            })();
            return BigInt(e);
          };
          function Ro(e, t, n, r, o, a, i) {
            if (h) return Be(16, 0, 1, e, t, n, r, o, a, i);
            o = Ht(o);
            try {
              $(!isNaN(o));
              var l = Bt.getStreamFromFD(r),
                s = Ot.mmap(l, e, o, t, n),
                u = s.ptr;
              return (
                ((H(), Z)[a >> 2] = s.allocated),
                ((H(), ee)[i >> 2] = u),
                0
              );
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Lo(e, t, n, r, o, a) {
            if (h) return Be(17, 0, 1, e, t, n, r, o, a);
            a = Ht(a);
            try {
              return isNaN(a)
                ? -61
                : (Bt.doMsync(e, Bt.getStreamFromFD(o), t, r, a), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Eo(e, t, n, r, o, a) {
            if (h) return Be(18, 0, 1, e, t, n, r, o, a);
            a = Ht(a);
            try {
              var i = Bt.getStreamFromFD(o);
              n & 2 && Bt.doMsync(e, i, t, r, a);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var ko = {},
            Io = function () {
              return performance.timeOrigin + performance.now();
            };
          function To(e, t) {
            if (h) return Be(19, 0, 1, e, t);
            if ((ko[e] && (clearTimeout(ko[e].id), delete ko[e]), !t)) return 0;
            var n = setTimeout(function () {
              ($(e in ko),
                delete ko[e],
                Xr(function () {
                  return Ci(e, Io());
                }));
            }, t);
            return ((ko[e] = { id: n, timeout_ms: t }), 0);
          }
          var Do = function (t, n, r, o) {
              var e = new Date().getFullYear(),
                a = new Date(e, 0, 1),
                i = new Date(e, 6, 1),
                l = a.getTimezoneOffset(),
                s = i.getTimezoneOffset(),
                u = Math.max(l, s);
              (((H(), ee)[t >> 2] = u * 60), ((H(), Z)[n >> 2] = +(l != s)));
              var c = function (t) {
                  var e = t >= 0 ? "-" : "+",
                    n = Math.abs(t),
                    r = String(Math.floor(n / 60)).padStart(2, "0"),
                    o = String(n % 60).padStart(2, "0");
                  return "UTC" + e + r + o;
                },
                d = c(l),
                m = c(s);
              ($(d),
                $(m),
                $(
                  ht(d) <= 16,
                  "timezone name truncated to fit in TZNAME_MAX (" + d + ")",
                ),
                $(
                  ht(m) <= 16,
                  "timezone name truncated to fit in TZNAME_MAX (" + m + ")",
                ),
                s < l
                  ? (zt(d, r, 17), zt(m, o, 17))
                  : (zt(d, o, 17), zt(m, r, 17)));
            },
            xo = function () {
              return Date.now();
            },
            $o = 1,
            Po = function (t) {
              return t >= 0 && t <= 3;
            };
          function No(e, t, n) {
            if (((t = Ht(t)), !Po(e))) return 28;
            var r;
            e === 0 ? (r = xo()) : (r = Io());
            var o = Math.round(r * 1e3 * 1e3);
            return (((H(), re)[n >> 3] = BigInt(o)), 0);
          }
          var Mo = [],
            wo = function (t, n) {
              ($(Array.isArray(Mo)), $(n % 16 == 0), (Mo.length = 0));
              for (var e; (e = (H(), X)[t++]); ) {
                var r = String.fromCharCode(e),
                  o = ["d", "f", "i", "p"];
                (o.push("j"),
                  $(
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
                  Mo.push(
                    e == 112
                      ? (H(), ee)[n >> 2]
                      : e == 106
                        ? (H(), re)[n >> 3]
                        : e == 105
                          ? (H(), Z)[n >> 2]
                          : (H(), ne)[n >> 3],
                  ),
                  (n += a ? 8 : 4));
              }
              return Mo;
            },
            Ao = function (t, n, r, o) {
              var e = wo(n, r);
              return h
                ? Be.apply(void 0, [0, t, o].concat(e))
                : ($(
                    Object.prototype.hasOwnProperty.call(Ia, t),
                    "No EM_ASM constant found at address " +
                      t +
                      ".  The loaded WebAssembly file is likely out of sync with the generated JavaScript.",
                  ),
                  Ia[t].apply(Ia, e));
            },
            Fo = function (t, n, r) {
              return Ao(t, n, r, 0);
            },
            Oo = function (t, n, r) {
              var e = wo(n, r);
              return (
                $(
                  Object.prototype.hasOwnProperty.call(Ia, t),
                  "No EM_ASM constant found at address " +
                    t +
                    ".  The loaded WebAssembly file is likely out of sync with the generated JavaScript.",
                ),
                Ia[t].apply(Ia, e)
              );
            },
            Bo = function (t, n, r) {
              return Oo(t, n, r);
            },
            Wo = function (t, n, r) {
              return Oo(t, n, r);
            },
            qo = function () {
              Me += 1;
            },
            Uo = function () {
              ($(Me > 0), (Me -= 1));
            },
            Vo = function (t, n) {
              return (
                qo(),
                setTimeout(function () {
                  (Uo(), Xr(t));
                }, n)
              );
            },
            Ho = function (t, n) {
              if (((zo.timingMode = t), (zo.timingValue = n), !zo.func))
                return (
                  k(
                    "emscripten_set_main_loop_timing: Cannot set timing mode for main loop since a main loop does not exist! Call emscripten_set_main_loop first to set one up.",
                  ),
                  1
                );
              if ((zo.running || (qo(), (zo.running = !0)), t == 0))
                ((zo.scheduler = function () {
                  var e = Math.max(0, zo.tickStartTime + n - Io()) | 0;
                  setTimeout(zo.runner, e);
                }),
                  (zo.method = "timeout"));
              else if (t == 1)
                ((zo.scheduler = function () {
                  zo.requestAnimationFrame(zo.runner);
                }),
                  (zo.method = "rAF"));
              else if (t == 2) {
                if (!zo.setImmediate)
                  if (globalThis.setImmediate) zo.setImmediate = setImmediate;
                  else {
                    var e = [],
                      r = "setimmediate",
                      o = function (n) {
                        (n.data === r || n.data.target === r) &&
                          (n.stopPropagation(), e.shift()());
                      };
                    (addEventListener("message", o, !0),
                      (zo.setImmediate = function (t) {
                        if ((e.push(t), _)) {
                          var n, o;
                          ((o = m[(n = "setImmediates")]) != null ||
                            (m[n] = []),
                            m.setImmediates.push(t),
                            postMessage({ target: r, type: "cmd" }));
                        } else
                          postMessage(
                            babelHelpers.extends({}, r, { type: "cmd" }),
                            "*",
                          );
                      }));
                  }
                ((zo.scheduler = function () {
                  zo.setImmediate(zo.runner);
                }),
                  (zo.method = "immediate"));
              }
              return 0;
            },
            Go = function (t, n, r, o, a) {
              ($(
                !zo.func,
                "emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters.",
              ),
                (zo.func = t),
                (zo.arg = o));
              var e = zo.currentlyRunningMainloop;
              function i() {
                return e < zo.currentlyRunningMainloop ? (Uo(), Qr(), !1) : !0;
              }
              if (
                ((zo.running = !1),
                (zo.runner = function () {
                  if (!D) {
                    if (zo.queue.length > 0) {
                      var e = Date.now(),
                        n = zo.queue.shift();
                      if ((n.func(n.arg), zo.remainingBlockers)) {
                        var r = zo.remainingBlockers,
                          o = r % 1 == 0 ? r - 1 : Math.floor(r);
                        n.counted
                          ? (zo.remainingBlockers = o)
                          : ((o = o + 0.5),
                            (zo.remainingBlockers = (8 * r + o) / 9));
                      }
                      if ((zo.updateStatus(), !i())) return;
                      setTimeout(zo.runner, 0);
                      return;
                    }
                    if (i()) {
                      if (
                        ((zo.currentFrameNumber =
                          (zo.currentFrameNumber + 1) | 0),
                        zo.timingMode == 1 &&
                          zo.timingValue > 1 &&
                          zo.currentFrameNumber % zo.timingValue != 0)
                      ) {
                        zo.scheduler();
                        return;
                      } else zo.timingMode == 0 && (zo.tickStartTime = Io());
                      (zo.method === "timeout" &&
                        m.ctx &&
                        (Ze(
                          "Looks like you are rendering without using requestAnimationFrame for the main loop. You should use 0 for the frame rate in emscripten_set_main_loop in order to use requestAnimationFrame, as that can greatly improve your frame rates!",
                        ),
                        (zo.method = "")),
                        zo.runIter(t),
                        i() && zo.scheduler());
                    }
                  }
                }),
                a || (n > 0 ? Ho(0, 1e3 / n) : Ho(1, 1), zo.scheduler()),
                r)
              )
                throw "unwind";
            },
            zo = {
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
                ((zo.scheduler = null), zo.currentlyRunningMainloop++);
              },
              resume: function () {
                zo.currentlyRunningMainloop++;
                var e = zo.timingMode,
                  t = zo.timingValue,
                  n = zo.func;
                ((zo.func = null),
                  Go(n, 0, !1, zo.arg, !0),
                  Ho(e, t),
                  zo.scheduler());
              },
              updateStatus: function () {
                if (m.setStatus) {
                  var e,
                    t,
                    n = m.statusMessage || "Please wait...",
                    r = (e = zo.remainingBlockers) != null ? e : 0,
                    o = (t = zo.expectedBlockers) != null ? t : 0;
                  r
                    ? r < o
                      ? m.setStatus(
                          "{message} ({expected - remaining}/{expected})",
                        )
                      : m.setStatus(n)
                    : m.setStatus("");
                }
              },
              init: function () {
                (m.preMainLoop && zo.preMainLoop.push(m.preMainLoop),
                  m.postMainLoop && zo.postMainLoop.push(m.postMainLoop));
              },
              runIter: function (t) {
                if (!D) {
                  for (var e of zo.preMainLoop) if (e() === !1) return;
                  Xr(t);
                  for (var n of zo.postMainLoop) n();
                  M();
                }
              },
              nextRAF: 0,
              fakeRequestAnimationFrame: function (t) {
                var e = Date.now();
                if (zo.nextRAF === 0) zo.nextRAF = e + 1e3 / 60;
                else for (; e + 2 >= zo.nextRAF; ) zo.nextRAF += 1e3 / 60;
                var n = Math.max(zo.nextRAF - e, 0);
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
                  : zo.fakeRequestAnimationFrame(e);
              }),
            },
            jo = function (t) {
              return (
                qo(),
                zo.requestAnimationFrame(function () {
                  (Uo(), Xr(t));
                })
              );
            },
            Ko = function (t, n, r) {
              var e = function () {
                return Qe(t)(n);
              };
              r >= 0 ? Vo(e, r) : jo(e);
            },
            Qo = function () {
              _ ||
                Ze(
                  "Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread",
                );
            },
            Xo = function (t) {
              return k(rt(t));
            },
            Yo = function () {
              throw (qo(), "unwind");
            },
            Jo = function () {
              return 2147483648;
            },
            Zo = function () {
              return Jo();
            },
            ea = function () {
              return navigator.hardwareConcurrency;
            },
            ta = function (t) {
              var e = et.buffer.byteLength,
                n = ((t - e + 65535) / 65536) | 0;
              try {
                return (et.grow(n), ie(), 1);
              } catch (n) {
                k(
                  "growMemory: Attempted to grow heap from " +
                    e +
                    " bytes to " +
                    t +
                    " bytes, but got error: " +
                    n,
                );
              }
            },
            na = function (t) {
              var e = (H(), X).length;
              if (((t >>>= 0), t <= e)) return !1;
              var n = Jo();
              if (t > n)
                return (
                  k(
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
                var a = Math.min(n, Rt(Math.max(t, o), 65536)),
                  i = ta(a);
                if (i) return !0;
              }
              return (
                k(
                  "Failed to grow the heap from " +
                    e +
                    " bytes to " +
                    a +
                    " bytes, not enough memory!",
                ),
                !1
              );
            },
            ra = Uo,
            oa = qo,
            aa = {},
            ia = function () {
              return C || "./this.program";
            },
            la = function () {
              if (!la.strings) {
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
                    _: ia(),
                  };
                for (var n in aa)
                  aa[n] === void 0 ? delete t[n] : (t[n] = aa[n]);
                var r = [];
                for (var n in t) r.push(n + "=" + t[n]);
                la.strings = r;
              }
              return la.strings;
            };
          function sa(e, t) {
            if (h) return Be(20, 0, 1, e, t);
            var n = 0,
              r = 0;
            for (var o of la()) {
              var a = t + n;
              (((H(), ee)[(e + r) >> 2] = a),
                (n += zt(o, a, 1 / 0) + 1),
                (r += 4));
            }
            return 0;
          }
          function ua(e, t) {
            if (h) return Be(21, 0, 1, e, t);
            var n = la();
            (H(), ee)[e >> 2] = n.length;
            var r = 0;
            for (var o of n) r += ht(o) + 1;
            return (((H(), ee)[t >> 2] = r), 0);
          }
          function ca(e) {
            if (h) return Be(22, 0, 1, e);
            try {
              var t = Bt.getStreamFromFD(e);
              return (Ot.close(t), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var da = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var i = (H(), ee)[n >> 2],
                l = (H(), ee)[(n + 4) >> 2];
              n += 8;
              var s = Ot.read(t, (H(), Q), i, l, o);
              if (s < 0) return -1;
              if (((e += s), s < l)) break;
              typeof o != "undefined" && (o += s);
            }
            return e;
          };
          function ma(e, t, n, r, o) {
            if (h) return Be(23, 0, 1, e, t, n, r, o);
            r = Ht(r);
            try {
              if (isNaN(r)) return 61;
              var a = Bt.getStreamFromFD(e),
                i = da(a, t, n, r);
              return (((H(), ee)[o >> 2] = i), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var pa = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var i = (H(), ee)[n >> 2],
                l = (H(), ee)[(n + 4) >> 2];
              n += 8;
              var s = Ot.write(t, (H(), Q), i, l, o);
              if (s < 0) return -1;
              if (((e += s), s < l)) break;
              typeof o != "undefined" && (o += s);
            }
            return e;
          };
          function _a(e, t, n, r, o) {
            if (h) return Be(24, 0, 1, e, t, n, r, o);
            r = Ht(r);
            try {
              if (isNaN(r)) return 61;
              var a = Bt.getStreamFromFD(e),
                i = pa(a, t, n, r);
              return (((H(), ee)[o >> 2] = i), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function fa(e, t, n, r) {
            if (h) return Be(25, 0, 1, e, t, n, r);
            try {
              var o = Bt.getStreamFromFD(e),
                a = da(o, t, n);
              return (((H(), ee)[r >> 2] = a), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ga(e, t, n, r) {
            if (h) return Be(26, 0, 1, e, t, n, r);
            t = Ht(t);
            try {
              if (isNaN(t)) return 61;
              var o = Bt.getStreamFromFD(e);
              return (
                Ot.llseek(o, t, n),
                ((H(), re)[r >> 3] = BigInt(o.position)),
                o.getdents && t === 0 && n === 0 && (o.getdents = null),
                0
              );
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ha(e) {
            if (h) return Be(27, 0, 1, e);
            try {
              var t,
                n = Bt.getStreamFromFD(e);
              return (t = n.stream_ops) != null && t.fsync
                ? n.stream_ops.fsync(n)
                : 0;
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ya(e, t, n, r) {
            if (h) return Be(28, 0, 1, e, t, n, r);
            try {
              var o = Bt.getStreamFromFD(e),
                a = pa(o, t, n);
              return (((H(), ee)[r >> 2] = a), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Ca(e, t) {
            try {
              return (pt((H(), X).subarray(e, e + t)), 0);
            } catch (e) {
              if (typeof Ot == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var ba = function (t, n) {
              ($(
                t.length >= 0,
                "writeArrayToMemory array must have a length (should be an array or typed array)",
              ),
                (H(), Q).set(t, n));
            },
            va = function (t) {
              var e = on(t);
              ui(e);
            },
            Sa = function (t) {
              var e = on(t);
              Ti(e);
            };
          (Ge.init(),
            (Ot.createPreloadedFile = Ft),
            (Ot.preloadFile = At),
            Ot.staticInit(),
            Un(),
            nr(),
            $(vr.length === 10),
            (m.requestAnimationFrame = zo.requestAnimationFrame),
            (m.pauseMainLoop = zo.pause),
            (m.resumeMainLoop = zo.resume),
            zo.init());
          {
            if (
              (le(),
              m.noExitRuntime && (Ye = m.noExitRuntime),
              m.preloadPlugins && (Mt = m.preloadPlugins),
              m.print && (E = m.print),
              m.printErr && (k = m.printErr),
              m.wasmBinary && (I = m.wasmBinary),
              ka(),
              m.arguments && (y = m.arguments),
              m.thisProgram && (C = m.thisProgram),
              $(
                typeof m.memoryInitializerPrefixURL == "undefined",
                "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead",
              ),
              $(
                typeof m.pthreadMainPrefixURL == "undefined",
                "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead",
              ),
              $(
                typeof m.cdInitializerPrefixURL == "undefined",
                "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead",
              ),
              $(
                typeof m.filePackagePrefixURL == "undefined",
                "Module.filePackagePrefixURL option was removed, use Module.locateFile instead",
              ),
              $(typeof m.read == "undefined", "Module.read option was removed"),
              $(
                typeof m.readAsync == "undefined",
                "Module.readAsync option was removed (modify readAsync in JS)",
              ),
              $(
                typeof m.readBinary == "undefined",
                "Module.readBinary option was removed (modify readBinary in JS)",
              ),
              $(
                typeof m.setWindowTitle == "undefined",
                "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)",
              ),
              $(
                typeof m.TOTAL_MEMORY == "undefined",
                "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY",
              ),
              $(
                typeof m.ENVIRONMENT == "undefined",
                "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)",
              ),
              $(
                typeof m.STACK_SIZE == "undefined",
                "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time",
              ),
              m.preInit)
            )
              for (
                typeof m.preInit == "function" && (m.preInit = [m.preInit]);
                m.preInit.length > 0;
              )
                m.preInit.shift()();
            F("preInit");
          }
          ((m.FS = Ot), (m.registeredTypes = mn));
          var Ra = [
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
          Ra.forEach(q);
          var La = [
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
            "runMainThreadEmAsm",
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
          (La.forEach(U),
            (m.getExceptionMessage = ln),
            (m.incrementExceptionRefcount = va),
            (m.decrementExceptionRefcount = Sa));
          var Ea = [
            We,
            qe,
            it,
            Wt,
            qt,
            Gt,
            jt,
            Kt,
            Qt,
            Xt,
            Yt,
            Jt,
            Zt,
            en,
            tn,
            nn,
            Ro,
            Lo,
            Eo,
            To,
            sa,
            ua,
            ca,
            ma,
            _a,
            fa,
            ga,
            ha,
            ya,
          ];
          function ka() {
            B("fetchSettings");
          }
          var Ia = {
            1544226: function (t, n) {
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
            1544513: function () {
              return Date.now();
            },
            1544536: function () {
              typeof Ot != "undefined" &&
                Ot.syncfs &&
                Ot.syncfs(!1, function (e) {});
            },
            1544781: function () {
              return typeof performance != "undefined" &&
                performance.timeOrigin > 0
                ? performance.timeOrigin + performance.now()
                : 0;
            },
          };
          function Ta(e, t) {
            var n = t ? rt(t) : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onCallEvent({
              eventType: e,
              userData: "",
              eventDataJson: n,
            });
          }
          function Da(e) {
            if (e && !self.__mlAbortPatched) {
              self.__mlAbortPatched = !0;
              var t = de;
              de = function (n) {
                if (self.__inMLInference && m._wasm_throw_ml_abort) {
                  (m.onAbort && m.onAbort(n), (n = "Aborted(" + n + ")"), k(n));
                  var e = ht(n) + 1,
                    r = Ae(),
                    o = Oe(e);
                  (zt(n, o, e), m._wasm_throw_ml_abort(o), Fe(r));
                  return;
                }
                t(n);
              };
            }
            self.__inMLInference = e;
          }
          function xa(e, t) {
            if (!e || t <= 0) return 0;
            var n =
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getPersistentDirectoryPath();
            if (n) {
              var r = ht(n) + 1;
              return (zt(n, e, t), r);
            }
            return 0;
          }
          function $a(e) {
            var t = e ? rt(e) : null,
              n =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBweModelPath({
                  versionName: t,
                });
            if (n) {
              var r = ht(n) + 1,
                o = ti(r);
              return (zt(n, o, r), o);
            }
            return null;
          }
          function Pa(e, t) {
            var n = t ? rt(t) : null,
              r =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getMLModelPathForType(
                  { modelType: e, versionName: n },
                );
            if (r) {
              var o = ht(r) + 1,
                a = ti(o);
              return (zt(r, a, o), a);
            }
            return null;
          }
          function Na(e, t) {
            if (t == null) {
              var n = new Error("get_random_bytes_js: rawBytesPtr is null");
              throw (n.stack, n);
            }
            var r = new Uint8Array(e),
              o = self.crypto.getRandomValues(r);
            ba(o, t);
          }
          function Ma(e) {
            var t = rt(e);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.isParticipantKnownContact(
              { jid: t },
            );
          }
          function wa(e, t, n, r, o, a, i, l, s, u) {
            if (
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks ||
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks
                .onVideoFrameWasmToJs
            )
              return 1;
            var c = (H(), X),
              d = new Uint8Array(n);
            d.set(c.subarray(t, t + n));
            var m = rt(e);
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
          function Aa(e, t, n, r) {
            var o = (H(), X),
              a = new Uint8Array(r);
            a.set(o.subarray(n, n + r));
            var i = rt(t),
              l = rt(e);
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onSignalingXmpp({
              peerJid: l,
              callId: i,
              xmlPayload: a,
            });
          }
          function Fa(e, t) {
            var n = t ? rt(t).trim() : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
              level: e,
              message: n,
            });
          }
          function Oa(e, t, n, r, o) {
            var a = (H(), X),
              i = a.length;
            if (e < 0 || e >= i || t < 0 || e + t > i) return -1;
            var l = a.subarray(e, e + t);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.sendDataToRelay(
              { data: l, len: t, ip: rt(n), port: r, copyBeforePost: o !== 0 },
            );
          }
          function Ba(e, t, n, r, o, a) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initCaptureDriverJS({
              sample_rate: e,
              channels: t,
              bits_per_sample: n,
              frames_per_chunk: r,
              device_type: o,
              auto_gain_control: !!a,
            });
          }
          function Wa(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startCaptureJS({
              device_type: e,
            });
          }
          function qa(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopCaptureJS({
              device_type: e,
            });
          }
          function Ua(e, t, n, r) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initPlaybackDriverJS(
              {
                sample_rate: e,
                channels: t,
                bits_per_sample: n,
                frames_per_chunk: r,
              },
            );
          }
          function Va() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startPlaybackJS();
          }
          function Ha() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopPlaybackJS();
          }
          function Ga() {
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBrowserAudioProcessingStatus();
          }
          function za(e, t, n, r) {
            var o = { width: e, height: t, max_fps: n };
            (r >= 0 && (o.encoded = r !== 0),
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startDesktopCaptureJS(
                o,
              ));
          }
          function ja() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopDesktopCaptureJS();
          }
          function Ka(e, t, n, r, o, a) {
            var i = {
              camera_id: rt(e),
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
          function Qa() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopVideoCaptureJS();
          }
          var Xa = O("___getTypeName"),
            Ya = O("__embind_initialize_bindings"),
            Ja = (m._wasm_throw_ml_abort = O("_wasm_throw_ml_abort")),
            Za = O("_pthread_self"),
            ei = (m._free = O("_free")),
            ti = (m._malloc = O("_malloc")),
            ni = O("_fflush"),
            ri = O("_strerror"),
            oi = O("_ntohs"),
            ai = O("_htons"),
            ii = O("_htonl"),
            li =
              (m.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                O(
                  "__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            si =
              (m.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                O(
                  "__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            ui = O("___cxa_increment_exception_refcount"),
            ci = O("__emscripten_tls_init"),
            di = O("_emscripten_builtin_memalign"),
            mi = O("__emscripten_thread_init"),
            pi = O("__emscripten_thread_crashed"),
            _i = O("_emscripten_stack_get_end"),
            fi = O("_emscripten_stack_get_base"),
            gi = O("__emscripten_run_js_on_main_thread"),
            hi = O("__emscripten_thread_free_data"),
            yi = O("__emscripten_thread_exit"),
            Ci = O("__emscripten_timeout"),
            bi = O("__emscripten_check_mailbox"),
            vi = O("___trap"),
            Si = O("_emscripten_stack_init"),
            Ri = O("_emscripten_stack_set_limits"),
            Li = O("_emscripten_stack_get_free"),
            Ei = O("__emscripten_stack_restore"),
            ki = O("__emscripten_stack_alloc"),
            Ii = O("_emscripten_stack_get_current"),
            Ti = O("___cxa_decrement_exception_refcount"),
            Di = O("___thrown_object_from_unwind_exception"),
            xi = O("___get_exception_message"),
            $i = O("__indirect_function_table"),
            Pi = O("___cpp_exception"),
            Ni = O("wasmTable");
          function Mi(e) {
            ($(
              typeof e.__getTypeName != "undefined",
              "missing Wasm export: __getTypeName",
            ),
              (Xa = me("__getTypeName", 1)),
              $(
                typeof e._embind_initialize_bindings != "undefined",
                "missing Wasm export: _embind_initialize_bindings",
              ),
              (Ya = me("_embind_initialize_bindings", 0)),
              $(
                typeof e.wasm_throw_ml_abort != "undefined",
                "missing Wasm export: wasm_throw_ml_abort",
              ),
              (Ja = m._wasm_throw_ml_abort = me("wasm_throw_ml_abort", 1)),
              $(
                typeof e.pthread_self != "undefined",
                "missing Wasm export: pthread_self",
              ),
              (Za = me("pthread_self", 0)),
              $(typeof e.free != "undefined", "missing Wasm export: free"),
              (ei = m._free = me("free", 1)),
              $(typeof e.malloc != "undefined", "missing Wasm export: malloc"),
              (ti = m._malloc = me("malloc", 1)),
              $(typeof e.fflush != "undefined", "missing Wasm export: fflush"),
              (ni = me("fflush", 1)),
              $(
                typeof e.strerror != "undefined",
                "missing Wasm export: strerror",
              ),
              (ri = me("strerror", 1)),
              $(typeof e.ntohs != "undefined", "missing Wasm export: ntohs"),
              (oi = me("ntohs", 1)),
              $(typeof e.htons != "undefined", "missing Wasm export: htons"),
              (ai = me("htons", 1)),
              $(typeof e.htonl != "undefined", "missing Wasm export: htonl"),
              (ii = me("htonl", 1)),
              $(
                typeof e._ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj !=
                  "undefined",
                "missing Wasm export: _ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              ),
              (li =
                m.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                  me(
                    "_ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                    3,
                  )),
              $(
                typeof e._ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj !=
                  "undefined",
                "missing Wasm export: _ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              ),
              (si =
                m.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                  me(
                    "_ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                    3,
                  )),
              $(
                typeof e.__cxa_increment_exception_refcount != "undefined",
                "missing Wasm export: __cxa_increment_exception_refcount",
              ),
              (ui = me("__cxa_increment_exception_refcount", 1)),
              $(
                typeof e._emscripten_tls_init != "undefined",
                "missing Wasm export: _emscripten_tls_init",
              ),
              (ci = me("_emscripten_tls_init", 0)),
              $(
                typeof e.emscripten_builtin_memalign != "undefined",
                "missing Wasm export: emscripten_builtin_memalign",
              ),
              (di = me("emscripten_builtin_memalign", 2)),
              $(
                typeof e._emscripten_thread_init != "undefined",
                "missing Wasm export: _emscripten_thread_init",
              ),
              (mi = me("_emscripten_thread_init", 6)),
              $(
                typeof e._emscripten_thread_crashed != "undefined",
                "missing Wasm export: _emscripten_thread_crashed",
              ),
              (pi = me("_emscripten_thread_crashed", 0)),
              $(
                typeof e.emscripten_stack_get_end != "undefined",
                "missing Wasm export: emscripten_stack_get_end",
              ),
              (_i = e.emscripten_stack_get_end),
              $(
                typeof e.emscripten_stack_get_base != "undefined",
                "missing Wasm export: emscripten_stack_get_base",
              ),
              (fi = e.emscripten_stack_get_base),
              $(
                typeof e._emscripten_run_js_on_main_thread != "undefined",
                "missing Wasm export: _emscripten_run_js_on_main_thread",
              ),
              (gi = me("_emscripten_run_js_on_main_thread", 5)),
              $(
                typeof e._emscripten_thread_free_data != "undefined",
                "missing Wasm export: _emscripten_thread_free_data",
              ),
              (hi = me("_emscripten_thread_free_data", 1)),
              $(
                typeof e._emscripten_thread_exit != "undefined",
                "missing Wasm export: _emscripten_thread_exit",
              ),
              (yi = me("_emscripten_thread_exit", 1)),
              $(
                typeof e._emscripten_timeout != "undefined",
                "missing Wasm export: _emscripten_timeout",
              ),
              (Ci = me("_emscripten_timeout", 2)),
              $(
                typeof e._emscripten_check_mailbox != "undefined",
                "missing Wasm export: _emscripten_check_mailbox",
              ),
              (bi = me("_emscripten_check_mailbox", 0)),
              $(typeof e.__trap != "undefined", "missing Wasm export: __trap"),
              (vi = e.__trap),
              $(
                typeof e.emscripten_stack_init != "undefined",
                "missing Wasm export: emscripten_stack_init",
              ),
              (Si = e.emscripten_stack_init),
              $(
                typeof e.emscripten_stack_set_limits != "undefined",
                "missing Wasm export: emscripten_stack_set_limits",
              ),
              (Ri = e.emscripten_stack_set_limits),
              $(
                typeof e.emscripten_stack_get_free != "undefined",
                "missing Wasm export: emscripten_stack_get_free",
              ),
              (Li = e.emscripten_stack_get_free),
              $(
                typeof e._emscripten_stack_restore != "undefined",
                "missing Wasm export: _emscripten_stack_restore",
              ),
              (Ei = e._emscripten_stack_restore),
              $(
                typeof e._emscripten_stack_alloc != "undefined",
                "missing Wasm export: _emscripten_stack_alloc",
              ),
              (ki = e._emscripten_stack_alloc),
              $(
                typeof e.emscripten_stack_get_current != "undefined",
                "missing Wasm export: emscripten_stack_get_current",
              ),
              (Ii = e.emscripten_stack_get_current),
              $(
                typeof e.__cxa_decrement_exception_refcount != "undefined",
                "missing Wasm export: __cxa_decrement_exception_refcount",
              ),
              (Ti = me("__cxa_decrement_exception_refcount", 1)),
              $(
                typeof e.__thrown_object_from_unwind_exception != "undefined",
                "missing Wasm export: __thrown_object_from_unwind_exception",
              ),
              (Di = me("__thrown_object_from_unwind_exception", 1)),
              $(
                typeof e.__get_exception_message != "undefined",
                "missing Wasm export: __get_exception_message",
              ),
              (xi = me("__get_exception_message", 3)),
              $(
                typeof e.__indirect_function_table != "undefined",
                "missing Wasm export: __indirect_function_table",
              ),
              ($i = Ni = e.__indirect_function_table),
              $(
                typeof e.__cpp_exception != "undefined",
                "missing Wasm export: __cpp_exception",
              ),
              (Pi = e.__cpp_exception));
          }
          var wi;
          function Ai() {
            wi = {
              __assert_fail: ot,
              __call_sighandler: at,
              __pthread_create_js: st,
              __syscall_fcntl64: Wt,
              __syscall_fstat64: qt,
              __syscall_ftruncate64: Gt,
              __syscall_getcwd: jt,
              __syscall_getdents64: Kt,
              __syscall_ioctl: Qt,
              __syscall_lstat64: Xt,
              __syscall_mkdirat: Yt,
              __syscall_newfstatat: Jt,
              __syscall_openat: Zt,
              __syscall_rmdir: en,
              __syscall_stat64: tn,
              __syscall_unlinkat: nn,
              __throw_exception_with_stack_trace: sn,
              _abort_js: un,
              _embind_register_bigint: vn,
              _embind_register_bool: Sn,
              _embind_register_class: cr,
              _embind_register_class_constructor: hr,
              _embind_register_class_function: Cr,
              _embind_register_emval: Er,
              _embind_register_float: Ir,
              _embind_register_function: Tr,
              _embind_register_integer: Dr,
              _embind_register_memory_view: xr,
              _embind_register_optional: Pr,
              _embind_register_std_string: Nr,
              _embind_register_std_wstring: qr,
              _embind_register_void: Ur,
              _emscripten_init_main_thread_js: Vr,
              _emscripten_lookup_name: jr,
              _emscripten_notify_mailbox_postmessage: Zr,
              _emscripten_receive_on_main_thread_js: to,
              _emscripten_runtime_keepalive_clear: no,
              _emscripten_thread_cleanup: ro,
              _emscripten_thread_mailbox_await: Yr,
              _emscripten_thread_set_strongref: oo,
              _emval_create_invoker: po,
              _emval_decref: Sr,
              _emval_invoke: _o,
              _emval_run_destructors: fo,
              _gmtime_js: go,
              _localtime_js: vo,
              _mktime_js: So,
              _mmap_js: Ro,
              _msync_js: Lo,
              _munmap_js: Eo,
              _setitimer_js: To,
              _tzset_js: Do,
              call_init_capture_driver_js_sync: Ba,
              call_init_playback_driver_js_sync: Ua,
              call_sendto: Oa,
              call_start_capture_js_sync: Wa,
              call_start_desktop_capture_js_sync: za,
              call_start_playback_js_sync: Va,
              call_start_video_capture_js_sync: Ka,
              call_stop_capture_js_sync: qa,
              call_stop_desktop_capture_js_sync: ja,
              call_stop_playback_js_sync: Ha,
              call_stop_video_capture_js_sync: Qa,
              clock_time_get: No,
              emscripten_asm_const_async_on_main_thread: Fo,
              emscripten_asm_const_double: Bo,
              emscripten_asm_const_int: Wo,
              emscripten_async_call: Ko,
              emscripten_check_blocking_allowed: Qo,
              emscripten_date_now: xo,
              emscripten_err: Xo,
              emscripten_exit_with_live_runtime: Yo,
              emscripten_get_heap_max: Zo,
              emscripten_get_now: Io,
              emscripten_num_logical_cores: ea,
              emscripten_resize_heap: na,
              emscripten_runtime_keepalive_pop: ra,
              emscripten_runtime_keepalive_push: oa,
              environ_get: sa,
              environ_sizes_get: ua,
              exit: Ve,
              fd_close: ca,
              fd_pread: ma,
              fd_pwrite: _a,
              fd_read: fa,
              fd_seek: ga,
              fd_sync: ha,
              fd_write: ya,
              get_bwe_ml_model_path_js: $a,
              get_ml_model_path_for_type_js: Pa,
              get_random_bytes_js: Na,
              is_participant_known_contact_js: Ma,
              loggingCallback_js_sync: Fa,
              memory: et,
              on_call_event_js_sync: Ta,
              proc_exit: We,
              query_browser_audio_processing_status_js_sync: Ga,
              random_get: Ca,
              renderVideoFrame_js: wa,
              sendSignalingXMPP_js_sync: Aa,
              set_ml_inference_flag: Da,
              write_persistent_directory_path_js: xa,
            };
          }
          var Fi;
          function Oi() {
            ($(!h), Si(), N());
          }
          function Bi() {
            if (Ie > 0) {
              Te = Bi;
              return;
            }
            if (h) {
              (G == null || G(m), ue());
              return;
            }
            if ((Oi(), se(), Ie > 0)) {
              Te = Bi;
              return;
            }
            function e() {
              var e;
              ($(!Fi),
                (Fi = !0),
                (m.calledRun = !0),
                !D &&
                  (ue(),
                  G == null || G(m),
                  (e = m.onRuntimeInitialized) == null || e.call(m),
                  F("onRuntimeInitialized"),
                  $(
                    !m._main,
                    'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]',
                  ),
                  ce()));
            }
            (m.setStatus
              ? (m.setStatus("Running..."),
                setTimeout(function () {
                  (setTimeout(function () {
                    return m.setStatus("");
                  }, 1),
                    e());
                }, 1))
              : e(),
              M());
          }
          function Wi() {
            var e = E,
              t = k,
              n = !1;
            E = k = function (t) {
              n = !0;
            };
            try {
              ni(0);
              for (var r of ["stdout", "stderr"]) {
                var o,
                  a = Ot.analyzePath("/dev/" + r);
                if (!a) return;
                var i = a.object,
                  l = i.rdev,
                  s = vt.ttys[l];
                (o = s) != null &&
                  (o = o.output) != null &&
                  o.length &&
                  (n = !0);
              }
            } catch (e) {}
            ((E = e),
              (k = t),
              n &&
                Ze(
                  "stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.",
                ));
          }
          var qi;
          ((qi = await be()),
            Object.defineProperty(m, "PThread", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Ge,
            }),
            Object.defineProperty(m, "checkMailbox", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Jr,
            }),
            Object.defineProperty(m, "establishStackSpace", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Ke,
            }),
            Object.defineProperty(m, "getExceptionMessage", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: ln,
            }),
            Object.defineProperty(m, "invokeEntryPoint", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Xe,
            }),
            Object.defineProperty(m, "_pthread_self", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Za,
            }),
            Object.defineProperty(m, "__embind_initialize_bindings", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Ya,
            }),
            Object.defineProperty(m, "__emscripten_thread_crashed", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: pi,
            }),
            Object.defineProperty(m, "__emscripten_thread_exit", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: yi,
            }),
            Object.defineProperty(m, "__emscripten_thread_init", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: mi,
            }),
            Object.defineProperty(m, "__emscripten_thread_mailbox_await", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Yr,
            }),
            Bi());
          for (var Ui of [
            [
              "GROWABLE_HEAP_U8",
              function () {
                return (H(), X);
              },
            ],
            [
              "GROWABLE_HEAP_F32",
              function () {
                return (H(), te);
              },
            ],
          ]) {
            var Vi = Ui[0],
              Hi = Ui[1];
            Object.defineProperty(m, Vi, {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Hi,
            });
          }
          ae
            ? (d = m)
            : (d = new Promise(function (e, t) {
                ((G = e), (z = t));
              }));
          var Gi = async function (n) {
            n in t ||
              Object.defineProperty(t, n, {
                configurable: !0,
                get: function () {
                  de(
                    "Access to module property ('" +
                      n +
                      "') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.",
                  );
                },
              });
          };
          for (var zi of Object.keys(m)) await Gi(zi);
          return d;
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
