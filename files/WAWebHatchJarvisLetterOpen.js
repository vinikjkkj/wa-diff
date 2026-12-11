__d(
  "WAWebHatchJarvisLetterOpen",
  [
    "fbt",
    "WALogger",
    "WAWebBotUtils",
    "WAWebChatCollection",
    "WAWebDrawerManager",
    "WAWebHatchJarvisDocumentText",
    "WAWebHatchSpaceImageLoader",
    "WAWebHatchVmTransport",
    "WAWebHatchWorkspaceMedia",
    "WAWebToast.react",
    "WAWebToastManager",
    "cr:16515",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = 16 * 1024 * 1024,
      p = 6e4,
      _ = /^workspace\/.+\.html?$/,
      f = 0;
    function g() {
      f++;
    }
    function h(e) {
      return n("cr:16515") != null && _.test(e);
    }
    async function y(t, a) {
      var i = n("cr:16515"),
        l = o("WAWebHatchVmTransport").JarvisPaths.WORKSPACE_RAW(t),
        s = o("WAWebHatchWorkspaceMedia").pinHatchWorkspaceMediaChannel();
      if (i == null || l == null || s == null) {
        C();
        return;
      }
      var c = ++f,
        _ = function () {
          var e,
            t =
              (e = o("WAWebChatCollection").ChatCollection.getActive()) == null
                ? void 0
                : e.id;
          return c === f && t != null && o("WAWebBotUtils").isHatchBot(t);
        };
      try {
        await o("WAWebHatchWorkspaceMedia").holdHatchWorkspaceMediaChannel(
          s,
          async function (t) {
            var n = await o("WAWebHatchSpaceImageLoader").loadHatchFile(
              l,
              "text/html",
              { isHeld: t, maxBytes: m, timeoutMs: p },
            );
            if (!(!t() || !_())) {
              if (n.kind !== "loaded") {
                (o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "hatch-jarvis-letter-open: load failed reason=",
                        "",
                      ])),
                    n.reason,
                  )
                  .sendLogs("hatch-jarvis-letter-open-load-failed"),
                  C());
                return;
              }
              var r = await o("WAWebHatchJarvisDocumentText").readBlobText(
                new Blob([n.bytes]),
              );
              !t() ||
                !_() ||
                o("WAWebDrawerManager").DrawerManager.openDrawerRight(
                  d.jsx(i, {
                    htmlContent: r,
                    onClose: o("WAWebDrawerManager").closeDrawerRight,
                    title: a,
                  }),
                );
            }
          },
        );
      } catch (e) {
        (o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-jarvis] opening a letter file failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-jarvis-letter-open-failed"),
          _() &&
            o("WAWebHatchWorkspaceMedia").pinHatchWorkspaceMediaChannel() ===
              s &&
            C());
      }
    }
    function C() {
      o("WAWebToastManager").ToastManager.open(
        d.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
      );
    }
    ((l.supersedeHatchLetterOpens = g),
      (l.canOpenHatchLetterFile = h),
      (l.openHatchLetterFile = y));
  },
  226,
);
