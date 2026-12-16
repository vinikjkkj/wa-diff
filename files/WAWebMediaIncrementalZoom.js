__d(
  "WAWebMediaIncrementalZoom",
  [
    "fbt",
    "$InternalEnum",
    "WALogger",
    "WAWebCurrentUser",
    "WAWebIncrementalZoomUtils",
    "WAWebMediaDataGetters",
    "WAWebMsgGetters",
    "WAWebNullFunc",
    "WDSIconIcZoomIn.react",
    "WDSIconIcZoomOut.react",
    "WDSMenuBarItem.react",
    "react",
    "stylex",
    "useWAWebDebouncedCallback",
    "useWAWebMediaDataValues",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = c,
      p = m.useCallback,
      _ = m.useContext,
      f = m.useEffect,
      g = m.useEffectEvent,
      h = m.useLayoutEffect,
      y = m.useMemo,
      C = m.useRef,
      b = m.useState,
      v = {
        top: "x13vifvy",
        left: "xu96u03",
        insetInlineStart: null,
        insetInlineEnd: null,
        position: "x10l6tqk",
        height: "x16ye13r",
        width: "x5lhr3w",
        transformOrigin: "x1al4vs7",
        transform: "xsqj5wx",
        $$css: !0,
      },
      S = {
        position: "x10l6tqk",
        height: "x16ye13r",
        width: "x5lhr3w",
        willChange: "x1so62im",
        transformOrigin: "x1al4vs7",
        transform: "xsqj5wx",
        pointerEvents: "x47corl",
        $$css: !0,
      },
      R = {
        image: function (t) {
          return [
            v,
            {
              "--x-height": (function (e) {
                return typeof e == "number" ? e + "px" : e != null ? e : void 0;
              })(t.height + "px"),
              "--x-width": (function (e) {
                return typeof e == "number" ? e + "px" : e != null ? e : void 0;
              })(t.width + "px"),
              "--x-transform":
                "translate(" +
                  t.x +
                  "px, " +
                  t.y +
                  "px) scale(" +
                  t.scale +
                  ")" !=
                null
                  ? "translate(" +
                    t.x +
                    "px, " +
                    t.y +
                    "px) scale(" +
                    t.scale +
                    ")"
                  : void 0,
            },
          ];
        },
        imageWhileDragging: { willChange: "x1so62im", $$css: !0 },
        addonBubbleContainer: function (t, n, r, o) {
          return [
            S,
            {
              "--x-height": (function (e) {
                return typeof e == "number" ? e + "px" : e != null ? e : void 0;
              })(t + "px"),
              "--x-width": (function (e) {
                return typeof e == "number" ? e + "px" : e != null ? e : void 0;
              })(n + "px"),
              "--x-transform":
                "translate(" + r + "px, " + o + "px)" != null
                  ? "translate(" + r + "px, " + o + "px)"
                  : void 0,
            },
          ];
        },
        zoomIconDisabled: { color: "x18cpw0e", $$css: !0 },
      },
      L = 0.07,
      E = 0.03,
      k = 1.5,
      I = 1e-4,
      T = 500,
      D = ["=", "+"],
      x = ["-", "_"],
      $ = [].concat(D, x),
      P = 1,
      N = 5,
      M = [1, 2, 3, 4, 5];
    function w(e) {
      return M.reduce(function (t, n) {
        return Math.abs(n - e) < Math.abs(t - e) ? n : t;
      });
    }
    function A(e, t) {
      var n = Math.log(e / t) / Math.log(k) + 1;
      return w(n);
    }
    function F(e, t) {
      var n = w(e),
        r = t * Math.pow(k, n - 1);
      return { scale: r, zoomLevel: n };
    }
    function O(e, t) {
      return !e || !t
        ? null
        : {
            containerW: e.offsetWidth,
            containerH: e.offsetHeight,
            imageW: t.offsetWidth,
            imageH: t.offsetHeight,
          };
    }
    function B(e) {
      if (!e) return 1;
      var t = e.containerH,
        n = e.containerW,
        r = e.imageH,
        o = e.imageW;
      return Math.min(n / o, t / r);
    }
    function W(e, t) {
      var n = e.width > 0 && e.height > 0 && t.width > 0 && t.height > 0;
      return n && (e.width !== t.width || e.height !== t.height);
    }
    function q(e, t) {
      var n = e.containerH,
        r = e.containerW,
        o = e.imageH,
        a = e.imageW;
      return { x: (r - a * t) / 2, y: (n - o * t) / 2 };
    }
    function U(e) {
      var t = e.container,
        n = e.currentScale,
        r = e.getMinScaleToFit,
        o = e.zoomIn,
        a = r(),
        i = a,
        l = Math.log(n / i) / Math.log(k) + 1,
        s = w(l),
        u = o ? s + 1 : s - 1,
        c = F(u, i),
        d = c.scale,
        m = c.zoomLevel,
        p = t.getBoundingClientRect(),
        _ = p.left + p.width / 2,
        f = p.top + p.height / 2;
      return { scale: d, centerX: _, centerY: f, zoomLevel: m };
    }
    function V(e) {
      var t = C(0),
        n = b(!1),
        r = n[0],
        a = n[1],
        i = b(1),
        l = i[0],
        s = i[1],
        u = b(1),
        c = u[0],
        m = u[1],
        p = b(!1),
        _ = p[0],
        f = p[1],
        g = C(null),
        h = o("useWAWebMediaDataValues").useMediaDataValues(
          e.activeMsg.mediaData,
          [o("WAWebMediaDataGetters").getType],
        ),
        v = h[0],
        S = v === "image",
        R = y(
          function () {
            return {
              msgId: o("WAWebMsgGetters").getId(e.activeMsg).toString(),
              isZoomedIn: r,
              setIsZoomedIn: a,
              isEnabled: S,
              currentImageScale: l,
              setCurrentImageScale: s,
              currentZoomLevel: c,
              setCurrentZoomLevel: m,
              hasOverflownThumbnailSection: _,
              setHasOverflownThumbnailSection: f,
              getCaptionHeight: function () {
                return t.current;
              },
              setCaptionHeight: function (n) {
                t.current = n;
              },
              getHandler: function () {
                return g.current;
              },
              setHandler: function (t) {
                g.current = t;
              },
            };
          },
          [l, c, _, S, r, e.activeMsg],
        );
      return d.jsx(H.Provider, { value: R, children: e.children });
    }
    V.displayName = V.name + " [from " + i.id + "]";
    var H = d.createContext({
      msgId: "",
      isEnabled: !1,
      currentImageScale: 1,
      setCurrentImageScale: function () {},
      currentZoomLevel: 1,
      setCurrentZoomLevel: function () {},
      getHandler: o("WAWebNullFunc").returnNull,
      setHandler: function () {},
      getCaptionHeight: function () {
        return 0;
      },
      setCaptionHeight: function () {},
      isZoomedIn: !1,
      setIsZoomedIn: function () {},
      hasOverflownThumbnailSection: !1,
      setHasOverflownThumbnailSection: function () {},
    });
    function G(t) {
      var n = t.addonBubble,
        a = t.image,
        i = t.size,
        l = b(null),
        s = l[0],
        c = l[1],
        m = _(H),
        y = C(null),
        v = C(null),
        S = b({ x: 0, y: 0 }),
        k = S[0],
        x = S[1],
        P = b(!1),
        M = P[0],
        w = P[1],
        V = b({ x: 0, y: 0 }),
        G = V[0],
        z = V[1],
        j = b({ x: 0, y: 0 }),
        K = j[0],
        Q = j[1],
        X = b(0),
        Y = X[0],
        J = X[1],
        Z = p(function () {
          return O(y.current, v.current);
        }, []);
      o("WAWebIncrementalZoomUtils").useThumbnailOverflow({
        panOffset: k,
        getContainerAndImageDimensions: Z,
      });
      var ee = p(
        function () {
          return B(Z());
        },
        [Z],
      );
      f(function () {
        var e = O(y.current, v.current);
        J(B(e));
      }, []);
      var te = function () {
          var e = O(y.current, v.current);
          if (e) {
            var t = B(e);
            (m.setCurrentImageScale(t), x(q(e, t)), m.setCurrentZoomLevel(1));
          }
        },
        ne = p(
          function (e, t, n) {
            n === void 0 && (n = m.currentImageScale);
            var r = Z();
            if (!r) return { x: e, y: t };
            var a = r.containerH,
              i = r.containerW,
              l = r.imageH,
              s = r.imageW,
              u = s * n,
              c = l * n,
              d = function (t, n, r) {
                if (t <= n) return [(n - t) / 2, (n - t) / 2];
                var e = n - t;
                return (
                  m.hasOverflownThumbnailSection &&
                    r === "y" &&
                    (e +=
                      o("WAWebIncrementalZoomUtils").THUMBNAIL_SECTION_HEIGHT +
                      m.getCaptionHeight()),
                  [e, 0]
                );
              },
              p = function (t, n, r) {
                return Math.min(n, Math.max(t, r));
              },
              _ = d(u, i, "x"),
              f = _[0],
              g = _[1],
              h = d(c, a, "y"),
              y = h[0],
              C = h[1];
            return { x: p(f, g, e), y: p(y, C, t) };
          },
          [m, Z],
        ),
        re = p(
          function (e) {
            m.currentImageScale !== Y &&
              (e.preventDefault(),
              w(!0),
              z({ x: e.clientX, y: e.clientY }),
              Q({ x: k.x, y: k.y }));
          },
          [Y, k.x, k.y, m.currentImageScale],
        ),
        oe = p(function () {
          w(!1);
        }, []),
        ae = p(
          function (e) {
            var t = ee(),
              n = F(N, t),
              r = n.scale;
            return Math.min(r, Math.max(t, e));
          },
          [ee],
        ),
        ie = p(
          function (e) {
            var t = e.scale,
              n = e.x,
              r = e.y,
              o = Z();
            if (o) {
              var a = o.containerH,
                i = o.containerW,
                l = o.imageH,
                s = o.imageW,
                u = y.current;
              if (u) {
                var c = ae(t),
                  d = s * c,
                  p = l * c,
                  _ = d <= i,
                  f = p <= a,
                  g = m.currentImageScale;
                if (n == null || r == null || (_ && f)) {
                  var h = (i - d) / 2,
                    C = (a - p) / 2;
                  (m.setCurrentImageScale(c), x({ x: h, y: C }));
                  return;
                }
                var b = u.getBoundingClientRect(),
                  v = n - b.left,
                  S = r - b.top,
                  R = (v - k.x) / g,
                  L = (S - k.y) / g,
                  E = v - R * c,
                  I = S - L * c;
                (_ && (E = (i - d) / 2), f && (I = (a - p) / 2));
                var T = ne(E, I, c);
                (x(T), m.setCurrentImageScale(c));
              }
            }
          },
          [m, k, ne, Z, ae],
        ),
        le = p(
          function (e) {
            if (M) {
              var t = e.clientX - G.x,
                n = e.clientY - G.y,
                r = K.x + t,
                o = K.y + n,
                a = ne(r, o, m.currentImageScale);
              x(a);
            }
          },
          [M, G, K, ne, m.currentImageScale],
        ),
        se = p(
          function (e, t) {
            var n = e.deltaY || e.detail,
              r = Math.abs(n) < 10,
              o = function () {
                var e = r ? E : L;
                return 1 + (n > 0 ? -e : e);
              };
            return ae(t * o());
          },
          [ae],
        ),
        ue = p(
          function (e) {
            e.preventDefault();
            var t = se(e, m.currentImageScale);
            (ie({ scale: t, x: e.clientX, y: e.clientY }),
              m.setCurrentZoomLevel(A(t, ee())));
          },
          [se, m, ie, ee],
        ),
        ce = p(
          function (e) {
            if (m.isEnabled) {
              var t = e.key;
              if (
                !(
                  !o("WAWebIncrementalZoomUtils").isPrimaryZoomKey(e) ||
                  !$.includes(t)
                )
              ) {
                e.preventDefault();
                var n = D.includes(e.key),
                  r = y.current;
                if (r) {
                  var a = U({
                      currentScale: m.currentImageScale,
                      zoomIn: n,
                      container: r,
                      getMinScaleToFit: ee,
                    }),
                    i = a.centerX,
                    l = a.centerY,
                    s = a.scale,
                    u = a.zoomLevel;
                  (ie({ scale: s, x: i, y: l }), m.setCurrentZoomLevel(u));
                }
              }
            }
          },
          [m, ee, ie],
        );
      (h(
        function () {
          if (m.isEnabled)
            return (
              document.addEventListener("keydown", ce),
              function () {
                document.removeEventListener("keydown", ce);
              }
            );
        },
        [ce, m.isEnabled],
      ),
        h(function () {
          te();
        }, []),
        f(
          function () {
            var e = O(y.current, v.current);
            c(B(e));
          },
          [i],
        ));
      var de = C({ width: i.width, height: i.height }),
        me = g(function (e) {
          var t = Z(),
            n =
              t == null
                ? Y
                : Math.min(t.containerW / e.width, t.containerH / e.height);
          (m.currentImageScale <= n + I
            ? te()
            : m.setCurrentImageScale((m.currentImageScale * e.width) / i.width),
            J(ee()));
        });
      h(
        function () {
          var e = de.current,
            t = { width: i.width, height: i.height };
          ((de.current = t), W(e, t) && me(e));
        },
        [i.width, i.height],
      );
      var pe = r("useWAWebDebouncedCallback")(function () {
          var t = Z();
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[media-viewer] viewer-state scale=",
                " fit=",
                " level=",
                " boxWidth=",
                " boxHeight=",
                " viewerWidth=",
                " viewerHeight=",
                " viewportWidth=",
                " viewportHeight=",
                " dpr=",
                "",
              ])),
            m.currentImageScale,
            ee(),
            m.currentZoomLevel,
            i.width,
            i.height,
            t == null ? void 0 : t.containerW,
            t == null ? void 0 : t.containerH,
            window.innerWidth,
            window.innerHeight,
            window.devicePixelRatio,
          );
        }, T),
        _e = p(
          function () {
            (o("WAWebCurrentUser").isEmployee() && pe(),
              ie({ scale: m.currentImageScale }));
          },
          [pe, ie, m.currentImageScale],
        );
      (f(
        function () {
          return (
            window.addEventListener("resize", _e),
            function () {
              window.removeEventListener("resize", _e);
            }
          );
        },
        [_e],
      ),
        f(
          function () {
            var e = {
              performZoom: function (t) {
                var e = ee(),
                  n = F(t, e),
                  r = n.scale,
                  o = n.zoomLevel;
                (ie({ scale: r }), m.setCurrentZoomLevel(o));
              },
            };
            return (
              m.setHandler(e),
              function () {
                m.setHandler(null);
              }
            );
          },
          [ee, ie, m],
        ));
      var fe = m.currentImageScale,
        ge = s != null && fe > s,
        he = C(null);
      (f(
        function () {
          he.current !== fe &&
            o("WAWebCurrentUser").isEmployee() &&
            ((he.current = fe), pe());
        },
        [fe, pe],
      ),
        f(
          function () {
            m.isZoomedIn !== ge && m.setIsZoomedIn(ge);
          },
          [ge, m],
        ));
      var ye = p(
          function (e) {
            var t = ee(),
              n = 1,
              r = 2,
              o = ae(1 / 0),
              a = 1e-4,
              i = [t],
              l = Math.min(n, o);
            l > t + a && i.push(l);
            var s = Math.min(r, o);
            s > i[i.length - 1] + a && i.push(s);
            var u = m.currentImageScale,
              c = i[0];
            for (var d of i)
              if (d > u + a) {
                c = d;
                break;
              }
            (ie({ scale: c, x: e.clientX, y: e.clientY }),
              m.setCurrentZoomLevel(A(c, t)));
          },
          [ee, m, ie, ae],
        ),
        Ce = o("WAWebIncrementalZoomUtils").useCursorStyles({
          isDragging: M,
          defaultSizeScale: s,
        }),
        be = {
          height: i.height,
          width: i.width,
          x: k.x,
          y: k.y,
          scale: m.currentImageScale,
        },
        ve = (u || (u = r("stylex"))).props(
          R.image(be),
          M && R.imageWhileDragging,
          Ce,
        ),
        Se = m.currentImageScale,
        Re = u.props(
          R.addonBubbleContainer(i.height * Se, i.width * Se, k.x, k.y),
        );
      return d.jsxs("div", {
        className: "x1n2onr6 xh8yej3 x5yr21d",
        ref: y,
        onWheel: ue,
        children: [
          d.jsx(
            "div",
            babelHelpers.extends({}, ve, {
              ref: v,
              onMouseDown: re,
              onMouseMove: le,
              onMouseUp: oe,
              onMouseLeave: oe,
              onDoubleClick: ye,
              role: "img",
              children: a,
            }),
          ),
          d.jsx(
            "div",
            babelHelpers.extends({}, Re, {
              children: d.jsx("div", { className: "x67bb7w", children: n }),
            }),
          ),
        ],
      });
    }
    G.displayName = G.name + " [from " + i.id + "]";
    var z = n("$InternalEnum")({ IN: "in", OUT: "out" });
    function j(e) {
      var t = e.direction,
        n = _(H),
        o =
          (t === z.OUT && n.currentZoomLevel === P) ||
          (t === z.IN && n.currentZoomLevel === N),
        a = K(t, o),
        i = t === z.IN ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
        l = t === z.IN ? "media-zoom-in-button" : "media-zoom-out-button",
        u = function () {
          var e = n.getHandler();
          if (e) {
            var r =
              t === z.IN ? n.currentZoomLevel + 1 : n.currentZoomLevel - 1;
            e.performZoom(r);
          }
        };
      return d.jsx(r("WDSMenuBarItem.react"), {
        disabled: o,
        icon: a,
        title: i,
        onClick: u,
        testid: l,
      });
    }
    j.displayName = j.name + " [from " + i.id + "]";
    function K(e, t) {
      var n = { iconXstyle: [t ? R.zoomIconDisabled : null] },
        o =
          e === z.IN ? r("WDSIconIcZoomIn.react") : r("WDSIconIcZoomOut.react");
      return function () {
        return d.jsx(o, babelHelpers.extends({}, n));
      };
    }
    ((l.ZOOM_KEYS = $),
      (l.MediaIncrementalZoomCtxProvider = V),
      (l.MediaIncrementalZoomCtx = H),
      (l.IncrementalImageRenderer = G),
      (l.ZoomDirection = z),
      (l.ZoomButton = j));
  },
  226,
);
