__d(
  "WAWebMoveResizeComponentHandlers",
  [
    "WADeepEquals",
    "WAWebMoveResizeComponentUtils",
    "WAWebMoveResizeLogic",
    "WAWebMoveResizeValidation",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.aspectRatio,
        n = e.clientX,
        r = e.clientY,
        a = e.extraBottomContentHeight,
        i = e.extraTopContentHeight,
        l = e.independentResize,
        s = e.margin,
        u = e.minHeight,
        c = e.minWidth,
        d = e.moveStartPositionStyle,
        m = e.resizeDirection,
        p = e.resizeStartHeight,
        _ = e.resizeStartMousePosition,
        f = e.resizeStartPiPStyle,
        g = e.width,
        h = o("WAWebMoveResizeLogic").calculateResizeDeltas(m, _, n, r, t, l),
        y = h.deltaBottom,
        C = h.deltaHeight,
        b = h.deltaLeft,
        v = h.deltaWidth;
      if (l) {
        var S = u != null ? u : c / t,
          R = o("WAWebMoveResizeLogic").calculateIndependentResize({
            deltaBottom: y,
            deltaHeight: C,
            deltaLeft: b,
            deltaWidth: v,
            extraBottomContentHeight: a,
            extraTopContentHeight: i,
            margin: s,
            minHeight: S,
            minWidth: c,
            resizeStartHeight: p,
            resizeStartPiPStyle: f,
          });
        return {
          resizedWidth: R.resizedWidth,
          resizedHeight: R.resizedHeight,
          resizedLeft: R.resizedLeft,
          resizedBottom: R.resizedBottom,
        };
      }
      var L = void 0,
        E = {
          resizeStartPiPStyle: f,
          width: g,
          moveStartPositionStyle: d,
          margin: s,
          aspectRatio: t,
          minWidth: c,
          windowWidth: window.innerWidth,
          windowHeight: window.innerHeight,
          extraTopContentHeight: i,
          extraBottomContentHeight: a,
          height: L,
        },
        k = o("WAWebMoveResizeValidation").validateMoveResize({
          deltaBottom: y,
          deltaLeft: b,
          deltaWidth: v,
          params: E,
          type: "RESIZE",
        }),
        I = 0,
        T = 0,
        D = 0,
        x = 0;
      if (k.deltaWidth === 0 && k.deltaLeft === 0 && k.deltaBottom === 0) {
        if (v < 0) {
          var $ = o("WAWebMoveResizeLogic").adjustDeltasForMinWidth({
            aspectRatio: t,
            minWidth: c,
            resizeDirection: m,
            resizeStartPiPStyleWidth: f.width,
          });
          ((v = $.deltaWidth),
            (C = $.deltaHeight),
            (b = $.deltaLeft),
            (y = $.deltaBottom));
        } else if (v > 0) {
          var P = o("WAWebMoveResizeLogic").adjustDeltasForMaxBounds({
            aspectRatio: t,
            extraBottomContentHeight: a,
            extraTopContentHeight: i,
            margin: s,
            resizeDirection: m,
            resizeStartPiPStyle: f,
          });
          ((v = P.deltaWidth),
            (C = P.deltaHeight),
            (b = P.deltaLeft),
            (y = P.deltaBottom));
        }
        ((I = f.width + v), (T = f.left + b), (D = f.bottom + y), (x = I / t));
      } else
        ((I = f.width + k.deltaWidth),
          (T = f.left + k.deltaLeft),
          (D = f.bottom + k.deltaBottom),
          (x = I / t));
      return {
        resizedWidth: I,
        resizedHeight: x,
        resizedLeft: T,
        resizedBottom: D,
      };
    }
    function s(e) {
      var t = e.aspectRatio,
        n = e.clientX,
        r = e.clientY,
        a = e.extraBottomContentHeight,
        i = e.extraTopContentHeight,
        l = e.height,
        s = e.independentResize,
        u = e.margin,
        c = e.minWidth,
        d = e.moveStartMousePosition,
        m = e.moveStartPositionStyle,
        p = e.resizeStartPiPStyle,
        _ = e.width,
        f = n - d.x,
        g = d.y - r,
        h = {
          resizeStartPiPStyle: p,
          width: _,
          moveStartPositionStyle: m,
          margin: u,
          aspectRatio: t,
          minWidth: c,
          windowWidth: window.innerWidth,
          windowHeight: window.innerHeight,
          extraTopContentHeight: i,
          extraBottomContentHeight: a,
          height: s ? l : void 0,
        },
        y = o("WAWebMoveResizeValidation").validateMoveResize({
          deltaBottom: g,
          deltaLeft: f,
          deltaWidth: 0,
          params: h,
          type: "MOVE",
        }),
        C = 0,
        b = 0;
      if (
        (f !== 0 && y.deltaLeft === 0
          ? f > 0
            ? (C = window.innerWidth - _ - u.x)
            : (C = u.x)
          : (C = m.left + y.deltaLeft),
        g !== 0 && y.deltaBottom === 0)
      )
        if (g > 0) {
          var v = s ? l : _ / t;
          b = window.innerHeight - v - u.y - i - 0.1;
        } else b = u.y + a;
      else b = m.bottom + y.deltaBottom;
      return { movedLeft: C, movedBottom: b };
    }
    function u(e) {
      var t = e.aspectRatio,
        n = e.bottom,
        r = e.escapeConversationHeader,
        a = e.extraBottomContentHeight,
        i = e.extraTopContentHeight,
        l = e.getConversationHeaderOffset,
        s = e.height,
        u = e.independentResize,
        d = e.left,
        m = e.margin,
        p = e.minWidth,
        _ = e.preserveAspectRatioOnWindowResize,
        f = e.previousConvPanelRightBorder,
        g = e.previousWindowSize,
        h = e.width,
        y = window.innerHeight - 2 * m.y - i - a,
        C = window.innerWidth - 2 * m.x,
        b = c({
          aspectRatio: t,
          height: s,
          independentResize: u,
          maxHeight: y,
          maxWidth: C,
          minWidth: p,
          preserveAspectRatioOnWindowResize: _,
          width: h,
        }),
        v = b.effectiveHeight,
        S = b.height,
        R = b.width,
        L = n,
        E = d;
      (L + v > y + m.y + a && (L = y + m.y + a - v),
        E + R > C + m.x && (E = C + m.x - R),
        g.width <
          E + R + m.x + o("WAWebMoveResizeComponentUtils").BORDER_TOLERANCE &&
          (E = C + m.x - R),
        g.height <
          L +
            v +
            m.y +
            a +
            o("WAWebMoveResizeComponentUtils").BORDER_TOLERANCE &&
          (L = y + m.y + a - v));
      var k =
          f != null &&
          f > 0 &&
          Math.abs(d + R + m.x - f) <
            o("WAWebMoveResizeComponentUtils").BORDER_TOLERANCE,
        I;
      if (
        (r &&
          l(function (e) {
            I = e == null ? void 0 : e.right;
          }),
        k && I != null && I !== 0)
      ) {
        var T = I < window.innerWidth;
        T && (E = I - m.x - R);
      }
      var D = {
          bottom: Math.max(m.y, L),
          height: S,
          left: Math.max(m.x, E),
          width: R,
          previousWindowSize: {
            height: window.innerHeight,
            width: window.innerWidth,
          },
          previousConvPanelRightBorder: I,
        },
        x = {
          bottom: n,
          height: u ? s : null,
          left: d,
          width: h,
          previousWindowSize: g,
          previousConvPanelRightBorder: f,
        },
        $ = !o("WADeepEquals").deepEqual(D, x);
      return babelHelpers.extends({}, D, { hasChanges: $ });
    }
    function c(e) {
      var t = e.aspectRatio,
        n = e.height,
        r = e.independentResize,
        o = e.maxHeight,
        a = e.maxWidth,
        i = e.minWidth,
        l = e.preserveAspectRatioOnWindowResize,
        s = e.width,
        u = Math.min(i, a);
      if (r && !l) {
        var c = Math.max(0, Math.min(n, o));
        return {
          effectiveHeight: c,
          height: c,
          width: Math.max(0, u, Math.min(s, a)),
        };
      }
      var d = s;
      if (
        (d / t > o && (d = o * t), d > a && (d = a), (d = Math.max(0, u, d)), r)
      ) {
        var m = Math.max(0, Math.min(n, o));
        return { effectiveHeight: m, height: m, width: d };
      }
      return { effectiveHeight: d / t, height: null, width: d };
    }
    ((l.processResizeAction = e),
      (l.processMoveAction = s),
      (l.calculateWindowResizeState = u));
  },
  98,
);
