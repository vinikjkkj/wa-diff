__d(
  "WATheiaRaTlsWasm",
  [],
  function (t, n, r, o, a, i) {
    var e = (function (e) {
      var t =
        (e = globalThis.document) == null || (e = e.currentScript) == null
          ? void 0
          : e.src;
      return async function (e) {
        var n = this;
        e === void 0 && (e = {});
        var r;
        (function (e, t, n, r) {
          function o(e) {
            e = e.split("-")[0];
            for (var t = e.split(".").slice(0, 3); t.length < 3; ) t.push("00");
            return (
              (t = t.map(function (e, t, n) {
                return e.padStart(2, "0");
              })),
              t.join("")
            );
          }
          var a = function (t) {
              return [(t / 1e4) | 0, ((t / 100) | 0) % 100, t % 100].join(".");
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
          if (u < 79)
            throw new Error(
              "This emscripten-generated code requires Firefox v79 (detected v" +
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
          if (c < 85)
            throw new Error(
              "This emscripten-generated code requires Chrome v85 (detected v" +
                c +
                ")",
            );
        })();
        var o = e,
          a = !0,
          i = !1,
          l = !1,
          s = !1,
          u = [],
          c = "./this.program",
          d = function (t, n) {
            throw n;
          },
          m = "";
        function p(e) {
          return o.locateFile ? o.locateFile(e, m) : m + e;
        }
        var _, f;
        try {
          m = new URL(".", t).href;
        } catch (e) {}
        if (!(globalThis.window || globalThis.WorkerGlobalScope))
          throw new Error(
            "not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)",
          );
        _ = async function (t) {
          v(!S(t), "readAsync does not work with file:// URLs");
          var e = await fetch(t, { credentials: "same-origin" });
          if (e.ok) return e.arrayBuffer();
          throw new Error(e.status + " : " + e.url);
        };
        var g = console.log.bind(console),
          h = console.error.bind(console);
        (v(
          !i,
          "worker environment detected but not enabled at build time.  Add `worker` to `-sENVIRONMENT` to enable.",
        ),
          v(
            !l,
            "node environment detected but not enabled at build time.  Add `node` to `-sENVIRONMENT` to enable.",
          ),
          v(
            !s,
            "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.",
          ));
        var y;
        globalThis.WebAssembly || h("no native wasm support detected");
        var C = !1,
          b;
        function v(e, t) {
          e || J("Assertion failed" + (t ? ": " + t : ""));
        }
        var S = function (t) {
          return t.startsWith("file://");
        };
        function R() {
          var e = Ho();
          (v((e & 3) == 0),
            e == 0 && (e += 4),
            (U[e >> 2] = 34821223),
            (U[(e + 4) >> 2] = 2310721022),
            (U[0] = 1668509029));
        }
        function L() {
          if (!C) {
            var e = Ho();
            e == 0 && (e += 4);
            var t = U[e >> 2],
              n = U[(e + 4) >> 2];
            ((t != 34821223 || n != 2310721022) &&
              J(
                "Stack overflow! Stack cookie has been overwritten at " +
                  ge(e) +
                  ", expected hex dwords 0x89BACDFE and 0x2135467, but received " +
                  ge(n) +
                  " " +
                  ge(t),
              ),
              U[0] != 1668509029 &&
                J(
                  "Runtime error: The application has corrupted its heap memory area (address zero)!",
                ));
          }
        }
        var E = (function (e) {
            "use strict";
            function t() {
              return e.apply(this, arguments) || this;
            }
            return (babelHelpers.inheritsLoose(t, e), t);
          })(babelHelpers.wrapNativeSuper(Error)),
          k = (function (e) {
            "use strict";
            function t() {
              return e.apply(this, arguments) || this;
            }
            return (babelHelpers.inheritsLoose(t, e), t);
          })(E),
          I = (function (e) {
            "use strict";
            function t(t) {
              var n;
              ((n = e.call(this, t) || this), (n.excPtr = t));
              var r = To(t);
              return ((n.name = r[0]), (n.message = r[1]), n);
            }
            return (babelHelpers.inheritsLoose(t, e), t);
          })(E),
          T = !0;
        (function () {
          var e = new Int16Array(1),
            t = new Int8Array(e.buffer);
          ((e[0] = 25459),
            (t[0] !== 115 || t[1] !== 99) &&
              J(
                "Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)",
              ));
        })();
        function D(e) {
          Object.getOwnPropertyDescriptor(o, e) ||
            Object.defineProperty(o, e, {
              configurable: !0,
              set: function () {
                J(
                  "Attempt to set `Module." +
                    e +
                    "` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'",
                );
              },
            });
        }
        function x(e) {
          return function () {
            return v(
              !1,
              "call to '" +
                e +
                "' via reference taken before Wasm module initialization",
            );
          };
        }
        function $(e) {
          Object.getOwnPropertyDescriptor(o, e) &&
            J(
              "`Module." +
                e +
                "` was supplied but `" +
                e +
                "` not included in INCOMING_MODULE_JS_API",
            );
        }
        function P(e) {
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
        function N(e) {
          M(e);
        }
        function M(e) {
          Object.getOwnPropertyDescriptor(o, e) ||
            Object.defineProperty(o, e, {
              configurable: !0,
              get: function () {
                var t =
                  "'" +
                  e +
                  "' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)";
                (P(e) &&
                  (t +=
                    ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),
                  J(t));
              },
            });
        }
        var w,
          A,
          F,
          O,
          B,
          W,
          q,
          U,
          V,
          H,
          G,
          z,
          j = !1;
        function K() {
          var e = sa.buffer;
          ((F = new Int8Array(e)),
            (B = new Int16Array(e)),
            (o.HEAPU8 = O = new Uint8Array(e)),
            (W = new Uint16Array(e)),
            (q = new Int32Array(e)),
            (U = new Uint32Array(e)),
            (V = new Float32Array(e)),
            (H = new Float64Array(e)),
            (G = new BigInt64Array(e)),
            (z = new BigUint64Array(e)));
        }
        v(
          globalThis.Int32Array &&
            globalThis.Float64Array &&
            Int32Array.prototype.subarray &&
            Int32Array.prototype.set,
          "JS engine does not provide full typed array support",
        );
        function Q() {
          if (o.preRun)
            for (
              typeof o.preRun == "function" && (o.preRun = [o.preRun]);
              o.preRun.length;
            )
              pe(o.preRun.shift());
          (D("preRun"), ue(me));
        }
        function X() {
          (v(!j),
            (j = !0),
            L(),
            !o.noFSInit && !Et.initialized && Et.init(),
            rt.init(),
            mi.__wasm_call_ctors(),
            (Et.ignorePermissions = !1));
        }
        function Y() {
          if ((L(), o.postRun))
            for (
              typeof o.postRun == "function" && (o.postRun = [o.postRun]);
              o.postRun.length;
            )
              de(o.postRun.shift());
          (D("postRun"), ue(ce));
        }
        function J(e) {
          var t;
          ((t = o.onAbort) == null || t.call(o, e),
            (e = "Aborted(" + e + ")"),
            h(e),
            (C = !0));
          var n = new WebAssembly.RuntimeError(e);
          throw (A == null || A(n), n);
        }
        function Z(e, t) {
          return function () {
            v(
              j,
              "native function `" +
                e +
                "` called before runtime initialization",
            );
            var n = mi[e];
            return (
              v(n, "exported native function `" + e + "` not found"),
              v(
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
        var ee;
        function te() {
          return p("theia_ratls_wasm.wasm");
        }
        function ne(e) {
          if (e == ee && y) return new Uint8Array(y);
          if (f) return f(e);
          throw "both async and sync fetching of the wasm failed";
        }
        async function re(e) {
          if (!y)
            try {
              var t = await _(e);
              return new Uint8Array(t);
            } catch (e) {}
          return ne(e);
        }
        async function oe(e, t) {
          try {
            var n = await re(e),
              r = await WebAssembly.instantiate(n, t);
            return r;
          } catch (t) {
            (h("failed to asynchronously prepare wasm: " + t),
              S(e) &&
                h(
                  "warning: Loading from a file URI (" +
                    e +
                    ") is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing",
                ),
              J(t));
          }
        }
        async function ae(e, t, n) {
          if (!e)
            try {
              var r = fetch(t, { credentials: "same-origin" }),
                o = await WebAssembly.instantiateStreaming(r, n);
              return o;
            } catch (e) {
              (h("wasm streaming compile failed: " + e),
                h("falling back to ArrayBuffer instantiation"));
            }
          return oe(t, n);
        }
        function ie() {
          var e = { env: da, wasi_snapshot_preview1: da };
          return e;
        }
        async function le() {
          function e(e, t) {
            return ((mi = e.exports), ca(mi), K(), mi);
          }
          var t = o;
          function n(n) {
            return (
              v(
                o === t,
                "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?",
              ),
              (t = null),
              e(n.instance)
            );
          }
          var r = ie();
          if (o.instantiateWasm)
            return new Promise(function (t, n) {
              try {
                o.instantiateWasm(r, function (n, r) {
                  t(e(n, r));
                });
              } catch (e) {
                (h("Module.instantiateWasm callback failed with error: " + e),
                  n(e));
              }
            });
          ee != null || (ee = te());
          var a = await ae(y, ee, r),
            i = n(a);
          return i;
        }
        var se = function (t) {
            "use strict";
            ((this.name = "ExitStatus"),
              (this.message = "Program terminated with exit(" + t + ")"),
              (this.status = t));
          },
          ue = function (t) {
            for (; t.length > 0; ) t.shift()(o);
          },
          ce = [],
          de = function (t) {
            return ce.push(t);
          },
          me = [],
          pe = function (t) {
            return me.push(t);
          };
        function _e(e, t) {
          switch (
            (t === void 0 && (t = "i8"), t.endsWith("*") && (t = "*"), t)
          ) {
            case "i1":
              return F[e];
            case "i8":
              return F[e];
            case "i16":
              return B[e >> 1];
            case "i32":
              return q[e >> 2];
            case "i64":
              return G[e >> 3];
            case "float":
              return V[e >> 2];
            case "double":
              return H[e >> 3];
            case "*":
              return U[e >> 2];
            default:
              J("invalid type for getValue: " + t);
          }
        }
        var fe = !0,
          ge = function (t) {
            return (
              v(
                typeof t == "number",
                "ptrToString expects a number, got " + typeof t,
              ),
              (t >>>= 0),
              "0x" + t.toString(16).padStart(8, "0")
            );
          };
        function he(e, t, n) {
          switch (
            (n === void 0 && (n = "i8"), n.endsWith("*") && (n = "*"), n)
          ) {
            case "i1":
              F[e] = t;
              break;
            case "i8":
              F[e] = t;
              break;
            case "i16":
              B[e >> 1] = t;
              break;
            case "i32":
              q[e >> 2] = t;
              break;
            case "i64":
              G[e >> 3] = BigInt(t);
              break;
            case "float":
              V[e >> 2] = t;
              break;
            case "double":
              H[e >> 3] = t;
              break;
            case "*":
              U[e >> 2] = t;
              break;
            default:
              J("invalid type for setValue: " + n);
          }
        }
        var ye = function (t) {
            return Zo(t);
          },
          Ce = function () {
            return ta();
          },
          be = function (t) {
            (be.shown || (be.shown = {}),
              be.shown[t] || ((be.shown[t] = 1), h(t)));
          },
          ve = globalThis.TextDecoder && new TextDecoder(),
          Se = function (t, n, r, o) {
            var e = n + r;
            if (o) return e;
            for (; t[n] && !(n >= e); ) ++n;
            return n;
          },
          Re = function (t, n, r, o) {
            n === void 0 && (n = 0);
            var e = Se(t, n, r, o);
            if (e - n > 16 && t.buffer && ve)
              return ve.decode(t.subarray(n, e));
            for (var a = ""; n < e; ) {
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
                      be(
                        "Invalid UTF-8 leading byte " +
                          ge(i) +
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
          Le = function (t, n, r) {
            return (
              v(
                typeof t == "number",
                "UTF8ToString expects a number (got " + typeof t + ")",
              ),
              t ? Re(O, t, n, r) : ""
            );
          },
          Ee = function (t, n, r, o) {
            return J(
              "Assertion failed: " +
                Le(t) +
                ", at: " +
                [
                  n ? Le(n) : "unknown filename",
                  r,
                  o ? Le(o) : "unknown function",
                ],
            );
          },
          ke = [],
          Ie = function (t) {
            var e = ke[t];
            return (
              e || (ke[t] = e = ua.get(t)),
              v(
                ua.get(t) == e,
                "JavaScript-side Wasm function table mirror is out of date!",
              ),
              e
            );
          },
          Te = function (t, n) {
            return Ie(t)(n);
          },
          De = [],
          xe = 0,
          $e = function (t) {
            var e = new we(t);
            return (
              e.get_caught() || (e.set_caught(!0), xe--),
              e.set_rethrown(!1),
              De.push(e),
              Ao(t),
              aa(t)
            );
          },
          Pe = function () {
            if (!De.length) return 0;
            var e = De[De.length - 1];
            return (Ao(e.excPtr), e.excPtr);
          },
          Ne = 0,
          Me = function () {
            (Qo(0, 0), v(De.length > 0));
            var e = De.pop();
            (na(e.excPtr), (Ne = 0));
          },
          we = (function () {
            "use strict";
            function e(e) {
              ((this.excPtr = e), (this.ptr = e - 24));
            }
            var t = e.prototype;
            return (
              (t.set_type = function (t) {
                U[(this.ptr + 4) >> 2] = t;
              }),
              (t.get_type = function () {
                return U[(this.ptr + 4) >> 2];
              }),
              (t.set_destructor = function (t) {
                U[(this.ptr + 8) >> 2] = t;
              }),
              (t.get_destructor = function () {
                return U[(this.ptr + 8) >> 2];
              }),
              (t.set_caught = function (t) {
                ((t = t ? 1 : 0), (F[this.ptr + 12] = t));
              }),
              (t.get_caught = function () {
                return F[this.ptr + 12] != 0;
              }),
              (t.set_rethrown = function (t) {
                ((t = t ? 1 : 0), (F[this.ptr + 13] = t));
              }),
              (t.get_rethrown = function () {
                return F[this.ptr + 13] != 0;
              }),
              (t.init = function (t, n) {
                (this.set_adjusted_ptr(0),
                  this.set_type(t),
                  this.set_destructor(n));
              }),
              (t.set_adjusted_ptr = function (t) {
                U[(this.ptr + 16) >> 2] = t;
              }),
              (t.get_adjusted_ptr = function () {
                return U[(this.ptr + 16) >> 2];
              }),
              e
            );
          })(),
          Ae = function (t) {
            return Xo(t);
          },
          Fe = function (t) {
            var e,
              n = (e = Ne) == null ? void 0 : e.excPtr;
            if (!n) return (Ae(0), 0);
            var r = new we(n);
            r.set_adjusted_ptr(n);
            var o = r.get_type();
            if (!o) return (Ae(0), n);
            for (var a of t) {
              if (a === 0 || a === o) break;
              var i = r.ptr + 16;
              if (oa(a, o, i)) return (Ae(a), n);
            }
            return (Ae(o), n);
          },
          Oe = function () {
            return Fe([]);
          },
          Be = function (t) {
            return Fe([t]);
          },
          We = function (t, n) {
            return Fe([t, n]);
          },
          qe = function () {
            var e = De.pop();
            e || J("no exception to throw");
            var t = e.excPtr;
            throw (
              e.get_rethrown() ||
                (De.push(e), e.set_rethrown(!0), e.set_caught(!1), xe++),
              (Ne = new I(t)),
              Ne
            );
          },
          Ue = function (t) {
            if (t) {
              var e = new we(t);
              (De.push(e), e.set_rethrown(!0), qe());
            }
          },
          Ve = function (t, n, r) {
            var e = new we(t);
            throw (e.init(n, r), (Ne = new I(t)), xe++, Ne);
          },
          He = function () {
            return xe;
          },
          Ge = function (t) {
            throw (Ne || (Ne = new I(t)), Ne);
          },
          ze = function () {
            v(kt.varargs != null);
            var e = q[+kt.varargs >> 2];
            return ((kt.varargs += 4), e);
          },
          je = ze,
          Ke = {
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
              var e = Ke.isAbs(t),
                n = t.slice(-1) === "/";
              return (
                (t = Ke.normalizeArray(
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
              var e = Ke.splitPath(t),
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
              return Ke.normalize(t.join("/"));
            },
            join2: function (t, n) {
              return Ke.normalize(t + "/" + n);
            },
          },
          Qe = function () {
            return function (e) {
              return crypto.getRandomValues(e);
            };
          },
          Xe = function (t) {
            (Xe = Qe())(t);
          },
          Ye = {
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
                    : Et.cwd();
                if (typeof r != "string")
                  throw new TypeError(
                    "Arguments to path.resolve must be strings",
                  );
                if (!r) return "";
                ((e = r + "/" + e), (t = Ke.isAbs(r)));
              }
              return (
                (e = Ke.normalizeArray(
                  e.split("/").filter(function (e) {
                    return !!e;
                  }),
                  !t,
                ).join("/")),
                (t ? "/" : "") + e || "."
              );
            },
            relative: function (t, n) {
              ((t = Ye.resolve(t).slice(1)), (n = Ye.resolve(n).slice(1)));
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
          Je = [],
          Ze = function (t) {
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
          et = function (t, n, r, o) {
            if (
              (v(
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
                  be(
                    "Invalid Unicode code point " +
                      ge(l) +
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
          tt = function (t, n, r) {
            var e = r > 0 ? r : Ze(t) + 1,
              o = new Array(e),
              a = et(t, o, 0, o.length);
            return (n && (o.length = a), o);
          },
          nt = function () {
            if (!Je.length) {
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
              Je = tt(t, !0);
            }
            return Je.shift();
          },
          rt = {
            ttys: [],
            init: function () {},
            shutdown: function () {},
            register: function (t, n) {
              ((rt.ttys[t] = { input: [], output: [], ops: n }),
                Et.registerDevice(t, rt.stream_ops));
            },
            stream_ops: {
              open: function (t) {
                var e = rt.ttys[t.node.rdev];
                if (!e) throw new Et.ErrnoError(43);
                ((t.tty = e), (t.seekable = !1));
              },
              close: function (t) {
                t.tty.ops.fsync(t.tty);
              },
              fsync: function (t) {
                t.tty.ops.fsync(t.tty);
              },
              read: function (t, n, r, o, a) {
                if (!t.tty || !t.tty.ops.get_char) throw new Et.ErrnoError(60);
                for (var e = 0, i = 0; i < o; i++) {
                  var l;
                  try {
                    l = t.tty.ops.get_char(t.tty);
                  } catch (e) {
                    throw new Et.ErrnoError(29);
                  }
                  if (l === void 0 && e === 0) throw new Et.ErrnoError(6);
                  if (l == null) break;
                  (e++, (n[r + i] = l));
                }
                return (e && (t.node.atime = Date.now()), e);
              },
              write: function (t, n, r, o, a) {
                if (!t.tty || !t.tty.ops.put_char) throw new Et.ErrnoError(60);
                try {
                  for (var e = 0; e < o; e++)
                    t.tty.ops.put_char(t.tty, n[r + e]);
                } catch (e) {
                  throw new Et.ErrnoError(29);
                }
                return (o && (t.node.mtime = t.node.ctime = Date.now()), e);
              },
            },
            default_tty_ops: {
              get_char: function (t) {
                return nt();
              },
              put_char: function (t, n) {
                n === null || n === 10
                  ? (g(Re(t.output)), (t.output = []))
                  : n != 0 && t.output.push(n);
              },
              fsync: function (t) {
                var e;
                ((e = t.output) == null ? void 0 : e.length) > 0 &&
                  (g(Re(t.output)), (t.output = []));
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
                  ? (h(Re(t.output)), (t.output = []))
                  : n != 0 && t.output.push(n);
              },
              fsync: function (t) {
                var e;
                ((e = t.output) == null ? void 0 : e.length) > 0 &&
                  (h(Re(t.output)), (t.output = []));
              },
            },
          },
          ot = function (t, n) {
            return O.fill(0, t, t + n);
          },
          at = function (t, n) {
            return (
              v(n, "alignment argument is required"),
              Math.ceil(t / n) * n
            );
          },
          it = function (t) {
            t = at(t, 65536);
            var e = jo(65536, t);
            return (e && ot(e, t), e);
          },
          lt = {
            ops_table: null,
            mount: function (t) {
              return lt.createNode(null, "/", 16895, 0);
            },
            createNode: function (t, n, r, o) {
              if (Et.isBlkdev(r) || Et.isFIFO(r)) throw new Et.ErrnoError(63);
              lt.ops_table ||
                (lt.ops_table = {
                  dir: {
                    node: {
                      getattr: lt.node_ops.getattr,
                      setattr: lt.node_ops.setattr,
                      lookup: lt.node_ops.lookup,
                      mknod: lt.node_ops.mknod,
                      rename: lt.node_ops.rename,
                      unlink: lt.node_ops.unlink,
                      rmdir: lt.node_ops.rmdir,
                      readdir: lt.node_ops.readdir,
                      symlink: lt.node_ops.symlink,
                    },
                    stream: { llseek: lt.stream_ops.llseek },
                  },
                  file: {
                    node: {
                      getattr: lt.node_ops.getattr,
                      setattr: lt.node_ops.setattr,
                    },
                    stream: {
                      llseek: lt.stream_ops.llseek,
                      read: lt.stream_ops.read,
                      write: lt.stream_ops.write,
                      mmap: lt.stream_ops.mmap,
                      msync: lt.stream_ops.msync,
                    },
                  },
                  link: {
                    node: {
                      getattr: lt.node_ops.getattr,
                      setattr: lt.node_ops.setattr,
                      readlink: lt.node_ops.readlink,
                    },
                    stream: {},
                  },
                  chrdev: {
                    node: {
                      getattr: lt.node_ops.getattr,
                      setattr: lt.node_ops.setattr,
                    },
                    stream: Et.chrdev_stream_ops,
                  },
                });
              var e = Et.createNode(t, n, r, o);
              return (
                Et.isDir(e.mode)
                  ? ((e.node_ops = lt.ops_table.dir.node),
                    (e.stream_ops = lt.ops_table.dir.stream),
                    (e.contents = {}))
                  : Et.isFile(e.mode)
                    ? ((e.node_ops = lt.ops_table.file.node),
                      (e.stream_ops = lt.ops_table.file.stream),
                      (e.usedBytes = 0),
                      (e.contents = null))
                    : Et.isLink(e.mode)
                      ? ((e.node_ops = lt.ops_table.link.node),
                        (e.stream_ops = lt.ops_table.link.stream))
                      : Et.isChrdev(e.mode) &&
                        ((e.node_ops = lt.ops_table.chrdev.node),
                        (e.stream_ops = lt.ops_table.chrdev.stream)),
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
                  (e.dev = Et.isChrdev(t.mode) ? t.id : 1),
                  (e.ino = t.id),
                  (e.mode = t.mode),
                  (e.nlink = 1),
                  (e.uid = 0),
                  (e.gid = 0),
                  (e.rdev = t.rdev),
                  Et.isDir(t.mode)
                    ? (e.size = 4096)
                    : Et.isFile(t.mode)
                      ? (e.size = t.usedBytes)
                      : Et.isLink(t.mode)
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
                n.size !== void 0 && lt.resizeFileStorage(t, n.size);
              },
              lookup: function (t, n) {
                throw new Et.ErrnoError(44);
              },
              mknod: function (t, n, r, o) {
                return lt.createNode(t, n, r, o);
              },
              rename: function (t, n, r) {
                var e;
                try {
                  e = Et.lookupNode(n, r);
                } catch (e) {}
                if (e) {
                  if (Et.isDir(t.mode))
                    for (var o in e.contents) throw new Et.ErrnoError(55);
                  Et.hashRemoveNode(e);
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
                var e = Et.lookupNode(t, n);
                for (var r in e.contents) throw new Et.ErrnoError(55);
                (delete t.contents[n], (t.ctime = t.mtime = Date.now()));
              },
              readdir: function (t) {
                return [".", ".."].concat(Object.keys(t.contents));
              },
              symlink: function (t, n, r) {
                var e = lt.createNode(t, n, 41471, 0);
                return ((e.link = r), e);
              },
              readlink: function (t) {
                if (!Et.isLink(t.mode)) throw new Et.ErrnoError(28);
                return t.link;
              },
            },
            stream_ops: {
              read: function (t, n, r, o, a) {
                var e = t.node.contents;
                if (a >= t.node.usedBytes) return 0;
                var i = Math.min(t.node.usedBytes - a, o);
                if ((v(i >= 0), i > 8 && e.subarray))
                  n.set(e.subarray(a, a + i), r);
                else for (var l = 0; l < i; l++) n[r + l] = e[a + l];
                return i;
              },
              write: function (t, n, r, o, a, i) {
                if (
                  (v(!(n instanceof ArrayBuffer)),
                  n.buffer === F.buffer && (i = !1),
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
                      v(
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
                  (lt.expandFileStorage(e, a + o),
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
                      Et.isFile(t.node.mode) &&
                      (e += t.node.usedBytes),
                  e < 0)
                )
                  throw new Et.ErrnoError(28);
                return e;
              },
              mmap: function (t, n, r, o, a) {
                if (!Et.isFile(t.node.mode)) throw new Et.ErrnoError(43);
                var e,
                  i,
                  l = t.node.contents;
                if (!(a & 2) && l && l.buffer === F.buffer)
                  ((i = !1), (e = l.byteOffset));
                else {
                  if (((i = !0), (e = it(n)), !e)) throw new Et.ErrnoError(48);
                  l &&
                    ((r > 0 || r + n < l.length) &&
                      (l.subarray
                        ? (l = l.subarray(r, r + n))
                        : (l = Array.prototype.slice.call(l, r, r + n))),
                    F.set(l, e));
                }
                return { ptr: e, allocated: i };
              },
              msync: function (t, n, r, o, a) {
                return (lt.stream_ops.write(t, n, 0, o, r, !1), 0);
              },
            },
          },
          st = function (t) {
            var e = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 },
              n = e[t];
            if (typeof n == "undefined")
              throw new Error("Unknown file open mode: " + t);
            return n;
          },
          ut = function (t, n) {
            var e = 0;
            return (t && (e |= 365), n && (e |= 146), e);
          },
          ct = function (t) {
            return Le(Vo(t));
          },
          dt = {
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
          mt = async function (t) {
            var e = await _(t);
            return (
              v(e, 'Loading data file "' + t + '" failed (no arrayBuffer).'),
              new Uint8Array(e)
            );
          },
          pt = function () {
            return Et.createDataFile.apply(Et, arguments);
          },
          _t = function (t) {
            for (var e = t; ; ) {
              if (!ht[t]) return t;
              t = e + Math.random();
            }
          },
          ft = 0,
          gt = null,
          ht = {},
          yt = null,
          Ct = function (t) {
            var e;
            if (
              (ft--,
              (e = o.monitorRunDependencies) == null || e.call(o, ft),
              v(t, "removeRunDependency requires an ID"),
              v(ht[t]),
              delete ht[t],
              ft == 0 && (yt !== null && (clearInterval(yt), (yt = null)), gt))
            ) {
              var n = gt;
              ((gt = null), n());
            }
          },
          bt = function (t) {
            var e;
            (ft++,
              (e = o.monitorRunDependencies) == null || e.call(o, ft),
              v(t, "addRunDependency requires an ID"),
              v(!ht[t]),
              (ht[t] = 1),
              yt === null &&
                globalThis.setInterval &&
                (yt = setInterval(function () {
                  if (C) {
                    (clearInterval(yt), (yt = null));
                    return;
                  }
                  var e = !1;
                  for (var t in ht)
                    (e || ((e = !0), h("still waiting on run dependencies:")),
                      h("dependency: " + t));
                  e && h("(end of list)");
                }, 1e4)));
          },
          vt = [],
          St = async function (t, n) {
            typeof Browser != "undefined" && Browser.init();
            for (var e of vt)
              if (e.canHandle(n))
                return (
                  v(
                    e.handle.constructor.name === "AsyncFunction",
                    "Filesystem plugin handlers must be async functions (See #24914)",
                  ),
                  e.handle(t, n)
                );
            return t;
          },
          Rt = async function (t, n, r, o, a, i, l, s) {
            var e = n ? Ye.resolve(Ke.join2(t, n)) : t,
              u = _t("cp " + e);
            bt(u);
            try {
              var c = r;
              (typeof r == "string" && (c = await mt(r)),
                (c = await St(c, e)),
                s == null || s(),
                i || pt(t, n, c, o, a, l));
            } finally {
              Ct(u);
            }
          },
          Lt = function (t, n, r, o, a, i, l, s, u, c) {
            Rt(t, n, r, o, a, s, u, c).then(i).catch(l);
          },
          Et = {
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
              "use strict";
              function t(t) {
                var n;
                ((n = e.call(this, j ? ct(t) : "") || this),
                  (n.name = "ErrnoError"),
                  (n.errno = t));
                for (var r in dt)
                  if (dt[r] === t) {
                    n.code = r;
                    break;
                  }
                return n;
              }
              return (babelHelpers.inheritsLoose(t, e), t);
            })(babelHelpers.wrapNativeSuper(Error)),
            FSStream: (function () {
              "use strict";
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
              "use strict";
              function e(e, t, n, r) {
                ((this.node_ops = {}),
                  (this.stream_ops = {}),
                  (this.readMode = 365),
                  (this.writeMode = 146),
                  (this.mounted = null),
                  e || (e = this),
                  (this.parent = e),
                  (this.mount = e.mount),
                  (this.id = Et.nextInode++),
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
                    return Et.isDir(this.mode);
                  },
                },
                {
                  key: "isDevice",
                  get: function () {
                    return Et.isChrdev(this.mode);
                  },
                },
              ]);
            })(),
            lookupPath: function (t, n) {
              var e, r;
              if ((n === void 0 && (n = {}), !t)) throw new Et.ErrnoError(44);
              ((r = (e = n).follow_mount) != null || (e.follow_mount = !0),
                Ke.isAbs(t) || (t = Et.cwd() + "/" + t));
              e: for (var o = 0; o < 40; o++) {
                for (
                  var a = t.split("/").filter(function (e) {
                      return !!e;
                    }),
                    i = Et.root,
                    l = "/",
                    s = 0;
                  s < a.length;
                  s++
                ) {
                  var u = s === a.length - 1;
                  if (u && n.parent) break;
                  if (a[s] !== ".") {
                    if (a[s] === "..") {
                      if (((l = Ke.dirname(l)), Et.isRoot(i))) {
                        ((t = l + "/" + a.slice(s + 1).join("/")), o--);
                        continue e;
                      } else i = i.parent;
                      continue;
                    }
                    l = Ke.join2(l, a[s]);
                    try {
                      i = Et.lookupNode(i, a[s]);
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
                      (Et.isMountpoint(i) &&
                        (!u || n.follow_mount) &&
                        (i = i.mounted.root),
                      Et.isLink(i.mode) && (!u || n.follow))
                    ) {
                      if (!i.node_ops.readlink) throw new Et.ErrnoError(52);
                      var c = i.node_ops.readlink(i);
                      (Ke.isAbs(c) || (c = Ke.dirname(l) + "/" + c),
                        (t = c + "/" + a.slice(s + 1).join("/")));
                      continue e;
                    }
                  }
                }
                return { path: l, node: i };
              }
              throw new Et.ErrnoError(32);
            },
            getPath: function (t) {
              for (var e; ; ) {
                if (Et.isRoot(t)) {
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
              return ((t + e) >>> 0) % Et.nameTable.length;
            },
            hashAddNode: function (t) {
              var e = Et.hashName(t.parent.id, t.name);
              ((t.name_next = Et.nameTable[e]), (Et.nameTable[e] = t));
            },
            hashRemoveNode: function (t) {
              var e = Et.hashName(t.parent.id, t.name);
              if (Et.nameTable[e] === t) Et.nameTable[e] = t.name_next;
              else
                for (var n = Et.nameTable[e]; n; ) {
                  if (n.name_next === t) {
                    n.name_next = t.name_next;
                    break;
                  }
                  n = n.name_next;
                }
            },
            lookupNode: function (t, n) {
              var e = Et.mayLookup(t);
              if (e) throw new Et.ErrnoError(e);
              for (
                var r = Et.hashName(t.id, n), o = Et.nameTable[r];
                o;
                o = o.name_next
              ) {
                var a = o.name;
                if (o.parent.id === t.id && a === n) return o;
              }
              return Et.lookup(t, n);
            },
            createNode: function (t, n, r, o) {
              v(typeof t == "object");
              var e = new Et.FSNode(t, n, r, o);
              return (Et.hashAddNode(e), e);
            },
            destroyNode: function (t) {
              Et.hashRemoveNode(t);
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
              return Et.ignorePermissions
                ? 0
                : (n.includes("r") && !(t.mode & 292)) ||
                    (n.includes("w") && !(t.mode & 146)) ||
                    (n.includes("x") && !(t.mode & 73))
                  ? 2
                  : 0;
            },
            mayLookup: function (t) {
              if (!Et.isDir(t.mode)) return 54;
              var e = Et.nodePermissions(t, "x");
              return e || (t.node_ops.lookup ? 0 : 2);
            },
            mayCreate: function (t, n) {
              if (!Et.isDir(t.mode)) return 54;
              try {
                var e = Et.lookupNode(t, n);
                return 20;
              } catch (e) {}
              return Et.nodePermissions(t, "wx");
            },
            mayDelete: function (t, n, r) {
              var e;
              try {
                e = Et.lookupNode(t, n);
              } catch (e) {
                return e.errno;
              }
              var o = Et.nodePermissions(t, "wx");
              if (o) return o;
              if (r) {
                if (!Et.isDir(e.mode)) return 54;
                if (Et.isRoot(e) || Et.getPath(e) === Et.cwd()) return 10;
              } else if (Et.isDir(e.mode)) return 31;
              return 0;
            },
            mayOpen: function (t, n) {
              return t
                ? Et.isLink(t.mode)
                  ? 32
                  : Et.isDir(t.mode) &&
                      (Et.flagsToPermissionString(n) !== "r" || n & 576)
                    ? 31
                    : Et.nodePermissions(t, Et.flagsToPermissionString(n))
                : 44;
            },
            checkOpExists: function (t, n) {
              if (!t) throw new Et.ErrnoError(n);
              return t;
            },
            MAX_OPEN_FDS: 4096,
            nextfd: function () {
              for (var e = 0; e <= Et.MAX_OPEN_FDS; e++)
                if (!Et.streams[e]) return e;
              throw new Et.ErrnoError(33);
            },
            getStreamChecked: function (t) {
              var e = Et.getStream(t);
              if (!e) throw new Et.ErrnoError(8);
              return e;
            },
            getStream: function (t) {
              return Et.streams[t];
            },
            createStream: function (t, n) {
              return (
                n === void 0 && (n = -1),
                v(n >= -1),
                (t = Object.assign(new Et.FSStream(), t)),
                n == -1 && (n = Et.nextfd()),
                (t.fd = n),
                (Et.streams[n] = t),
                t
              );
            },
            closeStream: function (t) {
              Et.streams[t] = null;
            },
            dupStream: function (t, n) {
              var e;
              n === void 0 && (n = -1);
              var r = Et.createStream(t, n);
              return (
                (e = r.stream_ops) == null || e.dup == null || e.dup(r),
                r
              );
            },
            doSetAttr: function (t, n, r) {
              var e = t == null ? void 0 : t.stream_ops.setattr,
                o = e ? t : n;
              (e != null || (e = n.node_ops.setattr),
                Et.checkOpExists(e, 63),
                e(o, r));
            },
            chrdev_stream_ops: {
              open: function (t) {
                var e = Et.getDevice(t.node.rdev);
                ((t.stream_ops = e.stream_ops),
                  t.stream_ops.open == null || t.stream_ops.open(t));
              },
              llseek: function () {
                throw new Et.ErrnoError(70);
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
              Et.devices[t] = { stream_ops: n };
            },
            getDevice: function (t) {
              return Et.devices[t];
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
                Et.syncFSRequests++,
                Et.syncFSRequests > 1 &&
                  h(
                    "warning: " +
                      Et.syncFSRequests +
                      " FS.syncfs operations in flight at once, probably just doing extra work",
                  ));
              var e = Et.getMounts(Et.root.mount),
                r = 0;
              function o(e) {
                return (v(Et.syncFSRequests > 0), Et.syncFSRequests--, n(e));
              }
              function a(t) {
                if (t) return a.errored ? void 0 : ((a.errored = !0), o(t));
                ++r >= e.length && o(null);
              }
              for (var i of e) i.type.syncfs ? i.type.syncfs(i, t, a) : a(null);
            },
            mount: function (t, n, r) {
              if (typeof t == "string") throw t;
              var e = r === "/",
                o = !r,
                a;
              if (e && Et.root) throw new Et.ErrnoError(10);
              if (!e && !o) {
                var i = Et.lookupPath(r, { follow_mount: !1 });
                if (((r = i.path), (a = i.node), Et.isMountpoint(a)))
                  throw new Et.ErrnoError(10);
                if (!Et.isDir(a.mode)) throw new Et.ErrnoError(54);
              }
              var l = { type: t, opts: n, mountpoint: r, mounts: [] },
                s = t.mount(l);
              return (
                (s.mount = l),
                (l.root = s),
                e
                  ? (Et.root = s)
                  : a && ((a.mounted = l), a.mount && a.mount.mounts.push(l)),
                s
              );
            },
            unmount: function (t) {
              var e = Et.lookupPath(t, { follow_mount: !1 });
              if (!Et.isMountpoint(e.node)) throw new Et.ErrnoError(28);
              var n = e.node,
                r = n.mounted,
                o = Et.getMounts(r);
              for (var a of Object.entries(Et.nameTable))
                for (var i = a[0], l = a[1]; l; ) {
                  var s = l.name_next;
                  (o.includes(l.mount) && Et.destroyNode(l), (l = s));
                }
              n.mounted = null;
              var u = n.mount.mounts.indexOf(r);
              (v(u !== -1), n.mount.mounts.splice(u, 1));
            },
            lookup: function (t, n) {
              return t.node_ops.lookup(t, n);
            },
            mknod: function (t, n, r) {
              var e = Et.lookupPath(t, { parent: !0 }),
                o = e.node,
                a = Ke.basename(t);
              if (!a) throw new Et.ErrnoError(28);
              if (a === "." || a === "..") throw new Et.ErrnoError(20);
              var i = Et.mayCreate(o, a);
              if (i) throw new Et.ErrnoError(i);
              if (!o.node_ops.mknod) throw new Et.ErrnoError(63);
              return o.node_ops.mknod(o, a, n, r);
            },
            statfs: function (t) {
              return Et.statfsNode(Et.lookupPath(t, { follow: !0 }).node);
            },
            statfsStream: function (t) {
              return Et.statfsNode(t.node);
            },
            statfsNode: function (t) {
              var e = {
                bsize: 4096,
                frsize: 4096,
                blocks: 1e6,
                bfree: 5e5,
                bavail: 5e5,
                files: Et.nextInode,
                ffree: Et.nextInode - 1,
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
                Et.mknod(t, n, 0)
              );
            },
            mkdir: function (t, n) {
              return (
                n === void 0 && (n = 511),
                (n &= 1023),
                (n |= 16384),
                Et.mknod(t, n, 0)
              );
            },
            mkdirTree: function (t, n) {
              var e = t.split("/"),
                r = "";
              for (var o of e)
                if (o) {
                  ((r || Ke.isAbs(t)) && (r += "/"), (r += o));
                  try {
                    Et.mkdir(r, n);
                  } catch (e) {
                    if (e.errno != 20) throw e;
                  }
                }
            },
            mkdev: function (t, n, r) {
              return (
                typeof r == "undefined" && ((r = n), (n = 438)),
                (n |= 8192),
                Et.mknod(t, n, r)
              );
            },
            symlink: function (t, n) {
              if (!Ye.resolve(t)) throw new Et.ErrnoError(44);
              var e = Et.lookupPath(n, { parent: !0 }),
                r = e.node;
              if (!r) throw new Et.ErrnoError(44);
              var o = Ke.basename(n),
                a = Et.mayCreate(r, o);
              if (a) throw new Et.ErrnoError(a);
              if (!r.node_ops.symlink) throw new Et.ErrnoError(63);
              return r.node_ops.symlink(r, o, t);
            },
            rename: function (t, n) {
              var e = Ke.dirname(t),
                r = Ke.dirname(n),
                o = Ke.basename(t),
                a = Ke.basename(n),
                i,
                l,
                s;
              if (
                ((i = Et.lookupPath(t, { parent: !0 })),
                (l = i.node),
                (i = Et.lookupPath(n, { parent: !0 })),
                (s = i.node),
                !l || !s)
              )
                throw new Et.ErrnoError(44);
              if (l.mount !== s.mount) throw new Et.ErrnoError(75);
              var u = Et.lookupNode(l, o),
                c = Ye.relative(t, r);
              if (c.charAt(0) !== ".") throw new Et.ErrnoError(28);
              if (((c = Ye.relative(n, e)), c.charAt(0) !== "."))
                throw new Et.ErrnoError(55);
              var d;
              try {
                d = Et.lookupNode(s, a);
              } catch (e) {}
              if (u !== d) {
                var m = Et.isDir(u.mode),
                  p = Et.mayDelete(l, o, m);
                if (p) throw new Et.ErrnoError(p);
                if (((p = d ? Et.mayDelete(s, a, m) : Et.mayCreate(s, a)), p))
                  throw new Et.ErrnoError(p);
                if (!l.node_ops.rename) throw new Et.ErrnoError(63);
                if (Et.isMountpoint(u) || (d && Et.isMountpoint(d)))
                  throw new Et.ErrnoError(10);
                if (s !== l && ((p = Et.nodePermissions(l, "w")), p))
                  throw new Et.ErrnoError(p);
                Et.hashRemoveNode(u);
                try {
                  (l.node_ops.rename(u, s, a), (u.parent = s));
                } catch (e) {
                  throw e;
                } finally {
                  Et.hashAddNode(u);
                }
              }
            },
            rmdir: function (t) {
              var e = Et.lookupPath(t, { parent: !0 }),
                n = e.node,
                r = Ke.basename(t),
                o = Et.lookupNode(n, r),
                a = Et.mayDelete(n, r, !0);
              if (a) throw new Et.ErrnoError(a);
              if (!n.node_ops.rmdir) throw new Et.ErrnoError(63);
              if (Et.isMountpoint(o)) throw new Et.ErrnoError(10);
              (n.node_ops.rmdir(n, r), Et.destroyNode(o));
            },
            readdir: function (t) {
              var e = Et.lookupPath(t, { follow: !0 }),
                n = e.node,
                r = Et.checkOpExists(n.node_ops.readdir, 54);
              return r(n);
            },
            unlink: function (t) {
              var e = Et.lookupPath(t, { parent: !0 }),
                n = e.node;
              if (!n) throw new Et.ErrnoError(44);
              var r = Ke.basename(t),
                o = Et.lookupNode(n, r),
                a = Et.mayDelete(n, r, !1);
              if (a) throw new Et.ErrnoError(a);
              if (!n.node_ops.unlink) throw new Et.ErrnoError(63);
              if (Et.isMountpoint(o)) throw new Et.ErrnoError(10);
              (n.node_ops.unlink(n, r), Et.destroyNode(o));
            },
            readlink: function (t) {
              var e = Et.lookupPath(t),
                n = e.node;
              if (!n) throw new Et.ErrnoError(44);
              if (!n.node_ops.readlink) throw new Et.ErrnoError(28);
              return n.node_ops.readlink(n);
            },
            stat: function (t, n) {
              var e = Et.lookupPath(t, { follow: !n }),
                r = e.node,
                o = Et.checkOpExists(r.node_ops.getattr, 63);
              return o(r);
            },
            fstat: function (t) {
              var e = Et.getStreamChecked(t),
                n = e.node,
                r = e.stream_ops.getattr,
                o = r ? e : n;
              return (
                r != null || (r = n.node_ops.getattr),
                Et.checkOpExists(r, 63),
                r(o)
              );
            },
            lstat: function (t) {
              return Et.stat(t, !0);
            },
            doChmod: function (t, n, r, o) {
              Et.doSetAttr(t, n, {
                mode: (r & 4095) | (n.mode & -4096),
                ctime: Date.now(),
                dontFollow: o,
              });
            },
            chmod: function (t, n, r) {
              var e;
              if (typeof t == "string") {
                var o = Et.lookupPath(t, { follow: !r });
                e = o.node;
              } else e = t;
              Et.doChmod(null, e, n, r);
            },
            lchmod: function (t, n) {
              Et.chmod(t, n, !0);
            },
            fchmod: function (t, n) {
              var e = Et.getStreamChecked(t);
              Et.doChmod(e, e.node, n, !1);
            },
            doChown: function (t, n, r) {
              Et.doSetAttr(t, n, { timestamp: Date.now(), dontFollow: r });
            },
            chown: function (t, n, r, o) {
              var e;
              if (typeof t == "string") {
                var a = Et.lookupPath(t, { follow: !o });
                e = a.node;
              } else e = t;
              Et.doChown(null, e, o);
            },
            lchown: function (t, n, r) {
              Et.chown(t, n, r, !0);
            },
            fchown: function (t, n, r) {
              var e = Et.getStreamChecked(t);
              Et.doChown(e, e.node, !1);
            },
            doTruncate: function (t, n, r) {
              if (Et.isDir(n.mode)) throw new Et.ErrnoError(31);
              if (!Et.isFile(n.mode)) throw new Et.ErrnoError(28);
              var e = Et.nodePermissions(n, "w");
              if (e) throw new Et.ErrnoError(e);
              Et.doSetAttr(t, n, { size: r, timestamp: Date.now() });
            },
            truncate: function (t, n) {
              if (n < 0) throw new Et.ErrnoError(28);
              var e;
              if (typeof t == "string") {
                var r = Et.lookupPath(t, { follow: !0 });
                e = r.node;
              } else e = t;
              Et.doTruncate(null, e, n);
            },
            ftruncate: function (t, n) {
              var e = Et.getStreamChecked(t);
              if (n < 0 || (e.flags & 2097155) === 0)
                throw new Et.ErrnoError(28);
              Et.doTruncate(e, e.node, n);
            },
            utime: function (t, n, r) {
              var e = Et.lookupPath(t, { follow: !0 }),
                o = e.node,
                a = Et.checkOpExists(o.node_ops.setattr, 63);
              a(o, { atime: n, mtime: r });
            },
            open: function (t, n, r) {
              if ((r === void 0 && (r = 438), t === ""))
                throw new Et.ErrnoError(44);
              ((n = typeof n == "string" ? st(n) : n),
                n & 64 ? (r = (r & 4095) | 32768) : (r = 0));
              var e, a;
              if (typeof t == "object") e = t;
              else {
                a = t.endsWith("/");
                var i = Et.lookupPath(t, {
                  follow: !(n & 131072),
                  noent_okay: !0,
                });
                ((e = i.node), (t = i.path));
              }
              var l = !1;
              if (n & 64)
                if (e) {
                  if (n & 128) throw new Et.ErrnoError(20);
                } else {
                  if (a) throw new Et.ErrnoError(31);
                  ((e = Et.mknod(t, r | 511, 0)), (l = !0));
                }
              if (!e) throw new Et.ErrnoError(44);
              if (
                (Et.isChrdev(e.mode) && (n &= -513),
                n & 65536 && !Et.isDir(e.mode))
              )
                throw new Et.ErrnoError(54);
              if (!l) {
                var s = Et.mayOpen(e, n);
                if (s) throw new Et.ErrnoError(s);
              }
              (n & 512 && !l && Et.truncate(e, 0), (n &= -131713));
              var u = Et.createStream({
                node: e,
                path: Et.getPath(e),
                flags: n,
                seekable: !0,
                position: 0,
                stream_ops: e.stream_ops,
                ungotten: [],
                error: !1,
              });
              return (
                u.stream_ops.open && u.stream_ops.open(u),
                l && Et.chmod(e, r & 511),
                o.logReadFiles &&
                  !(n & 1) &&
                  (t in Et.readFiles || (Et.readFiles[t] = 1)),
                u
              );
            },
            close: function (t) {
              if (Et.isClosed(t)) throw new Et.ErrnoError(8);
              t.getdents && (t.getdents = null);
              try {
                t.stream_ops.close && t.stream_ops.close(t);
              } catch (e) {
                throw e;
              } finally {
                Et.closeStream(t.fd);
              }
              t.fd = null;
            },
            isClosed: function (t) {
              return t.fd === null;
            },
            llseek: function (t, n, r) {
              if (Et.isClosed(t)) throw new Et.ErrnoError(8);
              if (!t.seekable || !t.stream_ops.llseek)
                throw new Et.ErrnoError(70);
              if (r != 0 && r != 1 && r != 2) throw new Et.ErrnoError(28);
              return (
                (t.position = t.stream_ops.llseek(t, n, r)),
                (t.ungotten = []),
                t.position
              );
            },
            read: function (t, n, r, o, a) {
              if ((v(r >= 0), o < 0 || a < 0)) throw new Et.ErrnoError(28);
              if (Et.isClosed(t)) throw new Et.ErrnoError(8);
              if ((t.flags & 2097155) === 1) throw new Et.ErrnoError(8);
              if (Et.isDir(t.node.mode)) throw new Et.ErrnoError(31);
              if (!t.stream_ops.read) throw new Et.ErrnoError(28);
              var e = typeof a != "undefined";
              if (!e) a = t.position;
              else if (!t.seekable) throw new Et.ErrnoError(70);
              var i = t.stream_ops.read(t, n, r, o, a);
              return (e || (t.position += i), i);
            },
            write: function (t, n, r, o, a, i) {
              if ((v(r >= 0), o < 0 || a < 0)) throw new Et.ErrnoError(28);
              if (Et.isClosed(t)) throw new Et.ErrnoError(8);
              if ((t.flags & 2097155) === 0) throw new Et.ErrnoError(8);
              if (Et.isDir(t.node.mode)) throw new Et.ErrnoError(31);
              if (!t.stream_ops.write) throw new Et.ErrnoError(28);
              t.seekable && t.flags & 1024 && Et.llseek(t, 0, 2);
              var e = typeof a != "undefined";
              if (!e) a = t.position;
              else if (!t.seekable) throw new Et.ErrnoError(70);
              var l = t.stream_ops.write(t, n, r, o, a, i);
              return (e || (t.position += l), l);
            },
            mmap: function (t, n, r, o, a) {
              if ((o & 2) !== 0 && (a & 2) === 0 && (t.flags & 2097155) !== 2)
                throw new Et.ErrnoError(2);
              if ((t.flags & 2097155) === 1) throw new Et.ErrnoError(2);
              if (!t.stream_ops.mmap) throw new Et.ErrnoError(43);
              if (!n) throw new Et.ErrnoError(28);
              return t.stream_ops.mmap(t, n, r, o, a);
            },
            msync: function (t, n, r, o, a) {
              return (
                v(r >= 0),
                t.stream_ops.msync ? t.stream_ops.msync(t, n, r, o, a) : 0
              );
            },
            ioctl: function (t, n, r) {
              if (!t.stream_ops.ioctl) throw new Et.ErrnoError(59);
              return t.stream_ops.ioctl(t, n, r);
            },
            readFile: function (t, n) {
              (n === void 0 && (n = {}),
                (n.flags = n.flags || 0),
                (n.encoding = n.encoding || "binary"),
                n.encoding !== "utf8" &&
                  n.encoding !== "binary" &&
                  J('Invalid encoding type "' + n.encoding + '"'));
              var e = Et.open(t, n.flags),
                r = Et.stat(t),
                o = r.size,
                a = new Uint8Array(o);
              return (
                Et.read(e, a, 0, o, 0),
                n.encoding === "utf8" && (a = Re(a)),
                Et.close(e),
                a
              );
            },
            writeFile: function (t, n, r) {
              (r === void 0 && (r = {}), (r.flags = r.flags || 577));
              var e = Et.open(t, r.flags, r.mode);
              (typeof n == "string" && (n = new Uint8Array(tt(n, !0))),
                ArrayBuffer.isView(n)
                  ? Et.write(e, n, 0, n.byteLength, void 0, r.canOwn)
                  : J("Unsupported data type"),
                Et.close(e));
            },
            cwd: function () {
              return Et.currentPath;
            },
            chdir: function (t) {
              var e = Et.lookupPath(t, { follow: !0 });
              if (e.node === null) throw new Et.ErrnoError(44);
              if (!Et.isDir(e.node.mode)) throw new Et.ErrnoError(54);
              var n = Et.nodePermissions(e.node, "x");
              if (n) throw new Et.ErrnoError(n);
              Et.currentPath = e.path;
            },
            createDefaultDirectories: function () {
              (Et.mkdir("/tmp"), Et.mkdir("/home"), Et.mkdir("/home/web_user"));
            },
            createDefaultDevices: function () {
              (Et.mkdir("/dev"),
                Et.registerDevice(Et.makedev(1, 3), {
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
                Et.mkdev("/dev/null", Et.makedev(1, 3)),
                rt.register(Et.makedev(5, 0), rt.default_tty_ops),
                rt.register(Et.makedev(6, 0), rt.default_tty1_ops),
                Et.mkdev("/dev/tty", Et.makedev(5, 0)),
                Et.mkdev("/dev/tty1", Et.makedev(6, 0)));
              var e = new Uint8Array(1024),
                t = 0,
                n = function () {
                  return (t === 0 && (Xe(e), (t = e.byteLength)), e[--t]);
                };
              (Et.createDevice("/dev", "random", n),
                Et.createDevice("/dev", "urandom", n),
                Et.mkdir("/dev/shm"),
                Et.mkdir("/dev/shm/tmp"));
            },
            createSpecialDirectories: function () {
              Et.mkdir("/proc");
              var e = Et.mkdir("/proc/self");
              (Et.mkdir("/proc/self/fd"),
                Et.mount(
                  {
                    mount: function () {
                      var t = Et.createNode(e, "fd", 16895, 73);
                      return (
                        (t.stream_ops = { llseek: lt.stream_ops.llseek }),
                        (t.node_ops = {
                          lookup: function (t, n) {
                            var e = +n,
                              r = Et.getStreamChecked(e),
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
                            return Array.from(Et.streams.entries())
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
                ? Et.createDevice("/dev", "stdin", t)
                : Et.symlink("/dev/tty", "/dev/stdin"),
                n
                  ? Et.createDevice("/dev", "stdout", null, n)
                  : Et.symlink("/dev/tty", "/dev/stdout"),
                r
                  ? Et.createDevice("/dev", "stderr", null, r)
                  : Et.symlink("/dev/tty1", "/dev/stderr"));
              var e = Et.open("/dev/stdin", 0),
                o = Et.open("/dev/stdout", 1),
                a = Et.open("/dev/stderr", 1);
              (v(e.fd === 0, "invalid handle for stdin (" + e.fd + ")"),
                v(o.fd === 1, "invalid handle for stdout (" + o.fd + ")"),
                v(a.fd === 2, "invalid handle for stderr (" + a.fd + ")"));
            },
            staticInit: function () {
              ((Et.nameTable = new Array(4096)),
                Et.mount(lt, {}, "/"),
                Et.createDefaultDirectories(),
                Et.createDefaultDevices(),
                Et.createSpecialDirectories(),
                (Et.filesystems = { MEMFS: lt }));
            },
            init: function (t, n, r) {
              (v(
                !Et.initialized,
                "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)",
              ),
                (Et.initialized = !0),
                t != null || (t = o.stdin),
                n != null || (n = o.stdout),
                r != null || (r = o.stderr),
                Et.createStandardStreams(t, n, r));
            },
            quit: function () {
              ((Et.initialized = !1), Fo(0));
              for (var e of Et.streams) e && Et.close(e);
            },
            findObject: function (t, n) {
              var e = Et.analyzePath(t, n);
              return e.exists ? e.object : null;
            },
            analyzePath: function (t, n) {
              try {
                var e = Et.lookupPath(t, { follow: !n });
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
                var e = Et.lookupPath(t, { parent: !0 });
                ((r.parentExists = !0),
                  (r.parentPath = e.path),
                  (r.parentObject = e.node),
                  (r.name = Ke.basename(t)),
                  (e = Et.lookupPath(t, { follow: !n })),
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
              t = typeof t == "string" ? t : Et.getPath(t);
              for (var e = n.split("/").reverse(); e.length; ) {
                var a = e.pop();
                if (a) {
                  var i = Ke.join2(t, a);
                  try {
                    Et.mkdir(i);
                  } catch (e) {
                    if (e.errno != 20) throw e;
                  }
                  t = i;
                }
              }
              return i;
            },
            createFile: function (t, n, r, o, a) {
              var e = Ke.join2(typeof t == "string" ? t : Et.getPath(t), n),
                i = ut(o, a);
              return Et.create(e, i);
            },
            createDataFile: function (t, n, r, o, a, i) {
              var e = n;
              t &&
                ((t = typeof t == "string" ? t : Et.getPath(t)),
                (e = n ? Ke.join2(t, n) : t));
              var l = ut(o, a),
                s = Et.create(e, l);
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
                Et.chmod(s, l | 146);
                var m = Et.open(s, 577);
                (Et.write(m, r, 0, r.length, 0, i),
                  Et.close(m),
                  Et.chmod(s, l));
              }
            },
            createDevice: function (t, n, r, o) {
              var e,
                a,
                i = Ke.join2(typeof t == "string" ? t : Et.getPath(t), n),
                l = ut(!!r, !!o);
              (a = (e = Et.createDevice).major) != null || (e.major = 64);
              var s = Et.makedev(Et.createDevice.major++, 0);
              return (
                Et.registerDevice(s, {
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
                        throw new Et.ErrnoError(29);
                      }
                      if (s === void 0 && e === 0) throw new Et.ErrnoError(6);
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
                        throw new Et.ErrnoError(29);
                      }
                    return (a && (t.node.mtime = t.node.ctime = Date.now()), e);
                  },
                }),
                Et.mkdev(i, l, s)
              );
            },
            forceLoadFile: function (t) {
              if (t.isDevice || t.isFolder || t.link || t.contents) return !0;
              if (globalThis.XMLHttpRequest)
                J(
                  "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                );
              else
                try {
                  t.contents = f(t.url);
                } catch (e) {
                  throw new Et.ErrnoError(29);
                }
            },
            createLazyFile: function (t, n, r, o, a) {
              var e = (function () {
                "use strict";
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
                        J("Couldn't load " + r + ". Status: " + e.status));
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
                          J(
                            "invalid range (" +
                              n +
                              ", " +
                              o +
                              ") or no bytes requested!",
                          ),
                          o > t - 1 &&
                            J(
                              "only " +
                                t +
                                " bytes available! programmer error!",
                            ));
                        var e = new XMLHttpRequest();
                        return (
                          e.open("GET", r, !1),
                          t !== i &&
                            e.setRequestHeader("Range", "bytes=" + n + "-" + o),
                          (e.responseType = "arraybuffer"),
                          e.overrideMimeType &&
                            e.overrideMimeType(
                              "text/plain; charset=x-user-defined",
                            ),
                          e.send(null),
                          (e.status >= 200 && e.status < 300) ||
                            e.status === 304 ||
                            J("Couldn't load " + r + ". Status: " + e.status),
                          e.response !== void 0
                            ? new Uint8Array(e.response || [])
                            : tt(e.responseText || "", !0)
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
                        typeof s.chunks[e] == "undefined" && J("doXHR failed!"),
                        s.chunks[e]
                      );
                    }),
                      (a || !t) &&
                        ((i = t = 1),
                        (t = this.getter(0).length),
                        (i = t),
                        g(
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
                J(
                  "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc",
                );
                var i = new e(),
                  l = { isDevice: !1, contents: i };
              } else var l = { isDevice: !1, url: r };
              var s = Et.createFile(t, n, l, o, a);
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
                    return (Et.forceLoadFile(s), t.apply(void 0, arguments));
                  };
                };
              for (var d of Object.entries(s.stream_ops)) c();
              function m(e, t, n, r, o) {
                var a = e.node.contents;
                if (o >= a.length) return 0;
                var i = Math.min(a.length - o, r);
                if ((v(i >= 0), a.slice))
                  for (var l = 0; l < i; l++) t[n + l] = a[o + l];
                else for (var l = 0; l < i; l++) t[n + l] = a.get(o + l);
                return i;
              }
              return (
                (u.read = function (e, t, n, r, o) {
                  return (Et.forceLoadFile(s), m(e, t, n, r, o));
                }),
                (u.mmap = function (e, t, n, r, o) {
                  Et.forceLoadFile(s);
                  var a = it(t);
                  if (!a) throw new Et.ErrnoError(48);
                  return (m(e, F, a, t, n), { ptr: a, allocated: !0 });
                }),
                (s.stream_ops = u),
                s
              );
            },
            absolutePath: function () {
              J(
                "FS.absolutePath has been removed; use PATH_FS.resolve instead",
              );
            },
            createFolder: function () {
              J("FS.createFolder has been removed; use FS.mkdir instead");
            },
            createLink: function () {
              J("FS.createLink has been removed; use FS.symlink instead");
            },
            joinPath: function () {
              J("FS.joinPath has been removed; use PATH.join instead");
            },
            mmapAlloc: function () {
              J(
                "FS.mmapAlloc has been replaced by the top level function mmapAlloc",
              );
            },
            standardizePath: function () {
              J(
                "FS.standardizePath has been removed; use PATH.normalize instead",
              );
            },
          },
          kt = {
            DEFAULT_POLLMASK: 5,
            calculateAt: function (t, n, r) {
              if (Ke.isAbs(n)) return n;
              var e;
              if (t === -100) e = Et.cwd();
              else {
                var o = kt.getStreamFromFD(t);
                e = o.path;
              }
              if (n.length == 0) {
                if (!r) throw new Et.ErrnoError(44);
                return e;
              }
              return e + "/" + n;
            },
            writeStat: function (t, n) {
              ((U[t >> 2] = n.dev),
                (U[(t + 4) >> 2] = n.mode),
                (U[(t + 8) >> 2] = n.nlink),
                (U[(t + 12) >> 2] = n.uid),
                (U[(t + 16) >> 2] = n.gid),
                (U[(t + 20) >> 2] = n.rdev),
                (G[(t + 24) >> 3] = BigInt(n.size)),
                (q[(t + 32) >> 2] = 4096),
                (q[(t + 36) >> 2] = n.blocks));
              var e = n.atime.getTime(),
                r = n.mtime.getTime(),
                o = n.ctime.getTime();
              return (
                (G[(t + 40) >> 3] = BigInt(Math.floor(e / 1e3))),
                (U[(t + 48) >> 2] = (e % 1e3) * 1e3 * 1e3),
                (G[(t + 56) >> 3] = BigInt(Math.floor(r / 1e3))),
                (U[(t + 64) >> 2] = (r % 1e3) * 1e3 * 1e3),
                (G[(t + 72) >> 3] = BigInt(Math.floor(o / 1e3))),
                (U[(t + 80) >> 2] = (o % 1e3) * 1e3 * 1e3),
                (G[(t + 88) >> 3] = BigInt(n.ino)),
                0
              );
            },
            writeStatFs: function (t, n) {
              ((U[(t + 4) >> 2] = n.bsize),
                (U[(t + 60) >> 2] = n.bsize),
                (G[(t + 8) >> 3] = BigInt(n.blocks)),
                (G[(t + 16) >> 3] = BigInt(n.bfree)),
                (G[(t + 24) >> 3] = BigInt(n.bavail)),
                (G[(t + 32) >> 3] = BigInt(n.files)),
                (G[(t + 40) >> 3] = BigInt(n.ffree)),
                (U[(t + 48) >> 2] = n.fsid),
                (U[(t + 64) >> 2] = n.flags),
                (U[(t + 56) >> 2] = n.namelen));
            },
            doMsync: function (t, n, r, o, a) {
              if (!Et.isFile(n.node.mode)) throw new Et.ErrnoError(43);
              if (o & 2) return 0;
              var e = O.slice(t, t + r);
              Et.msync(n, e, a, r, o);
            },
            getStreamFromFD: function (t) {
              var e = Et.getStreamChecked(t);
              return e;
            },
            varargs: void 0,
            getStr: function (t) {
              var e = Le(t);
              return e;
            },
          };
        function It(e, t, n) {
          kt.varargs = n;
          try {
            var r = kt.getStreamFromFD(e);
            switch (t) {
              case 0: {
                var o = ze();
                if (o < 0) return -28;
                for (; Et.streams[o]; ) o++;
                var a;
                return ((a = Et.dupStream(r, o)), a.fd);
              }
              case 1:
              case 2:
                return 0;
              case 3:
                return r.flags;
              case 4: {
                var o = ze();
                return ((r.flags |= o), 0);
              }
              case 12: {
                var o = je(),
                  i = 0;
                return ((B[(o + i) >> 1] = 2), 0);
              }
              case 13:
              case 14:
                return 0;
            }
            return -28;
          } catch (e) {
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Tt(e, t, n) {
          kt.varargs = n;
          try {
            var r = kt.getStreamFromFD(e);
            switch (t) {
              case 21509:
                return r.tty ? 0 : -59;
              case 21505: {
                if (!r.tty) return -59;
                if (r.tty.ops.ioctl_tcgets) {
                  var o = r.tty.ops.ioctl_tcgets(r),
                    a = je();
                  ((q[a >> 2] = o.c_iflag || 0),
                    (q[(a + 4) >> 2] = o.c_oflag || 0),
                    (q[(a + 8) >> 2] = o.c_cflag || 0),
                    (q[(a + 12) >> 2] = o.c_lflag || 0));
                  for (var i = 0; i < 32; i++) F[a + i + 17] = o.c_cc[i] || 0;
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
                    var a = je(),
                      l = q[a >> 2],
                      s = q[(a + 4) >> 2],
                      u = q[(a + 8) >> 2],
                      c = q[(a + 12) >> 2],
                      d = [],
                      i = 0;
                    i < 32;
                    i++
                  )
                    d.push(F[a + i + 17]);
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
                var a = je();
                return ((q[a >> 2] = 0), 0);
              }
              case 21520:
                return r.tty ? -28 : -59;
              case 21537:
              case 21531: {
                var a = je();
                return Et.ioctl(r, t, a);
              }
              case 21523: {
                if (!r.tty) return -59;
                if (r.tty.ops.ioctl_tiocgwinsz) {
                  var m = r.tty.ops.ioctl_tiocgwinsz(r.tty),
                    a = je();
                  ((B[a >> 1] = m[0]), (B[(a + 2) >> 1] = m[1]));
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
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Dt(e, t, n, r) {
          kt.varargs = r;
          try {
            ((t = kt.getStr(t)), (t = kt.calculateAt(e, t)));
            var o = r ? ze() : 0;
            return Et.open(t, n, o).fd;
          } catch (e) {
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        var xt = function () {
            return J("native code called abort()");
          },
          $t = function (t) {
            for (var e = ""; ; ) {
              var n = O[t++];
              if (!n) return e;
              e += String.fromCharCode(n);
            }
          },
          Pt = {},
          Nt = {},
          Mt = {},
          wt = (function (e) {
            "use strict";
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
          At = function (t) {
            throw new wt(t);
          };
        function Ft(e, t, n) {
          n === void 0 && (n = {});
          var r = t.name;
          if (
            (e ||
              At(
                'type "' + r + '" must have a positive integer typeid pointer',
              ),
            Object.prototype.hasOwnProperty.call(Nt, e))
          ) {
            if (n.ignoreDuplicateRegistrations) return;
            At("Cannot register type '" + r + "' twice");
          }
          if (
            ((Nt[e] = t),
            delete Mt[e],
            Object.prototype.hasOwnProperty.call(Pt, e))
          ) {
            var o = Pt[e];
            (delete Pt[e],
              o.forEach(function (e) {
                return e();
              }));
          }
        }
        function Ot(e, t, n) {
          return (n === void 0 && (n = {}), Ft(e, t, n));
        }
        var Bt = function (t, n, r) {
            switch (n) {
              case 1:
                return r
                  ? function (e) {
                      return F[e];
                    }
                  : function (e) {
                      return O[e];
                    };
              case 2:
                return r
                  ? function (e) {
                      return B[e >> 1];
                    }
                  : function (e) {
                      return W[e >> 1];
                    };
              case 4:
                return r
                  ? function (e) {
                      return q[e >> 2];
                    }
                  : function (e) {
                      return U[e >> 2];
                    };
              case 8:
                return r
                  ? function (e) {
                      return G[e >> 3];
                    }
                  : function (e) {
                      return z[e >> 3];
                    };
              default:
                throw new TypeError("invalid integer width (" + n + "): " + t);
            }
          },
          Wt = function (t) {
            if (t === null) return "null";
            var e = typeof t;
            return e === "object" || e === "array" || e === "function"
              ? t.toString()
              : "" + t;
          },
          qt = function (t, n, r, o) {
            if (n < r || n > o)
              throw new TypeError(
                'Passing a number "' +
                  Wt(n) +
                  '" from JS side to C/C++ side to an argument of type "' +
                  t +
                  '", which is outside the valid range [' +
                  r +
                  ", " +
                  o +
                  "]!",
              );
          },
          Ut = function (t, r, o, a, i) {
            r = $t(r);
            var e = a === BigInt(0),
              l = function (t) {
                return t;
              };
            if (e) {
              var s = o * 8;
              ((l = function (t) {
                return BigInt.asUintN(s, t);
              }),
                (i = l(i)));
            }
            Ot(t, {
              name: r,
              fromWireType: l,
              toWireType: function (t, o) {
                if (typeof o == "number") o = BigInt(o);
                else if (typeof o != "bigint")
                  throw new TypeError(
                    'Cannot convert "' + Wt(o) + '" to ' + n.name,
                  );
                return (qt(r, o, a, i), o);
              },
              readValueFromPointer: Bt(r, o, !e),
              destructorFunction: null,
            });
          },
          Vt = function (t, n, r, o) {
            ((n = $t(n)),
              Ot(t, {
                name: n,
                fromWireType: function (t) {
                  return !!t;
                },
                toWireType: function (t, n) {
                  return n ? r : o;
                },
                readValueFromPointer: function (t) {
                  return this.fromWireType(O[t]);
                },
                destructorFunction: null,
              }));
          },
          Ht = function (t) {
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
          Gt = function (t) {
            function e(e) {
              return e.$$.ptrType.registeredClass.name;
            }
            At(e(t) + " instance already deleted");
          },
          zt = !1,
          jt = function (t) {},
          Kt = function (t) {
            t.smartPtr
              ? t.smartPtrType.rawDestructor(t.smartPtr)
              : t.ptrType.registeredClass.rawDestructor(t.ptr);
          },
          Qt = function (t) {
            t.count.value -= 1;
            var e = t.count.value === 0;
            e && Kt(t);
          },
          Xt = function (t, n, r) {
            if (n === r) return t;
            if (r.baseClass === void 0) return null;
            var e = Xt(t, n, r.baseClass);
            return e === null ? null : r.downcast(e);
          },
          Yt = {},
          Jt = {},
          Zt = function (t, n) {
            for (
              n === void 0 && At("ptr should not be undefined");
              t.baseClass;
            )
              ((n = t.upcast(n)), (t = t.baseClass));
            return n;
          },
          en = function (t, n) {
            return ((n = Zt(t, n)), Jt[n]);
          },
          tn = (function (e) {
            "use strict";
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
          nn = function (t) {
            throw new tn(t);
          },
          rn = function (t, n) {
            (!n.ptrType || !n.ptr) &&
              nn("makeClassHandle requires ptr and ptrType");
            var e = !!n.smartPtrType,
              r = !!n.smartPtr;
            return (
              e !== r && nn("Both smartPtrType and smartPtr must be specified"),
              (n.count = { value: 1 }),
              an(Object.create(t, { $$: { value: n, writable: !0 } }))
            );
          };
        function on(e) {
          var t = this.getPointee(e);
          if (!t) return (this.destructor(e), null);
          var n = en(this.registeredClass, t);
          if (n !== void 0) {
            if (n.$$.count.value === 0)
              return ((n.$$.ptr = t), (n.$$.smartPtr = e), n.clone());
            var r = n.clone();
            return (this.destructor(e), r);
          }
          function o() {
            return this.isSmartPointer
              ? rn(this.registeredClass.instancePrototype, {
                  ptrType: this.pointeeType,
                  ptr: t,
                  smartPtrType: this,
                  smartPtr: e,
                })
              : rn(this.registeredClass.instancePrototype, {
                  ptrType: this,
                  ptr: e,
                });
          }
          var a = this.registeredClass.getActualType(t),
            i = Yt[a];
          if (!i) return o.call(this);
          var l;
          this.isConst ? (l = i.constPointerType) : (l = i.pointerType);
          var s = Xt(t, this.registeredClass, l.registeredClass);
          return s === null
            ? o.call(this)
            : this.isSmartPointer
              ? rn(l.registeredClass.instancePrototype, {
                  ptrType: l,
                  ptr: s,
                  smartPtrType: this,
                  smartPtr: e,
                })
              : rn(l.registeredClass.instancePrototype, { ptrType: l, ptr: s });
        }
        var an = function (t) {
            return globalThis.FinalizationRegistry
              ? ((zt = new FinalizationRegistry(function (e) {
                  (e.leakWarning, Qt(e.$$));
                })),
                (an = function (t) {
                  var e = t.$$,
                    n = !!e.smartPtr;
                  if (n) {
                    var r = { $$: e },
                      o = e.ptrType.registeredClass,
                      a = new Error(
                        "Embind found a leaked C++ instance " +
                          o.name +
                          " <" +
                          ge(e.ptr) +
                          `>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`,
                      );
                    ("captureStackTrace" in Error &&
                      Error.captureStackTrace(a, on),
                      (r.leakWarning = a.stack.replace(/^Error: /, "")),
                      zt.register(t, r, t));
                  }
                  return t;
                }),
                (jt = function (t) {
                  return zt.unregister(t);
                }),
                an(t))
              : ((an = function (t) {
                  return t;
                }),
                t);
          },
          ln = [],
          sn = function () {
            for (; ln.length; ) {
              var e = ln.pop();
              ((e.$$.deleteScheduled = !1), e.delete());
            }
          },
          un,
          cn = function () {
            var e = dn.prototype;
            Object.assign(e, {
              isAliasOf: function (t) {
                if (!(this instanceof dn) || !(t instanceof dn)) return !1;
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
                if ((this.$$.ptr || Gt(this), this.$$.preservePointerOnDelete))
                  return ((this.$$.count.value += 1), this);
                var e = an(
                  Object.create(Object.getPrototypeOf(this), {
                    $$: { value: Ht(this.$$) },
                  }),
                );
                return (
                  (e.$$.count.value += 1),
                  (e.$$.deleteScheduled = !1),
                  e
                );
              },
              delete: function () {
                (this.$$.ptr || Gt(this),
                  this.$$.deleteScheduled &&
                    !this.$$.preservePointerOnDelete &&
                    At("Object already scheduled for deletion"),
                  jt(this),
                  Qt(this.$$),
                  this.$$.preservePointerOnDelete ||
                    ((this.$$.smartPtr = void 0), (this.$$.ptr = void 0)));
              },
              isDeleted: function () {
                return !this.$$.ptr;
              },
              deleteLater: function () {
                return (
                  this.$$.ptr || Gt(this),
                  this.$$.deleteScheduled &&
                    !this.$$.preservePointerOnDelete &&
                    At("Object already scheduled for deletion"),
                  ln.push(this),
                  ln.length === 1 && un && un(sn),
                  (this.$$.deleteScheduled = !0),
                  this
                );
              },
            });
            var t = typeof Symbol == "function" ? Symbol.dispose : "@@dispose";
            t && (e[t] = e.delete);
          };
        function dn() {}
        var mn = function (t, n) {
            return Object.defineProperty(n, "name", { value: t });
          },
          pn = function (t, n, r) {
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
                    At(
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
          _n = function (t, n, r) {
            Object.prototype.hasOwnProperty.call(o, t)
              ? ((r === void 0 ||
                  (o[t].overloadTable !== void 0 &&
                    o[t].overloadTable[r] !== void 0)) &&
                  At("Cannot register public name '" + t + "' twice"),
                pn(o, t, t),
                Object.prototype.hasOwnProperty.call(o[t].overloadTable, r) &&
                  At(
                    "Cannot register multiple overloads of a function with the same number of arguments (" +
                      r +
                      ")!",
                  ),
                (o[t].overloadTable[r] = n))
              : ((o[t] = n), (o[t].argCount = r));
          },
          fn = 48,
          gn = 57,
          hn = function (t) {
            (v(typeof t == "string"), (t = t.replace(/[^a-zA-Z0-9_]/g, "$")));
            var e = t.charCodeAt(0);
            return e >= fn && e <= gn ? "_" + t : t;
          };
        function yn(e, t, n, r, o, a, i, l) {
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
        var Cn = function (t, n, r) {
          for (; n !== r; )
            (n.upcast ||
              At(
                "Expected null or instance of " +
                  r.name +
                  ", got an instance of " +
                  n.name,
              ),
              (t = n.upcast(t)),
              (n = n.baseClass));
          return t;
        };
        function bn(e, t) {
          if (t === null)
            return (
              this.isReference && At("null is not a valid " + this.name),
              0
            );
          (t.$$ || At('Cannot pass "' + Wt(t) + '" as a ' + this.name),
            t.$$.ptr ||
              At(
                "Cannot pass deleted object as a pointer of type " + this.name,
              ));
          var n = t.$$.ptrType.registeredClass,
            r = Cn(t.$$.ptr, n, this.registeredClass);
          return r;
        }
        function vn(e, t) {
          var n;
          if (t === null)
            return (
              this.isReference && At("null is not a valid " + this.name),
              this.isSmartPointer
                ? ((n = this.rawConstructor()),
                  e !== null && e.push(this.rawDestructor, n),
                  n)
                : 0
            );
          ((!t || !t.$$) && At('Cannot pass "' + Wt(t) + '" as a ' + this.name),
            t.$$.ptr ||
              At(
                "Cannot pass deleted object as a pointer of type " + this.name,
              ),
            !this.isConst &&
              t.$$.ptrType.isConst &&
              At(
                "Cannot convert argument of type " +
                  (t.$$.smartPtrType
                    ? t.$$.smartPtrType.name
                    : t.$$.ptrType.name) +
                  " to parameter type " +
                  this.name,
              ));
          var r = t.$$.ptrType.registeredClass;
          if (
            ((n = Cn(t.$$.ptr, r, this.registeredClass)), this.isSmartPointer)
          )
            switch (
              (t.$$.smartPtr === void 0 &&
                At("Passing raw pointer to smart pointer is illegal"),
              this.sharingPolicy)
            ) {
              case 0:
                t.$$.smartPtrType === this
                  ? (n = t.$$.smartPtr)
                  : At(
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
                    Gn.toHandle(function () {
                      return o.delete();
                    }),
                  )),
                    e !== null && e.push(this.rawDestructor, n));
                }
                break;
              default:
                At("Unsupporting sharing policy");
            }
          return n;
        }
        function Sn(e, t) {
          if (t === null)
            return (
              this.isReference && At("null is not a valid " + this.name),
              0
            );
          (t.$$ || At('Cannot pass "' + Wt(t) + '" as a ' + this.name),
            t.$$.ptr ||
              At(
                "Cannot pass deleted object as a pointer of type " + this.name,
              ),
            t.$$.ptrType.isConst &&
              At(
                "Cannot convert argument of type " +
                  t.$$.ptrType.name +
                  " to parameter type " +
                  this.name,
              ));
          var n = t.$$.ptrType.registeredClass,
            r = Cn(t.$$.ptr, n, this.registeredClass);
          return r;
        }
        function Rn(e) {
          return this.fromWireType(U[e >> 2]);
        }
        var Ln = function () {
          Object.assign(En.prototype, {
            getPointee: function (t) {
              return (this.rawGetPointee && (t = this.rawGetPointee(t)), t);
            },
            destructor: function (t) {
              var e;
              (e = this.rawDestructor) == null || e.call(this, t);
            },
            readValueFromPointer: Rn,
            fromWireType: on,
          });
        };
        function En(e, t, n, r, o, a, i, l, s, u, c) {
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
                ? ((this.toWireType = bn), (this.destructorFunction = null))
                : ((this.toWireType = Sn), (this.destructorFunction = null))
              : (this.toWireType = vn));
        }
        var kn = function (t, n, r) {
            (Object.prototype.hasOwnProperty.call(o, t) ||
              nn("Replacing nonexistent public symbol"),
              o[t].overloadTable !== void 0 && r !== void 0
                ? (o[t].overloadTable[r] = n)
                : ((o[t] = n), (o[t].argCount = r)));
          },
          In = function (t, n, r) {
            (r === void 0 && (r = !1),
              v(!r, "Async bindings are only supported with JSPI."),
              (t = $t(t)));
            function e() {
              var e = Ie(n);
              return e;
            }
            var o = e();
            return (
              typeof o != "function" &&
                At("unknown function pointer with signature " + t + ": " + n),
              o
            );
          },
          Tn = (function (e) {
            "use strict";
            function t() {
              return e.apply(this, arguments) || this;
            }
            return (babelHelpers.inheritsLoose(t, e), t);
          })(babelHelpers.wrapNativeSuper(Error)),
          Dn = function (t) {
            var e = Po(t),
              n = $t(e);
            return (wo(e), n);
          },
          xn = function (t, n) {
            var e = [],
              r = {};
            function o(t) {
              if (!r[t] && !Nt[t]) {
                if (Mt[t]) {
                  Mt[t].forEach(o);
                  return;
                }
                (e.push(t), (r[t] = !0));
              }
            }
            throw (n.forEach(o), new Tn(t + ": " + e.map(Dn).join([", "])));
          },
          $n = function (t, n, r) {
            t.forEach(function (e) {
              return (Mt[e] = n);
            });
            function e(e) {
              var n = r(e);
              n.length !== t.length && nn("Mismatched type converter count");
              for (var o = 0; o < t.length; ++o) Ot(t[o], n[o]);
            }
            var o = new Array(n.length),
              a = [],
              i = 0,
              l = function () {
                var t = s[0],
                  n = s[1];
                Object.prototype.hasOwnProperty.call(Nt, n)
                  ? (o[t] = Nt[n])
                  : (a.push(n),
                    Object.prototype.hasOwnProperty.call(Pt, n) || (Pt[n] = []),
                    Pt[n].push(function () {
                      ((o[t] = Nt[n]), ++i, i === a.length && e(o));
                    }));
              };
            for (var s of n.entries()) l();
            a.length === 0 && e(o);
          },
          Pn = function (t, n, r, o, a, i, l, s, u, c, d, m, p) {
            ((d = $t(d)),
              (i = In(a, i)),
              s && (s = In(l, s)),
              c && (c = In(u, c)),
              (p = In(m, p)));
            var e = hn(d);
            (_n(e, function () {
              xn("Cannot construct " + d + " due to unbound types", [o]);
            }),
              $n([t, n, r], o ? [o] : [], function (n) {
                n = n[0];
                var r, a;
                o
                  ? ((r = n.registeredClass), (a = r.instancePrototype))
                  : (a = dn.prototype);
                var l = mn(d, function () {
                    if (Object.getPrototypeOf(this) !== u)
                      throw new wt("Use 'new' to construct " + d);
                    if (m.constructor_body === void 0)
                      throw new wt(d + " has no accessible constructor");
                    for (
                      var e = arguments.length, t = new Array(e), n = 0;
                      n < e;
                      n++
                    )
                      t[n] = arguments[n];
                    var r = m.constructor_body[t.length];
                    if (r === void 0)
                      throw new wt(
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
                var m = new yn(d, l, u, p, r, i, s, c);
                if (m.baseClass) {
                  var _, f;
                  ((f = (_ = m.baseClass).__derivedClasses) != null ||
                    (_.__derivedClasses = []),
                    m.baseClass.__derivedClasses.push(m));
                }
                var g = new En(d, m, !0, !1, !1),
                  h = new En(d + "*", m, !1, !1, !1),
                  y = new En(d + " const*", m, !1, !0, !1);
                return (
                  (Yt[t] = { pointerType: h, constPointerType: y }),
                  kn(e, l),
                  [g, h, y]
                );
              }));
          },
          Nn = function (t, n) {
            for (var e = [], r = 0; r < t; r++) e.push(U[(n + r * 4) >> 2]);
            return e;
          },
          Mn = function (t) {
            for (; t.length; ) {
              var e = t.pop(),
                n = t.pop();
              n(e);
            }
          };
        function wn(e) {
          for (var t = 1; t < e.length; ++t)
            if (e[t] !== null && e[t].destructorFunction === void 0) return !0;
          return !1;
        }
        function An(e) {
          for (
            var t = e.length - 2, n = e.length - 1;
            n >= 2 && e[n].optional;
            --n
          )
            t--;
          return t;
        }
        function Fn(e, t, n, r, o) {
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
        function On(e, t, n, r, o, a) {
          var i = t.length;
          (i < 2 &&
            At(
              "argTypes array size mismatch! Must at least get return value and 'this' types!",
            ),
            v(!a, "Async bindings are only supported with JSPI."));
          var l = t[1] !== null && n !== null,
            s = wn(t),
            u = !t[0].isVoid,
            c = i - 2,
            d = An(t),
            m = new Array(c),
            p = [],
            _ = [],
            f = function () {
              (Fn(arguments.length, d, c, e, At), (_.length = 0));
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
                if (s) Mn(_);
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
          return mn(e, f);
        }
        var Bn = function (t, n, r, o, a, i) {
            v(n > 0);
            var e = Nn(n, r);
            ((a = In(o, a)),
              $n([], [t], function (t) {
                t = t[0];
                var r = "constructor " + t.name;
                if (
                  (t.registeredClass.constructor_body === void 0 &&
                    (t.registeredClass.constructor_body = []),
                  t.registeredClass.constructor_body[n - 1] !== void 0)
                )
                  throw new wt(
                    "Cannot register multiple constructors with identical number of parameters (" +
                      (n - 1) +
                      ") for class '" +
                      t.name +
                      "'! Overload resolution is currently only performed using the parameter count, not actual type info!",
                  );
                return (
                  (t.registeredClass.constructor_body[n - 1] = function () {
                    xn(
                      "Cannot construct " + t.name + " due to unbound types",
                      e,
                    );
                  }),
                  $n([], e, function (e) {
                    return (
                      e.splice(1, 0, null),
                      (t.registeredClass.constructor_body[n - 1] = On(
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
          Wn = function (t) {
            t = t.trim();
            var e = t.indexOf("(");
            return e === -1
              ? t
              : (v(
                  t.endsWith(")"),
                  "Parentheses for argument names should match.",
                ),
                t.slice(0, e));
          },
          qn = function (t, n, r, o, a, i, l, s, u, c) {
            var e = Nn(r, o);
            ((n = $t(n)),
              (n = Wn(n)),
              (i = In(a, i, u)),
              $n([], [t], function (t) {
                t = t[0];
                var o = t.name + "." + n;
                (n.startsWith("@@") && (n = Symbol[n.substring(2)]),
                  s && t.registeredClass.pureVirtualFunctions.push(n));
                function a() {
                  xn("Cannot call " + o + " due to unbound types", e);
                }
                var c = t.registeredClass.instancePrototype,
                  d = c[n];
                return (
                  d === void 0 ||
                  (d.overloadTable === void 0 &&
                    d.className !== t.name &&
                    d.argCount === r - 2)
                    ? ((a.argCount = r - 2), (a.className = t.name), (c[n] = a))
                    : (pn(c, n, o), (c[n].overloadTable[r - 2] = a)),
                  $n([], e, function (e) {
                    var a = On(o, e, t, i, l, u);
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
          Un = [],
          Vn = [0, 1, , 1, null, 1, !0, 1, !1, 1],
          Hn = function (t) {
            t > 9 &&
              --Vn[t + 1] === 0 &&
              (v(Vn[t] !== void 0, "Decref for unallocated handle."),
              (Vn[t] = void 0),
              Un.push(t));
          },
          Gn = {
            toValue: function (t) {
              return (
                t || At("Cannot use deleted val. handle = " + t),
                v(
                  t === 2 || (Vn[t] !== void 0 && t % 2 === 0),
                  "invalid handle: " + t,
                ),
                Vn[t]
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
                  var e = Un.pop() || Vn.length;
                  return ((Vn[e] = t), (Vn[e + 1] = 1), e);
                }
              }
            },
          },
          zn = {
            name: "emscripten::val",
            fromWireType: function (t) {
              var e = Gn.toValue(t);
              return (Hn(t), e);
            },
            toWireType: function (t, n) {
              return Gn.toHandle(n);
            },
            readValueFromPointer: Rn,
            destructorFunction: null,
          },
          jn = function (t) {
            return Ot(t, zn);
          },
          Kn = function (t, n) {
            switch (n) {
              case 4:
                return function (e) {
                  return this.fromWireType(V[e >> 2]);
                };
              case 8:
                return function (e) {
                  return this.fromWireType(H[e >> 3]);
                };
              default:
                throw new TypeError("invalid float width (" + n + "): " + t);
            }
          },
          Qn = function (t, r, o) {
            ((r = $t(r)),
              Ot(t, {
                name: r,
                fromWireType: function (t) {
                  return t;
                },
                toWireType: function (t, r) {
                  if (typeof r != "number" && typeof r != "boolean")
                    throw new TypeError(
                      "Cannot convert " + Wt(r) + " to " + n.name,
                    );
                  return r;
                },
                readValueFromPointer: Kn(r, o),
                destructorFunction: null,
              }));
          },
          Xn = function (t, n, r, o, a) {
            n = $t(n);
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
            Ot(t, {
              name: n,
              fromWireType: i,
              toWireType: function (t, r) {
                if (typeof r != "number" && typeof r != "boolean")
                  throw new TypeError('Cannot convert "' + Wt(r) + '" to ' + n);
                return (qt(n, r, o, a), r);
              },
              readValueFromPointer: Bt(n, r, o !== 0),
              destructorFunction: null,
            });
          },
          Yn = function (t, n, r) {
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
              var t = U[e >> 2],
                n = U[(e + 4) >> 2];
              return new o(F.buffer, n, t);
            }
            ((r = $t(r)),
              Ot(
                t,
                { name: r, fromWireType: a, readValueFromPointer: a },
                { ignoreDuplicateRegistrations: !0 },
              ));
          },
          Jn = function (t, n, r) {
            return (
              v(
                typeof r == "number",
                "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
              ),
              et(t, O, n, r)
            );
          },
          Zn = function (t, n) {
            n = $t(n);
            var e = !0;
            Ot(t, {
              name: n,
              fromWireType: function (t) {
                var e = U[t >> 2],
                  n = t + 4,
                  r;
                return ((r = Le(n, e, !0)), wo(t), r);
              },
              toWireType: function (n, r) {
                r instanceof ArrayBuffer && (r = new Uint8Array(r));
                var t,
                  o = typeof r == "string";
                (o ||
                  (ArrayBuffer.isView(r) && r.BYTES_PER_ELEMENT == 1) ||
                  At("Cannot pass non-string to std::string"),
                  e && o ? (t = Ze(r)) : (t = r.length));
                var a = Mo(4 + t + 1),
                  i = a + 4;
                return (
                  (U[a >> 2] = t),
                  o ? Jn(r, i, t + 1) : O.set(r, i),
                  n !== null && n.push(wo, a),
                  a
                );
              },
              readValueFromPointer: Rn,
              destructorFunction: function (t) {
                wo(t);
              },
            });
          },
          er = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0,
          tr = function (t, n, r) {
            v(
              t % 2 == 0,
              "Pointer passed to UTF16ToString must be aligned to two bytes!",
            );
            var e = t >> 1,
              o = Se(W, e, n / 2, r);
            if (o - e > 16 && er) return er.decode(W.subarray(e, o));
            for (var a = "", i = e; i < o; ++i) {
              var l = W[i];
              a += String.fromCharCode(l);
            }
            return a;
          },
          nr = function (t, n, r) {
            if (
              (v(
                n % 2 == 0,
                "Pointer passed to stringToUTF16 must be aligned to two bytes!",
              ),
              v(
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
              ((B[n >> 1] = i), (n += 2));
            }
            return ((B[n >> 1] = 0), n - e);
          },
          rr = function (t) {
            return t.length * 2;
          },
          or = function (t, n, r) {
            v(
              t % 4 == 0,
              "Pointer passed to UTF32ToString must be aligned to four bytes!",
            );
            for (var e = "", o = t >> 2, a = 0; !(a >= n / 4); a++) {
              var i = U[o + a];
              if (!i && !r) break;
              e += String.fromCodePoint(i);
            }
            return e;
          },
          ar = function (t, n, r) {
            if (
              (v(
                n % 4 == 0,
                "Pointer passed to stringToUTF32 must be aligned to four bytes!",
              ),
              v(
                typeof r == "number",
                "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!",
              ),
              r != null || (r = 2147483647),
              r < 4)
            )
              return 0;
            for (var e = n, o = e + r - 4, a = 0; a < t.length; ++a) {
              var i = t.codePointAt(a);
              if ((i > 65535 && a++, (q[n >> 2] = i), (n += 4), n + 4 > o))
                break;
            }
            return ((q[n >> 2] = 0), n - e);
          },
          ir = function (t) {
            for (var e = 0, n = 0; n < t.length; ++n) {
              var r = t.codePointAt(n);
              (r > 65535 && n++, (e += 4));
            }
            return e;
          },
          lr = function (t, n, r) {
            r = $t(r);
            var e, o, a;
            (n === 2
              ? ((e = tr), (o = nr), (a = rr))
              : (v(
                  n === 4,
                  "only 2-byte and 4-byte strings are currently supported",
                ),
                (e = or),
                (o = ar),
                (a = ir)),
              Ot(t, {
                name: r,
                fromWireType: function (r) {
                  var t = U[r >> 2],
                    o = e(r + 4, t * n, !0);
                  return (wo(r), o);
                },
                toWireType: function (t, i) {
                  typeof i != "string" &&
                    At("Cannot pass non-string to C++ string type " + r);
                  var e = a(i),
                    l = Mo(4 + e + n);
                  return (
                    (U[l >> 2] = e / n),
                    o(i, l + 4, e + n),
                    t !== null && t.push(wo, l),
                    l
                  );
                },
                readValueFromPointer: Rn,
                destructorFunction: function (t) {
                  wo(t);
                },
              }));
          },
          sr = function (t, n) {
            ((n = $t(n)),
              Ot(t, {
                isVoid: !0,
                name: n,
                fromWireType: function () {},
                toWireType: function (t, n) {},
              }));
          },
          ur = 0,
          cr = function () {
            ((fe = !1), (ur = 0));
          },
          dr = function (t, n) {
            ((t = Gn.toValue(t)), (n = Gn.toValue(n)), t.set(n));
          },
          mr = [],
          pr = function (t) {
            var e = mr.length;
            return (mr.push(t), e);
          },
          _r = function (t, n) {
            var e = Nt[t];
            return (e === void 0 && At(n + " has unknown type " + Dn(t)), e);
          },
          fr = function (t, n) {
            for (var e = new Array(t), r = 0; r < t; ++r)
              e[r] = _r(U[(n + r * 4) >> 2], "parameter " + r);
            return e;
          },
          gr = function (t, n, r) {
            var e = [],
              o = t(e, r);
            return (e.length && (U[n >> 2] = Gn.toHandle(e)), o);
          },
          hr = {},
          yr = function (t) {
            var e = hr[t];
            return e === void 0 ? $t(t) : e;
          },
          Cr = function (t, n, r) {
            var e = 8,
              o = fr(t, n),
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
                    p = Gn.toValue(o).apply(null, u);
                    break;
                  case 2:
                    p = Reflect.construct(Gn.toValue(o), u);
                    break;
                  case 3:
                    p = u[0];
                    break;
                  case 1:
                    p = (n = Gn.toValue(o))[yr(a)].apply(n, u);
                    break;
                }
                return gr(l, i, p);
              },
              d =
                "methodCaller<(" +
                i.map(function (e) {
                  return e.name;
                }) +
                ") => " +
                a.name +
                ">";
            return pr(mn(d, c));
          },
          br = function (t) {
            return t
              ? ((t = yr(t)), Gn.toHandle(globalThis[t]))
              : Gn.toHandle(globalThis);
          },
          vr = function (t, n) {
            return (
              (t = Gn.toValue(t)),
              (n = Gn.toValue(n)),
              Gn.toHandle(t[n])
            );
          },
          Sr = function (t) {
            t > 9 && (Vn[t + 1] += 1);
          },
          Rr = function (t, n, r, o, a) {
            return mr[t](n, r, o, a);
          },
          Lr = function () {
            return Gn.toHandle([]);
          },
          Er = function (t) {
            return Gn.toHandle(yr(t));
          },
          kr = function () {
            return Gn.toHandle({});
          },
          Ir = function (t) {
            var e = Gn.toValue(t);
            (Mn(e), Hn(t));
          },
          Tr = function (t, n, r) {
            ((t = Gn.toValue(t)),
              (n = Gn.toValue(n)),
              (r = Gn.toValue(r)),
              (t[n] = r));
          },
          Dr = 9007199254740992,
          xr = -9007199254740992,
          $r = function (t) {
            return t < xr || t > Dr ? NaN : Number(t);
          };
        function Pr(e, t) {
          e = $r(e);
          var n = new Date(e * 1e3);
          ((q[t >> 2] = n.getUTCSeconds()),
            (q[(t + 4) >> 2] = n.getUTCMinutes()),
            (q[(t + 8) >> 2] = n.getUTCHours()),
            (q[(t + 12) >> 2] = n.getUTCDate()),
            (q[(t + 16) >> 2] = n.getUTCMonth()),
            (q[(t + 20) >> 2] = n.getUTCFullYear() - 1900),
            (q[(t + 24) >> 2] = n.getUTCDay()));
          var r = Date.UTC(n.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
            o = ((n.getTime() - r) / (1e3 * 60 * 60 * 24)) | 0;
          q[(t + 28) >> 2] = o;
        }
        var Nr = function (t) {
            return t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0);
          },
          Mr = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335],
          wr = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
          Ar = function (t) {
            var e = Nr(t.getFullYear()),
              n = e ? Mr : wr,
              r = n[t.getMonth()] + t.getDate() - 1;
            return r;
          };
        function Fr(e, t) {
          e = $r(e);
          var n = new Date(e * 1e3);
          ((q[t >> 2] = n.getSeconds()),
            (q[(t + 4) >> 2] = n.getMinutes()),
            (q[(t + 8) >> 2] = n.getHours()),
            (q[(t + 12) >> 2] = n.getDate()),
            (q[(t + 16) >> 2] = n.getMonth()),
            (q[(t + 20) >> 2] = n.getFullYear() - 1900),
            (q[(t + 24) >> 2] = n.getDay()));
          var r = Ar(n) | 0;
          ((q[(t + 28) >> 2] = r),
            (q[(t + 36) >> 2] = -(n.getTimezoneOffset() * 60)));
          var o = new Date(n.getFullYear(), 0, 1),
            a = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(),
            i = o.getTimezoneOffset(),
            l = (a != i && n.getTimezoneOffset() == Math.min(i, a)) | 0;
          q[(t + 32) >> 2] = l;
        }
        var Or = {},
          Br = function (t) {
            if (t instanceof se || t == "unwind") return b;
            (L(),
              t instanceof WebAssembly.RuntimeError &&
                ta() <= 0 &&
                h(
                  "Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 65536)",
                ),
              d(1, t));
          },
          Wr = function () {
            return fe || ur > 0;
          },
          qr = function (t) {
            if (((b = t), !Wr())) {
              var e;
              ((e = o.onExit) == null || e.call(o, t), (C = !0));
            }
            d(t, new se(t));
          },
          Ur = function (t, n) {
            if (((b = t), di(), Wr() && !n)) {
              var e =
                "program exited (with status: " +
                t +
                "), but keepRuntimeAlive() is set (counter=" +
                ur +
                ") due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)";
              (A == null || A(e), h(e));
            }
            qr(t);
          },
          Vr = Ur,
          Hr = function () {
            if (!Wr())
              try {
                Vr(b);
              } catch (e) {
                Br(e);
              }
          },
          Gr = function (t) {
            if (C) {
              h(
                "user callback triggered after runtime exited or application aborted.  Ignoring.",
              );
              return;
            }
            try {
              (t(), Hr());
            } catch (e) {
              Br(e);
            }
          },
          zr = function () {
            return performance.now();
          },
          jr = function (t, n) {
            if ((Or[t] && (clearTimeout(Or[t].id), delete Or[t]), !n)) return 0;
            var e = setTimeout(function () {
              (v(t in Or),
                delete Or[t],
                Gr(function () {
                  return Ko(t, zr());
                }));
            }, n);
            return ((Or[t] = { id: e, timeout_ms: n }), 0);
          },
          Kr = function (t, n, r, o) {
            var e = new Date().getFullYear(),
              a = new Date(e, 0, 1),
              i = new Date(e, 6, 1),
              l = a.getTimezoneOffset(),
              s = i.getTimezoneOffset(),
              u = Math.max(l, s);
            ((U[t >> 2] = u * 60), (q[n >> 2] = +(l != s)));
            var c = function (t) {
                var e = t >= 0 ? "-" : "+",
                  n = Math.abs(t),
                  r = String(Math.floor(n / 60)).padStart(2, "0"),
                  o = String(n % 60).padStart(2, "0");
                return "UTC" + e + r + o;
              },
              d = c(l),
              m = c(s);
            (v(d),
              v(m),
              v(
                Ze(d) <= 16,
                "timezone name truncated to fit in TZNAME_MAX (" + d + ")",
              ),
              v(
                Ze(m) <= 16,
                "timezone name truncated to fit in TZNAME_MAX (" + m + ")",
              ),
              s < l
                ? (Jn(d, r, 17), Jn(m, o, 17))
                : (Jn(d, o, 17), Jn(m, r, 17)));
          },
          Qr = function () {
            return Date.now();
          },
          Xr = 1,
          Yr = function (t) {
            return t >= 0 && t <= 3;
          };
        function Jr(e, t, n) {
          if (((t = $r(t)), !Yr(e))) return 28;
          var r;
          e === 0 ? (r = Qr()) : (r = zr());
          var o = Math.round(r * 1e3 * 1e3);
          return ((G[n >> 3] = BigInt(o)), 0);
        }
        var Zr = function () {
            return 2147483648;
          },
          eo = function (t) {
            var e = sa.buffer.byteLength,
              n = ((t - e + 65535) / 65536) | 0;
            try {
              return (sa.grow(n), K(), 1);
            } catch (n) {
              h(
                "growMemory: Attempted to grow heap from " +
                  e +
                  " bytes to " +
                  t +
                  " bytes, but got error: " +
                  n,
              );
            }
          },
          to = function (t) {
            var e = O.length;
            ((t >>>= 0), v(t > e));
            var n = Zr();
            if (t > n)
              return (
                h(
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
              var a = Math.min(n, at(Math.max(t, o), 65536)),
                i = eo(a);
              if (i) return !0;
            }
            return (
              h(
                "Failed to grow the heap from " +
                  e +
                  " bytes to " +
                  a +
                  " bytes, not enough memory!",
              ),
              !1
            );
          },
          no = {},
          ro = function () {
            return c || "./this.program";
          },
          oo = function () {
            if (!oo.strings) {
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
                  _: ro(),
                };
              for (var n in no) no[n] === void 0 ? delete t[n] : (t[n] = no[n]);
              var r = [];
              for (var n in t) r.push(n + "=" + t[n]);
              oo.strings = r;
            }
            return oo.strings;
          },
          ao = function (t, n) {
            var e = 0,
              r = 0;
            for (var o of oo()) {
              var a = n + e;
              ((U[(t + r) >> 2] = a), (e += Jn(o, a, 1 / 0) + 1), (r += 4));
            }
            return 0;
          },
          io = function (t, n) {
            var e = oo();
            U[t >> 2] = e.length;
            var r = 0;
            for (var o of e) r += Ze(o) + 1;
            return ((U[n >> 2] = r), 0);
          };
        function lo(e) {
          try {
            var t = kt.getStreamFromFD(e);
            return (Et.close(t), 0);
          } catch (e) {
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var so = function (t, n, r, o) {
          for (var e = 0, a = 0; a < r; a++) {
            var i = U[n >> 2],
              l = U[(n + 4) >> 2];
            n += 8;
            var s = Et.read(t, F, i, l, o);
            if (s < 0) return -1;
            if (((e += s), s < l)) break;
            typeof o != "undefined" && (o += s);
          }
          return e;
        };
        function uo(e, t, n, r) {
          try {
            var o = kt.getStreamFromFD(e),
              a = so(o, t, n);
            return ((U[r >> 2] = a), 0);
          } catch (e) {
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        function co(e, t, n, r) {
          t = $r(t);
          try {
            if (isNaN(t)) return 61;
            var o = kt.getStreamFromFD(e);
            return (
              Et.llseek(o, t, n),
              (G[r >> 3] = BigInt(o.position)),
              o.getdents && t === 0 && n === 0 && (o.getdents = null),
              0
            );
          } catch (e) {
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        function mo(e) {
          try {
            var t,
              n = kt.getStreamFromFD(e);
            return (t = n.stream_ops) != null && t.fsync
              ? n.stream_ops.fsync(n)
              : 0;
          } catch (e) {
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var po = function (t, n, r, o) {
          for (var e = 0, a = 0; a < r; a++) {
            var i = U[n >> 2],
              l = U[(n + 4) >> 2];
            n += 8;
            var s = Et.write(t, F, i, l, o);
            if (s < 0) return -1;
            if (((e += s), s < l)) break;
            typeof o != "undefined" && (o += s);
          }
          return e;
        };
        function _o(e, t, n, r) {
          try {
            var o = kt.getStreamFromFD(e),
              a = po(o, t, n);
            return ((U[r >> 2] = a), 0);
          } catch (e) {
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var fo = function (t) {
          return t;
        };
        function go(e, t) {
          try {
            return (Xe(O.subarray(e, e + t)), 0);
          } catch (e) {
            if (typeof Et == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var ho = function (t) {
            var e = o["_" + t];
            return (
              v(
                e,
                "Cannot call unknown function " +
                  t +
                  ", make sure it is exported",
              ),
              e
            );
          },
          yo = function (t, n) {
            (v(
              t.length >= 0,
              "writeArrayToMemory array must have a length (should be an array or typed array)",
            ),
              F.set(t, n));
          },
          Co = function (t) {
            return ea(t);
          },
          bo = function (t) {
            var e = Ze(t) + 1,
              n = Co(e);
            return (Jn(t, n, e), n);
          },
          vo = function (t, n, r, o, a) {
            var e = {
              string: function (t) {
                var e = 0;
                return (t != null && t !== 0 && (e = bo(t)), e);
              },
              array: function (t) {
                var e = Co(t.length);
                return (yo(t, e), e);
              },
            };
            function i(e) {
              return n === "string" ? Le(e) : n === "boolean" ? !!e : e;
            }
            var l = ho(t),
              s = [],
              u = 0;
            if ((v(n !== "array", 'Return type should not be "array".'), o))
              for (var c = 0; c < o.length; c++) {
                var d = e[r[c]];
                d ? (u === 0 && (u = Ce()), (s[c] = d(o[c]))) : (s[c] = o[c]);
              }
            var m = l.apply(void 0, s);
            function p(e) {
              return (u !== 0 && ye(u), i(e));
            }
            return ((m = p(m)), m);
          },
          So = function (t, n, r, o) {
            return function () {
              for (
                var e = arguments.length, a = new Array(e), i = 0;
                i < e;
                i++
              )
                a[i] = arguments[i];
              return vo(t, n, r, a, o);
            };
          },
          Ro = function (t) {
            var e = Ze(t) + 1,
              n = Mo(e);
            return (n && Jn(t, n, e), n);
          },
          Lo = function () {
            return Ro.apply(void 0, arguments);
          },
          Eo = function (t) {
            return Ao(t);
          },
          ko = function (t) {
            return na(t);
          },
          Io = function (t) {
            var e = Ce(),
              n = Co(4),
              r = Co(4);
            ra(t, n, r);
            var o = U[n >> 2],
              a = U[r >> 2],
              i = Le(o);
            wo(o);
            var l;
            return (a && ((l = Le(a)), wo(a)), ye(e), [i, l]);
          },
          To = function (t) {
            return Io(t);
          };
        ((Et.createPreloadedFile = Lt),
          (Et.preloadFile = Rt),
          Et.staticInit(),
          cn(),
          Ln(),
          v(Vn.length === 10));
        {
          if (
            (o.noExitRuntime && (fe = o.noExitRuntime),
            o.preloadPlugins && (vt = o.preloadPlugins),
            o.print && (g = o.print),
            o.printErr && (h = o.printErr),
            o.wasmBinary && (y = o.wasmBinary),
            $o(),
            o.arguments && (u = o.arguments),
            o.thisProgram && (c = o.thisProgram),
            v(
              typeof o.memoryInitializerPrefixURL == "undefined",
              "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead",
            ),
            v(
              typeof o.pthreadMainPrefixURL == "undefined",
              "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead",
            ),
            v(
              typeof o.cdInitializerPrefixURL == "undefined",
              "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead",
            ),
            v(
              typeof o.filePackagePrefixURL == "undefined",
              "Module.filePackagePrefixURL option was removed, use Module.locateFile instead",
            ),
            v(typeof o.read == "undefined", "Module.read option was removed"),
            v(
              typeof o.readAsync == "undefined",
              "Module.readAsync option was removed (modify readAsync in JS)",
            ),
            v(
              typeof o.readBinary == "undefined",
              "Module.readBinary option was removed (modify readBinary in JS)",
            ),
            v(
              typeof o.setWindowTitle == "undefined",
              "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)",
            ),
            v(
              typeof o.TOTAL_MEMORY == "undefined",
              "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY",
            ),
            v(
              typeof o.ENVIRONMENT == "undefined",
              "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)",
            ),
            v(
              typeof o.STACK_SIZE == "undefined",
              "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time",
            ),
            v(
              typeof o.wasmMemory == "undefined",
              "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally",
            ),
            v(
              typeof o.INITIAL_MEMORY == "undefined",
              "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically",
            ),
            o.preInit)
          )
            for (
              typeof o.preInit == "function" && (o.preInit = [o.preInit]);
              o.preInit.length > 0;
            )
              o.preInit.shift()();
          D("preInit");
        }
        ((o.ccall = vo),
          (o.cwrap = So),
          (o.setValue = he),
          (o.getValue = _e),
          (o.UTF8ToString = Le),
          (o.allocateUTF8 = Lo));
        var Do = [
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
          "withStackSave",
          "inetPton4",
          "inetNtop4",
          "inetPton6",
          "inetNtop6",
          "readSockaddr",
          "writeSockaddr",
          "readEmAsmArgs",
          "jstoi_q",
          "autoResumeAudioContext",
          "getDynCaller",
          "dynCall",
          "runtimeKeepalivePush",
          "runtimeKeepalivePop",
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
          "convertJsFunctionToWasm",
          "getEmptyTableSlot",
          "updateTableMap",
          "getFunctionAddress",
          "addFunction",
          "removeFunction",
          "intArrayToString",
          "stringToAscii",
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
          "setCanvasElementSize",
          "getCanvasElementSize",
          "jsStackTrace",
          "getCallstack",
          "convertPCtoSourceLocation",
          "wasiRightsToMuslOFlags",
          "wasiOFlagsToMuslOFlags",
          "safeSetTimeout",
          "setImmediateWrapped",
          "safeRequestAnimationFrame",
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
          "registerWebGlEventCallback",
          "runAndAbortIfError",
          "ALLOC_NORMAL",
          "ALLOC_STACK",
          "allocate",
          "writeStringToMemory",
          "writeAsciiToMemory",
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
        Do.forEach(N);
        var xo = [
          "run",
          "out",
          "err",
          "callMain",
          "abort",
          "wasmExports",
          "HEAPF32",
          "HEAPF64",
          "HEAP8",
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
          "setTempRet0",
          "createNamedFunction",
          "ptrToString",
          "zeroMemory",
          "exitJS",
          "getHeapMax",
          "growMemory",
          "ENV",
          "ERRNO_CODES",
          "strError",
          "DNS",
          "Protocols",
          "Sockets",
          "timers",
          "warnOnce",
          "readEmAsmArgsArray",
          "getExecutableName",
          "handleException",
          "keepRuntimeAlive",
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
          "PATH",
          "PATH_FS",
          "UTF8Decoder",
          "UTF8ArrayToString",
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
          "stringToNewUTF8",
          "stringToUTF8OnStack",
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
          "emSetImmediate",
          "emClearImmediate_deps",
          "emClearImmediate",
          "promiseMap",
          "uncaughtExceptionCount",
          "exceptionLast",
          "exceptionCaught",
          "ExceptionInfo",
          "findMatchingCatch",
          "getExceptionMessageCommon",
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
          "FS",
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
          "InternalError",
          "BindingError",
          "throwInternalError",
          "throwBindingError",
          "registeredTypes",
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
        ];
        (xo.forEach(M),
          (o.incrementExceptionRefcount = Eo),
          (o.decrementExceptionRefcount = ko),
          (o.getExceptionMessage = To));
        function $o() {
          $("fetchSettings");
        }
        var Po = x("___getTypeName"),
          No = x("___cxa_free_exception"),
          Mo = x("_malloc"),
          wo = x("_free"),
          Ao = x("___cxa_increment_exception_refcount"),
          Fo = x("_fflush"),
          Oo = (o._MsysLoggingDestinationProviderCopyLoggingDestinations = x(
            "_MsysLoggingDestinationProviderCopyLoggingDestinations",
          )),
          Bo = (o._MsysLoggingMaxLevelEnabledGet = x(
            "_MsysLoggingMaxLevelEnabledGet",
          )),
          Wo = (o._MsysTripwireReportFailure = x("_MsysTripwireReportFailure")),
          qo = x("_ntohs"),
          Uo = x("_htons"),
          Vo = x("_strerror"),
          Ho = x("_emscripten_stack_get_end"),
          Go = x("_emscripten_stack_get_base"),
          zo = x("_htonl"),
          jo = x("_emscripten_builtin_memalign"),
          Ko = x("__emscripten_timeout"),
          Qo = x("_setThrew"),
          Xo = x("__emscripten_tempret_set"),
          Yo = x("_emscripten_stack_init"),
          Jo = x("_emscripten_stack_get_free"),
          Zo = x("__emscripten_stack_restore"),
          ea = x("__emscripten_stack_alloc"),
          ta = x("_emscripten_stack_get_current"),
          na = x("___cxa_decrement_exception_refcount"),
          ra = x("___get_exception_message"),
          oa = x("___cxa_can_catch"),
          aa = x("___cxa_get_exception_ptr"),
          ia = x("memory"),
          la = x("__indirect_function_table"),
          sa = x("wasmMemory"),
          ua = x("wasmTable");
        function ca(e) {
          (v(
            typeof e.__getTypeName != "undefined",
            "missing Wasm export: __getTypeName",
          ),
            (Po = Z("__getTypeName", 1)),
            v(
              typeof e.__cxa_free_exception != "undefined",
              "missing Wasm export: __cxa_free_exception",
            ),
            (No = Z("__cxa_free_exception", 1)),
            v(typeof e.malloc != "undefined", "missing Wasm export: malloc"),
            (Mo = Z("malloc", 1)),
            v(typeof e.free != "undefined", "missing Wasm export: free"),
            (wo = Z("free", 1)),
            v(
              typeof e.__cxa_increment_exception_refcount != "undefined",
              "missing Wasm export: __cxa_increment_exception_refcount",
            ),
            (Ao = Z("__cxa_increment_exception_refcount", 1)),
            v(typeof e.fflush != "undefined", "missing Wasm export: fflush"),
            (Fo = Z("fflush", 1)),
            v(
              typeof e.MsysLoggingDestinationProviderCopyLoggingDestinations !=
                "undefined",
              "missing Wasm export: MsysLoggingDestinationProviderCopyLoggingDestinations",
            ),
            (Oo = o._MsysLoggingDestinationProviderCopyLoggingDestinations =
              Z("MsysLoggingDestinationProviderCopyLoggingDestinations", 1)),
            v(
              typeof e.MsysLoggingMaxLevelEnabledGet != "undefined",
              "missing Wasm export: MsysLoggingMaxLevelEnabledGet",
            ),
            (Bo = o._MsysLoggingMaxLevelEnabledGet =
              Z("MsysLoggingMaxLevelEnabledGet", 0)),
            v(
              typeof e.MsysTripwireReportFailure != "undefined",
              "missing Wasm export: MsysTripwireReportFailure",
            ),
            (Wo = o._MsysTripwireReportFailure =
              Z("MsysTripwireReportFailure", 2)),
            v(typeof e.ntohs != "undefined", "missing Wasm export: ntohs"),
            (qo = Z("ntohs", 1)),
            v(typeof e.htons != "undefined", "missing Wasm export: htons"),
            (Uo = Z("htons", 1)),
            v(
              typeof e.strerror != "undefined",
              "missing Wasm export: strerror",
            ),
            (Vo = Z("strerror", 1)),
            v(
              typeof e.emscripten_stack_get_end != "undefined",
              "missing Wasm export: emscripten_stack_get_end",
            ),
            (Ho = e.emscripten_stack_get_end),
            v(
              typeof e.emscripten_stack_get_base != "undefined",
              "missing Wasm export: emscripten_stack_get_base",
            ),
            (Go = e.emscripten_stack_get_base),
            v(typeof e.htonl != "undefined", "missing Wasm export: htonl"),
            (zo = Z("htonl", 1)),
            v(
              typeof e.emscripten_builtin_memalign != "undefined",
              "missing Wasm export: emscripten_builtin_memalign",
            ),
            (jo = Z("emscripten_builtin_memalign", 2)),
            v(
              typeof e._emscripten_timeout != "undefined",
              "missing Wasm export: _emscripten_timeout",
            ),
            (Ko = Z("_emscripten_timeout", 2)),
            v(
              typeof e.setThrew != "undefined",
              "missing Wasm export: setThrew",
            ),
            (Qo = Z("setThrew", 2)),
            v(
              typeof e._emscripten_tempret_set != "undefined",
              "missing Wasm export: _emscripten_tempret_set",
            ),
            (Xo = Z("_emscripten_tempret_set", 1)),
            v(
              typeof e.emscripten_stack_init != "undefined",
              "missing Wasm export: emscripten_stack_init",
            ),
            (Yo = e.emscripten_stack_init),
            v(
              typeof e.emscripten_stack_get_free != "undefined",
              "missing Wasm export: emscripten_stack_get_free",
            ),
            (Jo = e.emscripten_stack_get_free),
            v(
              typeof e._emscripten_stack_restore != "undefined",
              "missing Wasm export: _emscripten_stack_restore",
            ),
            (Zo = e._emscripten_stack_restore),
            v(
              typeof e._emscripten_stack_alloc != "undefined",
              "missing Wasm export: _emscripten_stack_alloc",
            ),
            (ea = e._emscripten_stack_alloc),
            v(
              typeof e.emscripten_stack_get_current != "undefined",
              "missing Wasm export: emscripten_stack_get_current",
            ),
            (ta = e.emscripten_stack_get_current),
            v(
              typeof e.__cxa_decrement_exception_refcount != "undefined",
              "missing Wasm export: __cxa_decrement_exception_refcount",
            ),
            (na = Z("__cxa_decrement_exception_refcount", 1)),
            v(
              typeof e.__get_exception_message != "undefined",
              "missing Wasm export: __get_exception_message",
            ),
            (ra = Z("__get_exception_message", 3)),
            v(
              typeof e.__cxa_can_catch != "undefined",
              "missing Wasm export: __cxa_can_catch",
            ),
            (oa = Z("__cxa_can_catch", 3)),
            v(
              typeof e.__cxa_get_exception_ptr != "undefined",
              "missing Wasm export: __cxa_get_exception_ptr",
            ),
            (aa = Z("__cxa_get_exception_ptr", 1)),
            v(typeof e.memory != "undefined", "missing Wasm export: memory"),
            (ia = sa = e.memory),
            v(
              typeof e.__indirect_function_table != "undefined",
              "missing Wasm export: __indirect_function_table",
            ),
            (la = ua = e.__indirect_function_table));
        }
        var da = {
          __assert_fail: Ee,
          __call_sighandler: Te,
          __cxa_begin_catch: $e,
          __cxa_current_primary_exception: Pe,
          __cxa_end_catch: Me,
          __cxa_find_matching_catch_2: Oe,
          __cxa_find_matching_catch_3: Be,
          __cxa_find_matching_catch_4: We,
          __cxa_rethrow: qe,
          __cxa_rethrow_primary_exception: Ue,
          __cxa_throw: Ve,
          __cxa_uncaught_exceptions: He,
          __resumeException: Ge,
          __syscall_fcntl64: It,
          __syscall_ioctl: Tt,
          __syscall_openat: Dt,
          _abort_js: xt,
          _embind_register_bigint: Ut,
          _embind_register_bool: Vt,
          _embind_register_class: Pn,
          _embind_register_class_constructor: Bn,
          _embind_register_class_function: qn,
          _embind_register_emval: jn,
          _embind_register_float: Qn,
          _embind_register_integer: Xn,
          _embind_register_memory_view: Yn,
          _embind_register_std_string: Zn,
          _embind_register_std_wstring: lr,
          _embind_register_void: sr,
          _emscripten_runtime_keepalive_clear: cr,
          _emval_array_to_memory_view: dr,
          _emval_create_invoker: Cr,
          _emval_decref: Hn,
          _emval_get_global: br,
          _emval_get_property: vr,
          _emval_incref: Sr,
          _emval_invoke: Rr,
          _emval_new_array: Lr,
          _emval_new_cstring: Er,
          _emval_new_object: kr,
          _emval_run_destructors: Ir,
          _emval_set_property: Tr,
          _gmtime_js: Pr,
          _localtime_js: Fr,
          _setitimer_js: jr,
          _tzset_js: Kr,
          clock_time_get: Jr,
          emscripten_date_now: Qr,
          emscripten_resize_heap: to,
          environ_get: ao,
          environ_sizes_get: io,
          exit: Vr,
          fd_close: lo,
          fd_read: uo,
          fd_seek: co,
          fd_sync: mo,
          fd_write: _o,
          invoke_diii: ri,
          invoke_diiiii: ya,
          invoke_fiii: ni,
          invoke_i: fa,
          invoke_idiiii: qa,
          invoke_ii: ga,
          invoke_iii: ma,
          invoke_iiii: ha,
          invoke_iiiii: Ia,
          invoke_iiiiii: Sa,
          invoke_iiiiiii: _a,
          invoke_iiiiiiii: Ea,
          invoke_iiiiiiiii: va,
          invoke_iiiiiiiiiii: Qa,
          invoke_iiiiiiiiiiii: ai,
          invoke_iiiiiiiiiiiii: ti,
          invoke_iiiiiiiiiiiiiiiii: Ka,
          invoke_iiiiiiiiji: Xa,
          invoke_iiiiiiji: ja,
          invoke_iiiiij: Za,
          invoke_iiiij: Da,
          invoke_iiiiji: Ma,
          invoke_iiiji: Pa,
          invoke_iiijii: Ha,
          invoke_iiijjii: za,
          invoke_iij: Na,
          invoke_iiji: Ua,
          invoke_iijiii: Oa,
          invoke_iijji: Ga,
          invoke_iijjiii: Ba,
          invoke_j: Ja,
          invoke_ji: Ta,
          invoke_jiiii: ei,
          invoke_v: Ra,
          invoke_vdii: Wa,
          invoke_vi: Ca,
          invoke_vii: pa,
          invoke_viii: ba,
          invoke_viiii: ka,
          invoke_viiiii: La,
          invoke_viiiiii: xa,
          invoke_viiiiiii: oi,
          invoke_viiiiiiii: $a,
          invoke_viiiiiiiii: Fa,
          invoke_viiiiiiiiii: ii,
          invoke_viiiiiiiiiiiiiii: li,
          invoke_viiiiiiiji: Ya,
          invoke_viiiijii: Aa,
          invoke_vij: wa,
          invoke_vijj: Va,
          llvm_eh_typeid_for: fo,
          proc_exit: qr,
          random_get: go,
        };
        function ma(e, t, n) {
          var r = Ce();
          try {
            return Ie(e)(t, n);
          } catch (e) {
            if ((ye(r), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function pa(e, t, n) {
          var r = Ce();
          try {
            Ie(e)(t, n);
          } catch (e) {
            if ((ye(r), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function _a(e, t, n, r, o, a, i) {
          var l = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i);
          } catch (e) {
            if ((ye(l), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function fa(e) {
          var t = Ce();
          try {
            return Ie(e)();
          } catch (e) {
            if ((ye(t), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ga(e, t) {
          var n = Ce();
          try {
            return Ie(e)(t);
          } catch (e) {
            if ((ye(n), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ha(e, t, n, r) {
          var o = Ce();
          try {
            return Ie(e)(t, n, r);
          } catch (e) {
            if ((ye(o), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ya(e, t, n, r, o, a) {
          var i = Ce();
          try {
            return Ie(e)(t, n, r, o, a);
          } catch (e) {
            if ((ye(i), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ca(e, t) {
          var n = Ce();
          try {
            Ie(e)(t);
          } catch (e) {
            if ((ye(n), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ba(e, t, n, r) {
          var o = Ce();
          try {
            Ie(e)(t, n, r);
          } catch (e) {
            if ((ye(o), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function va(e, t, n, r, o, a, i, l, s) {
          var u = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i, l, s);
          } catch (e) {
            if ((ye(u), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Sa(e, t, n, r, o, a) {
          var i = Ce();
          try {
            return Ie(e)(t, n, r, o, a);
          } catch (e) {
            if ((ye(i), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ra(e) {
          var t = Ce();
          try {
            Ie(e)();
          } catch (e) {
            if ((ye(t), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function La(e, t, n, r, o, a) {
          var i = Ce();
          try {
            Ie(e)(t, n, r, o, a);
          } catch (e) {
            if ((ye(i), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ea(e, t, n, r, o, a, i, l) {
          var s = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i, l);
          } catch (e) {
            if ((ye(s), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ka(e, t, n, r, o) {
          var a = Ce();
          try {
            Ie(e)(t, n, r, o);
          } catch (e) {
            if ((ye(a), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ia(e, t, n, r, o) {
          var a = Ce();
          try {
            return Ie(e)(t, n, r, o);
          } catch (e) {
            if ((ye(a), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ta(e, t) {
          var n = Ce();
          try {
            return Ie(e)(t);
          } catch (e) {
            if ((ye(n), !(e instanceof E))) throw e;
            return (Qo(1, 0), BigInt(0));
          }
        }
        function Da(e, t, n, r, o) {
          var a = Ce();
          try {
            return Ie(e)(t, n, r, o);
          } catch (e) {
            if ((ye(a), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function xa(e, t, n, r, o, a, i) {
          var l = Ce();
          try {
            Ie(e)(t, n, r, o, a, i);
          } catch (e) {
            if ((ye(l), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function $a(e, t, n, r, o, a, i, l, s) {
          var u = Ce();
          try {
            Ie(e)(t, n, r, o, a, i, l, s);
          } catch (e) {
            if ((ye(u), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Pa(e, t, n, r, o) {
          var a = Ce();
          try {
            return Ie(e)(t, n, r, o);
          } catch (e) {
            if ((ye(a), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Na(e, t, n) {
          var r = Ce();
          try {
            return Ie(e)(t, n);
          } catch (e) {
            if ((ye(r), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ma(e, t, n, r, o, a) {
          var i = Ce();
          try {
            return Ie(e)(t, n, r, o, a);
          } catch (e) {
            if ((ye(i), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function wa(e, t, n) {
          var r = Ce();
          try {
            Ie(e)(t, n);
          } catch (e) {
            if ((ye(r), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Aa(e, t, n, r, o, a, i, l) {
          var s = Ce();
          try {
            Ie(e)(t, n, r, o, a, i, l);
          } catch (e) {
            if ((ye(s), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Fa(e, t, n, r, o, a, i, l, s, u) {
          var c = Ce();
          try {
            Ie(e)(t, n, r, o, a, i, l, s, u);
          } catch (e) {
            if ((ye(c), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Oa(e, t, n, r, o, a) {
          var i = Ce();
          try {
            return Ie(e)(t, n, r, o, a);
          } catch (e) {
            if ((ye(i), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ba(e, t, n, r, o, a, i) {
          var l = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i);
          } catch (e) {
            if ((ye(l), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Wa(e, t, n, r) {
          var o = Ce();
          try {
            Ie(e)(t, n, r);
          } catch (e) {
            if ((ye(o), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function qa(e, t, n, r, o, a) {
          var i = Ce();
          try {
            return Ie(e)(t, n, r, o, a);
          } catch (e) {
            if ((ye(i), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ua(e, t, n, r) {
          var o = Ce();
          try {
            return Ie(e)(t, n, r);
          } catch (e) {
            if ((ye(o), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Va(e, t, n, r) {
          var o = Ce();
          try {
            Ie(e)(t, n, r);
          } catch (e) {
            if ((ye(o), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ha(e, t, n, r, o, a) {
          var i = Ce();
          try {
            return Ie(e)(t, n, r, o, a);
          } catch (e) {
            if ((ye(i), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ga(e, t, n, r, o) {
          var a = Ce();
          try {
            return Ie(e)(t, n, r, o);
          } catch (e) {
            if ((ye(a), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function za(e, t, n, r, o, a, i) {
          var l = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i);
          } catch (e) {
            if ((ye(l), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ja(e, t, n, r, o, a, i, l) {
          var s = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i, l);
          } catch (e) {
            if ((ye(s), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ka(e, t, n, r, o, a, i, l, s, u, c, d, m, p, _, f, g) {
          var h = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i, l, s, u, c, d, m, p, _, f, g);
          } catch (e) {
            if ((ye(h), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Qa(e, t, n, r, o, a, i, l, s, u, c) {
          var d = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i, l, s, u, c);
          } catch (e) {
            if ((ye(d), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Xa(e, t, n, r, o, a, i, l, s, u) {
          var c = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i, l, s, u);
          } catch (e) {
            if ((ye(c), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ya(e, t, n, r, o, a, i, l, s, u) {
          var c = Ce();
          try {
            Ie(e)(t, n, r, o, a, i, l, s, u);
          } catch (e) {
            if ((ye(c), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function Ja(e) {
          var t = Ce();
          try {
            return Ie(e)();
          } catch (e) {
            if ((ye(t), !(e instanceof E))) throw e;
            return (Qo(1, 0), BigInt(0));
          }
        }
        function Za(e, t, n, r, o, a) {
          var i = Ce();
          try {
            return Ie(e)(t, n, r, o, a);
          } catch (e) {
            if ((ye(i), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ei(e, t, n, r, o) {
          var a = Ce();
          try {
            return Ie(e)(t, n, r, o);
          } catch (e) {
            if ((ye(a), !(e instanceof E))) throw e;
            return (Qo(1, 0), BigInt(0));
          }
        }
        function ti(e, t, n, r, o, a, i, l, s, u, c, d, m) {
          var p = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i, l, s, u, c, d, m);
          } catch (e) {
            if ((ye(p), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ni(e, t, n, r) {
          var o = Ce();
          try {
            return Ie(e)(t, n, r);
          } catch (e) {
            if ((ye(o), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ri(e, t, n, r) {
          var o = Ce();
          try {
            return Ie(e)(t, n, r);
          } catch (e) {
            if ((ye(o), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function oi(e, t, n, r, o, a, i, l) {
          var s = Ce();
          try {
            Ie(e)(t, n, r, o, a, i, l);
          } catch (e) {
            if ((ye(s), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ai(e, t, n, r, o, a, i, l, s, u, c, d) {
          var m = Ce();
          try {
            return Ie(e)(t, n, r, o, a, i, l, s, u, c, d);
          } catch (e) {
            if ((ye(m), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function ii(e, t, n, r, o, a, i, l, s, u, c) {
          var d = Ce();
          try {
            Ie(e)(t, n, r, o, a, i, l, s, u, c);
          } catch (e) {
            if ((ye(d), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        function li(e, t, n, r, o, a, i, l, s, u, c, d, m, p, _, f) {
          var g = Ce();
          try {
            Ie(e)(t, n, r, o, a, i, l, s, u, c, d, m, p, _, f);
          } catch (e) {
            if ((ye(g), !(e instanceof E))) throw e;
            Qo(1, 0);
          }
        }
        var si;
        function ui() {
          (Yo(), R());
        }
        function ci() {
          if (ft > 0) {
            gt = ci;
            return;
          }
          if ((ui(), Q(), ft > 0)) {
            gt = ci;
            return;
          }
          function e() {
            var e;
            (v(!si),
              (si = !0),
              (o.calledRun = !0),
              !C &&
                (X(),
                w == null || w(o),
                (e = o.onRuntimeInitialized) == null || e.call(o),
                D("onRuntimeInitialized"),
                v(
                  !o._main,
                  'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]',
                ),
                Y()));
          }
          (o.setStatus
            ? (o.setStatus("Running..."),
              setTimeout(function () {
                (setTimeout(function () {
                  return o.setStatus("");
                }, 1),
                  e());
              }, 1))
            : e(),
            L());
        }
        function di() {
          var e = g,
            t = h,
            n = !1;
          g = h = function (t) {
            n = !0;
          };
          try {
            Fo(0);
            for (var r of ["stdout", "stderr"]) {
              var o,
                a = Et.analyzePath("/dev/" + r);
              if (!a) return;
              var i = a.object,
                l = i.rdev,
                s = rt.ttys[l];
              (o = s) != null && (o = o.output) != null && o.length && (n = !0);
            }
          } catch (e) {}
          ((g = e),
            (h = t),
            n &&
              be(
                "stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.",
              ));
        }
        var mi;
        ((mi = await le()),
          ci(),
          j
            ? (r = o)
            : (r = new Promise(function (e, t) {
                ((w = e), (A = t));
              })));
        var pi = async function (n) {
          n in e ||
            Object.defineProperty(e, n, {
              configurable: !0,
              get: function () {
                J(
                  "Access to module property ('" +
                    n +
                    "') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.",
                );
              },
            });
        };
        for (var _i of Object.keys(o)) await pi(_i);
        return r;
      };
    })();
    typeof i == "object" && typeof a == "object"
      ? ((a.exports = e), (a.exports.default = e))
      : typeof define == "function" &&
        define.amd &&
        define([], function () {
          return e;
        });
  },
  null,
);
