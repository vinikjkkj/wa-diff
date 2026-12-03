__d(
  "CometDevToolsQEToolInterop",
  ["Clipboard", "CometDevToolsQEs", "ConstUriUtils", "FBLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "qe_tool";
    function s(e) {
      e.onMessage(function (t, n) {
        switch (t) {
          case "get_qes": {
            e.postMessage("active_qes", o("CometDevToolsQEs").getActiveQEs());
            break;
          }
          case "set_qe_cheat": {
            var a, i;
            if (typeof n != "object" || n == null) {
              r("FBLogger")("Comet Dev Tools: QE").mustfix(
                "Invalid payload when setting a cheat",
              );
              return;
            }
            var l = n.urlParams != null ? n.urlParams : {};
            if (typeof l != "object") {
              r("FBLogger")("Comet Dev Tools: QE").mustfix(
                "Invalid payload when setting a cheat",
              );
              return;
            }
            var s = babelHelpers.extends({}, l),
              u = new URL(window.location.href),
              c = u.searchParams;
            for (var d of c.entries()) {
              var m = d[0],
                p = d[1];
              m.startsWith("qe[") === !1 && typeof l == "object" && (s[m] = p);
            }
            u.search = "";
            for (var _ of Object.entries(s)) {
              var f = _[0],
                g = _[1];
              typeof g == "string"
                ? u.searchParams.set(f, g)
                : r("FBLogger")("Comet Dev Tools: QE").mustfix(
                    "Invalid payload when setting a cheat, value is not a string",
                  );
            }
            window.location.href =
              (a =
                (i = o("ConstUriUtils").getUri(u.toString())) == null
                  ? void 0
                  : i.toString()) != null
                ? a
                : "";
            break;
          }
          case "copy":
            if (typeof n != "string") {
              r("FBLogger")("Comet Dev Tools: QE").mustfix(
                "Invalid payload when requesting copy",
              );
              return;
            }
            o("Clipboard").copy(n);
            break;
        }
      });
    }
    var u = { namespace: e, onConnection: s };
    l.default = u;
  },
  98,
);
