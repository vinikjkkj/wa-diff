__d(
  "MAIBAAutoScrollContext",
  [
    "AbraScrollUtils",
    "MAIBAScrollAnchor",
    "MAIBAWorkspaceCanvasContext",
    "react",
    "useMergeRefs",
    "useResizeObserver",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useCallback,
      m = u.useContext,
      p = u.useEffect,
      _ = u.useLayoutEffect,
      f = u.useMemo,
      g = u.useRef,
      h = u.useState,
      y = 16,
      C = 50,
      b = {
        contentElementRef: { current: null },
        enableAutoScroll: function () {},
        lockRef: function () {},
        preserveScrollOnNextMessage: function () {},
        rowsRef: function () {},
        scrollParentElement: null,
        scrollToBottom: function () {},
        spacerRef: function () {},
      },
      v = c(b);
    function S(e) {
      var t = e.children,
        n = e.initialAutoScrollEnabled,
        a = n === void 0 ? !0 : n,
        i = e.isHandoverActive,
        l = e.lastMessageKey,
        u = e.messageCount,
        c = g(),
        m = g(),
        C = g(null),
        b = g(),
        S = g(),
        R = h(null),
        D = R[0],
        x = R[1],
        $ = g(null),
        P = g(a),
        N = g(!1),
        M = g(i === !0);
      _(
        function () {
          M.current = i === !0;
        },
        [i],
      );
      var w = d(function () {
          ((N.current = !1), (P.current = !0));
        }, []),
        A = d(function () {
          ((N.current = !0), (P.current = !1));
        }, []),
        F = d(function () {
          ((N.current = !1), (P.current = !0));
          var e = S.current;
          e != null &&
            e.scrollHeight > e.clientHeight &&
            e.scrollTo({
              behavior: "smooth",
              top: e.scrollHeight - e.clientHeight,
            });
        }, []),
        O = g(),
        B = g(u),
        W = g(l),
        q = g(),
        U = g(),
        V = g(null),
        H = g(),
        G = g(),
        z = g("auto"),
        j = o("MAIBAWorkspaceCanvasContext").useMAIBAWorkspaceCanvas(),
        K = j.isWidthTransitioningRef,
        Q = g(!1);
      function X() {
        var e = c.current,
          t = S.current;
        if (e == null || t == null) return null;
        var n = o("AbraScrollUtils").getOffsetTopFromScrollParent(e, t);
        return (
          (n -= o("AbraScrollUtils").getScrollPaddingTop(t)),
          (n -= y),
          n
        );
      }
      function Y(e, t, n) {
        var r = S.current,
          o = E(e, t, q.current);
        r != null &&
          r.scrollHeight > r.clientHeight &&
          r.scrollTop !== o &&
          r.scrollTo({ behavior: k(r.scrollTop, q.current, o, n), top: o });
      }
      function J(e) {
        var t = S.current,
          n = G.current;
        if (!(t == null || n == null || e == null)) {
          var r = o("AbraScrollUtils").getOffsetTopFromScrollParent(n, t),
            a = r - e,
            i = Math.max(t.clientHeight - a, 0);
          n.style.height = i + "px";
        }
      }
      var Z = d(
        function () {
          var e,
            t = S.current,
            n = q.current,
            r = U.current;
          U.current = t == null ? void 0 : t.clientHeight;
          var a =
            t != null &&
            n != null &&
            r != null &&
            t.clientHeight > r &&
            t.scrollTop < n &&
            I(t);
          ((V.current = a ? ((e = V.current) != null ? e : n) : null),
            t &&
              n != null &&
              t.scrollTop !== n &&
              !a &&
              !K.current &&
              (P.current = T(t, n, P.current)),
            (q.current = t == null ? void 0 : t.scrollTop));
          var i = $.current,
            l = m.current;
          C.current =
            t != null &&
            i != null &&
            l != null &&
            o("MAIBAScrollAnchor").isMAIBAScrollAnchoringEnabled(t)
              ? o("MAIBAScrollAnchor").getMAIBAScrollAnchorAfterScroll(
                  C.current,
                  t,
                  i,
                  l,
                )
              : null;
        },
        [K],
      );
      function ee(e, t) {
        var n = C.current,
          r = m.current;
        if (!(n == null || r == null)) {
          var a = o("MAIBAScrollAnchor").getMAIBAScrollAnchorScrollTop(n, t, r);
          a != null && ((e.scrollTop = a), (q.current = e.scrollTop));
        }
      }
      _(
        function () {
          var e = B.current;
          B.current = u;
          var t = W.current;
          ((W.current = l),
            e > 0 &&
              u > e &&
              (l == null || l !== t) &&
              (N.current ? (N.current = !1) : (P.current = !0)));
        },
        [l, u],
      );
      function te(e, t) {
        var n = z.current;
        if (M.current) {
          var r = e.scrollHeight - e.clientHeight;
          e.scrollTo({ behavior: k(e.scrollTop, q.current, r, n), top: r });
        } else (J(t), Y(e.scrollHeight, t, n));
        z.current = "smooth";
      }
      function ne(e) {
        var t,
          n = H.current,
          r = e.clientHeight;
        if (((H.current = r), !(n == null || r <= n || K.current))) {
          var a = (t = V.current) != null ? t : q.current;
          if (((V.current = null), !(a == null || e.scrollTop >= a || !I(e)))) {
            (J(X()), (e.scrollTop = a), (q.current = e.scrollTop));
            var i = C.current;
            i != null &&
              (C.current = o(
                "MAIBAScrollAnchor",
              ).getMAIBAScrollAnchorAtScrollTop(i, e.scrollTop));
          }
        }
      }
      var re = g(),
        oe = g(!1),
        ae = r("useResizeObserver")(function (e, t) {
          var n = re.current;
          ((re.current = e.height), (U.current = t.clientHeight));
          var r = K.current,
            o = oe.current && !r;
          ((oe.current = r),
            !(n == null || r || (n === e.height && !o)) && (ne(t), J(X())));
        }),
        ie = r("useResizeObserver")(function (e, t) {
          S.current ||
            ((S.current = o("AbraScrollUtils").getScrollParent(t)),
            ($.current = t),
            x(S.current));
          var n = S.current;
          if (n != null) {
            if (!b.current) {
              var r = L(n);
              (r == null || r.addEventListener("scroll", Z, { passive: !0 }),
                (b.current = r),
                ae(n));
            }
            (ne(n), ee(n, t));
            var a = K.current;
            if (
              (Q.current && !a && (O.current = null),
              (Q.current = a),
              O.current !== e.height && !a)
            ) {
              var i = X();
              P.current ? te(n, i) : J(i);
            }
            O.current = e.height;
            var l = m.current;
            C.current =
              l != null &&
              o("MAIBAScrollAnchor").isMAIBAScrollAnchoringEnabled(n)
                ? o("MAIBAScrollAnchor").getMAIBAScrollAnchor(n, t, l)
                : null;
          }
        }),
        le = g(),
        se = r("useMergeRefs")(ie, le);
      p(
        function () {
          return function () {
            if (b.current) {
              var e;
              ((e = b.current) == null || e.removeEventListener("scroll", Z),
                (b.current = null));
            }
            ae(null);
          };
        },
        [ae, Z],
      );
      var ue = f(
        function () {
          return {
            contentElementRef: $,
            enableAutoScroll: w,
            lockRef: c,
            preserveScrollOnNextMessage: A,
            rowsRef: m,
            scrollParentElement: D,
            scrollToBottom: F,
            spacerRef: G,
          };
        },
        [w, A, D, F],
      );
      return s.jsx(v.Provider, {
        value: ue,
        children: typeof t == "function" ? t(se) : t,
      });
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R() {
      return m(v);
    }
    function L(e) {
      var t = e == null ? void 0 : e.ownerDocument;
      return t != null && e === t.documentElement ? t.defaultView : e;
    }
    function E(e, t, n) {
      if (t == null) return e;
      var r = n != null ? n : t;
      return t < e && t >= r ? t : e;
    }
    function k(e, t, n, r) {
      return n > Math.max(e, t != null ? t : e) ? r : "auto";
    }
    function I(e) {
      return e.scrollTop + e.clientHeight >= e.scrollHeight - 1;
    }
    function T(e, t, n) {
      var r = e.scrollTop + e.clientHeight;
      return r === e.scrollHeight
        ? !0
        : t > e.scrollTop
          ? !1
          : r > e.scrollHeight - C
            ? !0
            : n;
    }
    ((l.MAIBAAutoScrollContextProvider = S), (l.useMAIBAAutoScrollContext = R));
  },
  98,
);
