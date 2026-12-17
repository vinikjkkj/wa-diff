__d(
  "WAWebComposeBoxExtensionCall",
  ["WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t, n) {
      try {
        return t();
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[compose_box] extension hook failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("compose-box-extension-hook-failed"),
          n
        );
      }
    }
    var c = new WeakSet();
    function d(e) {
      return e == null
        ? null
        : e.data == null
          ? (c.has(e) ||
              (c.add(e),
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[compose_box] link preview has no data, keys: ",
                      "",
                    ])),
                  Object.keys(e).join(","),
                )
                .sendLogs("compose-box-link-preview-without-data")),
            null)
          : e.data.isLoading !== !0
            ? e.url
            : null;
    }
    ((l.callComposeBoxExtension = u), (l.getReadyLinkPreviewUrl = d));
  },
  98,
);
