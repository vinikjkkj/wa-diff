__d(
  "WAWebVoipWebWasmLoader_ProdLabvideo_internal",
  [
    "Promise",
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
      s,
      u = "ba52a52b3312ca60d241702fa6b2e208803f8c3b29686b5f4f25d950ceca091e",
      c = null,
      d = r("bx").getURL(r("bx")("78865"), { cacheBreaker: "1796198625566" }),
      m = (function () {
        var t =
          typeof document != "undefined" && document.currentScript
            ? document.currentScript.src
            : void 0;
        return function (a) {
          var i = this;
          a === void 0 && (a = {});
          function l() {
            return (q.buffer != j.buffer && re(), j);
          }
          function m() {
            return (q.buffer != j.buffer && re(), K);
          }
          function p() {
            return (q.buffer != j.buffer && re(), Q);
          }
          function _() {
            return (q.buffer != j.buffer && re(), X);
          }
          function f() {
            return (q.buffer != j.buffer && re(), Y);
          }
          function g() {
            return (q.buffer != j.buffer && re(), J);
          }
          function h() {
            return (q.buffer != j.buffer && re(), Z);
          }
          function y() {
            return (q.buffer != j.buffer && re(), ne);
          }
          var C = a;
          o("WAWebVoipWasmArtifactRegistry").recordSelectedVoipWasmUri(d);
          var b, v;
          ((C.ready = new (s || (s = n("Promise")))(function (e, t) {
            ((b = e), (v = t));
          })),
            [
              "_malloc",
              "_free",
              "__emscripten_thread_init",
              "__emscripten_thread_exit",
              "__emscripten_thread_crashed",
              "__emscripten_thread_mailbox_await",
              "__emscripten_tls_init",
              "_pthread_self",
              "checkMailbox",
              "establishStackSpace",
              "invokeEntryPoint",
              "PThread",
              "getExceptionMessage",
              "___get_exception_message",
              "___cpp_exception",
              "___cxa_increment_exception_refcount",
              "___cxa_decrement_exception_refcount",
              "___thrown_object_from_unwind_exception",
              "_on_call_event_js_sync",
              "_wasm_throw_ml_abort",
              "_set_ml_inference_flag",
              "_write_persistent_directory_path_js",
              "_get_bwe_ml_model_path_js",
              "_get_ml_model_path_for_type_js",
              "_get_random_bytes_js",
              "_is_participant_known_contact_js",
              "_renderVideoFrame_js",
              "_sendSignalingXMPP_js_sync",
              "_fflush",
              "_loggingCallback_js_sync",
              "_call_sendto",
              "___indirect_function_table",
              "__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              "__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              "_call_init_capture_driver_js_sync",
              "_call_start_capture_js_sync",
              "_call_stop_capture_js_sync",
              "_call_init_playback_driver_js_sync",
              "_call_start_playback_js_sync",
              "_call_stop_playback_js_sync",
              "_query_browser_audio_processing_status_js_sync",
              "_call_start_desktop_capture_js_sync",
              "_call_stop_desktop_capture_js_sync",
              "_call_start_video_capture_js_sync",
              "_call_stop_video_capture_js_sync",
              "__embind_initialize_bindings",
              "__emscripten_check_mailbox",
              "___start_em_js",
              "___stop_em_js",
              "___start_em_asm",
              "___stop_em_asm",
              "onRuntimeInitialized",
            ].forEach(function (e) {
              Object.getOwnPropertyDescriptor(C.ready, e) ||
                Object.defineProperty(C.ready, e, {
                  get: function () {
                    return Ie(
                      "You are getting " +
                        e +
                        " on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js",
                    );
                  },
                  set: function () {
                    return Ie(
                      "You are setting " +
                        e +
                        " on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js",
                    );
                  },
                });
            }));
          var S = Object.assign({}, C),
            R = [],
            L = "./this.program",
            E = function (t, n) {
              throw n;
            },
            k = typeof window == "object",
            I = typeof importScripts == "function",
            T =
              typeof process == "object" &&
              typeof process.versions == "object" &&
              typeof process.versions.node == "string",
            D = !k && !T && !I;
          if (C.ENVIRONMENT)
            throw new Error(
              "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)",
            );
          var x = C.ENVIRONMENT_IS_PTHREAD || !1,
            $ = "";
          function P(e) {
            return C.locateFile ? C.locateFile(e, $) : $ + e;
          }
          var N, M, w, A;
          if (D) {
            if (
              (typeof process == "object" && typeof n == "function") ||
              typeof window == "object" ||
              typeof importScripts == "function"
            )
              throw new Error(
                "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
              );
            (typeof read != "undefined" && (N = read),
              (w = function (t) {
                if (typeof readbuffer == "function")
                  return new Uint8Array(readbuffer(t));
                var e = read(t, "binary");
                return (z(typeof e == "object"), e);
              }),
              (M = function (t, n, r) {
                setTimeout(function () {
                  return n(w(t));
                });
              }),
              typeof clearTimeout == "undefined" &&
                (globalThis.clearTimeout = function (e) {}),
              typeof setTimeout == "undefined" &&
                (globalThis.setTimeout = function (e) {
                  return typeof e == "function" ? e() : Ie();
                }),
              typeof scriptArgs != "undefined"
                ? (R = scriptArgs)
                : typeof arguments != "undefined" && (R = arguments),
              typeof quit == "function" &&
                (E = function (t, n) {
                  throw (
                    setTimeout(function () {
                      if (!(n instanceof _t)) {
                        var e = n;
                        (n &&
                          typeof n == "object" &&
                          n.stack &&
                          (e = [n, n.stack]),
                          O("exiting due to exception: " + e));
                      }
                      quit(t);
                    }),
                    n
                  );
                }),
              typeof print != "undefined" &&
                (typeof console == "undefined" && (console = {}),
                (console.log = print),
                (console.warn = console.error =
                  typeof printErr != "undefined" ? printErr : print)));
          } else if (k || I) {
            if (
              (I
                ? ($ = self.location.href)
                : typeof document != "undefined" &&
                  document.currentScript &&
                  ($ = document.currentScript.src),
              t && ($ = t),
              $.indexOf("blob:") !== 0
                ? ($ = $.substr(
                    0,
                    $.replace(/[?#].*/, "").lastIndexOf("/") + 1,
                  ))
                : ($ = ""),
              !(
                typeof window == "object" || typeof importScripts == "function"
              ))
            )
              throw new Error(
                "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
              );
            ((N = function (t) {
              var e = new XMLHttpRequest();
              return (e.open("GET", t, !1), e.send(null), e.responseText);
            }),
              I &&
                (w = function (t) {
                  var e = new XMLHttpRequest();
                  return (
                    e.open("GET", t, !1),
                    (e.responseType = "arraybuffer"),
                    e.send(null),
                    new Uint8Array(e.response)
                  );
                }),
              (M = function (t, n, r) {
                var e = new XMLHttpRequest();
                (e.open("GET", t, !0),
                  (e.responseType = "arraybuffer"),
                  (e.onload = function () {
                    if (e.status == 200 || (e.status == 0 && e.response)) {
                      n(e.response);
                      return;
                    }
                    r();
                  }),
                  (e.onerror = r),
                  e.send(null));
              }),
              (A = function (t) {
                return (document.title = t);
              }));
          } else throw new Error("environment detection error");
          var F = C.print || console.log.bind(console),
            O = C.printErr || console.error.bind(console);
          (Object.assign(C, S),
            (S = null),
            mi(),
            C.arguments && (R = C.arguments),
            Oe("arguments", "arguments_"),
            C.thisProgram && (L = C.thisProgram),
            Oe("thisProgram", "thisProgram"),
            C.quit && (E = C.quit),
            Oe("quit", "quit_"),
            z(
              typeof C.memoryInitializerPrefixURL == "undefined",
              "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead",
            ),
            z(
              typeof C.pthreadMainPrefixURL == "undefined",
              "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead",
            ),
            z(
              typeof C.cdInitializerPrefixURL == "undefined",
              "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead",
            ),
            z(
              typeof C.filePackagePrefixURL == "undefined",
              "Module.filePackagePrefixURL option was removed, use Module.locateFile instead",
            ),
            z(
              typeof C.read == "undefined",
              "Module.read option was removed (modify read_ in JS)",
            ),
            z(
              typeof C.readAsync == "undefined",
              "Module.readAsync option was removed (modify readAsync in JS)",
            ),
            z(
              typeof C.readBinary == "undefined",
              "Module.readBinary option was removed (modify readBinary in JS)",
            ),
            z(
              typeof C.setWindowTitle == "undefined",
              "Module.setWindowTitle option was removed (modify setWindowTitle in JS)",
            ),
            z(
              typeof C.TOTAL_MEMORY == "undefined",
              "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY",
            ),
            Oe("asm", "wasmExports"),
            Oe("read", "read_"),
            Oe("readAsync", "readAsync"),
            Oe("readBinary", "readBinary"),
            Oe("setWindowTitle", "setWindowTitle"),
            z(
              k || I || T,
              "Pthreads do not work in this environment yet (need Web Workers, or an alternative to them)",
            ),
            z(
              !T,
              "node environment detected but not enabled at build time.  Add 'node' to `-sENVIRONMENT` to enable.",
            ),
            z(
              !D,
              "shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable.",
            ));
          var B;
          (C.wasmBinary && (B = C.wasmBinary), Oe("wasmBinary", "wasmBinary"));
          var W = C.noExitRuntime || !0;
          (Oe("noExitRuntime", "noExitRuntime"),
            typeof WebAssembly != "object" &&
              Ie("no native wasm support detected"));
          var q,
            U,
            V,
            H = !1,
            G;
          function z(e, t) {
            e || Ie("Assertion failed" + (t ? ": " + t : ""));
          }
          var j, K, Q, X, Y, J, Z, ee, te, ne;
          function re() {
            var e = q.buffer;
            ((C.HEAP8 = j = new Int8Array(e)),
              (C.HEAP16 = Q = new Int16Array(e)),
              (C.HEAP32 = Y = new Int32Array(e)),
              (C.HEAPU8 = K = new Uint8Array(e)),
              (C.HEAPU16 = X = new Uint16Array(e)),
              (C.HEAPU32 = J = new Uint32Array(e)),
              (C.HEAPF32 = Z = new Float32Array(e)),
              (C.HEAPF64 = ne = new Float64Array(e)),
              (C.HEAP64 = ee = new BigInt64Array(e)),
              (C.HEAPU64 = te = new BigUint64Array(e)));
          }
          (z(
            !C.STACK_SIZE,
            "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time",
          ),
            z(
              typeof Int32Array != "undefined" &&
                typeof Float64Array != "undefined" &&
                Int32Array.prototype.subarray != null &&
                Int32Array.prototype.set != null,
              "JS engine does not provide full typed array support",
            ));
          var oe = C.INITIAL_MEMORY || 11534336;
          if (
            (Oe("INITIAL_MEMORY", "INITIAL_MEMORY"),
            z(
              oe >= 1048576,
              "INITIAL_MEMORY should be larger than STACK_SIZE, was " +
                oe +
                "! (STACK_SIZE=1048576)",
            ),
            x)
          )
            q = C.wasmMemory;
          else if (C.wasmMemory) q = C.wasmMemory;
          else if (
            ((q = new WebAssembly.Memory({
              initial: oe / 65536,
              maximum: 2147483648 / 65536,
              shared: !0,
            })),
            !(q.buffer instanceof SharedArrayBuffer))
          )
            throw (
              O(
                "requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag",
              ),
              T &&
                O(
                  "(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)",
                ),
              Error("bad memory")
            );
          (re(), (oe = q.buffer.byteLength), z(oe % 65536 === 0));
          var ae;
          function ie() {
            var e = Wi();
            (z((e & 3) == 0),
              e == 0 && (e += 4),
              (g()[e >> 2] = 34821223),
              (g()[(e + 4) >> 2] = 2310721022),
              (g()[0] = 1668509029));
          }
          function le() {
            if (!H) {
              var e = Wi();
              e == 0 && (e += 4);
              var t = g()[e >> 2],
                n = g()[(e + 4) >> 2];
              ((t != 34821223 || n != 2310721022) &&
                Ie(
                  "Stack overflow! Stack cookie has been overwritten at " +
                    Zt(e) +
                    ", expected hex dwords 0x89BACDFE and 0x2135467, but received " +
                    Zt(n) +
                    " " +
                    Zt(t),
                ),
                g()[0] != 1668509029 &&
                  Ie(
                    "Runtime error: The application has corrupted its heap memory area (address zero)!",
                  ));
            }
          }
          (function () {
            var e = new Int16Array(1),
              t = new Int8Array(e.buffer);
            if (((e[0] = 25459), t[0] !== 115 || t[1] !== 99))
              throw "Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)";
          })();
          var se = [],
            ue = [],
            ce = [],
            de = !1,
            me = 0;
          function pe() {
            return W || me > 0;
          }
          function _e() {
            if ((z(!x), C.preRun))
              for (
                typeof C.preRun == "function" && (C.preRun = [C.preRun]);
                C.preRun.length;
              )
                he(C.preRun.shift());
            nn(se);
          }
          function fe() {
            (z(!de),
              (de = !0),
              !x &&
                (le(),
                !C.noFSInit && !jt.init.initialized && jt.init(),
                (jt.ignorePermissions = !1),
                Pt.init(),
                nn(ue)));
          }
          function ge() {
            if ((le(), !x)) {
              if (C.postRun)
                for (
                  typeof C.postRun == "function" && (C.postRun = [C.postRun]);
                  C.postRun.length;
                )
                  Ce(C.postRun.shift());
              nn(ce);
            }
          }
          function he(e) {
            se.unshift(e);
          }
          function ye(e) {
            ue.unshift(e);
          }
          function Ce(e) {
            ce.unshift(e);
          }
          (z(
            Math.imul,
            "This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
          ),
            z(
              Math.fround,
              "This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
            ),
            z(
              Math.clz32,
              "This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
            ),
            z(
              Math.trunc,
              "This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
            ));
          var be = 0,
            ve = null,
            Se = null,
            Re = {};
          function Le(e) {
            for (var t = e; ; ) {
              if (!Re[e]) return e;
              e = t + Math.random();
            }
          }
          function Ee(e) {
            (be++,
              C.monitorRunDependencies && C.monitorRunDependencies(be),
              e
                ? (z(!Re[e]),
                  (Re[e] = 1),
                  ve === null &&
                    typeof setInterval != "undefined" &&
                    (ve = setInterval(function () {
                      if (H) {
                        (clearInterval(ve), (ve = null));
                        return;
                      }
                      var e = !1;
                      for (var t in Re)
                        (e ||
                          ((e = !0), O("still waiting on run dependencies:")),
                          O("dependency: " + t));
                      e && O("(end of list)");
                    }, 1e4)))
                : O("warning: run dependency added without ID"));
          }
          function ke(e) {
            if (
              (be--,
              C.monitorRunDependencies && C.monitorRunDependencies(be),
              e
                ? (z(Re[e]), delete Re[e])
                : O("warning: run dependency removed without ID"),
              be == 0 && (ve !== null && (clearInterval(ve), (ve = null)), Se))
            ) {
              var t = Se;
              ((Se = null), t());
            }
          }
          function Ie(e) {
            (C.onAbort && C.onAbort(e),
              (e = "Aborted(" + e + ")"),
              O(e),
              (H = !0),
              (G = 1),
              de && Hi());
            var t = new WebAssembly.RuntimeError(e);
            throw (v(t), t);
          }
          var Te = "data:application/octet-stream;base64,";
          function De(e) {
            return e.startsWith(Te);
          }
          function xe(e) {
            return e.startsWith("file://");
          }
          function $e(e) {
            return function () {
              z(
                de,
                "native function `" +
                  e +
                  "` called before runtime initialization",
              );
              var t = U[e];
              return (
                z(t, "exported native function `" + e + "` not found"),
                t.apply(null, arguments)
              );
            };
          }
          var Pe = d;
          function Ne(e) {
            if (e == Pe && B) return new Uint8Array(B);
            if (w) return w(e);
            throw "both async and sync fetching of the wasm failed";
          }
          function Me(e) {
            return !B && (k || I) && typeof fetch == "function"
              ? fetch(e, { credentials: "same-origin" })
                  .then(function (t) {
                    if (!t.ok)
                      throw "failed to load wasm binary file at '" + e + "'";
                    return t.arrayBuffer();
                  })
                  .catch(function () {
                    return Ne(e);
                  })
              : (s || (s = n("Promise"))).resolve().then(function () {
                  return Ne(e);
                });
          }
          function we(e, t, n) {
            return Me(e)
              .then(function (e) {
                return WebAssembly.instantiate(e, t);
              })
              .then(function (e) {
                return e;
              })
              .then(n, function (e) {
                (O("failed to asynchronously prepare wasm: " + e),
                  xe(Pe) &&
                    O(
                      "warning: Loading from a file URI (" +
                        Pe +
                        ") is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing",
                    ),
                  Ie(e));
              });
          }
          function Ae(e, t, n, r) {
            return !e &&
              typeof WebAssembly.instantiateStreaming == "function" &&
              !De(t) &&
              typeof fetch == "function"
              ? fetch(t, { credentials: "same-origin" }).then(function (e) {
                  var o = WebAssembly.instantiateStreaming(e, n);
                  return o.then(r, function (e) {
                    return (
                      O("wasm streaming compile failed: " + e),
                      O("falling back to ArrayBuffer instantiation"),
                      we(t, n, r)
                    );
                  });
                })
              : we(t, n, r);
          }
          function Fe() {
            var e = { env: pi, wasi_snapshot_preview1: pi };
            function t(e, t) {
              var n = e.exports;
              return (
                (U = n),
                _n(U._emscripten_tls_init),
                (ae = U.__indirect_function_table),
                z(ae, "table not found in wasm exports"),
                ye(U.__wasm_call_ctors),
                (V = t),
                ke("wasm-instantiate"),
                o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                  o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_FETCH_END,
                ),
                n
              );
            }
            (o("WAWebVoipQplHelpers").voipInitQplAddPoint(
              o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_FETCH_START,
            ),
              Ee("wasm-instantiate"));
            var n = C;
            function r(e) {
              (z(
                C === n,
                "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?",
              ),
                (n = null),
                t(e.instance, e.module));
            }
            if (C.instantiateWasm)
              try {
                return C.instantiateWasm(e, t);
              } catch (e) {
                (O("Module.instantiateWasm callback failed with error: " + e),
                  v(e));
              }
            return (Ae(B, Pe, e, r).catch(v), {});
          }
          function Oe(e, t, n) {
            (n === void 0 && (n = !0),
              Object.getOwnPropertyDescriptor(C, e) ||
                Object.defineProperty(C, e, {
                  configurable: !0,
                  get: function () {
                    var r = n
                      ? " (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)"
                      : "";
                    Ie(
                      "`Module." + e + "` has been replaced by `" + t + "`" + r,
                    );
                  },
                }));
          }
          function Be(e) {
            Object.getOwnPropertyDescriptor(C, e) &&
              Ie(
                "`Module." +
                  e +
                  "` was supplied but `" +
                  e +
                  "` not included in INCOMING_MODULE_JS_API",
              );
          }
          function We(e) {
            return (
              e === "FS_createPath" ||
              e === "FS_createDataFile" ||
              e === "FS_createPreloadedFile" ||
              e === "FS_unlink" ||
              e === "addRunDependency" ||
              e === "FS_createLazyFile" ||
              e === "FS_createDevice" ||
              e === "removeRunDependency"
            );
          }
          function qe(e, t) {
            typeof globalThis != "undefined" &&
              Object.defineProperty(globalThis, e, {
                configurable: !0,
                get: function () {
                  fn("`" + e + "` is not longer defined by emscripten. " + t);
                },
              });
          }
          qe("buffer", "Please use HEAP8.buffer or wasmMemory.buffer");
          function Ue(e) {
            (typeof globalThis != "undefined" &&
              !Object.getOwnPropertyDescriptor(globalThis, e) &&
              Object.defineProperty(globalThis, e, {
                configurable: !0,
                get: function () {
                  var t =
                      "`" +
                      e +
                      "` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line",
                    n = e;
                  (n.startsWith("_") || (n = "$" + e),
                    (t +=
                      " (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='" + n + "')"),
                    We(e) &&
                      (t +=
                        ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                    fn(t));
                },
              }),
              Ve(e));
          }
          function Ve(e) {
            Object.getOwnPropertyDescriptor(C, e) ||
              Object.defineProperty(C, e, {
                configurable: !0,
                get: function () {
                  var t =
                    "'" +
                    e +
                    "' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)";
                  (We(e) &&
                    (t +=
                      ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                    Ie(t));
                },
              });
          }
          function He(e) {
            console.warn.apply(console, arguments);
          }
          var Ge = {
            1537702: function (t, n) {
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
            1537989: function () {
              return Date.now();
            },
            1538012: function () {
              typeof jt != "undefined" &&
                jt.syncfs &&
                jt.syncfs(!1, function (e) {});
            },
          };
          function ze(e, t) {
            var n = t ? Kt(t) : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onCallEvent({
              eventType: e,
              userData: "",
              eventDataJson: n,
            });
          }
          function je(e) {
            if (e && !self.__mlAbortPatched) {
              self.__mlAbortPatched = !0;
              var t = Ie;
              Ie = function (n) {
                if (self.__inMLInference && C._wasm_throw_ml_abort) {
                  (C.onAbort && C.onAbort(n), (n = "Aborted(" + n + ")"), O(n));
                  var e = Tt(n) + 1,
                    r = Ki(),
                    o = Xi(e);
                  (Tn(n, o, e), C._wasm_throw_ml_abort(o), Qi(r));
                  return;
                }
                t(n);
              };
            }
            self.__inMLInference = e;
          }
          function Ke(e, t) {
            if (!e || t <= 0) return 0;
            var n =
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getPersistentDirectoryPath();
            if (n) {
              var r = Tt(n) + 1;
              return (Tn(n, e, t), r);
            }
            return 0;
          }
          function Qe(e) {
            var t = e ? Kt(e) : null,
              n =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBweModelPath({
                  versionName: t,
                });
            if (n) {
              var r = Tt(n) + 1,
                o = yi(r);
              return (Tn(n, o, r), o);
            }
            return null;
          }
          function Xe(e, t) {
            var n = t ? Kt(t) : null,
              r =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getMLModelPathForType(
                  { modelType: e, versionName: n },
                );
            if (r) {
              var o = Tt(r) + 1,
                a = yi(o);
              return (Tn(r, a, o), a);
            }
            return null;
          }
          function Ye(e, t) {
            if (t == null) {
              var n = new Error("get_random_bytes_js: rawBytesPtr is null");
              throw (n.stack, n);
            }
            var r = new Uint8Array(e),
              o = self.crypto.getRandomValues(r);
            ri(o, t);
          }
          function Je(e) {
            var t = Kt(e);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.isParticipantKnownContact(
              { jid: t },
            );
          }
          function Ze(e, t, n, r, o, a, i, l, s, u) {
            if (
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks ||
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks
                .onVideoFrameWasmToJs
            )
              return 1;
            var c = m(),
              d = new Uint8Array(n);
            d.set(c.subarray(t, t + n));
            var p = Kt(e);
            return (
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onVideoFrameWasmToJs(
                {
                  userJid: p,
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
          function et(e, t, n, r) {
            var o = m(),
              a = new Uint8Array(r);
            a.set(o.subarray(n, n + r));
            var i = Kt(t),
              l = Kt(e);
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onSignalingXmpp({
              peerJid: l,
              callId: i,
              xmlPayload: a,
            });
          }
          function tt(e, t) {
            var n = t ? Kt(t).trim() : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
              level: e,
              message: n,
            });
          }
          function nt(e, t, n, r, o) {
            var a = m(),
              i = a.length;
            if (e < 0 || e >= i || t < 0 || e + t > i) return -1;
            var l = a.subarray(e, e + t);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.sendDataToRelay(
              { data: l, len: t, ip: Kt(n), port: r, copyBeforePost: o !== 0 },
            );
          }
          function rt(e, t, n, r, o, a) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initCaptureDriverJS({
              sample_rate: e,
              channels: t,
              bits_per_sample: n,
              frames_per_chunk: r,
              device_type: o,
              auto_gain_control: !!a,
            });
          }
          function ot(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startCaptureJS({
              device_type: e,
            });
          }
          function at(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopCaptureJS({
              device_type: e,
            });
          }
          function it(e, t, n, r) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initPlaybackDriverJS(
              {
                sample_rate: e,
                channels: t,
                bits_per_sample: n,
                frames_per_chunk: r,
              },
            );
          }
          function lt() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startPlaybackJS();
          }
          function st() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopPlaybackJS();
          }
          function ut() {
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBrowserAudioProcessingStatus();
          }
          function ct(e, t, n) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startDesktopCaptureJS(
              { width: e, height: t, max_fps: n },
            );
          }
          function dt() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopDesktopCaptureJS();
          }
          function mt(e, t, n, r, o) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startVideoCaptureJS({
              camera_id: Kt(e),
              width: t,
              height: n,
              max_fps: r,
              isAVUpgrade: !!o,
            });
          }
          function pt() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopVideoCaptureJS();
          }
          function _t(e) {
            ((this.name = "ExitStatus"),
              (this.message = "Program terminated with exit(" + e + ")"),
              (this.status = e));
          }
          var ft = function (t) {
            (t.terminate(),
              t.removeAllMessageListeners("cmd"),
              t.addMessageListener("cmd", function (e) {
                var n = e.cmd;
                O(
                  'received "' +
                    n +
                    '" command from terminated worker: ' +
                    t.workerID,
                );
              }));
          };
          function gt(e) {
            (z(
              !x,
              "Internal Error! killThread() can only ever be called from main application thread!",
            ),
              z(e, "Internal Error! Null pthread_ptr in killThread!"));
            var t = tn.pthreads[e];
            (delete tn.pthreads[e],
              ft(t),
              qi(e),
              tn.runningWorkers.splice(tn.runningWorkers.indexOf(t), 1),
              (t.pthread_ptr = 0));
          }
          function ht(e) {
            (z(
              !x,
              "Internal Error! cancelThread() can only ever be called from main application thread!",
            ),
              z(e, "Internal Error! Null pthread_ptr in cancelThread!"));
            var t = tn.pthreads[e];
            t.postMessage({ cmd: "cancel", type: "cmd" });
          }
          function yt(e) {
            (z(
              !x,
              "Internal Error! cleanupThread() can only ever be called from main application thread!",
            ),
              z(e, "Internal Error! Null pthread_ptr in cleanupThread!"));
            var t = tn.pthreads[e];
            (z(t), tn.returnWorkerToPool(t));
          }
          var Ct = function (t, n) {
            return (m().fill(0, t, t + n), t);
          };
          function bt(e) {
            (z(
              !x,
              "Internal Error! spawnThread() can only ever be called from main application thread!",
            ),
              z(e.pthread_ptr, "Internal error, no pthread ptr!"));
            var t = tn.getNewWorker();
            if (!t) return 6;
            (z(!t.pthread_ptr, "Internal error!"),
              tn.runningWorkers.push(t),
              (tn.pthreads[e.pthread_ptr] = t),
              (t.pthread_ptr = e.pthread_ptr));
            var n = {
              cmd: "run",
              start_routine: e.startRoutine,
              arg: e.arg,
              pthread_ptr: e.pthread_ptr,
            };
            return (
              t.postMessage(
                babelHelpers.extends({}, n, { type: "cmd" }),
                e.transferList,
              ),
              0
            );
          }
          var vt = {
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
                var e = vt.isAbs(t),
                  n = t.substr(-1) === "/";
                return (
                  (t = vt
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
                var e = vt.splitPath(t),
                  n = e[0],
                  r = e[1];
                return !n && !r
                  ? "."
                  : (r && (r = r.substr(0, r.length - 1)), n + r);
              },
              basename: function (t) {
                if (t === "/") return "/";
                ((t = vt.normalize(t)), (t = t.replace(/\/$/, "")));
                var e = t.lastIndexOf("/");
                return e === -1 ? t : t.substr(e + 1);
              },
              join: function () {
                var e = Array.prototype.slice.call(arguments);
                return vt.normalize(e.join("/"));
              },
              join2: function (t, n) {
                return vt.normalize(t + "/" + n);
              },
            },
            St = function () {
              if (
                typeof crypto == "object" &&
                typeof crypto.getRandomValues == "function"
              )
                return function (e) {
                  return (
                    e.set(crypto.getRandomValues(new Uint8Array(e.byteLength))),
                    e
                  );
                };
              Ie(
                "no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };",
              );
            },
            Rt = function (t) {
              return (Rt = St())(t);
            },
            Lt = {
              resolve: function () {
                for (
                  var e = "", t = !1, n = arguments.length - 1;
                  n >= -1 && !t;
                  n--
                ) {
                  var r = n >= 0 ? arguments[n] : jt.cwd();
                  if (typeof r != "string")
                    throw new TypeError(
                      "Arguments to path.resolve must be strings",
                    );
                  if (!r) return "";
                  ((e = r + "/" + e), (t = vt.isAbs(r)));
                }
                return (
                  (e = vt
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
                ((t = Lt.resolve(t).substr(1)), (n = Lt.resolve(n).substr(1)));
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
            Et =
              typeof TextDecoder != "undefined"
                ? new TextDecoder("utf8")
                : void 0,
            kt = function (t, n, r) {
              for (var e = n + r, o = n; t[o] && !(o >= e); ) ++o;
              if (o - n > 16 && t.buffer && Et)
                return Et.decode(
                  t.buffer instanceof SharedArrayBuffer
                    ? t.slice(n, o)
                    : t.subarray(n, o),
                );
              for (var a = ""; n < o; ) {
                var i = t[n++];
                if (!(i & 128)) {
                  a += String.fromCharCode(i);
                  continue;
                }
                var l = t[n++] & 63;
                if ((i & 224) == 192) {
                  a += String.fromCharCode(((i & 31) << 6) | l);
                  continue;
                }
                var s = t[n++] & 63;
                if (
                  ((i & 240) == 224
                    ? (i = ((i & 15) << 12) | (l << 6) | s)
                    : ((i & 248) != 240 &&
                        fn(
                          "Invalid UTF-8 leading byte " +
                            Zt(i) +
                            " encountered when deserializing a UTF-8 string in wasm memory to a JS string!",
                        ),
                      (i =
                        ((i & 7) << 18) |
                        (l << 12) |
                        (s << 6) |
                        (t[n++] & 63))),
                  i < 65536)
                )
                  a += String.fromCharCode(i);
                else {
                  var u = i - 65536;
                  a += String.fromCharCode(
                    55296 | (u >> 10),
                    56320 | (u & 1023),
                  );
                }
              }
              return a;
            },
            It = [],
            Tt = function (t) {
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
            Dt = function (t, n, r, o) {
              if ((z(typeof t == "string"), !(o > 0))) return 0;
              for (var e = r, a = r + o - 1, i = 0; i < t.length; ++i) {
                var l = t.charCodeAt(i);
                if (l >= 55296 && l <= 57343) {
                  var s = t.charCodeAt(++i);
                  l = (65536 + ((l & 1023) << 10)) | (s & 1023);
                }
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
                    fn(
                      "Invalid Unicode code point " +
                        Zt(l) +
                        " encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).",
                    ),
                    (n[r++] = 240 | (l >> 18)),
                    (n[r++] = 128 | ((l >> 12) & 63)),
                    (n[r++] = 128 | ((l >> 6) & 63)),
                    (n[r++] = 128 | (l & 63)));
                }
              }
              return ((n[r] = 0), r - e);
            };
          function xt(e, t, n) {
            var r = n > 0 ? n : Tt(e) + 1,
              o = new Array(r),
              a = Dt(e, o, 0, o.length);
            return (t && (o.length = a), o);
          }
          var $t = function () {
              if (!It.length) {
                var e = null;
                if (
                  (typeof window != "undefined" &&
                  typeof window.prompt == "function"
                    ? ((e = window.prompt("Input: ")),
                      e !== null && (e += "\n"))
                    : typeof readline == "function" &&
                      ((e = readline()), e !== null && (e += "\n")),
                  !e)
                )
                  return null;
                It = xt(e, !0);
              }
              return It.shift();
            },
            Pt = {
              ttys: [],
              init: function () {},
              shutdown: function () {},
              register: function (t, n) {
                ((Pt.ttys[t] = { input: [], output: [], ops: n }),
                  jt.registerDevice(t, Pt.stream_ops));
              },
              stream_ops: {
                open: function (t) {
                  var e = Pt.ttys[t.node.rdev];
                  if (!e) throw new jt.ErrnoError(43);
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
                    throw new jt.ErrnoError(60);
                  for (var e = 0, i = 0; i < o; i++) {
                    var l;
                    try {
                      l = t.tty.ops.get_char(t.tty);
                    } catch (e) {
                      throw new jt.ErrnoError(29);
                    }
                    if (l === void 0 && e === 0) throw new jt.ErrnoError(6);
                    if (l == null) break;
                    (e++, (n[r + i] = l));
                  }
                  return (e && (t.node.timestamp = Date.now()), e);
                },
                write: function (t, n, r, o, a) {
                  if (!t.tty || !t.tty.ops.put_char)
                    throw new jt.ErrnoError(60);
                  try {
                    for (var e = 0; e < o; e++)
                      t.tty.ops.put_char(t.tty, n[r + e]);
                  } catch (e) {
                    throw new jt.ErrnoError(29);
                  }
                  return (o && (t.node.timestamp = Date.now()), e);
                },
              },
              default_tty_ops: {
                get_char: function (t) {
                  return $t();
                },
                put_char: function (t, n) {
                  n === null || n === 10
                    ? (F(kt(t.output, 0)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  t.output &&
                    t.output.length > 0 &&
                    (F(kt(t.output, 0)), (t.output = []));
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
                    ? (O(kt(t.output, 0)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  t.output &&
                    t.output.length > 0 &&
                    (O(kt(t.output, 0)), (t.output = []));
                },
              },
            },
            Nt = function (t, n) {
              return (
                z(n, "alignment argument is required"),
                Math.ceil(t / n) * n
              );
            },
            Mt = function (t) {
              t = Nt(t, 65536);
              var e = xi(65536, t);
              return e ? Ct(e, t) : 0;
            },
            wt = {
              ops_table: null,
              mount: function (t) {
                return wt.createNode(null, "/", 16895, 0);
              },
              createNode: function (t, n, r, o) {
                if (jt.isBlkdev(r) || jt.isFIFO(r)) throw new jt.ErrnoError(63);
                wt.ops_table ||
                  (wt.ops_table = {
                    dir: {
                      node: {
                        getattr: wt.node_ops.getattr,
                        setattr: wt.node_ops.setattr,
                        lookup: wt.node_ops.lookup,
                        mknod: wt.node_ops.mknod,
                        rename: wt.node_ops.rename,
                        unlink: wt.node_ops.unlink,
                        rmdir: wt.node_ops.rmdir,
                        readdir: wt.node_ops.readdir,
                        symlink: wt.node_ops.symlink,
                      },
                      stream: { llseek: wt.stream_ops.llseek },
                    },
                    file: {
                      node: {
                        getattr: wt.node_ops.getattr,
                        setattr: wt.node_ops.setattr,
                      },
                      stream: {
                        llseek: wt.stream_ops.llseek,
                        read: wt.stream_ops.read,
                        write: wt.stream_ops.write,
                        allocate: wt.stream_ops.allocate,
                        mmap: wt.stream_ops.mmap,
                        msync: wt.stream_ops.msync,
                      },
                    },
                    link: {
                      node: {
                        getattr: wt.node_ops.getattr,
                        setattr: wt.node_ops.setattr,
                        readlink: wt.node_ops.readlink,
                      },
                      stream: {},
                    },
                    chrdev: {
                      node: {
                        getattr: wt.node_ops.getattr,
                        setattr: wt.node_ops.setattr,
                      },
                      stream: jt.chrdev_stream_ops,
                    },
                  });
                var e = jt.createNode(t, n, r, o);
                return (
                  jt.isDir(e.mode)
                    ? ((e.node_ops = wt.ops_table.dir.node),
                      (e.stream_ops = wt.ops_table.dir.stream),
                      (e.contents = {}))
                    : jt.isFile(e.mode)
                      ? ((e.node_ops = wt.ops_table.file.node),
                        (e.stream_ops = wt.ops_table.file.stream),
                        (e.usedBytes = 0),
                        (e.contents = null))
                      : jt.isLink(e.mode)
                        ? ((e.node_ops = wt.ops_table.link.node),
                          (e.stream_ops = wt.ops_table.link.stream))
                        : jt.isChrdev(e.mode) &&
                          ((e.node_ops = wt.ops_table.chrdev.node),
                          (e.stream_ops = wt.ops_table.chrdev.stream)),
                  (e.timestamp = Date.now()),
                  t && ((t.contents[n] = e), (t.timestamp = e.timestamp)),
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
                    (e.dev = jt.isChrdev(t.mode) ? t.id : 1),
                    (e.ino = t.id),
                    (e.mode = t.mode),
                    (e.nlink = 1),
                    (e.uid = 0),
                    (e.gid = 0),
                    (e.rdev = t.rdev),
                    jt.isDir(t.mode)
                      ? (e.size = 4096)
                      : jt.isFile(t.mode)
                        ? (e.size = t.usedBytes)
                        : jt.isLink(t.mode)
                          ? (e.size = t.link.length)
                          : (e.size = 0),
                    (e.atime = new Date(t.timestamp)),
                    (e.mtime = new Date(t.timestamp)),
                    (e.ctime = new Date(t.timestamp)),
                    (e.blksize = 4096),
                    (e.blocks = Math.ceil(e.size / e.blksize)),
                    e
                  );
                },
                setattr: function (t, n) {
                  (n.mode !== void 0 && (t.mode = n.mode),
                    n.timestamp !== void 0 && (t.timestamp = n.timestamp),
                    n.size !== void 0 && wt.resizeFileStorage(t, n.size));
                },
                lookup: function (t, n) {
                  throw jt.genericErrors[44];
                },
                mknod: function (t, n, r, o) {
                  return wt.createNode(t, n, r, o);
                },
                rename: function (t, n, r) {
                  if (jt.isDir(t.mode)) {
                    var e;
                    try {
                      e = jt.lookupNode(n, r);
                    } catch (e) {}
                    if (e)
                      for (var o in e.contents) throw new jt.ErrnoError(55);
                  }
                  (delete t.parent.contents[t.name],
                    (t.parent.timestamp = Date.now()),
                    (t.name = r),
                    (n.contents[r] = t),
                    (n.timestamp = t.parent.timestamp),
                    (t.parent = n));
                },
                unlink: function (t, n) {
                  (delete t.contents[n], (t.timestamp = Date.now()));
                },
                rmdir: function (t, n) {
                  var e = jt.lookupNode(t, n);
                  for (var r in e.contents) throw new jt.ErrnoError(55);
                  (delete t.contents[n], (t.timestamp = Date.now()));
                },
                readdir: function (t) {
                  var e = [".", ".."];
                  for (var n in t.contents)
                    Object.prototype.hasOwnProperty.call(t.contents, n) &&
                      e.push(n);
                  return e;
                },
                symlink: function (t, n, r) {
                  var e = wt.createNode(t, n, 41471, 0);
                  return ((e.link = r), e);
                },
                readlink: function (t) {
                  if (!jt.isLink(t.mode)) throw new jt.ErrnoError(28);
                  return t.link;
                },
              },
              stream_ops: {
                read: function (t, n, r, o, a) {
                  var e = t.node.contents;
                  if (a >= t.node.usedBytes) return 0;
                  var i = Math.min(t.node.usedBytes - a, o);
                  if ((z(i >= 0), i > 8 && e.subarray))
                    n.set(e.subarray(a, a + i), r);
                  else for (var l = 0; l < i; l++) n[r + l] = e[a + l];
                  return i;
                },
                write: function (t, n, r, o, a, i) {
                  if (
                    (z(!(n instanceof ArrayBuffer)),
                    n.buffer === l().buffer && (i = !1),
                    !o)
                  )
                    return 0;
                  var e = t.node;
                  if (
                    ((e.timestamp = Date.now()),
                    n.subarray && (!e.contents || e.contents.subarray))
                  ) {
                    if (i)
                      return (
                        z(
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
                    (wt.expandFileStorage(e, a + o),
                    e.contents.subarray && n.subarray)
                  )
                    e.contents.set(n.subarray(r, r + o), a);
                  else for (var s = 0; s < o; s++) e.contents[a + s] = n[r + s];
                  return ((e.usedBytes = Math.max(e.usedBytes, a + o)), o);
                },
                llseek: function (t, n, r) {
                  var e = n;
                  if (
                    (r === 1
                      ? (e += t.position)
                      : r === 2 &&
                        jt.isFile(t.node.mode) &&
                        (e += t.node.usedBytes),
                    e < 0)
                  )
                    throw new jt.ErrnoError(28);
                  return e;
                },
                allocate: function (t, n, r) {
                  (wt.expandFileStorage(t.node, n + r),
                    (t.node.usedBytes = Math.max(t.node.usedBytes, n + r)));
                },
                mmap: function (t, n, r, o, a) {
                  if (!jt.isFile(t.node.mode)) throw new jt.ErrnoError(43);
                  var e,
                    i,
                    s = t.node.contents;
                  if (!(a & 2) && s.buffer === l().buffer)
                    ((i = !1), (e = s.byteOffset));
                  else {
                    if (
                      ((r > 0 || r + n < s.length) &&
                        (s.subarray
                          ? (s = s.subarray(r, r + n))
                          : (s = Array.prototype.slice.call(s, r, r + n))),
                      (i = !0),
                      (e = Mt(n)),
                      !e)
                    )
                      throw new jt.ErrnoError(48);
                    l().set(s, e);
                  }
                  return { ptr: e, allocated: i };
                },
                msync: function (t, n, r, o, a) {
                  return (wt.stream_ops.write(t, n, 0, o, r, !1), 0);
                },
              },
            },
            At = function (t, n, r, o) {
              var e = o ? "" : Le("al " + t);
              (M(
                t,
                function (r) {
                  (z(
                    r,
                    'Loading data file "' + t + '" failed (no arrayBuffer).',
                  ),
                    n(new Uint8Array(r)),
                    e && ke(e));
                },
                function (e) {
                  if (r) r();
                  else throw 'Loading data file "' + t + '" failed.';
                },
              ),
                e && Ee(e));
            },
            Ft = C.preloadPlugins || [];
          function Ot(e, t, n, r) {
            typeof ga != "undefined" && ga.init();
            var o = !1;
            return (
              Ft.forEach(function (a) {
                o || (a.canHandle(t) && (a.handle(e, t, n, r), (o = !0)));
              }),
              o
            );
          }
          function Bt(e, t, n, r, o, a, i, l, s, u) {
            var c = t ? Lt.resolve(vt.join2(e, t)) : e,
              d = Le("cp " + c);
            function m(n) {
              function m(n) {
                (u && u(),
                  l || jt.createDataFile(e, t, n, r, o, s),
                  a && a(),
                  ke(d));
              }
              Ot(n, c, m, function () {
                (i && i(), ke(d));
              }) || m(n);
            }
            (Ee(d),
              typeof n == "string"
                ? At(
                    n,
                    function (e) {
                      return m(e);
                    },
                    i,
                  )
                : m(n));
          }
          function Wt(e) {
            var t = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 },
              n = t[e];
            if (typeof n == "undefined")
              throw new Error("Unknown file open mode: " + e);
            return n;
          }
          function qt(e, t) {
            var n = 0;
            return (e && (n |= 365), t && (n |= 146), n);
          }
          var Ut = {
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
                if (typeof indexedDB != "undefined") return indexedDB;
                var e = null;
                return (
                  typeof window == "object" &&
                    (e =
                      window.indexedDB ||
                      window.mozIndexedDB ||
                      window.webkitIndexedDB ||
                      window.msIndexedDB),
                  z(e, "IDBFS used, but indexedDB not supported"),
                  e
                );
              }),
              DB_VERSION: 21,
              DB_STORE_NAME: "FILE_DATA",
              mount: function (t) {
                return wt.mount.apply(null, arguments);
              },
              syncfs: function (t, n, r) {
                Ut.getLocalSet(t, function (e, o) {
                  if (e) return r(e);
                  Ut.getRemoteSet(t, function (e, t) {
                    if (e) return r(e);
                    var a = n ? t : o,
                      i = n ? o : t;
                    Ut.reconcile(a, i, r);
                  });
                });
              },
              quit: function () {
                (Object.values(Ut.dbs).forEach(function (e) {
                  return e.close();
                }),
                  (Ut.dbs = {}));
              },
              getDB: function (t, n) {
                var e = Ut.dbs[t];
                if (e) return n(null, e);
                var r;
                try {
                  r = Ut.indexedDB().open(t, Ut.DB_VERSION);
                } catch (e) {
                  return n(e);
                }
                if (!r) return n("Unable to connect to IndexedDB");
                ((r.onupgradeneeded = function (e) {
                  var t = e.target.result,
                    n = e.target.transaction,
                    r;
                  (t.objectStoreNames.contains(Ut.DB_STORE_NAME)
                    ? (r = n.objectStore(Ut.DB_STORE_NAME))
                    : (r = t.createObjectStore(Ut.DB_STORE_NAME)),
                    r.indexNames.contains("timestamp") ||
                      r.createIndex("timestamp", "timestamp", { unique: !1 }));
                }),
                  (r.onsuccess = function () {
                    ((e = r.result), (Ut.dbs[t] = e), n(null, e));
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
                    return vt.join2(e, t);
                  };
                }
                for (
                  var a = jt
                    .readdir(t.mountpoint)
                    .filter(r)
                    .map(o(t.mountpoint));
                  a.length;
                ) {
                  var i = a.pop(),
                    l;
                  try {
                    l = jt.stat(i);
                  } catch (e) {
                    return n(e);
                  }
                  (jt.isDir(l.mode) &&
                    a.push.apply(a, jt.readdir(i).filter(r).map(o(i))),
                    (e[i] = { timestamp: l.mtime }));
                }
                return n(null, { type: "local", entries: e });
              },
              getRemoteSet: function (t, n) {
                var e = {};
                Ut.getDB(t.mountpoint, function (t, r) {
                  if (t) return n(t);
                  try {
                    var o = r.transaction([Ut.DB_STORE_NAME], "readonly");
                    o.onerror = function (e) {
                      (n(e.target.error), e.preventDefault());
                    };
                    var a = o.objectStore(Ut.DB_STORE_NAME),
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
                  var o = jt.lookupPath(t);
                  ((r = o.node), (e = jt.stat(t)));
                } catch (e) {
                  return n(e);
                }
                return jt.isDir(e.mode)
                  ? n(null, { timestamp: e.mtime, mode: e.mode })
                  : jt.isFile(e.mode)
                    ? ((r.contents = wt.getFileDataAsTypedArray(r)),
                      n(null, {
                        timestamp: e.mtime,
                        mode: e.mode,
                        contents: r.contents,
                      }))
                    : n(new Error("node type not supported"));
              },
              storeLocalEntry: function (t, n, r) {
                try {
                  if (jt.isDir(n.mode)) jt.mkdirTree(t, n.mode);
                  else if (jt.isFile(n.mode))
                    jt.writeFile(t, n.contents, { canOwn: !0 });
                  else return r(new Error("node type not supported"));
                  (jt.chmod(t, n.mode), jt.utime(t, n.timestamp, n.timestamp));
                } catch (e) {
                  return r(e);
                }
                r(null);
              },
              removeLocalEntry: function (t, n) {
                try {
                  var e = jt.stat(t);
                  jt.isDir(e.mode)
                    ? jt.rmdir(t)
                    : jt.isFile(e.mode) && jt.unlink(t);
                } catch (e) {
                  return n(e);
                }
                n(null);
              },
              loadRemoteEntry: function (t, n, r) {
                var e = t.get(n);
                ((e.onsuccess = function (e) {
                  r(null, e.target.result);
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
                ((e.onsuccess = function () {
                  o(null);
                }),
                  (e.onerror = function (e) {
                    (o(e.target.error), e.preventDefault());
                  }));
              },
              removeRemoteEntry: function (t, n, r) {
                var e = t.delete(n);
                ((e.onsuccess = function () {
                  r(null);
                }),
                  (e.onerror = function (e) {
                    (r(e.target.error), e.preventDefault());
                  }));
              },
              reconcile: function (t, n, r) {
                var e = 0,
                  o = [];
                Object.keys(t.entries).forEach(function (r) {
                  var a = t.entries[r],
                    i = n.entries[r];
                  (!i || a.timestamp.getTime() != i.timestamp.getTime()) &&
                    (o.push(r), e++);
                });
                var a = [];
                if (
                  (Object.keys(n.entries).forEach(function (n) {
                    t.entries[n] || (a.push(n), e++);
                  }),
                  !e)
                )
                  return r(null);
                var l = !1,
                  s = t.type === "remote" ? t.db : n.db,
                  u = s.transaction([Ut.DB_STORE_NAME], "readwrite"),
                  c = u.objectStore(Ut.DB_STORE_NAME);
                function d(e) {
                  if (e && !l) return ((l = !0), r(e));
                }
                ((u.onerror = function (e) {
                  (d(i.error), e.preventDefault());
                }),
                  (u.oncomplete = function (e) {
                    l || r(null);
                  }),
                  o.sort().forEach(function (e) {
                    n.type === "local"
                      ? Ut.loadRemoteEntry(c, e, function (t, n) {
                          if (t) return d(t);
                          Ut.storeLocalEntry(e, n, d);
                        })
                      : Ut.loadLocalEntry(e, function (t, n) {
                          if (t) return d(t);
                          Ut.storeRemoteEntry(c, e, n, d);
                        });
                  }),
                  a
                    .sort()
                    .reverse()
                    .forEach(function (e) {
                      n.type === "local"
                        ? Ut.removeLocalEntry(e, d)
                        : Ut.removeRemoteEntry(c, e, d);
                    }));
              },
            },
            Vt = {
              0: "Success",
              1: "Arg list too long",
              2: "Permission denied",
              3: "Address already in use",
              4: "Address not available",
              5: "Address family not supported by protocol family",
              6: "No more processes",
              7: "Socket already connected",
              8: "Bad file number",
              9: "Trying to read unreadable message",
              10: "Mount device busy",
              11: "Operation canceled",
              12: "No children",
              13: "Connection aborted",
              14: "Connection refused",
              15: "Connection reset by peer",
              16: "File locking deadlock error",
              17: "Destination address required",
              18: "Math arg out of domain of func",
              19: "Quota exceeded",
              20: "File exists",
              21: "Bad address",
              22: "File too large",
              23: "Host is unreachable",
              24: "Identifier removed",
              25: "Illegal byte sequence",
              26: "Connection already in progress",
              27: "Interrupted system call",
              28: "Invalid argument",
              29: "I/O error",
              30: "Socket is already connected",
              31: "Is a directory",
              32: "Too many symbolic links",
              33: "Too many open files",
              34: "Too many links",
              35: "Message too long",
              36: "Multihop attempted",
              37: "File or path name too long",
              38: "Network interface is not configured",
              39: "Connection reset by network",
              40: "Network is unreachable",
              41: "Too many open files in system",
              42: "No buffer space available",
              43: "No such device",
              44: "No such file or directory",
              45: "Exec format error",
              46: "No record locks available",
              47: "The link has been severed",
              48: "Not enough core",
              49: "No message of desired type",
              50: "Protocol not available",
              51: "No space left on device",
              52: "Function not implemented",
              53: "Socket is not connected",
              54: "Not a directory",
              55: "Directory not empty",
              56: "State not recoverable",
              57: "Socket operation on non-socket",
              59: "Not a typewriter",
              60: "No such device or address",
              61: "Value too large for defined data type",
              62: "Previous owner died",
              63: "Not super-user",
              64: "Broken pipe",
              65: "Protocol error",
              66: "Unknown protocol",
              67: "Protocol wrong type for socket",
              68: "Math result not representable",
              69: "Read only file system",
              70: "Illegal seek",
              71: "No such process",
              72: "Stale file handle",
              73: "Connection timed out",
              74: "Text file busy",
              75: "Cross-device link",
              100: "Device not a stream",
              101: "Bad font file fmt",
              102: "Invalid slot",
              103: "Invalid request code",
              104: "No anode",
              105: "Block device required",
              106: "Channel number out of range",
              107: "Level 3 halted",
              108: "Level 3 reset",
              109: "Link number out of range",
              110: "Protocol driver not attached",
              111: "No CSI structure available",
              112: "Level 2 halted",
              113: "Invalid exchange",
              114: "Invalid request descriptor",
              115: "Exchange full",
              116: "No data (for no delay io)",
              117: "Timer expired",
              118: "Out of streams resources",
              119: "Machine is not on the network",
              120: "Package not installed",
              121: "The object is remote",
              122: "Advertise error",
              123: "Srmount error",
              124: "Communication error on send",
              125: "Cross mount point (not really error)",
              126: "Given log. name not unique",
              127: "f.d. invalid for this operation",
              128: "Remote address changed",
              129: "Can   access a needed shared lib",
              130: "Accessing a corrupted shared lib",
              131: ".lib section in a.out corrupted",
              132: "Attempting to link in too many libs",
              133: "Attempting to exec a shared library",
              135: "Streams pipe error",
              136: "Too many users",
              137: "Socket type not supported",
              138: "Not supported",
              139: "Protocol family not supported",
              140: "Can't send after socket shutdown",
              141: "Too many references",
              142: "Host is down",
              148: "No medium (in tape drive)",
              156: "Level 2 not synchronized",
            },
            Ht = {};
          function Gt(e) {
            return (
              fn(
                "warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling",
              ),
              e
            );
          }
          function zt(e) {
            var t = /\b_Z[\w\d_]+/g;
            return e.replace(t, function (e) {
              var t = Gt(e);
              return e === t ? e : t + " [" + e + "]";
            });
          }
          var jt = {
              root: null,
              mounts: [],
              devices: {},
              streams: [],
              nextInode: 1,
              nameTable: null,
              currentPath: "/",
              initialized: !1,
              ignorePermissions: !0,
              ErrnoError: null,
              genericErrors: {},
              filesystems: null,
              syncFSRequests: 0,
              lookupPath: function (t, n) {
                if ((n === void 0 && (n = {}), (t = Lt.resolve(t)), !t))
                  return { path: "", node: null };
                var e = { follow_mount: !0, recurse_count: 0 };
                if (((n = Object.assign(e, n)), n.recurse_count > 8))
                  throw new jt.ErrnoError(32);
                for (
                  var r = t.split("/").filter(function (e) {
                      return !!e;
                    }),
                    o = jt.root,
                    a = "/",
                    i = 0;
                  i < r.length;
                  i++
                ) {
                  var l = i === r.length - 1;
                  if (l && n.parent) break;
                  if (
                    ((o = jt.lookupNode(o, r[i])),
                    (a = vt.join2(a, r[i])),
                    jt.isMountpoint(o) &&
                      (!l || (l && n.follow_mount)) &&
                      (o = o.mounted.root),
                    !l || n.follow)
                  )
                    for (var s = 0; jt.isLink(o.mode); ) {
                      var u = jt.readlink(a);
                      a = Lt.resolve(vt.dirname(a), u);
                      var c = jt.lookupPath(a, {
                        recurse_count: n.recurse_count + 1,
                      });
                      if (((o = c.node), s++ > 40)) throw new jt.ErrnoError(32);
                    }
                }
                return { path: a, node: o };
              },
              getPath: function (t) {
                for (var e; ; ) {
                  if (jt.isRoot(t)) {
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
                return ((t + e) >>> 0) % jt.nameTable.length;
              },
              hashAddNode: function (t) {
                var e = jt.hashName(t.parent.id, t.name);
                ((t.name_next = jt.nameTable[e]), (jt.nameTable[e] = t));
              },
              hashRemoveNode: function (t) {
                var e = jt.hashName(t.parent.id, t.name);
                if (jt.nameTable[e] === t) jt.nameTable[e] = t.name_next;
                else
                  for (var n = jt.nameTable[e]; n; ) {
                    if (n.name_next === t) {
                      n.name_next = t.name_next;
                      break;
                    }
                    n = n.name_next;
                  }
              },
              lookupNode: function (t, n) {
                var e = jt.mayLookup(t);
                if (e) throw new jt.ErrnoError(e, t);
                for (
                  var r = jt.hashName(t.id, n), o = jt.nameTable[r];
                  o;
                  o = o.name_next
                ) {
                  var a = o.name;
                  if (o.parent.id === t.id && a === n) return o;
                }
                return jt.lookup(t, n);
              },
              createNode: function (t, n, r, o) {
                z(typeof t == "object");
                var e = new jt.FSNode(t, n, r, o);
                return (jt.hashAddNode(e), e);
              },
              destroyNode: function (t) {
                jt.hashRemoveNode(t);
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
                return jt.ignorePermissions
                  ? 0
                  : (n.includes("r") && !(t.mode & 292)) ||
                      (n.includes("w") && !(t.mode & 146)) ||
                      (n.includes("x") && !(t.mode & 73))
                    ? 2
                    : 0;
              },
              mayLookup: function (t) {
                var e = jt.nodePermissions(t, "x");
                return e || (t.node_ops.lookup ? 0 : 2);
              },
              mayCreate: function (t, n) {
                try {
                  var e = jt.lookupNode(t, n);
                  return 20;
                } catch (e) {}
                return jt.nodePermissions(t, "wx");
              },
              mayDelete: function (t, n, r) {
                var e;
                try {
                  e = jt.lookupNode(t, n);
                } catch (e) {
                  return e.errno;
                }
                var o = jt.nodePermissions(t, "wx");
                if (o) return o;
                if (r) {
                  if (!jt.isDir(e.mode)) return 54;
                  if (jt.isRoot(e) || jt.getPath(e) === jt.cwd()) return 10;
                } else if (jt.isDir(e.mode)) return 31;
                return 0;
              },
              mayOpen: function (t, n) {
                return t
                  ? jt.isLink(t.mode)
                    ? 32
                    : jt.isDir(t.mode) &&
                        (jt.flagsToPermissionString(n) !== "r" || n & 512)
                      ? 31
                      : jt.nodePermissions(t, jt.flagsToPermissionString(n))
                  : 44;
              },
              MAX_OPEN_FDS: 4096,
              nextfd: function () {
                for (var e = 0; e <= jt.MAX_OPEN_FDS; e++)
                  if (!jt.streams[e]) return e;
                throw new jt.ErrnoError(33);
              },
              getStreamChecked: function (t) {
                var e = jt.getStream(t);
                if (!e) throw new jt.ErrnoError(8);
                return e;
              },
              getStream: function (t) {
                return jt.streams[t];
              },
              createStream: function (t, n) {
                return (
                  n === void 0 && (n = -1),
                  jt.FSStream ||
                    ((jt.FSStream = function () {
                      this.shared = {};
                    }),
                    (jt.FSStream.prototype = {}),
                    Object.defineProperties(jt.FSStream.prototype, {
                      object: {
                        get: function () {
                          return this.node;
                        },
                        set: function (t) {
                          this.node = t;
                        },
                      },
                      isRead: {
                        get: function () {
                          return (this.flags & 2097155) !== 1;
                        },
                      },
                      isWrite: {
                        get: function () {
                          return (this.flags & 2097155) !== 0;
                        },
                      },
                      isAppend: {
                        get: function () {
                          return this.flags & 1024;
                        },
                      },
                      flags: {
                        get: function () {
                          return this.shared.flags;
                        },
                        set: function (t) {
                          this.shared.flags = t;
                        },
                      },
                      position: {
                        get: function () {
                          return this.shared.position;
                        },
                        set: function (t) {
                          this.shared.position = t;
                        },
                      },
                    })),
                  (t = Object.assign(new jt.FSStream(), t)),
                  n == -1 && (n = jt.nextfd()),
                  (t.fd = n),
                  (jt.streams[n] = t),
                  t
                );
              },
              closeStream: function (t) {
                jt.streams[t] = null;
              },
              chrdev_stream_ops: {
                open: function (t) {
                  var e = jt.getDevice(t.node.rdev);
                  ((t.stream_ops = e.stream_ops),
                    t.stream_ops.open && t.stream_ops.open(t));
                },
                llseek: function () {
                  throw new jt.ErrnoError(70);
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
                jt.devices[t] = { stream_ops: n };
              },
              getDevice: function (t) {
                return jt.devices[t];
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
                  jt.syncFSRequests++,
                  jt.syncFSRequests > 1 &&
                    O(
                      "warning: " +
                        jt.syncFSRequests +
                        " FS.syncfs operations in flight at once, probably just doing extra work",
                    ));
                var e = jt.getMounts(jt.root.mount),
                  r = 0;
                function o(e) {
                  return (z(jt.syncFSRequests > 0), jt.syncFSRequests--, n(e));
                }
                function a(t) {
                  if (t) return a.errored ? void 0 : ((a.errored = !0), o(t));
                  ++r >= e.length && o(null);
                }
                e.forEach(function (e) {
                  if (!e.type.syncfs) return a(null);
                  e.type.syncfs(e, t, a);
                });
              },
              mount: function (t, n, r) {
                if (typeof t == "string") throw t;
                var e = r === "/",
                  o = !r,
                  a;
                if (e && jt.root) throw new jt.ErrnoError(10);
                if (!e && !o) {
                  var i = jt.lookupPath(r, { follow_mount: !1 });
                  if (((r = i.path), (a = i.node), jt.isMountpoint(a)))
                    throw new jt.ErrnoError(10);
                  if (!jt.isDir(a.mode)) throw new jt.ErrnoError(54);
                }
                var l = { type: t, opts: n, mountpoint: r, mounts: [] },
                  s = t.mount(l);
                return (
                  (s.mount = l),
                  (l.root = s),
                  e
                    ? (jt.root = s)
                    : a && ((a.mounted = l), a.mount && a.mount.mounts.push(l)),
                  s
                );
              },
              unmount: function (t) {
                var e = jt.lookupPath(t, { follow_mount: !1 });
                if (!jt.isMountpoint(e.node)) throw new jt.ErrnoError(28);
                var n = e.node,
                  r = n.mounted,
                  o = jt.getMounts(r);
                (Object.keys(jt.nameTable).forEach(function (e) {
                  for (var t = jt.nameTable[e]; t; ) {
                    var n = t.name_next;
                    (o.includes(t.mount) && jt.destroyNode(t), (t = n));
                  }
                }),
                  (n.mounted = null));
                var a = n.mount.mounts.indexOf(r);
                (z(a !== -1), n.mount.mounts.splice(a, 1));
              },
              lookup: function (t, n) {
                return t.node_ops.lookup(t, n);
              },
              mknod: function (t, n, r) {
                var e = jt.lookupPath(t, { parent: !0 }),
                  o = e.node,
                  a = vt.basename(t);
                if (!a || a === "." || a === "..") throw new jt.ErrnoError(28);
                var i = jt.mayCreate(o, a);
                if (i) throw new jt.ErrnoError(i);
                if (!o.node_ops.mknod) throw new jt.ErrnoError(63);
                return o.node_ops.mknod(o, a, n, r);
              },
              create: function (t, n) {
                return (
                  (n = n !== void 0 ? n : 438),
                  (n &= 4095),
                  (n |= 32768),
                  jt.mknod(t, n, 0)
                );
              },
              mkdir: function (t, n) {
                return (
                  (n = n !== void 0 ? n : 511),
                  (n &= 1023),
                  (n |= 16384),
                  jt.mknod(t, n, 0)
                );
              },
              mkdirTree: function (t, n) {
                for (var e = t.split("/"), r = "", o = 0; o < e.length; ++o)
                  if (e[o]) {
                    r += "/" + e[o];
                    try {
                      jt.mkdir(r, n);
                    } catch (e) {
                      if (e.errno != 20) throw e;
                    }
                  }
              },
              mkdev: function (t, n, r) {
                return (
                  typeof r == "undefined" && ((r = n), (n = 438)),
                  (n |= 8192),
                  jt.mknod(t, n, r)
                );
              },
              symlink: function (t, n) {
                if (!Lt.resolve(t)) throw new jt.ErrnoError(44);
                var e = jt.lookupPath(n, { parent: !0 }),
                  r = e.node;
                if (!r) throw new jt.ErrnoError(44);
                var o = vt.basename(n),
                  a = jt.mayCreate(r, o);
                if (a) throw new jt.ErrnoError(a);
                if (!r.node_ops.symlink) throw new jt.ErrnoError(63);
                return r.node_ops.symlink(r, o, t);
              },
              rename: function (t, n) {
                var e = vt.dirname(t),
                  r = vt.dirname(n),
                  o = vt.basename(t),
                  a = vt.basename(n),
                  i,
                  l,
                  s;
                if (
                  ((i = jt.lookupPath(t, { parent: !0 })),
                  (l = i.node),
                  (i = jt.lookupPath(n, { parent: !0 })),
                  (s = i.node),
                  !l || !s)
                )
                  throw new jt.ErrnoError(44);
                if (l.mount !== s.mount) throw new jt.ErrnoError(75);
                var u = jt.lookupNode(l, o),
                  c = Lt.relative(t, r);
                if (c.charAt(0) !== ".") throw new jt.ErrnoError(28);
                if (((c = Lt.relative(n, e)), c.charAt(0) !== "."))
                  throw new jt.ErrnoError(55);
                var d;
                try {
                  d = jt.lookupNode(s, a);
                } catch (e) {}
                if (u !== d) {
                  var m = jt.isDir(u.mode),
                    p = jt.mayDelete(l, o, m);
                  if (p) throw new jt.ErrnoError(p);
                  if (((p = d ? jt.mayDelete(s, a, m) : jt.mayCreate(s, a)), p))
                    throw new jt.ErrnoError(p);
                  if (!l.node_ops.rename) throw new jt.ErrnoError(63);
                  if (jt.isMountpoint(u) || (d && jt.isMountpoint(d)))
                    throw new jt.ErrnoError(10);
                  if (s !== l && ((p = jt.nodePermissions(l, "w")), p))
                    throw new jt.ErrnoError(p);
                  jt.hashRemoveNode(u);
                  try {
                    l.node_ops.rename(u, s, a);
                  } catch (e) {
                    throw e;
                  } finally {
                    jt.hashAddNode(u);
                  }
                }
              },
              rmdir: function (t) {
                var e = jt.lookupPath(t, { parent: !0 }),
                  n = e.node,
                  r = vt.basename(t),
                  o = jt.lookupNode(n, r),
                  a = jt.mayDelete(n, r, !0);
                if (a) throw new jt.ErrnoError(a);
                if (!n.node_ops.rmdir) throw new jt.ErrnoError(63);
                if (jt.isMountpoint(o)) throw new jt.ErrnoError(10);
                (n.node_ops.rmdir(n, r), jt.destroyNode(o));
              },
              readdir: function (t) {
                var e = jt.lookupPath(t, { follow: !0 }),
                  n = e.node;
                if (!n.node_ops.readdir) throw new jt.ErrnoError(54);
                return n.node_ops.readdir(n);
              },
              unlink: function (t) {
                var e = jt.lookupPath(t, { parent: !0 }),
                  n = e.node;
                if (!n) throw new jt.ErrnoError(44);
                var r = vt.basename(t),
                  o = jt.lookupNode(n, r),
                  a = jt.mayDelete(n, r, !1);
                if (a) throw new jt.ErrnoError(a);
                if (!n.node_ops.unlink) throw new jt.ErrnoError(63);
                if (jt.isMountpoint(o)) throw new jt.ErrnoError(10);
                (n.node_ops.unlink(n, r), jt.destroyNode(o));
              },
              readlink: function (t) {
                var e = jt.lookupPath(t),
                  n = e.node;
                if (!n) throw new jt.ErrnoError(44);
                if (!n.node_ops.readlink) throw new jt.ErrnoError(28);
                return Lt.resolve(jt.getPath(n.parent), n.node_ops.readlink(n));
              },
              stat: function (t, n) {
                var e = jt.lookupPath(t, { follow: !n }),
                  r = e.node;
                if (!r) throw new jt.ErrnoError(44);
                if (!r.node_ops.getattr) throw new jt.ErrnoError(63);
                return r.node_ops.getattr(r);
              },
              lstat: function (t) {
                return jt.stat(t, !0);
              },
              chmod: function (t, n, r) {
                var e;
                if (typeof t == "string") {
                  var o = jt.lookupPath(t, { follow: !r });
                  e = o.node;
                } else e = t;
                if (!e.node_ops.setattr) throw new jt.ErrnoError(63);
                e.node_ops.setattr(e, {
                  mode: (n & 4095) | (e.mode & -4096),
                  timestamp: Date.now(),
                });
              },
              lchmod: function (t, n) {
                jt.chmod(t, n, !0);
              },
              fchmod: function (t, n) {
                var e = jt.getStreamChecked(t);
                jt.chmod(e.node, n);
              },
              chown: function (t, n, r, o) {
                var e;
                if (typeof t == "string") {
                  var a = jt.lookupPath(t, { follow: !o });
                  e = a.node;
                } else e = t;
                if (!e.node_ops.setattr) throw new jt.ErrnoError(63);
                e.node_ops.setattr(e, { timestamp: Date.now() });
              },
              lchown: function (t, n, r) {
                jt.chown(t, n, r, !0);
              },
              fchown: function (t, n, r) {
                var e = jt.getStreamChecked(t);
                jt.chown(e.node, n, r);
              },
              truncate: function (t, n) {
                if (n < 0) throw new jt.ErrnoError(28);
                var e;
                if (typeof t == "string") {
                  var r = jt.lookupPath(t, { follow: !0 });
                  e = r.node;
                } else e = t;
                if (!e.node_ops.setattr) throw new jt.ErrnoError(63);
                if (jt.isDir(e.mode)) throw new jt.ErrnoError(31);
                if (!jt.isFile(e.mode)) throw new jt.ErrnoError(28);
                var o = jt.nodePermissions(e, "w");
                if (o) throw new jt.ErrnoError(o);
                e.node_ops.setattr(e, { size: n, timestamp: Date.now() });
              },
              ftruncate: function (t, n) {
                var e = jt.getStreamChecked(t);
                if ((e.flags & 2097155) === 0) throw new jt.ErrnoError(28);
                jt.truncate(e.node, n);
              },
              utime: function (t, n, r) {
                var e = jt.lookupPath(t, { follow: !0 }),
                  o = e.node;
                o.node_ops.setattr(o, { timestamp: Math.max(n, r) });
              },
              open: function (t, n, r) {
                if (t === "") throw new jt.ErrnoError(44);
                ((n = typeof n == "string" ? Wt(n) : n),
                  (r = typeof r == "undefined" ? 438 : r),
                  n & 64 ? (r = (r & 4095) | 32768) : (r = 0));
                var e;
                if (typeof t == "object") e = t;
                else {
                  t = vt.normalize(t);
                  try {
                    var o = jt.lookupPath(t, { follow: !(n & 131072) });
                    e = o.node;
                  } catch (e) {}
                }
                var a = !1;
                if (n & 64)
                  if (e) {
                    if (n & 128) throw new jt.ErrnoError(20);
                  } else ((e = jt.mknod(t, r, 0)), (a = !0));
                if (!e) throw new jt.ErrnoError(44);
                if (
                  (jt.isChrdev(e.mode) && (n &= -513),
                  n & 65536 && !jt.isDir(e.mode))
                )
                  throw new jt.ErrnoError(54);
                if (!a) {
                  var i = jt.mayOpen(e, n);
                  if (i) throw new jt.ErrnoError(i);
                }
                (n & 512 && !a && jt.truncate(e, 0), (n &= -131713));
                var l = jt.createStream({
                  node: e,
                  path: jt.getPath(e),
                  flags: n,
                  seekable: !0,
                  position: 0,
                  stream_ops: e.stream_ops,
                  ungotten: [],
                  error: !1,
                });
                return (
                  l.stream_ops.open && l.stream_ops.open(l),
                  C.logReadFiles &&
                    !(n & 1) &&
                    (jt.readFiles || (jt.readFiles = {}),
                    t in jt.readFiles || (jt.readFiles[t] = 1)),
                  l
                );
              },
              close: function (t) {
                if (jt.isClosed(t)) throw new jt.ErrnoError(8);
                t.getdents && (t.getdents = null);
                try {
                  t.stream_ops.close && t.stream_ops.close(t);
                } catch (e) {
                  throw e;
                } finally {
                  jt.closeStream(t.fd);
                }
                t.fd = null;
              },
              isClosed: function (t) {
                return t.fd === null;
              },
              llseek: function (t, n, r) {
                if (jt.isClosed(t)) throw new jt.ErrnoError(8);
                if (!t.seekable || !t.stream_ops.llseek)
                  throw new jt.ErrnoError(70);
                if (r != 0 && r != 1 && r != 2) throw new jt.ErrnoError(28);
                return (
                  (t.position = t.stream_ops.llseek(t, n, r)),
                  (t.ungotten = []),
                  t.position
                );
              },
              read: function (t, n, r, o, a) {
                if ((z(r >= 0), o < 0 || a < 0)) throw new jt.ErrnoError(28);
                if (jt.isClosed(t)) throw new jt.ErrnoError(8);
                if ((t.flags & 2097155) === 1) throw new jt.ErrnoError(8);
                if (jt.isDir(t.node.mode)) throw new jt.ErrnoError(31);
                if (!t.stream_ops.read) throw new jt.ErrnoError(28);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new jt.ErrnoError(70);
                var i = t.stream_ops.read(t, n, r, o, a);
                return (e || (t.position += i), i);
              },
              write: function (t, n, r, o, a, i) {
                if ((z(r >= 0), o < 0 || a < 0)) throw new jt.ErrnoError(28);
                if (jt.isClosed(t)) throw new jt.ErrnoError(8);
                if ((t.flags & 2097155) === 0) throw new jt.ErrnoError(8);
                if (jt.isDir(t.node.mode)) throw new jt.ErrnoError(31);
                if (!t.stream_ops.write) throw new jt.ErrnoError(28);
                t.seekable && t.flags & 1024 && jt.llseek(t, 0, 2);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new jt.ErrnoError(70);
                var l = t.stream_ops.write(t, n, r, o, a, i);
                return (e || (t.position += l), l);
              },
              allocate: function (t, n, r) {
                if (jt.isClosed(t)) throw new jt.ErrnoError(8);
                if (n < 0 || r <= 0) throw new jt.ErrnoError(28);
                if ((t.flags & 2097155) === 0) throw new jt.ErrnoError(8);
                if (!jt.isFile(t.node.mode) && !jt.isDir(t.node.mode))
                  throw new jt.ErrnoError(43);
                if (!t.stream_ops.allocate) throw new jt.ErrnoError(138);
                t.stream_ops.allocate(t, n, r);
              },
              mmap: function (t, n, r, o, a) {
                if ((o & 2) !== 0 && (a & 2) === 0 && (t.flags & 2097155) !== 2)
                  throw new jt.ErrnoError(2);
                if ((t.flags & 2097155) === 1) throw new jt.ErrnoError(2);
                if (!t.stream_ops.mmap) throw new jt.ErrnoError(43);
                return t.stream_ops.mmap(t, n, r, o, a);
              },
              msync: function (t, n, r, o, a) {
                return (
                  z(r >= 0),
                  t.stream_ops.msync ? t.stream_ops.msync(t, n, r, o, a) : 0
                );
              },
              munmap: function (t) {
                return 0;
              },
              ioctl: function (t, n, r) {
                if (!t.stream_ops.ioctl) throw new jt.ErrnoError(59);
                return t.stream_ops.ioctl(t, n, r);
              },
              readFile: function (t, n) {
                if (
                  (n === void 0 && (n = {}),
                  (n.flags = n.flags || 0),
                  (n.encoding = n.encoding || "binary"),
                  n.encoding !== "utf8" && n.encoding !== "binary")
                )
                  throw new Error('Invalid encoding type "' + n.encoding + '"');
                var e,
                  r = jt.open(t, n.flags),
                  o = jt.stat(t),
                  a = o.size,
                  i = new Uint8Array(a);
                return (
                  jt.read(r, i, 0, a, 0),
                  n.encoding === "utf8"
                    ? (e = kt(i, 0))
                    : n.encoding === "binary" && (e = i),
                  jt.close(r),
                  e
                );
              },
              writeFile: function (t, n, r) {
                (r === void 0 && (r = {}), (r.flags = r.flags || 577));
                var e = jt.open(t, r.flags, r.mode);
                if (typeof n == "string") {
                  var o = new Uint8Array(Tt(n) + 1),
                    a = Dt(n, o, 0, o.length);
                  jt.write(e, o, 0, a, void 0, r.canOwn);
                } else if (ArrayBuffer.isView(n))
                  jt.write(e, n, 0, n.byteLength, void 0, r.canOwn);
                else throw new Error("Unsupported data type");
                jt.close(e);
              },
              cwd: function () {
                return jt.currentPath;
              },
              chdir: function (t) {
                var e = jt.lookupPath(t, { follow: !0 });
                if (e.node === null) throw new jt.ErrnoError(44);
                if (!jt.isDir(e.node.mode)) throw new jt.ErrnoError(54);
                var n = jt.nodePermissions(e.node, "x");
                if (n) throw new jt.ErrnoError(n);
                jt.currentPath = e.path;
              },
              createDefaultDirectories: function () {
                (jt.mkdir("/tmp"),
                  jt.mkdir("/home"),
                  jt.mkdir("/home/web_user"));
              },
              createDefaultDevices: function () {
                (jt.mkdir("/dev"),
                  jt.registerDevice(jt.makedev(1, 3), {
                    read: function () {
                      return 0;
                    },
                    write: function (t, n, r, o, a) {
                      return o;
                    },
                  }),
                  jt.mkdev("/dev/null", jt.makedev(1, 3)),
                  Pt.register(jt.makedev(5, 0), Pt.default_tty_ops),
                  Pt.register(jt.makedev(6, 0), Pt.default_tty1_ops),
                  jt.mkdev("/dev/tty", jt.makedev(5, 0)),
                  jt.mkdev("/dev/tty1", jt.makedev(6, 0)));
                var e = new Uint8Array(1024),
                  t = 0,
                  n = function () {
                    return (t === 0 && (t = Rt(e).byteLength), e[--t]);
                  };
                (jt.createDevice("/dev", "random", n),
                  jt.createDevice("/dev", "urandom", n),
                  jt.mkdir("/dev/shm"),
                  jt.mkdir("/dev/shm/tmp"));
              },
              createSpecialDirectories: function () {
                jt.mkdir("/proc");
                var e = jt.mkdir("/proc/self");
                (jt.mkdir("/proc/self/fd"),
                  jt.mount(
                    {
                      mount: function () {
                        var t = jt.createNode(e, "fd", 16895, 73);
                        return (
                          (t.node_ops = {
                            lookup: function (t, n) {
                              var e = +n,
                                r = jt.getStreamChecked(e),
                                o = {
                                  parent: null,
                                  mount: { mountpoint: "fake" },
                                  node_ops: {
                                    readlink: function () {
                                      return r.path;
                                    },
                                  },
                                };
                              return ((o.parent = o), o);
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
              createStandardStreams: function () {
                (C.stdin
                  ? jt.createDevice("/dev", "stdin", C.stdin)
                  : jt.symlink("/dev/tty", "/dev/stdin"),
                  C.stdout
                    ? jt.createDevice("/dev", "stdout", null, C.stdout)
                    : jt.symlink("/dev/tty", "/dev/stdout"),
                  C.stderr
                    ? jt.createDevice("/dev", "stderr", null, C.stderr)
                    : jt.symlink("/dev/tty1", "/dev/stderr"));
                var e = jt.open("/dev/stdin", 0),
                  t = jt.open("/dev/stdout", 1),
                  n = jt.open("/dev/stderr", 1);
                (z(e.fd === 0, "invalid handle for stdin (" + e.fd + ")"),
                  z(t.fd === 1, "invalid handle for stdout (" + t.fd + ")"),
                  z(n.fd === 2, "invalid handle for stderr (" + n.fd + ")"));
              },
              ensureErrnoError: function () {
                jt.ErrnoError ||
                  ((jt.ErrnoError = function (t, n) {
                    ((this.name = "ErrnoError"),
                      (this.node = n),
                      (this.setErrno = function (e) {
                        this.errno = e;
                        for (var t in Ht)
                          if (Ht[t] === e) {
                            this.code = t;
                            break;
                          }
                      }),
                      this.setErrno(t),
                      (this.message = Vt[t]),
                      this.stack &&
                        (Object.defineProperty(this, "stack", {
                          value: new Error().stack,
                          writable: !0,
                        }),
                        (this.stack = zt(this.stack))));
                  }),
                  (jt.ErrnoError.prototype = new Error()),
                  (jt.ErrnoError.prototype.constructor = jt.ErrnoError),
                  [44].forEach(function (e) {
                    ((jt.genericErrors[e] = new jt.ErrnoError(e)),
                      (jt.genericErrors[e].stack =
                        "<generic error, no stack>"));
                  }));
              },
              staticInit: function () {
                (jt.ensureErrnoError(),
                  (jt.nameTable = new Array(4096)),
                  jt.mount(wt, {}, "/"),
                  jt.createDefaultDirectories(),
                  jt.createDefaultDevices(),
                  jt.createSpecialDirectories(),
                  (jt.filesystems = { MEMFS: wt, IDBFS: Ut }));
              },
              init: function (t, n, r) {
                (z(
                  !jt.init.initialized,
                  "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)",
                ),
                  (jt.init.initialized = !0),
                  jt.ensureErrnoError(),
                  (C.stdin = t || C.stdin),
                  (C.stdout = n || C.stdout),
                  (C.stderr = r || C.stderr),
                  jt.createStandardStreams());
              },
              quit: function () {
                ((jt.init.initialized = !1), Ci(0));
                for (var e = 0; e < jt.streams.length; e++) {
                  var t = jt.streams[e];
                  t && jt.close(t);
                }
              },
              findObject: function (t, n) {
                var e = jt.analyzePath(t, n);
                return e.exists ? e.object : null;
              },
              analyzePath: function (t, n) {
                try {
                  var e = jt.lookupPath(t, { follow: !n });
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
                  var e = jt.lookupPath(t, { parent: !0 });
                  ((r.parentExists = !0),
                    (r.parentPath = e.path),
                    (r.parentObject = e.node),
                    (r.name = vt.basename(t)),
                    (e = jt.lookupPath(t, { follow: !n })),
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
                t = typeof t == "string" ? t : jt.getPath(t);
                for (var e = n.split("/").reverse(); e.length; ) {
                  var a = e.pop();
                  if (a) {
                    var i = vt.join2(t, a);
                    try {
                      jt.mkdir(i);
                    } catch (e) {}
                    t = i;
                  }
                }
                return i;
              },
              createFile: function (t, n, r, o, a) {
                var e = vt.join2(typeof t == "string" ? t : jt.getPath(t), n),
                  i = qt(o, a);
                return jt.create(e, i);
              },
              createDataFile: function (t, n, r, o, a, i) {
                var e = n;
                t &&
                  ((t = typeof t == "string" ? t : jt.getPath(t)),
                  (e = n ? vt.join2(t, n) : t));
                var l = qt(o, a),
                  s = jt.create(e, l);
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
                  jt.chmod(s, l | 146);
                  var m = jt.open(s, 577);
                  (jt.write(m, r, 0, r.length, 0, i),
                    jt.close(m),
                    jt.chmod(s, l));
                }
                return s;
              },
              createDevice: function (t, n, r, o) {
                var e = vt.join2(typeof t == "string" ? t : jt.getPath(t), n),
                  a = qt(!!r, !!o);
                jt.createDevice.major || (jt.createDevice.major = 64);
                var i = jt.makedev(jt.createDevice.major++, 0);
                return (
                  jt.registerDevice(i, {
                    open: function (t) {
                      t.seekable = !1;
                    },
                    close: function (t) {
                      o && o.buffer && o.buffer.length && o(10);
                    },
                    read: function (t, n, o, a, i) {
                      for (var e = 0, l = 0; l < a; l++) {
                        var s;
                        try {
                          s = r();
                        } catch (e) {
                          throw new jt.ErrnoError(29);
                        }
                        if (s === void 0 && e === 0) throw new jt.ErrnoError(6);
                        if (s == null) break;
                        (e++, (n[o + l] = s));
                      }
                      return (e && (t.node.timestamp = Date.now()), e);
                    },
                    write: function (t, n, r, a, i) {
                      for (var e = 0; e < a; e++)
                        try {
                          o(n[r + e]);
                        } catch (e) {
                          throw new jt.ErrnoError(29);
                        }
                      return (a && (t.node.timestamp = Date.now()), e);
                    },
                  }),
                  jt.mkdev(e, a, i)
                );
              },
              forceLoadFile: function (t) {
                if (t.isDevice || t.isFolder || t.link || t.contents) return !0;
                if (typeof XMLHttpRequest != "undefined")
                  throw new Error(
                    "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                  );
                if (N)
                  try {
                    ((t.contents = xt(N(t.url), !0)),
                      (t.usedBytes = t.contents.length));
                  } catch (e) {
                    throw new jt.ErrnoError(29);
                  }
                else
                  throw new Error(
                    "Cannot load without read() or XMLHttpRequest.",
                  );
              },
              createLazyFile: function (t, n, r, o, a) {
                function e() {
                  ((this.lengthKnown = !1), (this.chunks = []));
                }
                if (
                  ((e.prototype.get = function (t) {
                    if (!(t > this.length - 1 || t < 0)) {
                      var e = t % this.chunkSize,
                        n = (t / this.chunkSize) | 0;
                      return this.getter(n)[e];
                    }
                  }),
                  (e.prototype.setDataGetter = function (t) {
                    this.getter = t;
                  }),
                  (e.prototype.cacheLength = function () {
                    var e = new XMLHttpRequest();
                    if (
                      (e.open("HEAD", r, !1),
                      e.send(null),
                      !(
                        (e.status >= 200 && e.status < 300) ||
                        e.status === 304
                      ))
                    )
                      throw new Error(
                        "Couldn't load " + r + ". Status: " + e.status,
                      );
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
                        if (n > o)
                          throw new Error(
                            "invalid range (" +
                              n +
                              ", " +
                              o +
                              ") or no bytes requested!",
                          );
                        if (o > t - 1)
                          throw new Error(
                            "only " + t + " bytes available! programmer error!",
                          );
                        var e = new XMLHttpRequest();
                        if (
                          (e.open("GET", r, !1),
                          t !== i &&
                            e.setRequestHeader("Range", "bytes=" + n + "-" + o),
                          (e.responseType = "arraybuffer"),
                          e.overrideMimeType &&
                            e.overrideMimeType(
                              "text/plain; charset=x-user-defined",
                            ),
                          e.send(null),
                          !(
                            (e.status >= 200 && e.status < 300) ||
                            e.status === 304
                          ))
                        )
                          throw new Error(
                            "Couldn't load " + r + ". Status: " + e.status,
                          );
                        return e.response !== void 0
                          ? new Uint8Array(e.response || [])
                          : xt(e.responseText || "", !0);
                      },
                      s = this;
                    (s.setDataGetter(function (e) {
                      var n = e * i,
                        r = (e + 1) * i - 1;
                      if (
                        ((r = Math.min(r, t - 1)),
                        typeof s.chunks[e] == "undefined" &&
                          (s.chunks[e] = l(n, r)),
                        typeof s.chunks[e] == "undefined")
                      )
                        throw new Error("doXHR failed!");
                      return s.chunks[e];
                    }),
                      (a || !t) &&
                        ((i = t = 1),
                        (t = this.getter(0).length),
                        (i = t),
                        F(
                          "LazyFiles on gzip forces download of the whole file when length is accessed",
                        )),
                      (this._length = t),
                      (this._chunkSize = i),
                      (this.lengthKnown = !0));
                  }),
                  typeof XMLHttpRequest != "undefined")
                ) {
                  if (!I)
                    throw "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
                  var i = new e();
                  Object.defineProperties(i, {
                    length: {
                      get: function () {
                        return (
                          this.lengthKnown || this.cacheLength(),
                          this._length
                        );
                      },
                    },
                    chunkSize: {
                      get: function () {
                        return (
                          this.lengthKnown || this.cacheLength(),
                          this._chunkSize
                        );
                      },
                    },
                  });
                  var s = { isDevice: !1, contents: i };
                } else var s = { isDevice: !1, url: r };
                var u = jt.createFile(t, n, s, o, a);
                (s.contents
                  ? (u.contents = s.contents)
                  : s.url && ((u.contents = null), (u.url = s.url)),
                  Object.defineProperties(u, {
                    usedBytes: {
                      get: function () {
                        return this.contents.length;
                      },
                    },
                  }));
                var c = {},
                  d = Object.keys(u.stream_ops);
                d.forEach(function (e) {
                  var t = u.stream_ops[e];
                  c[e] = function () {
                    return (jt.forceLoadFile(u), t.apply(null, arguments));
                  };
                });
                function m(e, t, n, r, o) {
                  var a = e.node.contents;
                  if (o >= a.length) return 0;
                  var i = Math.min(a.length - o, r);
                  if ((z(i >= 0), a.slice))
                    for (var l = 0; l < i; l++) t[n + l] = a[o + l];
                  else for (var l = 0; l < i; l++) t[n + l] = a.get(o + l);
                  return i;
                }
                return (
                  (c.read = function (e, t, n, r, o) {
                    return (jt.forceLoadFile(u), m(e, t, n, r, o));
                  }),
                  (c.mmap = function (e, t, n, r, o) {
                    jt.forceLoadFile(u);
                    var a = Mt(t);
                    if (!a) throw new jt.ErrnoError(48);
                    return (m(e, l(), a, t, n), { ptr: a, allocated: !0 });
                  }),
                  (u.stream_ops = c),
                  u
                );
              },
              absolutePath: function () {
                Ie(
                  "FS.absolutePath has been removed; use PATH_FS.resolve instead",
                );
              },
              createFolder: function () {
                Ie("FS.createFolder has been removed; use FS.mkdir instead");
              },
              createLink: function () {
                Ie("FS.createLink has been removed; use FS.symlink instead");
              },
              joinPath: function () {
                Ie("FS.joinPath has been removed; use PATH.join instead");
              },
              mmapAlloc: function () {
                Ie(
                  "FS.mmapAlloc has been replaced by the top level function mmapAlloc",
                );
              },
              standardizePath: function () {
                Ie(
                  "FS.standardizePath has been removed; use PATH.normalize instead",
                );
              },
            },
            Kt = function (t, n) {
              return (z(typeof t == "number"), t ? kt(m(), t, n) : "");
            },
            Qt = {
              DEFAULT_POLLMASK: 5,
              calculateAt: function (t, n, r) {
                if (vt.isAbs(n)) return n;
                var e;
                if (t === -100) e = jt.cwd();
                else {
                  var o = Qt.getStreamFromFD(t);
                  e = o.path;
                }
                if (n.length == 0) {
                  if (!r) throw new jt.ErrnoError(44);
                  return e;
                }
                return vt.join2(e, n);
              },
              doStat: function (t, n, r) {
                try {
                  var e = t(n);
                } catch (e) {
                  if (
                    e &&
                    e.node &&
                    vt.normalize(n) !== vt.normalize(jt.getPath(e.node))
                  )
                    return -54;
                  throw e;
                }
                ((f()[r >> 2] = e.dev),
                  (f()[(r + 4) >> 2] = e.mode),
                  (g()[(r + 8) >> 2] = e.nlink),
                  (f()[(r + 12) >> 2] = e.uid),
                  (f()[(r + 16) >> 2] = e.gid),
                  (f()[(r + 20) >> 2] = e.rdev),
                  (ee[(r + 24) >> 3] = BigInt(e.size)),
                  (f()[(r + 32) >> 2] = 4096),
                  (f()[(r + 36) >> 2] = e.blocks));
                var o = e.atime.getTime(),
                  a = e.mtime.getTime(),
                  i = e.ctime.getTime();
                return (
                  (ee[(r + 40) >> 3] = BigInt(Math.floor(o / 1e3))),
                  (g()[(r + 48) >> 2] = (o % 1e3) * 1e3),
                  (ee[(r + 56) >> 3] = BigInt(Math.floor(a / 1e3))),
                  (g()[(r + 64) >> 2] = (a % 1e3) * 1e3),
                  (ee[(r + 72) >> 3] = BigInt(Math.floor(i / 1e3))),
                  (g()[(r + 80) >> 2] = (i % 1e3) * 1e3),
                  (ee[(r + 88) >> 3] = BigInt(e.ino)),
                  0
                );
              },
              doMsync: function (t, n, r, o, a) {
                if (!jt.isFile(n.node.mode)) throw new jt.ErrnoError(43);
                if (o & 2) return 0;
                var e = m().slice(t, t + r);
                jt.msync(n, e, a, r, o);
              },
              varargs: void 0,
              get: function () {
                (z(Qt.varargs != null), (Qt.varargs += 4));
                var e = f()[(Qt.varargs - 4) >> 2];
                return e;
              },
              getStr: function (t) {
                var e = Kt(t);
                return e;
              },
              getStreamFromFD: function (t) {
                var e = jt.getStreamChecked(t);
                return e;
              },
            };
          function Xt(e) {
            if (x) return oa(1, 1, e);
            ((G = e),
              pe() ||
                (tn.terminateAllThreads(), C.onExit && C.onExit(e), (H = !0)),
              E(e, new _t(e)));
          }
          var Yt = function (t, n) {
              if (((G = t), ll(), x)) throw (z(!n), ln(t), "unwind");
              if (pe() && !n) {
                var e =
                  "program exited (with status: " +
                  t +
                  "), but keepRuntimeAlive() is set (counter=" +
                  me +
                  ") due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)";
                (v(e), O(e));
              }
              Xt(t);
            },
            Jt = Yt,
            Zt = function (t) {
              return (
                z(typeof t == "number"),
                (t >>>= 0),
                "0x" + t.toString(16).padStart(8, "0")
              );
            },
            en = function (t) {
              if (t instanceof _t || t == "unwind") return G;
              (le(),
                t instanceof WebAssembly.RuntimeError &&
                  Yi() <= 0 &&
                  O(
                    "Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 1048576)",
                  ),
                E(1, t));
            },
            tn = {
              unusedWorkers: [],
              runningWorkers: [],
              tlsInitFunctions: [],
              pthreads: {},
              nextWorkerID: 1,
              debugInit: function () {
                function e() {
                  var e = 0;
                  return (
                    de && typeof vi != "undefined" && (e = vi()),
                    "w:" + (C.workerID || 0) + ",t:" + Zt(e) + ": "
                  );
                }
                var t = He;
                He = function (r) {
                  return t(e() + r);
                };
              },
              init: function () {
                (tn.debugInit(), x ? tn.initWorker() : tn.initMainThread());
              },
              initMainThread: function () {
                var e =
                  typeof C.pthreadPoolSizeOverride == "number"
                    ? C.pthreadPoolSizeOverride
                    : 20;
                for (
                  o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                    o("WAWebVoipQplHelpers").VoipInitQplPoint
                      .WORKER_POOL_ALLOC_START,
                  );
                  e--;
                )
                  tn.allocateUnusedWorker();
                he(function () {
                  Ee("loading-workers");
                  var e = 15e3,
                    t = !1,
                    n = function (a) {
                      if (!t) {
                        ((t = !0), clearTimeout(r));
                        var n = 0;
                        try {
                          if (a) {
                            var i = [],
                              l = [];
                            for (var s of tn.unusedWorkers)
                              s.loaded ? i.push(s) : l.push(s);
                            for (var s of l)
                              try {
                                ft(s);
                              } catch (e) {
                                O(
                                  "voip: ThreadPoolManager: failed to terminate timed-out pthread worker " +
                                    s.workerID +
                                    ": " +
                                    e,
                                );
                              }
                            ((n = l.length),
                              (tn.unusedWorkers = i),
                              O(
                                "voip: ThreadPoolManager: pthread worker prewarm timed out after " +
                                  e +
                                  "ms; continuing with " +
                                  i.length +
                                  " ready workers",
                              ));
                          }
                        } finally {
                          (ke("loading-workers"),
                            o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                              o("WAWebVoipQplHelpers").VoipInitQplPoint
                                .WORKER_POOL_ALLOC_END,
                              {
                                bool: { worker_pool_alloc_timed_out: a },
                                int: {
                                  worker_pool_ready_count:
                                    tn.unusedWorkers.length,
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
                  tn.loadWasmModuleToAllWorkers(function () {
                    return n(!1);
                  });
                });
              },
              initWorker: function () {
                W = !1;
              },
              setExitStatus: function (t) {
                G = t;
              },
              terminateAllThreads__deps: ["$terminateWorker"],
              terminateAllThreads: function () {
                z(
                  !x,
                  "Internal Error! terminateAllThreads() can only ever be called from main application thread!",
                );
                for (var e of tn.runningWorkers) ft(e);
                for (var e of tn.unusedWorkers) ft(e);
                ((tn.unusedWorkers = []),
                  (tn.runningWorkers = []),
                  (tn.pthreads = []));
              },
              returnWorkerToPool: function (t) {
                var e = t.pthread_ptr;
                (delete tn.pthreads[e],
                  tn.unusedWorkers.push(t),
                  tn.runningWorkers.splice(tn.runningWorkers.indexOf(t), 1),
                  (t.pthread_ptr = 0),
                  qi(e));
              },
              receiveObjectTransfer: function (t) {},
              threadInitTLS: function () {
                tn.tlsInitFunctions.forEach(function (e) {
                  return e();
                });
              },
              loadWasmModuleToWorker: function (o) {
                return new (s || (s = n("Promise")))(function (n) {
                  (o.addMessageListener("cmd", function (e) {
                    var t = e,
                      r = t.cmd;
                    if (t.targetThread && t.targetThread != vi()) {
                      var a = tn.pthreads[t.targetThread];
                      a
                        ? a.postMessage(
                            babelHelpers.extends({}, t, { type: "cmd" }),
                            t.transferList,
                          )
                        : O(
                            'Internal error! Worker sent a message "' +
                              r +
                              '" to target pthread ' +
                              t.targetThread +
                              ", but that thread no longer exists!",
                          );
                      return;
                    }
                    if (r === "checkMailbox") Ao();
                    else if (r === "spawnThread") bt(t);
                    else if (r === "cleanupThread") yt(t.thread);
                    else if (r === "killThread") gt(t.thread);
                    else if (r === "cancelThread") ht(t.thread);
                    else if (
                      r === "wasmGlueBuildMismatch" ||
                      r === "pinnedWasmGlueLoadFailed"
                    ) {
                      var i =
                        r === "wasmGlueBuildMismatch"
                          ? "voip: worker glue build mismatch source=" +
                            t.source +
                            " expected=" +
                            t.expectedBuildSha +
                            " actual=" +
                            t.actualBuildSha
                          : "voip: pinned worker glue load failed: " + t.error;
                      if (ol && typeof C.onPthreadGlueFailure == "function")
                        C.onPthreadGlueFailure(
                          r === "wasmGlueBuildMismatch"
                            ? {
                                kind: "build_mismatch",
                                actualBuildSha: t.actualBuildSha,
                                expectedBuildSha: t.expectedBuildSha,
                                source: t.source,
                              }
                            : {
                                kind: "pinned_load_failed",
                                error: t.error,
                                workerID: o.workerID,
                              },
                        );
                      else
                        try {
                          Ie(i);
                        } catch (e) {}
                    } else
                      r === "wasmGlueBuildSkewObserved"
                        ? typeof C.onWasmGlueBuildSkewObserved == "function" &&
                          C.onWasmGlueBuildSkewObserved(t)
                        : r === "loaded"
                          ? ((o.loaded = !0), n(o))
                          : r === "alert"
                            ? alert("Thread " + t.threadId + ": " + t.text)
                            : t.target === "setimmediate"
                              ? o.postMessage(
                                  babelHelpers.extends({}, t, { type: "cmd" }),
                                )
                              : r === "callHandler"
                                ? C[t.handler].apply(C, t.args)
                                : r && O("worker sent an unknown command " + r);
                  }),
                    o.addMessageListener(
                      "waWasmWorkerCompatibleCallback",
                      function (t) {
                        var n = t.type,
                          r = t.__name,
                          o = babelHelpers.objectWithoutPropertiesLoose(t, e);
                        i.WhatsAppVoipWasmWorkerCompatibleCallbacks[r](o);
                      },
                    ),
                    (o.onerror = function (e) {
                      var t = "worker sent an error!";
                      throw (
                        o.pthread_ptr &&
                          (t =
                            "Pthread " + Zt(o.pthread_ptr) + " sent an error!"),
                        O(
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
                    z(
                      q instanceof WebAssembly.Memory,
                      "WebAssembly memory should have been loaded by now!",
                    ),
                    z(
                      V instanceof WebAssembly.Module,
                      "WebAssembly Module should have been loaded by now!",
                    ));
                  var r = [],
                    a = ["onExit", "onAbort", "print", "printErr"];
                  for (var l of a)
                    Object.prototype.hasOwnProperty.call(C, l) && r.push(l);
                  ((o.workerID = tn.nextWorkerID++),
                    o.postMessage({
                      cmd: "load",
                      handlers: r,
                      urlOrBlob: C.mainScriptUrlOrBlob || t,
                      wasmMemory: q,
                      wasmModule: V,
                      workerID: o.workerID,
                      wasmVariant: "prod-labvideo",
                      expectedBuildSha: u,
                      pinnedWorkerGlueUrl:
                        C.pinWorkerGlue === !0 && typeof c == "string"
                          ? c
                          : null,
                      type: "cmd",
                    }));
                });
              },
              loadWasmModuleToAllWorkers: function (t) {
                if (x) return t();
                var e = (s || (s = n("Promise"))).all(
                  tn.unusedWorkers.map(tn.loadWasmModuleToWorker),
                );
                e.then(t);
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
                  tn.unusedWorkers.push(e));
              },
              getNewWorker: function () {
                return (
                  tn.unusedWorkers.length == 0 &&
                    (O(
                      "Tried to spawn a new thread, but the thread pool is exhausted.\nThis might result in a deadlock unless some threads eventually exit or the code explicitly breaks out to the event loop.\nIf you want to increase the pool size, use setting `-sPTHREAD_POOL_SIZE=...`.\nIf you want to throw an explicit error instead of the risk of deadlocking in those cases, use setting `-sPTHREAD_POOL_SIZE_STRICT=2`.",
                    ),
                    tn.allocateUnusedWorker(),
                    tn.loadWasmModuleToWorker(tn.unusedWorkers[0])),
                  tn.unusedWorkers.pop()
                );
              },
            };
          C.PThread = tn;
          var nn = function (t) {
            for (; t.length > 0; ) t.shift()(C);
          };
          function rn() {
            return U.__cpp_exception;
          }
          function on(e) {
            var t = e.getArg(rn(), 0);
            return Ji(t);
          }
          function an() {
            var e = vi(),
              t = f()[(e + 52) >> 2],
              n = f()[(e + 56) >> 2],
              r = t - n;
            (z(t != 0),
              z(r != 0),
              z(t > r, "stackHigh must be higher then stackLow"),
              zi(t, r),
              Qi(t),
              ie());
          }
          C.establishStackSpace = an;
          function ln(e) {
            if (x) return oa(2, 0, e);
            Jt(e);
          }
          var sn = function (t) {
              var e = Ki(),
                n = t();
              return (Qi(e), n);
            },
            un = function (t) {
              return sn(function () {
                var e = Xi(4),
                  n = Xi(4);
                Zi(t, e, n);
                var r = g()[e >> 2],
                  o = g()[n >> 2],
                  a = Kt(r);
                hi(r);
                var i;
                return (o && ((i = Kt(o)), hi(o)), [a, i]);
              });
            };
          function cn(e) {
            var t = on(e);
            return un(t);
          }
          C.getExceptionMessage = cn;
          var dn = [],
            mn = function (t) {
              var e = dn[t];
              return (
                e ||
                  (t >= dn.length && (dn.length = t + 1),
                  (dn[t] = e = ae.get(t))),
                z(
                  ae.get(t) == e,
                  "JavaScript-side Wasm function table mirror is out of date!",
                ),
                e
              );
            };
          function pn(e, t) {
            var n = mn(e)(t);
            le();
            function r(e) {
              pe() ? tn.setExitStatus(e) : Ui(e);
            }
            r(n);
          }
          C.invokeEntryPoint = pn;
          function _n(e) {
            tn.tlsInitFunctions.push(e);
          }
          var fn = function (t) {
              (fn.shown || (fn.shown = {}),
                fn.shown[t] || ((fn.shown[t] = 1), O(t)));
            },
            gn = function (t, n, r, o) {
              Ie(
                "Assertion failed: " +
                  Kt(t) +
                  ", at: " +
                  [
                    n ? Kt(n) : "unknown filename",
                    r,
                    o ? Kt(o) : "unknown function",
                  ],
              );
            };
          function hn(e) {
            (Ni(e, !I, 1, !k, 1048576, !1), tn.threadInitTLS());
          }
          function yn(e) {
            x
              ? postMessage({ cmd: "cleanupThread", thread: e, type: "cmd" })
              : yt(e);
          }
          function Cn(e, t, n, r) {
            return x ? oa(3, 1, e, t, n, r) : bn(e, t, n, r);
          }
          function bn(e, t, n, r) {
            if (typeof SharedArrayBuffer == "undefined")
              return (
                O(
                  "Current environment does not support SharedArrayBuffer, pthreads are not available!",
                ),
                6
              );
            var o = [],
              a = 0;
            if (x && (o.length === 0 || a)) return Cn(e, t, n, r);
            var i = {
              startRoutine: n,
              pthread_ptr: e,
              arg: r,
              transferList: o,
            };
            return x
              ? ((i.cmd = "spawnThread"),
                postMessage(babelHelpers.extends({}, i, { type: "cmd" }), o),
                0)
              : bt(i);
          }
          var vn = function (t) {
            return ((f()[bi() >> 2] = t), t);
          };
          function Sn(e, t, n) {
            if (x) return oa(4, 1, e, t, n);
            Qt.varargs = n;
            try {
              var r = Qt.getStreamFromFD(e);
              switch (t) {
                case 0: {
                  var o = Qt.get();
                  if (o < 0) return -28;
                  var a;
                  return ((a = jt.createStream(r, o)), a.fd);
                }
                case 1:
                case 2:
                  return 0;
                case 3:
                  return r.flags;
                case 4: {
                  var o = Qt.get();
                  return ((r.flags |= o), 0);
                }
                case 5: {
                  var o = Qt.get(),
                    i = 0;
                  return ((p()[(o + i) >> 1] = 2), 0);
                }
                case 6:
                case 7:
                  return 0;
                case 16:
                case 8:
                  return -28;
                case 9:
                  return (vn(28), -1);
                default:
                  return -28;
              }
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Rn(e, t) {
            if (x) return oa(5, 1, e, t);
            try {
              var n = Qt.getStreamFromFD(e);
              return Qt.doStat(jt.stat, n.path, t);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Ln = 9007199254740992,
            En = -9007199254740992;
          function kn(e) {
            return e < En || e > Ln ? NaN : Number(e);
          }
          function In(e, t) {
            if (x) return oa(6, 1, e, t);
            t = kn(t);
            try {
              return isNaN(t) ? 61 : (jt.ftruncate(e, t), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Tn = function (t, n, r) {
            return (
              z(
                typeof r == "number",
                "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
              ),
              Dt(t, m(), n, r)
            );
          };
          function Dn(e, t) {
            if (x) return oa(7, 1, e, t);
            try {
              if (t === 0) return -28;
              var n = jt.cwd(),
                r = Tt(n) + 1;
              return t < r ? -68 : (Tn(n, e, t), r);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function xn(e, t, n) {
            if (x) return oa(8, 1, e, t, n);
            try {
              var r = Qt.getStreamFromFD(e);
              r.getdents || (r.getdents = jt.readdir(r.path));
              for (
                var o = 280,
                  a = 0,
                  i = jt.llseek(r, 0, 1),
                  s = Math.floor(i / o);
                s < r.getdents.length && a + o <= n;
              ) {
                var u,
                  c,
                  d = r.getdents[s];
                if (d === ".") ((u = r.node.id), (c = 4));
                else if (d === "..") {
                  var m = jt.lookupPath(r.path, { parent: !0 });
                  ((u = m.node.id), (c = 4));
                } else {
                  var _ = jt.lookupNode(r.node, d);
                  ((u = _.id),
                    (c = jt.isChrdev(_.mode)
                      ? 2
                      : jt.isDir(_.mode)
                        ? 4
                        : jt.isLink(_.mode)
                          ? 10
                          : 8));
                }
                (z(u),
                  (ee[(t + a) >> 3] = BigInt(u)),
                  (ee[(t + a + 8) >> 3] = BigInt((s + 1) * o)),
                  (p()[(t + a + 16) >> 1] = 280),
                  (l()[(t + a + 18) >> 0] = c),
                  Tn(d, t + a + 19, 256),
                  (a += o),
                  (s += 1));
              }
              return (jt.llseek(r, s * o, 0), a);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function $n(e, t, n) {
            if (x) return oa(9, 1, e, t, n);
            Qt.varargs = n;
            try {
              var r = Qt.getStreamFromFD(e);
              switch (t) {
                case 21509:
                  return r.tty ? 0 : -59;
                case 21505: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tcgets) {
                    var o = r.tty.ops.ioctl_tcgets(r),
                      a = Qt.get();
                    ((f()[a >> 2] = o.c_iflag || 0),
                      (f()[(a + 4) >> 2] = o.c_oflag || 0),
                      (f()[(a + 8) >> 2] = o.c_cflag || 0),
                      (f()[(a + 12) >> 2] = o.c_lflag || 0));
                    for (var i = 0; i < 32; i++)
                      l()[(a + i + 17) >> 0] = o.c_cc[i] || 0;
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
                      var a = Qt.get(),
                        s = f()[a >> 2],
                        u = f()[(a + 4) >> 2],
                        c = f()[(a + 8) >> 2],
                        d = f()[(a + 12) >> 2],
                        m = [],
                        i = 0;
                      i < 32;
                      i++
                    )
                      m.push(l()[(a + i + 17) >> 0]);
                    return r.tty.ops.ioctl_tcsets(r.tty, t, {
                      c_iflag: s,
                      c_oflag: u,
                      c_cflag: c,
                      c_lflag: d,
                      c_cc: m,
                    });
                  }
                  return 0;
                }
                case 21519: {
                  if (!r.tty) return -59;
                  var a = Qt.get();
                  return ((f()[a >> 2] = 0), 0);
                }
                case 21520:
                  return r.tty ? -28 : -59;
                case 21531: {
                  var a = Qt.get();
                  return jt.ioctl(r, t, a);
                }
                case 21523: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tiocgwinsz) {
                    var _ = r.tty.ops.ioctl_tiocgwinsz(r.tty),
                      a = Qt.get();
                    ((p()[a >> 1] = _[0]), (p()[(a + 2) >> 1] = _[1]));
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
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Pn(e, t) {
            if (x) return oa(10, 1, e, t);
            try {
              return ((e = Qt.getStr(e)), Qt.doStat(jt.lstat, e, t));
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Nn(e, t, n) {
            if (x) return oa(11, 1, e, t, n);
            try {
              return (
                (t = Qt.getStr(t)),
                (t = Qt.calculateAt(e, t)),
                (t = vt.normalize(t)),
                t[t.length - 1] === "/" && (t = t.substr(0, t.length - 1)),
                jt.mkdir(t, n, 0),
                0
              );
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Mn(e, t, n, r) {
            if (x) return oa(12, 1, e, t, n, r);
            try {
              t = Qt.getStr(t);
              var o = r & 256,
                a = r & 4096;
              return (
                (r = r & -6401),
                z(!r, "unknown flags in __syscall_newfstatat: " + r),
                (t = Qt.calculateAt(e, t, a)),
                Qt.doStat(o ? jt.lstat : jt.stat, t, n)
              );
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function wn(e, t, n, r) {
            if (x) return oa(13, 1, e, t, n, r);
            Qt.varargs = r;
            try {
              ((t = Qt.getStr(t)), (t = Qt.calculateAt(e, t)));
              var o = r ? Qt.get() : 0;
              return jt.open(t, n, o).fd;
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function An(e) {
            if (x) return oa(14, 1, e);
            try {
              return ((e = Qt.getStr(e)), jt.rmdir(e), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Fn(e, t) {
            if (x) return oa(15, 1, e, t);
            try {
              return ((e = Qt.getStr(e)), Qt.doStat(jt.stat, e, t));
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function On(e, t, n) {
            if (x) return oa(16, 1, e, t, n);
            try {
              return (
                (t = Qt.getStr(t)),
                (t = Qt.calculateAt(e, t)),
                n === 0
                  ? jt.unlink(t)
                  : n === 512
                    ? jt.rmdir(t)
                    : Ie("Invalid flags passed to unlinkat"),
                0
              );
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Bn(e) {
            var t = new WebAssembly.Exception(rn(), [e], { traceStack: !0 });
            if (((t.message = cn(t)), t.stack)) {
              var n = t.stack.split("\n");
              (n.splice(1, 1), (t.stack = n.join("\n")));
            }
            throw t;
          }
          function Wn(e) {
            if (e === null) return "null";
            var t = typeof e;
            return t === "object" || t === "array" || t === "function"
              ? e.toString()
              : "" + e;
          }
          function qn() {
            for (var e = new Array(256), t = 0; t < 256; ++t)
              e[t] = String.fromCharCode(t);
            Un = e;
          }
          var Un = void 0;
          function Vn(e) {
            for (var t = "", n = e; m()[n]; ) t += Un[m()[n++]];
            return t;
          }
          var Hn = {},
            Gn = {},
            zn = {},
            jn = void 0;
          function Kn(e) {
            throw new jn(e);
          }
          var Qn = void 0;
          function Xn(e) {
            throw new Qn(e);
          }
          function Yn(e, t, n) {
            e.forEach(function (e) {
              zn[e] = t;
            });
            function r(t) {
              var r = n(t);
              r.length !== e.length && Xn("Mismatched type converter count");
              for (var o = 0; o < e.length; ++o) Zn(e[o], r[o]);
            }
            var o = new Array(t.length),
              a = [],
              i = 0;
            (t.forEach(function (e, t) {
              Object.prototype.hasOwnProperty.call(Gn, e)
                ? (o[t] = Gn[e])
                : (a.push(e),
                  Object.prototype.hasOwnProperty.call(Hn, e) || (Hn[e] = []),
                  Hn[e].push(function () {
                    ((o[t] = Gn[e]), ++i, i === a.length && r(o));
                  }));
            }),
              a.length === 0 && r(o));
          }
          function Jn(e, t, n) {
            n === void 0 && (n = {});
            var r = t.name;
            if (
              (e ||
                Kn(
                  'type "' +
                    r +
                    '" must have a positive integer typeid pointer',
                ),
              Object.prototype.hasOwnProperty.call(Gn, e))
            ) {
              if (n.ignoreDuplicateRegistrations) return;
              Kn("Cannot register type '" + r + "' twice");
            }
            if (
              ((Gn[e] = t),
              delete zn[e],
              Object.prototype.hasOwnProperty.call(Hn, e))
            ) {
              var o = Hn[e];
              (delete Hn[e],
                o.forEach(function (e) {
                  return e();
                }));
            }
          }
          function Zn(e, t, n) {
            if ((n === void 0 && (n = {}), !("argPackAdvance" in t)))
              throw new TypeError(
                "registerType registeredInstance requires argPackAdvance",
              );
            return Jn(e, t, n);
          }
          function er(e, t, n) {
            switch (t) {
              case 0:
                return n
                  ? function (t) {
                      return l()[t];
                    }
                  : function (t) {
                      return m()[t];
                    };
              case 1:
                return n
                  ? function (t) {
                      return p()[t >> 1];
                    }
                  : function (t) {
                      return _()[t >> 1];
                    };
              case 2:
                return n
                  ? function (t) {
                      return f()[t >> 2];
                    }
                  : function (t) {
                      return g()[t >> 2];
                    };
              case 3:
                return n
                  ? function (t) {
                      return ee[t >> 3];
                    }
                  : function (t) {
                      return te[t >> 3];
                    };
              default:
                throw new TypeError("Unknown integer type: " + e);
            }
          }
          function tr(e, t, n, r, o) {
            t = Vn(t);
            var a = nr(n),
              i = t.indexOf("u") != -1;
            (i && (o = (BigInt(1) << BigInt(64)) - BigInt(1)),
              Zn(e, {
                name: t,
                fromWireType: function (t) {
                  return t;
                },
                toWireType: function (n, a) {
                  if (typeof a != "bigint" && typeof a != "number")
                    throw new TypeError(
                      'Cannot convert "' + Wn(a) + '" to ' + this.name,
                    );
                  if (a < r || a > o)
                    throw new TypeError(
                      'Passing a number "' +
                        Wn(a) +
                        '" from JS side to C/C++ side to an argument of type "' +
                        t +
                        '", which is outside the valid range [' +
                        r +
                        ", " +
                        o +
                        "]!",
                    );
                  return a;
                },
                argPackAdvance: 8,
                readValueFromPointer: er(t, a, !i),
                destructorFunction: null,
              }));
          }
          function nr(e) {
            switch (e) {
              case 1:
                return 0;
              case 2:
                return 1;
              case 4:
                return 2;
              case 8:
                return 3;
              default:
                throw new TypeError("Unknown type size: " + e);
            }
          }
          function rr(e, t, n, r, o) {
            var a = nr(n);
            ((t = Vn(t)),
              Zn(e, {
                name: t,
                fromWireType: function (t) {
                  return !!t;
                },
                toWireType: function (t, n) {
                  return n ? r : o;
                },
                argPackAdvance: 8,
                readValueFromPointer: function (r) {
                  var e;
                  if (n === 1) e = l();
                  else if (n === 2) e = p();
                  else if (n === 4) e = f();
                  else throw new TypeError("Unknown boolean type size: " + t);
                  return this.fromWireType(e[r >> a]);
                },
                destructorFunction: null,
                jsType: "boolean",
              }));
          }
          function or(e) {
            if (!(this instanceof $r) || !(e instanceof $r)) return !1;
            for (
              var t = this.$$.ptrType.registeredClass,
                n = this.$$.ptr,
                r = e.$$.ptrType.registeredClass,
                o = e.$$.ptr;
              t.baseClass;
            )
              ((n = t.upcast(n)), (t = t.baseClass));
            for (; r.baseClass; ) ((o = r.upcast(o)), (r = r.baseClass));
            return t === r && n === o;
          }
          function ar(e) {
            return {
              count: e.count,
              deleteScheduled: e.deleteScheduled,
              preservePointerOnDelete: e.preservePointerOnDelete,
              ptr: e.ptr,
              ptrType: e.ptrType,
              smartPtr: e.smartPtr,
              smartPtrType: e.smartPtrType,
            };
          }
          function ir(e) {
            function t(e) {
              return e.$$.ptrType.registeredClass.name;
            }
            Kn(t(e) + " instance already deleted");
          }
          var lr = !1;
          function sr(e) {}
          function ur(e) {
            e.smartPtr
              ? e.smartPtrType.rawDestructor(e.smartPtr)
              : e.ptrType.registeredClass.rawDestructor(e.ptr);
          }
          function cr(e) {
            e.count.value -= 1;
            var t = e.count.value === 0;
            t && ur(e);
          }
          function dr(e, t, n) {
            if (t === n) return e;
            if (n.baseClass === void 0) return null;
            var r = dr(e, t, n.baseClass);
            return r === null ? null : n.downcast(r);
          }
          var mr = {};
          function pr() {
            return Object.keys(br).length;
          }
          function _r() {
            var e = [];
            for (var t in br)
              Object.prototype.hasOwnProperty.call(br, t) && e.push(br[t]);
            return e;
          }
          var fr = [];
          function gr() {
            for (; fr.length; ) {
              var e = fr.pop();
              ((e.$$.deleteScheduled = !1), e.delete());
            }
          }
          var hr = void 0;
          function yr(e) {
            ((hr = e), fr.length && hr && hr(gr));
          }
          function Cr() {
            ((C.getInheritedInstanceCount = pr),
              (C.getLiveInheritedInstances = _r),
              (C.flushPendingDeletes = gr),
              (C.setDelayFunction = yr));
          }
          var br = {};
          function vr(e, t) {
            for (
              t === void 0 && Kn("ptr should not be undefined");
              e.baseClass;
            )
              ((t = e.upcast(t)), (e = e.baseClass));
            return t;
          }
          function Sr(e, t) {
            return ((t = vr(e, t)), br[t]);
          }
          function Rr(e, t) {
            (!t.ptrType || !t.ptr) &&
              Xn("makeClassHandle requires ptr and ptrType");
            var n = !!t.smartPtrType,
              r = !!t.smartPtr;
            return (
              n !== r && Xn("Both smartPtrType and smartPtr must be specified"),
              (t.count = { value: 1 }),
              Er(Object.create(e, { $$: { value: t } }))
            );
          }
          function Lr(e) {
            var t = this.getPointee(e);
            if (!t) return (this.destructor(e), null);
            var n = Sr(this.registeredClass, t);
            if (n !== void 0) {
              if (n.$$.count.value === 0)
                return ((n.$$.ptr = t), (n.$$.smartPtr = e), n.clone());
              var r = n.clone();
              return (this.destructor(e), r);
            }
            function o() {
              return this.isSmartPointer
                ? Rr(this.registeredClass.instancePrototype, {
                    ptrType: this.pointeeType,
                    ptr: t,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : Rr(this.registeredClass.instancePrototype, {
                    ptrType: this,
                    ptr: e,
                  });
            }
            var a = this.registeredClass.getActualType(t),
              i = mr[a];
            if (!i) return o.call(this);
            var l;
            this.isConst ? (l = i.constPointerType) : (l = i.pointerType);
            var s = dr(t, this.registeredClass, l.registeredClass);
            return s === null
              ? o.call(this)
              : this.isSmartPointer
                ? Rr(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : Rr(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                  });
          }
          var Er = function (t) {
            return typeof FinalizationRegistry == "undefined"
              ? ((Er = function (t) {
                  return t;
                }),
                t)
              : ((lr = new FinalizationRegistry(function (e) {
                  (e.leakWarning.stack.replace(/^Error: /, ""), cr(e.$$));
                })),
                (Er = function (t) {
                  var e = t.$$,
                    n = !!e.smartPtr;
                  if (n) {
                    var r = { $$: e },
                      o = e.ptrType.registeredClass;
                    ((r.leakWarning = new Error(
                      "Embind found a leaked C++ instance " +
                        o.name +
                        " <" +
                        Zt(e.ptr) +
                        ">.\nWe'll free it automatically in this case, but this functionality is not reliable across various environments.\nMake sure to invoke .delete() manually once you're done with the instance instead.\nOriginally allocated",
                    )),
                      "captureStackTrace" in Error &&
                        Error.captureStackTrace(r.leakWarning, Lr),
                      lr.register(t, r, t));
                  }
                  return t;
                }),
                (sr = function (t) {
                  return lr.unregister(t);
                }),
                Er(t));
          };
          function kr() {
            if ((this.$$.ptr || ir(this), this.$$.preservePointerOnDelete))
              return ((this.$$.count.value += 1), this);
            var e = Er(
              Object.create(Object.getPrototypeOf(this), {
                $$: { value: ar(this.$$) },
              }),
            );
            return ((e.$$.count.value += 1), (e.$$.deleteScheduled = !1), e);
          }
          function Ir() {
            (this.$$.ptr || ir(this),
              this.$$.deleteScheduled &&
                !this.$$.preservePointerOnDelete &&
                Kn("Object already scheduled for deletion"),
              sr(this),
              cr(this.$$),
              this.$$.preservePointerOnDelete ||
                ((this.$$.smartPtr = void 0), (this.$$.ptr = void 0)));
          }
          function Tr() {
            return !this.$$.ptr;
          }
          function Dr() {
            return (
              this.$$.ptr || ir(this),
              this.$$.deleteScheduled &&
                !this.$$.preservePointerOnDelete &&
                Kn("Object already scheduled for deletion"),
              fr.push(this),
              fr.length === 1 && hr && hr(gr),
              (this.$$.deleteScheduled = !0),
              this
            );
          }
          function xr() {
            (($r.prototype.isAliasOf = or),
              ($r.prototype.clone = kr),
              ($r.prototype.delete = Ir),
              ($r.prototype.isDeleted = Tr),
              ($r.prototype.deleteLater = Dr));
          }
          function $r() {}
          var Pr = 48,
            Nr = 57;
          function Mr(e) {
            if (e === void 0) return "_unknown";
            e = e.replace(/[^a-zA-Z0-9_]/g, "$");
            var t = e.charCodeAt(0);
            return t >= Pr && t <= Nr ? "_" + e : e;
          }
          function wr(e, t) {
            var n;
            return (
              (e = Mr(e)),
              ((n = {}),
              (n[e] = function () {
                return t.apply(this, arguments);
              }),
              n)[e]
            );
          }
          function Ar(e, t, n) {
            if (e[t].overloadTable === void 0) {
              var r = e[t];
              ((e[t] = function () {
                return (
                  Object.prototype.hasOwnProperty.call(
                    e[t].overloadTable,
                    arguments.length,
                  ) ||
                    Kn(
                      "Function '" +
                        n +
                        "' called with an invalid number of arguments (" +
                        arguments.length +
                        ") - expects one of (" +
                        e[t].overloadTable +
                        ")!",
                    ),
                  e[t].overloadTable[arguments.length].apply(this, arguments)
                );
              }),
                (e[t].overloadTable = []),
                (e[t].overloadTable[r.argCount] = r));
            }
          }
          function Fr(e, t, n) {
            Object.prototype.hasOwnProperty.call(C, e)
              ? ((n === void 0 ||
                  (C[e].overloadTable !== void 0 &&
                    C[e].overloadTable[n] !== void 0)) &&
                  Kn("Cannot register public name '" + e + "' twice"),
                Ar(C, e, e),
                Object.prototype.hasOwnProperty.call(C, n) &&
                  Kn(
                    "Cannot register multiple overloads of a function with the same number of arguments (" +
                      n +
                      ")!",
                  ),
                (C[e].overloadTable[n] = t))
              : ((C[e] = t), n !== void 0 && (C[e].numArguments = n));
          }
          function Or(e, t, n, r, o, a, i, l) {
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
          function Br(e, t, n) {
            for (; t !== n; )
              (t.upcast ||
                Kn(
                  "Expected null or instance of " +
                    n.name +
                    ", got an instance of " +
                    t.name,
                ),
                (e = t.upcast(e)),
                (t = t.baseClass));
            return e;
          }
          function Wr(e, t) {
            if (t === null)
              return (
                this.isReference && Kn("null is not a valid " + this.name),
                0
              );
            (t.$$ || Kn('Cannot pass "' + Wn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                Kn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = Br(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function qr(e, t) {
            var n;
            if (t === null)
              return (
                this.isReference && Kn("null is not a valid " + this.name),
                this.isSmartPointer
                  ? ((n = this.rawConstructor()),
                    e !== null && e.push(this.rawDestructor, n),
                    n)
                  : 0
              );
            (t.$$ || Kn('Cannot pass "' + Wn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                Kn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              !this.isConst &&
                t.$$.ptrType.isConst &&
                Kn(
                  "Cannot convert argument of type " +
                    (t.$$.smartPtrType
                      ? t.$$.smartPtrType.name
                      : t.$$.ptrType.name) +
                    " to parameter type " +
                    this.name,
                ));
            var r = t.$$.ptrType.registeredClass;
            if (
              ((n = Br(t.$$.ptr, r, this.registeredClass)), this.isSmartPointer)
            )
              switch (
                (t.$$.smartPtr === void 0 &&
                  Kn("Passing raw pointer to smart pointer is illegal"),
                this.sharingPolicy)
              ) {
                case 0:
                  t.$$.smartPtrType === this
                    ? (n = t.$$.smartPtr)
                    : Kn(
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
                      _o.toHandle(function () {
                        o.delete();
                      }),
                    )),
                      e !== null && e.push(this.rawDestructor, n));
                  }
                  break;
                default:
                  Kn("Unsupporting sharing policy");
              }
            return n;
          }
          function Ur(e, t) {
            if (t === null)
              return (
                this.isReference && Kn("null is not a valid " + this.name),
                0
              );
            (t.$$ || Kn('Cannot pass "' + Wn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                Kn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              t.$$.ptrType.isConst &&
                Kn(
                  "Cannot convert argument of type " +
                    t.$$.ptrType.name +
                    " to parameter type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = Br(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function Vr(e) {
            return this.fromWireType(f()[e >> 2]);
          }
          function Hr(e) {
            return (this.rawGetPointee && (e = this.rawGetPointee(e)), e);
          }
          function Gr(e) {
            this.rawDestructor && this.rawDestructor(e);
          }
          function zr(e) {
            e !== null && e.delete();
          }
          function jr() {
            ((Kr.prototype.getPointee = Hr),
              (Kr.prototype.destructor = Gr),
              (Kr.prototype.argPackAdvance = 8),
              (Kr.prototype.readValueFromPointer = Vr),
              (Kr.prototype.deleteObject = zr),
              (Kr.prototype.fromWireType = Lr));
          }
          function Kr(e, t, n, r, o, a, i, l, s, u, c) {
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
                  ? ((this.toWireType = Wr), (this.destructorFunction = null))
                  : ((this.toWireType = Ur), (this.destructorFunction = null))
                : (this.toWireType = qr));
          }
          function Qr(e, t, n) {
            (Object.prototype.hasOwnProperty.call(C, e) ||
              Xn("Replacing nonexistant public symbol"),
              C[e].overloadTable !== void 0 && n !== void 0
                ? (C[e].overloadTable[n] = t)
                : ((C[e] = t), (C[e].argCount = n)));
          }
          function Xr(e, t) {
            e = Vn(e);
            function n() {
              return mn(t);
            }
            var r = n();
            return (
              typeof r != "function" &&
                Kn("unknown function pointer with signature " + e + ": " + t),
              r
            );
          }
          function Yr(e, t) {
            var n = wr(t, function (e) {
              ((this.name = t), (this.message = e));
              var n = new Error(e).stack;
              n !== void 0 &&
                (this.stack =
                  this.toString() + "\n" + n.replace(/^Error(:[^\n]*)?\n/, ""));
            });
            return (
              (n.prototype = Object.create(e.prototype)),
              (n.prototype.constructor = n),
              (n.prototype.toString = function () {
                return this.message === void 0
                  ? this.name
                  : this.name + ": " + this.message;
              }),
              n
            );
          }
          var Jr = void 0;
          function Zr(e) {
            var t = $i(e),
              n = Vn(t);
            return (hi(t), n);
          }
          function eo(e, t) {
            var n = [],
              r = {};
            function o(e) {
              if (!r[e] && !Gn[e]) {
                if (zn[e]) {
                  zn[e].forEach(o);
                  return;
                }
                (n.push(e), (r[e] = !0));
              }
            }
            throw (t.forEach(o), new Jr(e + ": " + n.map(Zr).join([", "])));
          }
          function to(e, t, n, r, o, a, i, l, s, u, c, d, m) {
            ((c = Vn(c)),
              (a = Xr(o, a)),
              l && (l = Xr(i, l)),
              u && (u = Xr(s, u)),
              (m = Xr(d, m)));
            var p = Mr(c);
            (Fr(p, function () {
              eo("Cannot construct " + c + " due to unbound types", [r]);
            }),
              Yn([e, t, n], r ? [r] : [], function (t) {
                t = t[0];
                var n, o;
                r
                  ? ((n = t.registeredClass), (o = n.instancePrototype))
                  : (o = $r.prototype);
                var i = wr(p, function () {
                    if (Object.getPrototypeOf(this) !== s)
                      throw new jn("Use 'new' to construct " + c);
                    if (d.constructor_body === void 0)
                      throw new jn(c + " has no accessible constructor");
                    var e = d.constructor_body[arguments.length];
                    if (e === void 0)
                      throw new jn(
                        "Tried to invoke ctor of " +
                          c +
                          " with invalid number of parameters (" +
                          arguments.length +
                          ") - expected (" +
                          Object.keys(d.constructor_body).toString() +
                          ") parameters instead!",
                      );
                    return e.apply(this, arguments);
                  }),
                  s = Object.create(o, { constructor: { value: i } });
                i.prototype = s;
                var d = new Or(c, i, s, m, n, a, l, u);
                d.baseClass &&
                  (d.baseClass.__derivedClasses === void 0 &&
                    (d.baseClass.__derivedClasses = []),
                  d.baseClass.__derivedClasses.push(d));
                var _ = new Kr(c, d, !0, !1, !1),
                  f = new Kr(c + "*", d, !1, !1, !1),
                  g = new Kr(c + " const*", d, !1, !0, !1);
                return (
                  (mr[e] = { pointerType: f, constPointerType: g }),
                  Qr(p, i),
                  [_, f, g]
                );
              }));
          }
          function no(e, t) {
            for (var n = [], r = 0; r < e; r++) n.push(g()[(t + r * 4) >> 2]);
            return n;
          }
          function ro(e) {
            for (; e.length; ) {
              var t = e.pop(),
                n = e.pop();
              n(t);
            }
          }
          function oo(e, t, n, r, o, a) {
            var i = t.length;
            (i < 2 &&
              Kn(
                "argTypes array size mismatch! Must at least get return value and 'this' types!",
              ),
              z(!a, "Async bindings are only supported with JSPI."));
            for (
              var l = t[1] !== null && n !== null, s = !1, u = 1;
              u < t.length;
              ++u
            )
              if (t[u] !== null && t[u].destructorFunction === void 0) {
                s = !0;
                break;
              }
            var c = t[0].name !== "void",
              d = i - 2,
              m = new Array(d),
              p = [],
              _ = [];
            return function () {
              (arguments.length !== d &&
                Kn(
                  "function " +
                    e +
                    " called with " +
                    arguments.length +
                    " arguments, expected " +
                    d +
                    " args!",
                ),
                (_.length = 0));
              var n;
              ((p.length = l ? 2 : 1),
                (p[0] = o),
                l && ((n = t[1].toWireType(_, this)), (p[1] = n)));
              for (var a = 0; a < d; ++a)
                ((m[a] = t[a + 2].toWireType(_, arguments[a])), p.push(m[a]));
              var i = r.apply(null, p);
              function u(e) {
                if (s) ro(_);
                else
                  for (var r = l ? 1 : 2; r < t.length; r++) {
                    var o = r === 1 ? n : m[r - 2];
                    t[r].destructorFunction !== null &&
                      t[r].destructorFunction(o);
                  }
                if (c) return t[0].fromWireType(e);
              }
              return u(i);
            };
          }
          function ao(e, t, n, r, o, a) {
            z(t > 0);
            var i = no(t, n);
            ((o = Xr(r, o)),
              Yn([], [e], function (e) {
                e = e[0];
                var n = "constructor " + e.name;
                if (
                  (e.registeredClass.constructor_body === void 0 &&
                    (e.registeredClass.constructor_body = []),
                  e.registeredClass.constructor_body[t - 1] !== void 0)
                )
                  throw new jn(
                    "Cannot register multiple constructors with identical number of parameters (" +
                      (t - 1) +
                      ") for class '" +
                      e.name +
                      "'! Overload resolution is currently only performed using the parameter count, not actual type info!",
                  );
                return (
                  (e.registeredClass.constructor_body[t - 1] = function () {
                    eo(
                      "Cannot construct " + e.name + " due to unbound types",
                      i,
                    );
                  }),
                  Yn([], i, function (r) {
                    return (
                      r.splice(1, 0, null),
                      (e.registeredClass.constructor_body[t - 1] = oo(
                        n,
                        r,
                        null,
                        o,
                        a,
                      )),
                      []
                    );
                  }),
                  []
                );
              }));
          }
          function io(e, t, n, r, o, a, i, l, s) {
            var u = no(n, r);
            ((t = Vn(t)),
              (a = Xr(o, a)),
              Yn([], [e], function (e) {
                e = e[0];
                var r = e.name + "." + t;
                (t.startsWith("@@") && (t = Symbol[t.substring(2)]),
                  l && e.registeredClass.pureVirtualFunctions.push(t));
                function o() {
                  eo("Cannot call " + r + " due to unbound types", u);
                }
                var c = e.registeredClass.instancePrototype,
                  d = c[t];
                return (
                  d === void 0 ||
                  (d.overloadTable === void 0 &&
                    d.className !== e.name &&
                    d.argCount === n - 2)
                    ? ((o.argCount = n - 2), (o.className = e.name), (c[t] = o))
                    : (Ar(c, t, r), (c[t].overloadTable[n - 2] = o)),
                  Yn([], u, function (o) {
                    var l = oo(r, o, e, a, i, s);
                    return (
                      c[t].overloadTable === void 0
                        ? ((l.argCount = n - 2), (c[t] = l))
                        : (c[t].overloadTable[n - 2] = l),
                      []
                    );
                  }),
                  []
                );
              }));
          }
          function lo() {
            Object.assign(so.prototype, {
              get: function (t) {
                return (
                  z(this.allocated[t] !== void 0, "invalid handle: " + t),
                  this.allocated[t]
                );
              },
              has: function (t) {
                return this.allocated[t] !== void 0;
              },
              allocate: function (t) {
                var e = this.freelist.pop() || this.allocated.length;
                return ((this.allocated[e] = t), e);
              },
              free: function (t) {
                (z(this.allocated[t] !== void 0),
                  (this.allocated[t] = void 0),
                  this.freelist.push(t));
              },
            });
          }
          function so() {
            ((this.allocated = [void 0]), (this.freelist = []));
          }
          var uo = new so();
          function co(e) {
            e >= uo.reserved && --uo.get(e).refcount === 0 && uo.free(e);
          }
          function mo() {
            for (var e = 0, t = uo.reserved; t < uo.allocated.length; ++t)
              uo.allocated[t] !== void 0 && ++e;
            return e;
          }
          function po() {
            (uo.allocated.push(
              { value: void 0 },
              { value: null },
              { value: !0 },
              { value: !1 },
            ),
              (uo.reserved = uo.allocated.length),
              (C.count_emval_handles = mo));
          }
          var _o = {
            toValue: function (t) {
              return (
                t || Kn("Cannot use deleted val. handle = " + t),
                uo.get(t).value
              );
            },
            toHandle: function (t) {
              switch (t) {
                case void 0:
                  return 1;
                case null:
                  return 2;
                case !0:
                  return 3;
                case !1:
                  return 4;
                default:
                  return uo.allocate({ refcount: 1, value: t });
              }
            },
          };
          function fo(e, t) {
            ((t = Vn(t)),
              Zn(e, {
                name: t,
                fromWireType: function (t) {
                  var e = _o.toValue(t);
                  return (co(t), e);
                },
                toWireType: function (t, n) {
                  return _o.toHandle(n);
                },
                argPackAdvance: 8,
                readValueFromPointer: Vr,
                destructorFunction: null,
              }));
          }
          function go(e, t) {
            switch (t) {
              case 2:
                return function (e) {
                  return this.fromWireType(h()[e >> 2]);
                };
              case 3:
                return function (e) {
                  return this.fromWireType(y()[e >> 3]);
                };
              default:
                throw new TypeError("Unknown float type: " + e);
            }
          }
          function ho(e, t, n) {
            var r = nr(n);
            ((t = Vn(t)),
              Zn(e, {
                name: t,
                fromWireType: function (t) {
                  return t;
                },
                toWireType: function (t, n) {
                  if (typeof n != "number" && typeof n != "boolean")
                    throw new TypeError(
                      "Cannot convert " + Wn(n) + " to " + this.name,
                    );
                  return n;
                },
                argPackAdvance: 8,
                readValueFromPointer: go(t, r),
                destructorFunction: null,
                jsType: "number",
              }));
          }
          function yo(e, t, n, r, o, a, i) {
            var l = no(t, n);
            ((e = Vn(e)),
              (o = Xr(r, o)),
              Fr(
                e,
                function () {
                  eo("Cannot call " + e + " due to unbound types", l);
                },
                t - 1,
              ),
              Yn([], l, function (n) {
                var r = [n[0], null].concat(n.slice(1));
                return (
                  Qr(e, oo(e, r, null, o, a, i), t - 1),
                  C.__WA_INVOKER_FUNCS == null &&
                    (C.__WA_INVOKER_FUNCS = new Map()),
                  C.__WA_INVOKER_FUNCS.set(e, {
                    argTypes: n.slice(1),
                    returnType: n[0],
                  }),
                  []
                );
              }));
          }
          function Co(e, t, n, r, o) {
            ((t = Vn(t)), o === -1 && (o = 4294967295));
            var a = nr(n),
              i = function (t) {
                return t;
              };
            if (r === 0) {
              var l = 32 - 8 * n;
              i = function (t) {
                return (t << l) >>> l;
              };
            }
            var s = t.includes("unsigned"),
              u = function (n, a) {
                if (typeof n != "number" && typeof n != "boolean")
                  throw new TypeError('Cannot convert "' + Wn(n) + '" to ' + a);
                if (n < r || n > o)
                  throw new TypeError(
                    'Passing a number "' +
                      Wn(n) +
                      '" from JS side to C/C++ side to an argument of type "' +
                      t +
                      '", which is outside the valid range [' +
                      r +
                      ", " +
                      o +
                      "]!",
                  );
              },
              c;
            (s
              ? (c = function (t, n) {
                  return (u(n, this.name), n >>> 0);
                })
              : (c = function (t, n) {
                  return (u(n, this.name), n);
                }),
              Zn(e, {
                name: t,
                fromWireType: i,
                toWireType: c,
                argPackAdvance: 8,
                readValueFromPointer: er(t, a, r !== 0),
                destructorFunction: null,
                jsType: "number",
              }));
          }
          function bo(e, t, n) {
            var r = [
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
              o = r[t];
            function a(e) {
              e = e >> 2;
              var t = g(),
                n = t[e],
                r = t[e + 1];
              return new o(t.buffer, r, n);
            }
            ((n = Vn(n)),
              Zn(
                e,
                {
                  name: n,
                  fromWireType: a,
                  argPackAdvance: 8,
                  readValueFromPointer: a,
                },
                { ignoreDuplicateRegistrations: !0 },
              ));
          }
          function vo(e, t) {
            t = Vn(t);
            var n = t === "std::string";
            Zn(e, {
              name: t,
              fromWireType: function (t) {
                var e = g()[t >> 2],
                  r = t + 4,
                  o;
                if (n)
                  for (var a = r, i = 0; i <= e; ++i) {
                    var l = r + i;
                    if (i == e || m()[l] == 0) {
                      var s = l - a,
                        u = Kt(a, s);
                      (o === void 0 ? (o = u) : ((o += "\0"), (o += u)),
                        (a = l + 1));
                    }
                  }
                else {
                  for (var c = new Array(e), i = 0; i < e; ++i)
                    c[i] = String.fromCharCode(m()[r + i]);
                  o = c.join("");
                }
                return (hi(t), o);
              },
              toWireType: function (t, r) {
                r instanceof ArrayBuffer && (r = new Uint8Array(r));
                var e,
                  o = typeof r == "string";
                (o ||
                  r instanceof Uint8Array ||
                  r instanceof Uint8ClampedArray ||
                  r instanceof Int8Array ||
                  Kn("Cannot pass non-string to std::string"),
                  n && o ? (e = Tt(r)) : (e = r.length));
                var a = yi(4 + e + 1),
                  i = a + 4;
                if (((g()[a >> 2] = e), n && o)) Tn(r, i, e + 1);
                else if (o)
                  for (var l = 0; l < e; ++l) {
                    var s = r.charCodeAt(l);
                    (s > 255 &&
                      (hi(i),
                      Kn(
                        "String has UTF-16 code units that do not fit in 8 bits",
                      )),
                      (m()[i + l] = s));
                  }
                else for (var l = 0; l < e; ++l) m()[i + l] = r[l];
                return (t !== null && t.push(hi, a), a);
              },
              argPackAdvance: 8,
              readValueFromPointer: Vr,
              destructorFunction: function (t) {
                hi(t);
              },
              jsType: "string",
            });
          }
          var So =
              typeof TextDecoder != "undefined"
                ? new TextDecoder("utf-16le")
                : void 0,
            Ro = function (t, n) {
              z(
                t % 2 == 0,
                "Pointer passed to UTF16ToString must be aligned to two bytes!",
              );
              for (var e = t, r = e >> 1, o = r + n / 2; !(r >= o) && _()[r]; )
                ++r;
              if (((e = r << 1), e - t > 32 && So))
                return So.decode(m().slice(t, e));
              for (var a = "", i = 0; !(i >= n / 2); ++i) {
                var l = p()[(t + i * 2) >> 1];
                if (l == 0) break;
                a += String.fromCharCode(l);
              }
              return a;
            },
            Lo = function (t, n, r) {
              if (
                (z(
                  n % 2 == 0,
                  "Pointer passed to stringToUTF16 must be aligned to two bytes!",
                ),
                z(
                  typeof r == "number",
                  "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
                ),
                r === void 0 && (r = 2147483647),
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
                ((p()[n >> 1] = i), (n += 2));
              }
              return ((p()[n >> 1] = 0), n - e);
            },
            Eo = function (t) {
              return t.length * 2;
            },
            ko = function (t, n) {
              z(
                t % 4 == 0,
                "Pointer passed to UTF32ToString must be aligned to four bytes!",
              );
              for (var e = 0, r = ""; !(e >= n / 4); ) {
                var o = f()[(t + e * 4) >> 2];
                if (o == 0) break;
                if ((++e, o >= 65536)) {
                  var a = o - 65536;
                  r += String.fromCharCode(
                    55296 | (a >> 10),
                    56320 | (a & 1023),
                  );
                } else r += String.fromCharCode(o);
              }
              return r;
            },
            Io = function (t, n, r) {
              if (
                (z(
                  n % 4 == 0,
                  "Pointer passed to stringToUTF32 must be aligned to four bytes!",
                ),
                z(
                  typeof r == "number",
                  "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
                ),
                r === void 0 && (r = 2147483647),
                r < 4)
              )
                return 0;
              for (var e = n, o = e + r - 4, a = 0; a < t.length; ++a) {
                var i = t.charCodeAt(a);
                if (i >= 55296 && i <= 57343) {
                  var l = t.charCodeAt(++a);
                  i = (65536 + ((i & 1023) << 10)) | (l & 1023);
                }
                if (((f()[n >> 2] = i), (n += 4), n + 4 > o)) break;
              }
              return ((f()[n >> 2] = 0), n - e);
            },
            To = function (t) {
              for (var e = 0, n = 0; n < t.length; ++n) {
                var r = t.charCodeAt(n);
                (r >= 55296 && r <= 57343 && ++n, (e += 4));
              }
              return e;
            },
            Do = function (t, n, r) {
              r = Vn(r);
              var e, o, a, i, l;
              (n === 2
                ? ((e = Ro),
                  (o = Lo),
                  (i = Eo),
                  (a = function () {
                    return _();
                  }),
                  (l = 1))
                : n === 4 &&
                  ((e = ko),
                  (o = Io),
                  (i = To),
                  (a = function () {
                    return g();
                  }),
                  (l = 2)),
                Zn(t, {
                  name: r,
                  fromWireType: function (r) {
                    for (
                      var t = g()[r >> 2], o = a(), i, s = r + 4, u = 0;
                      u <= t;
                      ++u
                    ) {
                      var c = r + 4 + u * n;
                      if (u == t || o[c >> l] == 0) {
                        var d = c - s,
                          m = e(s, d);
                        (i === void 0 ? (i = m) : ((i += "\0"), (i += m)),
                          (s = c + n));
                      }
                    }
                    return (hi(r), i);
                  },
                  toWireType: function (t, a) {
                    typeof a != "string" &&
                      Kn("Cannot pass non-string to C++ string type " + r);
                    var e = i(a),
                      s = yi(4 + e + n);
                    return (
                      (g()[s >> 2] = e >> l),
                      o(a, s + 4, e + n),
                      t !== null && t.push(hi, s),
                      s
                    );
                  },
                  argPackAdvance: 8,
                  readValueFromPointer: Vr,
                  destructorFunction: function (t) {
                    hi(t);
                  },
                }));
            };
          function xo(e, t) {
            ((t = Vn(t)),
              Zn(e, {
                isVoid: !0,
                name: t,
                argPackAdvance: 0,
                fromWireType: function () {},
                toWireType: function (t, n) {},
                jsType: "void",
              }));
          }
          var $o = !0,
            Po = function () {
              return $o;
            },
            No = function () {
              if (!pe())
                try {
                  x ? Ui(G) : Jt(G);
                } catch (e) {
                  en(e);
                }
            },
            Mo = function (t) {
              if (H) {
                O(
                  "user callback triggered after runtime exited or application aborted.  Ignoring.",
                );
                return;
              }
              try {
                (t(), No());
              } catch (e) {
                en(e);
              }
            };
          function wo(e) {
            if (typeof Atomics.waitAsync == "function") {
              var t = Atomics.waitAsync(f(), e >> 2, e);
              (z(t.async), t.value.then(Ao));
              var n = e + 128;
              Atomics.store(f(), n >> 2, 1);
            }
          }
          C.__emscripten_thread_mailbox_await = wo;
          var Ao = function () {
            var e = vi();
            e &&
              (wo(e),
              Mo(function () {
                return Vi();
              }));
          };
          C.checkMailbox = Ao;
          var Fo = function (t, n, r) {
            if (t == n)
              setTimeout(function () {
                return Ao();
              });
            else if (x)
              postMessage({
                targetThread: t,
                cmd: "checkMailbox",
                type: "cmd",
              });
            else {
              var e = tn.pthreads[t];
              if (!e) {
                O(
                  "Cannot send message to thread with ID " +
                    t +
                    ", unknown thread ID!",
                );
                return;
              }
              e.postMessage({ cmd: "checkMailbox", type: "cmd" });
            }
          };
          function Oo(e, t, n) {
            return (
              O(
                "emscripten_set_offscreencanvas_size: Build with -sOFFSCREENCANVAS_SUPPORT=1 to enable transferring canvases to pthreads.",
              ),
              -1
            );
          }
          function Bo(e) {}
          function Wo(e) {
            e > 4 && (uo.get(e).refcount += 1);
          }
          function qo(e, t) {
            var n = Gn[e];
            return (n === void 0 && Kn(t + " has unknown type " + Zr(e)), n);
          }
          function Uo(e, t) {
            e = qo(e, "_emval_take_value");
            var n = e.readValueFromPointer(t);
            return _o.toHandle(n);
          }
          function Vo(e, t) {
            ((e = kn(e)), (t = kn(t)));
            var n = new Date(e * 1e3);
            ((f()[t >> 2] = n.getUTCSeconds()),
              (f()[(t + 4) >> 2] = n.getUTCMinutes()),
              (f()[(t + 8) >> 2] = n.getUTCHours()),
              (f()[(t + 12) >> 2] = n.getUTCDate()),
              (f()[(t + 16) >> 2] = n.getUTCMonth()),
              (f()[(t + 20) >> 2] = n.getUTCFullYear() - 1900),
              (f()[(t + 24) >> 2] = n.getUTCDay()));
            var r = Date.UTC(n.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
              o = ((n.getTime() - r) / (1e3 * 60 * 60 * 24)) | 0;
            f()[(t + 28) >> 2] = o;
          }
          var Ho = function (t) {
              return t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0);
            },
            Go = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335],
            zo = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
            jo = function (t) {
              var e = Ho(t.getFullYear()),
                n = e ? Go : zo,
                r = n[t.getMonth()] + t.getDate() - 1;
              return r;
            };
          function Ko(e, t) {
            ((e = kn(e)), (t = kn(t)));
            var n = new Date(e * 1e3);
            ((f()[t >> 2] = n.getSeconds()),
              (f()[(t + 4) >> 2] = n.getMinutes()),
              (f()[(t + 8) >> 2] = n.getHours()),
              (f()[(t + 12) >> 2] = n.getDate()),
              (f()[(t + 16) >> 2] = n.getMonth()),
              (f()[(t + 20) >> 2] = n.getFullYear() - 1900),
              (f()[(t + 24) >> 2] = n.getDay()));
            var r = jo(n) | 0;
            ((f()[(t + 28) >> 2] = r),
              (f()[(t + 36) >> 2] = -(n.getTimezoneOffset() * 60)));
            var o = new Date(n.getFullYear(), 0, 1),
              a = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(),
              i = o.getTimezoneOffset(),
              l = (a != i && n.getTimezoneOffset() == Math.min(i, a)) | 0;
            f()[(t + 32) >> 2] = l;
          }
          var Qo = function (t) {
            t = kn(t);
            var e = (function () {
              var e = new Date(
                  f()[(t + 20) >> 2] + 1900,
                  f()[(t + 16) >> 2],
                  f()[(t + 12) >> 2],
                  f()[(t + 8) >> 2],
                  f()[(t + 4) >> 2],
                  f()[t >> 2],
                  0,
                ),
                n = f()[(t + 32) >> 2],
                r = e.getTimezoneOffset(),
                o = new Date(e.getFullYear(), 0, 1),
                a = new Date(e.getFullYear(), 6, 1).getTimezoneOffset(),
                i = o.getTimezoneOffset(),
                l = Math.min(i, a);
              if (n < 0) f()[(t + 32) >> 2] = +(a != i && l == r);
              else if (n > 0 != (l == r)) {
                var s = Math.max(i, a),
                  u = n > 0 ? l : s;
                e.setTime(e.getTime() + (u - r) * 6e4);
              }
              f()[(t + 24) >> 2] = e.getDay();
              var c = jo(e) | 0;
              return (
                (f()[(t + 28) >> 2] = c),
                (f()[t >> 2] = e.getSeconds()),
                (f()[(t + 4) >> 2] = e.getMinutes()),
                (f()[(t + 8) >> 2] = e.getHours()),
                (f()[(t + 12) >> 2] = e.getDate()),
                (f()[(t + 16) >> 2] = e.getMonth()),
                (f()[(t + 20) >> 2] = e.getYear()),
                e.getTime() / 1e3
              );
            })();
            return BigInt(e);
          };
          function Xo(e, t, n, r, o, a, i) {
            if (x) return oa(17, 1, e, t, n, r, o, a, i);
            ((e = kn(e)), (o = kn(o)), (a = kn(a)), (i = kn(i)));
            try {
              if (isNaN(o)) return 61;
              var l = Qt.getStreamFromFD(r),
                s = jt.mmap(l, e, o, t, n),
                u = s.ptr;
              return ((f()[a >> 2] = s.allocated), (g()[i >> 2] = u), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Yo(e, t, n, r, o, a) {
            if (x) return oa(18, 1, e, t, n, r, o, a);
            ((e = kn(e)), (t = kn(t)), (a = kn(a)));
            try {
              return isNaN(a)
                ? 61
                : (Qt.doMsync(e, Qt.getStreamFromFD(o), t, r, a), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Jo(e, t, n, r, o, a) {
            if (x) return oa(19, 1, e, t, n, r, o, a);
            ((e = kn(e)), (t = kn(t)), (a = kn(a)));
            try {
              if (isNaN(a)) return 61;
              var i = Qt.getStreamFromFD(o);
              (n & 2 && Qt.doMsync(e, i, t, r, a), jt.munmap(i));
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Zo = function (t) {
              var e = Tt(t) + 1,
                n = yi(e);
              return (n && Tn(t, n, e), n);
            },
            ea = function (t, n, r) {
              var e = new Date().getFullYear(),
                o = new Date(e, 0, 1),
                a = new Date(e, 6, 1),
                i = o.getTimezoneOffset(),
                l = a.getTimezoneOffset(),
                s = Math.max(i, l);
              ((g()[t >> 2] = s * 60), (f()[n >> 2] = +(i != l)));
              function u(e) {
                var t = e.toTimeString().match(/\(([A-Za-z ]+)\)$/);
                return t ? t[1] : "GMT";
              }
              var c = u(o),
                d = u(a),
                m = Zo(c),
                p = Zo(d);
              l < i
                ? ((g()[r >> 2] = m), (g()[(r + 4) >> 2] = p))
                : ((g()[r >> 2] = p), (g()[(r + 4) >> 2] = m));
            },
            ta = function () {
              Ie("native code called abort()");
            },
            na = [],
            ra = function (t, n) {
              (z(Array.isArray(na)), z(n % 16 == 0), (na.length = 0));
              var e;
              for (n >>= 2; (e = m()[t++]); ) {
                var r = String.fromCharCode(e),
                  o = ["d", "f", "i"];
                (o.push("j"),
                  z(
                    o.includes(r),
                    "Invalid character " +
                      e +
                      '("' +
                      r +
                      '") in readEmAsmArgs! Use only [' +
                      o +
                      '], and do not specify "v" for void return argument.',
                  ),
                  (n += (e != 105) & n),
                  na.push(e == 105 ? f()[n] : (e == 106 ? ee : y())[n++ >> 1]),
                  ++n);
              }
              return na;
            };
          function oa(e, t) {
            var n = arguments.length - 2,
              r = arguments,
              o = 19;
            if (n > o)
              throw (
                "proxyToMainThread: Too many arguments " +
                n +
                " to proxied function idx=" +
                e +
                ", maximum supported is " +
                o
              );
            return sn(function () {
              for (
                var o = n * 2, a = Xi(o * 8), i = a >> 3, l = 0;
                l < n;
                l++
              ) {
                var s = r[2 + l];
                typeof s == "bigint"
                  ? ((ee[i + 2 * l] = BigInt(1)), (ee[i + 2 * l + 1] = s))
                  : ((ee[i + 2 * l] = BigInt(0)), (y()[i + 2 * l + 1] = s));
              }
              return Fi(e, o, a, t);
            });
          }
          var aa = function (t, n, r, o) {
              var e = ra(n, r);
              return x
                ? oa.apply(null, [-1 - t, o].concat(e))
                : (Object.prototype.hasOwnProperty.call(Ge, t) ||
                    Ie("No EM_ASM constant found at address " + t),
                  Ge[t].apply(null, e));
            },
            ia = function (t, n, r) {
              return aa(t, n, r, 0);
            },
            la = function (t, n, r) {
              var e = ra(n, r);
              return (
                Object.prototype.hasOwnProperty.call(Ge, t) ||
                  Ie("No EM_ASM constant found at address " + t),
                Ge[t].apply(null, e)
              );
            },
            sa = function (t, n, r) {
              return la(t, n, r);
            },
            ua = function (t, n, r) {
              return la(t, n, r);
            },
            ca = function () {
              me += 1;
            },
            da = function () {
              (z(me > 0), (me -= 1));
            },
            ma = function (t, n) {
              return (
                ca(),
                setTimeout(function () {
                  (da(), Mo(t));
                }, n)
              );
            };
          function pa(e, t) {
            if (
              ((ga.mainLoop.timingMode = e),
              (ga.mainLoop.timingValue = t),
              !ga.mainLoop.func)
            )
              return (
                O(
                  "emscripten_set_main_loop_timing: Cannot set timing mode for main loop since a main loop does not exist! Call emscripten_set_main_loop first to set one up.",
                ),
                1
              );
            if (
              (ga.mainLoop.running || (ca(), (ga.mainLoop.running = !0)),
              e == 0)
            )
              ((ga.mainLoop.scheduler = function () {
                var e = Math.max(0, ga.mainLoop.tickStartTime + t - _a()) | 0;
                setTimeout(ga.mainLoop.runner, e);
              }),
                (ga.mainLoop.method = "timeout"));
            else if (e == 1)
              ((ga.mainLoop.scheduler = function () {
                ga.requestAnimationFrame(ga.mainLoop.runner);
              }),
                (ga.mainLoop.method = "rAF"));
            else if (e == 2) {
              if (typeof setImmediate == "undefined") {
                var n = [],
                  r = "setimmediate",
                  o = function (t) {
                    (t.data === r || t.data.target === r) &&
                      (t.stopPropagation(), n.shift()());
                  };
                (addEventListener("message", o, !0),
                  (setImmediate = function (t) {
                    (n.push(t),
                      I
                        ? (C.setImmediates === void 0 && (C.setImmediates = []),
                          C.setImmediates.push(t),
                          postMessage({ target: r, type: "cmd" }))
                        : postMessage(
                            babelHelpers.extends({}, r, { type: "cmd" }),
                            "*",
                          ));
                  }));
              }
              ((ga.mainLoop.scheduler = function () {
                setImmediate(ga.mainLoop.runner);
              }),
                (ga.mainLoop.method = "immediate"));
            }
            return 0;
          }
          var _a;
          _a = function () {
            return performance.timeOrigin + performance.now();
          };
          function fa(e, t, n, r, o) {
            (z(
              !ga.mainLoop.func,
              "emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters.",
            ),
              (ga.mainLoop.func = e),
              (ga.mainLoop.arg = r));
            var a = ga.mainLoop.currentlyRunningMainloop;
            function i() {
              return a < ga.mainLoop.currentlyRunningMainloop ? (da(), !1) : !0;
            }
            if (
              ((ga.mainLoop.running = !1),
              (ga.mainLoop.runner = function () {
                if (!H) {
                  if (ga.mainLoop.queue.length > 0) {
                    var t = Date.now(),
                      n = ga.mainLoop.queue.shift();
                    if ((n.func(n.arg), ga.mainLoop.remainingBlockers)) {
                      var r = ga.mainLoop.remainingBlockers,
                        o = r % 1 == 0 ? r - 1 : Math.floor(r);
                      n.counted
                        ? (ga.mainLoop.remainingBlockers = o)
                        : ((o = o + 0.5),
                          (ga.mainLoop.remainingBlockers = (8 * r + o) / 9));
                    }
                    if (
                      (F(
                        'main loop blocker "' +
                          n.name +
                          '" took ' +
                          (Date.now() - t) +
                          " ms",
                      ),
                      ga.mainLoop.updateStatus(),
                      !i())
                    )
                      return;
                    setTimeout(ga.mainLoop.runner, 0);
                    return;
                  }
                  if (i()) {
                    if (
                      ((ga.mainLoop.currentFrameNumber =
                        (ga.mainLoop.currentFrameNumber + 1) | 0),
                      ga.mainLoop.timingMode == 1 &&
                        ga.mainLoop.timingValue > 1 &&
                        ga.mainLoop.currentFrameNumber %
                          ga.mainLoop.timingValue !=
                          0)
                    ) {
                      ga.mainLoop.scheduler();
                      return;
                    } else
                      ga.mainLoop.timingMode == 0 &&
                        (ga.mainLoop.tickStartTime = _a());
                    (ga.mainLoop.method === "timeout" &&
                      C.ctx &&
                      (fn(
                        "Looks like you are rendering without using requestAnimationFrame for the main loop. You should use 0 for the frame rate in emscripten_set_main_loop in order to use requestAnimationFrame, as that can greatly improve your frame rates!",
                      ),
                      (ga.mainLoop.method = "")),
                      ga.mainLoop.runIter(e),
                      le(),
                      i() &&
                        (typeof SDL == "object" &&
                          SDL.audio &&
                          SDL.audio.queueNewAudioData &&
                          SDL.audio.queueNewAudioData(),
                        ga.mainLoop.scheduler()));
                  }
                }
              }),
              o ||
                (t && t > 0 ? pa(0, 1e3 / t) : pa(1, 1),
                ga.mainLoop.scheduler()),
              n)
            )
              throw "unwind";
          }
          var ga = {
            mainLoop: {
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
              pause: function () {
                ((ga.mainLoop.scheduler = null),
                  ga.mainLoop.currentlyRunningMainloop++);
              },
              resume: function () {
                ga.mainLoop.currentlyRunningMainloop++;
                var e = ga.mainLoop.timingMode,
                  t = ga.mainLoop.timingValue,
                  n = ga.mainLoop.func;
                ((ga.mainLoop.func = null),
                  fa(n, 0, !1, ga.mainLoop.arg, !0),
                  pa(e, t),
                  ga.mainLoop.scheduler());
              },
              updateStatus: function () {
                if (C.setStatus) {
                  var e = C.statusMessage || "Please wait...",
                    t = ga.mainLoop.remainingBlockers,
                    n = ga.mainLoop.expectedBlockers;
                  t
                    ? t < n
                      ? C.setStatus(e + " (" + (n - t) + "/" + n + ")")
                      : C.setStatus(e)
                    : C.setStatus("");
                }
              },
              runIter: function (t) {
                if (!H) {
                  if (C.preMainLoop) {
                    var e = C.preMainLoop();
                    if (e === !1) return;
                  }
                  (Mo(t), C.postMainLoop && C.postMainLoop());
                }
              },
            },
            isFullscreen: !1,
            pointerLock: !1,
            moduleContextCreatedCallbacks: [],
            workers: [],
            init: function () {
              if (ga.initted) return;
              ga.initted = !0;
              var e = {};
              ((e.canHandle = function (t) {
                return !C.noImageDecoding && /\.(jpg|jpeg|png|bmp)$/i.test(t);
              }),
                (e.handle = function (t, n, r, o) {
                  var e = new Blob([t], { type: ga.getMimetype(n) });
                  e.size !== t.length &&
                    (e = new Blob([new Uint8Array(t).buffer], {
                      type: ga.getMimetype(n),
                    }));
                  var a = URL.createObjectURL(e);
                  z(
                    typeof a == "string",
                    "createObjectURL must return a url as a string",
                  );
                  var i = new Image();
                  ((i.onload = function () {
                    z(i.complete, "Image " + n + " could not be decoded");
                    var e = document.createElement("canvas");
                    ((e.width = i.width), (e.height = i.height));
                    var o = e.getContext("2d");
                    (o.drawImage(i, 0, 0),
                      (ui[n] = e),
                      URL.revokeObjectURL(a),
                      r && r(t));
                  }),
                    (i.onerror = function (e) {
                      (F("Image " + a + " could not be decoded"), o && o());
                    }),
                    (i.src = a));
                }),
                Ft.push(e));
              var t = {};
              ((t.canHandle = function (t) {
                return (
                  !C.noAudioDecoding &&
                  t.substr(-4) in { ".ogg": 1, ".wav": 1, ".mp3": 1 }
                );
              }),
                (t.handle = function (t, n, r, o) {
                  var e = !1;
                  function a(o) {
                    e || ((e = !0), (ci[n] = o), r && r(t));
                  }
                  var i = new Blob([t], { type: ga.getMimetype(n) }),
                    l = URL.createObjectURL(i);
                  z(
                    typeof l == "string",
                    "createObjectURL must return a url as a string",
                  );
                  var s = new Audio();
                  (s.addEventListener(
                    "canplaythrough",
                    function () {
                      return a(s);
                    },
                    !1,
                  ),
                    (s.onerror = function (o) {
                      if (e) return;
                      O(
                        "warning: browser could not fully decode audio " +
                          n +
                          ", trying slower base64 approach",
                      );
                      function r(e) {
                        for (
                          var t =
                              "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
                            n = "=",
                            r = "",
                            o = 0,
                            a = 0,
                            i = 0;
                          i < e.length;
                          i++
                        )
                          for (o = (o << 8) | e[i], a += 8; a >= 6; ) {
                            var l = (o >> (a - 6)) & 63;
                            ((a -= 6), (r += t[l]));
                          }
                        return (
                          a == 2
                            ? ((r += t[(o & 3) << 4]), (r += n + n))
                            : a == 4 && ((r += t[(o & 15) << 2]), (r += n)),
                          r
                        );
                      }
                      ((s.src =
                        "data:audio/x-" + n.substr(-3) + ";base64," + r(t)),
                        a(s));
                    }),
                    (s.src = l),
                    ma(function () {
                      a(s);
                    }, 1e4));
                }),
                Ft.push(t));
              function n() {
                ga.pointerLock =
                  document.pointerLockElement === C.canvas ||
                  document.mozPointerLockElement === C.canvas ||
                  document.webkitPointerLockElement === C.canvas ||
                  document.msPointerLockElement === C.canvas;
              }
              var r = C.canvas;
              r &&
                ((r.requestPointerLock =
                  r.requestPointerLock ||
                  r.mozRequestPointerLock ||
                  r.webkitRequestPointerLock ||
                  r.msRequestPointerLock ||
                  function () {}),
                (r.exitPointerLock =
                  document.exitPointerLock ||
                  document.mozExitPointerLock ||
                  document.webkitExitPointerLock ||
                  document.msExitPointerLock ||
                  function () {}),
                (r.exitPointerLock = r.exitPointerLock.bind(document)),
                document.addEventListener("pointerlockchange", n, !1),
                document.addEventListener("mozpointerlockchange", n, !1),
                document.addEventListener("webkitpointerlockchange", n, !1),
                document.addEventListener("mspointerlockchange", n, !1),
                C.elementPointerLock &&
                  r.addEventListener(
                    "click",
                    function (e) {
                      !ga.pointerLock &&
                        C.canvas.requestPointerLock &&
                        (C.canvas.requestPointerLock(), e.preventDefault());
                    },
                    !1,
                  ));
            },
            createContext: function (t, n, r, o) {
              if (n && C.ctx && t == C.canvas) return C.ctx;
              var e, a;
              if (n) {
                var i = { antialias: !1, alpha: !1, majorVersion: 1 };
                if (o) for (var l in o) i[l] = o[l];
                typeof GL != "undefined" &&
                  ((a = GL.createContext(t, i)),
                  a && (e = GL.getContext(a).GLctx));
              } else e = t.getContext("2d");
              return e
                ? (r &&
                    (n ||
                      z(
                        typeof GLctx == "undefined",
                        "cannot set in module if GLctx is used, but we are a non-GL context that would replace it",
                      ),
                    (C.ctx = e),
                    n && GL.makeContextCurrent(a),
                    (C.useWebGL = n),
                    ga.moduleContextCreatedCallbacks.forEach(function (e) {
                      return e();
                    }),
                    ga.init()),
                  e)
                : null;
            },
            destroyContext: function (t, n, r) {},
            fullscreenHandlersInstalled: !1,
            lockPointer: void 0,
            resizeCanvas: void 0,
            requestFullscreen: function (t, n) {
              ((ga.lockPointer = t),
                (ga.resizeCanvas = n),
                typeof ga.lockPointer == "undefined" && (ga.lockPointer = !0),
                typeof ga.resizeCanvas == "undefined" &&
                  (ga.resizeCanvas = !1));
              var e = C.canvas;
              function r() {
                ga.isFullscreen = !1;
                var t = e.parentNode;
                ((document.fullscreenElement ||
                  document.mozFullScreenElement ||
                  document.msFullscreenElement ||
                  document.webkitFullscreenElement ||
                  document.webkitCurrentFullScreenElement) === t
                  ? ((e.exitFullscreen = ga.exitFullscreen),
                    ga.lockPointer && e.requestPointerLock(),
                    (ga.isFullscreen = !0),
                    ga.resizeCanvas
                      ? ga.setFullscreenCanvasSize()
                      : ga.updateCanvasDimensions(e))
                  : (t.parentNode.insertBefore(e, t),
                    t.parentNode.removeChild(t),
                    ga.resizeCanvas
                      ? ga.setWindowedCanvasSize()
                      : ga.updateCanvasDimensions(e)),
                  C.onFullScreen && C.onFullScreen(ga.isFullscreen),
                  C.onFullscreen && C.onFullscreen(ga.isFullscreen));
              }
              ga.fullscreenHandlersInstalled ||
                ((ga.fullscreenHandlersInstalled = !0),
                document.addEventListener("fullscreenchange", r, !1),
                document.addEventListener("mozfullscreenchange", r, !1),
                document.addEventListener("webkitfullscreenchange", r, !1),
                document.addEventListener("MSFullscreenChange", r, !1));
              var o = document.createElement("div");
              (e.parentNode.insertBefore(o, e),
                o.appendChild(e),
                (o.requestFullscreen =
                  o.requestFullscreen ||
                  o.mozRequestFullScreen ||
                  o.msRequestFullscreen ||
                  (o.webkitRequestFullscreen
                    ? function () {
                        return o.webkitRequestFullscreen(
                          Element.ALLOW_KEYBOARD_INPUT,
                        );
                      }
                    : null) ||
                  (o.webkitRequestFullScreen
                    ? function () {
                        return o.webkitRequestFullScreen(
                          Element.ALLOW_KEYBOARD_INPUT,
                        );
                      }
                    : null)),
                o.requestFullscreen());
            },
            requestFullScreen: function () {
              Ie(
                "Module.requestFullScreen has been replaced by Module.requestFullscreen (without a capital S)",
              );
            },
            exitFullscreen: function () {
              if (!ga.isFullscreen) return !1;
              var e =
                document.exitFullscreen ||
                document.cancelFullScreen ||
                document.mozCancelFullScreen ||
                document.msExitFullscreen ||
                document.webkitCancelFullScreen ||
                function () {};
              return (e.apply(document, []), !0);
            },
            nextRAF: 0,
            fakeRequestAnimationFrame: function (t) {
              var e = Date.now();
              if (ga.nextRAF === 0) ga.nextRAF = e + 1e3 / 60;
              else for (; e + 2 >= ga.nextRAF; ) ga.nextRAF += 1e3 / 60;
              var n = Math.max(ga.nextRAF - e, 0);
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
              if (typeof requestAnimationFrame == "function") {
                requestAnimationFrame(e);
                return;
              }
              var t = ga.fakeRequestAnimationFrame;
              t(e);
            }),
            safeSetTimeout: function (t, n) {
              return ma(t, n);
            },
            safeRequestAnimationFrame: function (t) {
              return (
                ca(),
                ga.requestAnimationFrame(function () {
                  (da(), Mo(t));
                })
              );
            },
            getMimetype: function (t) {
              return {
                jpg: "image/jpeg",
                jpeg: "image/jpeg",
                png: "image/png",
                bmp: "image/bmp",
                ogg: "audio/ogg",
                wav: "audio/wav",
                mp3: "audio/mpeg",
              }[t.substr(t.lastIndexOf(".") + 1)];
            },
            getUserMedia: function (t) {
              (window.getUserMedia ||
                (window.getUserMedia =
                  navigator.getUserMedia || navigator.mozGetUserMedia),
                window.getUserMedia(t));
            },
            getMovementX: function (t) {
              return t.movementX || t.mozMovementX || t.webkitMovementX || 0;
            },
            getMovementY: function (t) {
              return t.movementY || t.mozMovementY || t.webkitMovementY || 0;
            },
            getMouseWheelDelta: function (t) {
              var e = 0;
              switch (t.type) {
                case "DOMMouseScroll":
                  e = t.detail / 3;
                  break;
                case "mousewheel":
                  e = t.wheelDelta / 120;
                  break;
                case "wheel":
                  switch (((e = t.deltaY), t.deltaMode)) {
                    case 0:
                      e /= 100;
                      break;
                    case 1:
                      e /= 3;
                      break;
                    case 2:
                      e *= 80;
                      break;
                    default:
                      throw (
                        "unrecognized mouse wheel delta mode: " + t.deltaMode
                      );
                  }
                  break;
                default:
                  throw "unrecognized mouse wheel event: " + t.type;
              }
              return e;
            },
            mouseX: 0,
            mouseY: 0,
            mouseMovementX: 0,
            mouseMovementY: 0,
            touches: {},
            lastTouches: {},
            calculateMouseEvent: function (t) {
              if (ga.pointerLock)
                (t.type != "mousemove" && "mozMovementX" in t
                  ? (ga.mouseMovementX = ga.mouseMovementY = 0)
                  : ((ga.mouseMovementX = ga.getMovementX(t)),
                    (ga.mouseMovementY = ga.getMovementY(t))),
                  typeof SDL != "undefined"
                    ? ((ga.mouseX = SDL.mouseX + ga.mouseMovementX),
                      (ga.mouseY = SDL.mouseY + ga.mouseMovementY))
                    : ((ga.mouseX += ga.mouseMovementX),
                      (ga.mouseY += ga.mouseMovementY)));
              else {
                var e = C.canvas.getBoundingClientRect(),
                  n = C.canvas.width,
                  r = C.canvas.height,
                  o =
                    typeof window.scrollX != "undefined"
                      ? window.scrollX
                      : window.pageXOffset,
                  a =
                    typeof window.scrollY != "undefined"
                      ? window.scrollY
                      : window.pageYOffset;
                if (
                  (z(
                    typeof o != "undefined" && typeof a != "undefined",
                    "Unable to retrieve scroll position, mouse positions likely broken.",
                  ),
                  t.type === "touchstart" ||
                    t.type === "touchend" ||
                    t.type === "touchmove")
                ) {
                  var i = t.touch;
                  if (i === void 0) return;
                  var l = i.pageX - (o + e.left),
                    s = i.pageY - (a + e.top);
                  ((l = l * (n / e.width)), (s = s * (r / e.height)));
                  var u = { x: l, y: s };
                  if (t.type === "touchstart")
                    ((ga.lastTouches[i.identifier] = u),
                      (ga.touches[i.identifier] = u));
                  else if (t.type === "touchend" || t.type === "touchmove") {
                    var c = ga.touches[i.identifier];
                    (c || (c = u),
                      (ga.lastTouches[i.identifier] = c),
                      (ga.touches[i.identifier] = u));
                  }
                  return;
                }
                var d = t.pageX - (o + e.left),
                  m = t.pageY - (a + e.top);
                ((d = d * (n / e.width)),
                  (m = m * (r / e.height)),
                  (ga.mouseMovementX = d - ga.mouseX),
                  (ga.mouseMovementY = m - ga.mouseY),
                  (ga.mouseX = d),
                  (ga.mouseY = m));
              }
            },
            resizeListeners: [],
            updateResizeListeners: function () {
              var e = C.canvas;
              ga.resizeListeners.forEach(function (t) {
                return t(e.width, e.height);
              });
            },
            setCanvasSize: function (t, n, r) {
              var e = C.canvas;
              (ga.updateCanvasDimensions(e, t, n),
                r || ga.updateResizeListeners());
            },
            windowedWidth: 0,
            windowedHeight: 0,
            setFullscreenCanvasSize: function () {
              if (typeof SDL != "undefined") {
                var e = g()[SDL.screen >> 2];
                ((e = e | 8388608), (f()[SDL.screen >> 2] = e));
              }
              (ga.updateCanvasDimensions(C.canvas), ga.updateResizeListeners());
            },
            setWindowedCanvasSize: function () {
              if (typeof SDL != "undefined") {
                var e = g()[SDL.screen >> 2];
                ((e = e & -8388609), (f()[SDL.screen >> 2] = e));
              }
              (ga.updateCanvasDimensions(C.canvas), ga.updateResizeListeners());
            },
            updateCanvasDimensions: function (t, n, r) {
              n && r
                ? ((t.widthNative = n), (t.heightNative = r))
                : ((n = t.widthNative), (r = t.heightNative));
              var e = n,
                o = r;
              if (
                (C.forcedAspectRatio &&
                  C.forcedAspectRatio > 0 &&
                  (e / o < C.forcedAspectRatio
                    ? (e = Math.round(o * C.forcedAspectRatio))
                    : (o = Math.round(e / C.forcedAspectRatio))),
                (document.fullscreenElement ||
                  document.mozFullScreenElement ||
                  document.msFullscreenElement ||
                  document.webkitFullscreenElement ||
                  document.webkitCurrentFullScreenElement) === t.parentNode &&
                  typeof screen != "undefined")
              ) {
                var a = Math.min(screen.width / e, screen.height / o);
                ((e = Math.round(e * a)), (o = Math.round(o * a)));
              }
              ga.resizeCanvas
                ? (t.width != e && (t.width = e),
                  t.height != o && (t.height = o),
                  typeof t.style != "undefined" &&
                    (t.style.removeProperty("width"),
                    t.style.removeProperty("height")))
                : (t.width != n && (t.width = n),
                  t.height != r && (t.height = r),
                  typeof t.style != "undefined" &&
                    (e != n || o != r
                      ? (t.style.setProperty("width", e + "px", "important"),
                        t.style.setProperty("height", o + "px", "important"))
                      : (t.style.removeProperty("width"),
                        t.style.removeProperty("height"))));
            },
          };
          function ha(e, t, n) {
            function r() {
              mn(e)(t);
            }
            n >= 0 ? ma(r, n) : ga.safeRequestAnimationFrame(r);
          }
          function ya() {
            I ||
              fn(
                "Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread",
              );
          }
          var Ca = function (t) {
            (z(typeof t == "number"), Kt(t));
          };
          function ba() {
            return Date.now();
          }
          var va = function () {
              throw (ca(), "unwind");
            },
            Sa = function () {
              return 2147483648;
            },
            Ra = function () {
              return Sa();
            };
          function La() {
            return navigator.hardwareConcurrency;
          }
          var Ea = [];
          function ka(e, t, n, r) {
            ((tn.currentProxiedOperationCallerThread = t),
              (n /= 2),
              (Ea.length = n));
            for (var o = r >> 3, a = 0; a < n; a++)
              ee[o + 2 * a]
                ? (Ea[a] = ee[o + 2 * a + 1])
                : (Ea[a] = y()[o + 2 * a + 1]);
            var i = e < 0,
              l = i ? Ge[-e - 1] : di[e];
            return (
              z(
                l.length == n,
                "Call args mismatch in emscripten_receive_on_main_thread_js",
              ),
              l.apply(null, Ea)
            );
          }
          var Ia = function (t) {
              var e = q.buffer,
                n = (t - e.byteLength + 65535) >>> 16;
              try {
                return (q.grow(n), re(), 1);
              } catch (n) {
                O(
                  "growMemory: Attempted to grow heap from " +
                    e.byteLength +
                    " bytes to " +
                    t +
                    " bytes, but got error: " +
                    n,
                );
              }
            },
            Ta = function (t) {
              var e = m().length;
              if (((t >>>= 0), t <= e)) return !1;
              var n = Sa();
              if (t > n)
                return (
                  O(
                    "Cannot enlarge memory, asked to go up to " +
                      t +
                      " bytes, but the limit is " +
                      n +
                      " bytes!",
                  ),
                  !1
                );
              for (
                var r = function (t, n) {
                    return t + ((n - (t % n)) % n);
                  },
                  o = 1;
                o <= 4;
                o *= 2
              ) {
                var a = e * (1 + 0.2 / o);
                a = Math.min(a, t + 100663296);
                var i = Math.min(n, r(Math.max(t, a), 65536)),
                  l = Ia(i);
                if (l) return !0;
              }
              return (
                O(
                  "Failed to grow the heap from " +
                    e +
                    " bytes to " +
                    i +
                    " bytes, not enough memory!",
                ),
                !1
              );
            },
            Da = da,
            xa = ca,
            $a = {},
            Pa = function () {
              return L || "./this.program";
            },
            Na = function () {
              if (!Na.strings) {
                var e =
                    (
                      (typeof navigator == "object" &&
                        navigator.languages &&
                        navigator.languages[0]) ||
                      "C"
                    ).replace("-", "_") + ".UTF-8",
                  t = {
                    USER: "web_user",
                    LOGNAME: "web_user",
                    PATH: "/",
                    PWD: "/",
                    HOME: "/home/web_user",
                    LANG: e,
                    _: Pa(),
                  };
                for (var n in $a)
                  $a[n] === void 0 ? delete t[n] : (t[n] = $a[n]);
                var r = [];
                for (var n in t) r.push(n + "=" + t[n]);
                Na.strings = r;
              }
              return Na.strings;
            },
            Ma = function (t, n) {
              for (var e = 0; e < t.length; ++e)
                (z(t.charCodeAt(e) === (t.charCodeAt(e) & 255)),
                  (l()[n++ >> 0] = t.charCodeAt(e)));
              l()[n >> 0] = 0;
            };
          function wa(e, t) {
            if (x) return oa(20, 1, e, t);
            var n = 0;
            return (
              Na().forEach(function (r, o) {
                var a = t + n;
                ((g()[(e + o * 4) >> 2] = a), Ma(r, a), (n += r.length + 1));
              }),
              0
            );
          }
          function Aa(e, t) {
            if (x) return oa(21, 1, e, t);
            var n = Na();
            g()[e >> 2] = n.length;
            var r = 0;
            return (
              n.forEach(function (e) {
                r += e.length + 1;
              }),
              (g()[t >> 2] = r),
              0
            );
          }
          function Fa(e) {
            if (x) return oa(22, 1, e);
            try {
              var t = Qt.getStreamFromFD(e);
              return (jt.close(t), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var Oa = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var i = g()[n >> 2],
                s = g()[(n + 4) >> 2];
              n += 8;
              var u = jt.read(t, l(), i, s, o);
              if (u < 0) return -1;
              if (((e += u), u < s)) break;
              typeof o != "undefined" && (o += u);
            }
            return e;
          };
          function Ba(e, t, n, r, o) {
            if (x) return oa(23, 1, e, t, n, r, o);
            ((t = kn(t)), (n = kn(n)), (r = kn(r)), (o = kn(o)));
            try {
              if (isNaN(r)) return 61;
              var a = Qt.getStreamFromFD(e),
                i = Oa(a, t, n, r);
              return ((g()[o >> 2] = i), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var Wa = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var i = g()[n >> 2],
                s = g()[(n + 4) >> 2];
              n += 8;
              var u = jt.write(t, l(), i, s, o);
              if (u < 0) return -1;
              ((e += u), typeof o != "undefined" && (o += u));
            }
            return e;
          };
          function qa(e, t, n, r, o) {
            if (x) return oa(24, 1, e, t, n, r, o);
            ((t = kn(t)), (n = kn(n)), (r = kn(r)), (o = kn(o)));
            try {
              if (isNaN(r)) return 61;
              var a = Qt.getStreamFromFD(e),
                i = Wa(a, t, n, r);
              return ((g()[o >> 2] = i), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Ua(e, t, n, r) {
            if (x) return oa(25, 1, e, t, n, r);
            try {
              var o = Qt.getStreamFromFD(e),
                a = Oa(o, t, n);
              return ((g()[r >> 2] = a), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Va(e, t, n, r) {
            if (x) return oa(26, 1, e, t, n, r);
            ((t = kn(t)), (r = kn(r)));
            try {
              if (isNaN(t)) return 61;
              var o = Qt.getStreamFromFD(e);
              return (
                jt.llseek(o, t, n),
                (ee[r >> 3] = BigInt(o.position)),
                o.getdents && t === 0 && n === 0 && (o.getdents = null),
                0
              );
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Ha(e) {
            if (x) return oa(27, 1, e);
            try {
              var t = Qt.getStreamFromFD(e);
              return t.stream_ops && t.stream_ops.fsync
                ? t.stream_ops.fsync(t)
                : 0;
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Ga(e, t, n, r) {
            if (x) return oa(28, 1, e, t, n, r);
            try {
              var o = Qt.getStreamFromFD(e),
                a = Wa(o, t, n);
              return ((g()[r >> 2] = a), 0);
            } catch (e) {
              if (typeof jt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var za = function (t, n) {
              return (Rt(m().subarray(t, t + n)), 0);
            },
            ja = function (t) {
              for (var e = t.split("."), n = 0; n < 4; n++) {
                var r = Number(e[n]);
                if (isNaN(r)) return null;
                e[n] = r;
              }
              return (e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24)) >>> 0;
            },
            Ka = function (t) {
              return parseInt(t);
            },
            Qa = function (t) {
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
                        Ka(e[e.length - 4]) + Ka(e[e.length - 3]) * 256),
                      (e[e.length - 3] =
                        Ka(e[e.length - 2]) + Ka(e[e.length - 1]) * 256),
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
                  } else i[n + r] = Ri(parseInt(e[n], 16));
                else i[n + r] = e[n];
              return [
                (i[1] << 16) | i[0],
                (i[3] << 16) | i[2],
                (i[5] << 16) | i[4],
                (i[7] << 16) | i[6],
              ];
            },
            Xa = {
              address_map: { id: 1, addrs: {}, names: {} },
              lookup_name: function (t) {
                var e = ja(t);
                if (e !== null || ((e = Qa(t)), e !== null)) return t;
                var n;
                if (Xa.address_map.addrs[t]) n = Xa.address_map.addrs[t];
                else {
                  var r = Xa.address_map.id++;
                  (z(r < 65535, "exceeded max address mappings of 65535"),
                    (n = "172.29." + (r & 255) + "." + (r & 65280)),
                    (Xa.address_map.names[n] = t),
                    (Xa.address_map.addrs[t] = n));
                }
                return n;
              },
              lookup_addr: function (t) {
                return Xa.address_map.names[t] ? Xa.address_map.names[t] : null;
              },
            },
            Ya = function (t) {
              var e = yi(20),
                n = Zo(t);
              g()[e >> 2] = n;
              var r = yi(4);
              ((g()[r >> 2] = 0), (g()[(e + 4) >> 2] = r));
              var o = 2;
              ((f()[(e + 8) >> 2] = o), (f()[(e + 12) >> 2] = 4));
              var a = yi(12);
              return (
                (g()[a >> 2] = a + 8),
                (g()[(a + 4) >> 2] = 0),
                (f()[(a + 8) >> 2] = ja(Xa.lookup_name(t))),
                (g()[(e + 16) >> 2] = a),
                e
              );
            };
          function Ja(e) {
            return x ? oa(29, 1, e) : Ya(Kt(e));
          }
          var Za = function (t, n) {
              for (var e = 0, r = 0; r <= n; e += t[r++]);
              return e;
            },
            ei = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
            ti = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
            ni = function (t, n) {
              for (var e = new Date(t.getTime()); n > 0; ) {
                var r = Ho(e.getFullYear()),
                  o = e.getMonth(),
                  a = (r ? ei : ti)[o];
                if (n > a - e.getDate())
                  ((n -= a - e.getDate() + 1),
                    e.setDate(1),
                    o < 11
                      ? e.setMonth(o + 1)
                      : (e.setMonth(0), e.setFullYear(e.getFullYear() + 1)));
                else return (e.setDate(e.getDate() + n), e);
              }
              return e;
            },
            ri = function (t, n) {
              (z(
                t.length >= 0,
                "writeArrayToMemory array must have a length (should be an array or typed array)",
              ),
                l().set(t, n));
            },
            oi = function (t, n, r, o) {
              var e = f()[(o + 40) >> 2],
                a = {
                  tm_sec: f()[o >> 2],
                  tm_min: f()[(o + 4) >> 2],
                  tm_hour: f()[(o + 8) >> 2],
                  tm_mday: f()[(o + 12) >> 2],
                  tm_mon: f()[(o + 16) >> 2],
                  tm_year: f()[(o + 20) >> 2],
                  tm_wday: f()[(o + 24) >> 2],
                  tm_yday: f()[(o + 28) >> 2],
                  tm_isdst: f()[(o + 32) >> 2],
                  tm_gmtoff: f()[(o + 36) >> 2],
                  tm_zone: e ? Kt(e) : "",
                },
                i = Kt(r),
                l = {
                  "%c": "%a %b %d %H:%M:%S %Y",
                  "%D": "%m/%d/%y",
                  "%F": "%Y-%m-%d",
                  "%h": "%b",
                  "%r": "%I:%M:%S %p",
                  "%R": "%H:%M",
                  "%T": "%H:%M:%S",
                  "%x": "%m/%d/%y",
                  "%X": "%H:%M:%S",
                  "%Ec": "%c",
                  "%EC": "%C",
                  "%Ex": "%m/%d/%y",
                  "%EX": "%H:%M:%S",
                  "%Ey": "%y",
                  "%EY": "%Y",
                  "%Od": "%d",
                  "%Oe": "%e",
                  "%OH": "%H",
                  "%OI": "%I",
                  "%Om": "%m",
                  "%OM": "%M",
                  "%OS": "%S",
                  "%Ou": "%u",
                  "%OU": "%U",
                  "%OV": "%V",
                  "%Ow": "%w",
                  "%OW": "%W",
                  "%Oy": "%y",
                };
              for (var s in l) i = i.replace(new RegExp(s, "g"), l[s]);
              var u = [
                  "Sunday",
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                c = [
                  "January",
                  "February",
                  "March",
                  "April",
                  "May",
                  "June",
                  "July",
                  "August",
                  "September",
                  "October",
                  "November",
                  "December",
                ];
              function d(e, t, n) {
                for (
                  var r = typeof e == "number" ? e.toString() : e || "";
                  r.length < t;
                )
                  r = n[0] + r;
                return r;
              }
              function m(e, t) {
                return d(e, t, "0");
              }
              function p(e, t) {
                function n(e) {
                  return e < 0 ? -1 : e > 0 ? 1 : 0;
                }
                var r;
                return (
                  (r = n(e.getFullYear() - t.getFullYear())) === 0 &&
                    (r = n(e.getMonth() - t.getMonth())) === 0 &&
                    (r = n(e.getDate() - t.getDate())),
                  r
                );
              }
              function _(e) {
                switch (e.getDay()) {
                  case 0:
                    return new Date(e.getFullYear() - 1, 11, 29);
                  case 1:
                    return e;
                  case 2:
                    return new Date(e.getFullYear(), 0, 3);
                  case 3:
                    return new Date(e.getFullYear(), 0, 2);
                  case 4:
                    return new Date(e.getFullYear(), 0, 1);
                  case 5:
                    return new Date(e.getFullYear() - 1, 11, 31);
                  case 6:
                    return new Date(e.getFullYear() - 1, 11, 30);
                }
              }
              function g(e) {
                var t = ni(new Date(e.tm_year + 1900, 0, 1), e.tm_yday),
                  n = new Date(t.getFullYear(), 0, 4),
                  r = new Date(t.getFullYear() + 1, 0, 4),
                  o = _(n),
                  a = _(r);
                return p(o, t) <= 0
                  ? p(a, t) <= 0
                    ? t.getFullYear() + 1
                    : t.getFullYear()
                  : t.getFullYear() - 1;
              }
              var h = {
                "%a": function (t) {
                  return u[t.tm_wday].substring(0, 3);
                },
                "%A": function (t) {
                  return u[t.tm_wday];
                },
                "%b": function (t) {
                  return c[t.tm_mon].substring(0, 3);
                },
                "%B": function (t) {
                  return c[t.tm_mon];
                },
                "%C": function (t) {
                  var e = t.tm_year + 1900;
                  return m((e / 100) | 0, 2);
                },
                "%d": function (t) {
                  return m(t.tm_mday, 2);
                },
                "%e": function (t) {
                  return d(t.tm_mday, 2, " ");
                },
                "%g": function (t) {
                  return g(t).toString().substring(2);
                },
                "%G": function (t) {
                  return g(t);
                },
                "%H": function (t) {
                  return m(t.tm_hour, 2);
                },
                "%I": function (t) {
                  var e = t.tm_hour;
                  return (e == 0 ? (e = 12) : e > 12 && (e -= 12), m(e, 2));
                },
                "%j": function (t) {
                  return m(
                    t.tm_mday +
                      Za(Ho(t.tm_year + 1900) ? ei : ti, t.tm_mon - 1),
                    3,
                  );
                },
                "%m": function (t) {
                  return m(t.tm_mon + 1, 2);
                },
                "%M": function (t) {
                  return m(t.tm_min, 2);
                },
                "%n": function () {
                  return "\n";
                },
                "%p": function (t) {
                  return t.tm_hour >= 0 && t.tm_hour < 12 ? "AM" : "PM";
                },
                "%S": function (t) {
                  return m(t.tm_sec, 2);
                },
                "%t": function () {
                  return "	";
                },
                "%u": function (t) {
                  return t.tm_wday || 7;
                },
                "%U": function (t) {
                  var e = t.tm_yday + 7 - t.tm_wday;
                  return m(Math.floor(e / 7), 2);
                },
                "%V": function (t) {
                  var e = Math.floor(
                    (t.tm_yday + 7 - ((t.tm_wday + 6) % 7)) / 7,
                  );
                  if (((t.tm_wday + 371 - t.tm_yday - 2) % 7 <= 2 && e++, e)) {
                    if (e == 53) {
                      var r = (t.tm_wday + 371 - t.tm_yday) % 7;
                      r != 4 && (r != 3 || !Ho(t.tm_year)) && (e = 1);
                    }
                  } else {
                    e = 52;
                    var n = (t.tm_wday + 7 - t.tm_yday - 1) % 7;
                    (n == 4 || (n == 5 && Ho((t.tm_year % 400) - 1))) && e++;
                  }
                  return m(e, 2);
                },
                "%w": function (t) {
                  return t.tm_wday;
                },
                "%W": function (t) {
                  var e = t.tm_yday + 7 - ((t.tm_wday + 6) % 7);
                  return m(Math.floor(e / 7), 2);
                },
                "%y": function (t) {
                  return (t.tm_year + 1900).toString().substring(2);
                },
                "%Y": function (t) {
                  return t.tm_year + 1900;
                },
                "%z": function (t) {
                  var e = t.tm_gmtoff,
                    n = e >= 0;
                  return (
                    (e = Math.abs(e) / 60),
                    (e = (e / 60) * 100 + (e % 60)),
                    (n ? "+" : "-") + ("0000" + e).slice(-4)
                  );
                },
                "%Z": function (t) {
                  return t.tm_zone;
                },
                "%%": function () {
                  return "%";
                },
              };
              i = i.replace(/%%/g, "\0\0");
              for (var s in h)
                i.includes(s) && (i = i.replace(new RegExp(s, "g"), h[s](a)));
              i = i.replace(/\0\0/g, "%");
              var y = xt(i, !1);
              return y.length > n ? 0 : (ri(y, t), y.length - 1);
            },
            ai = function (t, n, r, o, a) {
              return oi(t, n, r, o);
            };
          tn.init();
          var ii = function (t, n, r, o) {
              (t || (t = this),
                (this.parent = t),
                (this.mount = t.mount),
                (this.mounted = null),
                (this.id = jt.nextInode++),
                (this.name = n),
                (this.mode = r),
                (this.node_ops = {}),
                (this.stream_ops = {}),
                (this.rdev = o));
            },
            li = 365,
            si = 146;
          (Object.defineProperties(ii.prototype, {
            read: {
              get: function () {
                return (this.mode & li) === li;
              },
              set: function (t) {
                t ? (this.mode |= li) : (this.mode &= ~li);
              },
            },
            write: {
              get: function () {
                return (this.mode & si) === si;
              },
              set: function (t) {
                t ? (this.mode |= si) : (this.mode &= ~si);
              },
            },
            isFolder: {
              get: function () {
                return jt.isDir(this.mode);
              },
            },
            isDevice: {
              get: function () {
                return jt.isChrdev(this.mode);
              },
            },
          }),
            (jt.FSNode = ii),
            (jt.createPreloadedFile = Bt),
            jt.staticInit(),
            (Ht = {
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
            }),
            qn(),
            (jn = C.BindingError =
              (function (e) {
                function t(t) {
                  var n;
                  return (
                    (n = e.call(this, t) || this),
                    (n.name = "BindingError"),
                    n
                  );
                }
                return (babelHelpers.inheritsLoose(t, e), t);
              })(babelHelpers.wrapNativeSuper(Error))),
            (Qn = C.InternalError =
              (function (e) {
                function t(t) {
                  var n;
                  return (
                    (n = e.call(this, t) || this),
                    (n.name = "InternalError"),
                    n
                  );
                }
                return (babelHelpers.inheritsLoose(t, e), t);
              })(babelHelpers.wrapNativeSuper(Error))),
            xr(),
            Cr(),
            jr(),
            (Jr = C.UnboundTypeError = Yr(Error, "UnboundTypeError")),
            lo(),
            po(),
            (C.requestFullscreen = function (t, n) {
              ga.requestFullscreen(t, n);
            }),
            (C.requestFullScreen = function () {
              ga.requestFullScreen();
            }),
            (C.requestAnimationFrame = function (t) {
              ga.requestAnimationFrame(t);
            }),
            (C.setCanvasSize = function (t, n, r) {
              ga.setCanvasSize(t, n, r);
            }),
            (C.pauseMainLoop = function () {
              ga.mainLoop.pause();
            }),
            (C.resumeMainLoop = function () {
              ga.mainLoop.resume();
            }),
            (C.getUserMedia = function () {
              ga.getUserMedia();
            }),
            (C.createContext = function (t, n, r, o) {
              return ga.createContext(t, n, r, o);
            }));
          var ui = {},
            ci = {},
            di = [
              null,
              Xt,
              ln,
              Cn,
              Sn,
              Rn,
              In,
              Dn,
              xn,
              $n,
              Pn,
              Nn,
              Mn,
              wn,
              An,
              Fn,
              On,
              Xo,
              Yo,
              Jo,
              wa,
              Aa,
              Fa,
              Ba,
              qa,
              Ua,
              Va,
              Ha,
              Ga,
              Ja,
            ];
          function mi() {
            Be("fetchSettings");
          }
          var pi = {
              __assert_fail: gn,
              __emscripten_init_main_thread_js: hn,
              __emscripten_thread_cleanup: yn,
              __pthread_create_js: bn,
              __syscall_fcntl64: Sn,
              __syscall_fstat64: Rn,
              __syscall_ftruncate64: In,
              __syscall_getcwd: Dn,
              __syscall_getdents64: xn,
              __syscall_ioctl: $n,
              __syscall_lstat64: Pn,
              __syscall_mkdirat: Nn,
              __syscall_newfstatat: Mn,
              __syscall_openat: wn,
              __syscall_rmdir: An,
              __syscall_stat64: Fn,
              __syscall_unlinkat: On,
              __throw_exception_with_stack_trace: Bn,
              _embind_register_bigint: tr,
              _embind_register_bool: rr,
              _embind_register_class: to,
              _embind_register_class_constructor: ao,
              _embind_register_class_function: io,
              _embind_register_emval: fo,
              _embind_register_float: ho,
              _embind_register_function: yo,
              _embind_register_integer: Co,
              _embind_register_memory_view: bo,
              _embind_register_std_string: vo,
              _embind_register_std_wstring: Do,
              _embind_register_void: xo,
              _emscripten_get_now_is_monotonic: Po,
              _emscripten_notify_mailbox_postmessage: Fo,
              _emscripten_set_offscreencanvas_size: Oo,
              _emscripten_thread_mailbox_await: wo,
              _emscripten_thread_set_strongref: Bo,
              _emval_decref: co,
              _emval_incref: Wo,
              _emval_take_value: Uo,
              _gmtime_js: Vo,
              _localtime_js: Ko,
              _mktime_js: Qo,
              _mmap_js: Xo,
              _msync_js: Yo,
              _munmap_js: Jo,
              _tzset_js: ea,
              abort: ta,
              call_init_capture_driver_js_sync: rt,
              call_init_playback_driver_js_sync: it,
              call_sendto: nt,
              call_start_capture_js_sync: ot,
              call_start_desktop_capture_js_sync: ct,
              call_start_playback_js_sync: lt,
              call_start_video_capture_js_sync: mt,
              call_stop_capture_js_sync: at,
              call_stop_desktop_capture_js_sync: dt,
              call_stop_playback_js_sync: st,
              call_stop_video_capture_js_sync: pt,
              emscripten_asm_const_async_on_main_thread: ia,
              emscripten_asm_const_double: sa,
              emscripten_asm_const_int: ua,
              emscripten_async_call: ha,
              emscripten_check_blocking_allowed: ya,
              emscripten_console_error: Ca,
              emscripten_date_now: ba,
              emscripten_exit_with_live_runtime: va,
              emscripten_get_heap_max: Ra,
              emscripten_get_now: _a,
              emscripten_num_logical_cores: La,
              emscripten_receive_on_main_thread_js: ka,
              emscripten_resize_heap: Ta,
              emscripten_runtime_keepalive_pop: Da,
              emscripten_runtime_keepalive_push: xa,
              environ_get: wa,
              environ_sizes_get: Aa,
              exit: Jt,
              fd_close: Fa,
              fd_pread: Ba,
              fd_pwrite: qa,
              fd_read: Ua,
              fd_seek: Va,
              fd_sync: Ha,
              fd_write: Ga,
              get_bwe_ml_model_path_js: Qe,
              get_ml_model_path_for_type_js: Xe,
              get_random_bytes_js: Ye,
              getentropy: za,
              gethostbyname: Ja,
              is_participant_known_contact_js: Je,
              loggingCallback_js_sync: tt,
              memory: q || C.wasmMemory,
              on_call_event_js_sync: ze,
              query_browser_audio_processing_status_js_sync: ut,
              renderVideoFrame_js: Ze,
              sendSignalingXMPP_js_sync: et,
              set_ml_inference_flag: je,
              strftime_l: ai,
              write_persistent_directory_path_js: Ke,
            },
            _i = Fe(),
            fi = $e("__wasm_call_ctors"),
            gi = (C._wasm_throw_ml_abort = $e("wasm_throw_ml_abort")),
            hi = (C._free = $e("free")),
            yi = (C._malloc = $e("malloc")),
            Ci = (C._fflush = $e("fflush")),
            bi = $e("__errno_location"),
            vi = (C._pthread_self = function () {
              return (vi = C._pthread_self = U.pthread_self)();
            }),
            Si = $e("ntohs"),
            Ri = $e("htons"),
            Li = $e("htonl"),
            Ei =
              (C.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                $e(
                  "_ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            ki =
              (C.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                $e(
                  "_ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            Ii = (C.___cxa_increment_exception_refcount = $e(
              "__cxa_increment_exception_refcount",
            )),
            Ti = (C.___cxa_decrement_exception_refcount = $e(
              "__cxa_decrement_exception_refcount",
            )),
            Di = (C.__emscripten_tls_init = $e("_emscripten_tls_init")),
            xi = $e("emscripten_builtin_memalign"),
            $i = $e("__getTypeName"),
            Pi = (C.__embind_initialize_bindings = $e(
              "_embind_initialize_bindings",
            )),
            Ni = (C.__emscripten_thread_init = $e("_emscripten_thread_init")),
            Mi = (C.__emscripten_thread_crashed = $e(
              "_emscripten_thread_crashed",
            )),
            wi = $e("emscripten_main_thread_process_queued_calls"),
            Ai = $e("emscripten_main_runtime_thread_id"),
            Fi = $e("_emscripten_run_in_main_runtime_thread_js"),
            Oi = $e("emscripten_dispatch_to_thread_"),
            Bi = function () {
              return (Bi = U.emscripten_stack_get_base)();
            },
            Wi = function () {
              return (Wi = U.emscripten_stack_get_end)();
            },
            qi = $e("_emscripten_thread_free_data"),
            Ui = (C.__emscripten_thread_exit = $e("_emscripten_thread_exit")),
            Vi = (C.__emscripten_check_mailbox = $e(
              "_emscripten_check_mailbox",
            )),
            Hi = function () {
              return (Hi = U.__trap)();
            },
            Gi = function () {
              return (Gi = U.emscripten_stack_init)();
            },
            zi = function (t, n) {
              return (zi = U.emscripten_stack_set_limits)(t, n);
            },
            ji = function () {
              return (ji = U.emscripten_stack_get_free)();
            },
            Ki = $e("stackSave"),
            Qi = $e("stackRestore"),
            Xi = $e("stackAlloc"),
            Yi = function () {
              return (Yi = U.emscripten_stack_get_current)();
            },
            Ji = (C.___thrown_object_from_unwind_exception = $e(
              "__thrown_object_from_unwind_exception",
            )),
            Zi = (C.___get_exception_message = $e("__get_exception_message")),
            el = (C.___start_em_js = 1531796),
            tl = (C.___stop_em_js = 1537702);
          ((C.keepRuntimeAlive = pe),
            (C.wasmMemory = q),
            (C.ExitStatus = _t),
            (C.FS = jt),
            (C.PThread = tn),
            (C.registeredTypes = Gn));
          var nl = [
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
            "inetNtop4",
            "inetNtop6",
            "readSockaddr",
            "writeSockaddr",
            "getCallstack",
            "emscriptenLog",
            "convertPCtoSourceLocation",
            "jstoi_s",
            "listenOnce",
            "autoResumeAudioContext",
            "getDynCaller",
            "dynCall",
            "asmjsMangle",
            "getNativeTypeSize",
            "STACK_SIZE",
            "STACK_ALIGN",
            "POINTER_SIZE",
            "ASSERTIONS",
            "getCFunc",
            "ccall",
            "cwrap",
            "uleb128Encode",
            "sigToWasmTypes",
            "generateFuncType",
            "convertJsFunctionToWasm",
            "getEmptyTableSlot",
            "updateTableMap",
            "getFunctionAddress",
            "addFunction",
            "removeFunction",
            "reallyNegative",
            "unSign",
            "strLen",
            "reSign",
            "formatString",
            "intArrayToString",
            "AsciiToString",
            "stringToUTF8OnStack",
            "registerKeyEventCallback",
            "maybeCStringToJsString",
            "findEventTarget",
            "findCanvasEventTarget",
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
            "battery",
            "registerBatteryEventCallback",
            "setCanvasElementSizeCallingThread",
            "setCanvasElementSizeMainThread",
            "setCanvasElementSize",
            "getCanvasSizeCallingThread",
            "getCanvasSizeMainThread",
            "getCanvasElementSize",
            "jsStackTrace",
            "stackTrace",
            "checkWasiClock",
            "wasiRightsToMuslOFlags",
            "wasiOFlagsToMuslOFlags",
            "createDyncallWrapper",
            "setImmediateWrapped",
            "clearImmediateWrapped",
            "polyfillSetImmediate",
            "getPromise",
            "makePromise",
            "idsToPromises",
            "makePromiseCallback",
            "getSocketFromFD",
            "getSocketAddress",
            "_setNetworkCallback",
            "heapObjectForWebGLType",
            "heapAccessShiftForWebGLHeap",
            "webgl_enable_ANGLE_instanced_arrays",
            "webgl_enable_OES_vertex_array_object",
            "webgl_enable_WEBGL_draw_buffers",
            "webgl_enable_WEBGL_multi_draw",
            "emscriptenWebGLGet",
            "computeUnpackAlignedImageSize",
            "colorChannelsInGlTextureFormat",
            "emscriptenWebGLGetTexPixelData",
            "__glGenObject",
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
            "SDL_unicode",
            "SDL_ttfContext",
            "SDL_audio",
            "GLFW_Window",
            "ALLOC_NORMAL",
            "ALLOC_STACK",
            "allocate",
            "writeStringToMemory",
            "writeAsciiToMemory",
            "registerInheritedInstance",
            "unregisterInheritedInstance",
            "enumReadValueFromPointer",
            "validateThis",
            "getStringOrSymbol",
            "craftEmvalAllocator",
            "emval_get_global",
            "emval_lookupTypes",
            "emval_allocateDestructors",
            "emval_addMethodCaller",
          ];
          nl.forEach(Ue);
          var rl = [
            "run",
            "addOnPreRun",
            "addOnInit",
            "addOnPreMain",
            "addOnExit",
            "addOnPostRun",
            "addRunDependency",
            "removeRunDependency",
            "FS_createFolder",
            "FS_createPath",
            "FS_createDataFile",
            "FS_createLazyFile",
            "FS_createLink",
            "FS_createDevice",
            "FS_unlink",
            "out",
            "err",
            "callMain",
            "abort",
            "wasmTable",
            "wasmExports",
            "stackAlloc",
            "stackSave",
            "stackRestore",
            "getTempRet0",
            "setTempRet0",
            "GROWABLE_HEAP_I8",
            "GROWABLE_HEAP_U8",
            "GROWABLE_HEAP_I16",
            "GROWABLE_HEAP_U16",
            "GROWABLE_HEAP_I32",
            "GROWABLE_HEAP_U32",
            "GROWABLE_HEAP_F32",
            "GROWABLE_HEAP_F64",
            "writeStackCookie",
            "checkStackCookie",
            "MAX_INT53",
            "MIN_INT53",
            "bigintToI53Checked",
            "ptrToString",
            "zeroMemory",
            "exitJS",
            "getHeapMax",
            "growMemory",
            "ENV",
            "MONTH_DAYS_REGULAR",
            "MONTH_DAYS_LEAP",
            "MONTH_DAYS_REGULAR_CUMULATIVE",
            "MONTH_DAYS_LEAP_CUMULATIVE",
            "isLeapYear",
            "ydayFromDate",
            "arraySum",
            "addDays",
            "ERRNO_CODES",
            "ERRNO_MESSAGES",
            "setErrNo",
            "inetPton4",
            "inetPton6",
            "DNS",
            "getHostByName",
            "Protocols",
            "Sockets",
            "initRandomFill",
            "randomFill",
            "timers",
            "warnOnce",
            "UNWIND_CACHE",
            "readEmAsmArgsArray",
            "readEmAsmArgs",
            "runEmAsmFunction",
            "runMainThreadEmAsm",
            "jstoi_q",
            "getExecutableName",
            "handleException",
            "runtimeKeepalivePush",
            "runtimeKeepalivePop",
            "callUserCallback",
            "maybeExit",
            "safeSetTimeout",
            "asyncLoad",
            "alignMemory",
            "mmapAlloc",
            "handleAllocatorInit",
            "HandleAllocator",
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
            "stringToAscii",
            "UTF16Decoder",
            "UTF16ToString",
            "stringToUTF16",
            "lengthBytesUTF16",
            "UTF32ToString",
            "stringToUTF32",
            "lengthBytesUTF32",
            "stringToNewUTF8",
            "writeArrayToMemory",
            "JSEvents",
            "specialHTMLTargets",
            "currentFullscreenStrategy",
            "restoreOldWindowedStyle",
            "demangle",
            "demangleAll",
            "getEnvStrings",
            "doReadv",
            "doWritev",
            "promiseMap",
            "getExceptionMessageCommon",
            "getCppExceptionTag",
            "getCppExceptionThrownObjectFromWebAssemblyException",
            "incrementExceptionRefcount",
            "decrementExceptionRefcount",
            "getExceptionMessage",
            "Browser",
            "setMainLoop",
            "wget",
            "SYSCALLS",
            "preloadPlugins",
            "FS_createPreloadedFile",
            "FS_modeStringToFlags",
            "FS_getMode",
            "FS_stdin_getChar_buffer",
            "FS_stdin_getChar",
            "MEMFS",
            "TTY",
            "PIPEFS",
            "SOCKFS",
            "tempFixedLengthArray",
            "miniTempWebGLFloatBuffers",
            "miniTempWebGLIntBuffers",
            "GL",
            "emscripten_webgl_power_preferences",
            "AL",
            "GLUT",
            "EGL",
            "GLEW",
            "IDBStore",
            "SDL",
            "SDL_gfx",
            "GLFW",
            "allocateUTF8",
            "allocateUTF8OnStack",
            "terminateWorker",
            "killThread",
            "cleanupThread",
            "registerTLSInit",
            "cancelThread",
            "spawnThread",
            "exitOnMainThread",
            "proxyToMainThread",
            "emscripten_receive_on_main_thread_js_callArgs",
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
            "embind_charCodes",
            "embind_init_charCodes",
            "readLatin1String",
            "getTypeName",
            "heap32VectorToArray",
            "requireRegisteredType",
            "UnboundTypeError",
            "PureVirtualError",
            "init_embind",
            "throwUnboundTypeError",
            "ensureOverloadTable",
            "exposePublicSymbol",
            "replacePublicSymbol",
            "extendError",
            "createNamedFunction",
            "embindRepr",
            "registeredInstances",
            "getBasestPointer",
            "getInheritedInstance",
            "getInheritedInstanceCount",
            "getLiveInheritedInstances",
            "registeredPointers",
            "registerType",
            "getShiftFromSize",
            "integerReadValueFromPointer",
            "floatReadValueFromPointer",
            "simpleReadValueFromPointer",
            "runDestructors",
            "craftInvokerFunction",
            "embind__requireFunction",
            "genericPointerToWireType",
            "constNoSmartPtrRawPointerToWireType",
            "nonConstNoSmartPtrRawPointerToWireType",
            "init_RegisteredPointer",
            "RegisteredPointer",
            "RegisteredPointer_getPointee",
            "RegisteredPointer_destructor",
            "RegisteredPointer_deleteObject",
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
            "ClassHandle_isAliasOf",
            "throwInstanceAlreadyDeleted",
            "ClassHandle_clone",
            "ClassHandle_delete",
            "deletionQueue",
            "ClassHandle_isDeleted",
            "ClassHandle_deleteLater",
            "flushPendingDeletes",
            "delayFunction",
            "setDelayFunction",
            "RegisteredClass",
            "shallowCopyInternalPointer",
            "downcastPointer",
            "upcastPointer",
            "char_0",
            "char_9",
            "makeLegalFunctionName",
            "emval_handles",
            "emval_symbols",
            "init_emval",
            "count_emval_handles",
            "Emval",
            "emval_newers",
            "emval_methodCallers",
            "emval_registeredMethods",
            "IDBFS",
          ];
          rl.forEach(Ve);
          var ol;
          Se = function e() {
            (ol || il(), ol || (Se = e));
          };
          function al() {
            (z(!x), Gi(), ie());
          }
          function il() {
            if (be > 0) return;
            if ((x || al(), x)) {
              (b(C), fe(), startWorker(C));
              return;
            }
            if ((_e(), be > 0)) return;
            function e() {
              ol ||
                ((ol = !0),
                (C.calledRun = !0),
                !H &&
                  (fe(),
                  b(C),
                  C.onRuntimeInitialized && C.onRuntimeInitialized(),
                  z(
                    !C._main,
                    'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]',
                  ),
                  ge()));
            }
            (C.setStatus
              ? (C.setStatus("Running..."),
                setTimeout(function () {
                  (setTimeout(function () {
                    C.setStatus("");
                  }, 1),
                    e());
                }, 1))
              : e(),
              le());
          }
          function ll() {
            var e = F,
              t = O,
              n = !1;
            F = O = function (t) {
              n = !0;
            };
            try {
              (Ci(0),
                ["stdout", "stderr"].forEach(function (e) {
                  var t = jt.analyzePath("/dev/" + e);
                  if (t) {
                    var r = t.object,
                      o = r.rdev,
                      a = Pt.ttys[o];
                    a && a.output && a.output.length && (n = !0);
                  }
                }));
            } catch (e) {}
            ((F = e),
              (O = t),
              n &&
                fn(
                  "stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.",
                ));
          }
          if (C.preInit)
            for (
              typeof C.preInit == "function" && (C.preInit = [C.preInit]);
              C.preInit.length > 0;
            )
              C.preInit.pop()();
          il();
          for (var sl of [
            [
              "GROWABLE_HEAP_U8",
              function () {
                return m();
              },
            ],
            [
              "GROWABLE_HEAP_F32",
              function () {
                return h();
              },
            ],
          ]) {
            var ul = sl[0],
              cl = sl[1];
            Object.defineProperty(C, ul, {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: cl,
            });
          }
          return a.ready;
        };
      })();
    ((m.BUILD_SHA = u),
      typeof l == "object" && typeof i == "object"
        ? (i.exports = m)
        : typeof define == "function" &&
          define.amd &&
          define([], function () {
            return m;
          }));
  },
  34,
);
