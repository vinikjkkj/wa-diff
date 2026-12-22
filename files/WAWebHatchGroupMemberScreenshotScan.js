__d(
  "WAWebHatchGroupMemberScreenshotScan",
  [
    "WALogger",
    "WAWebKaleidoscopeWasmFeatureSupport",
    "WAWebMediaWorkerProxy",
    "WAWebNoop",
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
      p = new Set(["image/jpeg", "image/png", "image/webp"]),
      _ = 80,
      f = 5e3,
      g = new Set([
        "wasm-runtime-error",
        "worker-connection-runtime-error",
        "worker-connection-timeout",
      ]),
      h = Object.freeze({
        addAnnotations: function () {},
        addPoint: function () {},
      }),
      y = Object.freeze({ hasTransientFailure: !1, image: null }),
      C = Object.freeze({ hasTransientFailure: !0, image: null });
    function b(e, t) {
      return e.kind !== "card" || e.card.screenshot == null
        ? e
        : {
            card: babelHelpers.extends({}, e.card, { screenshot: null }),
            kind: "card",
            screenshotScan: v(e, t),
          };
    }
    async function v(e, t) {
      var n = e.kind === "card" ? e.card.screenshot : null;
      return e.kind !== "card" || n == null
        ? e
        : S(e.card, n, await R(n.bytes, n.contentType, t));
    }
    function S(e, t, n) {
      var r = n.hasTransientFailure,
        o = n.image,
        a = n.lateScan;
      return {
        card: babelHelpers.extends({}, e, {
          screenshot: o == null ? null : babelHelpers.extends({}, t, o),
        }),
        hasTransientScanFailure: r,
        kind: "card",
        lateScreenshotScan:
          a == null
            ? void 0
            : a.then(function (n) {
                return S(e, t, n);
              }),
      };
    }
    async function R(t, n, r) {
      try {
        if (
          !(await o(
            "WAWebKaleidoscopeWasmFeatureSupport",
          ).checkKaleidoscopeWasmFeatureSupport())
        )
          return (
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-browser-member/screenshot-scan-unavailable",
                ])),
            ),
            y
          );
        if (r.isAnswerPending)
          return (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-browser-member/screenshot-scan-skipped-request-pending",
                ])),
            ),
            C
          );
        var a = await k(I(t), n != null ? n : "application/octet-stream", r),
          i = a.answer,
          l = a.response;
        return l == null
          ? (o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-browser-member/screenshot-scan-timed-out",
                ])),
            ),
            babelHelpers.extends({}, C, { lateScan: i.then(L).catch(E) }))
          : L(l);
      } catch (e) {
        return E(e);
      }
    }
    function L(e) {
      var t = e.result,
        n = e.transferredBuffer;
      if (!t.success)
        return (
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-browser-member/screenshot-scan-failed error=",
                "",
              ])),
            t.error.errorName,
          ),
          g.has(t.error.errorName) ? C : y
        );
      var r = t.value,
        a = r.mimetype,
        i = r.reason,
        l = r.score;
      return l < 0 || l >= _ || !p.has(a)
        ? (o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-browser-member/screenshot-refused score=",
                " reason=",
                " type=",
                "",
              ])),
            l,
            i,
            a,
          ),
          y)
        : {
            hasTransientFailure: !1,
            image: { bytes: new Uint8Array(n), contentType: a },
          };
    }
    function E(e) {
      return (
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-browser-member/screenshot-scan-failed",
              ])),
          )
          .catching(r("getErrorSafe")(e)),
        y
      );
    }
    async function k(e, t, n) {
      var a = r("WAWebNoop"),
        i = new Promise(function (e) {
          a = e;
        }),
        l = function () {
          n.isAnswerPending = !1;
        },
        s = self.setTimeout(function () {
          return a(null);
        }, f);
      try {
        var u = o("WAWebMediaWorkerProxy").kaleidoscopeClassifyInWorker({
          eventFlow: h,
          input: e,
          mediaType: "image",
          rawMimeType: t,
        });
        return (
          (n.isAnswerPending = !0),
          u.then(l, l),
          { answer: u, response: await Promise.race([u, i]) }
        );
      } finally {
        self.clearTimeout(s);
      }
    }
    function I(e) {
      return e.byteOffset === 0 && e.byteLength === e.buffer.byteLength
        ? e.buffer
        : e.slice().buffer;
    }
    ((l.SCAN_TIMEOUT_MS = f),
      (l.deferScreenshotScan = b),
      (l.withScannedScreenshot = v));
  },
  98,
);
