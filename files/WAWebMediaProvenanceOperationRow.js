__d(
  "WAWebMediaProvenanceOperationRow",
  [
    "MediaProvenanceOperationFalcoEvent",
    "WAWebFalcoCanonicalAppVersion",
    "WAWebMediaProvenanceGates",
    "WAWebMediaProvenanceOperationLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 65536,
      s = 256,
      u = 16,
      c = 4294967295,
      d = new Map([
        [1, "mp4"],
        [2, "png"],
        [3, "webp"],
        [4, "jpeg"],
        [5, "heif"],
        [6, "heif_sequence"],
        [7, "gif"],
      ]),
      m = new Set([570, 571, 574, 575]),
      p = new Set([572, 573, 576, 577]),
      _ = new Set([
        "NotAllowedError",
        "NotFoundError",
        "NotReadableError",
        "QuotaExceededError",
        "SecurityError",
      ]);
    function f(e) {
      var t = e.configProps,
        n = e.durationMs,
        o = e.mediaFormat,
        a = e.mediaType,
        i = e.operation,
        l = e.outcome,
        s = e.sizeBucket,
        u = C(l),
        c =
          l.result === "engine_error" && u.result === "failure"
            ? l.engineErrorCode
            : null,
        d = babelHelpers.extends(
          {
            app_version: r("WAWebFalcoCanonicalAppVersion")(),
            config_state: v(t),
            container: g(o),
            duration_ms: String(n),
          },
          c != null ? { engine_error_code: String(c) } : null,
          {
            failure_reason: u.result === "failure" ? u.failureReason : "none",
            media_type: a != null ? a : "unknown",
            operation: i,
            result: u.result,
            size_bucket: s,
          },
        );
      r("MediaProvenanceOperationFalcoEvent").log(function () {
        return d;
      });
    }
    function g(e) {
      var t;
      return (t = e != null ? d.get(e) : null) != null ? t : "unknown";
    }
    function h(e) {
      return p.has(e)
        ? o("WAWebMediaProvenanceOperationLogger").SUCCESS
        : o("WAWebMediaProvenanceOperationLogger").failure(b(e));
    }
    function y(e) {
      return e instanceof RangeError
        ? o("WAWebMediaProvenanceOperationLogger").failure("out_of_memory")
        : o("WAWebMediaProvenanceOperationLogger").failure(
            e instanceof DOMException && _.has(e.name) ? "io_error" : "other",
          );
    }
    function C(e) {
      return e.result === "engine_error"
        ? h(e.engineErrorCode)
        : e.result === "exception"
          ? y(e.error)
          : e;
    }
    function b(e) {
      return m.has(e)
        ? "unsupported_media"
        : (function (e) {
            if (e === 101) return "invalid_input";
            if (e === 103 || e === 203 || e === 204) return "io_error";
            if (e === 580) return "metadata_error";
            {
              var t = e;
              if (t === 104 || (t >= 201 && t <= 800)) return "malformed_media";
            }
            return "other";
          })(e);
    }
    function v(e) {
      var t = e.allowedFields,
        n = e.allowedValues,
        r = e.config;
      return o("WAWebMediaProvenanceGates").isMediaProvenanceConfigMalformed(r)
        ? "invalid_config"
        : R(t)
          ? "invalid_allowed_fields"
          : L(n)
            ? "invalid_allowed_values"
            : "ok";
    }
    function S(e) {
      var t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return null;
      }
      return t != null && typeof t == "object" && !Array.isArray(t) ? t : null;
    }
    function R(e) {
      var t;
      if (e.trim() === "") return !1;
      var n = (t = S(e)) == null ? void 0 : t.fields;
      return (
        !Array.isArray(n) ||
        n.some(function (e) {
          return typeof e != "string";
        })
      );
    }
    function L(t) {
      if (t.trim() === "") return !1;
      var n = S(t);
      return (
        n == null ||
        new TextEncoder().encode(t).length > e ||
        !E(n.version) ||
        ![n.make, n.ai_system_used, n.publisher].every(k) ||
        !T(n.names)
      );
    }
    function E(e) {
      return typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= c;
    }
    function k(e) {
      return e === void 0 || (Array.isArray(e) && e.length <= s && e.every(I));
    }
    function I(e) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return !1;
      var t = e.history,
        n = e.input_match_values,
        r = e.written_value;
      return (
        typeof r == "string" &&
        (t == null || typeof t == "string") &&
        (n === void 0 ||
          (Array.isArray(n) &&
            n.length <= u &&
            n.every(function (e) {
              return typeof e == "string";
            })))
      );
    }
    function T(e) {
      if (e == null) return !0;
      if (typeof e != "object" || Array.isArray(e)) return !1;
      var t = Object.values(e);
      return t.length <= s && t.every(D);
    }
    function D(e) {
      if (e == null || typeof e != "object") return !1;
      var t = e.history,
        n = e.value;
      return typeof n == "string" && (t == null || typeof t == "string");
    }
    ((l.logMediaProvenanceOperationRow = f),
      (l.engineReadOutcome = h),
      (l.exceptionFailure = y));
  },
  98,
);
