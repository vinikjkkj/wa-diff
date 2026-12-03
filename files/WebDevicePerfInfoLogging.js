__d(
  "WebDevicePerfInfoLogging",
  [
    "AsyncTypedRequest",
    "JSScheduler",
    "WebDevicePerfInfoData",
    "WebPerfDeviceInfoLogFalcoEvent",
    "XDeviceClassRealtimeControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      var t = document.createElement("canvas");
      ((t.width = 1), (t.height = 1));
      var n = null;
      try {
        if (
          ((n = t.getContext("webgl") || t.getContext("experimental-webgl")),
          !n)
        )
          return;
        var r = n.getExtension("WEBGL_debug_renderer_info");
        if (!r) return;
        var o = n.getParameter(r.UNMASKED_RENDERER_WEBGL),
          a = n.getParameter(r.UNMASKED_VENDOR_WEBGL);
        ((e.gpu_vendor = a), (e.gpu_renderer = o));
      } finally {
        var i;
        ((i = n) == null ||
          (i = i.getExtension("WEBGL_lose_context")) == null ||
          i.loseContext(),
          (n = null));
      }
    }
    function u() {
      var e = window.navigator,
        t = {};
      return (
        e &&
          e.hardwareConcurrency !== void 0 &&
          (t.cpu_cores = e.hardwareConcurrency),
        e && e.deviceMemory !== void 0 && (t.ram = e.deviceMemory),
        r("WebDevicePerfInfoData").needsFullUpdate && s(t),
        t
      );
    }
    function c(e, t, n) {
      var r = new Promise(function (e) {
        window.setTimeout(function () {
          return e(n);
        }, t);
      });
      return Promise.race([e(), r]).then(
        function (e) {
          return e;
        },
        function () {
          return n;
        },
      );
    }
    async function d() {
      var e,
        t,
        n,
        r = {};
      try {
        r.display_hdr = matchMedia("(dynamic-range: high)").matches;
      } catch (e) {
        r.display_hdr = !1;
      }
      var o = (e = globalThis.navigator) == null ? void 0 : e.gpu,
        a = (t = globalThis.navigator) == null ? void 0 : t.ml,
        i =
          o == null
            ? Promise.resolve(null)
            : c(
                function () {
                  return o.requestAdapter();
                },
                2e3,
                null,
              ),
        l =
          a == null
            ? Promise.resolve(!1)
            : c(
                function () {
                  return a.createContext({ deviceType: "npu" }).then(
                    function () {
                      return !0;
                    },
                    function () {
                      return !1;
                    },
                  );
                },
                2e3,
                !1,
              ),
        s =
          a == null
            ? Promise.resolve(!1)
            : c(
                function () {
                  return a.createContext({ deviceType: "gpu" }).then(
                    function () {
                      return !0;
                    },
                    function () {
                      return !1;
                    },
                  );
                },
                2e3,
                !1,
              ),
        u = await Promise.all([i, l, s]),
        d = u[0],
        m = u[1],
        p = u[2];
      return (
        (r.webgpu_available = d != null),
        (r.webgpu_shader_f16 =
          (d == null || (n = d.features) == null
            ? void 0
            : n.has("shader-f16")) === !0),
        (r.webnn_npu = m === !0),
        (r.webnn_gpu = p === !0),
        r
      );
    }
    function m(e) {
      r("WebPerfDeviceInfoLogFalcoEvent").log(function () {
        var t, n, r, o, a, i, l, s, u;
        return {
          cpu_cores: (t = e.cpu_cores) != null ? t : null,
          ram: (n = e.ram) != null ? n : null,
          gpu_renderer: (r = e.gpu_renderer) != null ? r : null,
          gpu_vendor: (o = e.gpu_vendor) != null ? o : null,
          webgpu_available: (a = e.webgpu_available) != null ? a : null,
          webgpu_shader_f16: (i = e.webgpu_shader_f16) != null ? i : null,
          webnn_npu: (l = e.webnn_npu) != null ? l : null,
          webnn_gpu: (s = e.webnn_gpu) != null ? s : null,
          display_hdr: (u = e.display_hdr) != null ? u : null,
        };
      });
    }
    function p() {
      var e = u();
      r("WebDevicePerfInfoData").needsFullUpdate
        ? d()
            .then(function (t) {
              return m(babelHelpers.extends({}, e, t));
            })
            .catch(function () {
              return m(e);
            })
        : m(e);
    }
    async function _() {
      var e = u(),
        t = await new (r("AsyncTypedRequest"))(
          r("XDeviceClassRealtimeControllerRouteBuilder").buildURL({}),
        )
          .setData(e)
          .promisePayload();
      return t.devicePerfClassLevel;
    }
    function f() {
      (r("WebDevicePerfInfoData").needsFullUpdate ||
        r("WebDevicePerfInfoData").needsPartialUpdate) &&
        (e || (e = o("JSScheduler"))).scheduleSpeculativeCallback(p);
    }
    function g() {
      return new Promise(function (t, n) {
        r("WebDevicePerfInfoData").needsFullUpdate ||
        r("WebDevicePerfInfoData").needsPartialUpdate
          ? (e || (e = o("JSScheduler"))).scheduleSpeculativeCallback(
              function () {
                _().then(t).catch(n);
              },
            )
          : t();
      });
    }
    ((l.doLog = f), (l.doLogPromise = g));
  },
  98,
);
