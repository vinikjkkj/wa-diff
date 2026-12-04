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
      d = new Set([570, 571, 574, 575]),
      m = new Set([572, 573, 576, 577]),
      p = new Set([
        "NotAllowedError",
        "NotFoundError",
        "NotReadableError",
        "QuotaExceededError",
        "SecurityError",
      ]);
    function _(e) {
      var t = e.configProps,
        n = e.durationMs,
        o = e.mediaType,
        a = e.operation,
        i = e.outcome,
        l = h(i),
        s = {
          app_version: r("WAWebFalcoCanonicalAppVersion")(),
          config_state: C(t),
          duration_ms: String(n),
          failure_reason: l.result === "failure" ? l.failureReason : "none",
          media_type: o != null ? o : "unknown",
          operation: a,
          result: l.result,
        };
      r("MediaProvenanceOperationFalcoEvent").log(function () {
        return s;
      });
    }
    function f(e) {
      return m.has(e)
        ? o("WAWebMediaProvenanceOperationLogger").SUCCESS
        : o("WAWebMediaProvenanceOperationLogger").failure(y(e));
    }
    function g(e) {
      return e instanceof RangeError
        ? o("WAWebMediaProvenanceOperationLogger").failure("out_of_memory")
        : o("WAWebMediaProvenanceOperationLogger").failure(
            e instanceof DOMException && p.has(e.name) ? "io_error" : "other",
          );
    }
    function h(e) {
      return e.result === "engine_error"
        ? f(e.engineErrorCode)
        : e.result === "exception"
          ? g(e.error)
          : e;
    }
    function y(e) {
      return d.has(e)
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
    function C(e) {
      var t = e.allowedFields,
        n = e.allowedValues,
        r = e.config;
      return o("WAWebMediaProvenanceGates").isMediaProvenanceConfigMalformed(r)
        ? "invalid_config"
        : v(t)
          ? "invalid_allowed_fields"
          : S(n)
            ? "invalid_allowed_values"
            : "ok";
    }
    function b(e) {
      var t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return null;
      }
      return t != null && typeof t == "object" && !Array.isArray(t) ? t : null;
    }
    function v(e) {
      var t;
      if (e.trim() === "") return !1;
      var n = (t = b(e)) == null ? void 0 : t.fields;
      return (
        !Array.isArray(n) ||
        n.some(function (e) {
          return typeof e != "string";
        })
      );
    }
    function S(t) {
      if (t.trim() === "") return !1;
      var n = b(t);
      return (
        n == null ||
        new TextEncoder().encode(t).length > e ||
        !R(n.version) ||
        ![n.make, n.ai_system_used, n.publisher].every(L) ||
        !k(n.names)
      );
    }
    function R(e) {
      return typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= c;
    }
    function L(e) {
      return e === void 0 || (Array.isArray(e) && e.length <= s && e.every(E));
    }
    function E(e) {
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
    function k(e) {
      if (e == null) return !0;
      if (typeof e != "object" || Array.isArray(e)) return !1;
      var t = Object.values(e);
      return t.length <= s && t.every(I);
    }
    function I(e) {
      if (e == null || typeof e != "object") return !1;
      var t = e.history,
        n = e.value;
      return typeof n == "string" && (t == null || typeof t == "string");
    }
    ((l.logMediaProvenanceOperationRow = _),
      (l.engineReadOutcome = f),
      (l.exceptionFailure = g));
  },
  98,
);
