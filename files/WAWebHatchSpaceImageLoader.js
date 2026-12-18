__d(
  "WAWebHatchSpaceImageLoader",
  [
    "WALogger",
    "WAPromiseDelays",
    "WAWebBoolFunc",
    "WAWebDownloadManager",
    "WAWebHatchVmConnection",
    "WAWebMediaFileErrors",
    "WAWebMmsMediaTypes",
    "WAWebStartMediaDownloadQpl",
    "WAWebSuspiciousContent",
    "WAWebWamEnumDownloadOriginType",
    "WAWebWamEnumFormatCheckSurfaceType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4,
      u = 202,
      c = 3,
      d = 1e3,
      m = 4 * 1024 * 1024,
      p = [137, 80, 78, 71, 13, 10, 26, 10],
      _ = [255, 216, 255],
      f = [82, 73, 70, 70],
      g = [87, 69, 66, 80],
      h = new Set([9, 10, 13, 32]),
      y = 123;
    function C(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.maxBytes,
        o = r === void 0 ? m : r,
        a = n.timeoutMs,
        i = a === void 0 ? s : a;
      return S(e, i, function (e, t) {
        return T(e, t, o);
      });
    }
    function b(e, t, n) {
      var r = n.maxBytes,
        o = n.timeoutMs;
      return S(e, o, function (e, n) {
        return D(e, n, t, r);
      });
    }
    function v(e, t, n) {
      var r = n.isHeld,
        o = n.maxBytes,
        a = n.timeoutMs;
      return S(
        e,
        a,
        function (e, n) {
          return x(e, n, t, o);
        },
        r,
      );
    }
    async function S(e, t, n, r) {
      var o = await R(e, t, r);
      return E(o)
        ? A("rendering", !1)
        : (function (e) {
            if (e === null) return A("session", !1);
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "response" &&
              "body" in e &&
              "statusCode" in e
            ) {
              var t = e.body,
                r = e.statusCode;
              return n(t, r);
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "failure" &&
              e.reason === "TOO_LARGE"
            )
              return A("responseTooLarge", !0);
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "failure"
            )
              return A("transport", !1);
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "rejected"
            )
              return A("rejected", !0);
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "unreadable"
            )
              return A("malformedResponse", !0);
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(o);
    }
    async function R(e, t, n) {
      n === void 0 && (n = o("WAWebBoolFunc").returnTrue);
      var r = await o("WAWebHatchVmConnection").connectHatchVmApi();
      return r == null || !n() ? null : L(r, e, t, c);
    }
    async function L(e, t, n, r) {
      var a = await k(e, t, n);
      return r <= 1 || !E(a)
        ? a
        : (await o("WAPromiseDelays").delayMs(d), L(e, t, n, r - 1));
    }
    function E(e) {
      return (e == null ? void 0 : e.kind) === "response" && e.statusCode === u;
    }
    async function k(e, t, n) {
      var r = await I({ api: e, route: t, timeoutMs: n });
      return r.kind === "failure" && r.reason !== "TOO_LARGE"
        ? I({ api: e, route: t, timeoutMs: n })
        : r;
    }
    function I(e) {
      var t = e.api,
        n = e.route,
        r = e.timeoutMs;
      return t.exchange("GET", n, { timeoutMs: r });
    }
    async function T(e, t, n) {
      var r = $(e, t, n);
      if (r != null) return r;
      var a = N(e);
      if (a == null) return A("notAnImage", !0);
      var i = await w(
        e.slice().buffer,
        o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE,
        a,
      );
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "clean" &&
          "bytes" in e
        ) {
          var t = e.bytes;
          return { bytes: t, kind: "loaded", mimetype: a };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "rejected"
        )
          return A("scanRejected", !0);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "unavailable"
        )
          return A("scanUnavailable", !1);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(i);
    }
    async function D(e, t, n, r) {
      var a = $(e, t, r);
      if (a != null) return a;
      if (P(e)) return A("notAVideo", !0);
      var i = await w(
        e.slice().buffer,
        o("WAWebMmsMediaTypes").MEDIA_TYPES.VIDEO,
        n,
      );
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "clean" &&
          "bytes" in e
        ) {
          var t = e.bytes;
          return { bytes: t, kind: "loaded", mimetype: n };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "rejected"
        )
          return A("scanRejected", !0);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "unavailable"
        )
          return A("scanUnavailable", !1);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(i);
    }
    async function x(e, t, n, r) {
      var a = $(e, t, r);
      if (a != null) return a;
      if (e.length === 0) return A("emptyFile", !0);
      var i = await w(
        e.slice().buffer,
        o("WAWebMmsMediaTypes").MEDIA_TYPES.DOCUMENT,
        n,
      );
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "clean" &&
          "bytes" in e
        ) {
          var t = e.bytes;
          return { bytes: t, kind: "loaded", mimetype: n };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "rejected"
        )
          return A("scanRejected", !0);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "unavailable"
        )
          return A("scanUnavailable", !1);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(i);
    }
    function $(e, t, n) {
      return t < 200 || t >= 300
        ? A("http." + t, t < 500)
        : e.length > n
          ? A("responseTooLarge", !0)
          : null;
    }
    function P(e) {
      var t = e.find(function (e) {
        return !h.has(e);
      });
      return t == null || t === y;
    }
    function N(e) {
      return M(e, p)
        ? "image/png"
        : M(e, _)
          ? "image/jpeg"
          : M(e, f) && M(e.subarray(8), g)
            ? "image/webp"
            : null;
    }
    function M(e, t) {
      return t.every(function (t, n) {
        return e[n] === t;
      });
    }
    async function w(e, t, n) {
      var a = o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
          entryPoint: "DownloadHatchSpaceImage",
        }),
        i = !1;
      try {
        var l = await o("WAWebDownloadManager").screenDecryptedMedia({
          input: e,
          type: t,
          mimetype: n,
          downloadOrigin: o("WAWebWamEnumDownloadOriginType")
            .DOWNLOAD_ORIGIN_TYPE.CHAT_PERSONAL,
          formatCheckSurface: o("WAWebWamEnumFormatCheckSurfaceType")
            .FORMAT_CHECK_SURFACE_TYPE.AI,
          downloadQpl: a,
          onSuspiciousContent: function (t) {
            i = t !== o("WAWebSuspiciousContent").WAWebSuspiciousContent.NO;
          },
        });
        return i
          ? (a.endFailWithError("scan_suspicious"), { kind: "rejected" })
          : (a.endSuccess(), { bytes: l, kind: "clean" });
      } catch (e) {
        return e instanceof o("WAWebMediaFileErrors").InvalidMediaFileType
          ? (a.endFailWithError("scan_rejected", e.message),
            { kind: "rejected" })
          : (a.endFailWithError(
              "scan_unavailable",
              r("getErrorSafe")(e).message,
            ),
            { kind: "unavailable" });
      }
    }
    function A(t, n) {
      var r = o("WALogger").WARN(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-space-image/load-failed reason=",
            "",
          ])),
        t,
      );
      return (
        n && r.sendLogs("hatch-space-image-load-failed"),
        { kind: "failed", permanent: n, reason: t }
      );
    }
    ((l.loadHatchSpaceImage = C),
      (l.loadHatchSpaceVideo = b),
      (l.loadHatchFile = v));
  },
  98,
);
