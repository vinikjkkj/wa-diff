__d(
  "WAKaleidoscopeComponent",
  [
    "WAByteArray",
    "WAKaleidoscopeClassify",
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
      p = 67108864,
      _ = 64 * 1024 * 1024,
      f = 80,
      g = 16,
      h = 2,
      y = 4,
      C = 65536,
      b = 4194304,
      v = 1073741824;
    async function S(e, t, n, r) {
      if (e.byteLength > p)
        return o("WAResultOrError").makeError("input-over-limit");
      var a = o("WAKaleidoscopeClassify").kaleidoscopeClassifyRoute(t, n),
        i = o("WAKaleidoscopeClassify").kaleidoscopeInitFlags(r),
        l = W(a, r);
      return await x(async function (t) {
        var n = await w(t, i),
          r = await O(t, a.allowedMimeTypes, l),
          o = await n.classifyBufWith(new Uint8Array(e), r),
          s = {
            mimetype:
              o.mimetype != null && o.mimetype !== ""
                ? o.mimetype
                : "application/octet-stream",
            extension:
              o.extension != null && o.extension !== "" ? o.extension : null,
            score: o.score,
            reason: Number(o.reason),
            memoryBytes: M(t),
          };
        return { value: s, discard: s.score >= f };
      });
    }
    async function R(t) {
      return t.byteLength > p
        ? o("WAResultOrError").makeError("input-over-limit")
        : await x(async function (n) {
            try {
              var r = await n.exports.mediaUtils.mp4RepairMux(
                new Uint8Array(t),
                !0,
              );
              return {
                value: o("WAResultOrError").makeResult(
                  o("WAByteArray").uint8ArrayToBuffer(r),
                ),
                discard: !1,
              };
            } catch (t) {
              var a = H(t);
              if (a == null) throw t;
              return (
                o("WAKaleidoscopeLogger")
                  .ksLogger()
                  .MUSTFIX(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "Mp4repairmux failed: ",
                        "",
                      ])),
                    a,
                  ),
                {
                  value: o("WAResultOrError").makeError(
                    a === "invalid-media" ? "invalid-media" : "internal-error",
                  ),
                  discard: !1,
                }
              );
            }
          });
    }
    async function L(e, t, n, r) {
      if (e.byteLength > p)
        return o("WAResultOrError").makeError("input-over-limit");
      var a = r == null || r.trim() === "" ? null : r;
      t == null || t.addPoint("extraction_start");
      var i = await x(async function (r) {
        var i = await q(r, e, n, a);
        return (
          i.refusedAllowlists &&
            (o("WAKaleidoscopeLogger")
              .ksLogger()
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "detectAiProvenance: the component refused the allowlists",
                  ])),
              ),
            (i = await q(r, e, n, null))),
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
    async function E(e) {
      var t = e.fields,
        n = e.hints,
        r = e.input,
        a = e.logProvenanceDetails,
        i = a === void 0 ? !0 : a;
      return r.byteLength > p
        ? o("WAResultOrError").makeError("input-over-limit")
        : await x(async function (e) {
            try {
              var a = await e.exports.provenance.write(
                new Uint8Array(r),
                V(t),
                [].concat(n != null ? n : []),
              );
              return {
                value: o("WAResultOrError").makeResult(
                  o("WAByteArray").uint8ArrayToBuffer(a),
                ),
                discard: !1,
              };
            } catch (e) {
              var l = H(e);
              if (l == null) throw e;
              var s = l === "unsupported" || l === "refused";
              return (
                i &&
                  (s
                    ? o("WAKaleidoscopeLogger")
                        .ksLogger()
                        .DEBUG(
                          u ||
                            (u = babelHelpers.taggedTemplateLiteralLoose([
                              "provenanceWrite did not write: ",
                              "",
                            ])),
                          l,
                        )
                    : o("WAKaleidoscopeLogger")
                        .ksLogger()
                        .WARN(
                          c ||
                            (c = babelHelpers.taggedTemplateLiteralLoose([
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
    async function k() {
      await D(async function () {
        await $();
      });
    }
    var I = null,
      T = Promise.resolve();
    function D(e) {
      var t = T.then(e);
      return (
        (T = t.then(
          function () {},
          function () {},
        )),
        t
      );
    }
    async function x(e, t) {
      return (
        t === void 0 && (t = !0),
        await D(async function () {
          var n;
          try {
            n = await $();
          } catch (e) {
            return (
              t &&
                o("WAKaleidoscopeLogger")
                  .ksLogger()
                  .WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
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
            return ((i || M(n) > _) && P(), o("WAResultOrError").makeResult(l));
          } catch (e) {
            return (
              P(),
              t &&
                o("WAKaleidoscopeLogger")
                  .ksLogger()
                  .WARN(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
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
    function $() {
      return (
        I == null &&
          (I = N().catch(function (e) {
            throw ((I = null), e);
          })),
        I
      );
    }
    function P() {
      I = null;
    }
    async function N() {
      var e = [],
        t = await o("kaleidoscope").instantiate(
          async function (e) {
            var t = z()[e];
            if (t == null) throw r("err")("Unknown core module: " + e);
            return await o("WAWasmModuleCache").loadWasmModule(t);
          },
          ee,
          async function (t, n) {
            var r = await WebAssembly.instantiate(t, n);
            for (var o of Object.values(r.exports))
              o instanceof WebAssembly.Memory && e.push(o);
            return r;
          },
          { shim: { globals: { WebAssembly: te() } } },
        );
      return { exports: t, memories: e, handle: null, matchers: new Map() };
    }
    function M(e) {
      return e.memories.reduce(function (e, t) {
        return e + t.buffer.byteLength;
      }, 0);
    }
    async function w(e, t) {
      var n = e.handle;
      if (n != null && n.initFlags === t) return n.handle;
      n != null && ((e.handle = null), F(n.handle));
      var r = await e.exports.classifier.createHandle(t);
      return ((e.handle = { initFlags: t, handle: r }), r);
    }
    var A =
      (typeof Symbol == "function" ? Symbol.dispose : "@@dispose") ||
      Symbol.for("dispose");
    function F(e) {
      var t = Reflect.get(e, A);
      if (typeof t != "function")
        throw r("err")(
          "a Kaleidoscope component resource has no dispose method",
        );
      t.call(e);
    }
    async function O(e, t, n) {
      var r = JSON.stringify([n, t]),
        o = e.matchers.get(r);
      if (o != null) return (e.matchers.delete(r), e.matchers.set(r, o), o);
      e.matchers.size >= g && B(e.matchers);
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
    function B(e) {
      for (var t of e) {
        var n = t[0],
          r = t[1];
        (e.delete(n), F(r));
        return;
      }
    }
    function W(e, t) {
      var n = t.claimedTypeValidationEnabled,
        r = t.withStreamCheck;
      return (
        (e.withMimetypeIgnoreParameters ? h : 0) +
        (e.withMimetypeFuzzyMatch ? y : 0) +
        (e.withEnforceStrictMimetypeMatch ? C : 0) +
        (n ? b : 0) +
        (r === !0 ? v : 0)
      );
    }
    async function q(e, t, n, r) {
      try {
        var o = await e.exports.provenance.read(
          new Uint8Array(t),
          [].concat(n),
          r,
        );
        return { report: U(o), refusedAllowlists: !1 };
      } catch (e) {
        var a = H(e);
        if (a === "invalid-allowlists" && r != null)
          return { report: null, refusedAllowlists: !0 };
        if (a === "engine-error")
          return {
            report: {
              iptc: { created_with_genai: !1, edited_with_genai: !1 },
              c2pa: { created_with_genai: !1, edited_with_genai: !1 },
              error_code: G(e),
            },
            refusedAllowlists: !1,
          };
        throw e;
      }
    }
    function U(e) {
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
    function V(e) {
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
    function H(e) {
      return typeof e == "object" &&
        e != null &&
        !(e instanceof Error) &&
        typeof e.tag == "string"
        ? e.tag
        : null;
    }
    function G(e) {
      return typeof e == "object" && e != null ? e.val : void 0;
    }
    function z() {
      var e;
      return {
        "kaleidoscope.core.wasm": (e = r("bx")).getURL(e("88106")),
        "kaleidoscope.core2.wasm": e.getURL(e("88107")),
        "kaleidoscope.core3.wasm": e.getURL(e("88108")),
      };
    }
    var j = function () {},
      K = function () {},
      Q = function () {};
    function X() {
      return Promise.resolve({ tag: "ok", val: void 0 });
    }
    async function Y(e) {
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
    function J() {
      return Z.apply(this, arguments);
    }
    function Z() {
      return (
        (Z = babelHelpers.wrapAsyncGenerator(function* () {})),
        Z.apply(this, arguments)
      );
    }
    var ee = {
      "wasi:cli/environment": {
        getArguments: function () {
          return [];
        },
      },
      "wasi:cli/exit": { exitWithCode: function (t) {} },
      "wasi:cli/stderr": { writeViaStream: Y },
      "wasi:cli/stdin": {
        readViaStream: function () {
          return [J(), X()];
        },
      },
      "wasi:cli/stdout": { writeViaStream: Y },
      "wasi:cli/terminal-input": { TerminalInput: j },
      "wasi:cli/terminal-output": { TerminalOutput: K },
      "wasi:cli/terminal-stderr": { getTerminalStderr: function () {} },
      "wasi:cli/terminal-stdin": { getTerminalStdin: function () {} },
      "wasi:cli/terminal-stdout": { getTerminalStdout: function () {} },
      "wasi:clocks/monotonic-clock": { waitFor: function () {} },
      "wasi:filesystem/preopens": {
        getDirectories: function () {
          return [];
        },
      },
      "wasi:filesystem/types": { Descriptor: Q },
      "wasi:random/insecure-seed": {
        getInsecureSeed: function () {
          return [0, 0];
        },
      },
    };
    function te() {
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
    ((l.componentClassifyByMediaType = S),
      (l.componentMp4RepairMux = R),
      (l.componentDetectAiProvenance = L),
      (l.componentProvenanceWrite = E),
      (l.prewarmKaleidoscopeComponent = k));
  },
  98,
);
