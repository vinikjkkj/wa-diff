__d(
  "WAKaleidoscopeClassify",
  [
    "WAGetKaleidoscopeWasm",
    "WAKaleidoscopeClassifyRoute",
    "WAKaleidoscopeLogger",
    "WAResultOrError",
    "WASI",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p = "input",
      _ = "output",
      f = "/" + p,
      g = "/" + _,
      h = 65536,
      y = 262144,
      C = 524288,
      b = 1048576,
      v = 4194304,
      S = 8388608,
      R = 67108864;
    function L(e) {
      var t = e.allowAv1VideoCodec,
        n = e.strictAacAdtsValidationEnabled,
        r = e.strictHeifValidationEnabled,
        o = e.strictJpegScanValidationEnabled,
        a = e.strictMp4ValidationEnabled,
        i = e.strictOggOpusValidationEnabled,
        l = e.zipArchiveCheckEnabled;
      return (
        (o ? h : 0) +
        (l ? y : 0) +
        (t ? C : 0) +
        (i ? b : 0) +
        (a ? v : 0) +
        (r ? S : 0) +
        (n ? R : 0)
      );
    }
    async function E(e, t, n, r) {
      return await I(
        babelHelpers.extends(
          { input: e },
          o("WAKaleidoscopeClassifyRoute").kaleidoscopeClassifyRoute(t, n),
          r,
        ),
      );
    }
    async function k(e, t) {
      return await I(
        babelHelpers.extends(
          { input: e },
          o("WAKaleidoscopeClassifyRoute").kaleidoscopeClassifyRoute(
            "video",
            null,
          ),
          t,
        ),
      );
    }
    async function I(t) {
      var n,
        a,
        i,
        l,
        p,
        _ = t.allowAv1VideoCodec,
        f = t.allowedMimeTypes,
        h = t.claimedTypeValidationEnabled,
        y = t.input,
        C = t.strictAacAdtsValidationEnabled,
        b = t.strictHeifValidationEnabled,
        v = t.strictJpegScanValidationEnabled,
        S = t.strictMp4ValidationEnabled,
        R = t.strictOggOpusValidationEnabled,
        L = t.withEnforceStrictMimetypeMatch,
        E = t.withMimetypeFuzzyMatch,
        k = t.withMimetypeIgnoreParameters,
        I = t.withStreamCheck,
        D = I === void 0 ? !1 : I,
        x = t.zipArchiveCheckEnabled,
        $ = o("WASI").createWasi(
          T({
            input: y,
            mimetypeHints: f,
            strictJpegScanValidationEnabled: v,
            strictMp4ValidationEnabled: S,
            strictOggOpusValidationEnabled: R,
            zipArchiveCheckEnabled: x,
            allowAv1VideoCodec: _,
            claimedTypeValidationEnabled: h,
            strictAacAdtsValidationEnabled: C,
            strictHeifValidationEnabled: b,
            withEnforceStrictMimetypeMatch: L,
            withMimetypeIgnoreParameters: k,
            withMimetypeFuzzyMatch: E,
            withStreamCheck: D,
            stderr: function (n) {
              o("WAKaleidoscopeLogger")
                .ksLogger()
                .MUSTFIX(
                  e || (e = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                  n,
                );
            },
            stdout: function (t) {
              o("WAKaleidoscopeLogger")
                .ksLogger()
                .DEBUG(
                  s || (s = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                  t,
                );
            },
          }),
        ),
        P = $.getImportObject,
        N = $.start,
        M = await o("WAGetKaleidoscopeWasm").getKaleidoscopeWasm(),
        w = await WebAssembly.instantiate(M, P()),
        A = N(w),
        F = A.exitCode,
        O = A.fs;
      if (F !== 0)
        return (
          o("WAKaleidoscopeLogger")
            .ksLogger()
            .MUSTFIX(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "classifyWithMediaType failed with exit code ",
                  "",
                ])),
              F,
            ),
          o("WAResultOrError").makeError("wasm-runtime-error")
        );
      var B = (n = O[g]) == null ? void 0 : n.content;
      if (typeof B != "string")
        return (
          o("WAKaleidoscopeLogger")
            .ksLogger()
            .MUSTFIX(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "classifyWithMediaType failed invalid result type",
                ])),
            ),
          o("WAResultOrError").makeError("wasm-result-not-json")
        );
      var W = {};
      try {
        W = JSON.parse(B);
      } catch (e) {
        return (
          o("WAKaleidoscopeLogger")
            .ksLogger()
            .catching(r("getErrorSafe")(e))
            .MUSTFIX(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "classifyWithMediaType failed to parse JSON",
                ])),
            ),
          o("WAResultOrError").makeError("wasm-invalid-json")
        );
      }
      return typeof ((a = W) == null ? void 0 : a.score) != "number"
        ? (o("WAKaleidoscopeLogger")
            .ksLogger()
            .MUSTFIX(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "classifyWithMediaType score is null",
                ])),
            ),
          o("WAResultOrError").makeError("wasm-invalid-json"))
        : o("WAResultOrError").makeResult({
            mimetype:
              ((i = W) == null ? void 0 : i.mimetype) ||
              "application/octet-stream",
            extension: ((l = W) == null ? void 0 : l.extension) || null,
            score: W.score,
            reason:
              typeof ((p = W) == null ? void 0 : p.reason) == "number"
                ? W.reason
                : 0,
          });
    }
    function T(e) {
      var t,
        n = e.allowAv1VideoCodec,
        r = e.claimedTypeValidationEnabled,
        o = e.input,
        a = e.mimetypeHints,
        i = e.stderr,
        l = e.stdout,
        s = e.strictAacAdtsValidationEnabled,
        u = e.strictHeifValidationEnabled,
        c = e.strictJpegScanValidationEnabled,
        d = e.strictMp4ValidationEnabled,
        m = e.strictOggOpusValidationEnabled,
        h = e.withEnforceStrictMimetypeMatch,
        y = e.withMimetypeFuzzyMatch,
        C = e.withMimetypeIgnoreParameters,
        b = e.withStreamCheck,
        v = e.zipArchiveCheckEnabled,
        S = ["kaleidoscope"],
        R = L({
          strictJpegScanValidationEnabled: c,
          strictOggOpusValidationEnabled: m,
          strictMp4ValidationEnabled: d,
          zipArchiveCheckEnabled: v,
          allowAv1VideoCodec: n,
          strictAacAdtsValidationEnabled: s,
          strictHeifValidationEnabled: u,
        });
      (R !== 0 && S.push("--flags=" + R),
        S.push("classify"),
        S.push("--json-report=" + _),
        y && S.push("--with-mimetype-fuzzy-match"),
        h && S.push("--with-enforce-strict-mimetype-match"),
        C && S.push("--with-mimetype-ignore-parameters"),
        b && S.push("--with-stream-check"),
        r && S.push("--with-claimed-type-validation"));
      for (var E of a) S.push("--mimetype-hints=" + E);
      return (
        S.push(p),
        {
          args: S,
          fs:
            ((t = {}),
            (t[f] = {
              path: f,
              timestamps: {
                access: new Date(),
                change: new Date(),
                modification: new Date(),
              },
              mode: "binary",
              content: new Uint8Array(o),
            }),
            (t[g] = {
              path: g,
              timestamps: {
                access: new Date(),
                change: new Date(),
                modification: new Date(),
              },
              mode: "string",
              content: "",
            }),
            t),
          stdout: l,
          stderr: i,
          moduleName: "WAKaleidoscopeClassify_CLI",
        }
      );
    }
    ((l.kaleidoscopeInitFlags = L),
      (l.kaleidoscopeClassifyByMediaType = E),
      (l.kaleidoscopeClassifyVideo = k));
  },
  98,
);
