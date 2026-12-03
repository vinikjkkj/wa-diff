__d(
  "EBPrewarmMinosWasm",
  ["EBGetMinosWasm", "EBMinosErrors", "WmiErrorReport"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      o("EBGetMinosWasm")
        .getMinosWasm()
        .catch(function (e) {
          o("WmiErrorReport").reportWmiError(
            o("EBMinosErrors").EBMinosErrors.classify(
              e,
              "prewarm_minos_wasm",
              "wasm_load_failed",
            ),
            { loggerProject: "wmi_minos" },
          );
        });
    }
    l.prewarmMinosWasm = e;
  },
  98,
);
