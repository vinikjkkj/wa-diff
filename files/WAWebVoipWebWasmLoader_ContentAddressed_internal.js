__d(
  "WAWebVoipWebWasmLoader_ContentAddressed_internal",
  [
    "Promise",
    "WAWebCoreActionsODS",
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
      u = "a261fc21cdef6779d30e2af97e3c71196fc29a05096a9d89396689e7db8087b4",
      c = {
        a261fc21cdef6779d30e2af97e3c71196fc29a05096a9d89396689e7db8087b4:
          function () {
            return r("bx")("13628");
          },
        "7faba272930d517f75c4dd579ee6d1524186de378f20cacc4ca1e7b735602739":
          function () {
            return r("bx")("13578");
          },
        cc5518730274036d1f4735df7374c8b3bc7f4996a81dcdd170a9f204a2670b3c:
          function () {
            return r("bx")("111379");
          },
        "4cd9662970e40d5a16ee4e8ac776d62d03b9d1b7a65fb15bb81c2412818e66dd":
          function () {
            return r("bx")("111371");
          },
        fdfc37eab5074a0f36acb420da40cf80670a8719dc656dc452233b86d29f36b8:
          function () {
            return r("bx")("111362");
          },
        "62897aae5771422dc03f4e78c9a991fb74acf0d26280ba2c65d44ba0511dac8e":
          function () {
            return r("bx")("33892");
          },
        "5eaf7130913f6fce213ee5f8ac004e3cfb85f857b16a68abde5a8ad10790f414":
          function () {
            return r("bx")("111323");
          },
        cf95ebc0a3a23cb886173637aea0697f5fb5fe85d6f9c2307e1f6971127982f1:
          function () {
            return r("bx")("13551");
          },
        aa31d3d29d05eaa9e1da30e7c98bd4c941a0a8ecd4ae6343bc0e5e5a2e224dd6:
          function () {
            return r("bx")("111306");
          },
        c96a282034e1d4d525bc7b20dc1a864950519e82c9d94e60930f5869650cc59b:
          function () {
            return r("bx")("111204");
          },
        "5a6c6fa08285354464bb60f5598937e02aa57e18332b98339787c0e935ab25d0":
          function () {
            return r("bx")("14949");
          },
        "317b0d80a831cd15b7f79e578ec3e1bd25329133590db6e9c02975d34aa35dd0":
          function () {
            return r("bx")("111119");
          },
        "39ef675a575b770ed723b51500f6d83b31313b50b007966792ade6bd96825d23":
          function () {
            return r("bx")("111099");
          },
        "898cc150d5a0069f1a2313b7c0d429c14768def128a0d6aa8d4e1d49ab829fa7":
          function () {
            return r("bx")("111017");
          },
        "5610b788bdeef8d4e5c8b46554b6ba4956ad284a5415514c93f06ecfeba6fc5b":
          function () {
            return r("bx")("111008");
          },
        "44ef0533bb825ebee97f304f85ab1ac3ca50f4c4243ff1a066ee774f9fd418e7":
          function () {
            return r("bx")("110982");
          },
      },
      d = c.a261fc21cdef6779d30e2af97e3c71196fc29a05096a9d89396689e7db8087b4,
      m = null,
      p = null;
    try {
      p = r("bx").getURL(d());
    } catch (e) {
      m = e;
    }
    var _ = {
        a261fc21cdef6779d30e2af97e3c71196fc29a05096a9d89396689e7db8087b4:
          function () {
            return r("bx")("13627");
          },
        "7faba272930d517f75c4dd579ee6d1524186de378f20cacc4ca1e7b735602739":
          function () {
            return r("bx")("13575");
          },
        cc5518730274036d1f4735df7374c8b3bc7f4996a81dcdd170a9f204a2670b3c:
          function () {
            return r("bx")("111378");
          },
        "4cd9662970e40d5a16ee4e8ac776d62d03b9d1b7a65fb15bb81c2412818e66dd":
          function () {
            return r("bx")("111370");
          },
        fdfc37eab5074a0f36acb420da40cf80670a8719dc656dc452233b86d29f36b8:
          function () {
            return r("bx")("111361");
          },
        "62897aae5771422dc03f4e78c9a991fb74acf0d26280ba2c65d44ba0511dac8e":
          function () {
            return r("bx")("33891");
          },
        "5eaf7130913f6fce213ee5f8ac004e3cfb85f857b16a68abde5a8ad10790f414":
          function () {
            return r("bx")("111322");
          },
        cf95ebc0a3a23cb886173637aea0697f5fb5fe85d6f9c2307e1f6971127982f1:
          function () {
            return r("bx")("13550");
          },
        aa31d3d29d05eaa9e1da30e7c98bd4c941a0a8ecd4ae6343bc0e5e5a2e224dd6:
          function () {
            return r("bx")("111305");
          },
        c96a282034e1d4d525bc7b20dc1a864950519e82c9d94e60930f5869650cc59b:
          function () {
            return r("bx")("111203");
          },
        "5a6c6fa08285354464bb60f5598937e02aa57e18332b98339787c0e935ab25d0":
          function () {
            return r("bx")("5991");
          },
        "317b0d80a831cd15b7f79e578ec3e1bd25329133590db6e9c02975d34aa35dd0":
          function () {
            return r("bx")("111118");
          },
        "39ef675a575b770ed723b51500f6d83b31313b50b007966792ade6bd96825d23":
          function () {
            return r("bx")("111098");
          },
        "898cc150d5a0069f1a2313b7c0d429c14768def128a0d6aa8d4e1d49ab829fa7":
          function () {
            return r("bx")("111016");
          },
        "5610b788bdeef8d4e5c8b46554b6ba4956ad284a5415514c93f06ecfeba6fc5b":
          function () {
            return r("bx")("111007");
          },
        "44ef0533bb825ebee97f304f85ab1ac3ca50f4c4243ff1a066ee774f9fd418e7":
          function () {
            return r("bx")("110981");
          },
      },
      f = _.a261fc21cdef6779d30e2af97e3c71196fc29a05096a9d89396689e7db8087b4,
      g = null,
      h;
    try {
      h = r("bx").getURL(f(), { cacheBreaker: "1796198609993" });
    } catch (e) {
      g = e;
    }
    var y = (function () {
      var t =
        typeof document != "undefined" && document.currentScript
          ? document.currentScript.src
          : void 0;
      return function (a) {
        var i = this;
        a === void 0 && (a = {});
        function l() {
          return (U.buffer != K.buffer && oe(), K);
        }
        function c() {
          return (U.buffer != K.buffer && oe(), Q);
        }
        function d() {
          return (U.buffer != K.buffer && oe(), X);
        }
        function m() {
          return (U.buffer != K.buffer && oe(), Y);
        }
        function _() {
          return (U.buffer != K.buffer && oe(), J);
        }
        function f() {
          return (U.buffer != K.buffer && oe(), Z);
        }
        function y() {
          return (U.buffer != K.buffer && oe(), ee);
        }
        function C() {
          return (U.buffer != K.buffer && oe(), re);
        }
        var b = a;
        if (
          (o("WAWebVoipWasmArtifactRegistry").recordSelectedVoipWasmUri(
            "/wasm/whatsapp/versioned/a261fc21cdef6779d30e2af97e3c71196fc29a05096a9d89396689e7db8087b4/wa_voip_shared.wasm",
          ),
          g != null)
        )
          throw (
            o(
              "WAWebCoreActionsODS",
            ).logCallVoipInitWasmArtifactContentAddressedBxLookupFailure(),
            String(g).includes("Unknown file path") &&
              o(
                "WAWebCoreActionsODS",
              ).logCallVoipInitWasmArtifactContentAddressedBxKeyMissing(),
            g
          );
        o("WAWebVoipWasmArtifactRegistry").recordSelectedVoipWasmUri(h);
        var v, S;
        ((b.ready = new (s || (s = n("Promise")))(function (e, t) {
          ((v = e), (S = t));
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
            Object.getOwnPropertyDescriptor(b.ready, e) ||
              Object.defineProperty(b.ready, e, {
                get: function () {
                  return Te(
                    "You are getting " +
                      e +
                      " on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js",
                  );
                },
                set: function () {
                  return Te(
                    "You are setting " +
                      e +
                      " on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js",
                  );
                },
              });
          }));
        var R = Object.assign({}, b),
          L = [],
          E = "./this.program",
          k = function (t, n) {
            throw n;
          },
          I = typeof window == "object",
          T = typeof importScripts == "function",
          D =
            typeof process == "object" &&
            typeof process.versions == "object" &&
            typeof process.versions.node == "string",
          x = !I && !D && !T;
        if (b.ENVIRONMENT)
          throw new Error(
            "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)",
          );
        var $ = b.ENVIRONMENT_IS_PTHREAD || !1,
          P = "";
        function N(e) {
          return b.locateFile ? b.locateFile(e, P) : P + e;
        }
        var M, w, A, F;
        if (x) {
          if (
            (typeof process == "object" && typeof n == "function") ||
            typeof window == "object" ||
            typeof importScripts == "function"
          )
            throw new Error(
              "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
            );
          (typeof read != "undefined" && (M = read),
            (A = function (t) {
              if (typeof readbuffer == "function")
                return new Uint8Array(readbuffer(t));
              var e = read(t, "binary");
              return (j(typeof e == "object"), e);
            }),
            (w = function (t, n, r) {
              setTimeout(function () {
                return n(A(t));
              });
            }),
            typeof clearTimeout == "undefined" &&
              (globalThis.clearTimeout = function (e) {}),
            typeof setTimeout == "undefined" &&
              (globalThis.setTimeout = function (e) {
                return typeof e == "function" ? e() : Te();
              }),
            typeof scriptArgs != "undefined"
              ? (L = scriptArgs)
              : typeof arguments != "undefined" && (L = arguments),
            typeof quit == "function" &&
              (k = function (t, n) {
                throw (
                  setTimeout(function () {
                    if (!(n instanceof ft)) {
                      var e = n;
                      (n &&
                        typeof n == "object" &&
                        n.stack &&
                        (e = [n, n.stack]),
                        B("exiting due to exception: " + e));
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
        } else if (I || T) {
          if (
            (T
              ? (P = self.location.href)
              : typeof document != "undefined" &&
                document.currentScript &&
                (P = document.currentScript.src),
            t && (P = t),
            P.indexOf("blob:") !== 0
              ? (P = P.substr(0, P.replace(/[?#].*/, "").lastIndexOf("/") + 1))
              : (P = ""),
            !(typeof window == "object" || typeof importScripts == "function"))
          )
            throw new Error(
              "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
            );
          ((M = function (t) {
            var e = new XMLHttpRequest();
            return (e.open("GET", t, !1), e.send(null), e.responseText);
          }),
            T &&
              (A = function (t) {
                var e = new XMLHttpRequest();
                return (
                  e.open("GET", t, !1),
                  (e.responseType = "arraybuffer"),
                  e.send(null),
                  new Uint8Array(e.response)
                );
              }),
            (w = function (t, n, r) {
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
            (F = function (t) {
              return (document.title = t);
            }));
        } else throw new Error("environment detection error");
        var O = b.print || console.log.bind(console),
          B = b.printErr || console.error.bind(console);
        (Object.assign(b, R),
          (R = null),
          di(),
          b.arguments && (L = b.arguments),
          Be("arguments", "arguments_"),
          b.thisProgram && (E = b.thisProgram),
          Be("thisProgram", "thisProgram"),
          b.quit && (k = b.quit),
          Be("quit", "quit_"),
          j(
            typeof b.memoryInitializerPrefixURL == "undefined",
            "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead",
          ),
          j(
            typeof b.pthreadMainPrefixURL == "undefined",
            "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead",
          ),
          j(
            typeof b.cdInitializerPrefixURL == "undefined",
            "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead",
          ),
          j(
            typeof b.filePackagePrefixURL == "undefined",
            "Module.filePackagePrefixURL option was removed, use Module.locateFile instead",
          ),
          j(
            typeof b.read == "undefined",
            "Module.read option was removed (modify read_ in JS)",
          ),
          j(
            typeof b.readAsync == "undefined",
            "Module.readAsync option was removed (modify readAsync in JS)",
          ),
          j(
            typeof b.readBinary == "undefined",
            "Module.readBinary option was removed (modify readBinary in JS)",
          ),
          j(
            typeof b.setWindowTitle == "undefined",
            "Module.setWindowTitle option was removed (modify setWindowTitle in JS)",
          ),
          j(
            typeof b.TOTAL_MEMORY == "undefined",
            "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY",
          ),
          Be("asm", "wasmExports"),
          Be("read", "read_"),
          Be("readAsync", "readAsync"),
          Be("readBinary", "readBinary"),
          Be("setWindowTitle", "setWindowTitle"),
          j(
            I || T || D,
            "Pthreads do not work in this environment yet (need Web Workers, or an alternative to them)",
          ),
          j(
            !D,
            "node environment detected but not enabled at build time.  Add 'node' to `-sENVIRONMENT` to enable.",
          ),
          j(
            !x,
            "shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable.",
          ));
        var W;
        (b.wasmBinary && (W = b.wasmBinary), Be("wasmBinary", "wasmBinary"));
        var q = b.noExitRuntime || !0;
        (Be("noExitRuntime", "noExitRuntime"),
          typeof WebAssembly != "object" &&
            Te("no native wasm support detected"));
        var U,
          V,
          H,
          G = !1,
          z;
        function j(e, t) {
          e || Te("Assertion failed" + (t ? ": " + t : ""));
        }
        var K, Q, X, Y, J, Z, ee, te, ne, re;
        function oe() {
          var e = U.buffer;
          ((b.HEAP8 = K = new Int8Array(e)),
            (b.HEAP16 = X = new Int16Array(e)),
            (b.HEAP32 = J = new Int32Array(e)),
            (b.HEAPU8 = Q = new Uint8Array(e)),
            (b.HEAPU16 = Y = new Uint16Array(e)),
            (b.HEAPU32 = Z = new Uint32Array(e)),
            (b.HEAPF32 = ee = new Float32Array(e)),
            (b.HEAPF64 = re = new Float64Array(e)),
            (b.HEAP64 = te = new BigInt64Array(e)),
            (b.HEAPU64 = ne = new BigUint64Array(e)));
        }
        (j(
          !b.STACK_SIZE,
          "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time",
        ),
          j(
            typeof Int32Array != "undefined" &&
              typeof Float64Array != "undefined" &&
              Int32Array.prototype.subarray != null &&
              Int32Array.prototype.set != null,
            "JS engine does not provide full typed array support",
          ));
        var ae = b.INITIAL_MEMORY || 11534336;
        if (
          (Be("INITIAL_MEMORY", "INITIAL_MEMORY"),
          j(
            ae >= 1048576,
            "INITIAL_MEMORY should be larger than STACK_SIZE, was " +
              ae +
              "! (STACK_SIZE=1048576)",
          ),
          $)
        )
          U = b.wasmMemory;
        else if (b.wasmMemory) U = b.wasmMemory;
        else if (
          ((U = new WebAssembly.Memory({
            initial: ae / 65536,
            maximum: 2147483648 / 65536,
            shared: !0,
          })),
          !(U.buffer instanceof SharedArrayBuffer))
        )
          throw (
            B(
              "requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag",
            ),
            D &&
              B(
                "(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)",
              ),
            Error("bad memory")
          );
        (oe(), (ae = U.buffer.byteLength), j(ae % 65536 === 0));
        var ie;
        function le() {
          var e = Bi();
          (j((e & 3) == 0),
            e == 0 && (e += 4),
            (f()[e >> 2] = 34821223),
            (f()[(e + 4) >> 2] = 2310721022),
            (f()[0] = 1668509029));
        }
        function se() {
          if (!G) {
            var e = Bi();
            e == 0 && (e += 4);
            var t = f()[e >> 2],
              n = f()[(e + 4) >> 2];
            ((t != 34821223 || n != 2310721022) &&
              Te(
                "Stack overflow! Stack cookie has been overwritten at " +
                  en(e) +
                  ", expected hex dwords 0x89BACDFE and 0x2135467, but received " +
                  en(n) +
                  " " +
                  en(t),
              ),
              f()[0] != 1668509029 &&
                Te(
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
        var ue = [],
          ce = [],
          de = [],
          me = !1,
          pe = 0;
        function _e() {
          return q || pe > 0;
        }
        function fe() {
          if ((j(!$), b.preRun))
            for (
              typeof b.preRun == "function" && (b.preRun = [b.preRun]);
              b.preRun.length;
            )
              ye(b.preRun.shift());
          rn(ue);
        }
        function ge() {
          (j(!me),
            (me = !0),
            !$ &&
              (se(),
              !b.noFSInit && !Kt.init.initialized && Kt.init(),
              (Kt.ignorePermissions = !1),
              Nt.init(),
              rn(ce)));
        }
        function he() {
          if ((se(), !$)) {
            if (b.postRun)
              for (
                typeof b.postRun == "function" && (b.postRun = [b.postRun]);
                b.postRun.length;
              )
                be(b.postRun.shift());
            rn(de);
          }
        }
        function ye(e) {
          ue.unshift(e);
        }
        function Ce(e) {
          ce.unshift(e);
        }
        function be(e) {
          de.unshift(e);
        }
        (j(
          Math.imul,
          "This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
        ),
          j(
            Math.fround,
            "This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
          ),
          j(
            Math.clz32,
            "This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
          ),
          j(
            Math.trunc,
            "This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill",
          ));
        var ve = 0,
          Se = null,
          Re = null,
          Le = {};
        function Ee(e) {
          for (var t = e; ; ) {
            if (!Le[e]) return e;
            e = t + Math.random();
          }
        }
        function ke(e) {
          (ve++,
            b.monitorRunDependencies && b.monitorRunDependencies(ve),
            e
              ? (j(!Le[e]),
                (Le[e] = 1),
                Se === null &&
                  typeof setInterval != "undefined" &&
                  (Se = setInterval(function () {
                    if (G) {
                      (clearInterval(Se), (Se = null));
                      return;
                    }
                    var e = !1;
                    for (var t in Le)
                      (e || ((e = !0), B("still waiting on run dependencies:")),
                        B("dependency: " + t));
                    e && B("(end of list)");
                  }, 1e4)))
              : B("warning: run dependency added without ID"));
        }
        function Ie(e) {
          if (
            (ve--,
            b.monitorRunDependencies && b.monitorRunDependencies(ve),
            e
              ? (j(Le[e]), delete Le[e])
              : B("warning: run dependency removed without ID"),
            ve == 0 && (Se !== null && (clearInterval(Se), (Se = null)), Re))
          ) {
            var t = Re;
            ((Re = null), t());
          }
        }
        function Te(e) {
          (b.onAbort && b.onAbort(e),
            (e = "Aborted(" + e + ")"),
            B(e),
            (G = !0),
            (z = 1),
            me && Vi());
          var t = new WebAssembly.RuntimeError(e);
          throw (S(t), t);
        }
        var De = "data:application/octet-stream;base64,";
        function xe(e) {
          return e.startsWith(De);
        }
        function $e(e) {
          return e.startsWith("file://");
        }
        function Pe(e) {
          return function () {
            j(
              me,
              "native function `" +
                e +
                "` called before runtime initialization",
            );
            var t = V[e];
            return (
              j(t, "exported native function `" + e + "` not found"),
              t.apply(null, arguments)
            );
          };
        }
        var Ne = h;
        function Me(e) {
          if (e == Ne && W) return new Uint8Array(W);
          if (A) return A(e);
          throw "both async and sync fetching of the wasm failed";
        }
        function we(e) {
          return !W && (I || T) && typeof fetch == "function"
            ? fetch(e, { credentials: "same-origin" })
                .then(function (t) {
                  if (!t.ok)
                    throw "failed to load wasm binary file at '" + e + "'";
                  return t.arrayBuffer();
                })
                .catch(function () {
                  return Me(e);
                })
            : (s || (s = n("Promise"))).resolve().then(function () {
                return Me(e);
              });
        }
        function Ae(e, t, n) {
          return we(e)
            .then(function (e) {
              return WebAssembly.instantiate(e, t);
            })
            .then(function (e) {
              return e;
            })
            .then(n, function (e) {
              (B("failed to asynchronously prepare wasm: " + e),
                $e(Ne) &&
                  B(
                    "warning: Loading from a file URI (" +
                      Ne +
                      ") is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing",
                  ),
                Te(e));
            });
        }
        function Fe(e, t, n, r) {
          return !e &&
            typeof WebAssembly.instantiateStreaming == "function" &&
            !xe(t) &&
            typeof fetch == "function"
            ? fetch(t, { credentials: "same-origin" }).then(function (e) {
                var o = WebAssembly.instantiateStreaming(e, n);
                return o.then(r, function (e) {
                  return (
                    B("wasm streaming compile failed: " + e),
                    B("falling back to ArrayBuffer instantiation"),
                    Ae(t, n, r)
                  );
                });
              })
            : Ae(t, n, r);
        }
        function Oe() {
          var e = { env: mi, wasi_snapshot_preview1: mi };
          function t(e, t) {
            var n = e.exports;
            return (
              (V = n),
              fn(V._emscripten_tls_init),
              (ie = V.__indirect_function_table),
              j(ie, "table not found in wasm exports"),
              Ce(V.__wasm_call_ctors),
              (H = t),
              Ie("wasm-instantiate"),
              o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_FETCH_END,
              ),
              n
            );
          }
          (o("WAWebVoipQplHelpers").voipInitQplAddPoint(
            o("WAWebVoipQplHelpers").VoipInitQplPoint.WASM_FETCH_START,
          ),
            ke("wasm-instantiate"));
          var n = b;
          function r(e) {
            (j(
              b === n,
              "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?",
            ),
              (n = null),
              t(e.instance, e.module));
          }
          if (b.instantiateWasm)
            try {
              return b.instantiateWasm(e, t);
            } catch (e) {
              (B("Module.instantiateWasm callback failed with error: " + e),
                S(e));
            }
          return (Fe(W, Ne, e, r).catch(S), {});
        }
        function Be(e, t, n) {
          (n === void 0 && (n = !0),
            Object.getOwnPropertyDescriptor(b, e) ||
              Object.defineProperty(b, e, {
                configurable: !0,
                get: function () {
                  var r = n
                    ? " (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)"
                    : "";
                  Te("`Module." + e + "` has been replaced by `" + t + "`" + r);
                },
              }));
        }
        function We(e) {
          Object.getOwnPropertyDescriptor(b, e) &&
            Te(
              "`Module." +
                e +
                "` was supplied but `" +
                e +
                "` not included in INCOMING_MODULE_JS_API",
            );
        }
        function qe(e) {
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
        function Ue(e, t) {
          typeof globalThis != "undefined" &&
            Object.defineProperty(globalThis, e, {
              configurable: !0,
              get: function () {
                gn("`" + e + "` is not longer defined by emscripten. " + t);
              },
            });
        }
        Ue("buffer", "Please use HEAP8.buffer or wasmMemory.buffer");
        function Ve(e) {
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
                  qe(e) &&
                    (t +=
                      ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                  gn(t));
              },
            }),
            He(e));
        }
        function He(e) {
          Object.getOwnPropertyDescriptor(b, e) ||
            Object.defineProperty(b, e, {
              configurable: !0,
              get: function () {
                var t =
                  "'" +
                  e +
                  "' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)";
                (qe(e) &&
                  (t +=
                    ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                  Te(t));
              },
            });
        }
        function Ge(e) {
          console.warn.apply(console, arguments);
        }
        var ze = {
          1478614: function (t, n) {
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
          1478901: function () {
            return Date.now();
          },
        };
        function je(e, t) {
          var n = t ? Qt(t) : "";
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onCallEvent({
            eventType: e,
            userData: "",
            eventDataJson: n,
          });
        }
        function Ke(e) {
          if (e && !self.__mlAbortPatched) {
            self.__mlAbortPatched = !0;
            var t = Te;
            Te = function (n) {
              if (self.__inMLInference && b._wasm_throw_ml_abort) {
                (b.onAbort && b.onAbort(n), (n = "Aborted(" + n + ")"), B(n));
                var e = Dt(n) + 1,
                  r = ji(),
                  o = Qi(e);
                (Dn(n, o, e), b._wasm_throw_ml_abort(o), Ki(r));
                return;
              }
              t(n);
            };
          }
          self.__inMLInference = e;
        }
        function Qe(e, t) {
          if (!e || t <= 0) return 0;
          var n =
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getPersistentDirectoryPath();
          if (n) {
            var r = Dt(n) + 1;
            return (Dn(n, e, t), r);
          }
          return 0;
        }
        function Xe(e) {
          var t = e ? Qt(e) : null,
            n = self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBweModelPath({
              versionName: t,
            });
          if (n) {
            var r = Dt(n) + 1,
              o = hi(r);
            return (Dn(n, o, r), o);
          }
          return null;
        }
        function Ye(e, t) {
          var n = t ? Qt(t) : null,
            r =
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getMLModelPathForType(
                { modelType: e, versionName: n },
              );
          if (r) {
            var o = Dt(r) + 1,
              a = hi(o);
            return (Dn(r, a, o), a);
          }
          return null;
        }
        function Je(e, t) {
          if (t == null) {
            var n = new Error("get_random_bytes_js: rawBytesPtr is null");
            throw (n.stack, n);
          }
          var r = new Uint8Array(e),
            o = self.crypto.getRandomValues(r);
          ni(o, t);
        }
        function Ze(e) {
          var t = Qt(e);
          return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.isParticipantKnownContact(
            { jid: t },
          );
        }
        function et(e, t, n, r, o, a, i, l, s, u) {
          if (
            !self.WhatsAppVoipWasmWorkerCompatibleCallbacks ||
            !self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onVideoFrameWasmToJs
          )
            return 1;
          var d = c(),
            m = new Uint8Array(n);
          m.set(d.subarray(t, t + n));
          var p = Qt(e);
          return (
            self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onVideoFrameWasmToJs(
              {
                userJid: p,
                frameBuffer: m.buffer,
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
        function tt(e, t, n, r) {
          var o = c(),
            a = new Uint8Array(r);
          a.set(o.subarray(n, n + r));
          var i = Qt(t),
            l = Qt(e);
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onSignalingXmpp({
            peerJid: l,
            callId: i,
            xmlPayload: a,
          });
        }
        function nt(e, t) {
          var n = t ? Qt(t).trim() : "";
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
            level: e,
            message: n,
          });
        }
        function rt(e, t, n, r, o) {
          var a = c(),
            i = a.length;
          if (e < 0 || e >= i || t < 0 || e + t > i) return -1;
          var l = a.subarray(e, e + t);
          return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.sendDataToRelay(
            { data: l, len: t, ip: Qt(n), port: r, copyBeforePost: o !== 0 },
          );
        }
        function ot(e, t, n, r, o, a) {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initCaptureDriverJS({
            sample_rate: e,
            channels: t,
            bits_per_sample: n,
            frames_per_chunk: r,
            device_type: o,
            auto_gain_control: !!a,
          });
        }
        function at(e) {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startCaptureJS({
            device_type: e,
          });
        }
        function it(e) {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopCaptureJS({
            device_type: e,
          });
        }
        function lt(e, t, n, r) {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.initPlaybackDriverJS({
            sample_rate: e,
            channels: t,
            bits_per_sample: n,
            frames_per_chunk: r,
          });
        }
        function st() {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startPlaybackJS();
        }
        function ut() {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopPlaybackJS();
        }
        function ct() {
          return self.WhatsAppVoipWasmWorkerCompatibleCallbacks.getBrowserAudioProcessingStatus();
        }
        function dt(e, t, n) {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startDesktopCaptureJS({
            width: e,
            height: t,
            max_fps: n,
          });
        }
        function mt() {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopDesktopCaptureJS();
        }
        function pt(e, t, n, r, o) {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.startVideoCaptureJS({
            camera_id: Qt(e),
            width: t,
            height: n,
            max_fps: r,
            isAVUpgrade: !!o,
          });
        }
        function _t() {
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.stopVideoCaptureJS();
        }
        function ft(e) {
          ((this.name = "ExitStatus"),
            (this.message = "Program terminated with exit(" + e + ")"),
            (this.status = e));
        }
        var gt = function (t) {
          (t.terminate(),
            t.removeAllMessageListeners("cmd"),
            t.addMessageListener("cmd", function (e) {
              var n = e.cmd;
              B(
                'received "' +
                  n +
                  '" command from terminated worker: ' +
                  t.workerID,
              );
            }));
        };
        function ht(e) {
          (j(
            !$,
            "Internal Error! killThread() can only ever be called from main application thread!",
          ),
            j(e, "Internal Error! Null pthread_ptr in killThread!"));
          var t = nn.pthreads[e];
          (delete nn.pthreads[e],
            gt(t),
            Wi(e),
            nn.runningWorkers.splice(nn.runningWorkers.indexOf(t), 1),
            (t.pthread_ptr = 0));
        }
        function yt(e) {
          (j(
            !$,
            "Internal Error! cancelThread() can only ever be called from main application thread!",
          ),
            j(e, "Internal Error! Null pthread_ptr in cancelThread!"));
          var t = nn.pthreads[e];
          t.postMessage({ cmd: "cancel", type: "cmd" });
        }
        function Ct(e) {
          (j(
            !$,
            "Internal Error! cleanupThread() can only ever be called from main application thread!",
          ),
            j(e, "Internal Error! Null pthread_ptr in cleanupThread!"));
          var t = nn.pthreads[e];
          (j(t), nn.returnWorkerToPool(t));
        }
        var bt = function (t, n) {
          return (c().fill(0, t, t + n), t);
        };
        function vt(e) {
          (j(
            !$,
            "Internal Error! spawnThread() can only ever be called from main application thread!",
          ),
            j(e.pthread_ptr, "Internal error, no pthread ptr!"));
          var t = nn.getNewWorker();
          if (!t) return 6;
          (j(!t.pthread_ptr, "Internal error!"),
            nn.runningWorkers.push(t),
            (nn.pthreads[e.pthread_ptr] = t),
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
        var St = {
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
              var e = St.isAbs(t),
                n = t.substr(-1) === "/";
              return (
                (t = St.normalizeArray(
                  t.split("/").filter(function (e) {
                    return !!e;
                  }),
                  !e,
                ).join("/")),
                !t && !e && (t = "."),
                t && n && (t += "/"),
                (e ? "/" : "") + t
              );
            },
            dirname: function (t) {
              var e = St.splitPath(t),
                n = e[0],
                r = e[1];
              return !n && !r
                ? "."
                : (r && (r = r.substr(0, r.length - 1)), n + r);
            },
            basename: function (t) {
              if (t === "/") return "/";
              ((t = St.normalize(t)), (t = t.replace(/\/$/, "")));
              var e = t.lastIndexOf("/");
              return e === -1 ? t : t.substr(e + 1);
            },
            join: function () {
              var e = Array.prototype.slice.call(arguments);
              return St.normalize(e.join("/"));
            },
            join2: function (t, n) {
              return St.normalize(t + "/" + n);
            },
          },
          Rt = function () {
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
            Te(
              "no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };",
            );
          },
          Lt = function (t) {
            return (Lt = Rt())(t);
          },
          Et = {
            resolve: function () {
              for (
                var e = "", t = !1, n = arguments.length - 1;
                n >= -1 && !t;
                n--
              ) {
                var r = n >= 0 ? arguments[n] : Kt.cwd();
                if (typeof r != "string")
                  throw new TypeError(
                    "Arguments to path.resolve must be strings",
                  );
                if (!r) return "";
                ((e = r + "/" + e), (t = St.isAbs(r)));
              }
              return (
                (e = St.normalizeArray(
                  e.split("/").filter(function (e) {
                    return !!e;
                  }),
                  !t,
                ).join("/")),
                (t ? "/" : "") + e || "."
              );
            },
            relative: function (t, n) {
              ((t = Et.resolve(t).substr(1)), (n = Et.resolve(n).substr(1)));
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
          kt =
            typeof TextDecoder != "undefined"
              ? new TextDecoder("utf8")
              : void 0,
          It = function (t, n, r) {
            for (var e = n + r, o = n; t[o] && !(o >= e); ) ++o;
            if (o - n > 16 && t.buffer && kt)
              return kt.decode(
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
                      gn(
                        "Invalid UTF-8 leading byte " +
                          en(i) +
                          " encountered when deserializing a UTF-8 string in wasm memory to a JS string!",
                      ),
                    (i =
                      ((i & 7) << 18) | (l << 12) | (s << 6) | (t[n++] & 63))),
                i < 65536)
              )
                a += String.fromCharCode(i);
              else {
                var u = i - 65536;
                a += String.fromCharCode(55296 | (u >> 10), 56320 | (u & 1023));
              }
            }
            return a;
          },
          Tt = [],
          Dt = function (t) {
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
          xt = function (t, n, r, o) {
            if ((j(typeof t == "string"), !(o > 0))) return 0;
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
                  gn(
                    "Invalid Unicode code point " +
                      en(l) +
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
        function $t(e, t, n) {
          var r = n > 0 ? n : Dt(e) + 1,
            o = new Array(r),
            a = xt(e, o, 0, o.length);
          return (t && (o.length = a), o);
        }
        var Pt = function () {
            if (!Tt.length) {
              var e = null;
              if (
                (typeof window != "undefined" &&
                typeof window.prompt == "function"
                  ? ((e = window.prompt("Input: ")), e !== null && (e += "\n"))
                  : typeof readline == "function" &&
                    ((e = readline()), e !== null && (e += "\n")),
                !e)
              )
                return null;
              Tt = $t(e, !0);
            }
            return Tt.shift();
          },
          Nt = {
            ttys: [],
            init: function () {},
            shutdown: function () {},
            register: function (t, n) {
              ((Nt.ttys[t] = { input: [], output: [], ops: n }),
                Kt.registerDevice(t, Nt.stream_ops));
            },
            stream_ops: {
              open: function (t) {
                var e = Nt.ttys[t.node.rdev];
                if (!e) throw new Kt.ErrnoError(43);
                ((t.tty = e), (t.seekable = !1));
              },
              close: function (t) {
                t.tty.ops.fsync(t.tty);
              },
              fsync: function (t) {
                t.tty.ops.fsync(t.tty);
              },
              read: function (t, n, r, o, a) {
                if (!t.tty || !t.tty.ops.get_char) throw new Kt.ErrnoError(60);
                for (var e = 0, i = 0; i < o; i++) {
                  var l;
                  try {
                    l = t.tty.ops.get_char(t.tty);
                  } catch (e) {
                    throw new Kt.ErrnoError(29);
                  }
                  if (l === void 0 && e === 0) throw new Kt.ErrnoError(6);
                  if (l == null) break;
                  (e++, (n[r + i] = l));
                }
                return (e && (t.node.timestamp = Date.now()), e);
              },
              write: function (t, n, r, o, a) {
                if (!t.tty || !t.tty.ops.put_char) throw new Kt.ErrnoError(60);
                try {
                  for (var e = 0; e < o; e++)
                    t.tty.ops.put_char(t.tty, n[r + e]);
                } catch (e) {
                  throw new Kt.ErrnoError(29);
                }
                return (o && (t.node.timestamp = Date.now()), e);
              },
            },
            default_tty_ops: {
              get_char: function (t) {
                return Pt();
              },
              put_char: function (t, n) {
                n === null || n === 10
                  ? (O(It(t.output, 0)), (t.output = []))
                  : n != 0 && t.output.push(n);
              },
              fsync: function (t) {
                t.output &&
                  t.output.length > 0 &&
                  (O(It(t.output, 0)), (t.output = []));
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
                  ? (B(It(t.output, 0)), (t.output = []))
                  : n != 0 && t.output.push(n);
              },
              fsync: function (t) {
                t.output &&
                  t.output.length > 0 &&
                  (B(It(t.output, 0)), (t.output = []));
              },
            },
          },
          Mt = function (t, n) {
            return (
              j(n, "alignment argument is required"),
              Math.ceil(t / n) * n
            );
          },
          wt = function (t) {
            t = Mt(t, 65536);
            var e = Di(65536, t);
            return e ? bt(e, t) : 0;
          },
          At = {
            ops_table: null,
            mount: function (t) {
              return At.createNode(null, "/", 16895, 0);
            },
            createNode: function (t, n, r, o) {
              if (Kt.isBlkdev(r) || Kt.isFIFO(r)) throw new Kt.ErrnoError(63);
              At.ops_table ||
                (At.ops_table = {
                  dir: {
                    node: {
                      getattr: At.node_ops.getattr,
                      setattr: At.node_ops.setattr,
                      lookup: At.node_ops.lookup,
                      mknod: At.node_ops.mknod,
                      rename: At.node_ops.rename,
                      unlink: At.node_ops.unlink,
                      rmdir: At.node_ops.rmdir,
                      readdir: At.node_ops.readdir,
                      symlink: At.node_ops.symlink,
                    },
                    stream: { llseek: At.stream_ops.llseek },
                  },
                  file: {
                    node: {
                      getattr: At.node_ops.getattr,
                      setattr: At.node_ops.setattr,
                    },
                    stream: {
                      llseek: At.stream_ops.llseek,
                      read: At.stream_ops.read,
                      write: At.stream_ops.write,
                      allocate: At.stream_ops.allocate,
                      mmap: At.stream_ops.mmap,
                      msync: At.stream_ops.msync,
                    },
                  },
                  link: {
                    node: {
                      getattr: At.node_ops.getattr,
                      setattr: At.node_ops.setattr,
                      readlink: At.node_ops.readlink,
                    },
                    stream: {},
                  },
                  chrdev: {
                    node: {
                      getattr: At.node_ops.getattr,
                      setattr: At.node_ops.setattr,
                    },
                    stream: Kt.chrdev_stream_ops,
                  },
                });
              var e = Kt.createNode(t, n, r, o);
              return (
                Kt.isDir(e.mode)
                  ? ((e.node_ops = At.ops_table.dir.node),
                    (e.stream_ops = At.ops_table.dir.stream),
                    (e.contents = {}))
                  : Kt.isFile(e.mode)
                    ? ((e.node_ops = At.ops_table.file.node),
                      (e.stream_ops = At.ops_table.file.stream),
                      (e.usedBytes = 0),
                      (e.contents = null))
                    : Kt.isLink(e.mode)
                      ? ((e.node_ops = At.ops_table.link.node),
                        (e.stream_ops = At.ops_table.link.stream))
                      : Kt.isChrdev(e.mode) &&
                        ((e.node_ops = At.ops_table.chrdev.node),
                        (e.stream_ops = At.ops_table.chrdev.stream)),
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
                  (e.dev = Kt.isChrdev(t.mode) ? t.id : 1),
                  (e.ino = t.id),
                  (e.mode = t.mode),
                  (e.nlink = 1),
                  (e.uid = 0),
                  (e.gid = 0),
                  (e.rdev = t.rdev),
                  Kt.isDir(t.mode)
                    ? (e.size = 4096)
                    : Kt.isFile(t.mode)
                      ? (e.size = t.usedBytes)
                      : Kt.isLink(t.mode)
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
                  n.size !== void 0 && At.resizeFileStorage(t, n.size));
              },
              lookup: function (t, n) {
                throw Kt.genericErrors[44];
              },
              mknod: function (t, n, r, o) {
                return At.createNode(t, n, r, o);
              },
              rename: function (t, n, r) {
                if (Kt.isDir(t.mode)) {
                  var e;
                  try {
                    e = Kt.lookupNode(n, r);
                  } catch (e) {}
                  if (e) for (var o in e.contents) throw new Kt.ErrnoError(55);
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
                var e = Kt.lookupNode(t, n);
                for (var r in e.contents) throw new Kt.ErrnoError(55);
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
                var e = At.createNode(t, n, 41471, 0);
                return ((e.link = r), e);
              },
              readlink: function (t) {
                if (!Kt.isLink(t.mode)) throw new Kt.ErrnoError(28);
                return t.link;
              },
            },
            stream_ops: {
              read: function (t, n, r, o, a) {
                var e = t.node.contents;
                if (a >= t.node.usedBytes) return 0;
                var i = Math.min(t.node.usedBytes - a, o);
                if ((j(i >= 0), i > 8 && e.subarray))
                  n.set(e.subarray(a, a + i), r);
                else for (var l = 0; l < i; l++) n[r + l] = e[a + l];
                return i;
              },
              write: function (t, n, r, o, a, i) {
                if (
                  (j(!(n instanceof ArrayBuffer)),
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
                      j(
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
                  (At.expandFileStorage(e, a + o),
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
                      Kt.isFile(t.node.mode) &&
                      (e += t.node.usedBytes),
                  e < 0)
                )
                  throw new Kt.ErrnoError(28);
                return e;
              },
              allocate: function (t, n, r) {
                (At.expandFileStorage(t.node, n + r),
                  (t.node.usedBytes = Math.max(t.node.usedBytes, n + r)));
              },
              mmap: function (t, n, r, o, a) {
                if (!Kt.isFile(t.node.mode)) throw new Kt.ErrnoError(43);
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
                    (e = wt(n)),
                    !e)
                  )
                    throw new Kt.ErrnoError(48);
                  l().set(s, e);
                }
                return { ptr: e, allocated: i };
              },
              msync: function (t, n, r, o, a) {
                return (At.stream_ops.write(t, n, 0, o, r, !1), 0);
              },
            },
          },
          Ft = function (t, n, r, o) {
            var e = o ? "" : Ee("al " + t);
            (w(
              t,
              function (r) {
                (j(r, 'Loading data file "' + t + '" failed (no arrayBuffer).'),
                  n(new Uint8Array(r)),
                  e && Ie(e));
              },
              function (e) {
                if (r) r();
                else throw 'Loading data file "' + t + '" failed.';
              },
            ),
              e && ke(e));
          },
          Ot = b.preloadPlugins || [];
        function Bt(e, t, n, r) {
          typeof _a != "undefined" && _a.init();
          var o = !1;
          return (
            Ot.forEach(function (a) {
              o || (a.canHandle(t) && (a.handle(e, t, n, r), (o = !0)));
            }),
            o
          );
        }
        function Wt(e, t, n, r, o, a, i, l, s, u) {
          var c = t ? Et.resolve(St.join2(e, t)) : e,
            d = Ee("cp " + c);
          function m(n) {
            function m(n) {
              (u && u(),
                l || Kt.createDataFile(e, t, n, r, o, s),
                a && a(),
                Ie(d));
            }
            Bt(n, c, m, function () {
              (i && i(), Ie(d));
            }) || m(n);
          }
          (ke(d),
            typeof n == "string"
              ? Ft(
                  n,
                  function (e) {
                    return m(e);
                  },
                  i,
                )
              : m(n));
        }
        function qt(e) {
          var t = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 },
            n = t[e];
          if (typeof n == "undefined")
            throw new Error("Unknown file open mode: " + e);
          return n;
        }
        function Ut(e, t) {
          var n = 0;
          return (e && (n |= 365), t && (n |= 146), n);
        }
        var Vt = {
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
                j(e, "IDBFS used, but indexedDB not supported"),
                e
              );
            }),
            DB_VERSION: 21,
            DB_STORE_NAME: "FILE_DATA",
            mount: function (t) {
              return At.mount.apply(null, arguments);
            },
            syncfs: function (t, n, r) {
              Vt.getLocalSet(t, function (e, o) {
                if (e) return r(e);
                Vt.getRemoteSet(t, function (e, t) {
                  if (e) return r(e);
                  var a = n ? t : o,
                    i = n ? o : t;
                  Vt.reconcile(a, i, r);
                });
              });
            },
            quit: function () {
              (Object.values(Vt.dbs).forEach(function (e) {
                return e.close();
              }),
                (Vt.dbs = {}));
            },
            getDB: function (t, n) {
              var e = Vt.dbs[t];
              if (e) return n(null, e);
              var r;
              try {
                r = Vt.indexedDB().open(t, Vt.DB_VERSION);
              } catch (e) {
                return n(e);
              }
              if (!r) return n("Unable to connect to IndexedDB");
              ((r.onupgradeneeded = function (e) {
                var t = e.target.result,
                  n = e.target.transaction,
                  r;
                (t.objectStoreNames.contains(Vt.DB_STORE_NAME)
                  ? (r = n.objectStore(Vt.DB_STORE_NAME))
                  : (r = t.createObjectStore(Vt.DB_STORE_NAME)),
                  r.indexNames.contains("timestamp") ||
                    r.createIndex("timestamp", "timestamp", { unique: !1 }));
              }),
                (r.onsuccess = function () {
                  ((e = r.result), (Vt.dbs[t] = e), n(null, e));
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
                  return St.join2(e, t);
                };
              }
              for (
                var a = Kt.readdir(t.mountpoint).filter(r).map(o(t.mountpoint));
                a.length;
              ) {
                var i = a.pop(),
                  l;
                try {
                  l = Kt.stat(i);
                } catch (e) {
                  return n(e);
                }
                (Kt.isDir(l.mode) &&
                  a.push.apply(a, Kt.readdir(i).filter(r).map(o(i))),
                  (e[i] = { timestamp: l.mtime }));
              }
              return n(null, { type: "local", entries: e });
            },
            getRemoteSet: function (t, n) {
              var e = {};
              Vt.getDB(t.mountpoint, function (t, r) {
                if (t) return n(t);
                try {
                  var o = r.transaction([Vt.DB_STORE_NAME], "readonly");
                  o.onerror = function (e) {
                    (n(e.target.error), e.preventDefault());
                  };
                  var a = o.objectStore(Vt.DB_STORE_NAME),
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
                var o = Kt.lookupPath(t);
                ((r = o.node), (e = Kt.stat(t)));
              } catch (e) {
                return n(e);
              }
              return Kt.isDir(e.mode)
                ? n(null, { timestamp: e.mtime, mode: e.mode })
                : Kt.isFile(e.mode)
                  ? ((r.contents = At.getFileDataAsTypedArray(r)),
                    n(null, {
                      timestamp: e.mtime,
                      mode: e.mode,
                      contents: r.contents,
                    }))
                  : n(new Error("node type not supported"));
            },
            storeLocalEntry: function (t, n, r) {
              try {
                if (Kt.isDir(n.mode)) Kt.mkdirTree(t, n.mode);
                else if (Kt.isFile(n.mode))
                  Kt.writeFile(t, n.contents, { canOwn: !0 });
                else return r(new Error("node type not supported"));
                (Kt.chmod(t, n.mode), Kt.utime(t, n.timestamp, n.timestamp));
              } catch (e) {
                return r(e);
              }
              r(null);
            },
            removeLocalEntry: function (t, n) {
              try {
                var e = Kt.stat(t);
                Kt.isDir(e.mode)
                  ? Kt.rmdir(t)
                  : Kt.isFile(e.mode) && Kt.unlink(t);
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
                u = s.transaction([Vt.DB_STORE_NAME], "readwrite"),
                c = u.objectStore(Vt.DB_STORE_NAME);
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
                    ? Vt.loadRemoteEntry(c, e, function (t, n) {
                        if (t) return d(t);
                        Vt.storeLocalEntry(e, n, d);
                      })
                    : Vt.loadLocalEntry(e, function (t, n) {
                        if (t) return d(t);
                        Vt.storeRemoteEntry(c, e, n, d);
                      });
                }),
                a
                  .sort()
                  .reverse()
                  .forEach(function (e) {
                    n.type === "local"
                      ? Vt.removeLocalEntry(e, d)
                      : Vt.removeRemoteEntry(c, e, d);
                  }));
            },
          },
          Ht = {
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
          Gt = {};
        function zt(e) {
          return (
            gn(
              "warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling",
            ),
            e
          );
        }
        function jt(e) {
          var t = /\b_Z[\w\d_]+/g;
          return e.replace(t, function (e) {
            var t = zt(e);
            return e === t ? e : t + " [" + e + "]";
          });
        }
        var Kt = {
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
              if ((n === void 0 && (n = {}), (t = Et.resolve(t)), !t))
                return { path: "", node: null };
              var e = { follow_mount: !0, recurse_count: 0 };
              if (((n = Object.assign(e, n)), n.recurse_count > 8))
                throw new Kt.ErrnoError(32);
              for (
                var r = t.split("/").filter(function (e) {
                    return !!e;
                  }),
                  o = Kt.root,
                  a = "/",
                  i = 0;
                i < r.length;
                i++
              ) {
                var l = i === r.length - 1;
                if (l && n.parent) break;
                if (
                  ((o = Kt.lookupNode(o, r[i])),
                  (a = St.join2(a, r[i])),
                  Kt.isMountpoint(o) &&
                    (!l || (l && n.follow_mount)) &&
                    (o = o.mounted.root),
                  !l || n.follow)
                )
                  for (var s = 0; Kt.isLink(o.mode); ) {
                    var u = Kt.readlink(a);
                    a = Et.resolve(St.dirname(a), u);
                    var c = Kt.lookupPath(a, {
                      recurse_count: n.recurse_count + 1,
                    });
                    if (((o = c.node), s++ > 40)) throw new Kt.ErrnoError(32);
                  }
              }
              return { path: a, node: o };
            },
            getPath: function (t) {
              for (var e; ; ) {
                if (Kt.isRoot(t)) {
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
              return ((t + e) >>> 0) % Kt.nameTable.length;
            },
            hashAddNode: function (t) {
              var e = Kt.hashName(t.parent.id, t.name);
              ((t.name_next = Kt.nameTable[e]), (Kt.nameTable[e] = t));
            },
            hashRemoveNode: function (t) {
              var e = Kt.hashName(t.parent.id, t.name);
              if (Kt.nameTable[e] === t) Kt.nameTable[e] = t.name_next;
              else
                for (var n = Kt.nameTable[e]; n; ) {
                  if (n.name_next === t) {
                    n.name_next = t.name_next;
                    break;
                  }
                  n = n.name_next;
                }
            },
            lookupNode: function (t, n) {
              var e = Kt.mayLookup(t);
              if (e) throw new Kt.ErrnoError(e, t);
              for (
                var r = Kt.hashName(t.id, n), o = Kt.nameTable[r];
                o;
                o = o.name_next
              ) {
                var a = o.name;
                if (o.parent.id === t.id && a === n) return o;
              }
              return Kt.lookup(t, n);
            },
            createNode: function (t, n, r, o) {
              j(typeof t == "object");
              var e = new Kt.FSNode(t, n, r, o);
              return (Kt.hashAddNode(e), e);
            },
            destroyNode: function (t) {
              Kt.hashRemoveNode(t);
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
              return Kt.ignorePermissions
                ? 0
                : (n.includes("r") && !(t.mode & 292)) ||
                    (n.includes("w") && !(t.mode & 146)) ||
                    (n.includes("x") && !(t.mode & 73))
                  ? 2
                  : 0;
            },
            mayLookup: function (t) {
              var e = Kt.nodePermissions(t, "x");
              return e || (t.node_ops.lookup ? 0 : 2);
            },
            mayCreate: function (t, n) {
              try {
                var e = Kt.lookupNode(t, n);
                return 20;
              } catch (e) {}
              return Kt.nodePermissions(t, "wx");
            },
            mayDelete: function (t, n, r) {
              var e;
              try {
                e = Kt.lookupNode(t, n);
              } catch (e) {
                return e.errno;
              }
              var o = Kt.nodePermissions(t, "wx");
              if (o) return o;
              if (r) {
                if (!Kt.isDir(e.mode)) return 54;
                if (Kt.isRoot(e) || Kt.getPath(e) === Kt.cwd()) return 10;
              } else if (Kt.isDir(e.mode)) return 31;
              return 0;
            },
            mayOpen: function (t, n) {
              return t
                ? Kt.isLink(t.mode)
                  ? 32
                  : Kt.isDir(t.mode) &&
                      (Kt.flagsToPermissionString(n) !== "r" || n & 512)
                    ? 31
                    : Kt.nodePermissions(t, Kt.flagsToPermissionString(n))
                : 44;
            },
            MAX_OPEN_FDS: 4096,
            nextfd: function () {
              for (var e = 0; e <= Kt.MAX_OPEN_FDS; e++)
                if (!Kt.streams[e]) return e;
              throw new Kt.ErrnoError(33);
            },
            getStreamChecked: function (t) {
              var e = Kt.getStream(t);
              if (!e) throw new Kt.ErrnoError(8);
              return e;
            },
            getStream: function (t) {
              return Kt.streams[t];
            },
            createStream: function (t, n) {
              return (
                n === void 0 && (n = -1),
                Kt.FSStream ||
                  ((Kt.FSStream = function () {
                    this.shared = {};
                  }),
                  (Kt.FSStream.prototype = {}),
                  Object.defineProperties(Kt.FSStream.prototype, {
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
                (t = Object.assign(new Kt.FSStream(), t)),
                n == -1 && (n = Kt.nextfd()),
                (t.fd = n),
                (Kt.streams[n] = t),
                t
              );
            },
            closeStream: function (t) {
              Kt.streams[t] = null;
            },
            chrdev_stream_ops: {
              open: function (t) {
                var e = Kt.getDevice(t.node.rdev);
                ((t.stream_ops = e.stream_ops),
                  t.stream_ops.open && t.stream_ops.open(t));
              },
              llseek: function () {
                throw new Kt.ErrnoError(70);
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
              Kt.devices[t] = { stream_ops: n };
            },
            getDevice: function (t) {
              return Kt.devices[t];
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
                Kt.syncFSRequests++,
                Kt.syncFSRequests > 1 &&
                  B(
                    "warning: " +
                      Kt.syncFSRequests +
                      " FS.syncfs operations in flight at once, probably just doing extra work",
                  ));
              var e = Kt.getMounts(Kt.root.mount),
                r = 0;
              function o(e) {
                return (j(Kt.syncFSRequests > 0), Kt.syncFSRequests--, n(e));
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
              if (e && Kt.root) throw new Kt.ErrnoError(10);
              if (!e && !o) {
                var i = Kt.lookupPath(r, { follow_mount: !1 });
                if (((r = i.path), (a = i.node), Kt.isMountpoint(a)))
                  throw new Kt.ErrnoError(10);
                if (!Kt.isDir(a.mode)) throw new Kt.ErrnoError(54);
              }
              var l = { type: t, opts: n, mountpoint: r, mounts: [] },
                s = t.mount(l);
              return (
                (s.mount = l),
                (l.root = s),
                e
                  ? (Kt.root = s)
                  : a && ((a.mounted = l), a.mount && a.mount.mounts.push(l)),
                s
              );
            },
            unmount: function (t) {
              var e = Kt.lookupPath(t, { follow_mount: !1 });
              if (!Kt.isMountpoint(e.node)) throw new Kt.ErrnoError(28);
              var n = e.node,
                r = n.mounted,
                o = Kt.getMounts(r);
              (Object.keys(Kt.nameTable).forEach(function (e) {
                for (var t = Kt.nameTable[e]; t; ) {
                  var n = t.name_next;
                  (o.includes(t.mount) && Kt.destroyNode(t), (t = n));
                }
              }),
                (n.mounted = null));
              var a = n.mount.mounts.indexOf(r);
              (j(a !== -1), n.mount.mounts.splice(a, 1));
            },
            lookup: function (t, n) {
              return t.node_ops.lookup(t, n);
            },
            mknod: function (t, n, r) {
              var e = Kt.lookupPath(t, { parent: !0 }),
                o = e.node,
                a = St.basename(t);
              if (!a || a === "." || a === "..") throw new Kt.ErrnoError(28);
              var i = Kt.mayCreate(o, a);
              if (i) throw new Kt.ErrnoError(i);
              if (!o.node_ops.mknod) throw new Kt.ErrnoError(63);
              return o.node_ops.mknod(o, a, n, r);
            },
            create: function (t, n) {
              return (
                (n = n !== void 0 ? n : 438),
                (n &= 4095),
                (n |= 32768),
                Kt.mknod(t, n, 0)
              );
            },
            mkdir: function (t, n) {
              return (
                (n = n !== void 0 ? n : 511),
                (n &= 1023),
                (n |= 16384),
                Kt.mknod(t, n, 0)
              );
            },
            mkdirTree: function (t, n) {
              for (var e = t.split("/"), r = "", o = 0; o < e.length; ++o)
                if (e[o]) {
                  r += "/" + e[o];
                  try {
                    Kt.mkdir(r, n);
                  } catch (e) {
                    if (e.errno != 20) throw e;
                  }
                }
            },
            mkdev: function (t, n, r) {
              return (
                typeof r == "undefined" && ((r = n), (n = 438)),
                (n |= 8192),
                Kt.mknod(t, n, r)
              );
            },
            symlink: function (t, n) {
              if (!Et.resolve(t)) throw new Kt.ErrnoError(44);
              var e = Kt.lookupPath(n, { parent: !0 }),
                r = e.node;
              if (!r) throw new Kt.ErrnoError(44);
              var o = St.basename(n),
                a = Kt.mayCreate(r, o);
              if (a) throw new Kt.ErrnoError(a);
              if (!r.node_ops.symlink) throw new Kt.ErrnoError(63);
              return r.node_ops.symlink(r, o, t);
            },
            rename: function (t, n) {
              var e = St.dirname(t),
                r = St.dirname(n),
                o = St.basename(t),
                a = St.basename(n),
                i,
                l,
                s;
              if (
                ((i = Kt.lookupPath(t, { parent: !0 })),
                (l = i.node),
                (i = Kt.lookupPath(n, { parent: !0 })),
                (s = i.node),
                !l || !s)
              )
                throw new Kt.ErrnoError(44);
              if (l.mount !== s.mount) throw new Kt.ErrnoError(75);
              var u = Kt.lookupNode(l, o),
                c = Et.relative(t, r);
              if (c.charAt(0) !== ".") throw new Kt.ErrnoError(28);
              if (((c = Et.relative(n, e)), c.charAt(0) !== "."))
                throw new Kt.ErrnoError(55);
              var d;
              try {
                d = Kt.lookupNode(s, a);
              } catch (e) {}
              if (u !== d) {
                var m = Kt.isDir(u.mode),
                  p = Kt.mayDelete(l, o, m);
                if (p) throw new Kt.ErrnoError(p);
                if (((p = d ? Kt.mayDelete(s, a, m) : Kt.mayCreate(s, a)), p))
                  throw new Kt.ErrnoError(p);
                if (!l.node_ops.rename) throw new Kt.ErrnoError(63);
                if (Kt.isMountpoint(u) || (d && Kt.isMountpoint(d)))
                  throw new Kt.ErrnoError(10);
                if (s !== l && ((p = Kt.nodePermissions(l, "w")), p))
                  throw new Kt.ErrnoError(p);
                Kt.hashRemoveNode(u);
                try {
                  l.node_ops.rename(u, s, a);
                } catch (e) {
                  throw e;
                } finally {
                  Kt.hashAddNode(u);
                }
              }
            },
            rmdir: function (t) {
              var e = Kt.lookupPath(t, { parent: !0 }),
                n = e.node,
                r = St.basename(t),
                o = Kt.lookupNode(n, r),
                a = Kt.mayDelete(n, r, !0);
              if (a) throw new Kt.ErrnoError(a);
              if (!n.node_ops.rmdir) throw new Kt.ErrnoError(63);
              if (Kt.isMountpoint(o)) throw new Kt.ErrnoError(10);
              (n.node_ops.rmdir(n, r), Kt.destroyNode(o));
            },
            readdir: function (t) {
              var e = Kt.lookupPath(t, { follow: !0 }),
                n = e.node;
              if (!n.node_ops.readdir) throw new Kt.ErrnoError(54);
              return n.node_ops.readdir(n);
            },
            unlink: function (t) {
              var e = Kt.lookupPath(t, { parent: !0 }),
                n = e.node;
              if (!n) throw new Kt.ErrnoError(44);
              var r = St.basename(t),
                o = Kt.lookupNode(n, r),
                a = Kt.mayDelete(n, r, !1);
              if (a) throw new Kt.ErrnoError(a);
              if (!n.node_ops.unlink) throw new Kt.ErrnoError(63);
              if (Kt.isMountpoint(o)) throw new Kt.ErrnoError(10);
              (n.node_ops.unlink(n, r), Kt.destroyNode(o));
            },
            readlink: function (t) {
              var e = Kt.lookupPath(t),
                n = e.node;
              if (!n) throw new Kt.ErrnoError(44);
              if (!n.node_ops.readlink) throw new Kt.ErrnoError(28);
              return Et.resolve(Kt.getPath(n.parent), n.node_ops.readlink(n));
            },
            stat: function (t, n) {
              var e = Kt.lookupPath(t, { follow: !n }),
                r = e.node;
              if (!r) throw new Kt.ErrnoError(44);
              if (!r.node_ops.getattr) throw new Kt.ErrnoError(63);
              return r.node_ops.getattr(r);
            },
            lstat: function (t) {
              return Kt.stat(t, !0);
            },
            chmod: function (t, n, r) {
              var e;
              if (typeof t == "string") {
                var o = Kt.lookupPath(t, { follow: !r });
                e = o.node;
              } else e = t;
              if (!e.node_ops.setattr) throw new Kt.ErrnoError(63);
              e.node_ops.setattr(e, {
                mode: (n & 4095) | (e.mode & -4096),
                timestamp: Date.now(),
              });
            },
            lchmod: function (t, n) {
              Kt.chmod(t, n, !0);
            },
            fchmod: function (t, n) {
              var e = Kt.getStreamChecked(t);
              Kt.chmod(e.node, n);
            },
            chown: function (t, n, r, o) {
              var e;
              if (typeof t == "string") {
                var a = Kt.lookupPath(t, { follow: !o });
                e = a.node;
              } else e = t;
              if (!e.node_ops.setattr) throw new Kt.ErrnoError(63);
              e.node_ops.setattr(e, { timestamp: Date.now() });
            },
            lchown: function (t, n, r) {
              Kt.chown(t, n, r, !0);
            },
            fchown: function (t, n, r) {
              var e = Kt.getStreamChecked(t);
              Kt.chown(e.node, n, r);
            },
            truncate: function (t, n) {
              if (n < 0) throw new Kt.ErrnoError(28);
              var e;
              if (typeof t == "string") {
                var r = Kt.lookupPath(t, { follow: !0 });
                e = r.node;
              } else e = t;
              if (!e.node_ops.setattr) throw new Kt.ErrnoError(63);
              if (Kt.isDir(e.mode)) throw new Kt.ErrnoError(31);
              if (!Kt.isFile(e.mode)) throw new Kt.ErrnoError(28);
              var o = Kt.nodePermissions(e, "w");
              if (o) throw new Kt.ErrnoError(o);
              e.node_ops.setattr(e, { size: n, timestamp: Date.now() });
            },
            ftruncate: function (t, n) {
              var e = Kt.getStreamChecked(t);
              if ((e.flags & 2097155) === 0) throw new Kt.ErrnoError(28);
              Kt.truncate(e.node, n);
            },
            utime: function (t, n, r) {
              var e = Kt.lookupPath(t, { follow: !0 }),
                o = e.node;
              o.node_ops.setattr(o, { timestamp: Math.max(n, r) });
            },
            open: function (t, n, r) {
              if (t === "") throw new Kt.ErrnoError(44);
              ((n = typeof n == "string" ? qt(n) : n),
                (r = typeof r == "undefined" ? 438 : r),
                n & 64 ? (r = (r & 4095) | 32768) : (r = 0));
              var e;
              if (typeof t == "object") e = t;
              else {
                t = St.normalize(t);
                try {
                  var o = Kt.lookupPath(t, { follow: !(n & 131072) });
                  e = o.node;
                } catch (e) {}
              }
              var a = !1;
              if (n & 64)
                if (e) {
                  if (n & 128) throw new Kt.ErrnoError(20);
                } else ((e = Kt.mknod(t, r, 0)), (a = !0));
              if (!e) throw new Kt.ErrnoError(44);
              if (
                (Kt.isChrdev(e.mode) && (n &= -513),
                n & 65536 && !Kt.isDir(e.mode))
              )
                throw new Kt.ErrnoError(54);
              if (!a) {
                var i = Kt.mayOpen(e, n);
                if (i) throw new Kt.ErrnoError(i);
              }
              (n & 512 && !a && Kt.truncate(e, 0), (n &= -131713));
              var l = Kt.createStream({
                node: e,
                path: Kt.getPath(e),
                flags: n,
                seekable: !0,
                position: 0,
                stream_ops: e.stream_ops,
                ungotten: [],
                error: !1,
              });
              return (
                l.stream_ops.open && l.stream_ops.open(l),
                b.logReadFiles &&
                  !(n & 1) &&
                  (Kt.readFiles || (Kt.readFiles = {}),
                  t in Kt.readFiles || (Kt.readFiles[t] = 1)),
                l
              );
            },
            close: function (t) {
              if (Kt.isClosed(t)) throw new Kt.ErrnoError(8);
              t.getdents && (t.getdents = null);
              try {
                t.stream_ops.close && t.stream_ops.close(t);
              } catch (e) {
                throw e;
              } finally {
                Kt.closeStream(t.fd);
              }
              t.fd = null;
            },
            isClosed: function (t) {
              return t.fd === null;
            },
            llseek: function (t, n, r) {
              if (Kt.isClosed(t)) throw new Kt.ErrnoError(8);
              if (!t.seekable || !t.stream_ops.llseek)
                throw new Kt.ErrnoError(70);
              if (r != 0 && r != 1 && r != 2) throw new Kt.ErrnoError(28);
              return (
                (t.position = t.stream_ops.llseek(t, n, r)),
                (t.ungotten = []),
                t.position
              );
            },
            read: function (t, n, r, o, a) {
              if ((j(r >= 0), o < 0 || a < 0)) throw new Kt.ErrnoError(28);
              if (Kt.isClosed(t)) throw new Kt.ErrnoError(8);
              if ((t.flags & 2097155) === 1) throw new Kt.ErrnoError(8);
              if (Kt.isDir(t.node.mode)) throw new Kt.ErrnoError(31);
              if (!t.stream_ops.read) throw new Kt.ErrnoError(28);
              var e = typeof a != "undefined";
              if (!e) a = t.position;
              else if (!t.seekable) throw new Kt.ErrnoError(70);
              var i = t.stream_ops.read(t, n, r, o, a);
              return (e || (t.position += i), i);
            },
            write: function (t, n, r, o, a, i) {
              if ((j(r >= 0), o < 0 || a < 0)) throw new Kt.ErrnoError(28);
              if (Kt.isClosed(t)) throw new Kt.ErrnoError(8);
              if ((t.flags & 2097155) === 0) throw new Kt.ErrnoError(8);
              if (Kt.isDir(t.node.mode)) throw new Kt.ErrnoError(31);
              if (!t.stream_ops.write) throw new Kt.ErrnoError(28);
              t.seekable && t.flags & 1024 && Kt.llseek(t, 0, 2);
              var e = typeof a != "undefined";
              if (!e) a = t.position;
              else if (!t.seekable) throw new Kt.ErrnoError(70);
              var l = t.stream_ops.write(t, n, r, o, a, i);
              return (e || (t.position += l), l);
            },
            allocate: function (t, n, r) {
              if (Kt.isClosed(t)) throw new Kt.ErrnoError(8);
              if (n < 0 || r <= 0) throw new Kt.ErrnoError(28);
              if ((t.flags & 2097155) === 0) throw new Kt.ErrnoError(8);
              if (!Kt.isFile(t.node.mode) && !Kt.isDir(t.node.mode))
                throw new Kt.ErrnoError(43);
              if (!t.stream_ops.allocate) throw new Kt.ErrnoError(138);
              t.stream_ops.allocate(t, n, r);
            },
            mmap: function (t, n, r, o, a) {
              if ((o & 2) !== 0 && (a & 2) === 0 && (t.flags & 2097155) !== 2)
                throw new Kt.ErrnoError(2);
              if ((t.flags & 2097155) === 1) throw new Kt.ErrnoError(2);
              if (!t.stream_ops.mmap) throw new Kt.ErrnoError(43);
              return t.stream_ops.mmap(t, n, r, o, a);
            },
            msync: function (t, n, r, o, a) {
              return (
                j(r >= 0),
                t.stream_ops.msync ? t.stream_ops.msync(t, n, r, o, a) : 0
              );
            },
            munmap: function (t) {
              return 0;
            },
            ioctl: function (t, n, r) {
              if (!t.stream_ops.ioctl) throw new Kt.ErrnoError(59);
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
                r = Kt.open(t, n.flags),
                o = Kt.stat(t),
                a = o.size,
                i = new Uint8Array(a);
              return (
                Kt.read(r, i, 0, a, 0),
                n.encoding === "utf8"
                  ? (e = It(i, 0))
                  : n.encoding === "binary" && (e = i),
                Kt.close(r),
                e
              );
            },
            writeFile: function (t, n, r) {
              (r === void 0 && (r = {}), (r.flags = r.flags || 577));
              var e = Kt.open(t, r.flags, r.mode);
              if (typeof n == "string") {
                var o = new Uint8Array(Dt(n) + 1),
                  a = xt(n, o, 0, o.length);
                Kt.write(e, o, 0, a, void 0, r.canOwn);
              } else if (ArrayBuffer.isView(n))
                Kt.write(e, n, 0, n.byteLength, void 0, r.canOwn);
              else throw new Error("Unsupported data type");
              Kt.close(e);
            },
            cwd: function () {
              return Kt.currentPath;
            },
            chdir: function (t) {
              var e = Kt.lookupPath(t, { follow: !0 });
              if (e.node === null) throw new Kt.ErrnoError(44);
              if (!Kt.isDir(e.node.mode)) throw new Kt.ErrnoError(54);
              var n = Kt.nodePermissions(e.node, "x");
              if (n) throw new Kt.ErrnoError(n);
              Kt.currentPath = e.path;
            },
            createDefaultDirectories: function () {
              (Kt.mkdir("/tmp"), Kt.mkdir("/home"), Kt.mkdir("/home/web_user"));
            },
            createDefaultDevices: function () {
              (Kt.mkdir("/dev"),
                Kt.registerDevice(Kt.makedev(1, 3), {
                  read: function () {
                    return 0;
                  },
                  write: function (t, n, r, o, a) {
                    return o;
                  },
                }),
                Kt.mkdev("/dev/null", Kt.makedev(1, 3)),
                Nt.register(Kt.makedev(5, 0), Nt.default_tty_ops),
                Nt.register(Kt.makedev(6, 0), Nt.default_tty1_ops),
                Kt.mkdev("/dev/tty", Kt.makedev(5, 0)),
                Kt.mkdev("/dev/tty1", Kt.makedev(6, 0)));
              var e = new Uint8Array(1024),
                t = 0,
                n = function () {
                  return (t === 0 && (t = Lt(e).byteLength), e[--t]);
                };
              (Kt.createDevice("/dev", "random", n),
                Kt.createDevice("/dev", "urandom", n),
                Kt.mkdir("/dev/shm"),
                Kt.mkdir("/dev/shm/tmp"));
            },
            createSpecialDirectories: function () {
              Kt.mkdir("/proc");
              var e = Kt.mkdir("/proc/self");
              (Kt.mkdir("/proc/self/fd"),
                Kt.mount(
                  {
                    mount: function () {
                      var t = Kt.createNode(e, "fd", 16895, 73);
                      return (
                        (t.node_ops = {
                          lookup: function (t, n) {
                            var e = +n,
                              r = Kt.getStreamChecked(e),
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
              (b.stdin
                ? Kt.createDevice("/dev", "stdin", b.stdin)
                : Kt.symlink("/dev/tty", "/dev/stdin"),
                b.stdout
                  ? Kt.createDevice("/dev", "stdout", null, b.stdout)
                  : Kt.symlink("/dev/tty", "/dev/stdout"),
                b.stderr
                  ? Kt.createDevice("/dev", "stderr", null, b.stderr)
                  : Kt.symlink("/dev/tty1", "/dev/stderr"));
              var e = Kt.open("/dev/stdin", 0),
                t = Kt.open("/dev/stdout", 1),
                n = Kt.open("/dev/stderr", 1);
              (j(e.fd === 0, "invalid handle for stdin (" + e.fd + ")"),
                j(t.fd === 1, "invalid handle for stdout (" + t.fd + ")"),
                j(n.fd === 2, "invalid handle for stderr (" + n.fd + ")"));
            },
            ensureErrnoError: function () {
              Kt.ErrnoError ||
                ((Kt.ErrnoError = function (t, n) {
                  ((this.name = "ErrnoError"),
                    (this.node = n),
                    (this.setErrno = function (e) {
                      this.errno = e;
                      for (var t in Gt)
                        if (Gt[t] === e) {
                          this.code = t;
                          break;
                        }
                    }),
                    this.setErrno(t),
                    (this.message = Ht[t]),
                    this.stack &&
                      (Object.defineProperty(this, "stack", {
                        value: new Error().stack,
                        writable: !0,
                      }),
                      (this.stack = jt(this.stack))));
                }),
                (Kt.ErrnoError.prototype = new Error()),
                (Kt.ErrnoError.prototype.constructor = Kt.ErrnoError),
                [44].forEach(function (e) {
                  ((Kt.genericErrors[e] = new Kt.ErrnoError(e)),
                    (Kt.genericErrors[e].stack = "<generic error, no stack>"));
                }));
            },
            staticInit: function () {
              (Kt.ensureErrnoError(),
                (Kt.nameTable = new Array(4096)),
                Kt.mount(At, {}, "/"),
                Kt.createDefaultDirectories(),
                Kt.createDefaultDevices(),
                Kt.createSpecialDirectories(),
                (Kt.filesystems = { MEMFS: At, IDBFS: Vt }));
            },
            init: function (t, n, r) {
              (j(
                !Kt.init.initialized,
                "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)",
              ),
                (Kt.init.initialized = !0),
                Kt.ensureErrnoError(),
                (b.stdin = t || b.stdin),
                (b.stdout = n || b.stdout),
                (b.stderr = r || b.stderr),
                Kt.createStandardStreams());
            },
            quit: function () {
              ((Kt.init.initialized = !1), yi(0));
              for (var e = 0; e < Kt.streams.length; e++) {
                var t = Kt.streams[e];
                t && Kt.close(t);
              }
            },
            findObject: function (t, n) {
              var e = Kt.analyzePath(t, n);
              return e.exists ? e.object : null;
            },
            analyzePath: function (t, n) {
              try {
                var e = Kt.lookupPath(t, { follow: !n });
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
                var e = Kt.lookupPath(t, { parent: !0 });
                ((r.parentExists = !0),
                  (r.parentPath = e.path),
                  (r.parentObject = e.node),
                  (r.name = St.basename(t)),
                  (e = Kt.lookupPath(t, { follow: !n })),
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
              t = typeof t == "string" ? t : Kt.getPath(t);
              for (var e = n.split("/").reverse(); e.length; ) {
                var a = e.pop();
                if (a) {
                  var i = St.join2(t, a);
                  try {
                    Kt.mkdir(i);
                  } catch (e) {}
                  t = i;
                }
              }
              return i;
            },
            createFile: function (t, n, r, o, a) {
              var e = St.join2(typeof t == "string" ? t : Kt.getPath(t), n),
                i = Ut(o, a);
              return Kt.create(e, i);
            },
            createDataFile: function (t, n, r, o, a, i) {
              var e = n;
              t &&
                ((t = typeof t == "string" ? t : Kt.getPath(t)),
                (e = n ? St.join2(t, n) : t));
              var l = Ut(o, a),
                s = Kt.create(e, l);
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
                Kt.chmod(s, l | 146);
                var m = Kt.open(s, 577);
                (Kt.write(m, r, 0, r.length, 0, i),
                  Kt.close(m),
                  Kt.chmod(s, l));
              }
              return s;
            },
            createDevice: function (t, n, r, o) {
              var e = St.join2(typeof t == "string" ? t : Kt.getPath(t), n),
                a = Ut(!!r, !!o);
              Kt.createDevice.major || (Kt.createDevice.major = 64);
              var i = Kt.makedev(Kt.createDevice.major++, 0);
              return (
                Kt.registerDevice(i, {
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
                        throw new Kt.ErrnoError(29);
                      }
                      if (s === void 0 && e === 0) throw new Kt.ErrnoError(6);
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
                        throw new Kt.ErrnoError(29);
                      }
                    return (a && (t.node.timestamp = Date.now()), e);
                  },
                }),
                Kt.mkdev(e, a, i)
              );
            },
            forceLoadFile: function (t) {
              if (t.isDevice || t.isFolder || t.link || t.contents) return !0;
              if (typeof XMLHttpRequest != "undefined")
                throw new Error(
                  "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                );
              if (M)
                try {
                  ((t.contents = $t(M(t.url), !0)),
                    (t.usedBytes = t.contents.length));
                } catch (e) {
                  throw new Kt.ErrnoError(29);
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
                    !((e.status >= 200 && e.status < 300) || e.status === 304))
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
                        : $t(e.responseText || "", !0);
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
                      O(
                        "LazyFiles on gzip forces download of the whole file when length is accessed",
                      )),
                    (this._length = t),
                    (this._chunkSize = i),
                    (this.lengthKnown = !0));
                }),
                typeof XMLHttpRequest != "undefined")
              ) {
                if (!T)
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
              var u = Kt.createFile(t, n, s, o, a);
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
                  return (Kt.forceLoadFile(u), t.apply(null, arguments));
                };
              });
              function m(e, t, n, r, o) {
                var a = e.node.contents;
                if (o >= a.length) return 0;
                var i = Math.min(a.length - o, r);
                if ((j(i >= 0), a.slice))
                  for (var l = 0; l < i; l++) t[n + l] = a[o + l];
                else for (var l = 0; l < i; l++) t[n + l] = a.get(o + l);
                return i;
              }
              return (
                (c.read = function (e, t, n, r, o) {
                  return (Kt.forceLoadFile(u), m(e, t, n, r, o));
                }),
                (c.mmap = function (e, t, n, r, o) {
                  Kt.forceLoadFile(u);
                  var a = wt(t);
                  if (!a) throw new Kt.ErrnoError(48);
                  return (m(e, l(), a, t, n), { ptr: a, allocated: !0 });
                }),
                (u.stream_ops = c),
                u
              );
            },
            absolutePath: function () {
              Te(
                "FS.absolutePath has been removed; use PATH_FS.resolve instead",
              );
            },
            createFolder: function () {
              Te("FS.createFolder has been removed; use FS.mkdir instead");
            },
            createLink: function () {
              Te("FS.createLink has been removed; use FS.symlink instead");
            },
            joinPath: function () {
              Te("FS.joinPath has been removed; use PATH.join instead");
            },
            mmapAlloc: function () {
              Te(
                "FS.mmapAlloc has been replaced by the top level function mmapAlloc",
              );
            },
            standardizePath: function () {
              Te(
                "FS.standardizePath has been removed; use PATH.normalize instead",
              );
            },
          },
          Qt = function (t, n) {
            return (j(typeof t == "number"), t ? It(c(), t, n) : "");
          },
          Xt = {
            DEFAULT_POLLMASK: 5,
            calculateAt: function (t, n, r) {
              if (St.isAbs(n)) return n;
              var e;
              if (t === -100) e = Kt.cwd();
              else {
                var o = Xt.getStreamFromFD(t);
                e = o.path;
              }
              if (n.length == 0) {
                if (!r) throw new Kt.ErrnoError(44);
                return e;
              }
              return St.join2(e, n);
            },
            doStat: function (t, n, r) {
              try {
                var e = t(n);
              } catch (e) {
                if (
                  e &&
                  e.node &&
                  St.normalize(n) !== St.normalize(Kt.getPath(e.node))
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
                (te[(r + 24) >> 3] = BigInt(e.size)),
                (_()[(r + 32) >> 2] = 4096),
                (_()[(r + 36) >> 2] = e.blocks));
              var o = e.atime.getTime(),
                a = e.mtime.getTime(),
                i = e.ctime.getTime();
              return (
                (te[(r + 40) >> 3] = BigInt(Math.floor(o / 1e3))),
                (f()[(r + 48) >> 2] = (o % 1e3) * 1e3),
                (te[(r + 56) >> 3] = BigInt(Math.floor(a / 1e3))),
                (f()[(r + 64) >> 2] = (a % 1e3) * 1e3),
                (te[(r + 72) >> 3] = BigInt(Math.floor(i / 1e3))),
                (f()[(r + 80) >> 2] = (i % 1e3) * 1e3),
                (te[(r + 88) >> 3] = BigInt(e.ino)),
                0
              );
            },
            doMsync: function (t, n, r, o, a) {
              if (!Kt.isFile(n.node.mode)) throw new Kt.ErrnoError(43);
              if (o & 2) return 0;
              var e = c().slice(t, t + r);
              Kt.msync(n, e, a, r, o);
            },
            varargs: void 0,
            get: function () {
              (j(Xt.varargs != null), (Xt.varargs += 4));
              var e = _()[(Xt.varargs - 4) >> 2];
              return e;
            },
            getStr: function (t) {
              var e = Qt(t);
              return e;
            },
            getStreamFromFD: function (t) {
              var e = Kt.getStreamChecked(t);
              return e;
            },
          };
        function Yt(e) {
          if ($) return Ra(1, 1, e);
          ((z = e),
            _e() ||
              (nn.terminateAllThreads(), b.onExit && b.onExit(e), (G = !0)),
            k(e, new ft(e)));
        }
        var Jt = function (t, n) {
            if (((z = t), il(), $)) throw (j(!n), sn(t), "unwind");
            if (_e() && !n) {
              var e =
                "program exited (with status: " +
                t +
                "), but keepRuntimeAlive() is set (counter=" +
                pe +
                ") due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)";
              (S(e), B(e));
            }
            Yt(t);
          },
          Zt = Jt,
          en = function (t) {
            return (
              j(typeof t == "number"),
              (t >>>= 0),
              "0x" + t.toString(16).padStart(8, "0")
            );
          },
          tn = function (t) {
            if (t instanceof ft || t == "unwind") return z;
            (se(),
              t instanceof WebAssembly.RuntimeError &&
                Xi() <= 0 &&
                B(
                  "Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 1048576)",
                ),
              k(1, t));
          },
          nn = {
            unusedWorkers: [],
            runningWorkers: [],
            tlsInitFunctions: [],
            pthreads: {},
            nextWorkerID: 1,
            debugInit: function () {
              function e() {
                var e = 0;
                return (
                  me && typeof bi != "undefined" && (e = bi()),
                  "w:" + (b.workerID || 0) + ",t:" + en(e) + ": "
                );
              }
              var t = Ge;
              Ge = function (r) {
                return t(e() + r);
              };
            },
            init: function () {
              (nn.debugInit(), $ ? nn.initWorker() : nn.initMainThread());
            },
            initMainThread: function () {
              var e =
                typeof b.pthreadPoolSizeOverride == "number"
                  ? b.pthreadPoolSizeOverride
                  : 20;
              for (
                o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                  o("WAWebVoipQplHelpers").VoipInitQplPoint
                    .WORKER_POOL_ALLOC_START,
                );
                e--;
              )
                nn.allocateUnusedWorker();
              ye(function () {
                ke("loading-workers");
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
                          for (var s of nn.unusedWorkers)
                            s.loaded ? i.push(s) : l.push(s);
                          for (var s of l)
                            try {
                              gt(s);
                            } catch (e) {
                              B(
                                "voip: ThreadPoolManager: failed to terminate timed-out pthread worker " +
                                  s.workerID +
                                  ": " +
                                  e,
                              );
                            }
                          ((n = l.length),
                            (nn.unusedWorkers = i),
                            B(
                              "voip: ThreadPoolManager: pthread worker prewarm timed out after " +
                                e +
                                "ms; continuing with " +
                                i.length +
                                " ready workers",
                            ));
                        }
                      } finally {
                        (Ie("loading-workers"),
                          o("WAWebVoipQplHelpers").voipInitQplAddPoint(
                            o("WAWebVoipQplHelpers").VoipInitQplPoint
                              .WORKER_POOL_ALLOC_END,
                            {
                              bool: { worker_pool_alloc_timed_out: a },
                              int: {
                                worker_pool_ready_count:
                                  nn.unusedWorkers.length,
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
                nn.loadWasmModuleToAllWorkers(function () {
                  return n(!1);
                });
              });
            },
            initWorker: function () {
              q = !1;
            },
            setExitStatus: function (t) {
              z = t;
            },
            terminateAllThreads__deps: ["$terminateWorker"],
            terminateAllThreads: function () {
              j(
                !$,
                "Internal Error! terminateAllThreads() can only ever be called from main application thread!",
              );
              for (var e of nn.runningWorkers) gt(e);
              for (var e of nn.unusedWorkers) gt(e);
              ((nn.unusedWorkers = []),
                (nn.runningWorkers = []),
                (nn.pthreads = []));
            },
            returnWorkerToPool: function (t) {
              var e = t.pthread_ptr;
              (delete nn.pthreads[e],
                nn.unusedWorkers.push(t),
                nn.runningWorkers.splice(nn.runningWorkers.indexOf(t), 1),
                (t.pthread_ptr = 0),
                Wi(e));
            },
            receiveObjectTransfer: function (t) {},
            threadInitTLS: function () {
              nn.tlsInitFunctions.forEach(function (e) {
                return e();
              });
            },
            loadWasmModuleToWorker: function (o) {
              return new (s || (s = n("Promise")))(function (n) {
                (o.addMessageListener("cmd", function (e) {
                  var t = e,
                    r = t.cmd;
                  if (t.targetThread && t.targetThread != bi()) {
                    var a = nn.pthreads[t.targetThread];
                    a
                      ? a.postMessage(
                          babelHelpers.extends({}, t, { type: "cmd" }),
                          t.transferList,
                        )
                      : B(
                          'Internal error! Worker sent a message "' +
                            r +
                            '" to target pthread ' +
                            t.targetThread +
                            ", but that thread no longer exists!",
                        );
                    return;
                  }
                  if (r === "checkMailbox") Fo();
                  else if (r === "spawnThread") vt(t);
                  else if (r === "cleanupThread") Ct(t.thread);
                  else if (r === "killThread") ht(t.thread);
                  else if (r === "cancelThread") yt(t.thread);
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
                    if (rl && typeof b.onPthreadGlueFailure == "function")
                      b.onPthreadGlueFailure(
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
                        Te(i);
                      } catch (e) {}
                  } else
                    r === "wasmGlueBuildSkewObserved"
                      ? typeof b.onWasmGlueBuildSkewObserved == "function" &&
                        b.onWasmGlueBuildSkewObserved(t)
                      : r === "loaded"
                        ? ((o.loaded = !0), n(o))
                        : r === "alert"
                          ? alert("Thread " + t.threadId + ": " + t.text)
                          : t.target === "setimmediate"
                            ? o.postMessage(
                                babelHelpers.extends({}, t, { type: "cmd" }),
                              )
                            : r === "callHandler"
                              ? b[t.handler].apply(b, t.args)
                              : r && B("worker sent an unknown command " + r);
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
                          "Pthread " + en(o.pthread_ptr) + " sent an error!"),
                      B(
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
                  j(
                    U instanceof WebAssembly.Memory,
                    "WebAssembly memory should have been loaded by now!",
                  ),
                  j(
                    H instanceof WebAssembly.Module,
                    "WebAssembly Module should have been loaded by now!",
                  ));
                var r = [],
                  a = ["onExit", "onAbort", "print", "printErr"];
                for (var l of a)
                  Object.prototype.hasOwnProperty.call(b, l) && r.push(l);
                ((o.workerID = nn.nextWorkerID++),
                  o.postMessage({
                    cmd: "load",
                    handlers: r,
                    urlOrBlob: b.mainScriptUrlOrBlob || t,
                    wasmMemory: U,
                    wasmModule: H,
                    workerID: o.workerID,
                    wasmVariant: "prod-nonlab",
                    expectedBuildSha: u,
                    pinnedWorkerGlueUrl:
                      b.pinWorkerGlue === !0 && typeof p == "string" ? p : null,
                    type: "cmd",
                  }));
              });
            },
            loadWasmModuleToAllWorkers: function (t) {
              if ($) return t();
              var e = (s || (s = n("Promise"))).all(
                nn.unusedWorkers.map(nn.loadWasmModuleToWorker),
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
                nn.unusedWorkers.push(e));
            },
            getNewWorker: function () {
              return (
                nn.unusedWorkers.length == 0 &&
                  (B(
                    "Tried to spawn a new thread, but the thread pool is exhausted.\nThis might result in a deadlock unless some threads eventually exit or the code explicitly breaks out to the event loop.\nIf you want to increase the pool size, use setting `-sPTHREAD_POOL_SIZE=...`.\nIf you want to throw an explicit error instead of the risk of deadlocking in those cases, use setting `-sPTHREAD_POOL_SIZE_STRICT=2`.",
                  ),
                  nn.allocateUnusedWorker(),
                  nn.loadWasmModuleToWorker(nn.unusedWorkers[0])),
                nn.unusedWorkers.pop()
              );
            },
          };
        b.PThread = nn;
        var rn = function (t) {
          for (; t.length > 0; ) t.shift()(b);
        };
        function on() {
          return V.__cpp_exception;
        }
        function an(e) {
          var t = e.getArg(on(), 0);
          return Yi(t);
        }
        function ln() {
          var e = bi(),
            t = _()[(e + 52) >> 2],
            n = _()[(e + 56) >> 2],
            r = t - n;
          (j(t != 0),
            j(r != 0),
            j(t > r, "stackHigh must be higher then stackLow"),
            Gi(t, r),
            Ki(t),
            le());
        }
        b.establishStackSpace = ln;
        function sn(e) {
          if ($) return Ra(2, 0, e);
          Zt(e);
        }
        var un = function (t) {
            var e = ji(),
              n = t();
            return (Ki(e), n);
          },
          cn = function (t) {
            return un(function () {
              var e = Qi(4),
                n = Qi(4);
              Ji(t, e, n);
              var r = f()[e >> 2],
                o = f()[n >> 2],
                a = Qt(r);
              gi(r);
              var i;
              return (o && ((i = Qt(o)), gi(o)), [a, i]);
            });
          };
        function dn(e) {
          var t = an(e);
          return cn(t);
        }
        b.getExceptionMessage = dn;
        var mn = [],
          pn = function (t) {
            var e = mn[t];
            return (
              e ||
                (t >= mn.length && (mn.length = t + 1),
                (mn[t] = e = ie.get(t))),
              j(
                ie.get(t) == e,
                "JavaScript-side Wasm function table mirror is out of date!",
              ),
              e
            );
          };
        function _n(e, t) {
          var n = pn(e)(t);
          se();
          function r(e) {
            _e() ? nn.setExitStatus(e) : qi(e);
          }
          r(n);
        }
        b.invokeEntryPoint = _n;
        function fn(e) {
          nn.tlsInitFunctions.push(e);
        }
        var gn = function (t) {
            (gn.shown || (gn.shown = {}),
              gn.shown[t] || ((gn.shown[t] = 1), B(t)));
          },
          hn = function (t, n, r, o) {
            Te(
              "Assertion failed: " +
                Qt(t) +
                ", at: " +
                [
                  n ? Qt(n) : "unknown filename",
                  r,
                  o ? Qt(o) : "unknown function",
                ],
            );
          };
        function yn(e) {
          (Pi(e, !T, 1, !I, 1048576, !1), nn.threadInitTLS());
        }
        function Cn(e) {
          $
            ? postMessage({ cmd: "cleanupThread", thread: e, type: "cmd" })
            : Ct(e);
        }
        function bn(e, t, n, r) {
          return $ ? Ra(3, 1, e, t, n, r) : vn(e, t, n, r);
        }
        function vn(e, t, n, r) {
          if (typeof SharedArrayBuffer == "undefined")
            return (
              B(
                "Current environment does not support SharedArrayBuffer, pthreads are not available!",
              ),
              6
            );
          var o = [],
            a = 0;
          if ($ && (o.length === 0 || a)) return bn(e, t, n, r);
          var i = { startRoutine: n, pthread_ptr: e, arg: r, transferList: o };
          return $
            ? ((i.cmd = "spawnThread"),
              postMessage(babelHelpers.extends({}, i, { type: "cmd" }), o),
              0)
            : vt(i);
        }
        var Sn = function (t) {
          return ((_()[Ci() >> 2] = t), t);
        };
        function Rn(e, t, n) {
          if ($) return Ra(4, 1, e, t, n);
          Xt.varargs = n;
          try {
            var r = Xt.getStreamFromFD(e);
            switch (t) {
              case 0: {
                var o = Xt.get();
                if (o < 0) return -28;
                var a;
                return ((a = Kt.createStream(r, o)), a.fd);
              }
              case 1:
              case 2:
                return 0;
              case 3:
                return r.flags;
              case 4: {
                var o = Xt.get();
                return ((r.flags |= o), 0);
              }
              case 5: {
                var o = Xt.get(),
                  i = 0;
                return ((d()[(o + i) >> 1] = 2), 0);
              }
              case 6:
              case 7:
                return 0;
              case 16:
              case 8:
                return -28;
              case 9:
                return (Sn(28), -1);
              default:
                return -28;
            }
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Ln(e, t) {
          if ($) return Ra(5, 1, e, t);
          try {
            var n = Xt.getStreamFromFD(e);
            return Xt.doStat(Kt.stat, n.path, t);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        var En = 9007199254740992,
          kn = -9007199254740992;
        function In(e) {
          return e < kn || e > En ? NaN : Number(e);
        }
        function Tn(e, t) {
          if ($) return Ra(6, 1, e, t);
          t = In(t);
          try {
            return isNaN(t) ? 61 : (Kt.ftruncate(e, t), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        var Dn = function (t, n, r) {
          return (
            j(
              typeof r == "number",
              "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
            ),
            xt(t, c(), n, r)
          );
        };
        function xn(e, t) {
          if ($) return Ra(7, 1, e, t);
          try {
            if (t === 0) return -28;
            var n = Kt.cwd(),
              r = Dt(n) + 1;
            return t < r ? -68 : (Dn(n, e, t), r);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function $n(e, t, n) {
          if ($) return Ra(8, 1, e, t, n);
          try {
            var r = Xt.getStreamFromFD(e);
            r.getdents || (r.getdents = Kt.readdir(r.path));
            for (
              var o = 280, a = 0, i = Kt.llseek(r, 0, 1), s = Math.floor(i / o);
              s < r.getdents.length && a + o <= n;
            ) {
              var u,
                c,
                m = r.getdents[s];
              if (m === ".") ((u = r.node.id), (c = 4));
              else if (m === "..") {
                var p = Kt.lookupPath(r.path, { parent: !0 });
                ((u = p.node.id), (c = 4));
              } else {
                var _ = Kt.lookupNode(r.node, m);
                ((u = _.id),
                  (c = Kt.isChrdev(_.mode)
                    ? 2
                    : Kt.isDir(_.mode)
                      ? 4
                      : Kt.isLink(_.mode)
                        ? 10
                        : 8));
              }
              (j(u),
                (te[(t + a) >> 3] = BigInt(u)),
                (te[(t + a + 8) >> 3] = BigInt((s + 1) * o)),
                (d()[(t + a + 16) >> 1] = 280),
                (l()[(t + a + 18) >> 0] = c),
                Dn(m, t + a + 19, 256),
                (a += o),
                (s += 1));
            }
            return (Kt.llseek(r, s * o, 0), a);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Pn(e, t, n) {
          if ($) return Ra(9, 1, e, t, n);
          Xt.varargs = n;
          try {
            var r = Xt.getStreamFromFD(e);
            switch (t) {
              case 21509:
                return r.tty ? 0 : -59;
              case 21505: {
                if (!r.tty) return -59;
                if (r.tty.ops.ioctl_tcgets) {
                  var o = r.tty.ops.ioctl_tcgets(r),
                    a = Xt.get();
                  ((_()[a >> 2] = o.c_iflag || 0),
                    (_()[(a + 4) >> 2] = o.c_oflag || 0),
                    (_()[(a + 8) >> 2] = o.c_cflag || 0),
                    (_()[(a + 12) >> 2] = o.c_lflag || 0));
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
                    var a = Xt.get(),
                      s = _()[a >> 2],
                      u = _()[(a + 4) >> 2],
                      c = _()[(a + 8) >> 2],
                      m = _()[(a + 12) >> 2],
                      p = [],
                      i = 0;
                    i < 32;
                    i++
                  )
                    p.push(l()[(a + i + 17) >> 0]);
                  return r.tty.ops.ioctl_tcsets(r.tty, t, {
                    c_iflag: s,
                    c_oflag: u,
                    c_cflag: c,
                    c_lflag: m,
                    c_cc: p,
                  });
                }
                return 0;
              }
              case 21519: {
                if (!r.tty) return -59;
                var a = Xt.get();
                return ((_()[a >> 2] = 0), 0);
              }
              case 21520:
                return r.tty ? -28 : -59;
              case 21531: {
                var a = Xt.get();
                return Kt.ioctl(r, t, a);
              }
              case 21523: {
                if (!r.tty) return -59;
                if (r.tty.ops.ioctl_tiocgwinsz) {
                  var f = r.tty.ops.ioctl_tiocgwinsz(r.tty),
                    a = Xt.get();
                  ((d()[a >> 1] = f[0]), (d()[(a + 2) >> 1] = f[1]));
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
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Nn(e, t) {
          if ($) return Ra(10, 1, e, t);
          try {
            return ((e = Xt.getStr(e)), Xt.doStat(Kt.lstat, e, t));
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Mn(e, t, n) {
          if ($) return Ra(11, 1, e, t, n);
          try {
            return (
              (t = Xt.getStr(t)),
              (t = Xt.calculateAt(e, t)),
              (t = St.normalize(t)),
              t[t.length - 1] === "/" && (t = t.substr(0, t.length - 1)),
              Kt.mkdir(t, n, 0),
              0
            );
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function wn(e, t, n, r) {
          if ($) return Ra(12, 1, e, t, n, r);
          try {
            t = Xt.getStr(t);
            var o = r & 256,
              a = r & 4096;
            return (
              (r = r & -6401),
              j(!r, "unknown flags in __syscall_newfstatat: " + r),
              (t = Xt.calculateAt(e, t, a)),
              Xt.doStat(o ? Kt.lstat : Kt.stat, t, n)
            );
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function An(e, t, n, r) {
          if ($) return Ra(13, 1, e, t, n, r);
          Xt.varargs = r;
          try {
            ((t = Xt.getStr(t)), (t = Xt.calculateAt(e, t)));
            var o = r ? Xt.get() : 0;
            return Kt.open(t, n, o).fd;
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Fn(e) {
          if ($) return Ra(14, 1, e);
          try {
            return ((e = Xt.getStr(e)), Kt.rmdir(e), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function On(e, t) {
          if ($) return Ra(15, 1, e, t);
          try {
            return ((e = Xt.getStr(e)), Xt.doStat(Kt.stat, e, t));
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Bn(e, t, n) {
          if ($) return Ra(16, 1, e, t, n);
          try {
            return (
              (t = Xt.getStr(t)),
              (t = Xt.calculateAt(e, t)),
              n === 0
                ? Kt.unlink(t)
                : n === 512
                  ? Kt.rmdir(t)
                  : Te("Invalid flags passed to unlinkat"),
              0
            );
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Wn(e) {
          var t = new WebAssembly.Exception(on(), [e], { traceStack: !0 });
          if (((t.message = dn(t)), t.stack)) {
            var n = t.stack.split("\n");
            (n.splice(1, 1), (t.stack = n.join("\n")));
          }
          throw t;
        }
        function qn(e) {
          if (e === null) return "null";
          var t = typeof e;
          return t === "object" || t === "array" || t === "function"
            ? e.toString()
            : "" + e;
        }
        function Un() {
          for (var e = new Array(256), t = 0; t < 256; ++t)
            e[t] = String.fromCharCode(t);
          Vn = e;
        }
        var Vn = void 0;
        function Hn(e) {
          for (var t = "", n = e; c()[n]; ) t += Vn[c()[n++]];
          return t;
        }
        var Gn = {},
          zn = {},
          jn = {},
          Kn = void 0;
        function Qn(e) {
          throw new Kn(e);
        }
        var Xn = void 0;
        function Yn(e) {
          throw new Xn(e);
        }
        function Jn(e, t, n) {
          e.forEach(function (e) {
            jn[e] = t;
          });
          function r(t) {
            var r = n(t);
            r.length !== e.length && Yn("Mismatched type converter count");
            for (var o = 0; o < e.length; ++o) er(e[o], r[o]);
          }
          var o = new Array(t.length),
            a = [],
            i = 0;
          (t.forEach(function (e, t) {
            Object.prototype.hasOwnProperty.call(zn, e)
              ? (o[t] = zn[e])
              : (a.push(e),
                Object.prototype.hasOwnProperty.call(Gn, e) || (Gn[e] = []),
                Gn[e].push(function () {
                  ((o[t] = zn[e]), ++i, i === a.length && r(o));
                }));
          }),
            a.length === 0 && r(o));
        }
        function Zn(e, t, n) {
          n === void 0 && (n = {});
          var r = t.name;
          if (
            (e ||
              Qn(
                'type "' + r + '" must have a positive integer typeid pointer',
              ),
            Object.prototype.hasOwnProperty.call(zn, e))
          ) {
            if (n.ignoreDuplicateRegistrations) return;
            Qn("Cannot register type '" + r + "' twice");
          }
          if (
            ((zn[e] = t),
            delete jn[e],
            Object.prototype.hasOwnProperty.call(Gn, e))
          ) {
            var o = Gn[e];
            (delete Gn[e],
              o.forEach(function (e) {
                return e();
              }));
          }
        }
        function er(e, t, n) {
          if ((n === void 0 && (n = {}), !("argPackAdvance" in t)))
            throw new TypeError(
              "registerType registeredInstance requires argPackAdvance",
            );
          return Zn(e, t, n);
        }
        function tr(e, t, n) {
          switch (t) {
            case 0:
              return n
                ? function (t) {
                    return l()[t];
                  }
                : function (t) {
                    return c()[t];
                  };
            case 1:
              return n
                ? function (t) {
                    return d()[t >> 1];
                  }
                : function (t) {
                    return m()[t >> 1];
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
                    return te[t >> 3];
                  }
                : function (t) {
                    return ne[t >> 3];
                  };
            default:
              throw new TypeError("Unknown integer type: " + e);
          }
        }
        function nr(e, t, n, r, o) {
          t = Hn(t);
          var a = rr(n),
            i = t.indexOf("u") != -1;
          (i && (o = (BigInt(1) << BigInt(64)) - BigInt(1)),
            er(e, {
              name: t,
              fromWireType: function (t) {
                return t;
              },
              toWireType: function (n, a) {
                if (typeof a != "bigint" && typeof a != "number")
                  throw new TypeError(
                    'Cannot convert "' + qn(a) + '" to ' + this.name,
                  );
                if (a < r || a > o)
                  throw new TypeError(
                    'Passing a number "' +
                      qn(a) +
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
              readValueFromPointer: tr(t, a, !i),
              destructorFunction: null,
            }));
        }
        function rr(e) {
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
        function or(e, t, n, r, o) {
          var a = rr(n);
          ((t = Hn(t)),
            er(e, {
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
                else if (n === 2) e = d();
                else if (n === 4) e = _();
                else throw new TypeError("Unknown boolean type size: " + t);
                return this.fromWireType(e[r >> a]);
              },
              destructorFunction: null,
              jsType: "boolean",
            }));
        }
        function ar(e) {
          if (!(this instanceof Pr) || !(e instanceof Pr)) return !1;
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
        function ir(e) {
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
        function lr(e) {
          function t(e) {
            return e.$$.ptrType.registeredClass.name;
          }
          Qn(t(e) + " instance already deleted");
        }
        var sr = !1;
        function ur(e) {}
        function cr(e) {
          e.smartPtr
            ? e.smartPtrType.rawDestructor(e.smartPtr)
            : e.ptrType.registeredClass.rawDestructor(e.ptr);
        }
        function dr(e) {
          e.count.value -= 1;
          var t = e.count.value === 0;
          t && cr(e);
        }
        function mr(e, t, n) {
          if (t === n) return e;
          if (n.baseClass === void 0) return null;
          var r = mr(e, t, n.baseClass);
          return r === null ? null : n.downcast(r);
        }
        var pr = {};
        function _r() {
          return Object.keys(vr).length;
        }
        function fr() {
          var e = [];
          for (var t in vr)
            Object.prototype.hasOwnProperty.call(vr, t) && e.push(vr[t]);
          return e;
        }
        var gr = [];
        function hr() {
          for (; gr.length; ) {
            var e = gr.pop();
            ((e.$$.deleteScheduled = !1), e.delete());
          }
        }
        var yr = void 0;
        function Cr(e) {
          ((yr = e), gr.length && yr && yr(hr));
        }
        function br() {
          ((b.getInheritedInstanceCount = _r),
            (b.getLiveInheritedInstances = fr),
            (b.flushPendingDeletes = hr),
            (b.setDelayFunction = Cr));
        }
        var vr = {};
        function Sr(e, t) {
          for (t === void 0 && Qn("ptr should not be undefined"); e.baseClass; )
            ((t = e.upcast(t)), (e = e.baseClass));
          return t;
        }
        function Rr(e, t) {
          return ((t = Sr(e, t)), vr[t]);
        }
        function Lr(e, t) {
          (!t.ptrType || !t.ptr) &&
            Yn("makeClassHandle requires ptr and ptrType");
          var n = !!t.smartPtrType,
            r = !!t.smartPtr;
          return (
            n !== r && Yn("Both smartPtrType and smartPtr must be specified"),
            (t.count = { value: 1 }),
            kr(Object.create(e, { $$: { value: t } }))
          );
        }
        function Er(e) {
          var t = this.getPointee(e);
          if (!t) return (this.destructor(e), null);
          var n = Rr(this.registeredClass, t);
          if (n !== void 0) {
            if (n.$$.count.value === 0)
              return ((n.$$.ptr = t), (n.$$.smartPtr = e), n.clone());
            var r = n.clone();
            return (this.destructor(e), r);
          }
          function o() {
            return this.isSmartPointer
              ? Lr(this.registeredClass.instancePrototype, {
                  ptrType: this.pointeeType,
                  ptr: t,
                  smartPtrType: this,
                  smartPtr: e,
                })
              : Lr(this.registeredClass.instancePrototype, {
                  ptrType: this,
                  ptr: e,
                });
          }
          var a = this.registeredClass.getActualType(t),
            i = pr[a];
          if (!i) return o.call(this);
          var l;
          this.isConst ? (l = i.constPointerType) : (l = i.pointerType);
          var s = mr(t, this.registeredClass, l.registeredClass);
          return s === null
            ? o.call(this)
            : this.isSmartPointer
              ? Lr(l.registeredClass.instancePrototype, {
                  ptrType: l,
                  ptr: s,
                  smartPtrType: this,
                  smartPtr: e,
                })
              : Lr(l.registeredClass.instancePrototype, { ptrType: l, ptr: s });
        }
        var kr = function (t) {
          return typeof FinalizationRegistry == "undefined"
            ? ((kr = function (t) {
                return t;
              }),
              t)
            : ((sr = new FinalizationRegistry(function (e) {
                (e.leakWarning.stack.replace(/^Error: /, ""), dr(e.$$));
              })),
              (kr = function (t) {
                var e = t.$$,
                  n = !!e.smartPtr;
                if (n) {
                  var r = { $$: e },
                    o = e.ptrType.registeredClass;
                  ((r.leakWarning = new Error(
                    "Embind found a leaked C++ instance " +
                      o.name +
                      " <" +
                      en(e.ptr) +
                      ">.\nWe'll free it automatically in this case, but this functionality is not reliable across various environments.\nMake sure to invoke .delete() manually once you're done with the instance instead.\nOriginally allocated",
                  )),
                    "captureStackTrace" in Error &&
                      Error.captureStackTrace(r.leakWarning, Er),
                    sr.register(t, r, t));
                }
                return t;
              }),
              (ur = function (t) {
                return sr.unregister(t);
              }),
              kr(t));
        };
        function Ir() {
          if ((this.$$.ptr || lr(this), this.$$.preservePointerOnDelete))
            return ((this.$$.count.value += 1), this);
          var e = kr(
            Object.create(Object.getPrototypeOf(this), {
              $$: { value: ir(this.$$) },
            }),
          );
          return ((e.$$.count.value += 1), (e.$$.deleteScheduled = !1), e);
        }
        function Tr() {
          (this.$$.ptr || lr(this),
            this.$$.deleteScheduled &&
              !this.$$.preservePointerOnDelete &&
              Qn("Object already scheduled for deletion"),
            ur(this),
            dr(this.$$),
            this.$$.preservePointerOnDelete ||
              ((this.$$.smartPtr = void 0), (this.$$.ptr = void 0)));
        }
        function Dr() {
          return !this.$$.ptr;
        }
        function xr() {
          return (
            this.$$.ptr || lr(this),
            this.$$.deleteScheduled &&
              !this.$$.preservePointerOnDelete &&
              Qn("Object already scheduled for deletion"),
            gr.push(this),
            gr.length === 1 && yr && yr(hr),
            (this.$$.deleteScheduled = !0),
            this
          );
        }
        function $r() {
          ((Pr.prototype.isAliasOf = ar),
            (Pr.prototype.clone = Ir),
            (Pr.prototype.delete = Tr),
            (Pr.prototype.isDeleted = Dr),
            (Pr.prototype.deleteLater = xr));
        }
        function Pr() {}
        var Nr = 48,
          Mr = 57;
        function wr(e) {
          if (e === void 0) return "_unknown";
          e = e.replace(/[^a-zA-Z0-9_]/g, "$");
          var t = e.charCodeAt(0);
          return t >= Nr && t <= Mr ? "_" + e : e;
        }
        function Ar(e, t) {
          var n;
          return (
            (e = wr(e)),
            ((n = {}),
            (n[e] = function () {
              return t.apply(this, arguments);
            }),
            n)[e]
          );
        }
        function Fr(e, t, n) {
          if (e[t].overloadTable === void 0) {
            var r = e[t];
            ((e[t] = function () {
              return (
                Object.prototype.hasOwnProperty.call(
                  e[t].overloadTable,
                  arguments.length,
                ) ||
                  Qn(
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
        function Or(e, t, n) {
          Object.prototype.hasOwnProperty.call(b, e)
            ? ((n === void 0 ||
                (b[e].overloadTable !== void 0 &&
                  b[e].overloadTable[n] !== void 0)) &&
                Qn("Cannot register public name '" + e + "' twice"),
              Fr(b, e, e),
              Object.prototype.hasOwnProperty.call(b, n) &&
                Qn(
                  "Cannot register multiple overloads of a function with the same number of arguments (" +
                    n +
                    ")!",
                ),
              (b[e].overloadTable[n] = t))
            : ((b[e] = t), n !== void 0 && (b[e].numArguments = n));
        }
        function Br(e, t, n, r, o, a, i, l) {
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
        function Wr(e, t, n) {
          for (; t !== n; )
            (t.upcast ||
              Qn(
                "Expected null or instance of " +
                  n.name +
                  ", got an instance of " +
                  t.name,
              ),
              (e = t.upcast(e)),
              (t = t.baseClass));
          return e;
        }
        function qr(e, t) {
          if (t === null)
            return (
              this.isReference && Qn("null is not a valid " + this.name),
              0
            );
          (t.$$ || Qn('Cannot pass "' + qn(t) + '" as a ' + this.name),
            t.$$.ptr ||
              Qn(
                "Cannot pass deleted object as a pointer of type " + this.name,
              ));
          var n = t.$$.ptrType.registeredClass,
            r = Wr(t.$$.ptr, n, this.registeredClass);
          return r;
        }
        function Ur(e, t) {
          var n;
          if (t === null)
            return (
              this.isReference && Qn("null is not a valid " + this.name),
              this.isSmartPointer
                ? ((n = this.rawConstructor()),
                  e !== null && e.push(this.rawDestructor, n),
                  n)
                : 0
            );
          (t.$$ || Qn('Cannot pass "' + qn(t) + '" as a ' + this.name),
            t.$$.ptr ||
              Qn(
                "Cannot pass deleted object as a pointer of type " + this.name,
              ),
            !this.isConst &&
              t.$$.ptrType.isConst &&
              Qn(
                "Cannot convert argument of type " +
                  (t.$$.smartPtrType
                    ? t.$$.smartPtrType.name
                    : t.$$.ptrType.name) +
                  " to parameter type " +
                  this.name,
              ));
          var r = t.$$.ptrType.registeredClass;
          if (
            ((n = Wr(t.$$.ptr, r, this.registeredClass)), this.isSmartPointer)
          )
            switch (
              (t.$$.smartPtr === void 0 &&
                Qn("Passing raw pointer to smart pointer is illegal"),
              this.sharingPolicy)
            ) {
              case 0:
                t.$$.smartPtrType === this
                  ? (n = t.$$.smartPtr)
                  : Qn(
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
                    fo.toHandle(function () {
                      o.delete();
                    }),
                  )),
                    e !== null && e.push(this.rawDestructor, n));
                }
                break;
              default:
                Qn("Unsupporting sharing policy");
            }
          return n;
        }
        function Vr(e, t) {
          if (t === null)
            return (
              this.isReference && Qn("null is not a valid " + this.name),
              0
            );
          (t.$$ || Qn('Cannot pass "' + qn(t) + '" as a ' + this.name),
            t.$$.ptr ||
              Qn(
                "Cannot pass deleted object as a pointer of type " + this.name,
              ),
            t.$$.ptrType.isConst &&
              Qn(
                "Cannot convert argument of type " +
                  t.$$.ptrType.name +
                  " to parameter type " +
                  this.name,
              ));
          var n = t.$$.ptrType.registeredClass,
            r = Wr(t.$$.ptr, n, this.registeredClass);
          return r;
        }
        function Hr(e) {
          return this.fromWireType(_()[e >> 2]);
        }
        function Gr(e) {
          return (this.rawGetPointee && (e = this.rawGetPointee(e)), e);
        }
        function zr(e) {
          this.rawDestructor && this.rawDestructor(e);
        }
        function jr(e) {
          e !== null && e.delete();
        }
        function Kr() {
          ((Qr.prototype.getPointee = Gr),
            (Qr.prototype.destructor = zr),
            (Qr.prototype.argPackAdvance = 8),
            (Qr.prototype.readValueFromPointer = Hr),
            (Qr.prototype.deleteObject = jr),
            (Qr.prototype.fromWireType = Er));
        }
        function Qr(e, t, n, r, o, a, i, l, s, u, c) {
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
                ? ((this.toWireType = qr), (this.destructorFunction = null))
                : ((this.toWireType = Vr), (this.destructorFunction = null))
              : (this.toWireType = Ur));
        }
        function Xr(e, t, n) {
          (Object.prototype.hasOwnProperty.call(b, e) ||
            Yn("Replacing nonexistant public symbol"),
            b[e].overloadTable !== void 0 && n !== void 0
              ? (b[e].overloadTable[n] = t)
              : ((b[e] = t), (b[e].argCount = n)));
        }
        function Yr(e, t) {
          e = Hn(e);
          function n() {
            return pn(t);
          }
          var r = n();
          return (
            typeof r != "function" &&
              Qn("unknown function pointer with signature " + e + ": " + t),
            r
          );
        }
        function Jr(e, t) {
          var n = Ar(t, function (e) {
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
        var Zr = void 0;
        function eo(e) {
          var t = xi(e),
            n = Hn(t);
          return (gi(t), n);
        }
        function to(e, t) {
          var n = [],
            r = {};
          function o(e) {
            if (!r[e] && !zn[e]) {
              if (jn[e]) {
                jn[e].forEach(o);
                return;
              }
              (n.push(e), (r[e] = !0));
            }
          }
          throw (t.forEach(o), new Zr(e + ": " + n.map(eo).join([", "])));
        }
        function no(e, t, n, r, o, a, i, l, s, u, c, d, m) {
          ((c = Hn(c)),
            (a = Yr(o, a)),
            l && (l = Yr(i, l)),
            u && (u = Yr(s, u)),
            (m = Yr(d, m)));
          var p = wr(c);
          (Or(p, function () {
            to("Cannot construct " + c + " due to unbound types", [r]);
          }),
            Jn([e, t, n], r ? [r] : [], function (t) {
              t = t[0];
              var n, o;
              r
                ? ((n = t.registeredClass), (o = n.instancePrototype))
                : (o = Pr.prototype);
              var i = Ar(p, function () {
                  if (Object.getPrototypeOf(this) !== s)
                    throw new Kn("Use 'new' to construct " + c);
                  if (d.constructor_body === void 0)
                    throw new Kn(c + " has no accessible constructor");
                  var e = d.constructor_body[arguments.length];
                  if (e === void 0)
                    throw new Kn(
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
              var d = new Br(c, i, s, m, n, a, l, u);
              d.baseClass &&
                (d.baseClass.__derivedClasses === void 0 &&
                  (d.baseClass.__derivedClasses = []),
                d.baseClass.__derivedClasses.push(d));
              var _ = new Qr(c, d, !0, !1, !1),
                f = new Qr(c + "*", d, !1, !1, !1),
                g = new Qr(c + " const*", d, !1, !0, !1);
              return (
                (pr[e] = { pointerType: f, constPointerType: g }),
                Xr(p, i),
                [_, f, g]
              );
            }));
        }
        function ro(e, t) {
          for (var n = [], r = 0; r < e; r++) n.push(f()[(t + r * 4) >> 2]);
          return n;
        }
        function oo(e) {
          for (; e.length; ) {
            var t = e.pop(),
              n = e.pop();
            n(t);
          }
        }
        function ao(e, t, n, r, o, a) {
          var i = t.length;
          (i < 2 &&
            Qn(
              "argTypes array size mismatch! Must at least get return value and 'this' types!",
            ),
            j(!a, "Async bindings are only supported with JSPI."));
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
              Qn(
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
              if (s) oo(_);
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
        function io(e, t, n, r, o, a) {
          j(t > 0);
          var i = ro(t, n);
          ((o = Yr(r, o)),
            Jn([], [e], function (e) {
              e = e[0];
              var n = "constructor " + e.name;
              if (
                (e.registeredClass.constructor_body === void 0 &&
                  (e.registeredClass.constructor_body = []),
                e.registeredClass.constructor_body[t - 1] !== void 0)
              )
                throw new Kn(
                  "Cannot register multiple constructors with identical number of parameters (" +
                    (t - 1) +
                    ") for class '" +
                    e.name +
                    "'! Overload resolution is currently only performed using the parameter count, not actual type info!",
                );
              return (
                (e.registeredClass.constructor_body[t - 1] = function () {
                  to("Cannot construct " + e.name + " due to unbound types", i);
                }),
                Jn([], i, function (r) {
                  return (
                    r.splice(1, 0, null),
                    (e.registeredClass.constructor_body[t - 1] = ao(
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
        function lo(e, t, n, r, o, a, i, l, s) {
          var u = ro(n, r);
          ((t = Hn(t)),
            (a = Yr(o, a)),
            Jn([], [e], function (e) {
              e = e[0];
              var r = e.name + "." + t;
              (t.startsWith("@@") && (t = Symbol[t.substring(2)]),
                l && e.registeredClass.pureVirtualFunctions.push(t));
              function o() {
                to("Cannot call " + r + " due to unbound types", u);
              }
              var c = e.registeredClass.instancePrototype,
                d = c[t];
              return (
                d === void 0 ||
                (d.overloadTable === void 0 &&
                  d.className !== e.name &&
                  d.argCount === n - 2)
                  ? ((o.argCount = n - 2), (o.className = e.name), (c[t] = o))
                  : (Fr(c, t, r), (c[t].overloadTable[n - 2] = o)),
                Jn([], u, function (o) {
                  var l = ao(r, o, e, a, i, s);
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
        function so() {
          Object.assign(uo.prototype, {
            get: function (t) {
              return (
                j(this.allocated[t] !== void 0, "invalid handle: " + t),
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
              (j(this.allocated[t] !== void 0),
                (this.allocated[t] = void 0),
                this.freelist.push(t));
            },
          });
        }
        function uo() {
          ((this.allocated = [void 0]), (this.freelist = []));
        }
        var co = new uo();
        function mo(e) {
          e >= co.reserved && --co.get(e).refcount === 0 && co.free(e);
        }
        function po() {
          for (var e = 0, t = co.reserved; t < co.allocated.length; ++t)
            co.allocated[t] !== void 0 && ++e;
          return e;
        }
        function _o() {
          (co.allocated.push(
            { value: void 0 },
            { value: null },
            { value: !0 },
            { value: !1 },
          ),
            (co.reserved = co.allocated.length),
            (b.count_emval_handles = po));
        }
        var fo = {
          toValue: function (t) {
            return (
              t || Qn("Cannot use deleted val. handle = " + t),
              co.get(t).value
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
                return co.allocate({ refcount: 1, value: t });
            }
          },
        };
        function go(e, t) {
          ((t = Hn(t)),
            er(e, {
              name: t,
              fromWireType: function (t) {
                var e = fo.toValue(t);
                return (mo(t), e);
              },
              toWireType: function (t, n) {
                return fo.toHandle(n);
              },
              argPackAdvance: 8,
              readValueFromPointer: Hr,
              destructorFunction: null,
            }));
        }
        function ho(e, t) {
          switch (t) {
            case 2:
              return function (e) {
                return this.fromWireType(y()[e >> 2]);
              };
            case 3:
              return function (e) {
                return this.fromWireType(C()[e >> 3]);
              };
            default:
              throw new TypeError("Unknown float type: " + e);
          }
        }
        function yo(e, t, n) {
          var r = rr(n);
          ((t = Hn(t)),
            er(e, {
              name: t,
              fromWireType: function (t) {
                return t;
              },
              toWireType: function (t, n) {
                if (typeof n != "number" && typeof n != "boolean")
                  throw new TypeError(
                    "Cannot convert " + qn(n) + " to " + this.name,
                  );
                return n;
              },
              argPackAdvance: 8,
              readValueFromPointer: ho(t, r),
              destructorFunction: null,
              jsType: "number",
            }));
        }
        function Co(e, t, n, r, o, a, i) {
          var l = ro(t, n);
          ((e = Hn(e)),
            (o = Yr(r, o)),
            Or(
              e,
              function () {
                to("Cannot call " + e + " due to unbound types", l);
              },
              t - 1,
            ),
            Jn([], l, function (n) {
              var r = [n[0], null].concat(n.slice(1));
              return (
                Xr(e, ao(e, r, null, o, a, i), t - 1),
                b.__WA_INVOKER_FUNCS == null &&
                  (b.__WA_INVOKER_FUNCS = new Map()),
                b.__WA_INVOKER_FUNCS.set(e, {
                  argTypes: n.slice(1),
                  returnType: n[0],
                }),
                []
              );
            }));
        }
        function bo(e, t, n, r, o) {
          ((t = Hn(t)), o === -1 && (o = 4294967295));
          var a = rr(n),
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
                throw new TypeError('Cannot convert "' + qn(n) + '" to ' + a);
              if (n < r || n > o)
                throw new TypeError(
                  'Passing a number "' +
                    qn(n) +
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
            er(e, {
              name: t,
              fromWireType: i,
              toWireType: c,
              argPackAdvance: 8,
              readValueFromPointer: tr(t, a, r !== 0),
              destructorFunction: null,
              jsType: "number",
            }));
        }
        function vo(e, t, n) {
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
          ((n = Hn(n)),
            er(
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
        function So(e, t) {
          t = Hn(t);
          var n = t === "std::string";
          er(e, {
            name: t,
            fromWireType: function (t) {
              var e = f()[t >> 2],
                r = t + 4,
                o;
              if (n)
                for (var a = r, i = 0; i <= e; ++i) {
                  var l = r + i;
                  if (i == e || c()[l] == 0) {
                    var s = l - a,
                      u = Qt(a, s);
                    (o === void 0 ? (o = u) : ((o += "\0"), (o += u)),
                      (a = l + 1));
                  }
                }
              else {
                for (var d = new Array(e), i = 0; i < e; ++i)
                  d[i] = String.fromCharCode(c()[r + i]);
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
                Qn("Cannot pass non-string to std::string"),
                n && o ? (e = Dt(r)) : (e = r.length));
              var a = hi(4 + e + 1),
                i = a + 4;
              if (((f()[a >> 2] = e), n && o)) Dn(r, i, e + 1);
              else if (o)
                for (var l = 0; l < e; ++l) {
                  var s = r.charCodeAt(l);
                  (s > 255 &&
                    (gi(i),
                    Qn(
                      "String has UTF-16 code units that do not fit in 8 bits",
                    )),
                    (c()[i + l] = s));
                }
              else for (var l = 0; l < e; ++l) c()[i + l] = r[l];
              return (t !== null && t.push(gi, a), a);
            },
            argPackAdvance: 8,
            readValueFromPointer: Hr,
            destructorFunction: function (t) {
              gi(t);
            },
            jsType: "string",
          });
        }
        var Ro =
            typeof TextDecoder != "undefined"
              ? new TextDecoder("utf-16le")
              : void 0,
          Lo = function (t, n) {
            j(
              t % 2 == 0,
              "Pointer passed to UTF16ToString must be aligned to two bytes!",
            );
            for (var e = t, r = e >> 1, o = r + n / 2; !(r >= o) && m()[r]; )
              ++r;
            if (((e = r << 1), e - t > 32 && Ro))
              return Ro.decode(c().slice(t, e));
            for (var a = "", i = 0; !(i >= n / 2); ++i) {
              var l = d()[(t + i * 2) >> 1];
              if (l == 0) break;
              a += String.fromCharCode(l);
            }
            return a;
          },
          Eo = function (t, n, r) {
            if (
              (j(
                n % 2 == 0,
                "Pointer passed to stringToUTF16 must be aligned to two bytes!",
              ),
              j(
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
              ((d()[n >> 1] = i), (n += 2));
            }
            return ((d()[n >> 1] = 0), n - e);
          },
          ko = function (t) {
            return t.length * 2;
          },
          Io = function (t, n) {
            j(
              t % 4 == 0,
              "Pointer passed to UTF32ToString must be aligned to four bytes!",
            );
            for (var e = 0, r = ""; !(e >= n / 4); ) {
              var o = _()[(t + e * 4) >> 2];
              if (o == 0) break;
              if ((++e, o >= 65536)) {
                var a = o - 65536;
                r += String.fromCharCode(55296 | (a >> 10), 56320 | (a & 1023));
              } else r += String.fromCharCode(o);
            }
            return r;
          },
          To = function (t, n, r) {
            if (
              (j(
                n % 4 == 0,
                "Pointer passed to stringToUTF32 must be aligned to four bytes!",
              ),
              j(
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
          Do = function (t) {
            for (var e = 0, n = 0; n < t.length; ++n) {
              var r = t.charCodeAt(n);
              (r >= 55296 && r <= 57343 && ++n, (e += 4));
            }
            return e;
          },
          xo = function (t, n, r) {
            r = Hn(r);
            var e, o, a, i, l;
            (n === 2
              ? ((e = Lo),
                (o = Eo),
                (i = ko),
                (a = function () {
                  return m();
                }),
                (l = 1))
              : n === 4 &&
                ((e = Io),
                (o = To),
                (i = Do),
                (a = function () {
                  return f();
                }),
                (l = 2)),
              er(t, {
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
                    Qn("Cannot pass non-string to C++ string type " + r);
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
                readValueFromPointer: Hr,
                destructorFunction: function (t) {
                  gi(t);
                },
              }));
          };
        function $o(e, t) {
          ((t = Hn(t)),
            er(e, {
              isVoid: !0,
              name: t,
              argPackAdvance: 0,
              fromWireType: function () {},
              toWireType: function (t, n) {},
              jsType: "void",
            }));
        }
        var Po = !0,
          No = function () {
            return Po;
          },
          Mo = function () {
            if (!_e())
              try {
                $ ? qi(z) : Zt(z);
              } catch (e) {
                tn(e);
              }
          },
          wo = function (t) {
            if (G) {
              B(
                "user callback triggered after runtime exited or application aborted.  Ignoring.",
              );
              return;
            }
            try {
              (t(), Mo());
            } catch (e) {
              tn(e);
            }
          };
        function Ao(e) {
          if (typeof Atomics.waitAsync == "function") {
            var t = Atomics.waitAsync(_(), e >> 2, e);
            (j(t.async), t.value.then(Fo));
            var n = e + 128;
            Atomics.store(_(), n >> 2, 1);
          }
        }
        b.__emscripten_thread_mailbox_await = Ao;
        var Fo = function () {
          var e = bi();
          e &&
            (Ao(e),
            wo(function () {
              return Ui();
            }));
        };
        b.checkMailbox = Fo;
        var Oo = function (t, n, r) {
          if (t == n)
            setTimeout(function () {
              return Fo();
            });
          else if ($)
            postMessage({ targetThread: t, cmd: "checkMailbox", type: "cmd" });
          else {
            var e = nn.pthreads[t];
            if (!e) {
              B(
                "Cannot send message to thread with ID " +
                  t +
                  ", unknown thread ID!",
              );
              return;
            }
            e.postMessage({ cmd: "checkMailbox", type: "cmd" });
          }
        };
        function Bo(e, t, n) {
          return (
            B(
              "emscripten_set_offscreencanvas_size: Build with -sOFFSCREENCANVAS_SUPPORT=1 to enable transferring canvases to pthreads.",
            ),
            -1
          );
        }
        function Wo(e) {}
        function qo(e) {
          e > 4 && (co.get(e).refcount += 1);
        }
        function Uo(e, t) {
          var n = zn[e];
          return (n === void 0 && Qn(t + " has unknown type " + eo(e)), n);
        }
        function Vo(e, t) {
          e = Uo(e, "_emval_take_value");
          var n = e.readValueFromPointer(t);
          return fo.toHandle(n);
        }
        function Ho(e, t) {
          ((e = In(e)), (t = In(t)));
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
        var Go = function (t) {
            return t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0);
          },
          zo = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335],
          jo = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
          Ko = function (t) {
            var e = Go(t.getFullYear()),
              n = e ? zo : jo,
              r = n[t.getMonth()] + t.getDate() - 1;
            return r;
          };
        function Qo(e, t) {
          ((e = In(e)), (t = In(t)));
          var n = new Date(e * 1e3);
          ((_()[t >> 2] = n.getSeconds()),
            (_()[(t + 4) >> 2] = n.getMinutes()),
            (_()[(t + 8) >> 2] = n.getHours()),
            (_()[(t + 12) >> 2] = n.getDate()),
            (_()[(t + 16) >> 2] = n.getMonth()),
            (_()[(t + 20) >> 2] = n.getFullYear() - 1900),
            (_()[(t + 24) >> 2] = n.getDay()));
          var r = Ko(n) | 0;
          ((_()[(t + 28) >> 2] = r),
            (_()[(t + 36) >> 2] = -(n.getTimezoneOffset() * 60)));
          var o = new Date(n.getFullYear(), 0, 1),
            a = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(),
            i = o.getTimezoneOffset(),
            l = (a != i && n.getTimezoneOffset() == Math.min(i, a)) | 0;
          _()[(t + 32) >> 2] = l;
        }
        var Xo = function (t) {
          t = In(t);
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
            var c = Ko(e) | 0;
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
        function Yo(e, t, n, r, o, a, i) {
          if ($) return Ra(17, 1, e, t, n, r, o, a, i);
          ((e = In(e)), (o = In(o)), (a = In(a)), (i = In(i)));
          try {
            if (isNaN(o)) return 61;
            var l = Xt.getStreamFromFD(r),
              s = Kt.mmap(l, e, o, t, n),
              u = s.ptr;
            return ((_()[a >> 2] = s.allocated), (f()[i >> 2] = u), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Jo(e, t, n, r, o, a) {
          if ($) return Ra(18, 1, e, t, n, r, o, a);
          ((e = In(e)), (t = In(t)), (a = In(a)));
          try {
            return isNaN(a)
              ? 61
              : (Xt.doMsync(e, Xt.getStreamFromFD(o), t, r, a), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Zo(e, t, n, r, o, a) {
          if ($) return Ra(19, 1, e, t, n, r, o, a);
          ((e = In(e)), (t = In(t)), (a = In(a)));
          try {
            if (isNaN(a)) return 61;
            var i = Xt.getStreamFromFD(o);
            (n & 2 && Xt.doMsync(e, i, t, r, a), Kt.munmap(i));
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        var ea = function (t) {
            var e = Dt(t) + 1,
              n = hi(e);
            return (n && Dn(t, n, e), n);
          },
          ta = function (t, n, r) {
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
              m = ea(c),
              p = ea(d);
            l < i
              ? ((f()[r >> 2] = m), (f()[(r + 4) >> 2] = p))
              : ((f()[r >> 2] = p), (f()[(r + 4) >> 2] = m));
          },
          na = function () {
            Te("native code called abort()");
          },
          ra = [],
          oa = function (t, n) {
            (j(Array.isArray(ra)), j(n % 16 == 0), (ra.length = 0));
            var e;
            for (n >>= 2; (e = c()[t++]); ) {
              var r = String.fromCharCode(e),
                o = ["d", "f", "i"];
              (o.push("j"),
                j(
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
                ra.push(e == 105 ? _()[n] : (e == 106 ? te : C())[n++ >> 1]),
                ++n);
            }
            return ra;
          },
          aa = function (t, n, r) {
            var e = oa(n, r);
            return (
              Object.prototype.hasOwnProperty.call(ze, t) ||
                Te("No EM_ASM constant found at address " + t),
              ze[t].apply(null, e)
            );
          },
          ia = function (t, n, r) {
            return aa(t, n, r);
          },
          la = function (t, n, r) {
            return aa(t, n, r);
          },
          sa = function () {
            pe += 1;
          },
          ua = function () {
            (j(pe > 0), (pe -= 1));
          },
          ca = function (t, n) {
            return (
              sa(),
              setTimeout(function () {
                (ua(), wo(t));
              }, n)
            );
          };
        function da(e, t) {
          if (
            ((_a.mainLoop.timingMode = e),
            (_a.mainLoop.timingValue = t),
            !_a.mainLoop.func)
          )
            return (
              B(
                "emscripten_set_main_loop_timing: Cannot set timing mode for main loop since a main loop does not exist! Call emscripten_set_main_loop first to set one up.",
              ),
              1
            );
          if (
            (_a.mainLoop.running || (sa(), (_a.mainLoop.running = !0)), e == 0)
          )
            ((_a.mainLoop.scheduler = function () {
              var e = Math.max(0, _a.mainLoop.tickStartTime + t - ma()) | 0;
              setTimeout(_a.mainLoop.runner, e);
            }),
              (_a.mainLoop.method = "timeout"));
          else if (e == 1)
            ((_a.mainLoop.scheduler = function () {
              _a.requestAnimationFrame(_a.mainLoop.runner);
            }),
              (_a.mainLoop.method = "rAF"));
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
                    T
                      ? (b.setImmediates === void 0 && (b.setImmediates = []),
                        b.setImmediates.push(t),
                        postMessage({ target: r, type: "cmd" }))
                      : postMessage(
                          babelHelpers.extends({}, r, { type: "cmd" }),
                          "*",
                        ));
                }));
            }
            ((_a.mainLoop.scheduler = function () {
              setImmediate(_a.mainLoop.runner);
            }),
              (_a.mainLoop.method = "immediate"));
          }
          return 0;
        }
        var ma;
        ma = function () {
          return performance.timeOrigin + performance.now();
        };
        function pa(e, t, n, r, o) {
          (j(
            !_a.mainLoop.func,
            "emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters.",
          ),
            (_a.mainLoop.func = e),
            (_a.mainLoop.arg = r));
          var a = _a.mainLoop.currentlyRunningMainloop;
          function i() {
            return a < _a.mainLoop.currentlyRunningMainloop ? (ua(), !1) : !0;
          }
          if (
            ((_a.mainLoop.running = !1),
            (_a.mainLoop.runner = function () {
              if (!G) {
                if (_a.mainLoop.queue.length > 0) {
                  var t = Date.now(),
                    n = _a.mainLoop.queue.shift();
                  if ((n.func(n.arg), _a.mainLoop.remainingBlockers)) {
                    var r = _a.mainLoop.remainingBlockers,
                      o = r % 1 == 0 ? r - 1 : Math.floor(r);
                    n.counted
                      ? (_a.mainLoop.remainingBlockers = o)
                      : ((o = o + 0.5),
                        (_a.mainLoop.remainingBlockers = (8 * r + o) / 9));
                  }
                  if (
                    (O(
                      'main loop blocker "' +
                        n.name +
                        '" took ' +
                        (Date.now() - t) +
                        " ms",
                    ),
                    _a.mainLoop.updateStatus(),
                    !i())
                  )
                    return;
                  setTimeout(_a.mainLoop.runner, 0);
                  return;
                }
                if (i()) {
                  if (
                    ((_a.mainLoop.currentFrameNumber =
                      (_a.mainLoop.currentFrameNumber + 1) | 0),
                    _a.mainLoop.timingMode == 1 &&
                      _a.mainLoop.timingValue > 1 &&
                      _a.mainLoop.currentFrameNumber %
                        _a.mainLoop.timingValue !=
                        0)
                  ) {
                    _a.mainLoop.scheduler();
                    return;
                  } else
                    _a.mainLoop.timingMode == 0 &&
                      (_a.mainLoop.tickStartTime = ma());
                  (_a.mainLoop.method === "timeout" &&
                    b.ctx &&
                    (gn(
                      "Looks like you are rendering without using requestAnimationFrame for the main loop. You should use 0 for the frame rate in emscripten_set_main_loop in order to use requestAnimationFrame, as that can greatly improve your frame rates!",
                    ),
                    (_a.mainLoop.method = "")),
                    _a.mainLoop.runIter(e),
                    se(),
                    i() &&
                      (typeof SDL == "object" &&
                        SDL.audio &&
                        SDL.audio.queueNewAudioData &&
                        SDL.audio.queueNewAudioData(),
                      _a.mainLoop.scheduler()));
                }
              }
            }),
            o ||
              (t && t > 0 ? da(0, 1e3 / t) : da(1, 1), _a.mainLoop.scheduler()),
            n)
          )
            throw "unwind";
        }
        var _a = {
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
              ((_a.mainLoop.scheduler = null),
                _a.mainLoop.currentlyRunningMainloop++);
            },
            resume: function () {
              _a.mainLoop.currentlyRunningMainloop++;
              var e = _a.mainLoop.timingMode,
                t = _a.mainLoop.timingValue,
                n = _a.mainLoop.func;
              ((_a.mainLoop.func = null),
                pa(n, 0, !1, _a.mainLoop.arg, !0),
                da(e, t),
                _a.mainLoop.scheduler());
            },
            updateStatus: function () {
              if (b.setStatus) {
                var e = b.statusMessage || "Please wait...",
                  t = _a.mainLoop.remainingBlockers,
                  n = _a.mainLoop.expectedBlockers;
                t
                  ? t < n
                    ? b.setStatus(e + " (" + (n - t) + "/" + n + ")")
                    : b.setStatus(e)
                  : b.setStatus("");
              }
            },
            runIter: function (t) {
              if (!G) {
                if (b.preMainLoop) {
                  var e = b.preMainLoop();
                  if (e === !1) return;
                }
                (wo(t), b.postMainLoop && b.postMainLoop());
              }
            },
          },
          isFullscreen: !1,
          pointerLock: !1,
          moduleContextCreatedCallbacks: [],
          workers: [],
          init: function () {
            if (_a.initted) return;
            _a.initted = !0;
            var e = {};
            ((e.canHandle = function (t) {
              return !b.noImageDecoding && /\.(jpg|jpeg|png|bmp)$/i.test(t);
            }),
              (e.handle = function (t, n, r, o) {
                var e = new Blob([t], { type: _a.getMimetype(n) });
                e.size !== t.length &&
                  (e = new Blob([new Uint8Array(t).buffer], {
                    type: _a.getMimetype(n),
                  }));
                var a = URL.createObjectURL(e);
                j(
                  typeof a == "string",
                  "createObjectURL must return a url as a string",
                );
                var i = new Image();
                ((i.onload = function () {
                  j(i.complete, "Image " + n + " could not be decoded");
                  var e = document.createElement("canvas");
                  ((e.width = i.width), (e.height = i.height));
                  var o = e.getContext("2d");
                  (o.drawImage(i, 0, 0),
                    (si[n] = e),
                    URL.revokeObjectURL(a),
                    r && r(t));
                }),
                  (i.onerror = function (e) {
                    (O("Image " + a + " could not be decoded"), o && o());
                  }),
                  (i.src = a));
              }),
              Ot.push(e));
            var t = {};
            ((t.canHandle = function (t) {
              return (
                !b.noAudioDecoding &&
                t.substr(-4) in { ".ogg": 1, ".wav": 1, ".mp3": 1 }
              );
            }),
              (t.handle = function (t, n, r, o) {
                var e = !1;
                function a(o) {
                  e || ((e = !0), (ui[n] = o), r && r(t));
                }
                var i = new Blob([t], { type: _a.getMimetype(n) }),
                  l = URL.createObjectURL(i);
                j(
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
                    B(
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
                  ca(function () {
                    a(s);
                  }, 1e4));
              }),
              Ot.push(t));
            function n() {
              _a.pointerLock =
                document.pointerLockElement === b.canvas ||
                document.mozPointerLockElement === b.canvas ||
                document.webkitPointerLockElement === b.canvas ||
                document.msPointerLockElement === b.canvas;
            }
            var r = b.canvas;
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
              b.elementPointerLock &&
                r.addEventListener(
                  "click",
                  function (e) {
                    !_a.pointerLock &&
                      b.canvas.requestPointerLock &&
                      (b.canvas.requestPointerLock(), e.preventDefault());
                  },
                  !1,
                ));
          },
          createContext: function (t, n, r, o) {
            if (n && b.ctx && t == b.canvas) return b.ctx;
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
                    j(
                      typeof GLctx == "undefined",
                      "cannot set in module if GLctx is used, but we are a non-GL context that would replace it",
                    ),
                  (b.ctx = e),
                  n && GL.makeContextCurrent(a),
                  (b.useWebGL = n),
                  _a.moduleContextCreatedCallbacks.forEach(function (e) {
                    return e();
                  }),
                  _a.init()),
                e)
              : null;
          },
          destroyContext: function (t, n, r) {},
          fullscreenHandlersInstalled: !1,
          lockPointer: void 0,
          resizeCanvas: void 0,
          requestFullscreen: function (t, n) {
            ((_a.lockPointer = t),
              (_a.resizeCanvas = n),
              typeof _a.lockPointer == "undefined" && (_a.lockPointer = !0),
              typeof _a.resizeCanvas == "undefined" && (_a.resizeCanvas = !1));
            var e = b.canvas;
            function r() {
              _a.isFullscreen = !1;
              var t = e.parentNode;
              ((document.fullscreenElement ||
                document.mozFullScreenElement ||
                document.msFullscreenElement ||
                document.webkitFullscreenElement ||
                document.webkitCurrentFullScreenElement) === t
                ? ((e.exitFullscreen = _a.exitFullscreen),
                  _a.lockPointer && e.requestPointerLock(),
                  (_a.isFullscreen = !0),
                  _a.resizeCanvas
                    ? _a.setFullscreenCanvasSize()
                    : _a.updateCanvasDimensions(e))
                : (t.parentNode.insertBefore(e, t),
                  t.parentNode.removeChild(t),
                  _a.resizeCanvas
                    ? _a.setWindowedCanvasSize()
                    : _a.updateCanvasDimensions(e)),
                b.onFullScreen && b.onFullScreen(_a.isFullscreen),
                b.onFullscreen && b.onFullscreen(_a.isFullscreen));
            }
            _a.fullscreenHandlersInstalled ||
              ((_a.fullscreenHandlersInstalled = !0),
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
            Te(
              "Module.requestFullScreen has been replaced by Module.requestFullscreen (without a capital S)",
            );
          },
          exitFullscreen: function () {
            if (!_a.isFullscreen) return !1;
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
            if (_a.nextRAF === 0) _a.nextRAF = e + 1e3 / 60;
            else for (; e + 2 >= _a.nextRAF; ) _a.nextRAF += 1e3 / 60;
            var n = Math.max(_a.nextRAF - e, 0);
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
            var t = _a.fakeRequestAnimationFrame;
            t(e);
          }),
          safeSetTimeout: function (t, n) {
            return ca(t, n);
          },
          safeRequestAnimationFrame: function (t) {
            return (
              sa(),
              _a.requestAnimationFrame(function () {
                (ua(), wo(t));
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
                    throw "unrecognized mouse wheel delta mode: " + t.deltaMode;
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
            if (_a.pointerLock)
              (t.type != "mousemove" && "mozMovementX" in t
                ? (_a.mouseMovementX = _a.mouseMovementY = 0)
                : ((_a.mouseMovementX = _a.getMovementX(t)),
                  (_a.mouseMovementY = _a.getMovementY(t))),
                typeof SDL != "undefined"
                  ? ((_a.mouseX = SDL.mouseX + _a.mouseMovementX),
                    (_a.mouseY = SDL.mouseY + _a.mouseMovementY))
                  : ((_a.mouseX += _a.mouseMovementX),
                    (_a.mouseY += _a.mouseMovementY)));
            else {
              var e = b.canvas.getBoundingClientRect(),
                n = b.canvas.width,
                r = b.canvas.height,
                o =
                  typeof window.scrollX != "undefined"
                    ? window.scrollX
                    : window.pageXOffset,
                a =
                  typeof window.scrollY != "undefined"
                    ? window.scrollY
                    : window.pageYOffset;
              if (
                (j(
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
                  ((_a.lastTouches[i.identifier] = u),
                    (_a.touches[i.identifier] = u));
                else if (t.type === "touchend" || t.type === "touchmove") {
                  var c = _a.touches[i.identifier];
                  (c || (c = u),
                    (_a.lastTouches[i.identifier] = c),
                    (_a.touches[i.identifier] = u));
                }
                return;
              }
              var d = t.pageX - (o + e.left),
                m = t.pageY - (a + e.top);
              ((d = d * (n / e.width)),
                (m = m * (r / e.height)),
                (_a.mouseMovementX = d - _a.mouseX),
                (_a.mouseMovementY = m - _a.mouseY),
                (_a.mouseX = d),
                (_a.mouseY = m));
            }
          },
          resizeListeners: [],
          updateResizeListeners: function () {
            var e = b.canvas;
            _a.resizeListeners.forEach(function (t) {
              return t(e.width, e.height);
            });
          },
          setCanvasSize: function (t, n, r) {
            var e = b.canvas;
            (_a.updateCanvasDimensions(e, t, n),
              r || _a.updateResizeListeners());
          },
          windowedWidth: 0,
          windowedHeight: 0,
          setFullscreenCanvasSize: function () {
            if (typeof SDL != "undefined") {
              var e = f()[SDL.screen >> 2];
              ((e = e | 8388608), (_()[SDL.screen >> 2] = e));
            }
            (_a.updateCanvasDimensions(b.canvas), _a.updateResizeListeners());
          },
          setWindowedCanvasSize: function () {
            if (typeof SDL != "undefined") {
              var e = f()[SDL.screen >> 2];
              ((e = e & -8388609), (_()[SDL.screen >> 2] = e));
            }
            (_a.updateCanvasDimensions(b.canvas), _a.updateResizeListeners());
          },
          updateCanvasDimensions: function (t, n, r) {
            n && r
              ? ((t.widthNative = n), (t.heightNative = r))
              : ((n = t.widthNative), (r = t.heightNative));
            var e = n,
              o = r;
            if (
              (b.forcedAspectRatio &&
                b.forcedAspectRatio > 0 &&
                (e / o < b.forcedAspectRatio
                  ? (e = Math.round(o * b.forcedAspectRatio))
                  : (o = Math.round(e / b.forcedAspectRatio))),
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
            _a.resizeCanvas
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
        function fa(e, t, n) {
          function r() {
            pn(e)(t);
          }
          n >= 0 ? ca(r, n) : _a.safeRequestAnimationFrame(r);
        }
        function ga() {
          T ||
            gn(
              "Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread",
            );
        }
        var ha = function (t) {
          (j(typeof t == "number"), Qt(t));
        };
        function ya() {
          return Date.now();
        }
        var Ca = function () {
            throw (sa(), "unwind");
          },
          ba = function () {
            return 2147483648;
          },
          va = function () {
            return ba();
          };
        function Sa() {
          return navigator.hardwareConcurrency;
        }
        function Ra(e, t) {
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
          return un(function () {
            for (var o = n * 2, a = Qi(o * 8), i = a >> 3, l = 0; l < n; l++) {
              var s = r[2 + l];
              typeof s == "bigint"
                ? ((te[i + 2 * l] = BigInt(1)), (te[i + 2 * l + 1] = s))
                : ((te[i + 2 * l] = BigInt(0)), (C()[i + 2 * l + 1] = s));
            }
            return Ai(e, o, a, t);
          });
        }
        var La = [];
        function Ea(e, t, n, r) {
          ((nn.currentProxiedOperationCallerThread = t),
            (n /= 2),
            (La.length = n));
          for (var o = r >> 3, a = 0; a < n; a++)
            te[o + 2 * a]
              ? (La[a] = te[o + 2 * a + 1])
              : (La[a] = C()[o + 2 * a + 1]);
          var i = e < 0,
            l = i ? ze[-e - 1] : ci[e];
          return (
            j(
              l.length == n,
              "Call args mismatch in emscripten_receive_on_main_thread_js",
            ),
            l.apply(null, La)
          );
        }
        var ka = function (t) {
            var e = U.buffer,
              n = (t - e.byteLength + 65535) >>> 16;
            try {
              return (U.grow(n), oe(), 1);
            } catch (n) {
              B(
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
            var e = c().length;
            if (((t >>>= 0), t <= e)) return !1;
            var n = ba();
            if (t > n)
              return (
                B(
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
                l = ka(i);
              if (l) return !0;
            }
            return (
              B(
                "Failed to grow the heap from " +
                  e +
                  " bytes to " +
                  i +
                  " bytes, not enough memory!",
              ),
              !1
            );
          },
          Ta = ua,
          Da = sa,
          xa = {},
          $a = function () {
            return E || "./this.program";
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
              for (var n in xa) xa[n] === void 0 ? delete t[n] : (t[n] = xa[n]);
              var r = [];
              for (var n in t) r.push(n + "=" + t[n]);
              Pa.strings = r;
            }
            return Pa.strings;
          },
          Na = function (t, n) {
            for (var e = 0; e < t.length; ++e)
              (j(t.charCodeAt(e) === (t.charCodeAt(e) & 255)),
                (l()[n++ >> 0] = t.charCodeAt(e)));
            l()[n >> 0] = 0;
          };
        function Ma(e, t) {
          if ($) return Ra(20, 1, e, t);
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
          if ($) return Ra(21, 1, e, t);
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
          if ($) return Ra(22, 1, e);
          try {
            var t = Xt.getStreamFromFD(e);
            return (Kt.close(t), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var Fa = function (t, n, r, o) {
          for (var e = 0, a = 0; a < r; a++) {
            var i = f()[n >> 2],
              s = f()[(n + 4) >> 2];
            n += 8;
            var u = Kt.read(t, l(), i, s, o);
            if (u < 0) return -1;
            if (((e += u), u < s)) break;
            typeof o != "undefined" && (o += u);
          }
          return e;
        };
        function Oa(e, t, n, r, o) {
          if ($) return Ra(23, 1, e, t, n, r, o);
          ((t = In(t)), (n = In(n)), (r = In(r)), (o = In(o)));
          try {
            if (isNaN(r)) return 61;
            var a = Xt.getStreamFromFD(e),
              i = Fa(a, t, n, r);
            return ((f()[o >> 2] = i), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var Ba = function (t, n, r, o) {
          for (var e = 0, a = 0; a < r; a++) {
            var i = f()[n >> 2],
              s = f()[(n + 4) >> 2];
            n += 8;
            var u = Kt.write(t, l(), i, s, o);
            if (u < 0) return -1;
            ((e += u), typeof o != "undefined" && (o += u));
          }
          return e;
        };
        function Wa(e, t, n, r, o) {
          if ($) return Ra(24, 1, e, t, n, r, o);
          ((t = In(t)), (n = In(n)), (r = In(r)), (o = In(o)));
          try {
            if (isNaN(r)) return 61;
            var a = Xt.getStreamFromFD(e),
              i = Ba(a, t, n, r);
            return ((f()[o >> 2] = i), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        function qa(e, t, n, r) {
          if ($) return Ra(25, 1, e, t, n, r);
          try {
            var o = Xt.getStreamFromFD(e),
              a = Fa(o, t, n);
            return ((f()[r >> 2] = a), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        function Ua(e, t, n, r) {
          if ($) return Ra(26, 1, e, t, n, r);
          ((t = In(t)), (r = In(r)));
          try {
            if (isNaN(t)) return 61;
            var o = Xt.getStreamFromFD(e);
            return (
              Kt.llseek(o, t, n),
              (te[r >> 3] = BigInt(o.position)),
              o.getdents && t === 0 && n === 0 && (o.getdents = null),
              0
            );
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        function Va(e) {
          if ($) return Ra(27, 1, e);
          try {
            var t = Xt.getStreamFromFD(e);
            return t.stream_ops && t.stream_ops.fsync
              ? t.stream_ops.fsync(t)
              : 0;
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        function Ha(e, t, n, r) {
          if ($) return Ra(28, 1, e, t, n, r);
          try {
            var o = Xt.getStreamFromFD(e),
              a = Ba(o, t, n);
            return ((f()[r >> 2] = a), 0);
          } catch (e) {
            if (typeof Kt == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var Ga = function (t, n) {
            return (Lt(c().subarray(t, t + n)), 0);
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
                (j(r < 65535, "exceeded max address mappings of 65535"),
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
              n = ea(t);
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
          return $ ? Ra(29, 1, e) : Xa(Qt(e));
        }
        var Ja = function (t, n) {
            for (var e = 0, r = 0; r <= n; e += t[r++]);
            return e;
          },
          Za = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
          ei = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
          ti = function (t, n) {
            for (var e = new Date(t.getTime()); n > 0; ) {
              var r = Go(e.getFullYear()),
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
            (j(
              t.length >= 0,
              "writeArrayToMemory array must have a length (should be an array or typed array)",
            ),
              l().set(t, n));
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
                tm_zone: e ? Qt(e) : "",
              },
              i = Qt(r),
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
                  t.tm_mday + Ja(Go(t.tm_year + 1900) ? Za : ei, t.tm_mon - 1),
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
                var e = Math.floor((t.tm_yday + 7 - ((t.tm_wday + 6) % 7)) / 7);
                if (((t.tm_wday + 371 - t.tm_yday - 2) % 7 <= 2 && e++, e)) {
                  if (e == 53) {
                    var r = (t.tm_wday + 371 - t.tm_yday) % 7;
                    r != 4 && (r != 3 || !Go(t.tm_year)) && (e = 1);
                  }
                } else {
                  e = 52;
                  var n = (t.tm_wday + 7 - t.tm_yday - 1) % 7;
                  (n == 4 || (n == 5 && Go((t.tm_year % 400) - 1))) && e++;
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
            var y = $t(i, !1);
            return y.length > n ? 0 : (ni(y, t), y.length - 1);
          },
          oi = function (t, n, r, o, a) {
            return ri(t, n, r, o);
          };
        nn.init();
        var ai = function (t, n, r, o) {
            (t || (t = this),
              (this.parent = t),
              (this.mount = t.mount),
              (this.mounted = null),
              (this.id = Kt.nextInode++),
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
              return Kt.isDir(this.mode);
            },
          },
          isDevice: {
            get: function () {
              return Kt.isChrdev(this.mode);
            },
          },
        }),
          (Kt.FSNode = ai),
          (Kt.createPreloadedFile = Wt),
          Kt.staticInit(),
          (Gt = {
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
          Un(),
          (Kn = b.BindingError =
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
          (Xn = b.InternalError =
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
          $r(),
          br(),
          Kr(),
          (Zr = b.UnboundTypeError = Jr(Error, "UnboundTypeError")),
          so(),
          _o(),
          (b.requestFullscreen = function (t, n) {
            _a.requestFullscreen(t, n);
          }),
          (b.requestFullScreen = function () {
            _a.requestFullScreen();
          }),
          (b.requestAnimationFrame = function (t) {
            _a.requestAnimationFrame(t);
          }),
          (b.setCanvasSize = function (t, n, r) {
            _a.setCanvasSize(t, n, r);
          }),
          (b.pauseMainLoop = function () {
            _a.mainLoop.pause();
          }),
          (b.resumeMainLoop = function () {
            _a.mainLoop.resume();
          }),
          (b.getUserMedia = function () {
            _a.getUserMedia();
          }),
          (b.createContext = function (t, n, r, o) {
            return _a.createContext(t, n, r, o);
          }));
        var si = {},
          ui = {},
          ci = [
            null,
            Yt,
            sn,
            bn,
            Rn,
            Ln,
            Tn,
            xn,
            $n,
            Pn,
            Nn,
            Mn,
            wn,
            An,
            Fn,
            On,
            Bn,
            Yo,
            Jo,
            Zo,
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
          We("fetchSettings");
        }
        var mi = {
            __assert_fail: hn,
            __emscripten_init_main_thread_js: yn,
            __emscripten_thread_cleanup: Cn,
            __pthread_create_js: vn,
            __syscall_fcntl64: Rn,
            __syscall_fstat64: Ln,
            __syscall_ftruncate64: Tn,
            __syscall_getcwd: xn,
            __syscall_getdents64: $n,
            __syscall_ioctl: Pn,
            __syscall_lstat64: Nn,
            __syscall_mkdirat: Mn,
            __syscall_newfstatat: wn,
            __syscall_openat: An,
            __syscall_rmdir: Fn,
            __syscall_stat64: On,
            __syscall_unlinkat: Bn,
            __throw_exception_with_stack_trace: Wn,
            _embind_register_bigint: nr,
            _embind_register_bool: or,
            _embind_register_class: no,
            _embind_register_class_constructor: io,
            _embind_register_class_function: lo,
            _embind_register_emval: go,
            _embind_register_float: yo,
            _embind_register_function: Co,
            _embind_register_integer: bo,
            _embind_register_memory_view: vo,
            _embind_register_std_string: So,
            _embind_register_std_wstring: xo,
            _embind_register_void: $o,
            _emscripten_get_now_is_monotonic: No,
            _emscripten_notify_mailbox_postmessage: Oo,
            _emscripten_set_offscreencanvas_size: Bo,
            _emscripten_thread_mailbox_await: Ao,
            _emscripten_thread_set_strongref: Wo,
            _emval_decref: mo,
            _emval_incref: qo,
            _emval_take_value: Vo,
            _gmtime_js: Ho,
            _localtime_js: Qo,
            _mktime_js: Xo,
            _mmap_js: Yo,
            _msync_js: Jo,
            _munmap_js: Zo,
            _tzset_js: ta,
            abort: na,
            call_init_capture_driver_js_sync: ot,
            call_init_playback_driver_js_sync: lt,
            call_sendto: rt,
            call_start_capture_js_sync: at,
            call_start_desktop_capture_js_sync: dt,
            call_start_playback_js_sync: st,
            call_start_video_capture_js_sync: pt,
            call_stop_capture_js_sync: it,
            call_stop_desktop_capture_js_sync: mt,
            call_stop_playback_js_sync: ut,
            call_stop_video_capture_js_sync: _t,
            emscripten_asm_const_double: ia,
            emscripten_asm_const_int: la,
            emscripten_async_call: fa,
            emscripten_check_blocking_allowed: ga,
            emscripten_console_error: ha,
            emscripten_date_now: ya,
            emscripten_exit_with_live_runtime: Ca,
            emscripten_get_heap_max: va,
            emscripten_get_now: ma,
            emscripten_num_logical_cores: Sa,
            emscripten_receive_on_main_thread_js: Ea,
            emscripten_resize_heap: Ia,
            emscripten_runtime_keepalive_pop: Ta,
            emscripten_runtime_keepalive_push: Da,
            environ_get: Ma,
            environ_sizes_get: wa,
            exit: Zt,
            fd_close: Aa,
            fd_pread: Oa,
            fd_pwrite: Wa,
            fd_read: qa,
            fd_seek: Ua,
            fd_sync: Va,
            fd_write: Ha,
            get_bwe_ml_model_path_js: Xe,
            get_ml_model_path_for_type_js: Ye,
            get_random_bytes_js: Je,
            getentropy: Ga,
            gethostbyname: Ya,
            is_participant_known_contact_js: Ze,
            loggingCallback_js_sync: nt,
            memory: U || b.wasmMemory,
            on_call_event_js_sync: je,
            query_browser_audio_processing_status_js_sync: ct,
            renderVideoFrame_js: et,
            sendSignalingXMPP_js_sync: tt,
            set_ml_inference_flag: Ke,
            strftime_l: oi,
            write_persistent_directory_path_js: Qe,
          },
          pi = Oe(),
          _i = Pe("__wasm_call_ctors"),
          fi = (b._wasm_throw_ml_abort = Pe("wasm_throw_ml_abort")),
          gi = (b._free = Pe("free")),
          hi = (b._malloc = Pe("malloc")),
          yi = (b._fflush = Pe("fflush")),
          Ci = Pe("__errno_location"),
          bi = (b._pthread_self = function () {
            return (bi = b._pthread_self = V.pthread_self)();
          }),
          vi = Pe("ntohs"),
          Si = Pe("htons"),
          Ri = Pe("htonl"),
          Li =
            (b.__ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
              Pe(
                "_ZN5folly15SharedMutexImplILb1EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              )),
          Ei =
            (b.__ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj =
              Pe(
                "_ZN5folly15SharedMutexImplILb0EvNSt3__26atomicENS_24SharedMutexPolicyDefaultEE25wakeRegisteredWaitersImplERjj",
              )),
          ki = (b.___cxa_increment_exception_refcount = Pe(
            "__cxa_increment_exception_refcount",
          )),
          Ii = (b.___cxa_decrement_exception_refcount = Pe(
            "__cxa_decrement_exception_refcount",
          )),
          Ti = (b.__emscripten_tls_init = Pe("_emscripten_tls_init")),
          Di = Pe("emscripten_builtin_memalign"),
          xi = Pe("__getTypeName"),
          $i = (b.__embind_initialize_bindings = Pe(
            "_embind_initialize_bindings",
          )),
          Pi = (b.__emscripten_thread_init = Pe("_emscripten_thread_init")),
          Ni = (b.__emscripten_thread_crashed = Pe(
            "_emscripten_thread_crashed",
          )),
          Mi = Pe("emscripten_main_thread_process_queued_calls"),
          wi = Pe("emscripten_main_runtime_thread_id"),
          Ai = Pe("_emscripten_run_in_main_runtime_thread_js"),
          Fi = Pe("emscripten_dispatch_to_thread_"),
          Oi = function () {
            return (Oi = V.emscripten_stack_get_base)();
          },
          Bi = function () {
            return (Bi = V.emscripten_stack_get_end)();
          },
          Wi = Pe("_emscripten_thread_free_data"),
          qi = (b.__emscripten_thread_exit = Pe("_emscripten_thread_exit")),
          Ui = (b.__emscripten_check_mailbox = Pe("_emscripten_check_mailbox")),
          Vi = function () {
            return (Vi = V.__trap)();
          },
          Hi = function () {
            return (Hi = V.emscripten_stack_init)();
          },
          Gi = function (t, n) {
            return (Gi = V.emscripten_stack_set_limits)(t, n);
          },
          zi = function () {
            return (zi = V.emscripten_stack_get_free)();
          },
          ji = Pe("stackSave"),
          Ki = Pe("stackRestore"),
          Qi = Pe("stackAlloc"),
          Xi = function () {
            return (Xi = V.emscripten_stack_get_current)();
          },
          Yi = (b.___thrown_object_from_unwind_exception = Pe(
            "__thrown_object_from_unwind_exception",
          )),
          Ji = (b.___get_exception_message = Pe("__get_exception_message")),
          Zi = (b.___start_em_js = 1472708),
          el = (b.___stop_em_js = 1478614);
        ((b.keepRuntimeAlive = _e),
          (b.wasmMemory = U),
          (b.ExitStatus = ft),
          (b.FS = Kt),
          (b.PThread = nn),
          (b.registeredTypes = zn));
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
          "runMainThreadEmAsm",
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
        tl.forEach(Ve);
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
        nl.forEach(He);
        var rl;
        Re = function e() {
          (rl || al(), rl || (Re = e));
        };
        function ol() {
          (j(!$), Hi(), le());
        }
        function al() {
          if (ve > 0) return;
          if (($ || ol(), $)) {
            (v(b), ge(), startWorker(b));
            return;
          }
          if ((fe(), ve > 0)) return;
          function e() {
            rl ||
              ((rl = !0),
              (b.calledRun = !0),
              !G &&
                (ge(),
                v(b),
                b.onRuntimeInitialized && b.onRuntimeInitialized(),
                j(
                  !b._main,
                  'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]',
                ),
                he()));
          }
          (b.setStatus
            ? (b.setStatus("Running..."),
              setTimeout(function () {
                (setTimeout(function () {
                  b.setStatus("");
                }, 1),
                  e());
              }, 1))
            : e(),
            se());
        }
        function il() {
          var e = O,
            t = B,
            n = !1;
          O = B = function (t) {
            n = !0;
          };
          try {
            (yi(0),
              ["stdout", "stderr"].forEach(function (e) {
                var t = Kt.analyzePath("/dev/" + e);
                if (t) {
                  var r = t.object,
                    o = r.rdev,
                    a = Nt.ttys[o];
                  a && a.output && a.output.length && (n = !0);
                }
              }));
          } catch (e) {}
          ((O = e),
            (B = t),
            n &&
              gn(
                "stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.",
              ));
        }
        if (b.preInit)
          for (
            typeof b.preInit == "function" && (b.preInit = [b.preInit]);
            b.preInit.length > 0;
          )
            b.preInit.pop()();
        al();
        for (var ll of [
          [
            "GROWABLE_HEAP_U8",
            function () {
              return c();
            },
          ],
          [
            "GROWABLE_HEAP_F32",
            function () {
              return y();
            },
          ],
        ]) {
          var sl = ll[0],
            ul = ll[1];
          Object.defineProperty(b, sl, {
            configurable: !0,
            enumerable: !0,
            writable: !0,
            value: ul,
          });
        }
        return a.ready;
      };
    })();
    ((y.BUILD_SHA = u),
      typeof l == "object" && typeof i == "object"
        ? (i.exports = y)
        : typeof define == "function" &&
          define.amd &&
          define([], function () {
            return y;
          }),
      (y.PINNED_WORKER_GLUE_BX_ERROR = m),
      (y.PINNED_WORKER_GLUE_URL = p),
      (y.RESOLVE_ARTIFACTS = function () {
        if (g == null && m == null) return { hadError: !1, wasm: !0, glue: !0 };
        if (g != null)
          try {
            ((h = r("bx").getURL(f(), { cacheBreaker: "1796198609993" })),
              (g = null));
          } catch (e) {
            return ((g = e), { hadError: !0, wasm: !1, glue: m == null });
          }
        if (m != null)
          try {
            ((p = r("bx").getURL(d())), (m = null));
          } catch (e) {
            m = e;
          }
        return (
          (y.PINNED_WORKER_GLUE_BX_ERROR = m),
          (y.PINNED_WORKER_GLUE_URL = p),
          { hadError: !0, wasm: !0, glue: m == null }
        );
      }));
  },
  34,
);
