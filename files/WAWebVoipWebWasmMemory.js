__d(
  "WAWebVoipWebWasmMemory",
  ["WAWebABProps", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1048576,
      s = e / (64 * 1024),
      u = 11,
      c = 48,
      d = 2048,
      m,
      p,
      _;
    function f(e) {
      if (!(e || m != null || _ != null)) {
        try {
          m = (function (e) {
            return e === 1 ? "max_only" : e === 2 ? "raised_floor" : "stock";
          })(
            o("WAWebABProps").getABPropConfigValue(
              "web_voip_wasm_memory_policy",
            ),
          );
        } catch (e) {
          ((_ = "stock"),
            r("WAWebODS").incr("web.call.voip_wasm.memory.assignment_failed"));
          return;
        }
        m !== "stock" && g();
      }
    }
    function g() {
      try {
        var e = navigator.userAgentData;
        if ((e == null ? void 0 : e.platform) !== "Windows") return;
        var t = e.getHighEntropyValues;
        if (typeof t != "function") {
          p = "unavailable";
          return;
        }
        ((p = "pending"),
          t.call(e, ["architecture", "bitness", "wow64"]).then(b, function () {
            return b(null);
          }));
      } catch (e) {
        b(null);
      }
    }
    function h() {
      return _ == null && p === "pending";
    }
    function y(e) {
      if (e) return R(u, 1024);
      _ == null && (_ = S());
      var t = _;
      if (t === "stock") return null;
      try {
        return t === "max_only"
          ? R(u, 384)
          : R(c, t === "raised_floor" ? 512 : d);
      } catch (e) {
        return (
          (_ = "stock"),
          r("WAWebODS").incr("web.call.voip_wasm.memory.constructor_failed"),
          null
        );
      }
    }
    function C(t) {
      if (!(m == null || _ == null)) {
        if (_ === "stock") {
          m === "stock"
            ? r("WAWebODS").incr("web.call.voip_wasm.memory.stock.loaded")
            : r("WAWebODS").incr("web.call.voip_wasm.memory.fallback.loaded");
          return;
        }
        var n = t.GROWABLE_HEAP_U8().buffer.byteLength;
        _ === "wide_floor"
          ? n > c * e
            ? r("WAWebODS").incr(
                "web.call.voip_wasm.memory.wide_floor.loaded_grew",
              )
            : r("WAWebODS").incr(
                "web.call.voip_wasm.memory.wide_floor.loaded_at_initial",
              )
          : _ === "raised_floor"
            ? n > c * e
              ? r("WAWebODS").incr(
                  "web.call.voip_wasm.memory.raised_floor.loaded_grew",
                )
              : r("WAWebODS").incr(
                  "web.call.voip_wasm.memory.raised_floor.loaded_at_initial",
                )
            : n > u * e
              ? r("WAWebODS").incr(
                  "web.call.voip_wasm.memory.max_only.loaded_grew",
                )
              : r("WAWebODS").incr(
                  "web.call.voip_wasm.memory.max_only.loaded_at_initial",
                );
      }
    }
    function b(e) {
      _ == null &&
        ((e == null ? void 0 : e.wow64) === !0
          ? (p = "wow64")
          : (e == null ? void 0 : e.architecture) === "x86" &&
              e.bitness === "32"
            ? (p = "x86")
            : (p =
                (e == null ? void 0 : e.bitness) == null
                  ? "unavailable"
                  : "other"));
    }
    function v() {
      if (p == null) return !1;
      e: {
        if (p === "pending") {
          r("WAWebODS").incr("web.call.voip_wasm.memory.hint.pending");
          break e;
        }
        if (p === "unavailable") {
          r("WAWebODS").incr("web.call.voip_wasm.memory.hint.unavailable");
          break e;
        }
        if (p === "other") {
          r("WAWebODS").incr("web.call.voip_wasm.memory.hint.other");
          break e;
        }
        if (p === "x86") {
          return (r("WAWebODS").incr("web.call.voip_wasm.memory.hint.x86"), !0);
          break e;
        }
        if (p === "wow64") {
          return (
            r("WAWebODS").incr("web.call.voip_wasm.memory.hint.wow64"),
            !0
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            p,
        );
      }
      return !1;
    }
    function S() {
      var e = m;
      return e == null
        ? "stock"
        : e === "stock"
          ? (r("WAWebODS").incr("web.call.voip_wasm.memory.stock.assigned"), e)
          : v()
            ? (e === "raised_floor"
                ? r("WAWebODS").incr(
                    "web.call.voip_wasm.memory.raised_floor.selected",
                  )
                : r("WAWebODS").incr(
                    "web.call.voip_wasm.memory.max_only.selected",
                  ),
              e)
            : e === "max_only"
              ? "stock"
              : (r("WAWebODS").incr(
                  "web.call.voip_wasm.memory.wide_floor.selected",
                ),
                "wide_floor");
    }
    function R(e, t) {
      return new WebAssembly.Memory({
        initial: e * s,
        maximum: t * s,
        shared: !0,
      });
    }
    ((l.prepareVoipWasmMemoryOverride = f),
      (l.hasPendingVoipWasmMemoryHint = h),
      (l.createVoipWasmMemoryOverride = y),
      (l.observeVoipWasmMemoryLoad = C));
  },
  98,
);
