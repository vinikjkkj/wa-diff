__d(
  "WAWebVoipWebWasmLoader_ProdLabvideo_internal.worker",
  ["WorkerBundleResource", "WorkerClient", "WorkerMessagePort", "bx"],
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
          var r,
            a,
            i = this;
          t === void 0 && (t = {});
          var l;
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
          var d = t,
            m = !!globalThis.window,
            p = !!globalThis.WorkerGlobalScope,
            _ =
              ((r = globalThis.process) == null || (r = r.versions) == null
                ? void 0
                : r.node) &&
              ((a = globalThis.process) == null ? void 0 : a.type) !=
                "renderer",
            f = !m && !_ && !p,
            g = d.ENVIRONMENT_IS_PTHREAD || !1;
          g &&
            (x(
              !globalThis.moduleLoaded,
              "module should only be loaded once on each pthread worker",
            ),
            (globalThis.moduleLoaded = !0));
          var h = [],
            y = "./this.program",
            C = function (t, n) {
              throw n;
            };
          p && (n = self.location.href);
          var b = "";
          function v(e) {
            return d.locateFile ? d.locateFile(e, b) : b + e;
          }
          var S, R;
          if (!f)
            if (m || p) {
              try {
                b = new URL(".", n).href;
              } catch (e) {}
              if (!(globalThis.window || globalThis.WorkerGlobalScope))
                throw new Error(
                  "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
                );
              (p &&
                (R = function (t) {
                  var e = new XMLHttpRequest();
                  return (
                    e.open("GET", t, !1),
                    (e.responseType = "arraybuffer"),
                    e.send(null),
                    new Uint8Array(e.response)
                  );
                }),
                (S = async function (t) {
                  x(!$(t), "readAsync does not work with file:// URLs");
                  var e = await fetch(t, { credentials: "same-origin" });
                  if (e.ok) return e.arrayBuffer();
                  throw new Error(e.status + " : " + e.url);
                }));
            } else throw new Error("environment detection error");
          var L = console.log.bind(console),
            E = console.error.bind(console);
          (x(
            m || p || _,
            "Pthreads do not work in this environment yet (need Web Workers, or an alternative to them)",
          ),
            x(
              !_,
              "node environment detected but not enabled at build time.  Add `node` to `-sENVIRONMENT` to enable.",
            ),
            x(
              !f,
              "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.",
            ));
          var k;
          globalThis.WebAssembly || E("no native wasm support detected");
          var I,
            T = !1,
            D;
          function x(e, t) {
            e || ce("Assertion failed" + (t ? ": " + t : ""));
          }
          var $ = function (t) {
            return t.startsWith("file://");
          };
          function P() {
            var e = pi();
            (x((e & 3) == 0),
              e == 0 && (e += 4),
              ((V(), Z)[e >> 2] = 34821223),
              ((V(), Z)[(e + 4) >> 2] = 2310721022),
              ((V(), Z)[0] = 1668509029));
          }
          function N() {
            if (!T) {
              var e = pi();
              e == 0 && (e += 4);
              var t = (V(), Z)[e >> 2],
                n = (V(), Z)[(e + 4) >> 2];
              ((t != 34821223 || n != 2310721022) &&
                ce(
                  "Stack overflow! Stack cookie has been overwritten at " +
                    Ve(e) +
                    ", expected hex dwords 0x89BACDFE and 0x2135467, but received " +
                    Ve(n) +
                    " " +
                    Ve(t),
                ),
                (V(), Z)[0] != 1668509029 &&
                  ce(
                    "Runtime error: The application has corrupted its heap memory area (address zero)!",
                  ));
            }
          }
          var M = !0;
          function w() {
            var e;
            (e = console).warn.apply(e, arguments);
          }
          (function () {
            var e = new Int16Array(1),
              t = new Int8Array(e.buffer);
            ((e[0] = 25459),
              (t[0] !== 115 || t[1] !== 99) &&
                ce(
                  "Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)",
                ));
          })();
          function A(e) {
            Object.getOwnPropertyDescriptor(d, e) ||
              Object.defineProperty(d, e, {
                configurable: !0,
                set: function () {
                  ce(
                    "Attempt to set `Module." +
                      e +
                      "` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'",
                  );
                },
              });
          }
          function F(e) {
            return function () {
              return x(
                !1,
                "call to '" +
                  e +
                  "' via reference taken before Wasm module initialization",
              );
            };
          }
          function O(e) {
            Object.getOwnPropertyDescriptor(d, e) &&
              ce(
                "`Module." +
                  e +
                  "` was supplied but `" +
                  e +
                  "` not included in INCOMING_MODULE_JS_API",
              );
          }
          function B(e) {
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
          function W(e) {
            q(e);
          }
          function q(e) {
            g ||
              Object.getOwnPropertyDescriptor(d, e) ||
              Object.defineProperty(d, e, {
                configurable: !0,
                get: function () {
                  var t =
                    "'" +
                    e +
                    "' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)";
                  (B(e) &&
                    (t +=
                      ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                    ce(t));
                },
              });
          }
          function U() {
            function e() {
              var e = 0;
              return (
                oe && typeof Ja != "undefined" && (e = Ja()),
                "w:" + z + ",t:" + Ve(e) + ":"
              );
            }
            var t = w;
            w = function () {
              for (
                var n = arguments.length, r = new Array(n), o = 0;
                o < n;
                o++
              )
                r[o] = arguments[o];
              return t.apply(void 0, [e()].concat(r));
            };
          }
          U();
          function V() {
            Ze.buffer != K.buffer && ae();
          }
          var H,
            G,
            z = 0,
            j = function () {
              return self.startWorker(d);
            },
            K,
            Q,
            X,
            Y,
            J,
            Z,
            ee,
            te,
            ne,
            re,
            oe = !1;
          function ae() {
            var e = Ze.buffer;
            ((K = new Int8Array(e)),
              (X = new Int16Array(e)),
              (Q = new Uint8Array(e)),
              (Y = new Uint16Array(e)),
              (J = new Int32Array(e)),
              (Z = new Uint32Array(e)),
              (ee = new Float32Array(e)),
              (te = new Float64Array(e)),
              (ne = new BigInt64Array(e)),
              (re = new BigUint64Array(e)));
          }
          function ie() {
            if (g) {
              ((Ze = d.wasmMemory), ae());
              return;
            }
            if (d.wasmMemory) Ze = d.wasmMemory;
            else {
              var e = d.INITIAL_MEMORY || 11534336;
              (x(
                e >= 1048576,
                "INITIAL_MEMORY should be larger than STACK_SIZE, was " +
                  e +
                  "! (STACK_SIZE=1048576)",
              ),
                (Ze = new WebAssembly.Memory({
                  initial: e / 65536,
                  maximum: 32768,
                  shared: !0,
                })));
            }
            ae();
          }
          x(
            globalThis.Int32Array &&
              globalThis.Float64Array &&
              Int32Array.prototype.subarray &&
              Int32Array.prototype.set,
            "JS engine does not provide full typed array support",
          );
          function le() {
            if ((x(!g), d.preRun))
              for (
                typeof d.preRun == "function" && (d.preRun = [d.preRun]);
                d.preRun.length;
              )
                Ee(d.preRun.shift());
            (A("preRun"), Re(Le));
          }
          function se() {
            if ((x(!oe), (oe = !0), g)) return j();
            (N(),
              !d.noFSInit && !Ft.initialized && Ft.init(),
              bt.init(),
              Wi.__wasm_call_ctors(),
              (Ft.ignorePermissions = !1));
          }
          function ue() {
            if ((N(), !g)) {
              if (d.postRun)
                for (
                  typeof d.postRun == "function" && (d.postRun = [d.postRun]);
                  d.postRun.length;
                )
                  ze(d.postRun.shift());
              (A("postRun"), Re(Ge));
            }
          }
          function ce(e) {
            var t;
            ((t = d.onAbort) == null || t.call(d, e),
              (e = "Aborted(" + e + ")"),
              E(e),
              (T = !0),
              oe && bi());
            var n = new WebAssembly.RuntimeError(e);
            throw (G == null || G(n), n);
          }
          function de(e, t) {
            return function () {
              x(
                oe,
                "native function `" +
                  e +
                  "` called before runtime initialization",
              );
              var n = Wi[e];
              return (
                x(n, "exported native function `" + e + "` not found"),
                x(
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
          var me = c;
          function pe() {
            return v("wa_voip_shared.wasm");
          }
          function _e(e) {
            if (e == me && k) return new Uint8Array(k);
            if (R) return R(e);
            throw "both async and sync fetching of the wasm failed";
          }
          async function fe(e) {
            if (!k)
              try {
                var t = await S(e);
                return new Uint8Array(t);
              } catch (e) {}
            return _e(e);
          }
          async function ge(e, t) {
            try {
              var n = await fe(e),
                r = await WebAssembly.instantiate(n, t);
              return r;
            } catch (t) {
              (E("failed to asynchronously prepare wasm: " + t),
                $(e) &&
                  E(
                    "warning: Loading from a file URI (" +
                      e +
                      ") is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing",
                  ),
                ce(t));
            }
          }
          async function he(e, t, n) {
            if (!e)
              try {
                var r = fetch(t, { credentials: "same-origin" }),
                  o = await WebAssembly.instantiateStreaming(r, n);
                return o;
              } catch (e) {
                (E("wasm streaming compile failed: " + e),
                  E("falling back to ArrayBuffer instantiation"));
              }
            return ge(t, n);
          }
          function ye() {
            wi();
            var e = { env: Mi, wasi_snapshot_preview1: Mi };
            return e;
          }
          async function Ce() {
            function e(e, t) {
              return (
                (Wi = e.exports),
                Ye(Wi._emscripten_tls_init),
                Ni(Wi),
                (I = t),
                Wi
              );
            }
            var t = d;
            function n(n) {
              return (
                x(
                  d === t,
                  "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?",
                ),
                (t = null),
                e(n.instance, n.module)
              );
            }
            var r = ye();
            if (d.instantiateWasm)
              return new Promise(function (t, n) {
                try {
                  d.instantiateWasm(r, function (n, r) {
                    t(e(n, r));
                  });
                } catch (e) {
                  (E("Module.instantiateWasm callback failed with error: " + e),
                    n(e));
                }
              });
            if (g) {
              x(I, "wasmModule should have been received via postMessage");
              var o = new WebAssembly.Instance(I, ye());
              return e(o, I);
            }
            me != null || (me = pe());
            var a = await he(k, me, r),
              i = n(a);
            return i;
          }
          var be = function (t) {
              ((this.name = "ExitStatus"),
                (this.message = "Program terminated with exit(" + t + ")"),
                (this.status = t));
            },
            ve = function (t) {
              (t.terminate(),
                t.removeAllMessageListeners("cmd"),
                t.addMessageListener("cmd", function (e) {
                  var n = e.cmd;
                  E(
                    'received "' +
                      n +
                      '" command from terminated worker: ' +
                      t.workerID,
                  );
                }));
            },
            Se = function (t) {
              (x(
                !g,
                "Internal Error! cleanupThread() can only ever be called from main application thread!",
              ),
                x(t, "Internal Error! Null pthread_ptr in cleanupThread!"));
              var e = He.pthreads[t];
              (x(e), He.returnWorkerToPool(e));
            },
            Re = function (t) {
              for (; t.length > 0; ) t.shift()(d);
            },
            Le = [],
            Ee = function (t) {
              return Le.push(t);
            },
            ke = 0,
            Ie = null,
            Te = {},
            De = null,
            xe = function (t) {
              var e;
              if (
                (ke--,
                (e = d.monitorRunDependencies) == null || e.call(d, ke),
                x(t, "removeRunDependency requires an ID"),
                x(Te[t]),
                delete Te[t],
                ke == 0 &&
                  (De !== null && (clearInterval(De), (De = null)), Ie))
              ) {
                var n = Ie;
                ((Ie = null), n());
              }
            },
            $e = function (t) {
              var e;
              (ke++,
                (e = d.monitorRunDependencies) == null || e.call(d, ke),
                x(t, "addRunDependency requires an ID"),
                x(!Te[t]),
                (Te[t] = 1),
                De === null &&
                  globalThis.setInterval &&
                  (De = setInterval(function () {
                    if (T) {
                      (clearInterval(De), (De = null));
                      return;
                    }
                    var e = !1;
                    for (var t in Te)
                      (e || ((e = !0), E("still waiting on run dependencies:")),
                        E("dependency: " + t));
                    e && E("(end of list)");
                  }, 1e4)));
            },
            Pe = function (t) {
              (x(
                !g,
                "Internal Error! spawnThread() can only ever be called from main application thread!",
              ),
                x(t.pthread_ptr, "Internal error, no pthread ptr!"));
              var e = He.getNewWorker();
              if (!e) return 6;
              (x(!e.pthread_ptr, "Internal error!"),
                He.runningWorkers.push(e),
                (He.pthreads[t.pthread_ptr] = e),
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
            Ne = 0,
            Me = function () {
              return Xe || Ne > 0;
            },
            we = function () {
              return ki();
            },
            Ae = function (t) {
              return Li(t);
            },
            Fe = function (t) {
              return Ei(t);
            },
            Oe = function (t, n, r) {
              for (
                var e = (arguments.length <= 3 ? 0 : arguments.length - 3) * 2,
                  o = we(),
                  a = Fe(e * 8),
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
                  ? (((V(), ne)[i + 2 * l] = BigInt(1)),
                    ((V(), ne)[i + 2 * l + 1] = s))
                  : (((V(), ne)[i + 2 * l] = BigInt(0)),
                    ((V(), te)[i + 2 * l + 1] = s));
              }
              var u = fi(t, n, e, a, r);
              return (Ae(o), u);
            };
          function Be(e) {
            if (g) return Oe(0, 0, 1, e);
            if (((D = e), !Me())) {
              var t;
              (He.terminateAllThreads(),
                (t = d.onExit) == null || t.call(d, e),
                (T = !0));
            }
            C(e, new be(e));
          }
          function We(e) {
            if (g) return Oe(1, 0, 0, e);
            Ue(e);
          }
          var qe = function (t, n) {
              if (((D = t), Bi(), g)) throw (x(!n), We(t), "unwind");
              if (Me() && !n) {
                var e =
                  "program exited (with status: " +
                  t +
                  "), but keepRuntimeAlive() is set (counter=" +
                  Ne +
                  ") due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)";
                (G == null || G(e), E(e));
              }
              Be(t);
            },
            Ue = qe,
            Ve = function (t) {
              return (
                x(
                  typeof t == "number",
                  "ptrToString expects a number, got " + typeof t,
                ),
                (t >>>= 0),
                "0x" + t.toString(16).padStart(8, "0")
              );
            },
            He = {
              unusedWorkers: [],
              runningWorkers: [],
              tlsInitFunctions: [],
              pthreads: {},
              nextWorkerID: 1,
              init: function () {
                g || He.initMainThread();
              },
              initMainThread: function () {
                for (
                  var e =
                    typeof d.pthreadPoolSizeOverride == "number"
                      ? d.pthreadPoolSizeOverride
                      : 20;
                  e--;
                )
                  He.allocateUnusedWorker();
                Ee(function () {
                  $e("loading-workers");
                  var e = 15e3,
                    t = !1,
                    n = function (o, a) {
                      if (!t) {
                        ((t = !0), clearTimeout(r));
                        var n = 0;
                        try {
                          if (o) {
                            var i = [],
                              l = [];
                            for (var s of He.unusedWorkers)
                              s.loaded ? i.push(s) : l.push(s);
                            for (var s of l)
                              try {
                                ve(s);
                              } catch (e) {
                                E(
                                  "voip: ThreadPoolManager: failed to terminate timed-out pthread worker " +
                                    s.workerID +
                                    ": " +
                                    e,
                                );
                              }
                            ((n = l.length),
                              (He.unusedWorkers = i),
                              E(
                                "voip: ThreadPoolManager: " +
                                  (a === void 0
                                    ? "pthread worker prewarm timed out after " +
                                      e +
                                      "ms"
                                    : "pthread worker prewarm failed: " + a) +
                                  "; continuing with " +
                                  i.length +
                                  " ready workers",
                              ));
                          }
                        } finally {
                          xe("loading-workers");
                        }
                      }
                    },
                    r = setTimeout(function () {
                      return n(!0);
                    }, e);
                  He.loadWasmModuleToAllWorkers().then(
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
                x(
                  !g,
                  "Internal Error! terminateAllThreads() can only ever be called from main application thread!",
                );
                for (var e of He.runningWorkers) ve(e);
                for (var e of He.unusedWorkers) ve(e);
                ((He.unusedWorkers = []),
                  (He.runningWorkers = []),
                  (He.pthreads = {}));
              },
              returnWorkerToPool: function (t) {
                var e = t.pthread_ptr;
                (delete He.pthreads[e],
                  He.unusedWorkers.push(t),
                  He.runningWorkers.splice(He.runningWorkers.indexOf(t), 1),
                  (t.pthread_ptr = 0),
                  gi(e));
              },
              threadInitTLS: function () {
                He.tlsInitFunctions.forEach(function (e) {
                  return e();
                });
              },
              loadWasmModuleToWorker: function (n) {
                return new Promise(function (t) {
                  (n.addMessageListener("cmd", function (e) {
                    var r = e,
                      o = r.cmd;
                    if (r.targetThread && r.targetThread != Ja()) {
                      var a = He.pthreads[r.targetThread];
                      a
                        ? a.postMessage(
                            babelHelpers.extends({}, r, { type: "cmd" }),
                            r.transferList,
                          )
                        : E(
                            'Internal error! Worker sent a message "' +
                              o +
                              '" to target pthread ' +
                              r.targetThread +
                              ", but that thread no longer exists!",
                          );
                      return;
                    }
                    if (o === "checkMailbox") Yr();
                    else if (o === "spawnThread") Pe(r);
                    else if (o === "cleanupThread")
                      Qr(function () {
                        return Se(r.thread);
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
                      if (Ai && typeof d.onPthreadGlueFailure == "function")
                        d.onPthreadGlueFailure(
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
                          ce(i);
                        } catch (e) {}
                    } else
                      o === "wasmGlueBuildSkewObserved"
                        ? typeof d.onWasmGlueBuildSkewObserved == "function" &&
                          d.onWasmGlueBuildSkewObserved(r)
                        : o === "loaded"
                          ? ((n.loaded = !0), t(n))
                          : r.target === "setimmediate"
                            ? n.postMessage(
                                babelHelpers.extends({}, r, { type: "cmd" }),
                              )
                            : o === "callHandler"
                              ? d[r.handler].apply(d, r.args)
                              : o && E("worker sent an unknown command " + o);
                  }),
                    n.addMessageListener(
                      "waWasmWorkerCompatibleCallback",
                      function (t) {
                        var n = t.type,
                          r = t.__name,
                          o = babelHelpers.objectWithoutPropertiesLoose(t, e);
                        i.WhatsAppVoipWasmWorkerCompatibleCallbacks[r](o);
                      },
                    ),
                    (n.onerror = function (e) {
                      var t = "worker sent an error!";
                      throw (
                        n.pthread_ptr &&
                          (t =
                            "Pthread " + Ve(n.pthread_ptr) + " sent an error!"),
                        E(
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
                    x(
                      Ze instanceof WebAssembly.Memory,
                      "WebAssembly memory should have been loaded by now!",
                    ),
                    x(
                      I instanceof WebAssembly.Module,
                      "WebAssembly Module should have been loaded by now!",
                    ));
                  var r = [],
                    o = ["onExit", "onAbort", "print", "printErr"];
                  for (var a of o) d.propertyIsEnumerable(a) && r.push(a);
                  n.postMessage({
                    cmd: "load",
                    handlers: r,
                    wasmMemory: Ze,
                    wasmModule: I,
                    workerID: n.workerID,
                    wasmVariant: "prod-labvideo",
                    expectedBuildSha: s,
                    pinnedWorkerGlueUrl:
                      d.pinWorkerGlue === !0 && typeof u == "string" ? u : null,
                    type: "cmd",
                  });
                });
              },
              loadWasmModuleToAllWorkers: async function () {
                if (!g) {
                  var e = Promise.all(
                    He.unusedWorkers.map(He.loadWasmModuleToWorker),
                  );
                  return e;
                }
              },
              allocateUnusedWorker: function () {
                var e,
                  t = o("WorkerBundleResource").createDedicatedWebWorker(
                    WAWebVoipWebWasmWorkerResource,
                  );
                ((e = new (o("WorkerMessagePort").WorkerMessagePort)(
                  t,
                  "WAWebVoipWebWasmWorker",
                )),
                  o("WorkerClient").init(e),
                  (e.workerID = He.nextWorkerID++),
                  He.unusedWorkers.push(e));
              },
              getNewWorker: function () {
                return (
                  He.unusedWorkers.length == 0 &&
                    (E(
                      "Tried to spawn a new thread, but the thread pool is exhausted.\nThis might result in a deadlock unless some threads eventually exit or the code explicitly breaks out to the event loop.\nIf you want to increase the pool size, use setting `-sPTHREAD_POOL_SIZE=...`.\nIf you want to throw an explicit error instead of the risk of deadlocking in those cases, use setting `-sPTHREAD_POOL_SIZE_STRICT=2`.",
                    ),
                    He.allocateUnusedWorker(),
                    He.loadWasmModuleToWorker(He.unusedWorkers[0])),
                  He.unusedWorkers.pop()
                );
              },
            },
            Ge = [],
            ze = function (t) {
              return Ge.push(t);
            };
          function je(e) {
            var t = (V(), Z)[(e + 52) >> 2],
              n = (V(), Z)[(e + 56) >> 2],
              r = t - n;
            (x(t != 0),
              x(r != 0),
              x(t > r, "stackHigh must be higher then stackLow"),
              Si(t, r),
              Ae(t),
              P());
          }
          var Ke = function (t) {
              return Pi.get(t);
            },
            Qe = function (t, n) {
              ((Ne = 0), (Xe = 0));
              var e = Ke(t)(n);
              N();
              function r(e) {
                if (Me()) {
                  D = e;
                  return;
                }
                hi(e);
              }
              r(e);
            },
            Xe = !0,
            Ye = function (t) {
              return He.tlsInitFunctions.push(t);
            },
            Je = function (t) {
              (Je.shown || (Je.shown = {}),
                Je.shown[t] || ((Je.shown[t] = 1), E(t)));
            },
            Ze,
            et = new TextDecoder(),
            tt = function (t, n, r, o) {
              var e = n + r;
              if (o) return e;
              for (; t[n] && !(n >= e); ) ++n;
              return n;
            },
            nt = function (t, n, r) {
              if (
                (x(
                  typeof t == "number",
                  "UTF8ToString expects a number (got " + typeof t + ")",
                ),
                !t)
              )
                return "";
              var e = tt((V(), Q), t, n, r);
              return et.decode((V(), Q).slice(t, e));
            },
            rt = function (t, n, r, o) {
              return ce(
                "Assertion failed: " +
                  nt(t) +
                  ", at: " +
                  [
                    n ? nt(n) : "unknown filename",
                    r,
                    o ? nt(o) : "unknown function",
                  ],
              );
            },
            ot = function (t, n) {
              return Ke(t)(n);
            };
          function at(e, t, n, r) {
            return g ? Oe(2, 0, 1, e, t, n, r) : lt(e, t, n, r);
          }
          var it = function () {
              return !!globalThis.SharedArrayBuffer;
            },
            lt = function (t, n, r, o) {
              if (!it())
                return (
                  w(
                    "pthread_create: environment does not support SharedArrayBuffer, pthreads are not available",
                  ),
                  6
                );
              var e = [],
                a = 0;
              if (g && (e.length === 0 || a)) return at(t, n, r, o);
              var i = {
                startRoutine: r,
                pthread_ptr: t,
                arg: o,
                transferList: e,
              };
              return g
                ? ((i.cmd = "spawnThread"),
                  postMessage(babelHelpers.extends({}, i, { type: "cmd" }), e),
                  0)
                : Pe(i);
            },
            st = function () {
              x(Ot.varargs != null);
              var e = (V(), J)[+Ot.varargs >> 2];
              return ((Ot.varargs += 4), e);
            },
            ut = st,
            ct = {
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
                var e = ct.isAbs(t),
                  n = t.slice(-1) === "/";
                return (
                  (t = ct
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
                var e = ct.splitPath(t),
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
                return ct.normalize(t.join("/"));
              },
              join2: function (t, n) {
                return ct.normalize(t + "/" + n);
              },
            },
            dt = function () {
              return function (e) {
                return e.set(
                  crypto.getRandomValues(new Uint8Array(e.byteLength)),
                );
              };
            },
            mt = function (t) {
              (mt = dt())(t);
            },
            pt = {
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
                      : Ft.cwd();
                  if (typeof r != "string")
                    throw new TypeError(
                      "Arguments to path.resolve must be strings",
                    );
                  if (!r) return "";
                  ((e = r + "/" + e), (t = ct.isAbs(r)));
                }
                return (
                  (e = ct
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
                ((t = pt.resolve(t).slice(1)), (n = pt.resolve(n).slice(1)));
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
            _t = function (t, n, r, o) {
              n === void 0 && (n = 0);
              var e = tt(t, n, r, o);
              return et.decode(
                t.buffer ? t.slice(n, e) : new Uint8Array(t.slice(n, e)),
              );
            },
            ft = [],
            gt = function (t) {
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
            ht = function (t, n, r, o) {
              if (
                (x(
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
                    Je(
                      "Invalid Unicode code point " +
                        Ve(l) +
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
            yt = function (t, n, r) {
              var e = r > 0 ? r : gt(t) + 1,
                o = new Array(e),
                a = ht(t, o, 0, o.length);
              return (n && (o.length = a), o);
            },
            Ct = function () {
              if (!ft.length) {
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
                ft = yt(t, !0);
              }
              return ft.shift();
            },
            bt = {
              ttys: [],
              init: function () {},
              shutdown: function () {},
              register: function (t, n) {
                ((bt.ttys[t] = { input: [], output: [], ops: n }),
                  Ft.registerDevice(t, bt.stream_ops));
              },
              stream_ops: {
                open: function (t) {
                  var e = bt.ttys[t.node.rdev];
                  if (!e) throw new Ft.ErrnoError(43);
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
                    throw new Ft.ErrnoError(60);
                  for (var e = 0, i = 0; i < o; i++) {
                    var l;
                    try {
                      l = t.tty.ops.get_char(t.tty);
                    } catch (e) {
                      throw new Ft.ErrnoError(29);
                    }
                    if (l === void 0 && e === 0) throw new Ft.ErrnoError(6);
                    if (l == null) break;
                    (e++, (n[r + i] = l));
                  }
                  return (e && (t.node.atime = Date.now()), e);
                },
                write: function (t, n, r, o, a) {
                  if (!t.tty || !t.tty.ops.put_char)
                    throw new Ft.ErrnoError(60);
                  try {
                    for (var e = 0; e < o; e++)
                      t.tty.ops.put_char(t.tty, n[r + e]);
                  } catch (e) {
                    throw new Ft.ErrnoError(29);
                  }
                  return (o && (t.node.mtime = t.node.ctime = Date.now()), e);
                },
              },
              default_tty_ops: {
                get_char: function (t) {
                  return Ct();
                },
                put_char: function (t, n) {
                  n === null || n === 10
                    ? (L(_t(t.output)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  var e;
                  ((e = t.output) == null ? void 0 : e.length) > 0 &&
                    (L(_t(t.output)), (t.output = []));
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
                    ? (E(_t(t.output)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  var e;
                  ((e = t.output) == null ? void 0 : e.length) > 0 &&
                    (E(_t(t.output)), (t.output = []));
                },
              },
            },
            vt = function (t, n) {
              return (V(), Q).fill(0, t, t + n);
            },
            St = function (t, n) {
              return (
                x(n, "alignment argument is required"),
                Math.ceil(t / n) * n
              );
            },
            Rt = function (t) {
              t = St(t, 65536);
              var e = ci(65536, t);
              return (e && vt(e, t), e);
            },
            Lt = {
              ops_table: null,
              mount: function (t) {
                return Lt.createNode(null, "/", 16895, 0);
              },
              createNode: function (t, n, r, o) {
                if (Ft.isBlkdev(r) || Ft.isFIFO(r)) throw new Ft.ErrnoError(63);
                Lt.ops_table ||
                  (Lt.ops_table = {
                    dir: {
                      node: {
                        getattr: Lt.node_ops.getattr,
                        setattr: Lt.node_ops.setattr,
                        lookup: Lt.node_ops.lookup,
                        mknod: Lt.node_ops.mknod,
                        rename: Lt.node_ops.rename,
                        unlink: Lt.node_ops.unlink,
                        rmdir: Lt.node_ops.rmdir,
                        readdir: Lt.node_ops.readdir,
                        symlink: Lt.node_ops.symlink,
                      },
                      stream: { llseek: Lt.stream_ops.llseek },
                    },
                    file: {
                      node: {
                        getattr: Lt.node_ops.getattr,
                        setattr: Lt.node_ops.setattr,
                      },
                      stream: {
                        llseek: Lt.stream_ops.llseek,
                        read: Lt.stream_ops.read,
                        write: Lt.stream_ops.write,
                        mmap: Lt.stream_ops.mmap,
                        msync: Lt.stream_ops.msync,
                      },
                    },
                    link: {
                      node: {
                        getattr: Lt.node_ops.getattr,
                        setattr: Lt.node_ops.setattr,
                        readlink: Lt.node_ops.readlink,
                      },
                      stream: {},
                    },
                    chrdev: {
                      node: {
                        getattr: Lt.node_ops.getattr,
                        setattr: Lt.node_ops.setattr,
                      },
                      stream: Ft.chrdev_stream_ops,
                    },
                  });
                var e = Ft.createNode(t, n, r, o);
                return (
                  Ft.isDir(e.mode)
                    ? ((e.node_ops = Lt.ops_table.dir.node),
                      (e.stream_ops = Lt.ops_table.dir.stream),
                      (e.contents = {}))
                    : Ft.isFile(e.mode)
                      ? ((e.node_ops = Lt.ops_table.file.node),
                        (e.stream_ops = Lt.ops_table.file.stream),
                        (e.usedBytes = 0),
                        (e.contents = null))
                      : Ft.isLink(e.mode)
                        ? ((e.node_ops = Lt.ops_table.link.node),
                          (e.stream_ops = Lt.ops_table.link.stream))
                        : Ft.isChrdev(e.mode) &&
                          ((e.node_ops = Lt.ops_table.chrdev.node),
                          (e.stream_ops = Lt.ops_table.chrdev.stream)),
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
                    (e.dev = Ft.isChrdev(t.mode) ? t.id : 1),
                    (e.ino = t.id),
                    (e.mode = t.mode),
                    (e.nlink = 1),
                    (e.uid = 0),
                    (e.gid = 0),
                    (e.rdev = t.rdev),
                    Ft.isDir(t.mode)
                      ? (e.size = 4096)
                      : Ft.isFile(t.mode)
                        ? (e.size = t.usedBytes)
                        : Ft.isLink(t.mode)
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
                  n.size !== void 0 && Lt.resizeFileStorage(t, n.size);
                },
                lookup: function (t, n) {
                  throw new Ft.ErrnoError(44);
                },
                mknod: function (t, n, r, o) {
                  return Lt.createNode(t, n, r, o);
                },
                rename: function (t, n, r) {
                  var e;
                  try {
                    e = Ft.lookupNode(n, r);
                  } catch (e) {}
                  if (e) {
                    if (Ft.isDir(t.mode))
                      for (var o in e.contents) throw new Ft.ErrnoError(55);
                    Ft.hashRemoveNode(e);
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
                  var e = Ft.lookupNode(t, n);
                  for (var r in e.contents) throw new Ft.ErrnoError(55);
                  (delete t.contents[n], (t.ctime = t.mtime = Date.now()));
                },
                readdir: function (t) {
                  return [".", ".."].concat(Object.keys(t.contents));
                },
                symlink: function (t, n, r) {
                  var e = Lt.createNode(t, n, 41471, 0);
                  return ((e.link = r), e);
                },
                readlink: function (t) {
                  if (!Ft.isLink(t.mode)) throw new Ft.ErrnoError(28);
                  return t.link;
                },
              },
              stream_ops: {
                read: function (t, n, r, o, a) {
                  var e = t.node.contents;
                  if (a >= t.node.usedBytes) return 0;
                  var i = Math.min(t.node.usedBytes - a, o);
                  if ((x(i >= 0), i > 8 && e.subarray))
                    n.set(e.subarray(a, a + i), r);
                  else for (var l = 0; l < i; l++) n[r + l] = e[a + l];
                  return i;
                },
                write: function (t, n, r, o, a, i) {
                  if (
                    (x(!(n instanceof ArrayBuffer)),
                    n.buffer === (V(), K).buffer && (i = !1),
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
                        x(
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
                    (Lt.expandFileStorage(e, a + o),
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
                        Ft.isFile(t.node.mode) &&
                        (e += t.node.usedBytes),
                    e < 0)
                  )
                    throw new Ft.ErrnoError(28);
                  return e;
                },
                mmap: function (t, n, r, o, a) {
                  if (!Ft.isFile(t.node.mode)) throw new Ft.ErrnoError(43);
                  var e,
                    i,
                    l = t.node.contents;
                  if (!(a & 2) && l && l.buffer === (V(), K).buffer)
                    ((i = !1), (e = l.byteOffset));
                  else {
                    if (((i = !0), (e = Rt(n)), !e))
                      throw new Ft.ErrnoError(48);
                    l &&
                      ((r > 0 || r + n < l.length) &&
                        (l.subarray
                          ? (l = l.subarray(r, r + n))
                          : (l = Array.prototype.slice.call(l, r, r + n))),
                      (V(), K).set(l, e));
                  }
                  return { ptr: e, allocated: i };
                },
                msync: function (t, n, r, o, a) {
                  return (Lt.stream_ops.write(t, n, 0, o, r, !1), 0);
                },
              },
            },
            Et = function (t) {
              var e = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 },
                n = e[t];
              if (typeof n == "undefined")
                throw new Error("Unknown file open mode: " + t);
              return n;
            },
            kt = function (t, n) {
              var e = 0;
              return (t && (e |= 365), n && (e |= 146), e);
            },
            It = {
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
                  x(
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
                  ((t.idbPersistState = "idb"), It.syncfs(t, !1, e));
                }
                t.idbPersistState
                  ? t.idbPersistState === "idb" && (t.idbPersistState = "again")
                  : (t.idbPersistState = setTimeout(n, 0));
              },
              mount: function (t) {
                var e,
                  n = Lt.mount(t);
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
                              (It.queuePersist(t.idbfs_mount),
                              (t.isModified = !1)),
                            t.memfs_stream_ops.close)
                          )
                            return t.memfs_stream_ops.close(e);
                        }),
                        It.queuePersist(n.mount),
                        i
                      );
                    }),
                    (n.node_ops.rmdir = function () {
                      return (
                        It.queuePersist(n.mount),
                        r.rmdir.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.symlink = function () {
                      return (
                        It.queuePersist(n.mount),
                        r.symlink.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.unlink = function () {
                      return (
                        It.queuePersist(n.mount),
                        r.unlink.apply(r, arguments)
                      );
                    }),
                    (n.node_ops.rename = function () {
                      return (
                        It.queuePersist(n.mount),
                        r.rename.apply(r, arguments)
                      );
                    }));
                }
                return n;
              },
              syncfs: function (t, n, r) {
                It.getLocalSet(t, function (e, o) {
                  if (e) return r(e);
                  It.getRemoteSet(t, function (e, t) {
                    if (e) return r(e);
                    var a = n ? t : o,
                      i = n ? o : t;
                    It.reconcile(a, i, r);
                  });
                });
              },
              quit: function () {
                for (var e of Object.values(It.dbs)) e.close();
                It.dbs = {};
              },
              getDB: function (t, n) {
                var e = It.dbs[t];
                if (e) return n(null, e);
                var r;
                try {
                  r = It.indexedDB().open(t, It.DB_VERSION);
                } catch (e) {
                  return n(e);
                }
                if (!r) return n("Unable to connect to IndexedDB");
                ((r.onupgradeneeded = function (e) {
                  var t = e.target.result,
                    n = e.target.transaction,
                    r;
                  (t.objectStoreNames.contains(It.DB_STORE_NAME)
                    ? (r = n.objectStore(It.DB_STORE_NAME))
                    : (r = t.createObjectStore(It.DB_STORE_NAME)),
                    r.indexNames.contains("timestamp") ||
                      r.createIndex("timestamp", "timestamp", { unique: !1 }));
                }),
                  (r.onsuccess = function () {
                    ((e = r.result), (It.dbs[t] = e), n(null, e));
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
                    return ct.join2(e, t);
                  };
                }
                for (
                  var a = Ft.readdir(t.mountpoint)
                    .filter(r)
                    .map(o(t.mountpoint));
                  a.length;
                ) {
                  var i = a.pop(),
                    l;
                  try {
                    l = Ft.stat(i);
                  } catch (e) {
                    return n(e);
                  }
                  (Ft.isDir(l.mode) &&
                    a.push.apply(a, Ft.readdir(i).filter(r).map(o(i))),
                    (e[i] = { timestamp: l.mtime }));
                }
                return n(null, { type: "local", entries: e });
              },
              getRemoteSet: function (t, n) {
                var e = {};
                It.getDB(t.mountpoint, function (t, r) {
                  if (t) return n(t);
                  try {
                    var o = r.transaction([It.DB_STORE_NAME], "readonly");
                    o.onerror = function (e) {
                      (n(e.target.error), e.preventDefault());
                    };
                    var a = o.objectStore(It.DB_STORE_NAME),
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
                  var o = Ft.lookupPath(t);
                  ((r = o.node), (e = Ft.stat(t)));
                } catch (e) {
                  return n(e);
                }
                return Ft.isDir(e.mode)
                  ? n(null, { timestamp: e.mtime, mode: e.mode })
                  : Ft.isFile(e.mode)
                    ? ((r.contents = Lt.getFileDataAsTypedArray(r)),
                      n(null, {
                        timestamp: e.mtime,
                        mode: e.mode,
                        contents: r.contents,
                      }))
                    : n(new Error("node type not supported"));
              },
              storeLocalEntry: function (t, n, r) {
                try {
                  if (Ft.isDir(n.mode)) Ft.mkdirTree(t, n.mode);
                  else if (Ft.isFile(n.mode))
                    Ft.writeFile(t, n.contents, { canOwn: !0 });
                  else return r(new Error("node type not supported"));
                  (Ft.chmod(t, n.mode), Ft.utime(t, n.timestamp, n.timestamp));
                } catch (e) {
                  return r(e);
                }
                r(null);
              },
              removeLocalEntry: function (t, n) {
                try {
                  var e = Ft.stat(t);
                  Ft.isDir(e.mode)
                    ? Ft.rmdir(t)
                    : Ft.isFile(e.mode) && Ft.unlink(t);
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
                  m = d.transaction([It.DB_STORE_NAME], "readwrite"),
                  p = m.objectStore(It.DB_STORE_NAME);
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
                    ? It.loadRemoteEntry(p, t, function (e, n) {
                        if (e) return _(e);
                        It.storeLocalEntry(t, n, _);
                      })
                    : It.loadLocalEntry(t, function (e, n) {
                        if (e) return _(e);
                        It.storeRemoteEntry(p, t, n, _);
                      });
                };
                for (var g of o.sort()) f(g);
                for (var h of u.sort().reverse())
                  n.type === "local"
                    ? It.removeLocalEntry(h, _)
                    : It.removeRemoteEntry(p, h, _);
              },
            },
            Tt = function (t) {
              return nt(ni(t));
            },
            Dt = {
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
            xt = async function (t) {
              var e = await S(t);
              return (
                x(e, 'Loading data file "' + t + '" failed (no arrayBuffer).'),
                new Uint8Array(e)
              );
            },
            $t = function () {
              return Ft.createDataFile.apply(Ft, arguments);
            },
            Pt = function (t) {
              for (var e = t; ; ) {
                if (!Te[t]) return t;
                t = e + Math.random();
              }
            },
            Nt = [],
            Mt = async function (t, n) {
              typeof Browser != "undefined" && Browser.init();
              for (var e of Nt)
                if (e.canHandle(n))
                  return (
                    x(
                      e.handle.constructor.name === "AsyncFunction",
                      "Filesystem plugin handlers must be async functions (See #24914)",
                    ),
                    e.handle(t, n)
                  );
              return t;
            },
            wt = async function (t, n, r, o, a, i, l, s) {
              var e = n ? pt.resolve(ct.join2(t, n)) : t,
                u = Pt("cp " + e);
              $e(u);
              try {
                var c = r;
                (typeof r == "string" && (c = await xt(r)),
                  (c = await Mt(c, e)),
                  s == null || s(),
                  i || $t(t, n, c, o, a, l));
              } finally {
                xe(u);
              }
            },
            At = function (t, n, r, o, a, i, l, s, u, c) {
              wt(t, n, r, o, a, s, u, c).then(i).catch(l);
            },
            Ft = {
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
                  ((n = e.call(this, oe ? Tt(t) : "") || this),
                    (n.name = "ErrnoError"),
                    (n.errno = t));
                  for (var r in Dt)
                    if (Dt[r] === t) {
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
                    (this.id = Ft.nextInode++),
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
                      return Ft.isDir(this.mode);
                    },
                  },
                  {
                    key: "isDevice",
                    get: function () {
                      return Ft.isChrdev(this.mode);
                    },
                  },
                ]);
              })(),
              lookupPath: function (t, n) {
                var e, r;
                if ((n === void 0 && (n = {}), !t)) throw new Ft.ErrnoError(44);
                ((r = (e = n).follow_mount) != null || (e.follow_mount = !0),
                  ct.isAbs(t) || (t = Ft.cwd() + "/" + t));
                e: for (var o = 0; o < 40; o++) {
                  for (
                    var a = t.split("/").filter(function (e) {
                        return !!e;
                      }),
                      i = Ft.root,
                      l = "/",
                      s = 0;
                    s < a.length;
                    s++
                  ) {
                    var u = s === a.length - 1;
                    if (u && n.parent) break;
                    if (a[s] !== ".") {
                      if (a[s] === "..") {
                        if (((l = ct.dirname(l)), Ft.isRoot(i))) {
                          ((t = l + "/" + a.slice(s + 1).join("/")), o--);
                          continue e;
                        } else i = i.parent;
                        continue;
                      }
                      l = ct.join2(l, a[s]);
                      try {
                        i = Ft.lookupNode(i, a[s]);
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
                        (Ft.isMountpoint(i) &&
                          (!u || n.follow_mount) &&
                          (i = i.mounted.root),
                        Ft.isLink(i.mode) && (!u || n.follow))
                      ) {
                        if (!i.node_ops.readlink) throw new Ft.ErrnoError(52);
                        var c = i.node_ops.readlink(i);
                        (ct.isAbs(c) || (c = ct.dirname(l) + "/" + c),
                          (t = c + "/" + a.slice(s + 1).join("/")));
                        continue e;
                      }
                    }
                  }
                  return { path: l, node: i };
                }
                throw new Ft.ErrnoError(32);
              },
              getPath: function (t) {
                for (var e; ; ) {
                  if (Ft.isRoot(t)) {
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
                return ((t + e) >>> 0) % Ft.nameTable.length;
              },
              hashAddNode: function (t) {
                var e = Ft.hashName(t.parent.id, t.name);
                ((t.name_next = Ft.nameTable[e]), (Ft.nameTable[e] = t));
              },
              hashRemoveNode: function (t) {
                var e = Ft.hashName(t.parent.id, t.name);
                if (Ft.nameTable[e] === t) Ft.nameTable[e] = t.name_next;
                else
                  for (var n = Ft.nameTable[e]; n; ) {
                    if (n.name_next === t) {
                      n.name_next = t.name_next;
                      break;
                    }
                    n = n.name_next;
                  }
              },
              lookupNode: function (t, n) {
                var e = Ft.mayLookup(t);
                if (e) throw new Ft.ErrnoError(e);
                for (
                  var r = Ft.hashName(t.id, n), o = Ft.nameTable[r];
                  o;
                  o = o.name_next
                ) {
                  var a = o.name;
                  if (o.parent.id === t.id && a === n) return o;
                }
                return Ft.lookup(t, n);
              },
              createNode: function (t, n, r, o) {
                x(typeof t == "object");
                var e = new Ft.FSNode(t, n, r, o);
                return (Ft.hashAddNode(e), e);
              },
              destroyNode: function (t) {
                Ft.hashRemoveNode(t);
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
                return Ft.ignorePermissions
                  ? 0
                  : (n.includes("r") && !(t.mode & 292)) ||
                      (n.includes("w") && !(t.mode & 146)) ||
                      (n.includes("x") && !(t.mode & 73))
                    ? 2
                    : 0;
              },
              mayLookup: function (t) {
                if (!Ft.isDir(t.mode)) return 54;
                var e = Ft.nodePermissions(t, "x");
                return e || (t.node_ops.lookup ? 0 : 2);
              },
              mayCreate: function (t, n) {
                if (!Ft.isDir(t.mode)) return 54;
                try {
                  var e = Ft.lookupNode(t, n);
                  return 20;
                } catch (e) {}
                return Ft.nodePermissions(t, "wx");
              },
              mayDelete: function (t, n, r) {
                var e;
                try {
                  e = Ft.lookupNode(t, n);
                } catch (e) {
                  return e.errno;
                }
                var o = Ft.nodePermissions(t, "wx");
                if (o) return o;
                if (r) {
                  if (!Ft.isDir(e.mode)) return 54;
                  if (Ft.isRoot(e) || Ft.getPath(e) === Ft.cwd()) return 10;
                } else if (Ft.isDir(e.mode)) return 31;
                return 0;
              },
              mayOpen: function (t, n) {
                return t
                  ? Ft.isLink(t.mode)
                    ? 32
                    : Ft.isDir(t.mode) &&
                        (Ft.flagsToPermissionString(n) !== "r" || n & 576)
                      ? 31
                      : Ft.nodePermissions(t, Ft.flagsToPermissionString(n))
                  : 44;
              },
              checkOpExists: function (t, n) {
                if (!t) throw new Ft.ErrnoError(n);
                return t;
              },
              MAX_OPEN_FDS: 4096,
              nextfd: function () {
                for (var e = 0; e <= Ft.MAX_OPEN_FDS; e++)
                  if (!Ft.streams[e]) return e;
                throw new Ft.ErrnoError(33);
              },
              getStreamChecked: function (t) {
                var e = Ft.getStream(t);
                if (!e) throw new Ft.ErrnoError(8);
                return e;
              },
              getStream: function (t) {
                return Ft.streams[t];
              },
              createStream: function (t, n) {
                return (
                  n === void 0 && (n = -1),
                  x(n >= -1),
                  (t = Object.assign(new Ft.FSStream(), t)),
                  n == -1 && (n = Ft.nextfd()),
                  (t.fd = n),
                  (Ft.streams[n] = t),
                  t
                );
              },
              closeStream: function (t) {
                Ft.streams[t] = null;
              },
              dupStream: function (t, n) {
                var e;
                n === void 0 && (n = -1);
                var r = Ft.createStream(t, n);
                return (
                  (e = r.stream_ops) == null || e.dup == null || e.dup(r),
                  r
                );
              },
              doSetAttr: function (t, n, r) {
                var e = t == null ? void 0 : t.stream_ops.setattr,
                  o = e ? t : n;
                (e != null || (e = n.node_ops.setattr),
                  Ft.checkOpExists(e, 63),
                  e(o, r));
              },
              chrdev_stream_ops: {
                open: function (t) {
                  var e = Ft.getDevice(t.node.rdev);
                  ((t.stream_ops = e.stream_ops),
                    t.stream_ops.open == null || t.stream_ops.open(t));
                },
                llseek: function () {
                  throw new Ft.ErrnoError(70);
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
                Ft.devices[t] = { stream_ops: n };
              },
              getDevice: function (t) {
                return Ft.devices[t];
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
                  Ft.syncFSRequests++,
                  Ft.syncFSRequests > 1 &&
                    E(
                      "warning: " +
                        Ft.syncFSRequests +
                        " FS.syncfs operations in flight at once, probably just doing extra work",
                    ));
                var e = Ft.getMounts(Ft.root.mount),
                  r = 0;
                function o(e) {
                  return (x(Ft.syncFSRequests > 0), Ft.syncFSRequests--, n(e));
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
                if (e && Ft.root) throw new Ft.ErrnoError(10);
                if (!e && !o) {
                  var i = Ft.lookupPath(r, { follow_mount: !1 });
                  if (((r = i.path), (a = i.node), Ft.isMountpoint(a)))
                    throw new Ft.ErrnoError(10);
                  if (!Ft.isDir(a.mode)) throw new Ft.ErrnoError(54);
                }
                var l = { type: t, opts: n, mountpoint: r, mounts: [] },
                  s = t.mount(l);
                return (
                  (s.mount = l),
                  (l.root = s),
                  e
                    ? (Ft.root = s)
                    : a && ((a.mounted = l), a.mount && a.mount.mounts.push(l)),
                  s
                );
              },
              unmount: function (t) {
                var e = Ft.lookupPath(t, { follow_mount: !1 });
                if (!Ft.isMountpoint(e.node)) throw new Ft.ErrnoError(28);
                var n = e.node,
                  r = n.mounted,
                  o = Ft.getMounts(r);
                for (var a of Object.entries(Ft.nameTable))
                  for (var i = a[0], l = a[1]; l; ) {
                    var s = l.name_next;
                    (o.includes(l.mount) && Ft.destroyNode(l), (l = s));
                  }
                n.mounted = null;
                var u = n.mount.mounts.indexOf(r);
                (x(u !== -1), n.mount.mounts.splice(u, 1));
              },
              lookup: function (t, n) {
                return t.node_ops.lookup(t, n);
              },
              mknod: function (t, n, r) {
                var e = Ft.lookupPath(t, { parent: !0 }),
                  o = e.node,
                  a = ct.basename(t);
                if (!a) throw new Ft.ErrnoError(28);
                if (a === "." || a === "..") throw new Ft.ErrnoError(20);
                var i = Ft.mayCreate(o, a);
                if (i) throw new Ft.ErrnoError(i);
                if (!o.node_ops.mknod) throw new Ft.ErrnoError(63);
                return o.node_ops.mknod(o, a, n, r);
              },
              statfs: function (t) {
                return Ft.statfsNode(Ft.lookupPath(t, { follow: !0 }).node);
              },
              statfsStream: function (t) {
                return Ft.statfsNode(t.node);
              },
              statfsNode: function (t) {
                var e = {
                  bsize: 4096,
                  frsize: 4096,
                  blocks: 1e6,
                  bfree: 5e5,
                  bavail: 5e5,
                  files: Ft.nextInode,
                  ffree: Ft.nextInode - 1,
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
                  Ft.mknod(t, n, 0)
                );
              },
              mkdir: function (t, n) {
                return (
                  n === void 0 && (n = 511),
                  (n &= 1023),
                  (n |= 16384),
                  Ft.mknod(t, n, 0)
                );
              },
              mkdirTree: function (t, n) {
                var e = t.split("/"),
                  r = "";
                for (var o of e)
                  if (o) {
                    ((r || ct.isAbs(t)) && (r += "/"), (r += o));
                    try {
                      Ft.mkdir(r, n);
                    } catch (e) {
                      if (e.errno != 20) throw e;
                    }
                  }
              },
              mkdev: function (t, n, r) {
                return (
                  typeof r == "undefined" && ((r = n), (n = 438)),
                  (n |= 8192),
                  Ft.mknod(t, n, r)
                );
              },
              symlink: function (t, n) {
                if (!pt.resolve(t)) throw new Ft.ErrnoError(44);
                var e = Ft.lookupPath(n, { parent: !0 }),
                  r = e.node;
                if (!r) throw new Ft.ErrnoError(44);
                var o = ct.basename(n),
                  a = Ft.mayCreate(r, o);
                if (a) throw new Ft.ErrnoError(a);
                if (!r.node_ops.symlink) throw new Ft.ErrnoError(63);
                return r.node_ops.symlink(r, o, t);
              },
              rename: function (t, n) {
                var e = ct.dirname(t),
                  r = ct.dirname(n),
                  o = ct.basename(t),
                  a = ct.basename(n),
                  i,
                  l,
                  s;
                if (
                  ((i = Ft.lookupPath(t, { parent: !0 })),
                  (l = i.node),
                  (i = Ft.lookupPath(n, { parent: !0 })),
                  (s = i.node),
                  !l || !s)
                )
                  throw new Ft.ErrnoError(44);
                if (l.mount !== s.mount) throw new Ft.ErrnoError(75);
                var u = Ft.lookupNode(l, o),
                  c = pt.relative(t, r);
                if (c.charAt(0) !== ".") throw new Ft.ErrnoError(28);
                if (((c = pt.relative(n, e)), c.charAt(0) !== "."))
                  throw new Ft.ErrnoError(55);
                var d;
                try {
                  d = Ft.lookupNode(s, a);
                } catch (e) {}
                if (u !== d) {
                  var m = Ft.isDir(u.mode),
                    p = Ft.mayDelete(l, o, m);
                  if (p) throw new Ft.ErrnoError(p);
                  if (((p = d ? Ft.mayDelete(s, a, m) : Ft.mayCreate(s, a)), p))
                    throw new Ft.ErrnoError(p);
                  if (!l.node_ops.rename) throw new Ft.ErrnoError(63);
                  if (Ft.isMountpoint(u) || (d && Ft.isMountpoint(d)))
                    throw new Ft.ErrnoError(10);
                  if (s !== l && ((p = Ft.nodePermissions(l, "w")), p))
                    throw new Ft.ErrnoError(p);
                  Ft.hashRemoveNode(u);
                  try {
                    (l.node_ops.rename(u, s, a), (u.parent = s));
                  } catch (e) {
                    throw e;
                  } finally {
                    Ft.hashAddNode(u);
                  }
                }
              },
              rmdir: function (t) {
                var e = Ft.lookupPath(t, { parent: !0 }),
                  n = e.node,
                  r = ct.basename(t),
                  o = Ft.lookupNode(n, r),
                  a = Ft.mayDelete(n, r, !0);
                if (a) throw new Ft.ErrnoError(a);
                if (!n.node_ops.rmdir) throw new Ft.ErrnoError(63);
                if (Ft.isMountpoint(o)) throw new Ft.ErrnoError(10);
                (n.node_ops.rmdir(n, r), Ft.destroyNode(o));
              },
              readdir: function (t) {
                var e = Ft.lookupPath(t, { follow: !0 }),
                  n = e.node,
                  r = Ft.checkOpExists(n.node_ops.readdir, 54);
                return r(n);
              },
              unlink: function (t) {
                var e = Ft.lookupPath(t, { parent: !0 }),
                  n = e.node;
                if (!n) throw new Ft.ErrnoError(44);
                var r = ct.basename(t),
                  o = Ft.lookupNode(n, r),
                  a = Ft.mayDelete(n, r, !1);
                if (a) throw new Ft.ErrnoError(a);
                if (!n.node_ops.unlink) throw new Ft.ErrnoError(63);
                if (Ft.isMountpoint(o)) throw new Ft.ErrnoError(10);
                (n.node_ops.unlink(n, r), Ft.destroyNode(o));
              },
              readlink: function (t) {
                var e = Ft.lookupPath(t),
                  n = e.node;
                if (!n) throw new Ft.ErrnoError(44);
                if (!n.node_ops.readlink) throw new Ft.ErrnoError(28);
                return n.node_ops.readlink(n);
              },
              stat: function (t, n) {
                var e = Ft.lookupPath(t, { follow: !n }),
                  r = e.node,
                  o = Ft.checkOpExists(r.node_ops.getattr, 63);
                return o(r);
              },
              fstat: function (t) {
                var e = Ft.getStreamChecked(t),
                  n = e.node,
                  r = e.stream_ops.getattr,
                  o = r ? e : n;
                return (
                  r != null || (r = n.node_ops.getattr),
                  Ft.checkOpExists(r, 63),
                  r(o)
                );
              },
              lstat: function (t) {
                return Ft.stat(t, !0);
              },
              doChmod: function (t, n, r, o) {
                Ft.doSetAttr(t, n, {
                  mode: (r & 4095) | (n.mode & -4096),
                  ctime: Date.now(),
                  dontFollow: o,
                });
              },
              chmod: function (t, n, r) {
                var e;
                if (typeof t == "string") {
                  var o = Ft.lookupPath(t, { follow: !r });
                  e = o.node;
                } else e = t;
                Ft.doChmod(null, e, n, r);
              },
              lchmod: function (t, n) {
                Ft.chmod(t, n, !0);
              },
              fchmod: function (t, n) {
                var e = Ft.getStreamChecked(t);
                Ft.doChmod(e, e.node, n, !1);
              },
              doChown: function (t, n, r) {
                Ft.doSetAttr(t, n, { timestamp: Date.now(), dontFollow: r });
              },
              chown: function (t, n, r, o) {
                var e;
                if (typeof t == "string") {
                  var a = Ft.lookupPath(t, { follow: !o });
                  e = a.node;
                } else e = t;
                Ft.doChown(null, e, o);
              },
              lchown: function (t, n, r) {
                Ft.chown(t, n, r, !0);
              },
              fchown: function (t, n, r) {
                var e = Ft.getStreamChecked(t);
                Ft.doChown(e, e.node, !1);
              },
              doTruncate: function (t, n, r) {
                if (Ft.isDir(n.mode)) throw new Ft.ErrnoError(31);
                if (!Ft.isFile(n.mode)) throw new Ft.ErrnoError(28);
                var e = Ft.nodePermissions(n, "w");
                if (e) throw new Ft.ErrnoError(e);
                Ft.doSetAttr(t, n, { size: r, timestamp: Date.now() });
              },
              truncate: function (t, n) {
                if (n < 0) throw new Ft.ErrnoError(28);
                var e;
                if (typeof t == "string") {
                  var r = Ft.lookupPath(t, { follow: !0 });
                  e = r.node;
                } else e = t;
                Ft.doTruncate(null, e, n);
              },
              ftruncate: function (t, n) {
                var e = Ft.getStreamChecked(t);
                if (n < 0 || (e.flags & 2097155) === 0)
                  throw new Ft.ErrnoError(28);
                Ft.doTruncate(e, e.node, n);
              },
              utime: function (t, n, r) {
                var e = Ft.lookupPath(t, { follow: !0 }),
                  o = e.node,
                  a = Ft.checkOpExists(o.node_ops.setattr, 63);
                a(o, { atime: n, mtime: r });
              },
              open: function (t, n, r) {
                if ((r === void 0 && (r = 438), t === ""))
                  throw new Ft.ErrnoError(44);
                ((n = typeof n == "string" ? Et(n) : n),
                  n & 64 ? (r = (r & 4095) | 32768) : (r = 0));
                var e, o;
                if (typeof t == "object") e = t;
                else {
                  o = t.endsWith("/");
                  var a = Ft.lookupPath(t, {
                    follow: !(n & 131072),
                    noent_okay: !0,
                  });
                  ((e = a.node), (t = a.path));
                }
                var i = !1;
                if (n & 64)
                  if (e) {
                    if (n & 128) throw new Ft.ErrnoError(20);
                  } else {
                    if (o) throw new Ft.ErrnoError(31);
                    ((e = Ft.mknod(t, r | 511, 0)), (i = !0));
                  }
                if (!e) throw new Ft.ErrnoError(44);
                if (
                  (Ft.isChrdev(e.mode) && (n &= -513),
                  n & 65536 && !Ft.isDir(e.mode))
                )
                  throw new Ft.ErrnoError(54);
                if (!i) {
                  var l = Ft.mayOpen(e, n);
                  if (l) throw new Ft.ErrnoError(l);
                }
                (n & 512 && !i && Ft.truncate(e, 0), (n &= -131713));
                var s = Ft.createStream({
                  node: e,
                  path: Ft.getPath(e),
                  flags: n,
                  seekable: !0,
                  position: 0,
                  stream_ops: e.stream_ops,
                  ungotten: [],
                  error: !1,
                });
                return (
                  s.stream_ops.open && s.stream_ops.open(s),
                  i && Ft.chmod(e, r & 511),
                  d.logReadFiles &&
                    !(n & 1) &&
                    (t in Ft.readFiles || (Ft.readFiles[t] = 1)),
                  s
                );
              },
              close: function (t) {
                if (Ft.isClosed(t)) throw new Ft.ErrnoError(8);
                t.getdents && (t.getdents = null);
                try {
                  t.stream_ops.close && t.stream_ops.close(t);
                } catch (e) {
                  throw e;
                } finally {
                  Ft.closeStream(t.fd);
                }
                t.fd = null;
              },
              isClosed: function (t) {
                return t.fd === null;
              },
              llseek: function (t, n, r) {
                if (Ft.isClosed(t)) throw new Ft.ErrnoError(8);
                if (!t.seekable || !t.stream_ops.llseek)
                  throw new Ft.ErrnoError(70);
                if (r != 0 && r != 1 && r != 2) throw new Ft.ErrnoError(28);
                return (
                  (t.position = t.stream_ops.llseek(t, n, r)),
                  (t.ungotten = []),
                  t.position
                );
              },
              read: function (t, n, r, o, a) {
                if ((x(r >= 0), o < 0 || a < 0)) throw new Ft.ErrnoError(28);
                if (Ft.isClosed(t)) throw new Ft.ErrnoError(8);
                if ((t.flags & 2097155) === 1) throw new Ft.ErrnoError(8);
                if (Ft.isDir(t.node.mode)) throw new Ft.ErrnoError(31);
                if (!t.stream_ops.read) throw new Ft.ErrnoError(28);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new Ft.ErrnoError(70);
                var i = t.stream_ops.read(t, n, r, o, a);
                return (e || (t.position += i), i);
              },
              write: function (t, n, r, o, a, i) {
                if ((x(r >= 0), o < 0 || a < 0)) throw new Ft.ErrnoError(28);
                if (Ft.isClosed(t)) throw new Ft.ErrnoError(8);
                if ((t.flags & 2097155) === 0) throw new Ft.ErrnoError(8);
                if (Ft.isDir(t.node.mode)) throw new Ft.ErrnoError(31);
                if (!t.stream_ops.write) throw new Ft.ErrnoError(28);
                t.seekable && t.flags & 1024 && Ft.llseek(t, 0, 2);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new Ft.ErrnoError(70);
                var l = t.stream_ops.write(t, n, r, o, a, i);
                return (e || (t.position += l), l);
              },
              mmap: function (t, n, r, o, a) {
                if ((o & 2) !== 0 && (a & 2) === 0 && (t.flags & 2097155) !== 2)
                  throw new Ft.ErrnoError(2);
                if ((t.flags & 2097155) === 1) throw new Ft.ErrnoError(2);
                if (!t.stream_ops.mmap) throw new Ft.ErrnoError(43);
                if (!n) throw new Ft.ErrnoError(28);
                return t.stream_ops.mmap(t, n, r, o, a);
              },
              msync: function (t, n, r, o, a) {
                return (
                  x(r >= 0),
                  t.stream_ops.msync ? t.stream_ops.msync(t, n, r, o, a) : 0
                );
              },
              ioctl: function (t, n, r) {
                if (!t.stream_ops.ioctl) throw new Ft.ErrnoError(59);
                return t.stream_ops.ioctl(t, n, r);
              },
              readFile: function (t, n) {
                (n === void 0 && (n = {}),
                  (n.flags = n.flags || 0),
                  (n.encoding = n.encoding || "binary"),
                  n.encoding !== "utf8" &&
                    n.encoding !== "binary" &&
                    ce('Invalid encoding type "' + n.encoding + '"'));
                var e = Ft.open(t, n.flags),
                  r = Ft.stat(t),
                  o = r.size,
                  a = new Uint8Array(o);
                return (
                  Ft.read(e, a, 0, o, 0),
                  n.encoding === "utf8" && (a = _t(a)),
                  Ft.close(e),
                  a
                );
              },
              writeFile: function (t, n, r) {
                (r === void 0 && (r = {}), (r.flags = r.flags || 577));
                var e = Ft.open(t, r.flags, r.mode);
                (typeof n == "string" && (n = new Uint8Array(yt(n, !0))),
                  ArrayBuffer.isView(n)
                    ? Ft.write(e, n, 0, n.byteLength, void 0, r.canOwn)
                    : ce("Unsupported data type"),
                  Ft.close(e));
              },
              cwd: function () {
                return Ft.currentPath;
              },
              chdir: function (t) {
                var e = Ft.lookupPath(t, { follow: !0 });
                if (e.node === null) throw new Ft.ErrnoError(44);
                if (!Ft.isDir(e.node.mode)) throw new Ft.ErrnoError(54);
                var n = Ft.nodePermissions(e.node, "x");
                if (n) throw new Ft.ErrnoError(n);
                Ft.currentPath = e.path;
              },
              createDefaultDirectories: function () {
                (Ft.mkdir("/tmp"),
                  Ft.mkdir("/home"),
                  Ft.mkdir("/home/web_user"));
              },
              createDefaultDevices: function () {
                (Ft.mkdir("/dev"),
                  Ft.registerDevice(Ft.makedev(1, 3), {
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
                  Ft.mkdev("/dev/null", Ft.makedev(1, 3)),
                  bt.register(Ft.makedev(5, 0), bt.default_tty_ops),
                  bt.register(Ft.makedev(6, 0), bt.default_tty1_ops),
                  Ft.mkdev("/dev/tty", Ft.makedev(5, 0)),
                  Ft.mkdev("/dev/tty1", Ft.makedev(6, 0)));
                var e = new Uint8Array(1024),
                  t = 0,
                  n = function () {
                    return (t === 0 && (mt(e), (t = e.byteLength)), e[--t]);
                  };
                (Ft.createDevice("/dev", "random", n),
                  Ft.createDevice("/dev", "urandom", n),
                  Ft.mkdir("/dev/shm"),
                  Ft.mkdir("/dev/shm/tmp"));
              },
              createSpecialDirectories: function () {
                Ft.mkdir("/proc");
                var e = Ft.mkdir("/proc/self");
                (Ft.mkdir("/proc/self/fd"),
                  Ft.mount(
                    {
                      mount: function () {
                        var t = Ft.createNode(e, "fd", 16895, 73);
                        return (
                          (t.stream_ops = { llseek: Lt.stream_ops.llseek }),
                          (t.node_ops = {
                            lookup: function (t, n) {
                              var e = +n,
                                r = Ft.getStreamChecked(e),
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
                              return Array.from(Ft.streams.entries())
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
                  ? Ft.createDevice("/dev", "stdin", t)
                  : Ft.symlink("/dev/tty", "/dev/stdin"),
                  n
                    ? Ft.createDevice("/dev", "stdout", null, n)
                    : Ft.symlink("/dev/tty", "/dev/stdout"),
                  r
                    ? Ft.createDevice("/dev", "stderr", null, r)
                    : Ft.symlink("/dev/tty1", "/dev/stderr"));
                var e = Ft.open("/dev/stdin", 0),
                  o = Ft.open("/dev/stdout", 1),
                  a = Ft.open("/dev/stderr", 1);
                (x(e.fd === 0, "invalid handle for stdin (" + e.fd + ")"),
                  x(o.fd === 1, "invalid handle for stdout (" + o.fd + ")"),
                  x(a.fd === 2, "invalid handle for stderr (" + a.fd + ")"));
              },
              staticInit: function () {
                ((Ft.nameTable = new Array(4096)),
                  Ft.mount(Lt, {}, "/"),
                  Ft.createDefaultDirectories(),
                  Ft.createDefaultDevices(),
                  Ft.createSpecialDirectories(),
                  (Ft.filesystems = { MEMFS: Lt, IDBFS: It }));
              },
              init: function (t, n, r) {
                (x(
                  !Ft.initialized,
                  "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)",
                ),
                  (Ft.initialized = !0),
                  t != null || (t = d.stdin),
                  n != null || (n = d.stdout),
                  r != null || (r = d.stderr),
                  Ft.createStandardStreams(t, n, r));
              },
              quit: function () {
                ((Ft.initialized = !1), ti(0));
                for (var e of Ft.streams) e && Ft.close(e);
              },
              findObject: function (t, n) {
                var e = Ft.analyzePath(t, n);
                return e.exists ? e.object : null;
              },
              analyzePath: function (t, n) {
                try {
                  var e = Ft.lookupPath(t, { follow: !n });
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
                  var e = Ft.lookupPath(t, { parent: !0 });
                  ((r.parentExists = !0),
                    (r.parentPath = e.path),
                    (r.parentObject = e.node),
                    (r.name = ct.basename(t)),
                    (e = Ft.lookupPath(t, { follow: !n })),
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
                t = typeof t == "string" ? t : Ft.getPath(t);
                for (var e = n.split("/").reverse(); e.length; ) {
                  var a = e.pop();
                  if (a) {
                    var i = ct.join2(t, a);
                    try {
                      Ft.mkdir(i);
                    } catch (e) {
                      if (e.errno != 20) throw e;
                    }
                    t = i;
                  }
                }
                return i;
              },
              createFile: function (t, n, r, o, a) {
                var e = ct.join2(typeof t == "string" ? t : Ft.getPath(t), n),
                  i = kt(o, a);
                return Ft.create(e, i);
              },
              createDataFile: function (t, n, r, o, a, i) {
                var e = n;
                t &&
                  ((t = typeof t == "string" ? t : Ft.getPath(t)),
                  (e = n ? ct.join2(t, n) : t));
                var l = kt(o, a),
                  s = Ft.create(e, l);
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
                  Ft.chmod(s, l | 146);
                  var m = Ft.open(s, 577);
                  (Ft.write(m, r, 0, r.length, 0, i),
                    Ft.close(m),
                    Ft.chmod(s, l));
                }
              },
              createDevice: function (t, n, r, o) {
                var e,
                  a,
                  i = ct.join2(typeof t == "string" ? t : Ft.getPath(t), n),
                  l = kt(!!r, !!o);
                (a = (e = Ft.createDevice).major) != null || (e.major = 64);
                var s = Ft.makedev(Ft.createDevice.major++, 0);
                return (
                  Ft.registerDevice(s, {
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
                          throw new Ft.ErrnoError(29);
                        }
                        if (s === void 0 && e === 0) throw new Ft.ErrnoError(6);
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
                          throw new Ft.ErrnoError(29);
                        }
                      return (
                        a && (t.node.mtime = t.node.ctime = Date.now()),
                        e
                      );
                    },
                  }),
                  Ft.mkdev(i, l, s)
                );
              },
              forceLoadFile: function (t) {
                if (t.isDevice || t.isFolder || t.link || t.contents) return !0;
                if (globalThis.XMLHttpRequest)
                  ce(
                    "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                  );
                else
                  try {
                    t.contents = R(t.url);
                  } catch (e) {
                    throw new Ft.ErrnoError(29);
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
                          ce("Couldn't load " + r + ". Status: " + e.status));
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
                            ce(
                              "invalid range (" +
                                n +
                                ", " +
                                o +
                                ") or no bytes requested!",
                            ),
                            o > t - 1 &&
                              ce(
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
                              ce(
                                "Couldn't load " + r + ". Status: " + e.status,
                              ),
                            e.response !== void 0
                              ? new Uint8Array(e.response || [])
                              : yt(e.responseText || "", !0)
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
                            ce("doXHR failed!"),
                          s.chunks[e]
                        );
                      }),
                        (a || !t) &&
                          ((i = t = 1),
                          (t = this.getter(0).length),
                          (i = t),
                          L(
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
                  p ||
                    ce(
                      "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc",
                    );
                  var i = new e(),
                    l = { isDevice: !1, contents: i };
                } else var l = { isDevice: !1, url: r };
                var s = Ft.createFile(t, n, l, o, a);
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
                      return (Ft.forceLoadFile(s), t.apply(void 0, arguments));
                    };
                  };
                for (var d of Object.entries(s.stream_ops)) c();
                function m(e, t, n, r, o) {
                  var a = e.node.contents;
                  if (o >= a.length) return 0;
                  var i = Math.min(a.length - o, r);
                  if ((x(i >= 0), a.slice))
                    for (var l = 0; l < i; l++) t[n + l] = a[o + l];
                  else for (var l = 0; l < i; l++) t[n + l] = a.get(o + l);
                  return i;
                }
                return (
                  (u.read = function (e, t, n, r, o) {
                    return (Ft.forceLoadFile(s), m(e, t, n, r, o));
                  }),
                  (u.mmap = function (e, t, n, r, o) {
                    Ft.forceLoadFile(s);
                    var a = Rt(t);
                    if (!a) throw new Ft.ErrnoError(48);
                    return (m(e, (V(), K), a, t, n), { ptr: a, allocated: !0 });
                  }),
                  (s.stream_ops = u),
                  s
                );
              },
              absolutePath: function () {
                ce(
                  "FS.absolutePath has been removed; use PATH_FS.resolve instead",
                );
              },
              createFolder: function () {
                ce("FS.createFolder has been removed; use FS.mkdir instead");
              },
              createLink: function () {
                ce("FS.createLink has been removed; use FS.symlink instead");
              },
              joinPath: function () {
                ce("FS.joinPath has been removed; use PATH.join instead");
              },
              mmapAlloc: function () {
                ce(
                  "FS.mmapAlloc has been replaced by the top level function mmapAlloc",
                );
              },
              standardizePath: function () {
                ce(
                  "FS.standardizePath has been removed; use PATH.normalize instead",
                );
              },
            },
            Ot = {
              DEFAULT_POLLMASK: 5,
              calculateAt: function (t, n, r) {
                if (ct.isAbs(n)) return n;
                var e;
                if (t === -100) e = Ft.cwd();
                else {
                  var o = Ot.getStreamFromFD(t);
                  e = o.path;
                }
                if (n.length == 0) {
                  if (!r) throw new Ft.ErrnoError(44);
                  return e;
                }
                return e + "/" + n;
              },
              writeStat: function (t, n) {
                (((V(), Z)[t >> 2] = n.dev),
                  ((V(), Z)[(t + 4) >> 2] = n.mode),
                  ((V(), Z)[(t + 8) >> 2] = n.nlink),
                  ((V(), Z)[(t + 12) >> 2] = n.uid),
                  ((V(), Z)[(t + 16) >> 2] = n.gid),
                  ((V(), Z)[(t + 20) >> 2] = n.rdev),
                  ((V(), ne)[(t + 24) >> 3] = BigInt(n.size)),
                  ((V(), J)[(t + 32) >> 2] = 4096),
                  ((V(), J)[(t + 36) >> 2] = n.blocks));
                var e = n.atime.getTime(),
                  r = n.mtime.getTime(),
                  o = n.ctime.getTime();
                return (
                  ((V(), ne)[(t + 40) >> 3] = BigInt(Math.floor(e / 1e3))),
                  ((V(), Z)[(t + 48) >> 2] = (e % 1e3) * 1e3 * 1e3),
                  ((V(), ne)[(t + 56) >> 3] = BigInt(Math.floor(r / 1e3))),
                  ((V(), Z)[(t + 64) >> 2] = (r % 1e3) * 1e3 * 1e3),
                  ((V(), ne)[(t + 72) >> 3] = BigInt(Math.floor(o / 1e3))),
                  ((V(), Z)[(t + 80) >> 2] = (o % 1e3) * 1e3 * 1e3),
                  ((V(), ne)[(t + 88) >> 3] = BigInt(n.ino)),
                  0
                );
              },
              writeStatFs: function (t, n) {
                (((V(), Z)[(t + 4) >> 2] = n.bsize),
                  ((V(), Z)[(t + 60) >> 2] = n.bsize),
                  ((V(), ne)[(t + 8) >> 3] = BigInt(n.blocks)),
                  ((V(), ne)[(t + 16) >> 3] = BigInt(n.bfree)),
                  ((V(), ne)[(t + 24) >> 3] = BigInt(n.bavail)),
                  ((V(), ne)[(t + 32) >> 3] = BigInt(n.files)),
                  ((V(), ne)[(t + 40) >> 3] = BigInt(n.ffree)),
                  ((V(), Z)[(t + 48) >> 2] = n.fsid),
                  ((V(), Z)[(t + 64) >> 2] = n.flags),
                  ((V(), Z)[(t + 56) >> 2] = n.namelen));
              },
              doMsync: function (t, n, r, o, a) {
                if (!Ft.isFile(n.node.mode)) throw new Ft.ErrnoError(43);
                if (o & 2) return 0;
                var e = (V(), Q).slice(t, t + r);
                Ft.msync(n, e, a, r, o);
              },
              getStreamFromFD: function (t) {
                var e = Ft.getStreamChecked(t);
                return e;
              },
              varargs: void 0,
              getStr: function (t) {
                var e = nt(t);
                return e;
              },
            };
          function Bt(e, t, n) {
            if (g) return Oe(3, 0, 1, e, t, n);
            Ot.varargs = n;
            try {
              var r = Ot.getStreamFromFD(e);
              switch (t) {
                case 0: {
                  var o = st();
                  if (o < 0) return -28;
                  for (; Ft.streams[o]; ) o++;
                  var a;
                  return ((a = Ft.dupStream(r, o)), a.fd);
                }
                case 1:
                case 2:
                  return 0;
                case 3:
                  return r.flags;
                case 4: {
                  var o = st();
                  return ((r.flags |= o), 0);
                }
                case 12: {
                  var o = ut(),
                    i = 0;
                  return (((V(), X)[(o + i) >> 1] = 2), 0);
                }
                case 13:
                case 14:
                  return 0;
              }
              return -28;
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Wt(e, t) {
            if (g) return Oe(4, 0, 1, e, t);
            try {
              return Ot.writeStat(t, Ft.fstat(e));
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var qt = 9007199254740992,
            Ut = -9007199254740992,
            Vt = function (t) {
              return t < Ut || t > qt ? NaN : Number(t);
            };
          function Ht(e, t) {
            if (g) return Oe(5, 0, 1, e, t);
            t = Vt(t);
            try {
              return isNaN(t) ? -61 : (Ft.ftruncate(e, t), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Gt = function (t, n, r) {
            return (
              x(
                typeof r == "number",
                "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
              ),
              ht(t, (V(), Q), n, r)
            );
          };
          function zt(e, t) {
            if (g) return Oe(6, 0, 1, e, t);
            try {
              if (t === 0) return -28;
              var n = Ft.cwd(),
                r = gt(n) + 1;
              return t < r ? -68 : (Gt(n, e, t), r);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function jt(e, t, n) {
            if (g) return Oe(7, 0, 1, e, t, n);
            try {
              var r = Ot.getStreamFromFD(e);
              r.getdents || (r.getdents = Ft.readdir(r.path));
              for (
                var o = 280,
                  a = 0,
                  i = Ft.llseek(r, 0, 1),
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
                  var p = Ft.lookupPath(r.path, { parent: !0 });
                  ((c = p.node.id), (d = 4));
                } else {
                  var _;
                  try {
                    _ = Ft.lookupNode(r.node, m);
                  } catch (e) {
                    if ((e == null ? void 0 : e.errno) === 28) continue;
                    throw e;
                  }
                  ((c = _.id),
                    (d = Ft.isChrdev(_.mode)
                      ? 2
                      : Ft.isDir(_.mode)
                        ? 4
                        : Ft.isLink(_.mode)
                          ? 10
                          : 8));
                }
                (x(c),
                  ((V(), ne)[(t + a) >> 3] = BigInt(c)),
                  ((V(), ne)[(t + a + 8) >> 3] = BigInt((u + 1) * o)),
                  ((V(), X)[(t + a + 16) >> 1] = 280),
                  ((V(), K)[t + a + 18] = d),
                  Gt(m, t + a + 19, 256),
                  (a += o));
              }
              return (Ft.llseek(r, u * o, 0), a);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Kt(e, t, n) {
            if (g) return Oe(8, 0, 1, e, t, n);
            Ot.varargs = n;
            try {
              var r = Ot.getStreamFromFD(e);
              switch (t) {
                case 21509:
                  return r.tty ? 0 : -59;
                case 21505: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tcgets) {
                    var o = r.tty.ops.ioctl_tcgets(r),
                      a = ut();
                    (((V(), J)[a >> 2] = o.c_iflag || 0),
                      ((V(), J)[(a + 4) >> 2] = o.c_oflag || 0),
                      ((V(), J)[(a + 8) >> 2] = o.c_cflag || 0),
                      ((V(), J)[(a + 12) >> 2] = o.c_lflag || 0));
                    for (var i = 0; i < 32; i++)
                      (V(), K)[a + i + 17] = o.c_cc[i] || 0;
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
                      var a = ut(),
                        l = (V(), J)[a >> 2],
                        s = (V(), J)[(a + 4) >> 2],
                        u = (V(), J)[(a + 8) >> 2],
                        c = (V(), J)[(a + 12) >> 2],
                        d = [],
                        i = 0;
                      i < 32;
                      i++
                    )
                      d.push((V(), K)[a + i + 17]);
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
                  var a = ut();
                  return (((V(), J)[a >> 2] = 0), 0);
                }
                case 21520:
                  return r.tty ? -28 : -59;
                case 21537:
                case 21531: {
                  var a = ut();
                  return Ft.ioctl(r, t, a);
                }
                case 21523: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tiocgwinsz) {
                    var m = r.tty.ops.ioctl_tiocgwinsz(r.tty),
                      a = ut();
                    (((V(), X)[a >> 1] = m[0]),
                      ((V(), X)[(a + 2) >> 1] = m[1]));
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
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Qt(e, t) {
            if (g) return Oe(9, 0, 1, e, t);
            try {
              return ((e = Ot.getStr(e)), Ot.writeStat(t, Ft.lstat(e)));
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Xt(e, t, n) {
            if (g) return Oe(10, 0, 1, e, t, n);
            try {
              return (
                (t = Ot.getStr(t)),
                (t = Ot.calculateAt(e, t)),
                Ft.mkdir(t, n, 0),
                0
              );
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Yt(e, t, n, r) {
            if (g) return Oe(11, 0, 1, e, t, n, r);
            try {
              t = Ot.getStr(t);
              var o = r & 256,
                a = r & 4096;
              return (
                (r = r & -6401),
                x(!r, "unknown flags in __syscall_newfstatat: " + r),
                (t = Ot.calculateAt(e, t, a)),
                Ot.writeStat(n, o ? Ft.lstat(t) : Ft.stat(t))
              );
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Jt(e, t, n, r) {
            if (g) return Oe(12, 0, 1, e, t, n, r);
            Ot.varargs = r;
            try {
              ((t = Ot.getStr(t)), (t = Ot.calculateAt(e, t)));
              var o = r ? st() : 0;
              return Ft.open(t, n, o).fd;
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Zt(e) {
            if (g) return Oe(13, 0, 1, e);
            try {
              return ((e = Ot.getStr(e)), Ft.rmdir(e), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function en(e, t) {
            if (g) return Oe(14, 0, 1, e, t);
            try {
              return ((e = Ot.getStr(e)), Ot.writeStat(t, Ft.stat(e)));
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function tn(e, t, n) {
            if (g) return Oe(15, 0, 1, e, t, n);
            try {
              if (((t = Ot.getStr(t)), (t = Ot.calculateAt(e, t)), !n))
                Ft.unlink(t);
              else if (n === 512) Ft.rmdir(t);
              else return -28;
              return 0;
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var nn = function () {
              return $i;
            },
            rn = function (t) {
              var e = t.getArg(nn(), 0);
              return Ti(e);
            },
            on = function (t) {
              var e = we(),
                n = Fe(4),
                r = Fe(4);
              Di(t, n, r);
              var o = (V(), Z)[n >> 2],
                a = (V(), Z)[r >> 2],
                i = nt(o);
              Za(o);
              var l;
              return (a && ((l = nt(a)), Za(a)), Ae(e), [i, l]);
            },
            an = function (t) {
              var e = rn(t);
              return on(e);
            },
            ln = function (t) {
              var e = new WebAssembly.Exception(nn(), [t], { traceStack: !0 });
              throw ((e.message = an(e)), e);
            },
            sn = function () {
              return ce("native code called abort()");
            },
            un = function (t) {
              for (var e = ""; ; ) {
                var n = (V(), Q)[t++];
                if (!n) return e;
                e += String.fromCharCode(n);
              }
            },
            cn = {},
            dn = {},
            mn = {},
            pn = (function (e) {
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
            _n = function (t) {
              throw new pn(t);
            };
          function fn(e, t, n) {
            n === void 0 && (n = {});
            var r = t.name;
            if (
              (e ||
                _n(
                  'type "' +
                    r +
                    '" must have a positive integer typeid pointer',
                ),
              Object.prototype.hasOwnProperty.call(dn, e))
            ) {
              if (n.ignoreDuplicateRegistrations) return;
              _n("Cannot register type '" + r + "' twice");
            }
            if (
              ((dn[e] = t),
              delete mn[e],
              Object.prototype.hasOwnProperty.call(cn, e))
            ) {
              var o = cn[e];
              (delete cn[e],
                o.forEach(function (e) {
                  return e();
                }));
            }
          }
          function gn(e, t, n) {
            return (n === void 0 && (n = {}), fn(e, t, n));
          }
          var hn = function (t, n, r) {
              switch (n) {
                case 1:
                  return r
                    ? function (e) {
                        return (V(), K)[e];
                      }
                    : function (e) {
                        return (V(), Q)[e];
                      };
                case 2:
                  return r
                    ? function (e) {
                        return (V(), X)[e >> 1];
                      }
                    : function (e) {
                        return (V(), Y)[e >> 1];
                      };
                case 4:
                  return r
                    ? function (e) {
                        return (V(), J)[e >> 2];
                      }
                    : function (e) {
                        return (V(), Z)[e >> 2];
                      };
                case 8:
                  return r
                    ? function (e) {
                        return (V(), ne)[e >> 3];
                      }
                    : function (e) {
                        return (V(), re)[e >> 3];
                      };
                default:
                  throw new TypeError(
                    "invalid integer width (" + n + "): " + t,
                  );
              }
            },
            yn = function (t) {
              if (t === null) return "null";
              var e = typeof t;
              return e === "object" || e === "array" || e === "function"
                ? t.toString()
                : "" + t;
            },
            Cn = function (t, n, r, o) {
              if (n < r || n > o)
                throw new TypeError(
                  'Passing a number "' +
                    yn(n) +
                    '" from JS side to C/C++ side to an argument of type "' +
                    t +
                    '", which is outside the valid range [' +
                    r +
                    ", " +
                    o +
                    "]!",
                );
            },
            bn = function (t, n, r, o, a) {
              n = un(n);
              var e = o === BigInt(0),
                l = function (t) {
                  return t;
                };
              if (e) {
                var s = r * 8;
                ((l = function (t) {
                  return BigInt.asUintN(s, t);
                }),
                  (a = l(a)));
              }
              gn(t, {
                name: n,
                fromWireType: l,
                toWireType: function (t, r) {
                  if (typeof r == "number") r = BigInt(r);
                  else if (typeof r != "bigint")
                    throw new TypeError(
                      'Cannot convert "' + yn(r) + '" to ' + i.name,
                    );
                  return (Cn(n, r, o, a), r);
                },
                readValueFromPointer: hn(n, r, !e),
                destructorFunction: null,
              });
            },
            vn = function (t, n, r, o) {
              ((n = un(n)),
                gn(t, {
                  name: n,
                  fromWireType: function (t) {
                    return !!t;
                  },
                  toWireType: function (t, n) {
                    return n ? r : o;
                  },
                  readValueFromPointer: function (t) {
                    return this.fromWireType((V(), Q)[t]);
                  },
                  destructorFunction: null,
                  jsType: "boolean",
                }));
            },
            Sn = function (t) {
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
            Rn = function (t) {
              function e(e) {
                return e.$$.ptrType.registeredClass.name;
              }
              _n(e(t) + " instance already deleted");
            },
            Ln = !1,
            En = function (t) {},
            kn = function (t) {
              t.smartPtr
                ? t.smartPtrType.rawDestructor(t.smartPtr)
                : t.ptrType.registeredClass.rawDestructor(t.ptr);
            },
            In = function (t) {
              t.count.value -= 1;
              var e = t.count.value === 0;
              e && kn(t);
            },
            Tn = function (t, n, r) {
              if (n === r) return t;
              if (r.baseClass === void 0) return null;
              var e = Tn(t, n, r.baseClass);
              return e === null ? null : r.downcast(e);
            },
            Dn = {},
            xn = {},
            $n = function (t, n) {
              for (
                n === void 0 && _n("ptr should not be undefined");
                t.baseClass;
              )
                ((n = t.upcast(n)), (t = t.baseClass));
              return n;
            },
            Pn = function (t, n) {
              return ((n = $n(t, n)), xn[n]);
            },
            Nn = (function (e) {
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
            Mn = function (t) {
              throw new Nn(t);
            },
            wn = function (t, n) {
              (!n.ptrType || !n.ptr) &&
                Mn("makeClassHandle requires ptr and ptrType");
              var e = !!n.smartPtrType,
                r = !!n.smartPtr;
              return (
                e !== r &&
                  Mn("Both smartPtrType and smartPtr must be specified"),
                (n.count = { value: 1 }),
                Fn(Object.create(t, { $$: { value: n, writable: !0 } }))
              );
            };
          function An(e) {
            var t = this.getPointee(e);
            if (!t) return (this.destructor(e), null);
            var n = Pn(this.registeredClass, t);
            if (n !== void 0) {
              if (n.$$.count.value === 0)
                return ((n.$$.ptr = t), (n.$$.smartPtr = e), n.clone());
              var r = n.clone();
              return (this.destructor(e), r);
            }
            function o() {
              return this.isSmartPointer
                ? wn(this.registeredClass.instancePrototype, {
                    ptrType: this.pointeeType,
                    ptr: t,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : wn(this.registeredClass.instancePrototype, {
                    ptrType: this,
                    ptr: e,
                  });
            }
            var a = this.registeredClass.getActualType(t),
              i = Dn[a];
            if (!i) return o.call(this);
            var l;
            this.isConst ? (l = i.constPointerType) : (l = i.pointerType);
            var s = Tn(t, this.registeredClass, l.registeredClass);
            return s === null
              ? o.call(this)
              : this.isSmartPointer
                ? wn(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : wn(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                  });
          }
          var Fn = function (t) {
              return globalThis.FinalizationRegistry
                ? ((Ln = new FinalizationRegistry(function (e) {
                    (e.leakWarning, In(e.$$));
                  })),
                  (Fn = function (t) {
                    var e = t.$$,
                      n = !!e.smartPtr;
                    if (n) {
                      var r = { $$: e },
                        o = e.ptrType.registeredClass,
                        a = new Error(
                          "Embind found a leaked C++ instance " +
                            o.name +
                            " <" +
                            Ve(e.ptr) +
                            `>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`,
                        );
                      ("captureStackTrace" in Error &&
                        Error.captureStackTrace(a, An),
                        (r.leakWarning = a.stack.replace(/^Error: /, "")),
                        Ln.register(t, r, t));
                    }
                    return t;
                  }),
                  (En = function (t) {
                    return Ln.unregister(t);
                  }),
                  Fn(t))
                : ((Fn = function (t) {
                    return t;
                  }),
                  t);
            },
            On = [],
            Bn = function () {
              for (; On.length; ) {
                var e = On.pop();
                ((e.$$.deleteScheduled = !1), e.delete());
              }
            },
            Wn,
            qn = function () {
              var e = Un.prototype;
              Object.assign(e, {
                isAliasOf: function (t) {
                  if (!(this instanceof Un) || !(t instanceof Un)) return !1;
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
                    (this.$$.ptr || Rn(this), this.$$.preservePointerOnDelete)
                  )
                    return ((this.$$.count.value += 1), this);
                  var e = Fn(
                    Object.create(Object.getPrototypeOf(this), {
                      $$: { value: Sn(this.$$) },
                    }),
                  );
                  return (
                    (e.$$.count.value += 1),
                    (e.$$.deleteScheduled = !1),
                    e
                  );
                },
                delete: function () {
                  (this.$$.ptr || Rn(this),
                    this.$$.deleteScheduled &&
                      !this.$$.preservePointerOnDelete &&
                      _n("Object already scheduled for deletion"),
                    En(this),
                    In(this.$$),
                    this.$$.preservePointerOnDelete ||
                      ((this.$$.smartPtr = void 0), (this.$$.ptr = void 0)));
                },
                isDeleted: function () {
                  return !this.$$.ptr;
                },
                deleteLater: function () {
                  return (
                    this.$$.ptr || Rn(this),
                    this.$$.deleteScheduled &&
                      !this.$$.preservePointerOnDelete &&
                      _n("Object already scheduled for deletion"),
                    On.push(this),
                    On.length === 1 && Wn && Wn(Bn),
                    (this.$$.deleteScheduled = !0),
                    this
                  );
                },
              });
              var t =
                typeof Symbol == "function" ? Symbol.dispose : "@@dispose";
              t && (e[t] = e.delete);
            };
          function Un() {}
          var Vn = function (t, n) {
              return Object.defineProperty(n, "name", { value: t });
            },
            Hn = function (t, n, r) {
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
                      _n(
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
            Gn = function (t, n, r) {
              Object.prototype.hasOwnProperty.call(d, t)
                ? ((r === void 0 ||
                    (d[t].overloadTable !== void 0 &&
                      d[t].overloadTable[r] !== void 0)) &&
                    _n("Cannot register public name '" + t + "' twice"),
                  Hn(d, t, t),
                  Object.prototype.hasOwnProperty.call(d[t].overloadTable, r) &&
                    _n(
                      "Cannot register multiple overloads of a function with the same number of arguments (" +
                        r +
                        ")!",
                    ),
                  (d[t].overloadTable[r] = n))
                : ((d[t] = n), (d[t].argCount = r));
            },
            zn = 48,
            jn = 57,
            Kn = function (t) {
              (x(typeof t == "string"), (t = t.replace(/[^a-zA-Z0-9_]/g, "$")));
              var e = t.charCodeAt(0);
              return e >= zn && e <= jn ? "_" + t : t;
            };
          function Qn(e, t, n, r, o, a, i, l) {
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
          var Xn = function (t, n, r) {
            for (; n !== r; )
              (n.upcast ||
                _n(
                  "Expected null or instance of " +
                    r.name +
                    ", got an instance of " +
                    n.name,
                ),
                (t = n.upcast(t)),
                (n = n.baseClass));
            return t;
          };
          function Yn(e, t) {
            if (t === null)
              return (
                this.isReference && _n("null is not a valid " + this.name),
                0
              );
            (t.$$ || _n('Cannot pass "' + yn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                _n(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = Xn(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function Jn(e, t) {
            var n;
            if (t === null)
              return (
                this.isReference && _n("null is not a valid " + this.name),
                this.isSmartPointer
                  ? ((n = this.rawConstructor()),
                    e !== null && e.push(this.rawDestructor, n),
                    n)
                  : 0
              );
            ((!t || !t.$$) &&
              _n('Cannot pass "' + yn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                _n(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              !this.isConst &&
                t.$$.ptrType.isConst &&
                _n(
                  "Cannot convert argument of type " +
                    (t.$$.smartPtrType
                      ? t.$$.smartPtrType.name
                      : t.$$.ptrType.name) +
                    " to parameter type " +
                    this.name,
                ));
            var r = t.$$.ptrType.registeredClass;
            if (
              ((n = Xn(t.$$.ptr, r, this.registeredClass)), this.isSmartPointer)
            )
              switch (
                (t.$$.smartPtr === void 0 &&
                  _n("Passing raw pointer to smart pointer is illegal"),
                this.sharingPolicy)
              ) {
                case 0:
                  t.$$.smartPtrType === this
                    ? (n = t.$$.smartPtr)
                    : _n(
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
                      Sr.toHandle(function () {
                        return o.delete();
                      }),
                    )),
                      e !== null && e.push(this.rawDestructor, n));
                  }
                  break;
                default:
                  _n("Unsupporting sharing policy");
              }
            return n;
          }
          function Zn(e, t) {
            if (t === null)
              return (
                this.isReference && _n("null is not a valid " + this.name),
                0
              );
            (t.$$ || _n('Cannot pass "' + yn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                _n(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              t.$$.ptrType.isConst &&
                _n(
                  "Cannot convert argument of type " +
                    t.$$.ptrType.name +
                    " to parameter type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = Xn(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function er(e) {
            return this.fromWireType((V(), Z)[e >> 2]);
          }
          var tr = function () {
            Object.assign(nr.prototype, {
              getPointee: function (t) {
                return (this.rawGetPointee && (t = this.rawGetPointee(t)), t);
              },
              destructor: function (t) {
                var e;
                (e = this.rawDestructor) == null || e.call(this, t);
              },
              readValueFromPointer: er,
              fromWireType: An,
            });
          };
          function nr(e, t, n, r, o, a, i, l, s, u, c) {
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
                  ? ((this.toWireType = Yn), (this.destructorFunction = null))
                  : ((this.toWireType = Zn), (this.destructorFunction = null))
                : (this.toWireType = Jn));
          }
          var rr = function (t, n, r) {
              (Object.prototype.hasOwnProperty.call(d, t) ||
                Mn("Replacing nonexistent public symbol"),
                d[t].overloadTable !== void 0 && r !== void 0
                  ? (d[t].overloadTable[r] = n)
                  : ((d[t] = n), (d[t].argCount = r)));
            },
            or = function (t, n, r) {
              (r === void 0 && (r = !1),
                x(!r, "Async bindings are only supported with JSPI."),
                (t = un(t)));
              function e() {
                var e = Ke(n);
                return e;
              }
              var o = e();
              return (
                typeof o != "function" &&
                  _n("unknown function pointer with signature " + t + ": " + n),
                o
              );
            },
            ar = (function (e) {
              function t() {
                return e.apply(this, arguments) || this;
              }
              return (babelHelpers.inheritsLoose(t, e), t);
            })(babelHelpers.wrapNativeSuper(Error)),
            ir = function (t) {
              var e = Qa(t),
                n = un(e);
              return (Za(e), n);
            },
            lr = function (t, n) {
              var e = [],
                r = {};
              function o(t) {
                if (!r[t] && !dn[t]) {
                  if (mn[t]) {
                    mn[t].forEach(o);
                    return;
                  }
                  (e.push(t), (r[t] = !0));
                }
              }
              throw (n.forEach(o), new ar(t + ": " + e.map(ir).join([", "])));
            },
            sr = function (t, n, r) {
              t.forEach(function (e) {
                return (mn[e] = n);
              });
              function e(e) {
                var n = r(e);
                n.length !== t.length && Mn("Mismatched type converter count");
                for (var o = 0; o < t.length; ++o) gn(t[o], n[o]);
              }
              var o = new Array(n.length),
                a = [],
                i = 0,
                l = function () {
                  var t = s[0],
                    n = s[1];
                  Object.prototype.hasOwnProperty.call(dn, n)
                    ? (o[t] = dn[n])
                    : (a.push(n),
                      Object.prototype.hasOwnProperty.call(cn, n) ||
                        (cn[n] = []),
                      cn[n].push(function () {
                        ((o[t] = dn[n]), ++i, i === a.length && e(o));
                      }));
                };
              for (var s of n.entries()) l();
              a.length === 0 && e(o);
            },
            ur = function (t, n, r, o, a, i, l, s, u, c, d, m, p) {
              ((d = un(d)),
                (i = or(a, i)),
                s && (s = or(l, s)),
                c && (c = or(u, c)),
                (p = or(m, p)));
              var e = Kn(d);
              (Gn(e, function () {
                lr("Cannot construct " + d + " due to unbound types", [o]);
              }),
                sr([t, n, r], o ? [o] : [], function (n) {
                  n = n[0];
                  var r, a;
                  o
                    ? ((r = n.registeredClass), (a = r.instancePrototype))
                    : (a = Un.prototype);
                  var l = Vn(d, function () {
                      if (Object.getPrototypeOf(this) !== u)
                        throw new pn("Use 'new' to construct " + d);
                      if (m.constructor_body === void 0)
                        throw new pn(d + " has no accessible constructor");
                      for (
                        var e = arguments.length, t = new Array(e), n = 0;
                        n < e;
                        n++
                      )
                        t[n] = arguments[n];
                      var r = m.constructor_body[t.length];
                      if (r === void 0)
                        throw new pn(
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
                  var m = new Qn(d, l, u, p, r, i, s, c);
                  if (m.baseClass) {
                    var _, f;
                    ((f = (_ = m.baseClass).__derivedClasses) != null ||
                      (_.__derivedClasses = []),
                      m.baseClass.__derivedClasses.push(m));
                  }
                  var g = new nr(d, m, !0, !1, !1),
                    h = new nr(d + "*", m, !1, !1, !1),
                    y = new nr(d + " const*", m, !1, !0, !1);
                  return (
                    (Dn[t] = { pointerType: h, constPointerType: y }),
                    rr(e, l),
                    [g, h, y]
                  );
                }));
            },
            cr = function (t, n) {
              for (var e = [], r = 0; r < t; r++)
                e.push((V(), Z)[(n + r * 4) >> 2]);
              return e;
            },
            dr = function (t) {
              for (; t.length; ) {
                var e = t.pop(),
                  n = t.pop();
                n(e);
              }
            };
          function mr(e) {
            for (var t = 1; t < e.length; ++t)
              if (e[t] !== null && e[t].destructorFunction === void 0)
                return !0;
            return !1;
          }
          function pr(e) {
            for (
              var t = e.length - 2, n = e.length - 1;
              n >= 2 && e[n].optional;
              --n
            )
              t--;
            return t;
          }
          function _r(e, t, n, r, o) {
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
          function fr(e, t, n, r, o, a) {
            var i = t.length;
            (i < 2 &&
              _n(
                "argTypes array size mismatch! Must at least get return value and 'this' types!",
              ),
              x(!a, "Async bindings are only supported with JSPI."));
            var l = t[1] !== null && n !== null,
              s = mr(t),
              u = !t[0].isVoid,
              c = i - 2,
              d = pr(t),
              m = new Array(c),
              p = [],
              _ = [],
              f = function () {
                (_r(arguments.length, d, c, e, _n), (_.length = 0));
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
                  if (s) dr(_);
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
            return Vn(e, f);
          }
          var gr = function (t, n, r, o, a, i) {
              x(n > 0);
              var e = cr(n, r);
              ((a = or(o, a)),
                sr([], [t], function (t) {
                  t = t[0];
                  var r = "constructor " + t.name;
                  if (
                    (t.registeredClass.constructor_body === void 0 &&
                      (t.registeredClass.constructor_body = []),
                    t.registeredClass.constructor_body[n - 1] !== void 0)
                  )
                    throw new pn(
                      "Cannot register multiple constructors with identical number of parameters (" +
                        (n - 1) +
                        ") for class '" +
                        t.name +
                        "'! Overload resolution is currently only performed using the parameter count, not actual type info!",
                    );
                  return (
                    (t.registeredClass.constructor_body[n - 1] = function () {
                      lr(
                        "Cannot construct " + t.name + " due to unbound types",
                        e,
                      );
                    }),
                    sr([], e, function (e) {
                      return (
                        e.splice(1, 0, null),
                        (t.registeredClass.constructor_body[n - 1] = fr(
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
            hr = function (t) {
              t = t.trim();
              var e = t.indexOf("(");
              return e === -1
                ? t
                : (x(
                    t.endsWith(")"),
                    "Parentheses for argument names should match.",
                  ),
                  t.slice(0, e));
            },
            yr = function (t, n, r, o, a, i, l, s, u, c) {
              var e = cr(r, o);
              ((n = un(n)),
                (n = hr(n)),
                (i = or(a, i, u)),
                sr([], [t], function (t) {
                  t = t[0];
                  var o = t.name + "." + n;
                  (n.startsWith("@@") && (n = Symbol[n.substring(2)]),
                    s && t.registeredClass.pureVirtualFunctions.push(n));
                  function a() {
                    lr("Cannot call " + o + " due to unbound types", e);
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
                      : (Hn(c, n, o), (c[n].overloadTable[r - 2] = a)),
                    sr([], e, function (e) {
                      var a = fr(o, e, t, i, l, u);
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
            Cr = [],
            br = [0, 1, , 1, null, 1, !0, 1, !1, 1],
            vr = function (t) {
              t > 9 &&
                --br[t + 1] === 0 &&
                (x(br[t] !== void 0, "Decref for unallocated handle."),
                (br[t] = void 0),
                Cr.push(t));
            },
            Sr = {
              toValue: function (t) {
                return (
                  t || _n("Cannot use deleted val. handle = " + t),
                  x(
                    t === 2 || (br[t] !== void 0 && t % 2 === 0),
                    "invalid handle: " + t,
                  ),
                  br[t]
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
                    var e = Cr.pop() || br.length;
                    return ((br[e] = t), (br[e + 1] = 1), e);
                  }
                }
              },
            },
            Rr = {
              name: "emscripten::val",
              fromWireType: function (t) {
                var e = Sr.toValue(t);
                return (vr(t), e);
              },
              toWireType: function (t, n) {
                return Sr.toHandle(n);
              },
              readValueFromPointer: er,
              destructorFunction: null,
            },
            Lr = function (t) {
              return gn(t, Rr);
            },
            Er = function (t, n) {
              switch (n) {
                case 4:
                  return function (e) {
                    return this.fromWireType((V(), ee)[e >> 2]);
                  };
                case 8:
                  return function (e) {
                    return this.fromWireType((V(), te)[e >> 3]);
                  };
                default:
                  throw new TypeError("invalid float width (" + n + "): " + t);
              }
            },
            kr = function (t, n, r) {
              ((n = un(n)),
                gn(t, {
                  name: n,
                  fromWireType: function (t) {
                    return t;
                  },
                  toWireType: function (t, n) {
                    if (typeof n != "number" && typeof n != "boolean")
                      throw new TypeError(
                        "Cannot convert " + yn(n) + " to " + i.name,
                      );
                    return n;
                  },
                  readValueFromPointer: Er(n, r),
                  destructorFunction: null,
                  jsType: "number",
                }));
            },
            Ir = function (t, n, r, o, a, i, l, s) {
              var e = cr(n, r);
              ((t = un(t)),
                (t = hr(t)),
                (a = or(o, a, l)),
                Gn(
                  t,
                  function () {
                    lr("Cannot call " + t + " due to unbound types", e);
                  },
                  n - 1,
                ),
                sr([], e, function (e) {
                  var r = [e[0], null].concat(e.slice(1));
                  return (
                    rr(t, fr(t, r, null, a, i, l), n - 1),
                    d.__WA_INVOKER_FUNCS == null &&
                      (d.__WA_INVOKER_FUNCS = new Map()),
                    d.__WA_INVOKER_FUNCS.set(t, {
                      argTypes: e.slice(1),
                      returnType: e[0],
                    }),
                    []
                  );
                }));
            },
            Tr = function (t, n, r, o, a) {
              n = un(n);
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
              gn(t, {
                name: n,
                fromWireType: i,
                toWireType: function (t, r) {
                  if (typeof r != "number" && typeof r != "boolean")
                    throw new TypeError(
                      'Cannot convert "' + yn(r) + '" to ' + n,
                    );
                  return (Cn(n, r, o, a), r);
                },
                readValueFromPointer: hn(n, r, o !== 0),
                destructorFunction: null,
                jsType: "number",
              });
            },
            Dr = function (t, n, r) {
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
                var t = (V(), Z)[e >> 2],
                  n = (V(), Z)[(e + 4) >> 2];
                return new o((V(), K).buffer, n, t);
              }
              ((r = un(r)),
                gn(
                  t,
                  { name: r, fromWireType: a, readValueFromPointer: a },
                  { ignoreDuplicateRegistrations: !0 },
                ));
            },
            xr = Object.assign({ optional: !0 }, Rr),
            $r = function (t, n) {
              gn(t, xr);
            },
            Pr = function (t, n) {
              n = un(n);
              var e = !0;
              gn(t, {
                name: n,
                fromWireType: function (t) {
                  var e = (V(), Z)[t >> 2],
                    n = t + 4,
                    r;
                  return ((r = nt(n, e, !0)), Za(t), r);
                },
                toWireType: function (n, r) {
                  r instanceof ArrayBuffer && (r = new Uint8Array(r));
                  var t,
                    o = typeof r == "string";
                  (o ||
                    (ArrayBuffer.isView(r) && r.BYTES_PER_ELEMENT == 1) ||
                    _n("Cannot pass non-string to std::string"),
                    e && o ? (t = gt(r)) : (t = r.length));
                  var a = ei(4 + t + 1),
                    i = a + 4;
                  return (
                    ((V(), Z)[a >> 2] = t),
                    o ? Gt(r, i, t + 1) : (V(), Q).set(r, i),
                    n !== null && n.push(Za, a),
                    a
                  );
                },
                readValueFromPointer: er,
                destructorFunction: function (t) {
                  Za(t);
                },
                jsType: "string",
              });
            },
            Nr = new TextDecoder("utf-16le"),
            Mr = function (t, n, r) {
              x(
                t % 2 == 0,
                "Pointer passed to UTF16ToString must be aligned to two bytes!",
              );
              var e = t >> 1,
                o = tt((V(), Y), e, n / 2, r);
              return Nr.decode((V(), Y).slice(e, o));
            },
            wr = function (t, n, r) {
              if (
                (x(
                  n % 2 == 0,
                  "Pointer passed to stringToUTF16 must be aligned to two bytes!",
                ),
                x(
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
                (((V(), X)[n >> 1] = i), (n += 2));
              }
              return (((V(), X)[n >> 1] = 0), n - e);
            },
            Ar = function (t) {
              return t.length * 2;
            },
            Fr = function (t, n, r) {
              x(
                t % 4 == 0,
                "Pointer passed to UTF32ToString must be aligned to four bytes!",
              );
              for (var e = "", o = t >> 2, a = 0; !(a >= n / 4); a++) {
                var i = (V(), Z)[o + a];
                if (!i && !r) break;
                e += String.fromCodePoint(i);
              }
              return e;
            },
            Or = function (t, n, r) {
              if (
                (x(
                  n % 4 == 0,
                  "Pointer passed to stringToUTF32 must be aligned to four bytes!",
                ),
                x(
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
                  ((V(), J)[n >> 2] = i),
                  (n += 4),
                  n + 4 > o)
                )
                  break;
              }
              return (((V(), J)[n >> 2] = 0), n - e);
            },
            Br = function (t) {
              for (var e = 0, n = 0; n < t.length; ++n) {
                var r = t.codePointAt(n);
                (r > 65535 && n++, (e += 4));
              }
              return e;
            },
            Wr = function (t, n, r) {
              r = un(r);
              var e, o, a;
              (n === 2
                ? ((e = Mr), (o = wr), (a = Ar))
                : (x(
                    n === 4,
                    "only 2-byte and 4-byte strings are currently supported",
                  ),
                  (e = Fr),
                  (o = Or),
                  (a = Br)),
                gn(t, {
                  name: r,
                  fromWireType: function (r) {
                    var t = (V(), Z)[r >> 2],
                      o = e(r + 4, t * n, !0);
                    return (Za(r), o);
                  },
                  toWireType: function (t, i) {
                    typeof i != "string" &&
                      _n("Cannot pass non-string to C++ string type " + r);
                    var e = a(i),
                      l = ei(4 + e + n);
                    return (
                      ((V(), Z)[l >> 2] = e / n),
                      o(i, l + 4, e + n),
                      t !== null && t.push(Za, l),
                      l
                    );
                  },
                  readValueFromPointer: er,
                  destructorFunction: function (t) {
                    Za(t);
                  },
                  jsType: "string",
                }));
            },
            qr = function (t, n) {
              ((n = un(n)),
                gn(t, {
                  isVoid: !0,
                  name: n,
                  fromWireType: function () {},
                  toWireType: function (t, n) {},
                  jsType: "void",
                }));
            },
            Ur = function (t) {
              (di(t, !p, 1, !m, 1048576, !1), He.threadInitTLS());
            },
            Vr = function (t) {
              for (var e = t.split("."), n = 0; n < 4; n++) {
                var r = Number(e[n]);
                if (isNaN(r)) return null;
                e[n] = r;
              }
              return (e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24)) >>> 0;
            },
            Hr = function (t) {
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
                  } else i[n + r] = oi(parseInt(e[n], 16));
                else i[n + r] = e[n];
              return [
                (i[1] << 16) | i[0],
                (i[3] << 16) | i[2],
                (i[5] << 16) | i[4],
                (i[7] << 16) | i[6],
              ];
            },
            Gr = {
              address_map: { id: 1, addrs: {}, names: {} },
              lookup_name: function (t) {
                var e = Vr(t);
                if (e !== null || ((e = Hr(t)), e !== null)) return t;
                var n;
                if (Gr.address_map.addrs[t]) n = Gr.address_map.addrs[t];
                else {
                  var r = Gr.address_map.id++;
                  (x(r < 65535, "exceeded max address mappings of 65535"),
                    (n = "172.29." + (r & 255) + "." + (r & 65280)),
                    (Gr.address_map.names[n] = t),
                    (Gr.address_map.addrs[t] = n));
                }
                return n;
              },
              lookup_addr: function (t) {
                return Gr.address_map.names[t] ? Gr.address_map.names[t] : null;
              },
            },
            zr = function (t) {
              var e = nt(t);
              return Vr(Gr.lookup_name(e));
            },
            jr = function (t) {
              if (t instanceof be || t == "unwind") return D;
              (N(),
                t instanceof WebAssembly.RuntimeError &&
                  ki() <= 0 &&
                  E(
                    "Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 1048576)",
                  ),
                C(1, t));
            },
            Kr = function () {
              if (!Me())
                try {
                  if (g) {
                    Ja() && hi(D);
                    return;
                  }
                  Ue(D);
                } catch (e) {
                  jr(e);
                }
            },
            Qr = function (t) {
              if (T) {
                E(
                  "user callback triggered after runtime exited or application aborted.  Ignoring.",
                );
                return;
              }
              try {
                (t(), Kr());
              } catch (e) {
                jr(e);
              }
            },
            Xr = function (t) {
              if (Atomics.waitAsync) {
                var e = Atomics.waitAsync((V(), J), t >> 2, t);
                (x(e.async), e.value.then(Yr));
                var n = t + 128;
                Atomics.store((V(), J), n >> 2, 1);
              }
            },
            Yr = function () {
              return Qr(function () {
                var e = Ja();
                e && (Xr(e), Ci());
              });
            },
            Jr = function (t, n) {
              if (t == n) setTimeout(Yr);
              else if (g)
                postMessage({
                  targetThread: t,
                  cmd: "checkMailbox",
                  type: "cmd",
                });
              else {
                var e = He.pthreads[t];
                if (!e) {
                  E(
                    "Cannot send message to thread with ID " +
                      t +
                      ", unknown thread ID!",
                  );
                  return;
                }
                e.postMessage({ cmd: "checkMailbox", type: "cmd" });
              }
            },
            Zr = [],
            eo = function (t, n, r, o, a) {
              ((o /= 2), (Zr.length = o));
              for (var e = a >> 3, i = 0; i < o; i++)
                (V(), ne)[e + 2 * i]
                  ? (Zr[i] = (V(), ne)[e + 2 * i + 1])
                  : (Zr[i] = (V(), te)[e + 2 * i + 1]);
              var l = n ? ka[n] : La[t];
              (x(!(t && n)),
                x(
                  l.length == o,
                  "Call args mismatch in _emscripten_receive_on_main_thread_js",
                ),
                (He.currentProxiedOperationCallerThread = r));
              var s = l.apply(void 0, Zr);
              return (
                (He.currentProxiedOperationCallerThread = 0),
                x(typeof s != "bigint"),
                s
              );
            },
            to = function () {
              ((Xe = !1), (Ne = 0));
            },
            no = function (t) {
              g
                ? postMessage({ cmd: "cleanupThread", thread: t, type: "cmd" })
                : Se(t);
            },
            ro = function (t) {},
            oo = [],
            ao = function (t) {
              var e = oo.length;
              return (oo.push(t), e);
            },
            io = function (t, n) {
              var e = dn[t];
              return (e === void 0 && _n(n + " has unknown type " + ir(t)), e);
            },
            lo = function (t, n) {
              for (var e = new Array(t), r = 0; r < t; ++r)
                e[r] = io((V(), Z)[(n + r * 4) >> 2], "parameter " + r);
              return e;
            },
            so = function (t, n, r) {
              var e = [],
                o = t(e, r);
              return (e.length && ((V(), Z)[n >> 2] = Sr.toHandle(e)), o);
            },
            uo = {},
            co = function (t) {
              var e = uo[t];
              return e === void 0 ? un(t) : e;
            },
            mo = function (t, n, r) {
              var e = 8,
                o = lo(t, n),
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
                      p = Sr.toValue(o).apply(null, u);
                      break;
                    case 2:
                      p = Reflect.construct(Sr.toValue(o), u);
                      break;
                    case 3:
                      p = u[0];
                      break;
                    case 1:
                      p = (n = Sr.toValue(o))[co(a)].apply(n, u);
                      break;
                  }
                  return so(l, i, p);
                },
                d =
                  "methodCaller<(" +
                  i.map(function (e) {
                    return e.name;
                  }) +
                  ") => " +
                  a.name +
                  ">";
              return ao(Vn(d, c));
            },
            po = function (t, n, r, o, a) {
              return oo[t](n, r, o, a);
            },
            _o = function (t) {
              var e = Sr.toValue(t);
              (dr(e), vr(t));
            };
          function fo(e, t) {
            e = Vt(e);
            var n = new Date(e * 1e3);
            (((V(), J)[t >> 2] = n.getUTCSeconds()),
              ((V(), J)[(t + 4) >> 2] = n.getUTCMinutes()),
              ((V(), J)[(t + 8) >> 2] = n.getUTCHours()),
              ((V(), J)[(t + 12) >> 2] = n.getUTCDate()),
              ((V(), J)[(t + 16) >> 2] = n.getUTCMonth()),
              ((V(), J)[(t + 20) >> 2] = n.getUTCFullYear() - 1900),
              ((V(), J)[(t + 24) >> 2] = n.getUTCDay()));
            var r = Date.UTC(n.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
              o = ((n.getTime() - r) / (1e3 * 60 * 60 * 24)) | 0;
            (V(), J)[(t + 28) >> 2] = o;
          }
          var go = function (t) {
              return t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0);
            },
            ho = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335],
            yo = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
            Co = function (t) {
              var e = go(t.getFullYear()),
                n = e ? ho : yo,
                r = n[t.getMonth()] + t.getDate() - 1;
              return r;
            };
          function bo(e, t) {
            e = Vt(e);
            var n = new Date(e * 1e3);
            (((V(), J)[t >> 2] = n.getSeconds()),
              ((V(), J)[(t + 4) >> 2] = n.getMinutes()),
              ((V(), J)[(t + 8) >> 2] = n.getHours()),
              ((V(), J)[(t + 12) >> 2] = n.getDate()),
              ((V(), J)[(t + 16) >> 2] = n.getMonth()),
              ((V(), J)[(t + 20) >> 2] = n.getFullYear() - 1900),
              ((V(), J)[(t + 24) >> 2] = n.getDay()));
            var r = Co(n) | 0;
            (((V(), J)[(t + 28) >> 2] = r),
              ((V(), J)[(t + 36) >> 2] = -(n.getTimezoneOffset() * 60)));
            var o = new Date(n.getFullYear(), 0, 1),
              a = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(),
              i = o.getTimezoneOffset(),
              l = (a != i && n.getTimezoneOffset() == Math.min(i, a)) | 0;
            (V(), J)[(t + 32) >> 2] = l;
          }
          var vo = function (t) {
            var e = (function () {
              var e = new Date(
                  (V(), J)[(t + 20) >> 2] + 1900,
                  (V(), J)[(t + 16) >> 2],
                  (V(), J)[(t + 12) >> 2],
                  (V(), J)[(t + 8) >> 2],
                  (V(), J)[(t + 4) >> 2],
                  (V(), J)[t >> 2],
                  0,
                ),
                n = (V(), J)[(t + 32) >> 2],
                r = e.getTimezoneOffset(),
                o = new Date(e.getFullYear(), 0, 1),
                a = new Date(e.getFullYear(), 6, 1).getTimezoneOffset(),
                i = o.getTimezoneOffset(),
                l = Math.min(i, a);
              if (n < 0) (V(), J)[(t + 32) >> 2] = +(a != i && l == r);
              else if (n > 0 != (l == r)) {
                var s = Math.max(i, a),
                  u = n > 0 ? l : s;
                e.setTime(e.getTime() + (u - r) * 6e4);
              }
              (V(), J)[(t + 24) >> 2] = e.getDay();
              var c = Co(e) | 0;
              (((V(), J)[(t + 28) >> 2] = c),
                ((V(), J)[t >> 2] = e.getSeconds()),
                ((V(), J)[(t + 4) >> 2] = e.getMinutes()),
                ((V(), J)[(t + 8) >> 2] = e.getHours()),
                ((V(), J)[(t + 12) >> 2] = e.getDate()),
                ((V(), J)[(t + 16) >> 2] = e.getMonth()),
                ((V(), J)[(t + 20) >> 2] = e.getYear()));
              var d = e.getTime();
              return isNaN(d) ? -1 : d / 1e3;
            })();
            return BigInt(e);
          };
          function So(e, t, n, r, o, a, i) {
            if (g) return Oe(16, 0, 1, e, t, n, r, o, a, i);
            o = Vt(o);
            try {
              x(!isNaN(o));
              var l = Ot.getStreamFromFD(r),
                s = Ft.mmap(l, e, o, t, n),
                u = s.ptr;
              return (
                ((V(), J)[a >> 2] = s.allocated),
                ((V(), Z)[i >> 2] = u),
                0
              );
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Ro(e, t, n, r, o, a) {
            if (g) return Oe(17, 0, 1, e, t, n, r, o, a);
            a = Vt(a);
            try {
              return isNaN(a)
                ? -61
                : (Ot.doMsync(e, Ot.getStreamFromFD(o), t, r, a), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Lo(e, t, n, r, o, a) {
            if (g) return Oe(18, 0, 1, e, t, n, r, o, a);
            a = Vt(a);
            try {
              var i = Ot.getStreamFromFD(o);
              n & 2 && Ot.doMsync(e, i, t, r, a);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Eo = {},
            ko = function () {
              return performance.timeOrigin + performance.now();
            };
          function Io(e, t) {
            if (g) return Oe(19, 0, 1, e, t);
            if ((Eo[e] && (clearTimeout(Eo[e].id), delete Eo[e]), !t)) return 0;
            var n = setTimeout(function () {
              (x(e in Eo),
                delete Eo[e],
                Qr(function () {
                  return yi(e, ko());
                }));
            }, t);
            return ((Eo[e] = { id: n, timeout_ms: t }), 0);
          }
          var To = function (t, n, r, o) {
              var e = new Date().getFullYear(),
                a = new Date(e, 0, 1),
                i = new Date(e, 6, 1),
                l = a.getTimezoneOffset(),
                s = i.getTimezoneOffset(),
                u = Math.max(l, s);
              (((V(), Z)[t >> 2] = u * 60), ((V(), J)[n >> 2] = +(l != s)));
              var c = function (t) {
                  var e = t >= 0 ? "-" : "+",
                    n = Math.abs(t),
                    r = String(Math.floor(n / 60)).padStart(2, "0"),
                    o = String(n % 60).padStart(2, "0");
                  return "UTC" + e + r + o;
                },
                d = c(l),
                m = c(s);
              (x(d),
                x(m),
                x(
                  gt(d) <= 16,
                  "timezone name truncated to fit in TZNAME_MAX (" + d + ")",
                ),
                x(
                  gt(m) <= 16,
                  "timezone name truncated to fit in TZNAME_MAX (" + m + ")",
                ),
                s < l
                  ? (Gt(d, r, 17), Gt(m, o, 17))
                  : (Gt(d, o, 17), Gt(m, r, 17)));
            },
            Do = function () {
              return Date.now();
            },
            xo = 1,
            $o = function (t) {
              return t >= 0 && t <= 3;
            };
          function Po(e, t, n) {
            if (((t = Vt(t)), !$o(e))) return 28;
            var r;
            e === 0 ? (r = Do()) : (r = ko());
            var o = Math.round(r * 1e3 * 1e3);
            return (((V(), ne)[n >> 3] = BigInt(o)), 0);
          }
          var No = [],
            Mo = function (t, n) {
              (x(Array.isArray(No)), x(n % 16 == 0), (No.length = 0));
              for (var e; (e = (V(), Q)[t++]); ) {
                var r = String.fromCharCode(e),
                  o = ["d", "f", "i", "p"];
                (o.push("j"),
                  x(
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
                  No.push(
                    e == 112
                      ? (V(), Z)[n >> 2]
                      : e == 106
                        ? (V(), ne)[n >> 3]
                        : e == 105
                          ? (V(), J)[n >> 2]
                          : (V(), te)[n >> 3],
                  ),
                  (n += a ? 8 : 4));
              }
              return No;
            },
            wo = function (t, n, r, o) {
              var e = Mo(n, r);
              return g
                ? Oe.apply(void 0, [0, t, o].concat(e))
                : (x(
                    Object.prototype.hasOwnProperty.call(ka, t),
                    "No EM_ASM constant found at address " +
                      t +
                      ".  The loaded WebAssembly file is likely out of sync with the generated JavaScript.",
                  ),
                  ka[t].apply(ka, e));
            },
            Ao = function (t, n, r) {
              return wo(t, n, r, 0);
            },
            Fo = function (t, n, r) {
              var e = Mo(n, r);
              return (
                x(
                  Object.prototype.hasOwnProperty.call(ka, t),
                  "No EM_ASM constant found at address " +
                    t +
                    ".  The loaded WebAssembly file is likely out of sync with the generated JavaScript.",
                ),
                ka[t].apply(ka, e)
              );
            },
            Oo = function (t, n, r) {
              return Fo(t, n, r);
            },
            Bo = function (t, n, r) {
              return Fo(t, n, r);
            },
            Wo = function () {
              Ne += 1;
            },
            qo = function () {
              (x(Ne > 0), (Ne -= 1));
            },
            Uo = function (t, n) {
              return (
                Wo(),
                setTimeout(function () {
                  (qo(), Qr(t));
                }, n)
              );
            },
            Vo = function (t, n) {
              if (((Go.timingMode = t), (Go.timingValue = n), !Go.func))
                return (
                  E(
                    "emscripten_set_main_loop_timing: Cannot set timing mode for main loop since a main loop does not exist! Call emscripten_set_main_loop first to set one up.",
                  ),
                  1
                );
              if ((Go.running || (Wo(), (Go.running = !0)), t == 0))
                ((Go.scheduler = function () {
                  var e = Math.max(0, Go.tickStartTime + n - ko()) | 0;
                  setTimeout(Go.runner, e);
                }),
                  (Go.method = "timeout"));
              else if (t == 1)
                ((Go.scheduler = function () {
                  Go.requestAnimationFrame(Go.runner);
                }),
                  (Go.method = "rAF"));
              else if (t == 2) {
                if (!Go.setImmediate)
                  if (globalThis.setImmediate) Go.setImmediate = setImmediate;
                  else {
                    var e = [],
                      r = "setimmediate",
                      o = function (n) {
                        (n.data === r || n.data.target === r) &&
                          (n.stopPropagation(), e.shift()());
                      };
                    (addEventListener("message", o, !0),
                      (Go.setImmediate = function (t) {
                        if ((e.push(t), p)) {
                          var n, o;
                          ((o = d[(n = "setImmediates")]) != null ||
                            (d[n] = []),
                            d.setImmediates.push(t),
                            postMessage({ target: r, type: "cmd" }));
                        } else
                          postMessage(
                            babelHelpers.extends({}, r, { type: "cmd" }),
                            "*",
                          );
                      }));
                  }
                ((Go.scheduler = function () {
                  Go.setImmediate(Go.runner);
                }),
                  (Go.method = "immediate"));
              }
              return 0;
            },
            Ho = function (t, n, r, o, a) {
              (x(
                !Go.func,
                "emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters.",
              ),
                (Go.func = t),
                (Go.arg = o));
              var e = Go.currentlyRunningMainloop;
              function i() {
                return e < Go.currentlyRunningMainloop ? (qo(), Kr(), !1) : !0;
              }
              if (
                ((Go.running = !1),
                (Go.runner = function () {
                  if (!T) {
                    if (Go.queue.length > 0) {
                      var e = Date.now(),
                        n = Go.queue.shift();
                      if ((n.func(n.arg), Go.remainingBlockers)) {
                        var r = Go.remainingBlockers,
                          o = r % 1 == 0 ? r - 1 : Math.floor(r);
                        n.counted
                          ? (Go.remainingBlockers = o)
                          : ((o = o + 0.5),
                            (Go.remainingBlockers = (8 * r + o) / 9));
                      }
                      if ((Go.updateStatus(), !i())) return;
                      setTimeout(Go.runner, 0);
                      return;
                    }
                    if (i()) {
                      if (
                        ((Go.currentFrameNumber =
                          (Go.currentFrameNumber + 1) | 0),
                        Go.timingMode == 1 &&
                          Go.timingValue > 1 &&
                          Go.currentFrameNumber % Go.timingValue != 0)
                      ) {
                        Go.scheduler();
                        return;
                      } else Go.timingMode == 0 && (Go.tickStartTime = ko());
                      (Go.method === "timeout" &&
                        d.ctx &&
                        (Je(
                          "Looks like you are rendering without using requestAnimationFrame for the main loop. You should use 0 for the frame rate in emscripten_set_main_loop in order to use requestAnimationFrame, as that can greatly improve your frame rates!",
                        ),
                        (Go.method = "")),
                        Go.runIter(t),
                        i() && Go.scheduler());
                    }
                  }
                }),
                a || (n > 0 ? Vo(0, 1e3 / n) : Vo(1, 1), Go.scheduler()),
                r)
              )
                throw "unwind";
            },
            Go = {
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
                ((Go.scheduler = null), Go.currentlyRunningMainloop++);
              },
              resume: function () {
                Go.currentlyRunningMainloop++;
                var e = Go.timingMode,
                  t = Go.timingValue,
                  n = Go.func;
                ((Go.func = null),
                  Ho(n, 0, !1, Go.arg, !0),
                  Vo(e, t),
                  Go.scheduler());
              },
              updateStatus: function () {
                if (d.setStatus) {
                  var e,
                    t,
                    n = d.statusMessage || "Please wait...",
                    r = (e = Go.remainingBlockers) != null ? e : 0,
                    o = (t = Go.expectedBlockers) != null ? t : 0;
                  r
                    ? r < o
                      ? d.setStatus(
                          "{message} ({expected - remaining}/{expected})",
                        )
                      : d.setStatus(n)
                    : d.setStatus("");
                }
              },
              init: function () {
                (d.preMainLoop && Go.preMainLoop.push(d.preMainLoop),
                  d.postMainLoop && Go.postMainLoop.push(d.postMainLoop));
              },
              runIter: function (t) {
                if (!T) {
                  for (var e of Go.preMainLoop) if (e() === !1) return;
                  Qr(t);
                  for (var n of Go.postMainLoop) n();
                  N();
                }
              },
              nextRAF: 0,
              fakeRequestAnimationFrame: function (t) {
                var e = Date.now();
                if (Go.nextRAF === 0) Go.nextRAF = e + 1e3 / 60;
                else for (; e + 2 >= Go.nextRAF; ) Go.nextRAF += 1e3 / 60;
                var n = Math.max(Go.nextRAF - e, 0);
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
                  : Go.fakeRequestAnimationFrame(e);
              }),
            },
            zo = function (t) {
              return (
                Wo(),
                Go.requestAnimationFrame(function () {
                  (qo(), Qr(t));
                })
              );
            },
            jo = function (t, n, r) {
              var e = function () {
                return Ke(t)(n);
              };
              r >= 0 ? Uo(e, r) : zo(e);
            },
            Ko = function () {
              p ||
                Je(
                  "Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread",
                );
            },
            Qo = function (t) {
              return E(nt(t));
            },
            Xo = function () {
              throw (Wo(), "unwind");
            },
            Yo = function () {
              return 2147483648;
            },
            Jo = function () {
              return Yo();
            },
            Zo = function () {
              return navigator.hardwareConcurrency;
            },
            ea = function (t) {
              var e = Ze.buffer.byteLength,
                n = ((t - e + 65535) / 65536) | 0;
              try {
                return (Ze.grow(n), ae(), 1);
              } catch (n) {
                E(
                  "growMemory: Attempted to grow heap from " +
                    e +
                    " bytes to " +
                    t +
                    " bytes, but got error: " +
                    n,
                );
              }
            },
            ta = function (t) {
              var e = (V(), Q).length;
              if (((t >>>= 0), t <= e)) return !1;
              var n = Yo();
              if (t > n)
                return (
                  E(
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
                var a = Math.min(n, St(Math.max(t, o), 65536)),
                  i = ea(a);
                if (i) return !0;
              }
              return (
                E(
                  "Failed to grow the heap from " +
                    e +
                    " bytes to " +
                    a +
                    " bytes, not enough memory!",
                ),
                !1
              );
            },
            na = qo,
            ra = Wo,
            oa = {},
            aa = function () {
              return y || "./this.program";
            },
            ia = function () {
              if (!ia.strings) {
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
                    _: aa(),
                  };
                for (var n in oa)
                  oa[n] === void 0 ? delete t[n] : (t[n] = oa[n]);
                var r = [];
                for (var n in t) r.push(n + "=" + t[n]);
                ia.strings = r;
              }
              return ia.strings;
            };
          function la(e, t) {
            if (g) return Oe(20, 0, 1, e, t);
            var n = 0,
              r = 0;
            for (var o of ia()) {
              var a = t + n;
              (((V(), Z)[(e + r) >> 2] = a),
                (n += Gt(o, a, 1 / 0) + 1),
                (r += 4));
            }
            return 0;
          }
          function sa(e, t) {
            if (g) return Oe(21, 0, 1, e, t);
            var n = ia();
            (V(), Z)[e >> 2] = n.length;
            var r = 0;
            for (var o of n) r += gt(o) + 1;
            return (((V(), Z)[t >> 2] = r), 0);
          }
          function ua(e) {
            if (g) return Oe(22, 0, 1, e);
            try {
              var t = Ot.getStreamFromFD(e);
              return (Ft.close(t), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var ca = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var i = (V(), Z)[n >> 2],
                l = (V(), Z)[(n + 4) >> 2];
              n += 8;
              var s = Ft.read(t, (V(), K), i, l, o);
              if (s < 0) return -1;
              if (((e += s), s < l)) break;
              typeof o != "undefined" && (o += s);
            }
            return e;
          };
          function da(e, t, n, r, o) {
            if (g) return Oe(23, 0, 1, e, t, n, r, o);
            r = Vt(r);
            try {
              if (isNaN(r)) return 61;
              var a = Ot.getStreamFromFD(e),
                i = ca(a, t, n, r);
              return (((V(), Z)[o >> 2] = i), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var ma = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var i = (V(), Z)[n >> 2],
                l = (V(), Z)[(n + 4) >> 2];
              n += 8;
              var s = Ft.write(t, (V(), K), i, l, o);
              if (s < 0) return -1;
              if (((e += s), s < l)) break;
              typeof o != "undefined" && (o += s);
            }
            return e;
          };
          function pa(e, t, n, r, o) {
            if (g) return Oe(24, 0, 1, e, t, n, r, o);
            r = Vt(r);
            try {
              if (isNaN(r)) return 61;
              var a = Ot.getStreamFromFD(e),
                i = ma(a, t, n, r);
              return (((V(), Z)[o >> 2] = i), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function _a(e, t, n, r) {
            if (g) return Oe(25, 0, 1, e, t, n, r);
            try {
              var o = Ot.getStreamFromFD(e),
                a = ca(o, t, n);
              return (((V(), Z)[r >> 2] = a), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function fa(e, t, n, r) {
            if (g) return Oe(26, 0, 1, e, t, n, r);
            t = Vt(t);
            try {
              if (isNaN(t)) return 61;
              var o = Ot.getStreamFromFD(e);
              return (
                Ft.llseek(o, t, n),
                ((V(), ne)[r >> 3] = BigInt(o.position)),
                o.getdents && t === 0 && n === 0 && (o.getdents = null),
                0
              );
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ga(e) {
            if (g) return Oe(27, 0, 1, e);
            try {
              var t,
                n = Ot.getStreamFromFD(e);
              return (t = n.stream_ops) != null && t.fsync
                ? n.stream_ops.fsync(n)
                : 0;
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ha(e, t, n, r) {
            if (g) return Oe(28, 0, 1, e, t, n, r);
            try {
              var o = Ot.getStreamFromFD(e),
                a = ma(o, t, n);
              return (((V(), Z)[r >> 2] = a), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function ya(e, t) {
            try {
              return (mt((V(), Q).subarray(e, e + t)), 0);
            } catch (e) {
              if (typeof Ft == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var Ca = function (t, n) {
              (x(
                t.length >= 0,
                "writeArrayToMemory array must have a length (should be an array or typed array)",
              ),
                (V(), K).set(t, n));
            },
            ba = function (t) {
              var e = rn(t);
              si(e);
            },
            va = function (t) {
              var e = rn(t);
              Ii(e);
            };
          (He.init(),
            (Ft.createPreloadedFile = At),
            (Ft.preloadFile = wt),
            Ft.staticInit(),
            qn(),
            tr(),
            x(br.length === 10),
            (d.requestAnimationFrame = Go.requestAnimationFrame),
            (d.pauseMainLoop = Go.pause),
            (d.resumeMainLoop = Go.resume),
            Go.init());
          {
            if (
              (ie(),
              d.noExitRuntime && (Xe = d.noExitRuntime),
              d.preloadPlugins && (Nt = d.preloadPlugins),
              d.print && (L = d.print),
              d.printErr && (E = d.printErr),
              d.wasmBinary && (k = d.wasmBinary),
              Ea(),
              d.arguments && (h = d.arguments),
              d.thisProgram && (y = d.thisProgram),
              x(
                typeof d.memoryInitializerPrefixURL == "undefined",
                "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead",
              ),
              x(
                typeof d.pthreadMainPrefixURL == "undefined",
                "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead",
              ),
              x(
                typeof d.cdInitializerPrefixURL == "undefined",
                "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead",
              ),
              x(
                typeof d.filePackagePrefixURL == "undefined",
                "Module.filePackagePrefixURL option was removed, use Module.locateFile instead",
              ),
              x(typeof d.read == "undefined", "Module.read option was removed"),
              x(
                typeof d.readAsync == "undefined",
                "Module.readAsync option was removed (modify readAsync in JS)",
              ),
              x(
                typeof d.readBinary == "undefined",
                "Module.readBinary option was removed (modify readBinary in JS)",
              ),
              x(
                typeof d.setWindowTitle == "undefined",
                "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)",
              ),
              x(
                typeof d.TOTAL_MEMORY == "undefined",
                "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY",
              ),
              x(
                typeof d.ENVIRONMENT == "undefined",
                "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)",
              ),
              x(
                typeof d.STACK_SIZE == "undefined",
                "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time",
              ),
              d.preInit)
            )
              for (
                typeof d.preInit == "function" && (d.preInit = [d.preInit]);
                d.preInit.length > 0;
              )
                d.preInit.shift()();
            A("preInit");
          }
          ((d.FS = Ft), (d.registeredTypes = dn));
          var Sa = [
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
          Sa.forEach(W);
          var Ra = [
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
          (Ra.forEach(q),
            (d.getExceptionMessage = an),
            (d.incrementExceptionRefcount = ba),
            (d.decrementExceptionRefcount = va));
          var La = [
            Be,
            We,
            at,
            Bt,
            Wt,
            Ht,
            zt,
            jt,
            Kt,
            Qt,
            Xt,
            Yt,
            Jt,
            Zt,
            en,
            tn,
            So,
            Ro,
            Lo,
            Io,
            la,
            sa,
            ua,
            da,
            pa,
            _a,
            fa,
            ga,
            ha,
          ];
          function Ea() {
            O("fetchSettings");
          }
          var ka = {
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
              typeof Ft != "undefined" &&
                Ft.syncfs &&
                Ft.syncfs(!1, function (e) {});
            },
            1544781: function () {
              return typeof performance != "undefined" &&
                performance.timeOrigin > 0
                ? performance.timeOrigin + performance.now()
                : 0;
            },
          };
          function Ia(e, t) {
            var n = t ? nt(t) : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onCallEvent({
              eventType: e,
              userData: "",
              eventDataJson: n,
            });
          }
          function Ta(e) {
            if (e && !self.__mlAbortPatched) {
              self.__mlAbortPatched = !0;
              var t = ce;
              ce = function (n) {
                if (self.__inMLInference && d._wasm_throw_ml_abort) {
                  (d.onAbort && d.onAbort(n), (n = "Aborted(" + n + ")"), E(n));
                  var e = gt(n) + 1,
                    r = we(),
                    o = Fe(e);
                  (Gt(n, o, e), d._wasm_throw_ml_abort(o), Ae(r));
                  return;
                }
                t(n);
              };
            }
            self.__inMLInference = e;
          }
          function Da(e, t) {
            if (!e || t <= 0) return 0;
            var n =
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getPersistentDirectoryPath();
            if (n) {
              var r = gt(n) + 1;
              return (Gt(n, e, t), r);
            }
            return 0;
          }
          function xa(e) {
            var t = e ? nt(e) : null,
              n =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBweModelPath({
                  versionName: t,
                });
            if (n) {
              var r = gt(n) + 1,
                o = ei(r);
              return (Gt(n, o, r), o);
            }
            return null;
          }
          function $a(e, t) {
            var n = t ? nt(t) : null,
              r =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getMLModelPathForType(
                  { modelType: e, versionName: n },
                );
            if (r) {
              var o = gt(r) + 1,
                a = ei(o);
              return (Gt(r, a, o), a);
            }
            return null;
          }
          function Pa(e, t) {
            if (t == null) {
              var n = new Error("get_random_bytes_js: rawBytesPtr is null");
              throw (n.stack, n);
            }
            var r = new Uint8Array(e),
              o = self.crypto.getRandomValues(r);
            Ca(o, t);
          }
          function Na(e) {
            var t = nt(e);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.isParticipantKnownContact(
              { jid: t },
            );
          }
          function Ma(e, t, n, r, o, a, i, l, s, u) {
            if (
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks ||
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks
                .onVideoFrameWasmToJs
            )
              return 1;
            var c = (V(), Q),
              d = new Uint8Array(n);
            d.set(c.subarray(t, t + n));
            var m = nt(e);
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
          function wa(e, t, n, r) {
            var o = (V(), Q),
              a = new Uint8Array(r);
            a.set(o.subarray(n, n + r));
            var i = nt(t),
              l = nt(e);
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onSignalingXmpp({
              peerJid: l,
              callId: i,
              xmlPayload: a,
            });
          }
          function Aa(e, t) {
            var n = t ? nt(t).trim() : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
              level: e,
              message: n,
            });
          }
          function Fa(e, t, n, r, o) {
            var a = (V(), Q),
              i = a.length;
            if (e < 0 || e >= i || t < 0 || e + t > i) return -1;
            var l = a.subarray(e, e + t);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.sendDataToRelay(
              { data: l, len: t, ip: nt(n), port: r, copyBeforePost: o !== 0 },
            );
          }
          function Oa(e, t, n, r, o, a) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initCaptureDriverJS({
              sample_rate: e,
              channels: t,
              bits_per_sample: n,
              frames_per_chunk: r,
              device_type: o,
              auto_gain_control: !!a,
            });
          }
          function Ba(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startCaptureJS({
              device_type: e,
            });
          }
          function Wa(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopCaptureJS({
              device_type: e,
            });
          }
          function qa(e, t, n, r) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initPlaybackDriverJS(
              {
                sample_rate: e,
                channels: t,
                bits_per_sample: n,
                frames_per_chunk: r,
              },
            );
          }
          function Ua() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startPlaybackJS();
          }
          function Va() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopPlaybackJS();
          }
          function Ha() {
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBrowserAudioProcessingStatus();
          }
          function Ga(e, t, n, r) {
            var o = { width: e, height: t, max_fps: n };
            (r >= 0 && (o.encoded = r !== 0),
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startDesktopCaptureJS(
                o,
              ));
          }
          function za() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopDesktopCaptureJS();
          }
          function ja(e, t, n, r, o, a) {
            var i = {
              camera_id: nt(e),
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
          function Ka() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopVideoCaptureJS();
          }
          var Qa = F("___getTypeName"),
            Xa = F("__embind_initialize_bindings"),
            Ya = (d._wasm_throw_ml_abort = F("_wasm_throw_ml_abort")),
            Ja = F("_pthread_self"),
            Za = (d._free = F("_free")),
            ei = (d._malloc = F("_malloc")),
            ti = F("_fflush"),
            ni = F("_strerror"),
            ri = F("_ntohs"),
            oi = F("_htons"),
            ai = F("_htonl"),
            ii =
              (d.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                F(
                  "__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            li =
              (d.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                F(
                  "__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            si = F("___cxa_increment_exception_refcount"),
            ui = F("__emscripten_tls_init"),
            ci = F("_emscripten_builtin_memalign"),
            di = F("__emscripten_thread_init"),
            mi = F("__emscripten_thread_crashed"),
            pi = F("_emscripten_stack_get_end"),
            _i = F("_emscripten_stack_get_base"),
            fi = F("__emscripten_run_js_on_main_thread"),
            gi = F("__emscripten_thread_free_data"),
            hi = F("__emscripten_thread_exit"),
            yi = F("__emscripten_timeout"),
            Ci = F("__emscripten_check_mailbox"),
            bi = F("___trap"),
            vi = F("_emscripten_stack_init"),
            Si = F("_emscripten_stack_set_limits"),
            Ri = F("_emscripten_stack_get_free"),
            Li = F("__emscripten_stack_restore"),
            Ei = F("__emscripten_stack_alloc"),
            ki = F("_emscripten_stack_get_current"),
            Ii = F("___cxa_decrement_exception_refcount"),
            Ti = F("___thrown_object_from_unwind_exception"),
            Di = F("___get_exception_message"),
            xi = F("__indirect_function_table"),
            $i = F("___cpp_exception"),
            Pi = F("wasmTable");
          function Ni(e) {
            (x(
              typeof e.__getTypeName != "undefined",
              "missing Wasm export: __getTypeName",
            ),
              (Qa = de("__getTypeName", 1)),
              x(
                typeof e._embind_initialize_bindings != "undefined",
                "missing Wasm export: _embind_initialize_bindings",
              ),
              (Xa = de("_embind_initialize_bindings", 0)),
              x(
                typeof e.wasm_throw_ml_abort != "undefined",
                "missing Wasm export: wasm_throw_ml_abort",
              ),
              (Ya = d._wasm_throw_ml_abort = de("wasm_throw_ml_abort", 1)),
              x(
                typeof e.pthread_self != "undefined",
                "missing Wasm export: pthread_self",
              ),
              (Ja = de("pthread_self", 0)),
              x(typeof e.free != "undefined", "missing Wasm export: free"),
              (Za = d._free = de("free", 1)),
              x(typeof e.malloc != "undefined", "missing Wasm export: malloc"),
              (ei = d._malloc = de("malloc", 1)),
              x(typeof e.fflush != "undefined", "missing Wasm export: fflush"),
              (ti = de("fflush", 1)),
              x(
                typeof e.strerror != "undefined",
                "missing Wasm export: strerror",
              ),
              (ni = de("strerror", 1)),
              x(typeof e.ntohs != "undefined", "missing Wasm export: ntohs"),
              (ri = de("ntohs", 1)),
              x(typeof e.htons != "undefined", "missing Wasm export: htons"),
              (oi = de("htons", 1)),
              x(typeof e.htonl != "undefined", "missing Wasm export: htonl"),
              (ai = de("htonl", 1)),
              x(
                typeof e._ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj !=
                  "undefined",
                "missing Wasm export: _ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              ),
              (ii =
                d.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                  de(
                    "_ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                    3,
                  )),
              x(
                typeof e._ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj !=
                  "undefined",
                "missing Wasm export: _ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              ),
              (li =
                d.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                  de(
                    "_ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                    3,
                  )),
              x(
                typeof e.__cxa_increment_exception_refcount != "undefined",
                "missing Wasm export: __cxa_increment_exception_refcount",
              ),
              (si = de("__cxa_increment_exception_refcount", 1)),
              x(
                typeof e._emscripten_tls_init != "undefined",
                "missing Wasm export: _emscripten_tls_init",
              ),
              (ui = de("_emscripten_tls_init", 0)),
              x(
                typeof e.emscripten_builtin_memalign != "undefined",
                "missing Wasm export: emscripten_builtin_memalign",
              ),
              (ci = de("emscripten_builtin_memalign", 2)),
              x(
                typeof e._emscripten_thread_init != "undefined",
                "missing Wasm export: _emscripten_thread_init",
              ),
              (di = de("_emscripten_thread_init", 6)),
              x(
                typeof e._emscripten_thread_crashed != "undefined",
                "missing Wasm export: _emscripten_thread_crashed",
              ),
              (mi = de("_emscripten_thread_crashed", 0)),
              x(
                typeof e.emscripten_stack_get_end != "undefined",
                "missing Wasm export: emscripten_stack_get_end",
              ),
              (pi = e.emscripten_stack_get_end),
              x(
                typeof e.emscripten_stack_get_base != "undefined",
                "missing Wasm export: emscripten_stack_get_base",
              ),
              (_i = e.emscripten_stack_get_base),
              x(
                typeof e._emscripten_run_js_on_main_thread != "undefined",
                "missing Wasm export: _emscripten_run_js_on_main_thread",
              ),
              (fi = de("_emscripten_run_js_on_main_thread", 5)),
              x(
                typeof e._emscripten_thread_free_data != "undefined",
                "missing Wasm export: _emscripten_thread_free_data",
              ),
              (gi = de("_emscripten_thread_free_data", 1)),
              x(
                typeof e._emscripten_thread_exit != "undefined",
                "missing Wasm export: _emscripten_thread_exit",
              ),
              (hi = de("_emscripten_thread_exit", 1)),
              x(
                typeof e._emscripten_timeout != "undefined",
                "missing Wasm export: _emscripten_timeout",
              ),
              (yi = de("_emscripten_timeout", 2)),
              x(
                typeof e._emscripten_check_mailbox != "undefined",
                "missing Wasm export: _emscripten_check_mailbox",
              ),
              (Ci = de("_emscripten_check_mailbox", 0)),
              x(typeof e.__trap != "undefined", "missing Wasm export: __trap"),
              (bi = e.__trap),
              x(
                typeof e.emscripten_stack_init != "undefined",
                "missing Wasm export: emscripten_stack_init",
              ),
              (vi = e.emscripten_stack_init),
              x(
                typeof e.emscripten_stack_set_limits != "undefined",
                "missing Wasm export: emscripten_stack_set_limits",
              ),
              (Si = e.emscripten_stack_set_limits),
              x(
                typeof e.emscripten_stack_get_free != "undefined",
                "missing Wasm export: emscripten_stack_get_free",
              ),
              (Ri = e.emscripten_stack_get_free),
              x(
                typeof e._emscripten_stack_restore != "undefined",
                "missing Wasm export: _emscripten_stack_restore",
              ),
              (Li = e._emscripten_stack_restore),
              x(
                typeof e._emscripten_stack_alloc != "undefined",
                "missing Wasm export: _emscripten_stack_alloc",
              ),
              (Ei = e._emscripten_stack_alloc),
              x(
                typeof e.emscripten_stack_get_current != "undefined",
                "missing Wasm export: emscripten_stack_get_current",
              ),
              (ki = e.emscripten_stack_get_current),
              x(
                typeof e.__cxa_decrement_exception_refcount != "undefined",
                "missing Wasm export: __cxa_decrement_exception_refcount",
              ),
              (Ii = de("__cxa_decrement_exception_refcount", 1)),
              x(
                typeof e.__thrown_object_from_unwind_exception != "undefined",
                "missing Wasm export: __thrown_object_from_unwind_exception",
              ),
              (Ti = de("__thrown_object_from_unwind_exception", 1)),
              x(
                typeof e.__get_exception_message != "undefined",
                "missing Wasm export: __get_exception_message",
              ),
              (Di = de("__get_exception_message", 3)),
              x(
                typeof e.__indirect_function_table != "undefined",
                "missing Wasm export: __indirect_function_table",
              ),
              (xi = Pi = e.__indirect_function_table),
              x(
                typeof e.__cpp_exception != "undefined",
                "missing Wasm export: __cpp_exception",
              ),
              ($i = e.__cpp_exception));
          }
          var Mi;
          function wi() {
            Mi = {
              __assert_fail: rt,
              __call_sighandler: ot,
              __pthread_create_js: lt,
              __syscall_fcntl64: Bt,
              __syscall_fstat64: Wt,
              __syscall_ftruncate64: Ht,
              __syscall_getcwd: zt,
              __syscall_getdents64: jt,
              __syscall_ioctl: Kt,
              __syscall_lstat64: Qt,
              __syscall_mkdirat: Xt,
              __syscall_newfstatat: Yt,
              __syscall_openat: Jt,
              __syscall_rmdir: Zt,
              __syscall_stat64: en,
              __syscall_unlinkat: tn,
              __throw_exception_with_stack_trace: ln,
              _abort_js: sn,
              _embind_register_bigint: bn,
              _embind_register_bool: vn,
              _embind_register_class: ur,
              _embind_register_class_constructor: gr,
              _embind_register_class_function: yr,
              _embind_register_emval: Lr,
              _embind_register_float: kr,
              _embind_register_function: Ir,
              _embind_register_integer: Tr,
              _embind_register_memory_view: Dr,
              _embind_register_optional: $r,
              _embind_register_std_string: Pr,
              _embind_register_std_wstring: Wr,
              _embind_register_void: qr,
              _emscripten_init_main_thread_js: Ur,
              _emscripten_lookup_name: zr,
              _emscripten_notify_mailbox_postmessage: Jr,
              _emscripten_receive_on_main_thread_js: eo,
              _emscripten_runtime_keepalive_clear: to,
              _emscripten_thread_cleanup: no,
              _emscripten_thread_mailbox_await: Xr,
              _emscripten_thread_set_strongref: ro,
              _emval_create_invoker: mo,
              _emval_decref: vr,
              _emval_invoke: po,
              _emval_run_destructors: _o,
              _gmtime_js: fo,
              _localtime_js: bo,
              _mktime_js: vo,
              _mmap_js: So,
              _msync_js: Ro,
              _munmap_js: Lo,
              _setitimer_js: Io,
              _tzset_js: To,
              call_init_capture_driver_js_sync: Oa,
              call_init_playback_driver_js_sync: qa,
              call_sendto: Fa,
              call_start_capture_js_sync: Ba,
              call_start_desktop_capture_js_sync: Ga,
              call_start_playback_js_sync: Ua,
              call_start_video_capture_js_sync: ja,
              call_stop_capture_js_sync: Wa,
              call_stop_desktop_capture_js_sync: za,
              call_stop_playback_js_sync: Va,
              call_stop_video_capture_js_sync: Ka,
              clock_time_get: Po,
              emscripten_asm_const_async_on_main_thread: Ao,
              emscripten_asm_const_double: Oo,
              emscripten_asm_const_int: Bo,
              emscripten_async_call: jo,
              emscripten_check_blocking_allowed: Ko,
              emscripten_date_now: Do,
              emscripten_err: Qo,
              emscripten_exit_with_live_runtime: Xo,
              emscripten_get_heap_max: Jo,
              emscripten_get_now: ko,
              emscripten_num_logical_cores: Zo,
              emscripten_resize_heap: ta,
              emscripten_runtime_keepalive_pop: na,
              emscripten_runtime_keepalive_push: ra,
              environ_get: la,
              environ_sizes_get: sa,
              exit: Ue,
              fd_close: ua,
              fd_pread: da,
              fd_pwrite: pa,
              fd_read: _a,
              fd_seek: fa,
              fd_sync: ga,
              fd_write: ha,
              get_bwe_ml_model_path_js: xa,
              get_ml_model_path_for_type_js: $a,
              get_random_bytes_js: Pa,
              is_participant_known_contact_js: Na,
              loggingCallback_js_sync: Aa,
              memory: Ze,
              on_call_event_js_sync: Ia,
              proc_exit: Be,
              query_browser_audio_processing_status_js_sync: Ha,
              random_get: ya,
              renderVideoFrame_js: Ma,
              sendSignalingXMPP_js_sync: wa,
              set_ml_inference_flag: Ta,
              write_persistent_directory_path_js: Da,
            };
          }
          var Ai;
          function Fi() {
            (x(!g), vi(), P());
          }
          function Oi() {
            if (ke > 0) {
              Ie = Oi;
              return;
            }
            if (g) {
              (H == null || H(d), se());
              return;
            }
            if ((Fi(), le(), ke > 0)) {
              Ie = Oi;
              return;
            }
            function e() {
              var e;
              (x(!Ai),
                (Ai = !0),
                (d.calledRun = !0),
                !T &&
                  (se(),
                  H == null || H(d),
                  (e = d.onRuntimeInitialized) == null || e.call(d),
                  A("onRuntimeInitialized"),
                  x(
                    !d._main,
                    'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]',
                  ),
                  ue()));
            }
            (d.setStatus
              ? (d.setStatus("Running..."),
                setTimeout(function () {
                  (setTimeout(function () {
                    return d.setStatus("");
                  }, 1),
                    e());
                }, 1))
              : e(),
              N());
          }
          function Bi() {
            var e = L,
              t = E,
              n = !1;
            L = E = function (t) {
              n = !0;
            };
            try {
              ti(0);
              for (var r of ["stdout", "stderr"]) {
                var o,
                  a = Ft.analyzePath("/dev/" + r);
                if (!a) return;
                var i = a.object,
                  l = i.rdev,
                  s = bt.ttys[l];
                (o = s) != null &&
                  (o = o.output) != null &&
                  o.length &&
                  (n = !0);
              }
            } catch (e) {}
            ((L = e),
              (E = t),
              n &&
                Je(
                  "stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.",
                ));
          }
          var Wi;
          ((Wi = await Ce()),
            Object.defineProperty(d, "PThread", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: He,
            }),
            Object.defineProperty(d, "checkMailbox", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Yr,
            }),
            Object.defineProperty(d, "establishStackSpace", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: je,
            }),
            Object.defineProperty(d, "getExceptionMessage", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: an,
            }),
            Object.defineProperty(d, "invokeEntryPoint", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Qe,
            }),
            Object.defineProperty(d, "_pthread_self", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Ja,
            }),
            Object.defineProperty(d, "__embind_initialize_bindings", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Xa,
            }),
            Object.defineProperty(d, "__emscripten_thread_crashed", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: mi,
            }),
            Object.defineProperty(d, "__emscripten_thread_exit", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: hi,
            }),
            Object.defineProperty(d, "__emscripten_thread_init", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: di,
            }),
            Object.defineProperty(d, "__emscripten_thread_mailbox_await", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Xr,
            }),
            Oi());
          for (var qi of [
            [
              "GROWABLE_HEAP_U8",
              function () {
                return (V(), Q);
              },
            ],
            [
              "GROWABLE_HEAP_F32",
              function () {
                return (V(), ee);
              },
            ],
          ]) {
            var Ui = qi[0],
              Vi = qi[1];
            Object.defineProperty(d, Ui, {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: Vi,
            });
          }
          oe
            ? (l = d)
            : (l = new Promise(function (e, t) {
                ((H = e), (G = t));
              }));
          var Hi = async function (n) {
            n in t ||
              Object.defineProperty(t, n, {
                configurable: !0,
                get: function () {
                  ce(
                    "Access to module property ('" +
                      n +
                      "') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.",
                  );
                },
              });
          };
          for (var Gi of Object.keys(d)) await Hi(Gi);
          return l;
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
