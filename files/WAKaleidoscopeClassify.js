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
      R = 67108864,
      L = {
        allowedMimeTypes: ["video/mp4", "video/quicktime"],
        withEnforceStrictMimetypeMatch: !0,
        withMimetypeIgnoreParameters: !0,
        withMimetypeFuzzyMatch: !1,
      },
      E = {
        allowedMimeTypes: [
          "image/jpeg",
          "image/png",
          "image/webp",
          "image/gif",
        ],
        withEnforceStrictMimetypeMatch: !0,
        withMimetypeIgnoreParameters: !0,
        withMimetypeFuzzyMatch: !1,
      },
      k = {
        allowedMimeTypes: [
          "audio/ogg; codecs=opus",
          "audio/m4a",
          "audio/x-m4a",
        ],
        withEnforceStrictMimetypeMatch: !1,
        withMimetypeIgnoreParameters: !1,
        withMimetypeFuzzyMatch: !0,
      },
      I = {
        allowedMimeTypes: ["application/zip", "image/webp", "application/was"],
        withEnforceStrictMimetypeMatch: !0,
        withMimetypeIgnoreParameters: !0,
        withMimetypeFuzzyMatch: !1,
      },
      T = {
        allowedMimeTypes: ["audio/ogg; codecs=opus", "audio/m4a"],
        withEnforceStrictMimetypeMatch: !1,
        withMimetypeIgnoreParameters: !0,
        withMimetypeFuzzyMatch: !0,
      };
    function D(e, t) {
      return e === "audio"
        ? k
        : e === "sticker-pack"
          ? I
          : e === "sound-sticker-audio"
            ? T
            : e === "image"
              ? E
              : e === "video" || e === "gif"
                ? L
                : e === "document"
                  ? {
                      allowedMimeTypes: t != null ? [t] : [],
                      withEnforceStrictMimetypeMatch: !1,
                      withMimetypeIgnoreParameters: !1,
                      withMimetypeFuzzyMatch: !1,
                    }
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    function x(e) {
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
    async function $(e, t, n, r) {
      return await N(babelHelpers.extends({ input: e }, D(t, n), r));
    }
    async function P(e, t) {
      return await N(babelHelpers.extends({ input: e }, L, t));
    }
    async function N(t) {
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
          M({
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
        $ = x.getImportObject,
        P = x.start,
        N = await o("WAGetKaleidoscopeWasm").getKaleidoscopeWasm(),
        w = await WebAssembly.instantiate(N, $()),
        A = P(w),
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
    function M(e) {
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
        R = x({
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
      for (var L of a) S.push("--mimetype-hints=" + L);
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
    ((l.kaleidoscopeClassifyRoute = D),
      (l.kaleidoscopeInitFlags = x),
      (l.kaleidoscopeClassifyByMediaType = $),
      (l.kaleidoscopeClassifyVideo = P));
  },
  98,
);
