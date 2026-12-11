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
      g = m.useLayoutEffect,
      h = m.useMemo,
      y = m.useRef,
      C = m.useState,
      b = {
        top: "x13vifvy",
        left: "xu96u03",
        insetInlineStart: null,
        insetInlineEnd: null,
        position: "x10l6tqk",
        height: "x16ye13r",
        width: "x5lhr3w",
        willChange: "x1so62im",
        transformOrigin: "x1al4vs7",
        transform: "xsqj5wx",
        $$css: !0,
      },
      v = {
        position: "x10l6tqk",
        height: "x16ye13r",
        width: "x5lhr3w",
        willChange: "x1so62im",
        transformOrigin: "x1al4vs7",
        transform: "xsqj5wx",
        pointerEvents: "x47corl",
        $$css: !0,
      },
      S = {
        image: function (t) {
          return [
            b,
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
        addonBubbleContainer: function (t, n, r, o) {
          return [
            v,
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
      R = 0.07,
      L = 0.03,
      E = 1.5,
      k = 500,
      I = ["=", "+"],
      T = ["-", "_"],
      D = [].concat(I, T),
      x = 1,
      $ = 5,
      P = [1, 2, 3, 4, 5];
    function N(e) {
      return P.reduce(function (t, n) {
        return Math.abs(n - e) < Math.abs(t - e) ? n : t;
      });
    }
    function M(e, t) {
      var n = Math.log(e / t) / Math.log(E) + 1;
      return N(n);
    }
    function w(e, t) {
      var n = N(e),
        r = t * Math.pow(E, n - 1);
      return { scale: r, zoomLevel: n };
    }
    function A(e, t) {
      return !e || !t
        ? null
        : {
            containerW: e.offsetWidth,
            containerH: e.offsetHeight,
            imageW: t.offsetWidth,
            imageH: t.offsetHeight,
          };
    }
    function F(e) {
      if (!e) return 1;
      var t = e.containerH,
        n = e.containerW,
        r = e.imageH,
        o = e.imageW;
      return Math.min(n / o, t / r);
    }
    function O(e, t) {
      var n = e.containerH,
        r = e.containerW,
        o = e.imageH,
        a = e.imageW;
      return { x: (r - a * t) / 2, y: (n - o * t) / 2 };
    }
    function B(e) {
      var t = e.container,
        n = e.currentScale,
        r = e.getMinScaleToFit,
        o = e.zoomIn,
        a = r(),
        i = a,
        l = Math.log(n / i) / Math.log(E) + 1,
        s = N(l),
        u = o ? s + 1 : s - 1,
        c = w(u, i),
        d = c.scale,
        m = c.zoomLevel,
        p = t.getBoundingClientRect(),
        _ = p.left + p.width / 2,
        f = p.top + p.height / 2;
      return { scale: d, centerX: _, centerY: f, zoomLevel: m };
    }
    function W(e) {
      var t = y(0),
        n = C(!1),
        r = n[0],
        a = n[1],
        i = C(1),
        l = i[0],
        s = i[1],
        u = C(1),
        c = u[0],
        m = u[1],
        p = C(!1),
        _ = p[0],
        f = p[1],
        g = y(null),
        b = o("useWAWebMediaDataValues").useMediaDataValues(
          e.activeMsg.mediaData,
          [o("WAWebMediaDataGetters").getType],
        ),
        v = b[0],
        S = v === "image",
        R = h(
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
      return d.jsx(q.Provider, { value: R, children: e.children });
    }
    W.displayName = W.name + " [from " + i.id + "]";
    var q = d.createContext({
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
    function U(t) {
      var n = t.addonBubble,
        a = t.image,
        i = t.size,
        l = C(null),
        s = l[0],
        c = l[1],
        m = _(q),
        h = y(null),
        b = y(null),
        v = C({ x: 0, y: 0 }),
        E = v[0],
        T = v[1],
        x = C(!1),
        P = x[0],
        N = x[1],
        W = C({ x: 0, y: 0 }),
        U = W[0],
        V = W[1],
        H = C({ x: 0, y: 0 }),
        G = H[0],
        z = H[1],
        j = C(0),
        K = j[0],
        Q = j[1],
        X = p(function () {
          return A(h.current, b.current);
        }, []);
      o("WAWebIncrementalZoomUtils").useThumbnailOverflow({
        panOffset: E,
        getContainerAndImageDimensions: X,
      });
      var Y = p(
        function () {
          return F(X());
        },
        [X],
      );
      f(function () {
        var e = A(h.current, b.current);
        Q(F(e));
      }, []);
      var J = function () {
          var e = A(h.current, b.current);
          if (e) {
            var t = F(e);
            (m.setCurrentImageScale(t), T(O(e, t)), m.setCurrentZoomLevel(1));
          }
        },
        Z = p(
          function (e, t, n) {
            n === void 0 && (n = m.currentImageScale);
            var r = X();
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
          [m, X],
        ),
        ee = p(
          function (e) {
            m.currentImageScale !== K &&
              (e.preventDefault(),
              N(!0),
              V({ x: e.clientX, y: e.clientY }),
              z({ x: E.x, y: E.y }));
          },
          [K, E.x, E.y, m.currentImageScale],
        ),
        te = p(function () {
          N(!1);
        }, []),
        ne = p(
          function (e) {
            var t = Y(),
              n = w($, t),
              r = n.scale;
            return Math.min(r, Math.max(t, e));
          },
          [Y],
        ),
        re = p(
          function (e) {
            var t = e.scale,
              n = e.x,
              r = e.y,
              o = X();
            if (o) {
              var a = o.containerH,
                i = o.containerW,
                l = o.imageH,
                s = o.imageW,
                u = h.current;
              if (u) {
                var c = ne(t),
                  d = s * c,
                  p = l * c,
                  _ = d <= i,
                  f = p <= a,
                  g = m.currentImageScale;
                if (n == null || r == null || (_ && f)) {
                  var y = (i - d) / 2,
                    C = (a - p) / 2;
                  (m.setCurrentImageScale(c), T({ x: y, y: C }));
                  return;
                }
                var b = u.getBoundingClientRect(),
                  v = n - b.left,
                  S = r - b.top,
                  R = (v - E.x) / g,
                  L = (S - E.y) / g,
                  k = v - R * c,
                  I = S - L * c;
                (_ && (k = (i - d) / 2), f && (I = (a - p) / 2));
                var D = Z(k, I, c);
                (T(D), m.setCurrentImageScale(c));
              }
            }
          },
          [m, E, Z, X, ne],
        ),
        oe = p(
          function (e) {
            if (P) {
              var t = e.clientX - U.x,
                n = e.clientY - U.y,
                r = G.x + t,
                o = G.y + n,
                a = Z(r, o, m.currentImageScale);
              T(a);
            }
          },
          [P, U, G, Z, m.currentImageScale],
        ),
        ae = p(
          function (e, t) {
            var n = e.deltaY || e.detail,
              r = Math.abs(n) < 10,
              o = function () {
                var e = r ? L : R;
                return 1 + (n > 0 ? -e : e);
              };
            return ne(t * o());
          },
          [ne],
        ),
        ie = p(
          function (e) {
            e.preventDefault();
            var t = ae(e, m.currentImageScale);
            (re({ scale: t, x: e.clientX, y: e.clientY }),
              m.setCurrentZoomLevel(M(t, Y())));
          },
          [ae, m, re, Y],
        ),
        le = p(
          function (e) {
            if (m.isEnabled) {
              var t = e.key;
              if (
                !(
                  !o("WAWebIncrementalZoomUtils").isPrimaryZoomKey(e) ||
                  !D.includes(t)
                )
              ) {
                e.preventDefault();
                var n = I.includes(e.key),
                  r = h.current;
                if (r) {
                  var a = B({
                      currentScale: m.currentImageScale,
                      zoomIn: n,
                      container: r,
                      getMinScaleToFit: Y,
                    }),
                    i = a.centerX,
                    l = a.centerY,
                    s = a.scale,
                    u = a.zoomLevel;
                  (re({ scale: s, x: i, y: l }), m.setCurrentZoomLevel(u));
                }
              }
            }
          },
          [m, Y, re],
        );
      (g(
        function () {
          if (m.isEnabled)
            return (
              document.addEventListener("keydown", le),
              function () {
                document.removeEventListener("keydown", le);
              }
            );
        },
        [le, m.isEnabled],
      ),
        g(function () {
          J();
        }, []),
        f(
          function () {
            var e = A(h.current, b.current);
            c(F(e));
          },
          [i],
        ));
      var se = r("useWAWebDebouncedCallback")(function () {
          var t = X();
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
            Y(),
            m.currentZoomLevel,
            i.width,
            i.height,
            t == null ? void 0 : t.containerW,
            t == null ? void 0 : t.containerH,
            window.innerWidth,
            window.innerHeight,
            window.devicePixelRatio,
          );
        }, k),
        ue = p(
          function () {
            (o("WAWebCurrentUser").isEmployee() && se(),
              re({ scale: m.currentImageScale }));
          },
          [se, re, m.currentImageScale],
        );
      (f(
        function () {
          return (
            window.addEventListener("resize", ue),
            function () {
              window.removeEventListener("resize", ue);
            }
          );
        },
        [ue],
      ),
        f(
          function () {
            var e = {
              performZoom: function (t) {
                var e = Y(),
                  n = w(t, e),
                  r = n.scale,
                  o = n.zoomLevel;
                (re({ scale: r }), m.setCurrentZoomLevel(o));
              },
            };
            return (
              m.setHandler(e),
              function () {
                m.setHandler(null);
              }
            );
          },
          [Y, re, m],
        ));
      var ce = m.currentImageScale,
        de = s != null && ce > s,
        me = y(null);
      (f(
        function () {
          me.current !== ce &&
            o("WAWebCurrentUser").isEmployee() &&
            ((me.current = ce), se());
        },
        [ce, se],
      ),
        f(
          function () {
            m.isZoomedIn !== de && m.setIsZoomedIn(de);
          },
          [de, m],
        ));
      var pe = p(
          function (e) {
            var t = Y(),
              n = 1,
              r = 2,
              o = ne(1 / 0),
              a = 1e-4,
              i = [t];
            n > t + a && i.push(n);
            var l = Math.min(r, o);
            l > i[i.length - 1] + a && i.push(l);
            var s = m.currentImageScale,
              u = i[0];
            for (var c of i)
              if (c > s + a) {
                u = c;
                break;
              }
            (re({ scale: u, x: e.clientX, y: e.clientY }),
              m.setCurrentZoomLevel(M(u, t)));
          },
          [Y, m, re, ne],
        ),
        _e = o("WAWebIncrementalZoomUtils").useCursorStyles({
          isDragging: P,
          defaultSizeScale: s,
        }),
        fe = {
          height: i.height,
          width: i.width,
          x: E.x,
          y: E.y,
          scale: m.currentImageScale,
        },
        ge = (u || (u = r("stylex"))).props(S.image(fe), _e),
        he = m.currentImageScale,
        ye = u.props(
          S.addonBubbleContainer(i.height * he, i.width * he, E.x, E.y),
        );
      return d.jsxs("div", {
        className: "x1n2onr6 xh8yej3 x5yr21d",
        ref: h,
        onWheel: ie,
        children: [
          d.jsx(
            "div",
            babelHelpers.extends({}, ge, {
              ref: b,
              onMouseDown: ee,
              onMouseMove: oe,
              onMouseUp: te,
              onMouseLeave: te,
              onDoubleClick: pe,
              role: "img",
              children: a,
            }),
          ),
          d.jsx(
            "div",
            babelHelpers.extends({}, ye, {
              children: d.jsx("div", { className: "x67bb7w", children: n }),
            }),
          ),
        ],
      });
    }
    U.displayName = U.name + " [from " + i.id + "]";
    var V = n("$InternalEnum")({ IN: "in", OUT: "out" });
    function H(e) {
      var t = e.direction,
        n = _(q),
        o =
          (t === V.OUT && n.currentZoomLevel === x) ||
          (t === V.IN && n.currentZoomLevel === $),
        a = G(t, o),
        i = t === V.IN ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
        l = t === V.IN ? "media-zoom-in-button" : "media-zoom-out-button",
        u = function () {
          var e = n.getHandler();
          if (e) {
            var r =
              t === V.IN ? n.currentZoomLevel + 1 : n.currentZoomLevel - 1;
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
    H.displayName = H.name + " [from " + i.id + "]";
    function G(e, t) {
      var n = { iconXstyle: [t ? S.zoomIconDisabled : null] },
        o =
          e === V.IN ? r("WDSIconIcZoomIn.react") : r("WDSIconIcZoomOut.react");
      return function () {
        return d.jsx(o, babelHelpers.extends({}, n));
      };
    }
    ((l.ZOOM_KEYS = D),
      (l.MediaIncrementalZoomCtxProvider = W),
      (l.MediaIncrementalZoomCtx = q),
      (l.IncrementalImageRenderer = U),
      (l.ZoomDirection = V),
      (l.ZoomButton = H));
  },
  226,
);
