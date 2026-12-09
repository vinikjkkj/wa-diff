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
      p,
      _,
      f = 67108864,
      g = 64 * 1024 * 1024,
      h = 80,
      y = 16,
      C = 2,
      b = 4,
      v = 65536,
      S = 4194304,
      R = 1073741824;
    async function L(t, n, r, a) {
      if (t.byteLength > f)
        return o("WAResultOrError").makeError("input-over-limit");
      var i = o("WAKaleidoscopeClassify").kaleidoscopeClassifyRoute(n, r),
        l = o("WAKaleidoscopeClassify").kaleidoscopeInitFlags(a),
        s = V(i, a),
        u = await P(async function (n) {
          var r;
          try {
            var a = await O(n, l),
              u = await q(n, i.allowedMimeTypes, s);
            r = await a.classifyBufWith(new Uint8Array(t), u);
          } catch (t) {
            var c = j(t);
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
            memoryBytes: F(n),
          };
          return {
            value: o("WAResultOrError").makeResult(d),
            discard: d.score >= h,
          };
        });
      return u.success ? u.value : u;
    }
    async function E(e) {
      return e.byteLength > f
        ? o("WAResultOrError").makeError("input-over-limit")
        : await P(async function (t) {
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
              var r = j(e);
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
    async function k(e, t, n, r) {
      if (e.byteLength > f)
        return o("WAResultOrError").makeError("input-over-limit");
      var a = r == null || r.trim() === "" ? null : r;
      t == null || t.addPoint("extraction_start");
      var i = await P(async function (r) {
        var i = await H(r, e, n, a);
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
            (i = await H(r, e, n, null))),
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
    async function I(e) {
      var t = e.fields,
        n = e.hints,
        r = e.input,
        a = e.logProvenanceDetails,
        i = a === void 0 ? !0 : a;
      return r.byteLength > f
        ? o("WAResultOrError").makeError("input-over-limit")
        : await P(async function (e) {
            try {
              var a = await e.exports.provenance.write(
                new Uint8Array(r),
                z(t),
                [].concat(n != null ? n : []),
              );
              return {
                value: o("WAResultOrError").makeResult(
                  o("WAByteArray").uint8ArrayToBuffer(a),
                ),
                discard: !1,
              };
            } catch (e) {
              var l = j(e);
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
    async function T() {
      await $(async function () {
        await N();
      });
    }
    var D = null,
      x = Promise.resolve();
    function $(e) {
      var t = x.then(e);
      return (
        (x = t.then(
          function () {},
          function () {},
        )),
        t
      );
    }
    async function P(e, t) {
      return (
        t === void 0 && (t = !0),
        await $(async function () {
          var n;
          try {
            n = await N();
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
              (i || F(n) > g) && M(n, t),
              o("WAResultOrError").makeResult(l)
            );
          } catch (e) {
            return (
              M(n, t),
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
    function N() {
      return (
        D == null &&
          (D = A().catch(function (e) {
            throw ((D = null), e);
          })),
        D
      );
    }
    function M(e, t) {
      D = null;
      try {
        w(e);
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
    function w(e) {
      var t = Reflect.get(e.exports, "_util"),
        n = typeof t == "object" && t != null ? Reflect.get(t, "stop") : void 0;
      if (typeof n != "function")
        throw r("err")(
          "the Kaleidoscope component bindings have no stop method",
        );
      n.call(t);
    }
    async function A() {
      var e = [],
        t = await o("kaleidoscope").instantiate(
          async function (e) {
            var t = Q()[e];
            if (t == null) throw r("err")("Unknown core module: " + e);
            return await o("WAWasmModuleCache").loadWasmModule(t);
          },
          re,
          async function (t, n) {
            var r = await WebAssembly.instantiate(t, n);
            for (var o of Object.values(r.exports))
              o instanceof WebAssembly.Memory && e.push(o);
            return r;
          },
          { shim: { globals: { WebAssembly: oe() } } },
        );
      return { exports: t, memories: e, handle: null, matchers: new Map() };
    }
    function F(e) {
      return e.memories.reduce(function (e, t) {
        return e + t.buffer.byteLength;
      }, 0);
    }
    async function O(e, t) {
      var n = e.handle;
      if (n != null && n.initFlags === t) return n.handle;
      n != null && ((e.handle = null), W(n.handle));
      var r = await e.exports.classifier.createHandle(t);
      return ((e.handle = { initFlags: t, handle: r }), r);
    }
    var B =
      (typeof Symbol == "function" ? Symbol.dispose : "@@dispose") ||
      Symbol.for("dispose");
    function W(e) {
      var t = Reflect.get(e, B);
      if (typeof t != "function")
        throw r("err")(
          "a Kaleidoscope component resource has no dispose method",
        );
      t.call(e);
    }
    async function q(e, t, n) {
      var r = JSON.stringify([n, t]),
        o = e.matchers.get(r);
      if (o != null) return (e.matchers.delete(r), e.matchers.set(r, o), o);
      e.matchers.size >= y && U(e.matchers);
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
    function U(e) {
      for (var t of e) {
        var n = t[0],
          r = t[1];
        (e.delete(n), W(r));
        return;
      }
    }
    function V(e, t) {
      var n = t.claimedTypeValidationEnabled,
        r = t.withStreamCheck;
      return (
        (e.withMimetypeIgnoreParameters ? C : 0) +
        (e.withMimetypeFuzzyMatch ? b : 0) +
        (e.withEnforceStrictMimetypeMatch ? v : 0) +
        (n ? S : 0) +
        (r === !0 ? R : 0)
      );
    }
    async function H(e, t, n, r) {
      try {
        var o = await e.exports.provenance.read(
          new Uint8Array(t),
          [].concat(n),
          r,
        );
        return { report: G(o), refusedAllowlists: !1 };
      } catch (e) {
        var a = j(e);
        if (a === "invalid-allowlists" && r != null)
          return { report: null, refusedAllowlists: !0 };
        if (a === "engine-error")
          return {
            report: {
              iptc: { created_with_genai: !1, edited_with_genai: !1 },
              c2pa: { created_with_genai: !1, edited_with_genai: !1 },
              error_code: K(e),
            },
            refusedAllowlists: !1,
          };
        throw e;
      }
    }
    function G(e) {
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
    function z(e) {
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
    function j(e) {
      return typeof e == "object" &&
        e != null &&
        !(e instanceof Error) &&
        typeof e.tag == "string"
        ? e.tag
        : null;
    }
    function K(e) {
      return typeof e == "object" && e != null ? e.val : void 0;
    }
    function Q() {
      var e;
      return {
        "kaleidoscope.core.wasm": (e = r("bx")).getURL(e("88106")),
        "kaleidoscope.core2.wasm": e.getURL(e("88107")),
        "kaleidoscope.core3.wasm": e.getURL(e("88108")),
      };
    }
    var X = function () {},
      Y = function () {},
      J = function () {};
    function Z() {
      return Promise.resolve({ tag: "ok", val: void 0 });
    }
    async function ee(e) {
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
    function te() {
      return ne.apply(this, arguments);
    }
    function ne() {
      return (
        (ne = babelHelpers.wrapAsyncGenerator(function* () {})),
        ne.apply(this, arguments)
      );
    }
    var re = {
      "wasi:cli/environment": {
        getArguments: function () {
          return [];
        },
      },
      "wasi:cli/exit": { exitWithCode: function (t) {} },
      "wasi:cli/stderr": { writeViaStream: ee },
      "wasi:cli/stdin": {
        readViaStream: function () {
          return [te(), Z()];
        },
      },
      "wasi:cli/stdout": { writeViaStream: ee },
      "wasi:cli/terminal-input": { TerminalInput: X },
      "wasi:cli/terminal-output": { TerminalOutput: Y },
      "wasi:cli/terminal-stderr": { getTerminalStderr: function () {} },
      "wasi:cli/terminal-stdin": { getTerminalStdin: function () {} },
      "wasi:cli/terminal-stdout": { getTerminalStdout: function () {} },
      "wasi:clocks/monotonic-clock": { waitFor: function () {} },
      "wasi:filesystem/preopens": {
        getDirectories: function () {
          return [];
        },
      },
      "wasi:filesystem/types": { Descriptor: J },
      "wasi:random/insecure-seed": {
        getInsecureSeed: function () {
          return [0, 0];
        },
      },
    };
    function oe() {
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
    ((l.componentClassifyByMediaType = L),
      (l.componentMp4RepairMux = E),
      (l.componentDetectAiProvenance = k),
      (l.componentProvenanceWrite = I),
      (l.prewarmKaleidoscopeComponent = T));
  },
  98,
);
