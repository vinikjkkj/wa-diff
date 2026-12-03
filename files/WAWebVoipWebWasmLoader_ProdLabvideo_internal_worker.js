__d(
  "WAWebVoipWebWasmLoader_ProdLabvideo_internal.worker",
  [
    "Promise",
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
        return function (r) {
          var a = this;
          r === void 0 && (r = {});
          function i() {
            return (W.buffer != z.buffer && ne(), z);
          }
          function l() {
            return (W.buffer != z.buffer && ne(), j);
          }
          function m() {
            return (W.buffer != z.buffer && ne(), K);
          }
          function p() {
            return (W.buffer != z.buffer && ne(), Q);
          }
          function _() {
            return (W.buffer != z.buffer && ne(), X);
          }
          function f() {
            return (W.buffer != z.buffer && ne(), Y);
          }
          function g() {
            return (W.buffer != z.buffer && ne(), J);
          }
          function h() {
            return (W.buffer != z.buffer && ne(), te);
          }
          var y = r,
            C,
            b;
          ((y.ready = new (s || (s = n("Promise")))(function (e, t) {
            ((C = e), (b = t));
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
              Object.getOwnPropertyDescriptor(y.ready, e) ||
                Object.defineProperty(y.ready, e, {
                  get: function () {
                    return ke(
                      "You are getting " +
                        e +
                        " on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js",
                    );
                  },
                  set: function () {
                    return ke(
                      "You are setting " +
                        e +
                        " on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js",
                    );
                  },
                });
            }));
          var v = Object.assign({}, y),
            S = [],
            R = "./this.program",
            L = function (t, n) {
              throw n;
            },
            E = typeof window == "object",
            k = typeof importScripts == "function",
            I =
              typeof process == "object" &&
              typeof process.versions == "object" &&
              typeof process.versions.node == "string",
            T = !E && !I && !k;
          if (y.ENVIRONMENT)
            throw new Error(
              "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)",
            );
          var D = y.ENVIRONMENT_IS_PTHREAD || !1,
            x = "";
          function $(e) {
            return y.locateFile ? y.locateFile(e, x) : x + e;
          }
          var P, N, M, w;
          if (T) {
            if (
              (typeof process == "object" && typeof n == "function") ||
              typeof window == "object" ||
              typeof importScripts == "function"
            )
              throw new Error(
                "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
              );
            (typeof read != "undefined" && (P = read),
              (M = function (t) {
                if (typeof readbuffer == "function")
                  return new Uint8Array(readbuffer(t));
                var e = read(t, "binary");
                return (G(typeof e == "object"), e);
              }),
              (N = function (t, n, r) {
                setTimeout(function () {
                  return n(M(t));
                });
              }),
              typeof clearTimeout == "undefined" &&
                (globalThis.clearTimeout = function (e) {}),
              typeof setTimeout == "undefined" &&
                (globalThis.setTimeout = function (e) {
                  return typeof e == "function" ? e() : ke();
                }),
              typeof scriptArgs != "undefined"
                ? (S = scriptArgs)
                : typeof arguments != "undefined" && (S = arguments),
              typeof quit == "function" &&
                (L = function (t, n) {
                  throw (
                    setTimeout(function () {
                      if (!(n instanceof pt)) {
                        var e = n;
                        (n &&
                          typeof n == "object" &&
                          n.stack &&
                          (e = [n, n.stack]),
                          F("exiting due to exception: " + e));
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
          } else if (E || k) {
            if (
              (k
                ? (x = self.location.href)
                : typeof document != "undefined" &&
                  document.currentScript &&
                  (x = document.currentScript.src),
              t && (x = t),
              x.indexOf("blob:") !== 0
                ? (x = x.substr(
                    0,
                    x.replace(/[?#].*/, "").lastIndexOf("/") + 1,
                  ))
                : (x = ""),
              !(
                typeof window == "object" || typeof importScripts == "function"
              ))
            )
              throw new Error(
                "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
              );
            ((P = function (t) {
              var e = new XMLHttpRequest();
              return (e.open("GET", t, !1), e.send(null), e.responseText);
            }),
              k &&
                (M = function (t) {
                  var e = new XMLHttpRequest();
                  return (
                    e.open("GET", t, !1),
                    (e.responseType = "arraybuffer"),
                    e.send(null),
                    new Uint8Array(e.response)
                  );
                }),
              (N = function (t, n, r) {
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
              (w = function (t) {
                return (document.title = t);
              }));
          } else throw new Error("environment detection error");
          var A = y.print || console.log.bind(console),
            F = y.printErr || console.error.bind(console);
          (Object.assign(y, v),
            (v = null),
            di(),
            y.arguments && (S = y.arguments),
            Fe("arguments", "arguments_"),
            y.thisProgram && (R = y.thisProgram),
            Fe("thisProgram", "thisProgram"),
            y.quit && (L = y.quit),
            Fe("quit", "quit_"),
            G(
              typeof y.memoryInitializerPrefixURL == "undefined",
              "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead",
            ),
            G(
              typeof y.pthreadMainPrefixURL == "undefined",
              "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead",
            ),
            G(
              typeof y.cdInitializerPrefixURL == "undefined",
              "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead",
            ),
            G(
              typeof y.filePackagePrefixURL == "undefined",
              "Module.filePackagePrefixURL option was removed, use Module.locateFile instead",
            ),
            G(
              typeof y.read == "undefined",
              "Module.read option was removed (modify read_ in JS)",
            ),
            G(
              typeof y.readAsync == "undefined",
              "Module.readAsync option was removed (modify readAsync in JS)",
            ),
            G(
              typeof y.readBinary == "undefined",
              "Module.readBinary option was removed (modify readBinary in JS)",
            ),
            G(
              typeof y.setWindowTitle == "undefined",
              "Module.setWindowTitle option was removed (modify setWindowTitle in JS)",
            ),
            G(
              typeof y.TOTAL_MEMORY == "undefined",
              "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY",
            ),
            Fe("asm", "wasmExports"),
            Fe("read", "read_"),
            Fe("readAsync", "readAsync"),
            Fe("readBinary", "readBinary"),
            Fe("setWindowTitle", "setWindowTitle"),
            G(
              E || k || I,
              "Pthreads do not work in this environment yet (need Web Workers, or an alternative to them)",
            ),
            G(
              !I,
              "node environment detected but not enabled at build time.  Add 'node' to `-sENVIRONMENT` to enable.",
            ),
            G(
              !T,
              "shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable.",
            ));
          var O;
          (y.wasmBinary && (O = y.wasmBinary), Fe("wasmBinary", "wasmBinary"));
          var B = y.noExitRuntime || !0;
          (Fe("noExitRuntime", "noExitRuntime"),
            typeof WebAssembly != "object" &&
              ke("no native wasm support detected"));
          var W,
            q,
            U,
            V = !1,
            H;
          function G(e, t) {
            e || ke("Assertion failed" + (t ? ": " + t : ""));
          }
          var z, j, K, Q, X, Y, J, Z, ee, te;
          function ne() {
            var e = W.buffer;
            ((y.HEAP8 = z = new Int8Array(e)),
              (y.HEAP16 = K = new Int16Array(e)),
              (y.HEAP32 = X = new Int32Array(e)),
              (y.HEAPU8 = j = new Uint8Array(e)),
              (y.HEAPU16 = Q = new Uint16Array(e)),
              (y.HEAPU32 = Y = new Uint32Array(e)),
              (y.HEAPF32 = J = new Float32Array(e)),
              (y.HEAPF64 = te = new Float64Array(e)),
              (y.HEAP64 = Z = new BigInt64Array(e)),
              (y.HEAPU64 = ee = new BigUint64Array(e)));
          }
          (G(
            !y.STACK_SIZE,
            "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time",
          ),
            G(
              typeof Int32Array != "undefined" &&
                typeof Float64Array != "undefined" &&
                Int32Array.prototype.subarray != null &&
                Int32Array.prototype.set != null,
              "JS engine does not provide full typed array support",
            ));
          var re = y.INITIAL_MEMORY || 11534336;
          if (
            (Fe("INITIAL_MEMORY", "INITIAL_MEMORY"),
            G(
              re >= 1048576,
              "INITIAL_MEMORY should be larger than STACK_SIZE, was " +
                re +
                "! (STACK_SIZE=1048576)",
            ),
            D)
          )
            W = y.wasmMemory;
          else if (y.wasmMemory) W = y.wasmMemory;
          else if (
            ((W = new WebAssembly.Memory({
              initial: re / 65536,
              maximum: 2147483648 / 65536,
              shared: !0,
            })),
            !(W.buffer instanceof SharedArrayBuffer))
          )
            throw (
              F(
                "requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag",
              ),
              I &&
                F(
                  "(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)",
                ),
              Error("bad memory")
            );
          (ne(), (re = W.buffer.byteLength), G(re % 65536 === 0));
          var oe;
          function ae() {
            var e = Bi();
            (G((e & 3) == 0),
              e == 0 && (e += 4),
              (f()[e >> 2] = 34821223),
              (f()[(e + 4) >> 2] = 2310721022),
              (f()[0] = 1668509029));
          }
          function ie() {
            if (!V) {
              var e = Bi();
              e == 0 && (e += 4);
              var t = f()[e >> 2],
                n = f()[(e + 4) >> 2];
              ((t != 34821223 || n != 2310721022) &&
                ke(
                  "Stack overflow! Stack cookie has been overwritten at " +
                    Jt(e) +
                    ", expected hex dwords 0x89BACDFE and 0x2135467, but received " +
                    Jt(n) +
                    " " +
                    Jt(t),
                ),
                f()[0] != 1668509029 &&
                  ke(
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
          var le = [],
            se = [],
            ue = [],
            ce = !1,
            de = 0;
          function me() {
            return B || de > 0;
          }
          function pe() {
            if ((G(!D), y.preRun))
              for (
                typeof y.preRun == "function" && (y.preRun = [y.preRun]);
                y.preRun.length;
              )
                ge(y.preRun.shift());
            tn(le);
          }
          function _e() {
            (G(!ce),
              (ce = !0),
              !D &&
                (ie(),
                !y.noFSInit && !zt.init.initialized && zt.init(),
                (zt.ignorePermissions = !1),
                $t.init(),
                tn(se)));
          }
          function fe() {
            if ((ie(), !D)) {
              if (y.postRun)
                for (
                  typeof y.postRun == "function" && (y.postRun = [y.postRun]);
                  y.postRun.length;
                )
                  ye(y.postRun.shift());
              tn(ue);
            }
          }
          function ge(e) {
            le.unshift(e);
          }
          function he(e) {
            se.unshift(e);
          }
          function ye(e) {
            ue.unshift(e);
          }
          (G(
            Math.imul,
            "This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
          ),
            G(
              Math.fround,
              "This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
            ),
            G(
              Math.clz32,
              "This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
            ),
            G(
              Math.trunc,
              "This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
            ));
          var Ce = 0,
            be = null,
            ve = null,
            Se = {};
          function Re(e) {
            for (var t = e; ; ) {
              if (!Se[e]) return e;
              e = t + Math.random();
            }
          }
          function Le(e) {
            (Ce++,
              y.monitorRunDependencies && y.monitorRunDependencies(Ce),
              e
                ? (G(!Se[e]),
                  (Se[e] = 1),
                  be === null &&
                    typeof setInterval != "undefined" &&
                    (be = setInterval(function () {
                      if (V) {
                        (clearInterval(be), (be = null));
                        return;
                      }
                      var e = !1;
                      for (var t in Se)
                        (e ||
                          ((e = !0), F("still waiting on run dependencies:")),
                          F("dependency: " + t));
                      e && F("(end of list)");
                    }, 1e4)))
                : F("warning: run dependency added without ID"));
          }
          function Ee(e) {
            if (
              (Ce--,
              y.monitorRunDependencies && y.monitorRunDependencies(Ce),
              e
                ? (G(Se[e]), delete Se[e])
                : F("warning: run dependency removed without ID"),
              Ce == 0 && (be !== null && (clearInterval(be), (be = null)), ve))
            ) {
              var t = ve;
              ((ve = null), t());
            }
          }
          function ke(e) {
            (y.onAbort && y.onAbort(e),
              (e = "Aborted(" + e + ")"),
              F(e),
              (V = !0),
              (H = 1),
              ce && Vi());
            var t = new WebAssembly.RuntimeError(e);
            throw (b(t), t);
          }
          var Ie = "data:application/octet-stream;base64,";
          function Te(e) {
            return e.startsWith(Ie);
          }
          function De(e) {
            return e.startsWith("file://");
          }
          function xe(e) {
            return function () {
              G(
                ce,
                "native function `" +
                  e +
                  "` called before runtime initialization",
              );
              var t = q[e];
              return (
                G(t, "exported native function `" + e + "` not found"),
                t.apply(null, arguments)
              );
            };
          }
          var $e = d;
          function Pe(e) {
            if (e == $e && O) return new Uint8Array(O);
            if (M) return M(e);
            throw "both async and sync fetching of the wasm failed";
          }
          function Ne(e) {
            return !O && (E || k) && typeof fetch == "function"
              ? fetch(e, { credentials: "same-origin" })
                  .then(function (t) {
                    if (!t.ok)
                      throw "failed to load wasm binary file at '" + e + "'";
                    return t.arrayBuffer();
                  })
                  .catch(function () {
                    return Pe(e);
                  })
              : (s || (s = n("Promise"))).resolve().then(function () {
                  return Pe(e);
                });
          }
          function Me(e, t, n) {
            return Ne(e)
              .then(function (e) {
                return WebAssembly.instantiate(e, t);
              })
              .then(function (e) {
                return e;
              })
              .then(n, function (e) {
                (F("failed to asynchronously prepare wasm: " + e),
                  De($e) &&
                    F(
                      "warning: Loading from a file URI (" +
                        $e +
                        ") is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing",
                    ),
                  ke(e));
              });
          }
          function we(e, t, n, r) {
            return !e &&
              typeof WebAssembly.instantiateStreaming == "function" &&
              !Te(t) &&
              typeof fetch == "function"
              ? fetch(t, { credentials: "same-origin" }).then(function (e) {
                  var o = WebAssembly.instantiateStreaming(e, n);
                  return o.then(r, function (e) {
                    return (
                      F("wasm streaming compile failed: " + e),
                      F("falling back to ArrayBuffer instantiation"),
                      Me(t, n, r)
                    );
                  });
                })
              : Me(t, n, r);
          }
          function Ae() {
            var e = { env: mi, wasi_snapshot_preview1: mi };
            function t(e, t) {
              var n = e.exports;
              return (
                (q = n),
                pn(q._emscripten_tls_init),
                (oe = q.__indirect_function_table),
                G(oe, "table not found in wasm exports"),
                he(q.__wasm_call_ctors),
                (U = t),
                Ee("wasm-instantiate"),
                n
              );
            }
            Le("wasm-instantiate");
            var n = y;
            function r(e) {
              (G(
                y === n,
                "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?",
              ),
                (n = null),
                t(e.instance, e.module));
            }
            if (y.instantiateWasm)
              try {
                return y.instantiateWasm(e, t);
              } catch (e) {
                (F("Module.instantiateWasm callback failed with error: " + e),
                  b(e));
              }
            return (we(O, $e, e, r).catch(b), {});
          }
          function Fe(e, t, n) {
            (n === void 0 && (n = !0),
              Object.getOwnPropertyDescriptor(y, e) ||
                Object.defineProperty(y, e, {
                  configurable: !0,
                  get: function () {
                    var r = n
                      ? " (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)"
                      : "";
                    ke(
                      "`Module." + e + "` has been replaced by `" + t + "`" + r,
                    );
                  },
                }));
          }
          function Oe(e) {
            Object.getOwnPropertyDescriptor(y, e) &&
              ke(
                "`Module." +
                  e +
                  "` was supplied but `" +
                  e +
                  "` not included in INCOMING_MODULE_JS_API",
              );
          }
          function Be(e) {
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
          function We(e, t) {
            typeof globalThis != "undefined" &&
              Object.defineProperty(globalThis, e, {
                configurable: !0,
                get: function () {
                  _n("`" + e + "` is not longer defined by emscripten. " + t);
                },
              });
          }
          We("buffer", "Please use HEAP8.buffer or wasmMemory.buffer");
          function qe(e) {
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
                    Be(e) &&
                      (t +=
                        ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                    _n(t));
                },
              }),
              Ue(e));
          }
          function Ue(e) {
            Object.getOwnPropertyDescriptor(y, e) ||
              Object.defineProperty(y, e, {
                configurable: !0,
                get: function () {
                  var t =
                    "'" +
                    e +
                    "' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)";
                  (Be(e) &&
                    (t +=
                      ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                    ke(t));
                },
              });
          }
          function Ve(e) {
            console.warn.apply(console, arguments);
          }
          var He = {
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
              typeof zt != "undefined" &&
                zt.syncfs &&
                zt.syncfs(!1, function (e) {});
            },
          };
          function Ge(e, t) {
            var n = t ? jt(t) : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onCallEvent({
              eventType: e,
              userData: "",
              eventDataJson: n,
            });
          }
          function ze(e) {
            if (e && !self.__mlAbortPatched) {
              self.__mlAbortPatched = !0;
              var t = ke;
              ke = function (n) {
                if (self.__inMLInference && y._wasm_throw_ml_abort) {
                  (y.onAbort && y.onAbort(n), (n = "Aborted(" + n + ")"), F(n));
                  var e = It(n) + 1,
                    r = ji(),
                    o = Qi(e);
                  (In(n, o, e), y._wasm_throw_ml_abort(o), Ki(r));
                  return;
                }
                t(n);
              };
            }
            self.__inMLInference = e;
          }
          function je(e, t) {
            if (!e || t <= 0) return 0;
            var n =
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getPersistentDirectoryPath();
            if (n) {
              var r = It(n) + 1;
              return (In(n, e, t), r);
            }
            return 0;
          }
          function Ke(e) {
            var t = e ? jt(e) : null,
              n =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBweModelPath({
                  versionName: t,
                });
            if (n) {
              var r = It(n) + 1,
                o = hi(r);
              return (In(n, o, r), o);
            }
            return null;
          }
          function Qe(e, t) {
            var n = t ? jt(t) : null,
              r =
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getMLModelPathForType(
                  { modelType: e, versionName: n },
                );
            if (r) {
              var o = It(r) + 1,
                a = hi(o);
              return (In(r, a, o), a);
            }
            return null;
          }
          function Xe(e, t) {
            if (t == null) {
              var n = new Error("get_random_bytes_js: rawBytesPtr is null");
              throw (n.stack, n);
            }
            var r = new Uint8Array(e),
              o = self.crypto.getRandomValues(r);
            ni(o, t);
          }
          function Ye(e) {
            var t = jt(e);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.isParticipantKnownContact(
              { jid: t },
            );
          }
          function Je(e, t, n, r, o, a, i, s, u, c) {
            if (
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks ||
              !self.WhatsAppVoipWasmWorkerCompatibleCallbacks
                .onVideoFrameWasmToJs
            )
              return 1;
            var d = l(),
              m = new Uint8Array(n);
            m.set(d.subarray(t, t + n));
            var p = jt(e);
            return (
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onVideoFrameWasmToJs(
                {
                  userJid: p,
                  frameBuffer: m.buffer,
                  width: r,
                  height: o,
                  orientation: a,
                  format: i,
                  timestamp: s,
                  isKeyFrame: u,
                  isScreenShare: c,
                },
              ),
              0
            );
          }
          function Ze(e, t, n, r) {
            var o = l(),
              a = new Uint8Array(r);
            a.set(o.subarray(n, n + r));
            var i = jt(t),
              s = jt(e);
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onSignalingXmpp({
              peerJid: s,
              callId: i,
              xmlPayload: a,
            });
          }
          function et(e, t) {
            var n = t ? jt(t).trim() : "";
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
              level: e,
              message: n,
            });
          }
          function tt(e, t, n, r, o) {
            var a = l(),
              i = a.length;
            if (e < 0 || e >= i || t < 0 || e + t > i) return -1;
            var s = a.subarray(e, e + t);
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.sendDataToRelay(
              { data: s, len: t, ip: jt(n), port: r, copyBeforePost: o !== 0 },
            );
          }
          function nt(e, t, n, r, o, a) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initCaptureDriverJS({
              sample_rate: e,
              channels: t,
              bits_per_sample: n,
              frames_per_chunk: r,
              device_type: o,
              auto_gain_control: !!a,
            });
          }
          function rt(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startCaptureJS({
              device_type: e,
            });
          }
          function ot(e) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopCaptureJS({
              device_type: e,
            });
          }
          function at(e, t, n, r) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initPlaybackDriverJS(
              {
                sample_rate: e,
                channels: t,
                bits_per_sample: n,
                frames_per_chunk: r,
              },
            );
          }
          function it() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startPlaybackJS();
          }
          function lt() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopPlaybackJS();
          }
          function st() {
            return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBrowserAudioProcessingStatus();
          }
          function ut(e, t, n) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startDesktopCaptureJS(
              { width: e, height: t, max_fps: n },
            );
          }
          function ct() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopDesktopCaptureJS();
          }
          function dt(e, t, n, r, o) {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startVideoCaptureJS({
              camera_id: jt(e),
              width: t,
              height: n,
              max_fps: r,
              isAVUpgrade: !!o,
            });
          }
          function mt() {
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopVideoCaptureJS();
          }
          function pt(e) {
            ((this.name = "ExitStatus"),
              (this.message = "Program terminated with exit(" + e + ")"),
              (this.status = e));
          }
          var _t = function (t) {
            (t.terminate(),
              t.removeAllMessageListeners("cmd"),
              t.addMessageListener("cmd", function (e) {
                var n = e.cmd;
                F(
                  'received "' +
                    n +
                    '" command from terminated worker: ' +
                    t.workerID,
                );
              }));
          };
          function ft(e) {
            (G(
              !D,
              "Internal Error! killThread() can only ever be called from main application thread!",
            ),
              G(e, "Internal Error! Null pthread_ptr in killThread!"));
            var t = en.pthreads[e];
            (delete en.pthreads[e],
              _t(t),
              Wi(e),
              en.runningWorkers.splice(en.runningWorkers.indexOf(t), 1),
              (t.pthread_ptr = 0));
          }
          function gt(e) {
            (G(
              !D,
              "Internal Error! cancelThread() can only ever be called from main application thread!",
            ),
              G(e, "Internal Error! Null pthread_ptr in cancelThread!"));
            var t = en.pthreads[e];
            t.postMessage({ cmd: "cancel", type: "cmd" });
          }
          function ht(e) {
            (G(
              !D,
              "Internal Error! cleanupThread() can only ever be called from main application thread!",
            ),
              G(e, "Internal Error! Null pthread_ptr in cleanupThread!"));
            var t = en.pthreads[e];
            (G(t), en.returnWorkerToPool(t));
          }
          var yt = function (t, n) {
            return (l().fill(0, t, t + n), t);
          };
          function Ct(e) {
            (G(
              !D,
              "Internal Error! spawnThread() can only ever be called from main application thread!",
            ),
              G(e.pthread_ptr, "Internal error, no pthread ptr!"));
            var t = en.getNewWorker();
            if (!t) return 6;
            (G(!t.pthread_ptr, "Internal error!"),
              en.runningWorkers.push(t),
              (en.pthreads[e.pthread_ptr] = t),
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
          var bt = {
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
                var e = bt.isAbs(t),
                  n = t.substr(-1) === "/";
                return (
                  (t = bt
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
                var e = bt.splitPath(t),
                  n = e[0],
                  r = e[1];
                return !n && !r
                  ? "."
                  : (r && (r = r.substr(0, r.length - 1)), n + r);
              },
              basename: function (t) {
                if (t === "/") return "/";
                ((t = bt.normalize(t)), (t = t.replace(/\/$/, "")));
                var e = t.lastIndexOf("/");
                return e === -1 ? t : t.substr(e + 1);
              },
              join: function () {
                var e = Array.prototype.slice.call(arguments);
                return bt.normalize(e.join("/"));
              },
              join2: function (t, n) {
                return bt.normalize(t + "/" + n);
              },
            },
            vt = function () {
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
              ke(
                "no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };",
              );
            },
            St = function (t) {
              return (St = vt())(t);
            },
            Rt = {
              resolve: function () {
                for (
                  var e = "", t = !1, n = arguments.length - 1;
                  n >= -1 && !t;
                  n--
                ) {
                  var r = n >= 0 ? arguments[n] : zt.cwd();
                  if (typeof r != "string")
                    throw new TypeError(
                      "Arguments to path.resolve must be strings",
                    );
                  if (!r) return "";
                  ((e = r + "/" + e), (t = bt.isAbs(r)));
                }
                return (
                  (e = bt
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
                ((t = Rt.resolve(t).substr(1)), (n = Rt.resolve(n).substr(1)));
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
            Lt =
              typeof TextDecoder != "undefined"
                ? new TextDecoder("utf8")
                : void 0,
            Et = function (t, n, r) {
              for (var e = n + r, o = n; t[o] && !(o >= e); ) ++o;
              if (o - n > 16 && t.buffer && Lt)
                return Lt.decode(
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
                        _n(
                          "Invalid UTF-8 leading byte " +
                            Jt(i) +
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
            kt = [],
            It = function (t) {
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
            Tt = function (t, n, r, o) {
              if ((G(typeof t == "string"), !(o > 0))) return 0;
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
                    _n(
                      "Invalid Unicode code point " +
                        Jt(l) +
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
          function Dt(e, t, n) {
            var r = n > 0 ? n : It(e) + 1,
              o = new Array(r),
              a = Tt(e, o, 0, o.length);
            return (t && (o.length = a), o);
          }
          var xt = function () {
              if (!kt.length) {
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
                kt = Dt(e, !0);
              }
              return kt.shift();
            },
            $t = {
              ttys: [],
              init: function () {},
              shutdown: function () {},
              register: function (t, n) {
                (($t.ttys[t] = { input: [], output: [], ops: n }),
                  zt.registerDevice(t, $t.stream_ops));
              },
              stream_ops: {
                open: function (t) {
                  var e = $t.ttys[t.node.rdev];
                  if (!e) throw new zt.ErrnoError(43);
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
                    throw new zt.ErrnoError(60);
                  for (var e = 0, i = 0; i < o; i++) {
                    var l;
                    try {
                      l = t.tty.ops.get_char(t.tty);
                    } catch (e) {
                      throw new zt.ErrnoError(29);
                    }
                    if (l === void 0 && e === 0) throw new zt.ErrnoError(6);
                    if (l == null) break;
                    (e++, (n[r + i] = l));
                  }
                  return (e && (t.node.timestamp = Date.now()), e);
                },
                write: function (t, n, r, o, a) {
                  if (!t.tty || !t.tty.ops.put_char)
                    throw new zt.ErrnoError(60);
                  try {
                    for (var e = 0; e < o; e++)
                      t.tty.ops.put_char(t.tty, n[r + e]);
                  } catch (e) {
                    throw new zt.ErrnoError(29);
                  }
                  return (o && (t.node.timestamp = Date.now()), e);
                },
              },
              default_tty_ops: {
                get_char: function (t) {
                  return xt();
                },
                put_char: function (t, n) {
                  n === null || n === 10
                    ? (A(Et(t.output, 0)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  t.output &&
                    t.output.length > 0 &&
                    (A(Et(t.output, 0)), (t.output = []));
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
                    ? (F(Et(t.output, 0)), (t.output = []))
                    : n != 0 && t.output.push(n);
                },
                fsync: function (t) {
                  t.output &&
                    t.output.length > 0 &&
                    (F(Et(t.output, 0)), (t.output = []));
                },
              },
            },
            Pt = function (t, n) {
              return (
                G(n, "alignment argument is required"),
                Math.ceil(t / n) * n
              );
            },
            Nt = function (t) {
              t = Pt(t, 65536);
              var e = Di(65536, t);
              return e ? yt(e, t) : 0;
            },
            Mt = {
              ops_table: null,
              mount: function (t) {
                return Mt.createNode(null, "/", 16895, 0);
              },
              createNode: function (t, n, r, o) {
                if (zt.isBlkdev(r) || zt.isFIFO(r)) throw new zt.ErrnoError(63);
                Mt.ops_table ||
                  (Mt.ops_table = {
                    dir: {
                      node: {
                        getattr: Mt.node_ops.getattr,
                        setattr: Mt.node_ops.setattr,
                        lookup: Mt.node_ops.lookup,
                        mknod: Mt.node_ops.mknod,
                        rename: Mt.node_ops.rename,
                        unlink: Mt.node_ops.unlink,
                        rmdir: Mt.node_ops.rmdir,
                        readdir: Mt.node_ops.readdir,
                        symlink: Mt.node_ops.symlink,
                      },
                      stream: { llseek: Mt.stream_ops.llseek },
                    },
                    file: {
                      node: {
                        getattr: Mt.node_ops.getattr,
                        setattr: Mt.node_ops.setattr,
                      },
                      stream: {
                        llseek: Mt.stream_ops.llseek,
                        read: Mt.stream_ops.read,
                        write: Mt.stream_ops.write,
                        allocate: Mt.stream_ops.allocate,
                        mmap: Mt.stream_ops.mmap,
                        msync: Mt.stream_ops.msync,
                      },
                    },
                    link: {
                      node: {
                        getattr: Mt.node_ops.getattr,
                        setattr: Mt.node_ops.setattr,
                        readlink: Mt.node_ops.readlink,
                      },
                      stream: {},
                    },
                    chrdev: {
                      node: {
                        getattr: Mt.node_ops.getattr,
                        setattr: Mt.node_ops.setattr,
                      },
                      stream: zt.chrdev_stream_ops,
                    },
                  });
                var e = zt.createNode(t, n, r, o);
                return (
                  zt.isDir(e.mode)
                    ? ((e.node_ops = Mt.ops_table.dir.node),
                      (e.stream_ops = Mt.ops_table.dir.stream),
                      (e.contents = {}))
                    : zt.isFile(e.mode)
                      ? ((e.node_ops = Mt.ops_table.file.node),
                        (e.stream_ops = Mt.ops_table.file.stream),
                        (e.usedBytes = 0),
                        (e.contents = null))
                      : zt.isLink(e.mode)
                        ? ((e.node_ops = Mt.ops_table.link.node),
                          (e.stream_ops = Mt.ops_table.link.stream))
                        : zt.isChrdev(e.mode) &&
                          ((e.node_ops = Mt.ops_table.chrdev.node),
                          (e.stream_ops = Mt.ops_table.chrdev.stream)),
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
                    (e.dev = zt.isChrdev(t.mode) ? t.id : 1),
                    (e.ino = t.id),
                    (e.mode = t.mode),
                    (e.nlink = 1),
                    (e.uid = 0),
                    (e.gid = 0),
                    (e.rdev = t.rdev),
                    zt.isDir(t.mode)
                      ? (e.size = 4096)
                      : zt.isFile(t.mode)
                        ? (e.size = t.usedBytes)
                        : zt.isLink(t.mode)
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
                    n.size !== void 0 && Mt.resizeFileStorage(t, n.size));
                },
                lookup: function (t, n) {
                  throw zt.genericErrors[44];
                },
                mknod: function (t, n, r, o) {
                  return Mt.createNode(t, n, r, o);
                },
                rename: function (t, n, r) {
                  if (zt.isDir(t.mode)) {
                    var e;
                    try {
                      e = zt.lookupNode(n, r);
                    } catch (e) {}
                    if (e)
                      for (var o in e.contents) throw new zt.ErrnoError(55);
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
                  var e = zt.lookupNode(t, n);
                  for (var r in e.contents) throw new zt.ErrnoError(55);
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
                  var e = Mt.createNode(t, n, 41471, 0);
                  return ((e.link = r), e);
                },
                readlink: function (t) {
                  if (!zt.isLink(t.mode)) throw new zt.ErrnoError(28);
                  return t.link;
                },
              },
              stream_ops: {
                read: function (t, n, r, o, a) {
                  var e = t.node.contents;
                  if (a >= t.node.usedBytes) return 0;
                  var i = Math.min(t.node.usedBytes - a, o);
                  if ((G(i >= 0), i > 8 && e.subarray))
                    n.set(e.subarray(a, a + i), r);
                  else for (var l = 0; l < i; l++) n[r + l] = e[a + l];
                  return i;
                },
                write: function (t, n, r, o, a, l) {
                  if (
                    (G(!(n instanceof ArrayBuffer)),
                    n.buffer === i().buffer && (l = !1),
                    !o)
                  )
                    return 0;
                  var e = t.node;
                  if (
                    ((e.timestamp = Date.now()),
                    n.subarray && (!e.contents || e.contents.subarray))
                  ) {
                    if (l)
                      return (
                        G(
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
                    (Mt.expandFileStorage(e, a + o),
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
                        zt.isFile(t.node.mode) &&
                        (e += t.node.usedBytes),
                    e < 0)
                  )
                    throw new zt.ErrnoError(28);
                  return e;
                },
                allocate: function (t, n, r) {
                  (Mt.expandFileStorage(t.node, n + r),
                    (t.node.usedBytes = Math.max(t.node.usedBytes, n + r)));
                },
                mmap: function (t, n, r, o, a) {
                  if (!zt.isFile(t.node.mode)) throw new zt.ErrnoError(43);
                  var e,
                    l,
                    s = t.node.contents;
                  if (!(a & 2) && s.buffer === i().buffer)
                    ((l = !1), (e = s.byteOffset));
                  else {
                    if (
                      ((r > 0 || r + n < s.length) &&
                        (s.subarray
                          ? (s = s.subarray(r, r + n))
                          : (s = Array.prototype.slice.call(s, r, r + n))),
                      (l = !0),
                      (e = Nt(n)),
                      !e)
                    )
                      throw new zt.ErrnoError(48);
                    i().set(s, e);
                  }
                  return { ptr: e, allocated: l };
                },
                msync: function (t, n, r, o, a) {
                  return (Mt.stream_ops.write(t, n, 0, o, r, !1), 0);
                },
              },
            },
            wt = function (t, n, r, o) {
              var e = o ? "" : Re("al " + t);
              (N(
                t,
                function (r) {
                  (G(
                    r,
                    'Loading data file "' + t + '" failed (no arrayBuffer).',
                  ),
                    n(new Uint8Array(r)),
                    e && Ee(e));
                },
                function (e) {
                  if (r) r();
                  else throw 'Loading data file "' + t + '" failed.';
                },
              ),
                e && Le(e));
            },
            At = y.preloadPlugins || [];
          function Ft(e, t, n, r) {
            typeof fa != "undefined" && fa.init();
            var o = !1;
            return (
              At.forEach(function (a) {
                o || (a.canHandle(t) && (a.handle(e, t, n, r), (o = !0)));
              }),
              o
            );
          }
          function Ot(e, t, n, r, o, a, i, l, s, u) {
            var c = t ? Rt.resolve(bt.join2(e, t)) : e,
              d = Re("cp " + c);
            function m(n) {
              function m(n) {
                (u && u(),
                  l || zt.createDataFile(e, t, n, r, o, s),
                  a && a(),
                  Ee(d));
              }
              Ft(n, c, m, function () {
                (i && i(), Ee(d));
              }) || m(n);
            }
            (Le(d),
              typeof n == "string"
                ? wt(
                    n,
                    function (e) {
                      return m(e);
                    },
                    i,
                  )
                : m(n));
          }
          function Bt(e) {
            var t = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 },
              n = t[e];
            if (typeof n == "undefined")
              throw new Error("Unknown file open mode: " + e);
            return n;
          }
          function Wt(e, t) {
            var n = 0;
            return (e && (n |= 365), t && (n |= 146), n);
          }
          var qt = {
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
                  G(e, "IDBFS used, but indexedDB not supported"),
                  e
                );
              }),
              DB_VERSION: 21,
              DB_STORE_NAME: "FILE_DATA",
              mount: function (t) {
                return Mt.mount.apply(null, arguments);
              },
              syncfs: function (t, n, r) {
                qt.getLocalSet(t, function (e, o) {
                  if (e) return r(e);
                  qt.getRemoteSet(t, function (e, t) {
                    if (e) return r(e);
                    var a = n ? t : o,
                      i = n ? o : t;
                    qt.reconcile(a, i, r);
                  });
                });
              },
              quit: function () {
                (Object.values(qt.dbs).forEach(function (e) {
                  return e.close();
                }),
                  (qt.dbs = {}));
              },
              getDB: function (t, n) {
                var e = qt.dbs[t];
                if (e) return n(null, e);
                var r;
                try {
                  r = qt.indexedDB().open(t, qt.DB_VERSION);
                } catch (e) {
                  return n(e);
                }
                if (!r) return n("Unable to connect to IndexedDB");
                ((r.onupgradeneeded = function (e) {
                  var t = e.target.result,
                    n = e.target.transaction,
                    r;
                  (t.objectStoreNames.contains(qt.DB_STORE_NAME)
                    ? (r = n.objectStore(qt.DB_STORE_NAME))
                    : (r = t.createObjectStore(qt.DB_STORE_NAME)),
                    r.indexNames.contains("timestamp") ||
                      r.createIndex("timestamp", "timestamp", { unique: !1 }));
                }),
                  (r.onsuccess = function () {
                    ((e = r.result), (qt.dbs[t] = e), n(null, e));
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
                    return bt.join2(e, t);
                  };
                }
                for (
                  var a = zt
                    .readdir(t.mountpoint)
                    .filter(r)
                    .map(o(t.mountpoint));
                  a.length;
                ) {
                  var i = a.pop(),
                    l;
                  try {
                    l = zt.stat(i);
                  } catch (e) {
                    return n(e);
                  }
                  (zt.isDir(l.mode) &&
                    a.push.apply(a, zt.readdir(i).filter(r).map(o(i))),
                    (e[i] = { timestamp: l.mtime }));
                }
                return n(null, { type: "local", entries: e });
              },
              getRemoteSet: function (t, n) {
                var e = {};
                qt.getDB(t.mountpoint, function (t, r) {
                  if (t) return n(t);
                  try {
                    var o = r.transaction([qt.DB_STORE_NAME], "readonly");
                    o.onerror = function (e) {
                      (n(e.target.error), e.preventDefault());
                    };
                    var a = o.objectStore(qt.DB_STORE_NAME),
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
                  var o = zt.lookupPath(t);
                  ((r = o.node), (e = zt.stat(t)));
                } catch (e) {
                  return n(e);
                }
                return zt.isDir(e.mode)
                  ? n(null, { timestamp: e.mtime, mode: e.mode })
                  : zt.isFile(e.mode)
                    ? ((r.contents = Mt.getFileDataAsTypedArray(r)),
                      n(null, {
                        timestamp: e.mtime,
                        mode: e.mode,
                        contents: r.contents,
                      }))
                    : n(new Error("node type not supported"));
              },
              storeLocalEntry: function (t, n, r) {
                try {
                  if (zt.isDir(n.mode)) zt.mkdirTree(t, n.mode);
                  else if (zt.isFile(n.mode))
                    zt.writeFile(t, n.contents, { canOwn: !0 });
                  else return r(new Error("node type not supported"));
                  (zt.chmod(t, n.mode), zt.utime(t, n.timestamp, n.timestamp));
                } catch (e) {
                  return r(e);
                }
                r(null);
              },
              removeLocalEntry: function (t, n) {
                try {
                  var e = zt.stat(t);
                  zt.isDir(e.mode)
                    ? zt.rmdir(t)
                    : zt.isFile(e.mode) && zt.unlink(t);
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
                var i = [];
                if (
                  (Object.keys(n.entries).forEach(function (n) {
                    t.entries[n] || (i.push(n), e++);
                  }),
                  !e)
                )
                  return r(null);
                var l = !1,
                  s = t.type === "remote" ? t.db : n.db,
                  u = s.transaction([qt.DB_STORE_NAME], "readwrite"),
                  c = u.objectStore(qt.DB_STORE_NAME);
                function d(e) {
                  if (e && !l) return ((l = !0), r(e));
                }
                ((u.onerror = function (e) {
                  (d(a.error), e.preventDefault());
                }),
                  (u.oncomplete = function (e) {
                    l || r(null);
                  }),
                  o.sort().forEach(function (e) {
                    n.type === "local"
                      ? qt.loadRemoteEntry(c, e, function (t, n) {
                          if (t) return d(t);
                          qt.storeLocalEntry(e, n, d);
                        })
                      : qt.loadLocalEntry(e, function (t, n) {
                          if (t) return d(t);
                          qt.storeRemoteEntry(c, e, n, d);
                        });
                  }),
                  i
                    .sort()
                    .reverse()
                    .forEach(function (e) {
                      n.type === "local"
                        ? qt.removeLocalEntry(e, d)
                        : qt.removeRemoteEntry(c, e, d);
                    }));
              },
            },
            Ut = {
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
            Vt = {};
          function Ht(e) {
            return (
              _n(
                "warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling",
              ),
              e
            );
          }
          function Gt(e) {
            var t = /\b_Z[\w\d_]+/g;
            return e.replace(t, function (e) {
              var t = Ht(e);
              return e === t ? e : t + " [" + e + "]";
            });
          }
          var zt = {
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
                if ((n === void 0 && (n = {}), (t = Rt.resolve(t)), !t))
                  return { path: "", node: null };
                var e = { follow_mount: !0, recurse_count: 0 };
                if (((n = Object.assign(e, n)), n.recurse_count > 8))
                  throw new zt.ErrnoError(32);
                for (
                  var r = t.split("/").filter(function (e) {
                      return !!e;
                    }),
                    o = zt.root,
                    a = "/",
                    i = 0;
                  i < r.length;
                  i++
                ) {
                  var l = i === r.length - 1;
                  if (l && n.parent) break;
                  if (
                    ((o = zt.lookupNode(o, r[i])),
                    (a = bt.join2(a, r[i])),
                    zt.isMountpoint(o) &&
                      (!l || (l && n.follow_mount)) &&
                      (o = o.mounted.root),
                    !l || n.follow)
                  )
                    for (var s = 0; zt.isLink(o.mode); ) {
                      var u = zt.readlink(a);
                      a = Rt.resolve(bt.dirname(a), u);
                      var c = zt.lookupPath(a, {
                        recurse_count: n.recurse_count + 1,
                      });
                      if (((o = c.node), s++ > 40)) throw new zt.ErrnoError(32);
                    }
                }
                return { path: a, node: o };
              },
              getPath: function (t) {
                for (var e; ; ) {
                  if (zt.isRoot(t)) {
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
                return ((t + e) >>> 0) % zt.nameTable.length;
              },
              hashAddNode: function (t) {
                var e = zt.hashName(t.parent.id, t.name);
                ((t.name_next = zt.nameTable[e]), (zt.nameTable[e] = t));
              },
              hashRemoveNode: function (t) {
                var e = zt.hashName(t.parent.id, t.name);
                if (zt.nameTable[e] === t) zt.nameTable[e] = t.name_next;
                else
                  for (var n = zt.nameTable[e]; n; ) {
                    if (n.name_next === t) {
                      n.name_next = t.name_next;
                      break;
                    }
                    n = n.name_next;
                  }
              },
              lookupNode: function (t, n) {
                var e = zt.mayLookup(t);
                if (e) throw new zt.ErrnoError(e, t);
                for (
                  var r = zt.hashName(t.id, n), o = zt.nameTable[r];
                  o;
                  o = o.name_next
                ) {
                  var a = o.name;
                  if (o.parent.id === t.id && a === n) return o;
                }
                return zt.lookup(t, n);
              },
              createNode: function (t, n, r, o) {
                G(typeof t == "object");
                var e = new zt.FSNode(t, n, r, o);
                return (zt.hashAddNode(e), e);
              },
              destroyNode: function (t) {
                zt.hashRemoveNode(t);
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
                return zt.ignorePermissions
                  ? 0
                  : (n.includes("r") && !(t.mode & 292)) ||
                      (n.includes("w") && !(t.mode & 146)) ||
                      (n.includes("x") && !(t.mode & 73))
                    ? 2
                    : 0;
              },
              mayLookup: function (t) {
                var e = zt.nodePermissions(t, "x");
                return e || (t.node_ops.lookup ? 0 : 2);
              },
              mayCreate: function (t, n) {
                try {
                  var e = zt.lookupNode(t, n);
                  return 20;
                } catch (e) {}
                return zt.nodePermissions(t, "wx");
              },
              mayDelete: function (t, n, r) {
                var e;
                try {
                  e = zt.lookupNode(t, n);
                } catch (e) {
                  return e.errno;
                }
                var o = zt.nodePermissions(t, "wx");
                if (o) return o;
                if (r) {
                  if (!zt.isDir(e.mode)) return 54;
                  if (zt.isRoot(e) || zt.getPath(e) === zt.cwd()) return 10;
                } else if (zt.isDir(e.mode)) return 31;
                return 0;
              },
              mayOpen: function (t, n) {
                return t
                  ? zt.isLink(t.mode)
                    ? 32
                    : zt.isDir(t.mode) &&
                        (zt.flagsToPermissionString(n) !== "r" || n & 512)
                      ? 31
                      : zt.nodePermissions(t, zt.flagsToPermissionString(n))
                  : 44;
              },
              MAX_OPEN_FDS: 4096,
              nextfd: function () {
                for (var e = 0; e <= zt.MAX_OPEN_FDS; e++)
                  if (!zt.streams[e]) return e;
                throw new zt.ErrnoError(33);
              },
              getStreamChecked: function (t) {
                var e = zt.getStream(t);
                if (!e) throw new zt.ErrnoError(8);
                return e;
              },
              getStream: function (t) {
                return zt.streams[t];
              },
              createStream: function (t, n) {
                return (
                  n === void 0 && (n = -1),
                  zt.FSStream ||
                    ((zt.FSStream = function () {
                      this.shared = {};
                    }),
                    (zt.FSStream.prototype = {}),
                    Object.defineProperties(zt.FSStream.prototype, {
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
                  (t = Object.assign(new zt.FSStream(), t)),
                  n == -1 && (n = zt.nextfd()),
                  (t.fd = n),
                  (zt.streams[n] = t),
                  t
                );
              },
              closeStream: function (t) {
                zt.streams[t] = null;
              },
              chrdev_stream_ops: {
                open: function (t) {
                  var e = zt.getDevice(t.node.rdev);
                  ((t.stream_ops = e.stream_ops),
                    t.stream_ops.open && t.stream_ops.open(t));
                },
                llseek: function () {
                  throw new zt.ErrnoError(70);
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
                zt.devices[t] = { stream_ops: n };
              },
              getDevice: function (t) {
                return zt.devices[t];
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
                  zt.syncFSRequests++,
                  zt.syncFSRequests > 1 &&
                    F(
                      "warning: " +
                        zt.syncFSRequests +
                        " FS.syncfs operations in flight at once, probably just doing extra work",
                    ));
                var e = zt.getMounts(zt.root.mount),
                  r = 0;
                function o(e) {
                  return (G(zt.syncFSRequests > 0), zt.syncFSRequests--, n(e));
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
                if (e && zt.root) throw new zt.ErrnoError(10);
                if (!e && !o) {
                  var i = zt.lookupPath(r, { follow_mount: !1 });
                  if (((r = i.path), (a = i.node), zt.isMountpoint(a)))
                    throw new zt.ErrnoError(10);
                  if (!zt.isDir(a.mode)) throw new zt.ErrnoError(54);
                }
                var l = { type: t, opts: n, mountpoint: r, mounts: [] },
                  s = t.mount(l);
                return (
                  (s.mount = l),
                  (l.root = s),
                  e
                    ? (zt.root = s)
                    : a && ((a.mounted = l), a.mount && a.mount.mounts.push(l)),
                  s
                );
              },
              unmount: function (t) {
                var e = zt.lookupPath(t, { follow_mount: !1 });
                if (!zt.isMountpoint(e.node)) throw new zt.ErrnoError(28);
                var n = e.node,
                  r = n.mounted,
                  o = zt.getMounts(r);
                (Object.keys(zt.nameTable).forEach(function (e) {
                  for (var t = zt.nameTable[e]; t; ) {
                    var n = t.name_next;
                    (o.includes(t.mount) && zt.destroyNode(t), (t = n));
                  }
                }),
                  (n.mounted = null));
                var a = n.mount.mounts.indexOf(r);
                (G(a !== -1), n.mount.mounts.splice(a, 1));
              },
              lookup: function (t, n) {
                return t.node_ops.lookup(t, n);
              },
              mknod: function (t, n, r) {
                var e = zt.lookupPath(t, { parent: !0 }),
                  o = e.node,
                  a = bt.basename(t);
                if (!a || a === "." || a === "..") throw new zt.ErrnoError(28);
                var i = zt.mayCreate(o, a);
                if (i) throw new zt.ErrnoError(i);
                if (!o.node_ops.mknod) throw new zt.ErrnoError(63);
                return o.node_ops.mknod(o, a, n, r);
              },
              create: function (t, n) {
                return (
                  (n = n !== void 0 ? n : 438),
                  (n &= 4095),
                  (n |= 32768),
                  zt.mknod(t, n, 0)
                );
              },
              mkdir: function (t, n) {
                return (
                  (n = n !== void 0 ? n : 511),
                  (n &= 1023),
                  (n |= 16384),
                  zt.mknod(t, n, 0)
                );
              },
              mkdirTree: function (t, n) {
                for (var e = t.split("/"), r = "", o = 0; o < e.length; ++o)
                  if (e[o]) {
                    r += "/" + e[o];
                    try {
                      zt.mkdir(r, n);
                    } catch (e) {
                      if (e.errno != 20) throw e;
                    }
                  }
              },
              mkdev: function (t, n, r) {
                return (
                  typeof r == "undefined" && ((r = n), (n = 438)),
                  (n |= 8192),
                  zt.mknod(t, n, r)
                );
              },
              symlink: function (t, n) {
                if (!Rt.resolve(t)) throw new zt.ErrnoError(44);
                var e = zt.lookupPath(n, { parent: !0 }),
                  r = e.node;
                if (!r) throw new zt.ErrnoError(44);
                var o = bt.basename(n),
                  a = zt.mayCreate(r, o);
                if (a) throw new zt.ErrnoError(a);
                if (!r.node_ops.symlink) throw new zt.ErrnoError(63);
                return r.node_ops.symlink(r, o, t);
              },
              rename: function (t, n) {
                var e = bt.dirname(t),
                  r = bt.dirname(n),
                  o = bt.basename(t),
                  a = bt.basename(n),
                  i,
                  l,
                  s;
                if (
                  ((i = zt.lookupPath(t, { parent: !0 })),
                  (l = i.node),
                  (i = zt.lookupPath(n, { parent: !0 })),
                  (s = i.node),
                  !l || !s)
                )
                  throw new zt.ErrnoError(44);
                if (l.mount !== s.mount) throw new zt.ErrnoError(75);
                var u = zt.lookupNode(l, o),
                  c = Rt.relative(t, r);
                if (c.charAt(0) !== ".") throw new zt.ErrnoError(28);
                if (((c = Rt.relative(n, e)), c.charAt(0) !== "."))
                  throw new zt.ErrnoError(55);
                var d;
                try {
                  d = zt.lookupNode(s, a);
                } catch (e) {}
                if (u !== d) {
                  var m = zt.isDir(u.mode),
                    p = zt.mayDelete(l, o, m);
                  if (p) throw new zt.ErrnoError(p);
                  if (((p = d ? zt.mayDelete(s, a, m) : zt.mayCreate(s, a)), p))
                    throw new zt.ErrnoError(p);
                  if (!l.node_ops.rename) throw new zt.ErrnoError(63);
                  if (zt.isMountpoint(u) || (d && zt.isMountpoint(d)))
                    throw new zt.ErrnoError(10);
                  if (s !== l && ((p = zt.nodePermissions(l, "w")), p))
                    throw new zt.ErrnoError(p);
                  zt.hashRemoveNode(u);
                  try {
                    l.node_ops.rename(u, s, a);
                  } catch (e) {
                    throw e;
                  } finally {
                    zt.hashAddNode(u);
                  }
                }
              },
              rmdir: function (t) {
                var e = zt.lookupPath(t, { parent: !0 }),
                  n = e.node,
                  r = bt.basename(t),
                  o = zt.lookupNode(n, r),
                  a = zt.mayDelete(n, r, !0);
                if (a) throw new zt.ErrnoError(a);
                if (!n.node_ops.rmdir) throw new zt.ErrnoError(63);
                if (zt.isMountpoint(o)) throw new zt.ErrnoError(10);
                (n.node_ops.rmdir(n, r), zt.destroyNode(o));
              },
              readdir: function (t) {
                var e = zt.lookupPath(t, { follow: !0 }),
                  n = e.node;
                if (!n.node_ops.readdir) throw new zt.ErrnoError(54);
                return n.node_ops.readdir(n);
              },
              unlink: function (t) {
                var e = zt.lookupPath(t, { parent: !0 }),
                  n = e.node;
                if (!n) throw new zt.ErrnoError(44);
                var r = bt.basename(t),
                  o = zt.lookupNode(n, r),
                  a = zt.mayDelete(n, r, !1);
                if (a) throw new zt.ErrnoError(a);
                if (!n.node_ops.unlink) throw new zt.ErrnoError(63);
                if (zt.isMountpoint(o)) throw new zt.ErrnoError(10);
                (n.node_ops.unlink(n, r), zt.destroyNode(o));
              },
              readlink: function (t) {
                var e = zt.lookupPath(t),
                  n = e.node;
                if (!n) throw new zt.ErrnoError(44);
                if (!n.node_ops.readlink) throw new zt.ErrnoError(28);
                return Rt.resolve(zt.getPath(n.parent), n.node_ops.readlink(n));
              },
              stat: function (t, n) {
                var e = zt.lookupPath(t, { follow: !n }),
                  r = e.node;
                if (!r) throw new zt.ErrnoError(44);
                if (!r.node_ops.getattr) throw new zt.ErrnoError(63);
                return r.node_ops.getattr(r);
              },
              lstat: function (t) {
                return zt.stat(t, !0);
              },
              chmod: function (t, n, r) {
                var e;
                if (typeof t == "string") {
                  var o = zt.lookupPath(t, { follow: !r });
                  e = o.node;
                } else e = t;
                if (!e.node_ops.setattr) throw new zt.ErrnoError(63);
                e.node_ops.setattr(e, {
                  mode: (n & 4095) | (e.mode & -4096),
                  timestamp: Date.now(),
                });
              },
              lchmod: function (t, n) {
                zt.chmod(t, n, !0);
              },
              fchmod: function (t, n) {
                var e = zt.getStreamChecked(t);
                zt.chmod(e.node, n);
              },
              chown: function (t, n, r, o) {
                var e;
                if (typeof t == "string") {
                  var a = zt.lookupPath(t, { follow: !o });
                  e = a.node;
                } else e = t;
                if (!e.node_ops.setattr) throw new zt.ErrnoError(63);
                e.node_ops.setattr(e, { timestamp: Date.now() });
              },
              lchown: function (t, n, r) {
                zt.chown(t, n, r, !0);
              },
              fchown: function (t, n, r) {
                var e = zt.getStreamChecked(t);
                zt.chown(e.node, n, r);
              },
              truncate: function (t, n) {
                if (n < 0) throw new zt.ErrnoError(28);
                var e;
                if (typeof t == "string") {
                  var r = zt.lookupPath(t, { follow: !0 });
                  e = r.node;
                } else e = t;
                if (!e.node_ops.setattr) throw new zt.ErrnoError(63);
                if (zt.isDir(e.mode)) throw new zt.ErrnoError(31);
                if (!zt.isFile(e.mode)) throw new zt.ErrnoError(28);
                var o = zt.nodePermissions(e, "w");
                if (o) throw new zt.ErrnoError(o);
                e.node_ops.setattr(e, { size: n, timestamp: Date.now() });
              },
              ftruncate: function (t, n) {
                var e = zt.getStreamChecked(t);
                if ((e.flags & 2097155) === 0) throw new zt.ErrnoError(28);
                zt.truncate(e.node, n);
              },
              utime: function (t, n, r) {
                var e = zt.lookupPath(t, { follow: !0 }),
                  o = e.node;
                o.node_ops.setattr(o, { timestamp: Math.max(n, r) });
              },
              open: function (t, n, r) {
                if (t === "") throw new zt.ErrnoError(44);
                ((n = typeof n == "string" ? Bt(n) : n),
                  (r = typeof r == "undefined" ? 438 : r),
                  n & 64 ? (r = (r & 4095) | 32768) : (r = 0));
                var e;
                if (typeof t == "object") e = t;
                else {
                  t = bt.normalize(t);
                  try {
                    var o = zt.lookupPath(t, { follow: !(n & 131072) });
                    e = o.node;
                  } catch (e) {}
                }
                var a = !1;
                if (n & 64)
                  if (e) {
                    if (n & 128) throw new zt.ErrnoError(20);
                  } else ((e = zt.mknod(t, r, 0)), (a = !0));
                if (!e) throw new zt.ErrnoError(44);
                if (
                  (zt.isChrdev(e.mode) && (n &= -513),
                  n & 65536 && !zt.isDir(e.mode))
                )
                  throw new zt.ErrnoError(54);
                if (!a) {
                  var i = zt.mayOpen(e, n);
                  if (i) throw new zt.ErrnoError(i);
                }
                (n & 512 && !a && zt.truncate(e, 0), (n &= -131713));
                var l = zt.createStream({
                  node: e,
                  path: zt.getPath(e),
                  flags: n,
                  seekable: !0,
                  position: 0,
                  stream_ops: e.stream_ops,
                  ungotten: [],
                  error: !1,
                });
                return (
                  l.stream_ops.open && l.stream_ops.open(l),
                  y.logReadFiles &&
                    !(n & 1) &&
                    (zt.readFiles || (zt.readFiles = {}),
                    t in zt.readFiles || (zt.readFiles[t] = 1)),
                  l
                );
              },
              close: function (t) {
                if (zt.isClosed(t)) throw new zt.ErrnoError(8);
                t.getdents && (t.getdents = null);
                try {
                  t.stream_ops.close && t.stream_ops.close(t);
                } catch (e) {
                  throw e;
                } finally {
                  zt.closeStream(t.fd);
                }
                t.fd = null;
              },
              isClosed: function (t) {
                return t.fd === null;
              },
              llseek: function (t, n, r) {
                if (zt.isClosed(t)) throw new zt.ErrnoError(8);
                if (!t.seekable || !t.stream_ops.llseek)
                  throw new zt.ErrnoError(70);
                if (r != 0 && r != 1 && r != 2) throw new zt.ErrnoError(28);
                return (
                  (t.position = t.stream_ops.llseek(t, n, r)),
                  (t.ungotten = []),
                  t.position
                );
              },
              read: function (t, n, r, o, a) {
                if ((G(r >= 0), o < 0 || a < 0)) throw new zt.ErrnoError(28);
                if (zt.isClosed(t)) throw new zt.ErrnoError(8);
                if ((t.flags & 2097155) === 1) throw new zt.ErrnoError(8);
                if (zt.isDir(t.node.mode)) throw new zt.ErrnoError(31);
                if (!t.stream_ops.read) throw new zt.ErrnoError(28);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new zt.ErrnoError(70);
                var i = t.stream_ops.read(t, n, r, o, a);
                return (e || (t.position += i), i);
              },
              write: function (t, n, r, o, a, i) {
                if ((G(r >= 0), o < 0 || a < 0)) throw new zt.ErrnoError(28);
                if (zt.isClosed(t)) throw new zt.ErrnoError(8);
                if ((t.flags & 2097155) === 0) throw new zt.ErrnoError(8);
                if (zt.isDir(t.node.mode)) throw new zt.ErrnoError(31);
                if (!t.stream_ops.write) throw new zt.ErrnoError(28);
                t.seekable && t.flags & 1024 && zt.llseek(t, 0, 2);
                var e = typeof a != "undefined";
                if (!e) a = t.position;
                else if (!t.seekable) throw new zt.ErrnoError(70);
                var l = t.stream_ops.write(t, n, r, o, a, i);
                return (e || (t.position += l), l);
              },
              allocate: function (t, n, r) {
                if (zt.isClosed(t)) throw new zt.ErrnoError(8);
                if (n < 0 || r <= 0) throw new zt.ErrnoError(28);
                if ((t.flags & 2097155) === 0) throw new zt.ErrnoError(8);
                if (!zt.isFile(t.node.mode) && !zt.isDir(t.node.mode))
                  throw new zt.ErrnoError(43);
                if (!t.stream_ops.allocate) throw new zt.ErrnoError(138);
                t.stream_ops.allocate(t, n, r);
              },
              mmap: function (t, n, r, o, a) {
                if ((o & 2) !== 0 && (a & 2) === 0 && (t.flags & 2097155) !== 2)
                  throw new zt.ErrnoError(2);
                if ((t.flags & 2097155) === 1) throw new zt.ErrnoError(2);
                if (!t.stream_ops.mmap) throw new zt.ErrnoError(43);
                return t.stream_ops.mmap(t, n, r, o, a);
              },
              msync: function (t, n, r, o, a) {
                return (
                  G(r >= 0),
                  t.stream_ops.msync ? t.stream_ops.msync(t, n, r, o, a) : 0
                );
              },
              munmap: function (t) {
                return 0;
              },
              ioctl: function (t, n, r) {
                if (!t.stream_ops.ioctl) throw new zt.ErrnoError(59);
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
                  r = zt.open(t, n.flags),
                  o = zt.stat(t),
                  a = o.size,
                  i = new Uint8Array(a);
                return (
                  zt.read(r, i, 0, a, 0),
                  n.encoding === "utf8"
                    ? (e = Et(i, 0))
                    : n.encoding === "binary" && (e = i),
                  zt.close(r),
                  e
                );
              },
              writeFile: function (t, n, r) {
                (r === void 0 && (r = {}), (r.flags = r.flags || 577));
                var e = zt.open(t, r.flags, r.mode);
                if (typeof n == "string") {
                  var o = new Uint8Array(It(n) + 1),
                    a = Tt(n, o, 0, o.length);
                  zt.write(e, o, 0, a, void 0, r.canOwn);
                } else if (ArrayBuffer.isView(n))
                  zt.write(e, n, 0, n.byteLength, void 0, r.canOwn);
                else throw new Error("Unsupported data type");
                zt.close(e);
              },
              cwd: function () {
                return zt.currentPath;
              },
              chdir: function (t) {
                var e = zt.lookupPath(t, { follow: !0 });
                if (e.node === null) throw new zt.ErrnoError(44);
                if (!zt.isDir(e.node.mode)) throw new zt.ErrnoError(54);
                var n = zt.nodePermissions(e.node, "x");
                if (n) throw new zt.ErrnoError(n);
                zt.currentPath = e.path;
              },
              createDefaultDirectories: function () {
                (zt.mkdir("/tmp"),
                  zt.mkdir("/home"),
                  zt.mkdir("/home/web_user"));
              },
              createDefaultDevices: function () {
                (zt.mkdir("/dev"),
                  zt.registerDevice(zt.makedev(1, 3), {
                    read: function () {
                      return 0;
                    },
                    write: function (t, n, r, o, a) {
                      return o;
                    },
                  }),
                  zt.mkdev("/dev/null", zt.makedev(1, 3)),
                  $t.register(zt.makedev(5, 0), $t.default_tty_ops),
                  $t.register(zt.makedev(6, 0), $t.default_tty1_ops),
                  zt.mkdev("/dev/tty", zt.makedev(5, 0)),
                  zt.mkdev("/dev/tty1", zt.makedev(6, 0)));
                var e = new Uint8Array(1024),
                  t = 0,
                  n = function () {
                    return (t === 0 && (t = St(e).byteLength), e[--t]);
                  };
                (zt.createDevice("/dev", "random", n),
                  zt.createDevice("/dev", "urandom", n),
                  zt.mkdir("/dev/shm"),
                  zt.mkdir("/dev/shm/tmp"));
              },
              createSpecialDirectories: function () {
                zt.mkdir("/proc");
                var e = zt.mkdir("/proc/self");
                (zt.mkdir("/proc/self/fd"),
                  zt.mount(
                    {
                      mount: function () {
                        var t = zt.createNode(e, "fd", 16895, 73);
                        return (
                          (t.node_ops = {
                            lookup: function (t, n) {
                              var e = +n,
                                r = zt.getStreamChecked(e),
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
                (y.stdin
                  ? zt.createDevice("/dev", "stdin", y.stdin)
                  : zt.symlink("/dev/tty", "/dev/stdin"),
                  y.stdout
                    ? zt.createDevice("/dev", "stdout", null, y.stdout)
                    : zt.symlink("/dev/tty", "/dev/stdout"),
                  y.stderr
                    ? zt.createDevice("/dev", "stderr", null, y.stderr)
                    : zt.symlink("/dev/tty1", "/dev/stderr"));
                var e = zt.open("/dev/stdin", 0),
                  t = zt.open("/dev/stdout", 1),
                  n = zt.open("/dev/stderr", 1);
                (G(e.fd === 0, "invalid handle for stdin (" + e.fd + ")"),
                  G(t.fd === 1, "invalid handle for stdout (" + t.fd + ")"),
                  G(n.fd === 2, "invalid handle for stderr (" + n.fd + ")"));
              },
              ensureErrnoError: function () {
                zt.ErrnoError ||
                  ((zt.ErrnoError = function (t, n) {
                    ((this.name = "ErrnoError"),
                      (this.node = n),
                      (this.setErrno = function (e) {
                        this.errno = e;
                        for (var t in Vt)
                          if (Vt[t] === e) {
                            this.code = t;
                            break;
                          }
                      }),
                      this.setErrno(t),
                      (this.message = Ut[t]),
                      this.stack &&
                        (Object.defineProperty(this, "stack", {
                          value: new Error().stack,
                          writable: !0,
                        }),
                        (this.stack = Gt(this.stack))));
                  }),
                  (zt.ErrnoError.prototype = new Error()),
                  (zt.ErrnoError.prototype.constructor = zt.ErrnoError),
                  [44].forEach(function (e) {
                    ((zt.genericErrors[e] = new zt.ErrnoError(e)),
                      (zt.genericErrors[e].stack =
                        "<generic error, no stack>"));
                  }));
              },
              staticInit: function () {
                (zt.ensureErrnoError(),
                  (zt.nameTable = new Array(4096)),
                  zt.mount(Mt, {}, "/"),
                  zt.createDefaultDirectories(),
                  zt.createDefaultDevices(),
                  zt.createSpecialDirectories(),
                  (zt.filesystems = { MEMFS: Mt, IDBFS: qt }));
              },
              init: function (t, n, r) {
                (G(
                  !zt.init.initialized,
                  "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)",
                ),
                  (zt.init.initialized = !0),
                  zt.ensureErrnoError(),
                  (y.stdin = t || y.stdin),
                  (y.stdout = n || y.stdout),
                  (y.stderr = r || y.stderr),
                  zt.createStandardStreams());
              },
              quit: function () {
                ((zt.init.initialized = !1), yi(0));
                for (var e = 0; e < zt.streams.length; e++) {
                  var t = zt.streams[e];
                  t && zt.close(t);
                }
              },
              findObject: function (t, n) {
                var e = zt.analyzePath(t, n);
                return e.exists ? e.object : null;
              },
              analyzePath: function (t, n) {
                try {
                  var e = zt.lookupPath(t, { follow: !n });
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
                  var e = zt.lookupPath(t, { parent: !0 });
                  ((r.parentExists = !0),
                    (r.parentPath = e.path),
                    (r.parentObject = e.node),
                    (r.name = bt.basename(t)),
                    (e = zt.lookupPath(t, { follow: !n })),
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
                t = typeof t == "string" ? t : zt.getPath(t);
                for (var e = n.split("/").reverse(); e.length; ) {
                  var a = e.pop();
                  if (a) {
                    var i = bt.join2(t, a);
                    try {
                      zt.mkdir(i);
                    } catch (e) {}
                    t = i;
                  }
                }
                return i;
              },
              createFile: function (t, n, r, o, a) {
                var e = bt.join2(typeof t == "string" ? t : zt.getPath(t), n),
                  i = Wt(o, a);
                return zt.create(e, i);
              },
              createDataFile: function (t, n, r, o, a, i) {
                var e = n;
                t &&
                  ((t = typeof t == "string" ? t : zt.getPath(t)),
                  (e = n ? bt.join2(t, n) : t));
                var l = Wt(o, a),
                  s = zt.create(e, l);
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
                  zt.chmod(s, l | 146);
                  var m = zt.open(s, 577);
                  (zt.write(m, r, 0, r.length, 0, i),
                    zt.close(m),
                    zt.chmod(s, l));
                }
                return s;
              },
              createDevice: function (t, n, r, o) {
                var e = bt.join2(typeof t == "string" ? t : zt.getPath(t), n),
                  a = Wt(!!r, !!o);
                zt.createDevice.major || (zt.createDevice.major = 64);
                var i = zt.makedev(zt.createDevice.major++, 0);
                return (
                  zt.registerDevice(i, {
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
                          throw new zt.ErrnoError(29);
                        }
                        if (s === void 0 && e === 0) throw new zt.ErrnoError(6);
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
                          throw new zt.ErrnoError(29);
                        }
                      return (a && (t.node.timestamp = Date.now()), e);
                    },
                  }),
                  zt.mkdev(e, a, i)
                );
              },
              forceLoadFile: function (t) {
                if (t.isDevice || t.isFolder || t.link || t.contents) return !0;
                if (typeof XMLHttpRequest != "undefined")
                  throw new Error(
                    "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                  );
                if (P)
                  try {
                    ((t.contents = Dt(P(t.url), !0)),
                      (t.usedBytes = t.contents.length));
                  } catch (e) {
                    throw new zt.ErrnoError(29);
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
                          : Dt(e.responseText || "", !0);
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
                        A(
                          "LazyFiles on gzip forces download of the whole file when length is accessed",
                        )),
                      (this._length = t),
                      (this._chunkSize = i),
                      (this.lengthKnown = !0));
                  }),
                  typeof XMLHttpRequest != "undefined")
                ) {
                  if (!k)
                    throw "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
                  var l = new e();
                  Object.defineProperties(l, {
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
                  var s = { isDevice: !1, contents: l };
                } else var s = { isDevice: !1, url: r };
                var u = zt.createFile(t, n, s, o, a);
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
                    return (zt.forceLoadFile(u), t.apply(null, arguments));
                  };
                });
                function m(e, t, n, r, o) {
                  var a = e.node.contents;
                  if (o >= a.length) return 0;
                  var i = Math.min(a.length - o, r);
                  if ((G(i >= 0), a.slice))
                    for (var l = 0; l < i; l++) t[n + l] = a[o + l];
                  else for (var l = 0; l < i; l++) t[n + l] = a.get(o + l);
                  return i;
                }
                return (
                  (c.read = function (e, t, n, r, o) {
                    return (zt.forceLoadFile(u), m(e, t, n, r, o));
                  }),
                  (c.mmap = function (e, t, n, r, o) {
                    zt.forceLoadFile(u);
                    var a = Nt(t);
                    if (!a) throw new zt.ErrnoError(48);
                    return (m(e, i(), a, t, n), { ptr: a, allocated: !0 });
                  }),
                  (u.stream_ops = c),
                  u
                );
              },
              absolutePath: function () {
                ke(
                  "FS.absolutePath has been removed; use PATH_FS.resolve instead",
                );
              },
              createFolder: function () {
                ke("FS.createFolder has been removed; use FS.mkdir instead");
              },
              createLink: function () {
                ke("FS.createLink has been removed; use FS.symlink instead");
              },
              joinPath: function () {
                ke("FS.joinPath has been removed; use PATH.join instead");
              },
              mmapAlloc: function () {
                ke(
                  "FS.mmapAlloc has been replaced by the top level function mmapAlloc",
                );
              },
              standardizePath: function () {
                ke(
                  "FS.standardizePath has been removed; use PATH.normalize instead",
                );
              },
            },
            jt = function (t, n) {
              return (G(typeof t == "number"), t ? Et(l(), t, n) : "");
            },
            Kt = {
              DEFAULT_POLLMASK: 5,
              calculateAt: function (t, n, r) {
                if (bt.isAbs(n)) return n;
                var e;
                if (t === -100) e = zt.cwd();
                else {
                  var o = Kt.getStreamFromFD(t);
                  e = o.path;
                }
                if (n.length == 0) {
                  if (!r) throw new zt.ErrnoError(44);
                  return e;
                }
                return bt.join2(e, n);
              },
              doStat: function (t, n, r) {
                try {
                  var e = t(n);
                } catch (e) {
                  if (
                    e &&
                    e.node &&
                    bt.normalize(n) !== bt.normalize(zt.getPath(e.node))
                  )
                    return -54;
                  throw e;
                }
                ((_()[r >> 2] = e.dev),
                  (_()[(r + 4) >> 2] = e.mode),
                  (f()[(r + 8) >> 2] = e.nlink),
                  (_()[(r + 12) >> 2] = e.uid),
                  (_()[(r + 16) >> 2] = e.gid),
                  (_()[(r + 20) >> 2] = e.rdev),
                  (Z[(r + 24) >> 3] = BigInt(e.size)),
                  (_()[(r + 32) >> 2] = 4096),
                  (_()[(r + 36) >> 2] = e.blocks));
                var o = e.atime.getTime(),
                  a = e.mtime.getTime(),
                  i = e.ctime.getTime();
                return (
                  (Z[(r + 40) >> 3] = BigInt(Math.floor(o / 1e3))),
                  (f()[(r + 48) >> 2] = (o % 1e3) * 1e3),
                  (Z[(r + 56) >> 3] = BigInt(Math.floor(a / 1e3))),
                  (f()[(r + 64) >> 2] = (a % 1e3) * 1e3),
                  (Z[(r + 72) >> 3] = BigInt(Math.floor(i / 1e3))),
                  (f()[(r + 80) >> 2] = (i % 1e3) * 1e3),
                  (Z[(r + 88) >> 3] = BigInt(e.ino)),
                  0
                );
              },
              doMsync: function (t, n, r, o, a) {
                if (!zt.isFile(n.node.mode)) throw new zt.ErrnoError(43);
                if (o & 2) return 0;
                var e = l().slice(t, t + r);
                zt.msync(n, e, a, r, o);
              },
              varargs: void 0,
              get: function () {
                (G(Kt.varargs != null), (Kt.varargs += 4));
                var e = _()[(Kt.varargs - 4) >> 2];
                return e;
              },
              getStr: function (t) {
                var e = jt(t);
                return e;
              },
              getStreamFromFD: function (t) {
                var e = zt.getStreamChecked(t);
                return e;
              },
            };
          function Qt(e) {
            if (D) return ra(1, 1, e);
            ((H = e),
              me() ||
                (en.terminateAllThreads(), y.onExit && y.onExit(e), (V = !0)),
              L(e, new pt(e)));
          }
          var Xt = function (t, n) {
              if (((H = t), il(), D)) throw (G(!n), an(t), "unwind");
              if (me() && !n) {
                var e =
                  "program exited (with status: " +
                  t +
                  "), but keepRuntimeAlive() is set (counter=" +
                  de +
                  ") due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)";
                (b(e), F(e));
              }
              Qt(t);
            },
            Yt = Xt,
            Jt = function (t) {
              return (
                G(typeof t == "number"),
                (t >>>= 0),
                "0x" + t.toString(16).padStart(8, "0")
              );
            },
            Zt = function (t) {
              if (t instanceof pt || t == "unwind") return H;
              (ie(),
                t instanceof WebAssembly.RuntimeError &&
                  Xi() <= 0 &&
                  F(
                    "Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 1048576)",
                  ),
                L(1, t));
            },
            en = {
              unusedWorkers: [],
              runningWorkers: [],
              tlsInitFunctions: [],
              pthreads: {},
              nextWorkerID: 1,
              debugInit: function () {
                function e() {
                  var e = 0;
                  return (
                    ce && typeof bi != "undefined" && (e = bi()),
                    "w:" + (y.workerID || 0) + ",t:" + Jt(e) + ": "
                  );
                }
                var t = Ve;
                Ve = function (r) {
                  return t(e() + r);
                };
              },
              init: function () {
                (en.debugInit(), D ? en.initWorker() : en.initMainThread());
              },
              initMainThread: function () {
                for (
                  var e =
                    typeof y.pthreadPoolSizeOverride == "number"
                      ? y.pthreadPoolSizeOverride
                      : 20;
                  e--;
                )
                  en.allocateUnusedWorker();
                ge(function () {
                  Le("loading-workers");
                  var e = 15e3,
                    t = !1,
                    n = function (o) {
                      if (!t) {
                        ((t = !0), clearTimeout(r));
                        var n = 0;
                        try {
                          if (o) {
                            var a = [],
                              i = [];
                            for (var l of en.unusedWorkers)
                              l.loaded ? a.push(l) : i.push(l);
                            for (var l of i)
                              try {
                                _t(l);
                              } catch (e) {
                                F(
                                  "voip: ThreadPoolManager: failed to terminate timed-out pthread worker " +
                                    l.workerID +
                                    ": " +
                                    e,
                                );
                              }
                            ((n = i.length),
                              (en.unusedWorkers = a),
                              F(
                                "voip: ThreadPoolManager: pthread worker prewarm timed out after " +
                                  e +
                                  "ms; continuing with " +
                                  a.length +
                                  " ready workers",
                              ));
                          }
                        } finally {
                          Ee("loading-workers");
                        }
                      }
                    },
                    r = setTimeout(function () {
                      return n(!0);
                    }, e);
                  en.loadWasmModuleToAllWorkers(function () {
                    return n(!1);
                  });
                });
              },
              initWorker: function () {
                B = !1;
              },
              setExitStatus: function (t) {
                H = t;
              },
              terminateAllThreads__deps: ["$terminateWorker"],
              terminateAllThreads: function () {
                G(
                  !D,
                  "Internal Error! terminateAllThreads() can only ever be called from main application thread!",
                );
                for (var e of en.runningWorkers) _t(e);
                for (var e of en.unusedWorkers) _t(e);
                ((en.unusedWorkers = []),
                  (en.runningWorkers = []),
                  (en.pthreads = []));
              },
              returnWorkerToPool: function (t) {
                var e = t.pthread_ptr;
                (delete en.pthreads[e],
                  en.unusedWorkers.push(t),
                  en.runningWorkers.splice(en.runningWorkers.indexOf(t), 1),
                  (t.pthread_ptr = 0),
                  Wi(e));
              },
              receiveObjectTransfer: function (t) {},
              threadInitTLS: function () {
                en.tlsInitFunctions.forEach(function (e) {
                  return e();
                });
              },
              loadWasmModuleToWorker: function (o) {
                return new (s || (s = n("Promise")))(function (n) {
                  (o.addMessageListener("cmd", function (e) {
                    var t = e,
                      r = t.cmd;
                    if (t.targetThread && t.targetThread != bi()) {
                      var a = en.pthreads[t.targetThread];
                      a
                        ? a.postMessage(
                            babelHelpers.extends({}, t, { type: "cmd" }),
                            t.transferList,
                          )
                        : F(
                            'Internal error! Worker sent a message "' +
                              r +
                              '" to target pthread ' +
                              t.targetThread +
                              ", but that thread no longer exists!",
                          );
                      return;
                    }
                    if (r === "checkMailbox") wo();
                    else if (r === "spawnThread") Ct(t);
                    else if (r === "cleanupThread") ht(t.thread);
                    else if (r === "killThread") ft(t.thread);
                    else if (r === "cancelThread") gt(t.thread);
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
                      if (rl && typeof y.onPthreadGlueFailure == "function")
                        y.onPthreadGlueFailure(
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
                          ke(i);
                        } catch (e) {}
                    } else
                      r === "wasmGlueBuildSkewObserved"
                        ? typeof y.onWasmGlueBuildSkewObserved == "function" &&
                          y.onWasmGlueBuildSkewObserved(t)
                        : r === "loaded"
                          ? ((o.loaded = !0), n(o))
                          : r === "alert"
                            ? alert("Thread " + t.threadId + ": " + t.text)
                            : t.target === "setimmediate"
                              ? o.postMessage(
                                  babelHelpers.extends({}, t, { type: "cmd" }),
                                )
                              : r === "callHandler"
                                ? y[t.handler].apply(y, t.args)
                                : r && F("worker sent an unknown command " + r);
                  }),
                    o.addMessageListener(
                      "waWasmWorkerCompatibleCallback",
                      function (t) {
                        var n = t.type,
                          r = t.__name,
                          o = babelHelpers.objectWithoutPropertiesLoose(t, e);
                        a.WhatsAppVoipWasmWorkerCompatibleCallbacks[r](o);
                      },
                    ),
                    (o.onerror = function (e) {
                      var t = "worker sent an error!";
                      throw (
                        o.pthread_ptr &&
                          (t =
                            "Pthread " + Jt(o.pthread_ptr) + " sent an error!"),
                        F(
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
                    G(
                      W instanceof WebAssembly.Memory,
                      "WebAssembly memory should have been loaded by now!",
                    ),
                    G(
                      U instanceof WebAssembly.Module,
                      "WebAssembly Module should have been loaded by now!",
                    ));
                  var r = [],
                    i = ["onExit", "onAbort", "print", "printErr"];
                  for (var l of i)
                    Object.prototype.hasOwnProperty.call(y, l) && r.push(l);
                  ((o.workerID = en.nextWorkerID++),
                    o.postMessage({
                      cmd: "load",
                      handlers: r,
                      urlOrBlob: y.mainScriptUrlOrBlob || t,
                      wasmMemory: W,
                      wasmModule: U,
                      workerID: o.workerID,
                      wasmVariant: "prod-labvideo",
                      expectedBuildSha: u,
                      pinnedWorkerGlueUrl:
                        y.pinWorkerGlue === !0 && typeof c == "string"
                          ? c
                          : null,
                      type: "cmd",
                    }));
                });
              },
              loadWasmModuleToAllWorkers: function (t) {
                if (D) return t();
                var e = (s || (s = n("Promise"))).all(
                  en.unusedWorkers.map(en.loadWasmModuleToWorker),
                );
                e.then(t);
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
                  en.unusedWorkers.push(e));
              },
              getNewWorker: function () {
                return (
                  en.unusedWorkers.length == 0 &&
                    (F(
                      "Tried to spawn a new thread, but the thread pool is exhausted.\nThis might result in a deadlock unless some threads eventually exit or the code explicitly breaks out to the event loop.\nIf you want to increase the pool size, use setting `-sPTHREAD_POOL_SIZE=...`.\nIf you want to throw an explicit error instead of the risk of deadlocking in those cases, use setting `-sPTHREAD_POOL_SIZE_STRICT=2`.",
                    ),
                    en.allocateUnusedWorker(),
                    en.loadWasmModuleToWorker(en.unusedWorkers[0])),
                  en.unusedWorkers.pop()
                );
              },
            };
          y.PThread = en;
          var tn = function (t) {
            for (; t.length > 0; ) t.shift()(y);
          };
          function nn() {
            return q.__cpp_exception;
          }
          function rn(e) {
            var t = e.getArg(nn(), 0);
            return Yi(t);
          }
          function on() {
            var e = bi(),
              t = _()[(e + 52) >> 2],
              n = _()[(e + 56) >> 2],
              r = t - n;
            (G(t != 0),
              G(r != 0),
              G(t > r, "stackHigh must be higher then stackLow"),
              Gi(t, r),
              Ki(t),
              ae());
          }
          y.establishStackSpace = on;
          function an(e) {
            if (D) return ra(2, 0, e);
            Yt(e);
          }
          var ln = function (t) {
              var e = ji(),
                n = t();
              return (Ki(e), n);
            },
            sn = function (t) {
              return ln(function () {
                var e = Qi(4),
                  n = Qi(4);
                Ji(t, e, n);
                var r = f()[e >> 2],
                  o = f()[n >> 2],
                  a = jt(r);
                gi(r);
                var i;
                return (o && ((i = jt(o)), gi(o)), [a, i]);
              });
            };
          function un(e) {
            var t = rn(e);
            return sn(t);
          }
          y.getExceptionMessage = un;
          var cn = [],
            dn = function (t) {
              var e = cn[t];
              return (
                e ||
                  (t >= cn.length && (cn.length = t + 1),
                  (cn[t] = e = oe.get(t))),
                G(
                  oe.get(t) == e,
                  "JavaScript-side Wasm function table mirror is out of date!",
                ),
                e
              );
            };
          function mn(e, t) {
            var n = dn(e)(t);
            ie();
            function r(e) {
              me() ? en.setExitStatus(e) : qi(e);
            }
            r(n);
          }
          y.invokeEntryPoint = mn;
          function pn(e) {
            en.tlsInitFunctions.push(e);
          }
          var _n = function (t) {
              (_n.shown || (_n.shown = {}),
                _n.shown[t] || ((_n.shown[t] = 1), F(t)));
            },
            fn = function (t, n, r, o) {
              ke(
                "Assertion failed: " +
                  jt(t) +
                  ", at: " +
                  [
                    n ? jt(n) : "unknown filename",
                    r,
                    o ? jt(o) : "unknown function",
                  ],
              );
            };
          function gn(e) {
            (Pi(e, !k, 1, !E, 1048576, !1), en.threadInitTLS());
          }
          function hn(e) {
            D
              ? postMessage({ cmd: "cleanupThread", thread: e, type: "cmd" })
              : ht(e);
          }
          function yn(e, t, n, r) {
            return D ? ra(3, 1, e, t, n, r) : Cn(e, t, n, r);
          }
          function Cn(e, t, n, r) {
            if (typeof SharedArrayBuffer == "undefined")
              return (
                F(
                  "Current environment does not support SharedArrayBuffer, pthreads are not available!",
                ),
                6
              );
            var o = [],
              a = 0;
            if (D && (o.length === 0 || a)) return yn(e, t, n, r);
            var i = {
              startRoutine: n,
              pthread_ptr: e,
              arg: r,
              transferList: o,
            };
            return D
              ? ((i.cmd = "spawnThread"),
                postMessage(babelHelpers.extends({}, i, { type: "cmd" }), o),
                0)
              : Ct(i);
          }
          var bn = function (t) {
            return ((_()[Ci() >> 2] = t), t);
          };
          function vn(e, t, n) {
            if (D) return ra(4, 1, e, t, n);
            Kt.varargs = n;
            try {
              var r = Kt.getStreamFromFD(e);
              switch (t) {
                case 0: {
                  var o = Kt.get();
                  if (o < 0) return -28;
                  var a;
                  return ((a = zt.createStream(r, o)), a.fd);
                }
                case 1:
                case 2:
                  return 0;
                case 3:
                  return r.flags;
                case 4: {
                  var o = Kt.get();
                  return ((r.flags |= o), 0);
                }
                case 5: {
                  var o = Kt.get(),
                    i = 0;
                  return ((m()[(o + i) >> 1] = 2), 0);
                }
                case 6:
                case 7:
                  return 0;
                case 16:
                case 8:
                  return -28;
                case 9:
                  return (bn(28), -1);
                default:
                  return -28;
              }
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Sn(e, t) {
            if (D) return ra(5, 1, e, t);
            try {
              var n = Kt.getStreamFromFD(e);
              return Kt.doStat(zt.stat, n.path, t);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Rn = 9007199254740992,
            Ln = -9007199254740992;
          function En(e) {
            return e < Ln || e > Rn ? NaN : Number(e);
          }
          function kn(e, t) {
            if (D) return ra(6, 1, e, t);
            t = En(t);
            try {
              return isNaN(t) ? 61 : (zt.ftruncate(e, t), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var In = function (t, n, r) {
            return (
              G(
                typeof r == "number",
                "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
              ),
              Tt(t, l(), n, r)
            );
          };
          function Tn(e, t) {
            if (D) return ra(7, 1, e, t);
            try {
              if (t === 0) return -28;
              var n = zt.cwd(),
                r = It(n) + 1;
              return t < r ? -68 : (In(n, e, t), r);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Dn(e, t, n) {
            if (D) return ra(8, 1, e, t, n);
            try {
              var r = Kt.getStreamFromFD(e);
              r.getdents || (r.getdents = zt.readdir(r.path));
              for (
                var o = 280,
                  a = 0,
                  l = zt.llseek(r, 0, 1),
                  s = Math.floor(l / o);
                s < r.getdents.length && a + o <= n;
              ) {
                var u,
                  c,
                  d = r.getdents[s];
                if (d === ".") ((u = r.node.id), (c = 4));
                else if (d === "..") {
                  var p = zt.lookupPath(r.path, { parent: !0 });
                  ((u = p.node.id), (c = 4));
                } else {
                  var _ = zt.lookupNode(r.node, d);
                  ((u = _.id),
                    (c = zt.isChrdev(_.mode)
                      ? 2
                      : zt.isDir(_.mode)
                        ? 4
                        : zt.isLink(_.mode)
                          ? 10
                          : 8));
                }
                (G(u),
                  (Z[(t + a) >> 3] = BigInt(u)),
                  (Z[(t + a + 8) >> 3] = BigInt((s + 1) * o)),
                  (m()[(t + a + 16) >> 1] = 280),
                  (i()[(t + a + 18) >> 0] = c),
                  In(d, t + a + 19, 256),
                  (a += o),
                  (s += 1));
              }
              return (zt.llseek(r, s * o, 0), a);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function xn(e, t, n) {
            if (D) return ra(9, 1, e, t, n);
            Kt.varargs = n;
            try {
              var r = Kt.getStreamFromFD(e);
              switch (t) {
                case 21509:
                  return r.tty ? 0 : -59;
                case 21505: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tcgets) {
                    var o = r.tty.ops.ioctl_tcgets(r),
                      a = Kt.get();
                    ((_()[a >> 2] = o.c_iflag || 0),
                      (_()[(a + 4) >> 2] = o.c_oflag || 0),
                      (_()[(a + 8) >> 2] = o.c_cflag || 0),
                      (_()[(a + 12) >> 2] = o.c_lflag || 0));
                    for (var l = 0; l < 32; l++)
                      i()[(a + l + 17) >> 0] = o.c_cc[l] || 0;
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
                      var a = Kt.get(),
                        s = _()[a >> 2],
                        u = _()[(a + 4) >> 2],
                        c = _()[(a + 8) >> 2],
                        d = _()[(a + 12) >> 2],
                        p = [],
                        l = 0;
                      l < 32;
                      l++
                    )
                      p.push(i()[(a + l + 17) >> 0]);
                    return r.tty.ops.ioctl_tcsets(r.tty, t, {
                      c_iflag: s,
                      c_oflag: u,
                      c_cflag: c,
                      c_lflag: d,
                      c_cc: p,
                    });
                  }
                  return 0;
                }
                case 21519: {
                  if (!r.tty) return -59;
                  var a = Kt.get();
                  return ((_()[a >> 2] = 0), 0);
                }
                case 21520:
                  return r.tty ? -28 : -59;
                case 21531: {
                  var a = Kt.get();
                  return zt.ioctl(r, t, a);
                }
                case 21523: {
                  if (!r.tty) return -59;
                  if (r.tty.ops.ioctl_tiocgwinsz) {
                    var f = r.tty.ops.ioctl_tiocgwinsz(r.tty),
                      a = Kt.get();
                    ((m()[a >> 1] = f[0]), (m()[(a + 2) >> 1] = f[1]));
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
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function $n(e, t) {
            if (D) return ra(10, 1, e, t);
            try {
              return ((e = Kt.getStr(e)), Kt.doStat(zt.lstat, e, t));
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Pn(e, t, n) {
            if (D) return ra(11, 1, e, t, n);
            try {
              return (
                (t = Kt.getStr(t)),
                (t = Kt.calculateAt(e, t)),
                (t = bt.normalize(t)),
                t[t.length - 1] === "/" && (t = t.substr(0, t.length - 1)),
                zt.mkdir(t, n, 0),
                0
              );
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Nn(e, t, n, r) {
            if (D) return ra(12, 1, e, t, n, r);
            try {
              t = Kt.getStr(t);
              var o = r & 256,
                a = r & 4096;
              return (
                (r = r & -6401),
                G(!r, "unknown flags in __syscall_newfstatat: " + r),
                (t = Kt.calculateAt(e, t, a)),
                Kt.doStat(o ? zt.lstat : zt.stat, t, n)
              );
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Mn(e, t, n, r) {
            if (D) return ra(13, 1, e, t, n, r);
            Kt.varargs = r;
            try {
              ((t = Kt.getStr(t)), (t = Kt.calculateAt(e, t)));
              var o = r ? Kt.get() : 0;
              return zt.open(t, n, o).fd;
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function wn(e) {
            if (D) return ra(14, 1, e);
            try {
              return ((e = Kt.getStr(e)), zt.rmdir(e), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function An(e, t) {
            if (D) return ra(15, 1, e, t);
            try {
              return ((e = Kt.getStr(e)), Kt.doStat(zt.stat, e, t));
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Fn(e, t, n) {
            if (D) return ra(16, 1, e, t, n);
            try {
              return (
                (t = Kt.getStr(t)),
                (t = Kt.calculateAt(e, t)),
                n === 0
                  ? zt.unlink(t)
                  : n === 512
                    ? zt.rmdir(t)
                    : ke("Invalid flags passed to unlinkat"),
                0
              );
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function On(e) {
            var t = new WebAssembly.Exception(nn(), [e], { traceStack: !0 });
            if (((t.message = un(t)), t.stack)) {
              var n = t.stack.split("\n");
              (n.splice(1, 1), (t.stack = n.join("\n")));
            }
            throw t;
          }
          function Bn(e) {
            if (e === null) return "null";
            var t = typeof e;
            return t === "object" || t === "array" || t === "function"
              ? e.toString()
              : "" + e;
          }
          function Wn() {
            for (var e = new Array(256), t = 0; t < 256; ++t)
              e[t] = String.fromCharCode(t);
            qn = e;
          }
          var qn = void 0;
          function Un(e) {
            for (var t = "", n = e; l()[n]; ) t += qn[l()[n++]];
            return t;
          }
          var Vn = {},
            Hn = {},
            Gn = {},
            zn = void 0;
          function jn(e) {
            throw new zn(e);
          }
          var Kn = void 0;
          function Qn(e) {
            throw new Kn(e);
          }
          function Xn(e, t, n) {
            e.forEach(function (e) {
              Gn[e] = t;
            });
            function r(t) {
              var r = n(t);
              r.length !== e.length && Qn("Mismatched type converter count");
              for (var o = 0; o < e.length; ++o) Jn(e[o], r[o]);
            }
            var o = new Array(t.length),
              a = [],
              i = 0;
            (t.forEach(function (e, t) {
              Object.prototype.hasOwnProperty.call(Hn, e)
                ? (o[t] = Hn[e])
                : (a.push(e),
                  Object.prototype.hasOwnProperty.call(Vn, e) || (Vn[e] = []),
                  Vn[e].push(function () {
                    ((o[t] = Hn[e]), ++i, i === a.length && r(o));
                  }));
            }),
              a.length === 0 && r(o));
          }
          function Yn(e, t, n) {
            n === void 0 && (n = {});
            var r = t.name;
            if (
              (e ||
                jn(
                  'type "' +
                    r +
                    '" must have a positive integer typeid pointer',
                ),
              Object.prototype.hasOwnProperty.call(Hn, e))
            ) {
              if (n.ignoreDuplicateRegistrations) return;
              jn("Cannot register type '" + r + "' twice");
            }
            if (
              ((Hn[e] = t),
              delete Gn[e],
              Object.prototype.hasOwnProperty.call(Vn, e))
            ) {
              var o = Vn[e];
              (delete Vn[e],
                o.forEach(function (e) {
                  return e();
                }));
            }
          }
          function Jn(e, t, n) {
            if ((n === void 0 && (n = {}), !("argPackAdvance" in t)))
              throw new TypeError(
                "registerType registeredInstance requires argPackAdvance",
              );
            return Yn(e, t, n);
          }
          function Zn(e, t, n) {
            switch (t) {
              case 0:
                return n
                  ? function (t) {
                      return i()[t];
                    }
                  : function (t) {
                      return l()[t];
                    };
              case 1:
                return n
                  ? function (t) {
                      return m()[t >> 1];
                    }
                  : function (t) {
                      return p()[t >> 1];
                    };
              case 2:
                return n
                  ? function (t) {
                      return _()[t >> 2];
                    }
                  : function (t) {
                      return f()[t >> 2];
                    };
              case 3:
                return n
                  ? function (t) {
                      return Z[t >> 3];
                    }
                  : function (t) {
                      return ee[t >> 3];
                    };
              default:
                throw new TypeError("Unknown integer type: " + e);
            }
          }
          function er(e, t, n, r, o) {
            t = Un(t);
            var a = tr(n),
              i = t.indexOf("u") != -1;
            (i && (o = (BigInt(1) << BigInt(64)) - BigInt(1)),
              Jn(e, {
                name: t,
                fromWireType: function (t) {
                  return t;
                },
                toWireType: function (n, a) {
                  if (typeof a != "bigint" && typeof a != "number")
                    throw new TypeError(
                      'Cannot convert "' + Bn(a) + '" to ' + this.name,
                    );
                  if (a < r || a > o)
                    throw new TypeError(
                      'Passing a number "' +
                        Bn(a) +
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
                readValueFromPointer: Zn(t, a, !i),
                destructorFunction: null,
              }));
          }
          function tr(e) {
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
          function nr(e, t, n, r, o) {
            var a = tr(n);
            ((t = Un(t)),
              Jn(e, {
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
                  if (n === 1) e = i();
                  else if (n === 2) e = m();
                  else if (n === 4) e = _();
                  else throw new TypeError("Unknown boolean type size: " + t);
                  return this.fromWireType(e[r >> a]);
                },
                destructorFunction: null,
                jsType: "boolean",
              }));
          }
          function rr(e) {
            if (!(this instanceof xr) || !(e instanceof xr)) return !1;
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
          function or(e) {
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
          function ar(e) {
            function t(e) {
              return e.$$.ptrType.registeredClass.name;
            }
            jn(t(e) + " instance already deleted");
          }
          var ir = !1;
          function lr(e) {}
          function sr(e) {
            e.smartPtr
              ? e.smartPtrType.rawDestructor(e.smartPtr)
              : e.ptrType.registeredClass.rawDestructor(e.ptr);
          }
          function ur(e) {
            e.count.value -= 1;
            var t = e.count.value === 0;
            t && sr(e);
          }
          function cr(e, t, n) {
            if (t === n) return e;
            if (n.baseClass === void 0) return null;
            var r = cr(e, t, n.baseClass);
            return r === null ? null : n.downcast(r);
          }
          var dr = {};
          function mr() {
            return Object.keys(Cr).length;
          }
          function pr() {
            var e = [];
            for (var t in Cr)
              Object.prototype.hasOwnProperty.call(Cr, t) && e.push(Cr[t]);
            return e;
          }
          var _r = [];
          function fr() {
            for (; _r.length; ) {
              var e = _r.pop();
              ((e.$$.deleteScheduled = !1), e.delete());
            }
          }
          var gr = void 0;
          function hr(e) {
            ((gr = e), _r.length && gr && gr(fr));
          }
          function yr() {
            ((y.getInheritedInstanceCount = mr),
              (y.getLiveInheritedInstances = pr),
              (y.flushPendingDeletes = fr),
              (y.setDelayFunction = hr));
          }
          var Cr = {};
          function br(e, t) {
            for (
              t === void 0 && jn("ptr should not be undefined");
              e.baseClass;
            )
              ((t = e.upcast(t)), (e = e.baseClass));
            return t;
          }
          function vr(e, t) {
            return ((t = br(e, t)), Cr[t]);
          }
          function Sr(e, t) {
            (!t.ptrType || !t.ptr) &&
              Qn("makeClassHandle requires ptr and ptrType");
            var n = !!t.smartPtrType,
              r = !!t.smartPtr;
            return (
              n !== r && Qn("Both smartPtrType and smartPtr must be specified"),
              (t.count = { value: 1 }),
              Lr(Object.create(e, { $$: { value: t } }))
            );
          }
          function Rr(e) {
            var t = this.getPointee(e);
            if (!t) return (this.destructor(e), null);
            var n = vr(this.registeredClass, t);
            if (n !== void 0) {
              if (n.$$.count.value === 0)
                return ((n.$$.ptr = t), (n.$$.smartPtr = e), n.clone());
              var r = n.clone();
              return (this.destructor(e), r);
            }
            function o() {
              return this.isSmartPointer
                ? Sr(this.registeredClass.instancePrototype, {
                    ptrType: this.pointeeType,
                    ptr: t,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : Sr(this.registeredClass.instancePrototype, {
                    ptrType: this,
                    ptr: e,
                  });
            }
            var a = this.registeredClass.getActualType(t),
              i = dr[a];
            if (!i) return o.call(this);
            var l;
            this.isConst ? (l = i.constPointerType) : (l = i.pointerType);
            var s = cr(t, this.registeredClass, l.registeredClass);
            return s === null
              ? o.call(this)
              : this.isSmartPointer
                ? Sr(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                    smartPtrType: this,
                    smartPtr: e,
                  })
                : Sr(l.registeredClass.instancePrototype, {
                    ptrType: l,
                    ptr: s,
                  });
          }
          var Lr = function (t) {
            return typeof FinalizationRegistry == "undefined"
              ? ((Lr = function (t) {
                  return t;
                }),
                t)
              : ((ir = new FinalizationRegistry(function (e) {
                  (e.leakWarning.stack.replace(/^Error: /, ""), ur(e.$$));
                })),
                (Lr = function (t) {
                  var e = t.$$,
                    n = !!e.smartPtr;
                  if (n) {
                    var r = { $$: e },
                      o = e.ptrType.registeredClass;
                    ((r.leakWarning = new Error(
                      "Embind found a leaked C++ instance " +
                        o.name +
                        " <" +
                        Jt(e.ptr) +
                        ">.\nWe'll free it automatically in this case, but this functionality is not reliable across various environments.\nMake sure to invoke .delete() manually once you're done with the instance instead.\nOriginally allocated",
                    )),
                      "captureStackTrace" in Error &&
                        Error.captureStackTrace(r.leakWarning, Rr),
                      ir.register(t, r, t));
                  }
                  return t;
                }),
                (lr = function (t) {
                  return ir.unregister(t);
                }),
                Lr(t));
          };
          function Er() {
            if ((this.$$.ptr || ar(this), this.$$.preservePointerOnDelete))
              return ((this.$$.count.value += 1), this);
            var e = Lr(
              Object.create(Object.getPrototypeOf(this), {
                $$: { value: or(this.$$) },
              }),
            );
            return ((e.$$.count.value += 1), (e.$$.deleteScheduled = !1), e);
          }
          function kr() {
            (this.$$.ptr || ar(this),
              this.$$.deleteScheduled &&
                !this.$$.preservePointerOnDelete &&
                jn("Object already scheduled for deletion"),
              lr(this),
              ur(this.$$),
              this.$$.preservePointerOnDelete ||
                ((this.$$.smartPtr = void 0), (this.$$.ptr = void 0)));
          }
          function Ir() {
            return !this.$$.ptr;
          }
          function Tr() {
            return (
              this.$$.ptr || ar(this),
              this.$$.deleteScheduled &&
                !this.$$.preservePointerOnDelete &&
                jn("Object already scheduled for deletion"),
              _r.push(this),
              _r.length === 1 && gr && gr(fr),
              (this.$$.deleteScheduled = !0),
              this
            );
          }
          function Dr() {
            ((xr.prototype.isAliasOf = rr),
              (xr.prototype.clone = Er),
              (xr.prototype.delete = kr),
              (xr.prototype.isDeleted = Ir),
              (xr.prototype.deleteLater = Tr));
          }
          function xr() {}
          var $r = 48,
            Pr = 57;
          function Nr(e) {
            if (e === void 0) return "_unknown";
            e = e.replace(/[^a-zA-Z0-9_]/g, "$");
            var t = e.charCodeAt(0);
            return t >= $r && t <= Pr ? "_" + e : e;
          }
          function Mr(e, t) {
            var n;
            return (
              (e = Nr(e)),
              ((n = {}),
              (n[e] = function () {
                return t.apply(this, arguments);
              }),
              n)[e]
            );
          }
          function wr(e, t, n) {
            if (e[t].overloadTable === void 0) {
              var r = e[t];
              ((e[t] = function () {
                return (
                  Object.prototype.hasOwnProperty.call(
                    e[t].overloadTable,
                    arguments.length,
                  ) ||
                    jn(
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
          function Ar(e, t, n) {
            Object.prototype.hasOwnProperty.call(y, e)
              ? ((n === void 0 ||
                  (y[e].overloadTable !== void 0 &&
                    y[e].overloadTable[n] !== void 0)) &&
                  jn("Cannot register public name '" + e + "' twice"),
                wr(y, e, e),
                Object.prototype.hasOwnProperty.call(y, n) &&
                  jn(
                    "Cannot register multiple overloads of a function with the same number of arguments (" +
                      n +
                      ")!",
                  ),
                (y[e].overloadTable[n] = t))
              : ((y[e] = t), n !== void 0 && (y[e].numArguments = n));
          }
          function Fr(e, t, n, r, o, a, i, l) {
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
          function Or(e, t, n) {
            for (; t !== n; )
              (t.upcast ||
                jn(
                  "Expected null or instance of " +
                    n.name +
                    ", got an instance of " +
                    t.name,
                ),
                (e = t.upcast(e)),
                (t = t.baseClass));
            return e;
          }
          function Br(e, t) {
            if (t === null)
              return (
                this.isReference && jn("null is not a valid " + this.name),
                0
              );
            (t.$$ || jn('Cannot pass "' + Bn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                jn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = Or(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function Wr(e, t) {
            var n;
            if (t === null)
              return (
                this.isReference && jn("null is not a valid " + this.name),
                this.isSmartPointer
                  ? ((n = this.rawConstructor()),
                    e !== null && e.push(this.rawDestructor, n),
                    n)
                  : 0
              );
            (t.$$ || jn('Cannot pass "' + Bn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                jn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              !this.isConst &&
                t.$$.ptrType.isConst &&
                jn(
                  "Cannot convert argument of type " +
                    (t.$$.smartPtrType
                      ? t.$$.smartPtrType.name
                      : t.$$.ptrType.name) +
                    " to parameter type " +
                    this.name,
                ));
            var r = t.$$.ptrType.registeredClass;
            if (
              ((n = Or(t.$$.ptr, r, this.registeredClass)), this.isSmartPointer)
            )
              switch (
                (t.$$.smartPtr === void 0 &&
                  jn("Passing raw pointer to smart pointer is illegal"),
                this.sharingPolicy)
              ) {
                case 0:
                  t.$$.smartPtrType === this
                    ? (n = t.$$.smartPtr)
                    : jn(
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
                      po.toHandle(function () {
                        o.delete();
                      }),
                    )),
                      e !== null && e.push(this.rawDestructor, n));
                  }
                  break;
                default:
                  jn("Unsupporting sharing policy");
              }
            return n;
          }
          function qr(e, t) {
            if (t === null)
              return (
                this.isReference && jn("null is not a valid " + this.name),
                0
              );
            (t.$$ || jn('Cannot pass "' + Bn(t) + '" as a ' + this.name),
              t.$$.ptr ||
                jn(
                  "Cannot pass deleted object as a pointer of type " +
                    this.name,
                ),
              t.$$.ptrType.isConst &&
                jn(
                  "Cannot convert argument of type " +
                    t.$$.ptrType.name +
                    " to parameter type " +
                    this.name,
                ));
            var n = t.$$.ptrType.registeredClass,
              r = Or(t.$$.ptr, n, this.registeredClass);
            return r;
          }
          function Ur(e) {
            return this.fromWireType(_()[e >> 2]);
          }
          function Vr(e) {
            return (this.rawGetPointee && (e = this.rawGetPointee(e)), e);
          }
          function Hr(e) {
            this.rawDestructor && this.rawDestructor(e);
          }
          function Gr(e) {
            e !== null && e.delete();
          }
          function zr() {
            ((jr.prototype.getPointee = Vr),
              (jr.prototype.destructor = Hr),
              (jr.prototype.argPackAdvance = 8),
              (jr.prototype.readValueFromPointer = Ur),
              (jr.prototype.deleteObject = Gr),
              (jr.prototype.fromWireType = Rr));
          }
          function jr(e, t, n, r, o, a, i, l, s, u, c) {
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
                  ? ((this.toWireType = Br), (this.destructorFunction = null))
                  : ((this.toWireType = qr), (this.destructorFunction = null))
                : (this.toWireType = Wr));
          }
          function Kr(e, t, n) {
            (Object.prototype.hasOwnProperty.call(y, e) ||
              Qn("Replacing nonexistant public symbol"),
              y[e].overloadTable !== void 0 && n !== void 0
                ? (y[e].overloadTable[n] = t)
                : ((y[e] = t), (y[e].argCount = n)));
          }
          function Qr(e, t) {
            e = Un(e);
            function n() {
              return dn(t);
            }
            var r = n();
            return (
              typeof r != "function" &&
                jn("unknown function pointer with signature " + e + ": " + t),
              r
            );
          }
          function Xr(e, t) {
            var n = Mr(t, function (e) {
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
          var Yr = void 0;
          function Jr(e) {
            var t = xi(e),
              n = Un(t);
            return (gi(t), n);
          }
          function Zr(e, t) {
            var n = [],
              r = {};
            function o(e) {
              if (!r[e] && !Hn[e]) {
                if (Gn[e]) {
                  Gn[e].forEach(o);
                  return;
                }
                (n.push(e), (r[e] = !0));
              }
            }
            throw (t.forEach(o), new Yr(e + ": " + n.map(Jr).join([", "])));
          }
          function eo(e, t, n, r, o, a, i, l, s, u, c, d, m) {
            ((c = Un(c)),
              (a = Qr(o, a)),
              l && (l = Qr(i, l)),
              u && (u = Qr(s, u)),
              (m = Qr(d, m)));
            var p = Nr(c);
            (Ar(p, function () {
              Zr("Cannot construct " + c + " due to unbound types", [r]);
            }),
              Xn([e, t, n], r ? [r] : [], function (t) {
                t = t[0];
                var n, o;
                r
                  ? ((n = t.registeredClass), (o = n.instancePrototype))
                  : (o = xr.prototype);
                var i = Mr(p, function () {
                    if (Object.getPrototypeOf(this) !== s)
                      throw new zn("Use 'new' to construct " + c);
                    if (d.constructor_body === void 0)
                      throw new zn(c + " has no accessible constructor");
                    var e = d.constructor_body[arguments.length];
                    if (e === void 0)
                      throw new zn(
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
                var d = new Fr(c, i, s, m, n, a, l, u);
                d.baseClass &&
                  (d.baseClass.__derivedClasses === void 0 &&
                    (d.baseClass.__derivedClasses = []),
                  d.baseClass.__derivedClasses.push(d));
                var _ = new jr(c, d, !0, !1, !1),
                  f = new jr(c + "*", d, !1, !1, !1),
                  g = new jr(c + " const*", d, !1, !0, !1);
                return (
                  (dr[e] = { pointerType: f, constPointerType: g }),
                  Kr(p, i),
                  [_, f, g]
                );
              }));
          }
          function to(e, t) {
            for (var n = [], r = 0; r < e; r++) n.push(f()[(t + r * 4) >> 2]);
            return n;
          }
          function no(e) {
            for (; e.length; ) {
              var t = e.pop(),
                n = e.pop();
              n(t);
            }
          }
          function ro(e, t, n, r, o, a) {
            var i = t.length;
            (i < 2 &&
              jn(
                "argTypes array size mismatch! Must at least get return value and 'this' types!",
              ),
              G(!a, "Async bindings are only supported with JSPI."));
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
                jn(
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
                if (s) no(_);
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
          function oo(e, t, n, r, o, a) {
            G(t > 0);
            var i = to(t, n);
            ((o = Qr(r, o)),
              Xn([], [e], function (e) {
                e = e[0];
                var n = "constructor " + e.name;
                if (
                  (e.registeredClass.constructor_body === void 0 &&
                    (e.registeredClass.constructor_body = []),
                  e.registeredClass.constructor_body[t - 1] !== void 0)
                )
                  throw new zn(
                    "Cannot register multiple constructors with identical number of parameters (" +
                      (t - 1) +
                      ") for class '" +
                      e.name +
                      "'! Overload resolution is currently only performed using the parameter count, not actual type info!",
                  );
                return (
                  (e.registeredClass.constructor_body[t - 1] = function () {
                    Zr(
                      "Cannot construct " + e.name + " due to unbound types",
                      i,
                    );
                  }),
                  Xn([], i, function (r) {
                    return (
                      r.splice(1, 0, null),
                      (e.registeredClass.constructor_body[t - 1] = ro(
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
          function ao(e, t, n, r, o, a, i, l, s) {
            var u = to(n, r);
            ((t = Un(t)),
              (a = Qr(o, a)),
              Xn([], [e], function (e) {
                e = e[0];
                var r = e.name + "." + t;
                (t.startsWith("@@") && (t = Symbol[t.substring(2)]),
                  l && e.registeredClass.pureVirtualFunctions.push(t));
                function o() {
                  Zr("Cannot call " + r + " due to unbound types", u);
                }
                var c = e.registeredClass.instancePrototype,
                  d = c[t];
                return (
                  d === void 0 ||
                  (d.overloadTable === void 0 &&
                    d.className !== e.name &&
                    d.argCount === n - 2)
                    ? ((o.argCount = n - 2), (o.className = e.name), (c[t] = o))
                    : (wr(c, t, r), (c[t].overloadTable[n - 2] = o)),
                  Xn([], u, function (o) {
                    var l = ro(r, o, e, a, i, s);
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
          function io() {
            Object.assign(lo.prototype, {
              get: function (t) {
                return (
                  G(this.allocated[t] !== void 0, "invalid handle: " + t),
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
                (G(this.allocated[t] !== void 0),
                  (this.allocated[t] = void 0),
                  this.freelist.push(t));
              },
            });
          }
          function lo() {
            ((this.allocated = [void 0]), (this.freelist = []));
          }
          var so = new lo();
          function uo(e) {
            e >= so.reserved && --so.get(e).refcount === 0 && so.free(e);
          }
          function co() {
            for (var e = 0, t = so.reserved; t < so.allocated.length; ++t)
              so.allocated[t] !== void 0 && ++e;
            return e;
          }
          function mo() {
            (so.allocated.push(
              { value: void 0 },
              { value: null },
              { value: !0 },
              { value: !1 },
            ),
              (so.reserved = so.allocated.length),
              (y.count_emval_handles = co));
          }
          var po = {
            toValue: function (t) {
              return (
                t || jn("Cannot use deleted val. handle = " + t),
                so.get(t).value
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
                  return so.allocate({ refcount: 1, value: t });
              }
            },
          };
          function _o(e, t) {
            ((t = Un(t)),
              Jn(e, {
                name: t,
                fromWireType: function (t) {
                  var e = po.toValue(t);
                  return (uo(t), e);
                },
                toWireType: function (t, n) {
                  return po.toHandle(n);
                },
                argPackAdvance: 8,
                readValueFromPointer: Ur,
                destructorFunction: null,
              }));
          }
          function fo(e, t) {
            switch (t) {
              case 2:
                return function (e) {
                  return this.fromWireType(g()[e >> 2]);
                };
              case 3:
                return function (e) {
                  return this.fromWireType(h()[e >> 3]);
                };
              default:
                throw new TypeError("Unknown float type: " + e);
            }
          }
          function go(e, t, n) {
            var r = tr(n);
            ((t = Un(t)),
              Jn(e, {
                name: t,
                fromWireType: function (t) {
                  return t;
                },
                toWireType: function (t, n) {
                  if (typeof n != "number" && typeof n != "boolean")
                    throw new TypeError(
                      "Cannot convert " + Bn(n) + " to " + this.name,
                    );
                  return n;
                },
                argPackAdvance: 8,
                readValueFromPointer: fo(t, r),
                destructorFunction: null,
                jsType: "number",
              }));
          }
          function ho(e, t, n, r, o, a, i) {
            var l = to(t, n);
            ((e = Un(e)),
              (o = Qr(r, o)),
              Ar(
                e,
                function () {
                  Zr("Cannot call " + e + " due to unbound types", l);
                },
                t - 1,
              ),
              Xn([], l, function (n) {
                var r = [n[0], null].concat(n.slice(1));
                return (
                  Kr(e, ro(e, r, null, o, a, i), t - 1),
                  y.__WA_INVOKER_FUNCS == null &&
                    (y.__WA_INVOKER_FUNCS = new Map()),
                  y.__WA_INVOKER_FUNCS.set(e, {
                    argTypes: n.slice(1),
                    returnType: n[0],
                  }),
                  []
                );
              }));
          }
          function yo(e, t, n, r, o) {
            ((t = Un(t)), o === -1 && (o = 4294967295));
            var a = tr(n),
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
                  throw new TypeError('Cannot convert "' + Bn(n) + '" to ' + a);
                if (n < r || n > o)
                  throw new TypeError(
                    'Passing a number "' +
                      Bn(n) +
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
              Jn(e, {
                name: t,
                fromWireType: i,
                toWireType: c,
                argPackAdvance: 8,
                readValueFromPointer: Zn(t, a, r !== 0),
                destructorFunction: null,
                jsType: "number",
              }));
          }
          function Co(e, t, n) {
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
              var t = f(),
                n = t[e],
                r = t[e + 1];
              return new o(t.buffer, r, n);
            }
            ((n = Un(n)),
              Jn(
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
          function bo(e, t) {
            t = Un(t);
            var n = t === "std::string";
            Jn(e, {
              name: t,
              fromWireType: function (t) {
                var e = f()[t >> 2],
                  r = t + 4,
                  o;
                if (n)
                  for (var a = r, i = 0; i <= e; ++i) {
                    var s = r + i;
                    if (i == e || l()[s] == 0) {
                      var u = s - a,
                        c = jt(a, u);
                      (o === void 0 ? (o = c) : ((o += "\0"), (o += c)),
                        (a = s + 1));
                    }
                  }
                else {
                  for (var d = new Array(e), i = 0; i < e; ++i)
                    d[i] = String.fromCharCode(l()[r + i]);
                  o = d.join("");
                }
                return (gi(t), o);
              },
              toWireType: function (t, r) {
                r instanceof ArrayBuffer && (r = new Uint8Array(r));
                var e,
                  o = typeof r == "string";
                (o ||
                  r instanceof Uint8Array ||
                  r instanceof Uint8ClampedArray ||
                  r instanceof Int8Array ||
                  jn("Cannot pass non-string to std::string"),
                  n && o ? (e = It(r)) : (e = r.length));
                var a = hi(4 + e + 1),
                  i = a + 4;
                if (((f()[a >> 2] = e), n && o)) In(r, i, e + 1);
                else if (o)
                  for (var s = 0; s < e; ++s) {
                    var u = r.charCodeAt(s);
                    (u > 255 &&
                      (gi(i),
                      jn(
                        "String has UTF-16 code units that do not fit in 8 bits",
                      )),
                      (l()[i + s] = u));
                  }
                else for (var s = 0; s < e; ++s) l()[i + s] = r[s];
                return (t !== null && t.push(gi, a), a);
              },
              argPackAdvance: 8,
              readValueFromPointer: Ur,
              destructorFunction: function (t) {
                gi(t);
              },
              jsType: "string",
            });
          }
          var vo =
              typeof TextDecoder != "undefined"
                ? new TextDecoder("utf-16le")
                : void 0,
            So = function (t, n) {
              G(
                t % 2 == 0,
                "Pointer passed to UTF16ToString must be aligned to two bytes!",
              );
              for (var e = t, r = e >> 1, o = r + n / 2; !(r >= o) && p()[r]; )
                ++r;
              if (((e = r << 1), e - t > 32 && vo))
                return vo.decode(l().slice(t, e));
              for (var a = "", i = 0; !(i >= n / 2); ++i) {
                var s = m()[(t + i * 2) >> 1];
                if (s == 0) break;
                a += String.fromCharCode(s);
              }
              return a;
            },
            Ro = function (t, n, r) {
              if (
                (G(
                  n % 2 == 0,
                  "Pointer passed to stringToUTF16 must be aligned to two bytes!",
                ),
                G(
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
                ((m()[n >> 1] = i), (n += 2));
              }
              return ((m()[n >> 1] = 0), n - e);
            },
            Lo = function (t) {
              return t.length * 2;
            },
            Eo = function (t, n) {
              G(
                t % 4 == 0,
                "Pointer passed to UTF32ToString must be aligned to four bytes!",
              );
              for (var e = 0, r = ""; !(e >= n / 4); ) {
                var o = _()[(t + e * 4) >> 2];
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
            ko = function (t, n, r) {
              if (
                (G(
                  n % 4 == 0,
                  "Pointer passed to stringToUTF32 must be aligned to four bytes!",
                ),
                G(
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
                if (((_()[n >> 2] = i), (n += 4), n + 4 > o)) break;
              }
              return ((_()[n >> 2] = 0), n - e);
            },
            Io = function (t) {
              for (var e = 0, n = 0; n < t.length; ++n) {
                var r = t.charCodeAt(n);
                (r >= 55296 && r <= 57343 && ++n, (e += 4));
              }
              return e;
            },
            To = function (t, n, r) {
              r = Un(r);
              var e, o, a, i, l;
              (n === 2
                ? ((e = So),
                  (o = Ro),
                  (i = Lo),
                  (a = function () {
                    return p();
                  }),
                  (l = 1))
                : n === 4 &&
                  ((e = Eo),
                  (o = ko),
                  (i = Io),
                  (a = function () {
                    return f();
                  }),
                  (l = 2)),
                Jn(t, {
                  name: r,
                  fromWireType: function (r) {
                    for (
                      var t = f()[r >> 2], o = a(), i, s = r + 4, u = 0;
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
                    return (gi(r), i);
                  },
                  toWireType: function (t, a) {
                    typeof a != "string" &&
                      jn("Cannot pass non-string to C++ string type " + r);
                    var e = i(a),
                      s = hi(4 + e + n);
                    return (
                      (f()[s >> 2] = e >> l),
                      o(a, s + 4, e + n),
                      t !== null && t.push(gi, s),
                      s
                    );
                  },
                  argPackAdvance: 8,
                  readValueFromPointer: Ur,
                  destructorFunction: function (t) {
                    gi(t);
                  },
                }));
            };
          function Do(e, t) {
            ((t = Un(t)),
              Jn(e, {
                isVoid: !0,
                name: t,
                argPackAdvance: 0,
                fromWireType: function () {},
                toWireType: function (t, n) {},
                jsType: "void",
              }));
          }
          var xo = !0,
            $o = function () {
              return xo;
            },
            Po = function () {
              if (!me())
                try {
                  D ? qi(H) : Yt(H);
                } catch (e) {
                  Zt(e);
                }
            },
            No = function (t) {
              if (V) {
                F(
                  "user callback triggered after runtime exited or application aborted.  Ignoring.",
                );
                return;
              }
              try {
                (t(), Po());
              } catch (e) {
                Zt(e);
              }
            };
          function Mo(e) {
            if (typeof Atomics.waitAsync == "function") {
              var t = Atomics.waitAsync(_(), e >> 2, e);
              (G(t.async), t.value.then(wo));
              var n = e + 128;
              Atomics.store(_(), n >> 2, 1);
            }
          }
          y.__emscripten_thread_mailbox_await = Mo;
          var wo = function () {
            var e = bi();
            e &&
              (Mo(e),
              No(function () {
                return Ui();
              }));
          };
          y.checkMailbox = wo;
          var Ao = function (t, n, r) {
            if (t == n)
              setTimeout(function () {
                return wo();
              });
            else if (D)
              postMessage({
                targetThread: t,
                cmd: "checkMailbox",
                type: "cmd",
              });
            else {
              var e = en.pthreads[t];
              if (!e) {
                F(
                  "Cannot send message to thread with ID " +
                    t +
                    ", unknown thread ID!",
                );
                return;
              }
              e.postMessage({ cmd: "checkMailbox", type: "cmd" });
            }
          };
          function Fo(e, t, n) {
            return (
              F(
                "emscripten_set_offscreencanvas_size: Build with -sOFFSCREENCANVAS_SUPPORT=1 to enable transferring canvases to pthreads.",
              ),
              -1
            );
          }
          function Oo(e) {}
          function Bo(e) {
            e > 4 && (so.get(e).refcount += 1);
          }
          function Wo(e, t) {
            var n = Hn[e];
            return (n === void 0 && jn(t + " has unknown type " + Jr(e)), n);
          }
          function qo(e, t) {
            e = Wo(e, "_emval_take_value");
            var n = e.readValueFromPointer(t);
            return po.toHandle(n);
          }
          function Uo(e, t) {
            ((e = En(e)), (t = En(t)));
            var n = new Date(e * 1e3);
            ((_()[t >> 2] = n.getUTCSeconds()),
              (_()[(t + 4) >> 2] = n.getUTCMinutes()),
              (_()[(t + 8) >> 2] = n.getUTCHours()),
              (_()[(t + 12) >> 2] = n.getUTCDate()),
              (_()[(t + 16) >> 2] = n.getUTCMonth()),
              (_()[(t + 20) >> 2] = n.getUTCFullYear() - 1900),
              (_()[(t + 24) >> 2] = n.getUTCDay()));
            var r = Date.UTC(n.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
              o = ((n.getTime() - r) / (1e3 * 60 * 60 * 24)) | 0;
            _()[(t + 28) >> 2] = o;
          }
          var Vo = function (t) {
              return t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0);
            },
            Ho = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335],
            Go = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
            zo = function (t) {
              var e = Vo(t.getFullYear()),
                n = e ? Ho : Go,
                r = n[t.getMonth()] + t.getDate() - 1;
              return r;
            };
          function jo(e, t) {
            ((e = En(e)), (t = En(t)));
            var n = new Date(e * 1e3);
            ((_()[t >> 2] = n.getSeconds()),
              (_()[(t + 4) >> 2] = n.getMinutes()),
              (_()[(t + 8) >> 2] = n.getHours()),
              (_()[(t + 12) >> 2] = n.getDate()),
              (_()[(t + 16) >> 2] = n.getMonth()),
              (_()[(t + 20) >> 2] = n.getFullYear() - 1900),
              (_()[(t + 24) >> 2] = n.getDay()));
            var r = zo(n) | 0;
            ((_()[(t + 28) >> 2] = r),
              (_()[(t + 36) >> 2] = -(n.getTimezoneOffset() * 60)));
            var o = new Date(n.getFullYear(), 0, 1),
              a = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(),
              i = o.getTimezoneOffset(),
              l = (a != i && n.getTimezoneOffset() == Math.min(i, a)) | 0;
            _()[(t + 32) >> 2] = l;
          }
          var Ko = function (t) {
            t = En(t);
            var e = (function () {
              var e = new Date(
                  _()[(t + 20) >> 2] + 1900,
                  _()[(t + 16) >> 2],
                  _()[(t + 12) >> 2],
                  _()[(t + 8) >> 2],
                  _()[(t + 4) >> 2],
                  _()[t >> 2],
                  0,
                ),
                n = _()[(t + 32) >> 2],
                r = e.getTimezoneOffset(),
                o = new Date(e.getFullYear(), 0, 1),
                a = new Date(e.getFullYear(), 6, 1).getTimezoneOffset(),
                i = o.getTimezoneOffset(),
                l = Math.min(i, a);
              if (n < 0) _()[(t + 32) >> 2] = +(a != i && l == r);
              else if (n > 0 != (l == r)) {
                var s = Math.max(i, a),
                  u = n > 0 ? l : s;
                e.setTime(e.getTime() + (u - r) * 6e4);
              }
              _()[(t + 24) >> 2] = e.getDay();
              var c = zo(e) | 0;
              return (
                (_()[(t + 28) >> 2] = c),
                (_()[t >> 2] = e.getSeconds()),
                (_()[(t + 4) >> 2] = e.getMinutes()),
                (_()[(t + 8) >> 2] = e.getHours()),
                (_()[(t + 12) >> 2] = e.getDate()),
                (_()[(t + 16) >> 2] = e.getMonth()),
                (_()[(t + 20) >> 2] = e.getYear()),
                e.getTime() / 1e3
              );
            })();
            return BigInt(e);
          };
          function Qo(e, t, n, r, o, a, i) {
            if (D) return ra(17, 1, e, t, n, r, o, a, i);
            ((e = En(e)), (o = En(o)), (a = En(a)), (i = En(i)));
            try {
              if (isNaN(o)) return 61;
              var l = Kt.getStreamFromFD(r),
                s = zt.mmap(l, e, o, t, n),
                u = s.ptr;
              return ((_()[a >> 2] = s.allocated), (f()[i >> 2] = u), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Xo(e, t, n, r, o, a) {
            if (D) return ra(18, 1, e, t, n, r, o, a);
            ((e = En(e)), (t = En(t)), (a = En(a)));
            try {
              return isNaN(a)
                ? 61
                : (Kt.doMsync(e, Kt.getStreamFromFD(o), t, r, a), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          function Yo(e, t, n, r, o, a) {
            if (D) return ra(19, 1, e, t, n, r, o, a);
            ((e = En(e)), (t = En(t)), (a = En(a)));
            try {
              if (isNaN(a)) return 61;
              var i = Kt.getStreamFromFD(o);
              (n & 2 && Kt.doMsync(e, i, t, r, a), zt.munmap(i));
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return -e.errno;
            }
          }
          var Jo = function (t) {
              var e = It(t) + 1,
                n = hi(e);
              return (n && In(t, n, e), n);
            },
            Zo = function (t, n, r) {
              var e = new Date().getFullYear(),
                o = new Date(e, 0, 1),
                a = new Date(e, 6, 1),
                i = o.getTimezoneOffset(),
                l = a.getTimezoneOffset(),
                s = Math.max(i, l);
              ((f()[t >> 2] = s * 60), (_()[n >> 2] = +(i != l)));
              function u(e) {
                var t = e.toTimeString().match(/\(([A-Za-z ]+)\)$/);
                return t ? t[1] : "GMT";
              }
              var c = u(o),
                d = u(a),
                m = Jo(c),
                p = Jo(d);
              l < i
                ? ((f()[r >> 2] = m), (f()[(r + 4) >> 2] = p))
                : ((f()[r >> 2] = p), (f()[(r + 4) >> 2] = m));
            },
            ea = function () {
              ke("native code called abort()");
            },
            ta = [],
            na = function (t, n) {
              (G(Array.isArray(ta)), G(n % 16 == 0), (ta.length = 0));
              var e;
              for (n >>= 2; (e = l()[t++]); ) {
                var r = String.fromCharCode(e),
                  o = ["d", "f", "i"];
                (o.push("j"),
                  G(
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
                  ta.push(e == 105 ? _()[n] : (e == 106 ? Z : h())[n++ >> 1]),
                  ++n);
              }
              return ta;
            };
          function ra(e, t) {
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
            return ln(function () {
              for (
                var o = n * 2, a = Qi(o * 8), i = a >> 3, l = 0;
                l < n;
                l++
              ) {
                var s = r[2 + l];
                typeof s == "bigint"
                  ? ((Z[i + 2 * l] = BigInt(1)), (Z[i + 2 * l + 1] = s))
                  : ((Z[i + 2 * l] = BigInt(0)), (h()[i + 2 * l + 1] = s));
              }
              return Ai(e, o, a, t);
            });
          }
          var oa = function (t, n, r, o) {
              var e = na(n, r);
              return D
                ? ra.apply(null, [-1 - t, o].concat(e))
                : (Object.prototype.hasOwnProperty.call(He, t) ||
                    ke("No EM_ASM constant found at address " + t),
                  He[t].apply(null, e));
            },
            aa = function (t, n, r) {
              return oa(t, n, r, 0);
            },
            ia = function (t, n, r) {
              var e = na(n, r);
              return (
                Object.prototype.hasOwnProperty.call(He, t) ||
                  ke("No EM_ASM constant found at address " + t),
                He[t].apply(null, e)
              );
            },
            la = function (t, n, r) {
              return ia(t, n, r);
            },
            sa = function (t, n, r) {
              return ia(t, n, r);
            },
            ua = function () {
              de += 1;
            },
            ca = function () {
              (G(de > 0), (de -= 1));
            },
            da = function (t, n) {
              return (
                ua(),
                setTimeout(function () {
                  (ca(), No(t));
                }, n)
              );
            };
          function ma(e, t) {
            if (
              ((fa.mainLoop.timingMode = e),
              (fa.mainLoop.timingValue = t),
              !fa.mainLoop.func)
            )
              return (
                F(
                  "emscripten_set_main_loop_timing: Cannot set timing mode for main loop since a main loop does not exist! Call emscripten_set_main_loop first to set one up.",
                ),
                1
              );
            if (
              (fa.mainLoop.running || (ua(), (fa.mainLoop.running = !0)),
              e == 0)
            )
              ((fa.mainLoop.scheduler = function () {
                var e = Math.max(0, fa.mainLoop.tickStartTime + t - pa()) | 0;
                setTimeout(fa.mainLoop.runner, e);
              }),
                (fa.mainLoop.method = "timeout"));
            else if (e == 1)
              ((fa.mainLoop.scheduler = function () {
                fa.requestAnimationFrame(fa.mainLoop.runner);
              }),
                (fa.mainLoop.method = "rAF"));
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
                      k
                        ? (y.setImmediates === void 0 && (y.setImmediates = []),
                          y.setImmediates.push(t),
                          postMessage({ target: r, type: "cmd" }))
                        : postMessage(
                            babelHelpers.extends({}, r, { type: "cmd" }),
                            "*",
                          ));
                  }));
              }
              ((fa.mainLoop.scheduler = function () {
                setImmediate(fa.mainLoop.runner);
              }),
                (fa.mainLoop.method = "immediate"));
            }
            return 0;
          }
          var pa;
          pa = function () {
            return performance.timeOrigin + performance.now();
          };
          function _a(e, t, n, r, o) {
            (G(
              !fa.mainLoop.func,
              "emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters.",
            ),
              (fa.mainLoop.func = e),
              (fa.mainLoop.arg = r));
            var a = fa.mainLoop.currentlyRunningMainloop;
            function i() {
              return a < fa.mainLoop.currentlyRunningMainloop ? (ca(), !1) : !0;
            }
            if (
              ((fa.mainLoop.running = !1),
              (fa.mainLoop.runner = function () {
                if (!V) {
                  if (fa.mainLoop.queue.length > 0) {
                    var t = Date.now(),
                      n = fa.mainLoop.queue.shift();
                    if ((n.func(n.arg), fa.mainLoop.remainingBlockers)) {
                      var r = fa.mainLoop.remainingBlockers,
                        o = r % 1 == 0 ? r - 1 : Math.floor(r);
                      n.counted
                        ? (fa.mainLoop.remainingBlockers = o)
                        : ((o = o + 0.5),
                          (fa.mainLoop.remainingBlockers = (8 * r + o) / 9));
                    }
                    if (
                      (A(
                        'main loop blocker "' +
                          n.name +
                          '" took ' +
                          (Date.now() - t) +
                          " ms",
                      ),
                      fa.mainLoop.updateStatus(),
                      !i())
                    )
                      return;
                    setTimeout(fa.mainLoop.runner, 0);
                    return;
                  }
                  if (i()) {
                    if (
                      ((fa.mainLoop.currentFrameNumber =
                        (fa.mainLoop.currentFrameNumber + 1) | 0),
                      fa.mainLoop.timingMode == 1 &&
                        fa.mainLoop.timingValue > 1 &&
                        fa.mainLoop.currentFrameNumber %
                          fa.mainLoop.timingValue !=
                          0)
                    ) {
                      fa.mainLoop.scheduler();
                      return;
                    } else
                      fa.mainLoop.timingMode == 0 &&
                        (fa.mainLoop.tickStartTime = pa());
                    (fa.mainLoop.method === "timeout" &&
                      y.ctx &&
                      (_n(
                        "Looks like you are rendering without using requestAnimationFrame for the main loop. You should use 0 for the frame rate in emscripten_set_main_loop in order to use requestAnimationFrame, as that can greatly improve your frame rates!",
                      ),
                      (fa.mainLoop.method = "")),
                      fa.mainLoop.runIter(e),
                      ie(),
                      i() &&
                        (typeof SDL == "object" &&
                          SDL.audio &&
                          SDL.audio.queueNewAudioData &&
                          SDL.audio.queueNewAudioData(),
                        fa.mainLoop.scheduler()));
                  }
                }
              }),
              o ||
                (t && t > 0 ? ma(0, 1e3 / t) : ma(1, 1),
                fa.mainLoop.scheduler()),
              n)
            )
              throw "unwind";
          }
          var fa = {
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
                ((fa.mainLoop.scheduler = null),
                  fa.mainLoop.currentlyRunningMainloop++);
              },
              resume: function () {
                fa.mainLoop.currentlyRunningMainloop++;
                var e = fa.mainLoop.timingMode,
                  t = fa.mainLoop.timingValue,
                  n = fa.mainLoop.func;
                ((fa.mainLoop.func = null),
                  _a(n, 0, !1, fa.mainLoop.arg, !0),
                  ma(e, t),
                  fa.mainLoop.scheduler());
              },
              updateStatus: function () {
                if (y.setStatus) {
                  var e = y.statusMessage || "Please wait...",
                    t = fa.mainLoop.remainingBlockers,
                    n = fa.mainLoop.expectedBlockers;
                  t
                    ? t < n
                      ? y.setStatus(e + " (" + (n - t) + "/" + n + ")")
                      : y.setStatus(e)
                    : y.setStatus("");
                }
              },
              runIter: function (t) {
                if (!V) {
                  if (y.preMainLoop) {
                    var e = y.preMainLoop();
                    if (e === !1) return;
                  }
                  (No(t), y.postMainLoop && y.postMainLoop());
                }
              },
            },
            isFullscreen: !1,
            pointerLock: !1,
            moduleContextCreatedCallbacks: [],
            workers: [],
            init: function () {
              if (fa.initted) return;
              fa.initted = !0;
              var e = {};
              ((e.canHandle = function (t) {
                return !y.noImageDecoding && /\.(jpg|jpeg|png|bmp)$/i.test(t);
              }),
                (e.handle = function (t, n, r, o) {
                  var e = new Blob([t], { type: fa.getMimetype(n) });
                  e.size !== t.length &&
                    (e = new Blob([new Uint8Array(t).buffer], {
                      type: fa.getMimetype(n),
                    }));
                  var a = URL.createObjectURL(e);
                  G(
                    typeof a == "string",
                    "createObjectURL must return a url as a string",
                  );
                  var i = new Image();
                  ((i.onload = function () {
                    G(i.complete, "Image " + n + " could not be decoded");
                    var e = document.createElement("canvas");
                    ((e.width = i.width), (e.height = i.height));
                    var o = e.getContext("2d");
                    (o.drawImage(i, 0, 0),
                      (si[n] = e),
                      URL.revokeObjectURL(a),
                      r && r(t));
                  }),
                    (i.onerror = function (e) {
                      (A("Image " + a + " could not be decoded"), o && o());
                    }),
                    (i.src = a));
                }),
                At.push(e));
              var t = {};
              ((t.canHandle = function (t) {
                return (
                  !y.noAudioDecoding &&
                  t.substr(-4) in { ".ogg": 1, ".wav": 1, ".mp3": 1 }
                );
              }),
                (t.handle = function (t, n, r, o) {
                  var e = !1;
                  function a(o) {
                    e || ((e = !0), (ui[n] = o), r && r(t));
                  }
                  var i = new Blob([t], { type: fa.getMimetype(n) }),
                    l = URL.createObjectURL(i);
                  G(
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
                      F(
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
                    da(function () {
                      a(s);
                    }, 1e4));
                }),
                At.push(t));
              function n() {
                fa.pointerLock =
                  document.pointerLockElement === y.canvas ||
                  document.mozPointerLockElement === y.canvas ||
                  document.webkitPointerLockElement === y.canvas ||
                  document.msPointerLockElement === y.canvas;
              }
              var r = y.canvas;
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
                y.elementPointerLock &&
                  r.addEventListener(
                    "click",
                    function (e) {
                      !fa.pointerLock &&
                        y.canvas.requestPointerLock &&
                        (y.canvas.requestPointerLock(), e.preventDefault());
                    },
                    !1,
                  ));
            },
            createContext: function (t, n, r, o) {
              if (n && y.ctx && t == y.canvas) return y.ctx;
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
                      G(
                        typeof GLctx == "undefined",
                        "cannot set in module if GLctx is used, but we are a non-GL context that would replace it",
                      ),
                    (y.ctx = e),
                    n && GL.makeContextCurrent(a),
                    (y.useWebGL = n),
                    fa.moduleContextCreatedCallbacks.forEach(function (e) {
                      return e();
                    }),
                    fa.init()),
                  e)
                : null;
            },
            destroyContext: function (t, n, r) {},
            fullscreenHandlersInstalled: !1,
            lockPointer: void 0,
            resizeCanvas: void 0,
            requestFullscreen: function (t, n) {
              ((fa.lockPointer = t),
                (fa.resizeCanvas = n),
                typeof fa.lockPointer == "undefined" && (fa.lockPointer = !0),
                typeof fa.resizeCanvas == "undefined" &&
                  (fa.resizeCanvas = !1));
              var e = y.canvas;
              function r() {
                fa.isFullscreen = !1;
                var t = e.parentNode;
                ((document.fullscreenElement ||
                  document.mozFullScreenElement ||
                  document.msFullscreenElement ||
                  document.webkitFullscreenElement ||
                  document.webkitCurrentFullScreenElement) === t
                  ? ((e.exitFullscreen = fa.exitFullscreen),
                    fa.lockPointer && e.requestPointerLock(),
                    (fa.isFullscreen = !0),
                    fa.resizeCanvas
                      ? fa.setFullscreenCanvasSize()
                      : fa.updateCanvasDimensions(e))
                  : (t.parentNode.insertBefore(e, t),
                    t.parentNode.removeChild(t),
                    fa.resizeCanvas
                      ? fa.setWindowedCanvasSize()
                      : fa.updateCanvasDimensions(e)),
                  y.onFullScreen && y.onFullScreen(fa.isFullscreen),
                  y.onFullscreen && y.onFullscreen(fa.isFullscreen));
              }
              fa.fullscreenHandlersInstalled ||
                ((fa.fullscreenHandlersInstalled = !0),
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
              ke(
                "Module.requestFullScreen has been replaced by Module.requestFullscreen (without a capital S)",
              );
            },
            exitFullscreen: function () {
              if (!fa.isFullscreen) return !1;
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
              if (fa.nextRAF === 0) fa.nextRAF = e + 1e3 / 60;
              else for (; e + 2 >= fa.nextRAF; ) fa.nextRAF += 1e3 / 60;
              var n = Math.max(fa.nextRAF - e, 0);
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
              var t = fa.fakeRequestAnimationFrame;
              t(e);
            }),
            safeSetTimeout: function (t, n) {
              return da(t, n);
            },
            safeRequestAnimationFrame: function (t) {
              return (
                ua(),
                fa.requestAnimationFrame(function () {
                  (ca(), No(t));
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
              if (fa.pointerLock)
                (t.type != "mousemove" && "mozMovementX" in t
                  ? (fa.mouseMovementX = fa.mouseMovementY = 0)
                  : ((fa.mouseMovementX = fa.getMovementX(t)),
                    (fa.mouseMovementY = fa.getMovementY(t))),
                  typeof SDL != "undefined"
                    ? ((fa.mouseX = SDL.mouseX + fa.mouseMovementX),
                      (fa.mouseY = SDL.mouseY + fa.mouseMovementY))
                    : ((fa.mouseX += fa.mouseMovementX),
                      (fa.mouseY += fa.mouseMovementY)));
              else {
                var e = y.canvas.getBoundingClientRect(),
                  n = y.canvas.width,
                  r = y.canvas.height,
                  o =
                    typeof window.scrollX != "undefined"
                      ? window.scrollX
                      : window.pageXOffset,
                  a =
                    typeof window.scrollY != "undefined"
                      ? window.scrollY
                      : window.pageYOffset;
                if (
                  (G(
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
                    ((fa.lastTouches[i.identifier] = u),
                      (fa.touches[i.identifier] = u));
                  else if (t.type === "touchend" || t.type === "touchmove") {
                    var c = fa.touches[i.identifier];
                    (c || (c = u),
                      (fa.lastTouches[i.identifier] = c),
                      (fa.touches[i.identifier] = u));
                  }
                  return;
                }
                var d = t.pageX - (o + e.left),
                  m = t.pageY - (a + e.top);
                ((d = d * (n / e.width)),
                  (m = m * (r / e.height)),
                  (fa.mouseMovementX = d - fa.mouseX),
                  (fa.mouseMovementY = m - fa.mouseY),
                  (fa.mouseX = d),
                  (fa.mouseY = m));
              }
            },
            resizeListeners: [],
            updateResizeListeners: function () {
              var e = y.canvas;
              fa.resizeListeners.forEach(function (t) {
                return t(e.width, e.height);
              });
            },
            setCanvasSize: function (t, n, r) {
              var e = y.canvas;
              (fa.updateCanvasDimensions(e, t, n),
                r || fa.updateResizeListeners());
            },
            windowedWidth: 0,
            windowedHeight: 0,
            setFullscreenCanvasSize: function () {
              if (typeof SDL != "undefined") {
                var e = f()[SDL.screen >> 2];
                ((e = e | 8388608), (_()[SDL.screen >> 2] = e));
              }
              (fa.updateCanvasDimensions(y.canvas), fa.updateResizeListeners());
            },
            setWindowedCanvasSize: function () {
              if (typeof SDL != "undefined") {
                var e = f()[SDL.screen >> 2];
                ((e = e & -8388609), (_()[SDL.screen >> 2] = e));
              }
              (fa.updateCanvasDimensions(y.canvas), fa.updateResizeListeners());
            },
            updateCanvasDimensions: function (t, n, r) {
              n && r
                ? ((t.widthNative = n), (t.heightNative = r))
                : ((n = t.widthNative), (r = t.heightNative));
              var e = n,
                o = r;
              if (
                (y.forcedAspectRatio &&
                  y.forcedAspectRatio > 0 &&
                  (e / o < y.forcedAspectRatio
                    ? (e = Math.round(o * y.forcedAspectRatio))
                    : (o = Math.round(e / y.forcedAspectRatio))),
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
              fa.resizeCanvas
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
          function ga(e, t, n) {
            function r() {
              dn(e)(t);
            }
            n >= 0 ? da(r, n) : fa.safeRequestAnimationFrame(r);
          }
          function ha() {
            k ||
              _n(
                "Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread",
              );
          }
          var ya = function (t) {
            (G(typeof t == "number"), jt(t));
          };
          function Ca() {
            return Date.now();
          }
          var ba = function () {
              throw (ua(), "unwind");
            },
            va = function () {
              return 2147483648;
            },
            Sa = function () {
              return va();
            };
          function Ra() {
            return navigator.hardwareConcurrency;
          }
          var La = [];
          function Ea(e, t, n, r) {
            ((en.currentProxiedOperationCallerThread = t),
              (n /= 2),
              (La.length = n));
            for (var o = r >> 3, a = 0; a < n; a++)
              Z[o + 2 * a]
                ? (La[a] = Z[o + 2 * a + 1])
                : (La[a] = h()[o + 2 * a + 1]);
            var i = e < 0,
              l = i ? He[-e - 1] : ci[e];
            return (
              G(
                l.length == n,
                "Call args mismatch in emscripten_receive_on_main_thread_js",
              ),
              l.apply(null, La)
            );
          }
          var ka = function (t) {
              var e = W.buffer,
                n = (t - e.byteLength + 65535) >>> 16;
              try {
                return (W.grow(n), ne(), 1);
              } catch (n) {
                F(
                  "growMemory: Attempted to grow heap from " +
                    e.byteLength +
                    " bytes to " +
                    t +
                    " bytes, but got error: " +
                    n,
                );
              }
            },
            Ia = function (t) {
              var e = l().length;
              if (((t >>>= 0), t <= e)) return !1;
              var n = va();
              if (t > n)
                return (
                  F(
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
                  s = ka(i);
                if (s) return !0;
              }
              return (
                F(
                  "Failed to grow the heap from " +
                    e +
                    " bytes to " +
                    i +
                    " bytes, not enough memory!",
                ),
                !1
              );
            },
            Ta = ca,
            Da = ua,
            xa = {},
            $a = function () {
              return R || "./this.program";
            },
            Pa = function () {
              if (!Pa.strings) {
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
                    _: $a(),
                  };
                for (var n in xa)
                  xa[n] === void 0 ? delete t[n] : (t[n] = xa[n]);
                var r = [];
                for (var n in t) r.push(n + "=" + t[n]);
                Pa.strings = r;
              }
              return Pa.strings;
            },
            Na = function (t, n) {
              for (var e = 0; e < t.length; ++e)
                (G(t.charCodeAt(e) === (t.charCodeAt(e) & 255)),
                  (i()[n++ >> 0] = t.charCodeAt(e)));
              i()[n >> 0] = 0;
            };
          function Ma(e, t) {
            if (D) return ra(20, 1, e, t);
            var n = 0;
            return (
              Pa().forEach(function (r, o) {
                var a = t + n;
                ((f()[(e + o * 4) >> 2] = a), Na(r, a), (n += r.length + 1));
              }),
              0
            );
          }
          function wa(e, t) {
            if (D) return ra(21, 1, e, t);
            var n = Pa();
            f()[e >> 2] = n.length;
            var r = 0;
            return (
              n.forEach(function (e) {
                r += e.length + 1;
              }),
              (f()[t >> 2] = r),
              0
            );
          }
          function Aa(e) {
            if (D) return ra(22, 1, e);
            try {
              var t = Kt.getStreamFromFD(e);
              return (zt.close(t), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var Fa = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var l = f()[n >> 2],
                s = f()[(n + 4) >> 2];
              n += 8;
              var u = zt.read(t, i(), l, s, o);
              if (u < 0) return -1;
              if (((e += u), u < s)) break;
              typeof o != "undefined" && (o += u);
            }
            return e;
          };
          function Oa(e, t, n, r, o) {
            if (D) return ra(23, 1, e, t, n, r, o);
            ((t = En(t)), (n = En(n)), (r = En(r)), (o = En(o)));
            try {
              if (isNaN(r)) return 61;
              var a = Kt.getStreamFromFD(e),
                i = Fa(a, t, n, r);
              return ((f()[o >> 2] = i), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var Ba = function (t, n, r, o) {
            for (var e = 0, a = 0; a < r; a++) {
              var l = f()[n >> 2],
                s = f()[(n + 4) >> 2];
              n += 8;
              var u = zt.write(t, i(), l, s, o);
              if (u < 0) return -1;
              ((e += u), typeof o != "undefined" && (o += u));
            }
            return e;
          };
          function Wa(e, t, n, r, o) {
            if (D) return ra(24, 1, e, t, n, r, o);
            ((t = En(t)), (n = En(n)), (r = En(r)), (o = En(o)));
            try {
              if (isNaN(r)) return 61;
              var a = Kt.getStreamFromFD(e),
                i = Ba(a, t, n, r);
              return ((f()[o >> 2] = i), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function qa(e, t, n, r) {
            if (D) return ra(25, 1, e, t, n, r);
            try {
              var o = Kt.getStreamFromFD(e),
                a = Fa(o, t, n);
              return ((f()[r >> 2] = a), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Ua(e, t, n, r) {
            if (D) return ra(26, 1, e, t, n, r);
            ((t = En(t)), (r = En(r)));
            try {
              if (isNaN(t)) return 61;
              var o = Kt.getStreamFromFD(e);
              return (
                zt.llseek(o, t, n),
                (Z[r >> 3] = BigInt(o.position)),
                o.getdents && t === 0 && n === 0 && (o.getdents = null),
                0
              );
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Va(e) {
            if (D) return ra(27, 1, e);
            try {
              var t = Kt.getStreamFromFD(e);
              return t.stream_ops && t.stream_ops.fsync
                ? t.stream_ops.fsync(t)
                : 0;
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          function Ha(e, t, n, r) {
            if (D) return ra(28, 1, e, t, n, r);
            try {
              var o = Kt.getStreamFromFD(e),
                a = Ba(o, t, n);
              return ((f()[r >> 2] = a), 0);
            } catch (e) {
              if (typeof zt == "undefined" || e.name !== "ErrnoError") throw e;
              return e.errno;
            }
          }
          var Ga = function (t, n) {
              return (St(l().subarray(t, t + n)), 0);
            },
            za = function (t) {
              for (var e = t.split("."), n = 0; n < 4; n++) {
                var r = Number(e[n]);
                if (isNaN(r)) return null;
                e[n] = r;
              }
              return (e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24)) >>> 0;
            },
            ja = function (t) {
              return parseInt(t);
            },
            Ka = function (t) {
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
                        ja(e[e.length - 4]) + ja(e[e.length - 3]) * 256),
                      (e[e.length - 3] =
                        ja(e[e.length - 2]) + ja(e[e.length - 1]) * 256),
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
                  } else i[n + r] = Si(parseInt(e[n], 16));
                else i[n + r] = e[n];
              return [
                (i[1] << 16) | i[0],
                (i[3] << 16) | i[2],
                (i[5] << 16) | i[4],
                (i[7] << 16) | i[6],
              ];
            },
            Qa = {
              address_map: { id: 1, addrs: {}, names: {} },
              lookup_name: function (t) {
                var e = za(t);
                if (e !== null || ((e = Ka(t)), e !== null)) return t;
                var n;
                if (Qa.address_map.addrs[t]) n = Qa.address_map.addrs[t];
                else {
                  var r = Qa.address_map.id++;
                  (G(r < 65535, "exceeded max address mappings of 65535"),
                    (n = "172.29." + (r & 255) + "." + (r & 65280)),
                    (Qa.address_map.names[n] = t),
                    (Qa.address_map.addrs[t] = n));
                }
                return n;
              },
              lookup_addr: function (t) {
                return Qa.address_map.names[t] ? Qa.address_map.names[t] : null;
              },
            },
            Xa = function (t) {
              var e = hi(20),
                n = Jo(t);
              f()[e >> 2] = n;
              var r = hi(4);
              ((f()[r >> 2] = 0), (f()[(e + 4) >> 2] = r));
              var o = 2;
              ((_()[(e + 8) >> 2] = o), (_()[(e + 12) >> 2] = 4));
              var a = hi(12);
              return (
                (f()[a >> 2] = a + 8),
                (f()[(a + 4) >> 2] = 0),
                (_()[(a + 8) >> 2] = za(Qa.lookup_name(t))),
                (f()[(e + 16) >> 2] = a),
                e
              );
            };
          function Ya(e) {
            return D ? ra(29, 1, e) : Xa(jt(e));
          }
          var Ja = function (t, n) {
              for (var e = 0, r = 0; r <= n; e += t[r++]);
              return e;
            },
            Za = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
            ei = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
            ti = function (t, n) {
              for (var e = new Date(t.getTime()); n > 0; ) {
                var r = Vo(e.getFullYear()),
                  o = e.getMonth(),
                  a = (r ? Za : ei)[o];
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
            ni = function (t, n) {
              (G(
                t.length >= 0,
                "writeArrayToMemory array must have a length (should be an array or typed array)",
              ),
                i().set(t, n));
            },
            ri = function (t, n, r, o) {
              var e = _()[(o + 40) >> 2],
                a = {
                  tm_sec: _()[o >> 2],
                  tm_min: _()[(o + 4) >> 2],
                  tm_hour: _()[(o + 8) >> 2],
                  tm_mday: _()[(o + 12) >> 2],
                  tm_mon: _()[(o + 16) >> 2],
                  tm_year: _()[(o + 20) >> 2],
                  tm_wday: _()[(o + 24) >> 2],
                  tm_yday: _()[(o + 28) >> 2],
                  tm_isdst: _()[(o + 32) >> 2],
                  tm_gmtoff: _()[(o + 36) >> 2],
                  tm_zone: e ? jt(e) : "",
                },
                i = jt(r),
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
              function f(e) {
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
                var t = ti(new Date(e.tm_year + 1900, 0, 1), e.tm_yday),
                  n = new Date(t.getFullYear(), 0, 4),
                  r = new Date(t.getFullYear() + 1, 0, 4),
                  o = f(n),
                  a = f(r);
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
                      Ja(Vo(t.tm_year + 1900) ? Za : ei, t.tm_mon - 1),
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
                      r != 4 && (r != 3 || !Vo(t.tm_year)) && (e = 1);
                    }
                  } else {
                    e = 52;
                    var n = (t.tm_wday + 7 - t.tm_yday - 1) % 7;
                    (n == 4 || (n == 5 && Vo((t.tm_year % 400) - 1))) && e++;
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
              var y = Dt(i, !1);
              return y.length > n ? 0 : (ni(y, t), y.length - 1);
            },
            oi = function (t, n, r, o, a) {
              return ri(t, n, r, o);
            };
          en.init();
          var ai = function (t, n, r, o) {
              (t || (t = this),
                (this.parent = t),
                (this.mount = t.mount),
                (this.mounted = null),
                (this.id = zt.nextInode++),
                (this.name = n),
                (this.mode = r),
                (this.node_ops = {}),
                (this.stream_ops = {}),
                (this.rdev = o));
            },
            ii = 365,
            li = 146;
          (Object.defineProperties(ai.prototype, {
            read: {
              get: function () {
                return (this.mode & ii) === ii;
              },
              set: function (t) {
                t ? (this.mode |= ii) : (this.mode &= ~ii);
              },
            },
            write: {
              get: function () {
                return (this.mode & li) === li;
              },
              set: function (t) {
                t ? (this.mode |= li) : (this.mode &= ~li);
              },
            },
            isFolder: {
              get: function () {
                return zt.isDir(this.mode);
              },
            },
            isDevice: {
              get: function () {
                return zt.isChrdev(this.mode);
              },
            },
          }),
            (zt.FSNode = ai),
            (zt.createPreloadedFile = Ot),
            zt.staticInit(),
            (Vt = {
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
            Wn(),
            (zn = y.BindingError =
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
            (Kn = y.InternalError =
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
            Dr(),
            yr(),
            zr(),
            (Yr = y.UnboundTypeError = Xr(Error, "UnboundTypeError")),
            io(),
            mo(),
            (y.requestFullscreen = function (t, n) {
              fa.requestFullscreen(t, n);
            }),
            (y.requestFullScreen = function () {
              fa.requestFullScreen();
            }),
            (y.requestAnimationFrame = function (t) {
              fa.requestAnimationFrame(t);
            }),
            (y.setCanvasSize = function (t, n, r) {
              fa.setCanvasSize(t, n, r);
            }),
            (y.pauseMainLoop = function () {
              fa.mainLoop.pause();
            }),
            (y.resumeMainLoop = function () {
              fa.mainLoop.resume();
            }),
            (y.getUserMedia = function () {
              fa.getUserMedia();
            }),
            (y.createContext = function (t, n, r, o) {
              return fa.createContext(t, n, r, o);
            }));
          var si = {},
            ui = {},
            ci = [
              null,
              Qt,
              an,
              yn,
              vn,
              Sn,
              kn,
              Tn,
              Dn,
              xn,
              $n,
              Pn,
              Nn,
              Mn,
              wn,
              An,
              Fn,
              Qo,
              Xo,
              Yo,
              Ma,
              wa,
              Aa,
              Oa,
              Wa,
              qa,
              Ua,
              Va,
              Ha,
              Ya,
            ];
          function di() {
            Oe("fetchSettings");
          }
          var mi = {
              __assert_fail: fn,
              __emscripten_init_main_thread_js: gn,
              __emscripten_thread_cleanup: hn,
              __pthread_create_js: Cn,
              __syscall_fcntl64: vn,
              __syscall_fstat64: Sn,
              __syscall_ftruncate64: kn,
              __syscall_getcwd: Tn,
              __syscall_getdents64: Dn,
              __syscall_ioctl: xn,
              __syscall_lstat64: $n,
              __syscall_mkdirat: Pn,
              __syscall_newfstatat: Nn,
              __syscall_openat: Mn,
              __syscall_rmdir: wn,
              __syscall_stat64: An,
              __syscall_unlinkat: Fn,
              __throw_exception_with_stack_trace: On,
              _embind_register_bigint: er,
              _embind_register_bool: nr,
              _embind_register_class: eo,
              _embind_register_class_constructor: oo,
              _embind_register_class_function: ao,
              _embind_register_emval: _o,
              _embind_register_float: go,
              _embind_register_function: ho,
              _embind_register_integer: yo,
              _embind_register_memory_view: Co,
              _embind_register_std_string: bo,
              _embind_register_std_wstring: To,
              _embind_register_void: Do,
              _emscripten_get_now_is_monotonic: $o,
              _emscripten_notify_mailbox_postmessage: Ao,
              _emscripten_set_offscreencanvas_size: Fo,
              _emscripten_thread_mailbox_await: Mo,
              _emscripten_thread_set_strongref: Oo,
              _emval_decref: uo,
              _emval_incref: Bo,
              _emval_take_value: qo,
              _gmtime_js: Uo,
              _localtime_js: jo,
              _mktime_js: Ko,
              _mmap_js: Qo,
              _msync_js: Xo,
              _munmap_js: Yo,
              _tzset_js: Zo,
              abort: ea,
              call_init_capture_driver_js_sync: nt,
              call_init_playback_driver_js_sync: at,
              call_sendto: tt,
              call_start_capture_js_sync: rt,
              call_start_desktop_capture_js_sync: ut,
              call_start_playback_js_sync: it,
              call_start_video_capture_js_sync: dt,
              call_stop_capture_js_sync: ot,
              call_stop_desktop_capture_js_sync: ct,
              call_stop_playback_js_sync: lt,
              call_stop_video_capture_js_sync: mt,
              emscripten_asm_const_async_on_main_thread: aa,
              emscripten_asm_const_double: la,
              emscripten_asm_const_int: sa,
              emscripten_async_call: ga,
              emscripten_check_blocking_allowed: ha,
              emscripten_console_error: ya,
              emscripten_date_now: Ca,
              emscripten_exit_with_live_runtime: ba,
              emscripten_get_heap_max: Sa,
              emscripten_get_now: pa,
              emscripten_num_logical_cores: Ra,
              emscripten_receive_on_main_thread_js: Ea,
              emscripten_resize_heap: Ia,
              emscripten_runtime_keepalive_pop: Ta,
              emscripten_runtime_keepalive_push: Da,
              environ_get: Ma,
              environ_sizes_get: wa,
              exit: Yt,
              fd_close: Aa,
              fd_pread: Oa,
              fd_pwrite: Wa,
              fd_read: qa,
              fd_seek: Ua,
              fd_sync: Va,
              fd_write: Ha,
              get_bwe_ml_model_path_js: Ke,
              get_ml_model_path_for_type_js: Qe,
              get_random_bytes_js: Xe,
              getentropy: Ga,
              gethostbyname: Ya,
              is_participant_known_contact_js: Ye,
              loggingCallback_js_sync: et,
              memory: W || y.wasmMemory,
              on_call_event_js_sync: Ge,
              query_browser_audio_processing_status_js_sync: st,
              renderVideoFrame_js: Je,
              sendSignalingXMPP_js_sync: Ze,
              set_ml_inference_flag: ze,
              strftime_l: oi,
              write_persistent_directory_path_js: je,
            },
            pi = Ae(),
            _i = xe("__wasm_call_ctors"),
            fi = (y._wasm_throw_ml_abort = xe("wasm_throw_ml_abort")),
            gi = (y._free = xe("free")),
            hi = (y._malloc = xe("malloc")),
            yi = (y._fflush = xe("fflush")),
            Ci = xe("__errno_location"),
            bi = (y._pthread_self = function () {
              return (bi = y._pthread_self = q.pthread_self)();
            }),
            vi = xe("ntohs"),
            Si = xe("htons"),
            Ri = xe("htonl"),
            Li =
              (y.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                xe(
                  "_ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            Ei =
              (y.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
                xe(
                  "_ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
                )),
            ki = (y.___cxa_increment_exception_refcount = xe(
              "__cxa_increment_exception_refcount",
            )),
            Ii = (y.___cxa_decrement_exception_refcount = xe(
              "__cxa_decrement_exception_refcount",
            )),
            Ti = (y.__emscripten_tls_init = xe("_emscripten_tls_init")),
            Di = xe("emscripten_builtin_memalign"),
            xi = xe("__getTypeName"),
            $i = (y.__embind_initialize_bindings = xe(
              "_embind_initialize_bindings",
            )),
            Pi = (y.__emscripten_thread_init = xe("_emscripten_thread_init")),
            Ni = (y.__emscripten_thread_crashed = xe(
              "_emscripten_thread_crashed",
            )),
            Mi = xe("emscripten_main_thread_process_queued_calls"),
            wi = xe("emscripten_main_runtime_thread_id"),
            Ai = xe("_emscripten_run_in_main_runtime_thread_js"),
            Fi = xe("emscripten_dispatch_to_thread_"),
            Oi = function () {
              return (Oi = q.emscripten_stack_get_base)();
            },
            Bi = function () {
              return (Bi = q.emscripten_stack_get_end)();
            },
            Wi = xe("_emscripten_thread_free_data"),
            qi = (y.__emscripten_thread_exit = xe("_emscripten_thread_exit")),
            Ui = (y.__emscripten_check_mailbox = xe(
              "_emscripten_check_mailbox",
            )),
            Vi = function () {
              return (Vi = q.__trap)();
            },
            Hi = function () {
              return (Hi = q.emscripten_stack_init)();
            },
            Gi = function (t, n) {
              return (Gi = q.emscripten_stack_set_limits)(t, n);
            },
            zi = function () {
              return (zi = q.emscripten_stack_get_free)();
            },
            ji = xe("stackSave"),
            Ki = xe("stackRestore"),
            Qi = xe("stackAlloc"),
            Xi = function () {
              return (Xi = q.emscripten_stack_get_current)();
            },
            Yi = (y.___thrown_object_from_unwind_exception = xe(
              "__thrown_object_from_unwind_exception",
            )),
            Ji = (y.___get_exception_message = xe("__get_exception_message")),
            Zi = (y.___start_em_js = 1531796),
            el = (y.___stop_em_js = 1537702);
          ((y.keepRuntimeAlive = me),
            (y.wasmMemory = W),
            (y.ExitStatus = pt),
            (y.FS = zt),
            (y.PThread = en),
            (y.registeredTypes = Hn));
          var tl = [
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
          tl.forEach(qe);
          var nl = [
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
          nl.forEach(Ue);
          var rl;
          ve = function e() {
            (rl || al(), rl || (ve = e));
          };
          function ol() {
            (G(!D), Hi(), ae());
          }
          function al() {
            if (Ce > 0) return;
            if ((D || ol(), D)) {
              (C(y), _e(), startWorker(y));
              return;
            }
            if ((pe(), Ce > 0)) return;
            function e() {
              rl ||
                ((rl = !0),
                (y.calledRun = !0),
                !V &&
                  (_e(),
                  C(y),
                  y.onRuntimeInitialized && y.onRuntimeInitialized(),
                  G(
                    !y._main,
                    'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]',
                  ),
                  fe()));
            }
            (y.setStatus
              ? (y.setStatus("Running..."),
                setTimeout(function () {
                  (setTimeout(function () {
                    y.setStatus("");
                  }, 1),
                    e());
                }, 1))
              : e(),
              ie());
          }
          function il() {
            var e = A,
              t = F,
              n = !1;
            A = F = function (t) {
              n = !0;
            };
            try {
              (yi(0),
                ["stdout", "stderr"].forEach(function (e) {
                  var t = zt.analyzePath("/dev/" + e);
                  if (t) {
                    var r = t.object,
                      o = r.rdev,
                      a = $t.ttys[o];
                    a && a.output && a.output.length && (n = !0);
                  }
                }));
            } catch (e) {}
            ((A = e),
              (F = t),
              n &&
                _n(
                  "stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.",
                ));
          }
          if (y.preInit)
            for (
              typeof y.preInit == "function" && (y.preInit = [y.preInit]);
              y.preInit.length > 0;
            )
              y.preInit.pop()();
          al();
          for (var ll of [
            [
              "GROWABLE_HEAP_U8",
              function () {
                return l();
              },
            ],
            [
              "GROWABLE_HEAP_F32",
              function () {
                return g();
              },
            ],
          ]) {
            var sl = ll[0],
              ul = ll[1];
            Object.defineProperty(y, sl, {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: ul,
            });
          }
          return r.ready;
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
