__d(
  "WAKaleidoscopeComponent",
  [
    "WAByteArray",
    "WAKaleidoscopeClassify",
    "WAKaleidoscopeClassifyRoute",
    "WAKaleidoscopeLogger",
    "WAKaleidoscopeProvenance",
    "WAResultOrError",
    "WAWasmModuleCache",
    "bx",
    "err",
    "getErrorSafe",
    "kaleidoscope",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = 67108864,
      g = 64 * 1024 * 1024,
      h = 80,
      y = 16;
    async function C(t, n, r, a) {
      if (t.byteLength > f)
        return o("WAResultOrError").makeError("input-over-limit");
      var i = o("WAKaleidoscopeClassifyRoute").kaleidoscopeClassifyRoute(n, r),
        l = o("WAKaleidoscopeClassify").kaleidoscopeInitFlags(a),
        s = o("WAKaleidoscopeClassifyRoute").kaleidoscopeClassifyFlags(i, a),
        u = await I(async function (n) {
          var r;
          try {
            var a = await N(n, l),
              u = await A(n, i.allowedMimeTypes, s);
            r = await a.classifyBufWith(new Uint8Array(t), u);
          } catch (t) {
            var c = q(t);
            if (c == null) throw t;
            return (
              o("WAKaleidoscopeLogger")
                .ksLogger()
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "WAKaleidoscopeComponent classification error: ",
                      "",
                    ])),
                  c,
                ),
              {
                value: o("WAResultOrError").makeError("call-failed"),
                discard: !1,
              }
            );
          }
          var d = {
            mimetype:
              r.mimetype != null && r.mimetype !== ""
                ? r.mimetype
                : "application/octet-stream",
            extension:
              r.extension != null && r.extension !== "" ? r.extension : null,
            score: r.score,
            reason: Number(r.reason),
            memoryBytes: P(n),
          };
          return {
            value: o("WAResultOrError").makeResult(d),
            discard: d.score >= h,
          };
        });
      return u.success ? u.value : u;
    }
    async function b(e) {
      return e.byteLength > f
        ? o("WAResultOrError").makeError("input-over-limit")
        : await I(async function (t) {
            try {
              var n = await t.exports.mediaUtils.mp4RepairMux(
                new Uint8Array(e),
                !0,
              );
              return {
                value: o("WAResultOrError").makeResult(
                  o("WAByteArray").uint8ArrayToBuffer(n),
                ),
                discard: !1,
              };
            } catch (e) {
              var r = q(e);
              if (r == null) throw e;
              return (
                o("WAKaleidoscopeLogger")
                  .ksLogger()
                  .MUSTFIX(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "Mp4repairmux failed: ",
                        "",
                      ])),
                    r,
                  ),
                {
                  value: o("WAResultOrError").makeError(
                    r === "invalid-media" ? "invalid-media" : "internal-error",
                  ),
                  discard: !1,
                }
              );
            }
          });
    }
    async function v(e, t, n, r) {
      if (e.byteLength > f)
        return o("WAResultOrError").makeError("input-over-limit");
      var a = r == null || r.trim() === "" ? null : r;
      t == null || t.addPoint("extraction_start");
      var i = await I(async function (r) {
        var i = await O(r, e, n, a);
        return (
          i.refusedAllowlists &&
            (o("WAKaleidoscopeLogger")
              .ksLogger()
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "detectAiProvenance: the component refused the allowlists",
                  ])),
              ),
            (i = await O(r, e, n, null))),
          {
            value: o("WAKaleidoscopeProvenance").provenanceOutcomeFromReport(
              i.report,
              t,
            ),
            discard: !1,
          }
        );
      });
      return i;
    }
    async function S(e) {
      var t = e.fields,
        n = e.hints,
        r = e.input,
        a = e.logProvenanceDetails,
        i = a === void 0 ? !0 : a;
      return r.byteLength > f
        ? o("WAResultOrError").makeError("input-over-limit")
        : await I(async function (e) {
            try {
              var a = await e.exports.provenance.write(
                new Uint8Array(r),
                W(t),
                [].concat(n != null ? n : []),
              );
              return {
                value: o("WAResultOrError").makeResult(
                  o("WAByteArray").uint8ArrayToBuffer(a),
                ),
                discard: !1,
              };
            } catch (e) {
              var l = q(e);
              if (l == null) throw e;
              var s = l === "unsupported" || l === "refused";
              return (
                i &&
                  (s
                    ? o("WAKaleidoscopeLogger")
                        .ksLogger()
                        .DEBUG(
                          c ||
                            (c = babelHelpers.taggedTemplateLiteralLoose([
                              "provenanceWrite did not write: ",
                              "",
                            ])),
                          l,
                        )
                    : o("WAKaleidoscopeLogger")
                        .ksLogger()
                        .WARN(
                          d ||
                            (d = babelHelpers.taggedTemplateLiteralLoose([
                              "provenanceWrite failed: ",
                              "",
                            ])),
                          l,
                        )),
                {
                  value: o("WAResultOrError").makeError(
                    s ? "invalid-media" : "internal-error",
                  ),
                  discard: !1,
                }
              );
            }
          }, i);
    }
    async function R() {
      await k(async function () {
        await T();
      });
    }
    var L = null,
      E = Promise.resolve();
    function k(e) {
      var t = E.then(e);
      return (
        (E = t.then(
          function () {},
          function () {},
        )),
        t
      );
    }
    async function I(e, t) {
      return (
        t === void 0 && (t = !0),
        await k(async function () {
          var n;
          try {
            n = await T();
          } catch (e) {
            return (
              t &&
                o("WAKaleidoscopeLogger")
                  .ksLogger()
                  .WARN(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "WAKaleidoscopeComponent instantiation failed: ",
                        "",
                      ])),
                    r("getErrorSafe")(e).message,
                  ),
              o("WAResultOrError").makeError("instantiation-failed")
            );
          }
          try {
            var a = await e(n),
              i = a.discard,
              l = a.value;
            return (
              (i || P(n) > g) && D(n, t),
              o("WAResultOrError").makeResult(l)
            );
          } catch (e) {
            return (
              D(n, t),
              t &&
                o("WAKaleidoscopeLogger")
                  .ksLogger()
                  .WARN(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "WAKaleidoscopeComponent call failed: ",
                        "",
                      ])),
                    r("getErrorSafe")(e).message,
                  ),
              o("WAResultOrError").makeError("call-failed")
            );
          }
        })
      );
    }
    function T() {
      return (
        L == null &&
          (L = $().catch(function (e) {
            throw ((L = null), e);
          })),
        L
      );
    }
    function D(e, t) {
      L = null;
      try {
        x(e);
      } catch (e) {
        t &&
          o("WAKaleidoscopeLogger")
            .ksLogger()
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "WAKaleidoscopeComponent stop failed: ",
                  "",
                ])),
              r("getErrorSafe")(e).message,
            );
      }
    }
    function x(e) {
      var t = Reflect.get(e.exports, "_util"),
        n = typeof t == "object" && t != null ? Reflect.get(t, "stop") : void 0;
      if (typeof n != "function")
        throw r("err")(
          "the Kaleidoscope component bindings have no stop method",
        );
      n.call(t);
    }
    async function $() {
      var e = [],
        t = await o("kaleidoscope").instantiate(
          async function (e) {
            var t = V()[e];
            if (t == null) throw r("err")("Unknown core module: " + e);
            return await o("WAWasmModuleCache").loadWasmModule(t);
          },
          Y,
          async function (t, n) {
            var r = await WebAssembly.instantiate(t, n);
            for (var o of Object.values(r.exports))
              o instanceof WebAssembly.Memory && e.push(o);
            return r;
          },
          { shim: { globals: { WebAssembly: J() } } },
        );
      return { exports: t, memories: e, handle: null, matchers: new Map() };
    }
    function P(e) {
      return e.memories.reduce(function (e, t) {
        return e + t.buffer.byteLength;
      }, 0);
    }
    async function N(e, t) {
      var n = e.handle;
      if (n != null && n.initFlags === t) return n.handle;
      n != null && ((e.handle = null), w(n.handle));
      var r = await e.exports.classifier.createHandle(t);
      return ((e.handle = { initFlags: t, handle: r }), r);
    }
    var M =
      (typeof Symbol == "function" ? Symbol.dispose : "@@dispose") ||
      Symbol.for("dispose");
    function w(e) {
      var t = Reflect.get(e, M);
      if (typeof t != "function")
        throw r("err")(
          "a Kaleidoscope component resource has no dispose method",
        );
      t.call(e);
    }
    async function A(e, t, n) {
      var r = JSON.stringify([n, t]),
        o = e.matchers.get(r);
      if (o != null) return (e.matchers.delete(r), e.matchers.set(r, o), o);
      e.matchers.size >= y && F(e.matchers);
      var a = await new e.exports.classifier.Matcher();
      return (
        await t.reduce(function (e, t) {
          return e.then(function () {
            return a.addMimetype(t);
          });
        }, Promise.resolve()),
        await a.setFlags(n),
        e.matchers.set(r, a),
        a
      );
    }
    function F(e) {
      for (var t of e) {
        var n = t[0],
          r = t[1];
        (e.delete(n), w(r));
        return;
      }
    }
    async function O(e, t, n, r) {
      try {
        var o = await e.exports.provenance.read(
          new Uint8Array(t),
          [].concat(n),
          r,
        );
        return { report: B(o), refusedAllowlists: !1 };
      } catch (e) {
        var a = q(e);
        if (a === "invalid-allowlists" && r != null)
          return { report: null, refusedAllowlists: !0 };
        if (a === "engine-error")
          return {
            report: {
              iptc: { created_with_genai: !1, edited_with_genai: !1 },
              c2pa: { created_with_genai: !1, edited_with_genai: !1 },
              error_code: U(e),
            },
            refusedAllowlists: !1,
          };
        throw e;
      }
    }
    function B(e) {
      var t = e.mapped;
      return {
        iptc: {
          created_with_genai: e.iptc.createdWithGenai,
          edited_with_genai: e.iptc.editedWithGenai,
        },
        c2pa: {
          created_with_genai: e.c2pa.createdWithGenai,
          edited_with_genai: e.c2pa.editedWithGenai,
        },
        mapped_fields:
          t == null
            ? null
            : babelHelpers.extends(
                {},
                t.digitalSourceType != null
                  ? { digital_source_type: t.digitalSourceType }
                  : null,
                {
                  make: t.make,
                  model: t.model,
                  ai_system_used: t.aiSystemUsed,
                  publisher: t.publisher,
                  history: t.history,
                },
              ),
      };
    }
    function W(e) {
      var t, n, r, o, a;
      return {
        digitalSourceType: e.digitalSourceType,
        make: [].concat((t = e.make) != null ? t : []),
        model: [].concat((n = e.model) != null ? n : []),
        aiSystemUsed: [].concat((r = e.aiSystemUsed) != null ? r : []),
        publisher: [].concat((o = e.publisher) != null ? o : []),
        history: ((a = e.history) != null ? a : []).map(function (e) {
          var t = e.action,
            n = e.parameters;
          return { action: t, parameters: n };
        }),
      };
    }
    function q(e) {
      return typeof e == "object" &&
        e != null &&
        !(e instanceof Error) &&
        typeof e.tag == "string"
        ? e.tag
        : null;
    }
    function U(e) {
      return typeof e == "object" && e != null ? e.val : void 0;
    }
    function V() {
      var e;
      return {
        "kaleidoscope.core.wasm": (e = r("bx")).getURL(e("88106")),
        "kaleidoscope.core2.wasm": e.getURL(e("88107")),
        "kaleidoscope.core3.wasm": e.getURL(e("88108")),
      };
    }
    var H = function () {},
      G = function () {},
      z = function () {};
    function j() {
      return Promise.resolve({ tag: "ok", val: void 0 });
    }
    async function K(e) {
      var t = !1,
        n = !1,
        r;
      try {
        for (
          var o = babelHelpers.asyncIterator(e), a;
          (t = !(a = await o.next()).done);
          t = !1
        )
          var i = a.value;
      } catch (e) {
        ((n = !0), (r = e));
      } finally {
        try {
          t && o.return != null && (await o.return());
        } finally {
          if (n) throw r;
        }
      }
      return { tag: "ok", val: void 0 };
    }
    function Q() {
      return X.apply(this, arguments);
    }
    function X() {
      return (
        (X = babelHelpers.wrapAsyncGenerator(function* () {})),
        X.apply(this, arguments)
      );
    }
    var Y = {
      "wasi:cli/environment": {
        getArguments: function () {
          return [];
        },
      },
      "wasi:cli/exit": { exitWithCode: function (t) {} },
      "wasi:cli/stderr": { writeViaStream: K },
      "wasi:cli/stdin": {
        readViaStream: function () {
          return [Q(), j()];
        },
      },
      "wasi:cli/stdout": { writeViaStream: K },
      "wasi:cli/terminal-input": { TerminalInput: H },
      "wasi:cli/terminal-output": { TerminalOutput: G },
      "wasi:cli/terminal-stderr": { getTerminalStderr: function () {} },
      "wasi:cli/terminal-stdin": { getTerminalStdin: function () {} },
      "wasi:cli/terminal-stdout": { getTerminalStdout: function () {} },
      "wasi:clocks/monotonic-clock": { waitFor: function () {} },
      "wasi:filesystem/preopens": {
        getDirectories: function () {
          return [];
        },
      },
      "wasi:filesystem/types": { Descriptor: z },
      "wasi:random/insecure-seed": {
        getInsecureSeed: function () {
          return [0, 0];
        },
      },
    };
    function J() {
      var e = Object.create(WebAssembly);
      return (
        Object.defineProperty(e, "Suspending", {
          value: function (t) {
            return function () {
              var e = t.apply(void 0, arguments);
              if (
                e != null &&
                (typeof e == "object" || typeof e == "function") &&
                typeof e.then == "function"
              )
                throw r("err")(
                  "a Kaleidoscope component import tried to suspend",
                );
              return e;
            };
          },
        }),
        Object.defineProperty(e, "promising", {
          value: function (t) {
            return function () {
              for (
                var e = arguments.length, n = new Array(e), r = 0;
                r < e;
                r++
              )
                n[r] = arguments[r];
              return new Promise(function (e) {
                return e(t.apply(void 0, n));
              });
            };
          },
        }),
        e
      );
    }
    ((l.componentClassifyByMediaType = C),
      (l.componentMp4RepairMux = b),
      (l.componentDetectAiProvenance = v),
      (l.componentProvenanceWrite = S),
      (l.prewarmKaleidoscopeComponent = R));
  },
  98,
);
