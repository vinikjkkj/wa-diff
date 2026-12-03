__d(
  "WAWebVoipNativeStackTraceLogger",
  ["WALogger", "WAWebVoipWasmCppException"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c;
    function d(t, n) {
      try {
        var r = t,
          a = o("WAWebVoipWasmCppException").describeCppException(r, n);
        (a != null
          ? o("WALogger").ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WASM Crash - MAIN] Native C++ exception: ",
                  "",
                ])),
              a,
            )
          : n instanceof WebAssembly.RuntimeError &&
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WASM Crash - MAIN] WebAssembly.RuntimeError",
                  ])),
              )
              .catching(n),
          n != null &&
            typeof n == "object" &&
            "stack" in n &&
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WASM Crash - MAIN] JavaScript stack trace",
                  ])),
              )
              .catching(n));
      } catch (e) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WASM Crash - MAIN] Failed to log native stack trace",
              ])),
          )
          .catching(e);
      }
    }
    l.logNativeStackTrace = d;
  },
  98,
);
