__d(
  "WAWebCallLinkDesktopAppDetect",
  ["WALogger", "WAWebExternalLink.react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = 1e3,
      p = m + 250;
    function _(t) {
      var n = t.beginCurrentTabNavigation,
        r = t.callType,
        a = t.idHash,
        i = t.onResult,
        l =
          "whatsapp://call/" +
          encodeURIComponent(r) +
          "/" +
          encodeURIComponent(a);
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[desktop-app] attempting detection via ",
            "",
          ])),
        l,
      );
      var _ = !1,
        f = null,
        g = function () {
          var e = f;
          ((f = null), e == null || e());
        },
        h = navigator.userAgent,
        y =
          h.includes("Safari") &&
          !h.includes("Chrome") &&
          !h.includes("Chromium");
      if (y) {
        var C = document.getElementById("wa-desktop-launcher");
        if (C == null) {
          var b;
          ((C = document.createElement("iframe")),
            (C.id = "wa-desktop-launcher"),
            (C.style.display = "none"),
            (b = document.body) == null || b.appendChild(C));
        }
        C.setAttribute("src", l);
      } else {
        var v;
        f = (v = n == null ? void 0 : n()) != null ? v : null;
        try {
          o("WAWebExternalLink.react").openExternalLink(l, {
            noApiCmdHandling: !0,
            target: o("WAWebExternalLink.react").ExternalLinkTarget.CURRENT_TAB,
          });
        } catch (e) {
          throw (g(), e);
        }
      }
      var S = window.performance.now(),
        R = window.setTimeout(function () {
          if ((window.removeEventListener("blur", L), !_)) {
            if (window.performance.now() - S > p) {
              if (
                document.visibilityState === "visible" &&
                document.hasFocus()
              ) {
                (o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[desktop-app] status: unknown (timer delayed, page still visible and focused)",
                    ])),
                ),
                  g(),
                  i("unknown"));
                return;
              }
              (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[desktop-app] status: installed (timer delayed, page was backgrounded)",
                  ])),
              ),
                i("installed"));
              return;
            }
            (o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[desktop-app] status: not-installed (timeout fired, no blur detected)",
                ])),
            ),
              g(),
              i("not-installed"));
          }
        }, m),
        L = function () {
          (window.clearTimeout(R),
            window.removeEventListener("blur", L),
            !_ &&
              (o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[desktop-app] status: installed (window lost focus)",
                  ])),
              ),
              i("installed")));
        };
      return (
        window.addEventListener("blur", L),
        function () {
          ((_ = !0),
            window.clearTimeout(R),
            window.removeEventListener("blur", L),
            g());
        }
      );
    }
    l.default = _;
  },
  98,
);
