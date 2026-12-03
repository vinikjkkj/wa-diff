__d(
  "WAKaleidoscopeClassify",
  [
    "WAGetKaleidoscopeWasm",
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
    async function L(e, t, n, r) {
      e: {
        if (t === "audio") return await I(e, r);
        if (t === "sticker-pack") return await T(e, r);
        if (t === "sound-sticker-audio") return await D(e, r);
        if (t === "image") return await k(e, r);
        if (t === "video" || t === "gif") return await E(e, r);
        if (t === "document") {
          var o = n != null ? [n] : [];
          return await x(
            babelHelpers.extends(
              {
                input: e,
                allowedMimeTypes: o,
                withEnforceStrictMimetypeMatch: !1,
                withMimetypeIgnoreParameters: !1,
                withMimetypeFuzzyMatch: !1,
              },
              r,
            ),
          );
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    async function E(e, t) {
      var n = ["video/mp4", "video/quicktime"];
      return await x(
        babelHelpers.extends(
          {
            input: e,
            allowedMimeTypes: n,
            withEnforceStrictMimetypeMatch: !0,
            withMimetypeIgnoreParameters: !0,
            withMimetypeFuzzyMatch: !1,
          },
          t,
        ),
      );
    }
    async function k(e, t) {
      var n = ["image/jpeg", "image/png", "image/webp", "image/gif"];
      return await x(
        babelHelpers.extends(
          {
            input: e,
            allowedMimeTypes: n,
            withEnforceStrictMimetypeMatch: !0,
            withMimetypeIgnoreParameters: !0,
            withMimetypeFuzzyMatch: !1,
          },
          t,
        ),
      );
    }
    async function I(e, t) {
      var n = ["audio/ogg; codecs=opus", "audio/m4a", "audio/x-m4a"];
      return await x(
        babelHelpers.extends(
          {
            input: e,
            allowedMimeTypes: n,
            withEnforceStrictMimetypeMatch: !1,
            withMimetypeIgnoreParameters: !1,
            withMimetypeFuzzyMatch: !0,
          },
          t,
        ),
      );
    }
    async function T(e, t) {
      var n = ["application/zip", "image/webp", "application/was"];
      return await x(
        babelHelpers.extends(
          {
            input: e,
            allowedMimeTypes: n,
            withEnforceStrictMimetypeMatch: !0,
            withMimetypeIgnoreParameters: !0,
            withMimetypeFuzzyMatch: !1,
          },
          t,
        ),
      );
    }
    async function D(e, t) {
      return await x(
        babelHelpers.extends(
          {
            input: e,
            allowedMimeTypes: ["audio/ogg; codecs=opus", "audio/m4a"],
            withEnforceStrictMimetypeMatch: !1,
            withMimetypeIgnoreParameters: !0,
            withMimetypeFuzzyMatch: !0,
          },
          t,
        ),
      );
    }
    async function x(t) {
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
        T = I === void 0 ? !1 : I,
        D = t.zipArchiveCheckEnabled,
        x = o("WASI").createWasi(
          $({
            input: y,
            mimetypeHints: f,
            strictJpegScanValidationEnabled: v,
            strictMp4ValidationEnabled: S,
            strictOggOpusValidationEnabled: R,
            zipArchiveCheckEnabled: D,
            allowAv1VideoCodec: _,
            claimedTypeValidationEnabled: h,
            strictAacAdtsValidationEnabled: C,
            strictHeifValidationEnabled: b,
            withEnforceStrictMimetypeMatch: L,
            withMimetypeIgnoreParameters: k,
            withMimetypeFuzzyMatch: E,
            withStreamCheck: T,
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
        P = x.getImportObject,
        N = x.start,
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
    function $(e) {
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
        L = e.withEnforceStrictMimetypeMatch,
        E = e.withMimetypeFuzzyMatch,
        k = e.withMimetypeIgnoreParameters,
        I = e.withStreamCheck,
        T = e.zipArchiveCheckEnabled,
        D = ["kaleidoscope"],
        x =
          (c ? h : 0) +
          (T ? y : 0) +
          (n ? C : 0) +
          (m ? b : 0) +
          (d ? v : 0) +
          (u ? S : 0) +
          (s ? R : 0);
      (x !== 0 && D.push("--flags=" + x),
        D.push("classify"),
        D.push("--json-report=" + _),
        E && D.push("--with-mimetype-fuzzy-match"),
        L && D.push("--with-enforce-strict-mimetype-match"),
        k && D.push("--with-mimetype-ignore-parameters"),
        I && D.push("--with-stream-check"),
        r && D.push("--with-claimed-type-validation"));
      for (var $ of a) D.push("--mimetype-hints=" + $);
      return (
        D.push(p),
        {
          args: D,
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
    ((l.kaleidoscopeClassifyByMediaType = L),
      (l.kaleidoscopeClassifyVideo = E));
  },
  98,
);
