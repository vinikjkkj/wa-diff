__d(
  "WebBloksTextInput",
  [
    "WebBloksBKSTextInputFormatterHandlerUtils",
    "WebBloksBooleanUtils",
    "WebBloksComponentContext",
    "WebBloksConstants",
    "WebBloksModel",
    "WebBloksStyle",
    "WebBloksTextInputDatePickerExtensionHandlerUtils",
    "WebBloksTextInputHelpers",
    "WebBloksTextInputMaskExtensionHandlerUtils",
    "WebBloksTextStyle",
    "WebBloksTheme",
    "WebBloksUtils",
    "react",
    "useQueuedBlurEventForWebBloks",
    "useWebBloksTextInputFormatValue",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useCallback,
      d = u.useEffect,
      m = u.useImperativeHandle,
      p = u.useLayoutEffect,
      _ = u.useRef,
      f = u.useState,
      g = u.useSyncExternalStore;
    function h() {
      return function () {};
    }
    function y() {
      return window.wbloks_text_input_adopts_hydrated_value === !0;
    }
    function C() {
      return !1;
    }
    var b = o("WebBloksModel").defineWebBloksAttributeKey(">"),
      v = o("WebBloksModel").defineWebBloksAttributeKey("\x8C"),
      S = o("WebBloksModel").defineWebBloksAttributeKey("A"),
      R = o("WebBloksModel").defineWebBloksAttributeKey("S"),
      L = o("WebBloksModel").defineWebBloksAttributeKey("J"),
      E = o("WebBloksModel").defineWebBloksAttributeKey("#"),
      k = o("WebBloksModel").defineWebBloksAttributeKey("$"),
      I = o("WebBloksModel").defineWebBloksAttributeKey("_"),
      T = o("WebBloksModel").defineWebBloksAttributeKey("`"),
      D = o("WebBloksModel").defineWebBloksAttributeKey("a"),
      x = o("WebBloksModel").defineWebBloksAttributeKey("b"),
      $ = o("WebBloksModel").defineWebBloksAttributeKey("("),
      P = o("WebBloksModel").defineWebBloksAttributeKey("B"),
      N = o("WebBloksModel").defineWebBloksAttributeKey("*"),
      M = o("WebBloksModel").defineWebBloksAttributeKey("-"),
      w = o("WebBloksModel").defineWebBloksAttributeKey("."),
      A = o("WebBloksModel").defineWebBloksAttributeKey("0"),
      F = o("WebBloksModel").defineWebBloksAttributeKey("?"),
      O = o("WebBloksModel").defineWebBloksAttributeKey("1"),
      B = o("WebBloksModel").defineWebBloksAttributeKey("2"),
      W = o("WebBloksModel").defineWebBloksAttributeKey("3"),
      q = o("WebBloksModel").defineWebBloksAttributeKey("4"),
      U = o("WebBloksModel").defineWebBloksAttributeKey("5"),
      V = o("WebBloksModel").defineWebBloksAttributeKey("6"),
      H = o("WebBloksModel").defineWebBloksAttributeKey("7"),
      G = o("WebBloksModel").defineWebBloksAttributeKey("8");
    function z(e) {
      return e.replace(/[\r\n]+/g, "");
    }
    function j(e) {
      var t = e.value;
      if (/[\r\n]/.test(t)) {
        var n = e.selectionEnd,
          r = e.selectionStart;
        ((e.value = z(t)),
          e.setSelectionRange(
            z(t.slice(0, r)).length,
            z(t.slice(0, n)).length,
          ));
      }
    }
    function K(e) {
      var t,
        n,
        a,
        i,
        l,
        u,
        K = e.externalStyle,
        X = e.node,
        Y = X.get(O),
        J = X.get(B),
        Z = X.get(V),
        ee = X.get(S),
        te = X.get(U),
        ne = X.get(W),
        re = X.get(q),
        oe = X.getSubNode(H),
        ae = X.get(E),
        ie = X.get(F),
        le = X.getSubNode(v),
        se = X.get(k),
        ue = X.get(I),
        ce = X.get(T),
        de = X.get(D),
        me = X.get(x),
        pe = X.get($),
        _e = X.get(G),
        fe = X.get(L),
        ge = X.getExpression(A),
        he = X.getExpression(w),
        ye = X.getExpression(N),
        Ce = X.getExpression(M),
        be = X.getExpression(b),
        ve = o("WebBloksBooleanUtils").isTrue(ie),
        Se = o("WebBloksBooleanUtils").isFalse(Y),
        Re = ve && o("WebBloksBooleanUtils").isTrue(Y),
        Le = o("WebBloksStyle").useStyle(X, K, void 0, L),
        Ee = Le.ref,
        ke = Le.style,
        Ie = Le.wrapper,
        Te = Le.wrapperProps,
        De = o("WebBloksTheme").useTheme().getTheme(),
        xe =
          (re != null &&
            o("WebBloksUtils").convertRGBArrToString(
              o("WebBloksUtils").convertRGBOrHexStringToArr(re),
            )) ||
          (oe && o("WebBloksUtils").getRGBColorWithTheme(oe, De)),
        $e =
          le != null
            ? o("WebBloksUtils").getRGBColorWithTheme(le, De)
            : "transparent",
        Pe =
          ee != null ? o("WebBloksUtils").getRGBColorWithTheme(ee, De) : "auto",
        Ne = o("WebBloksComponentContext").useWebBloksContext(),
        Me = Ne.bloksContext,
        we = Ne.executeCatch,
        Ae = _(!1),
        Fe = _(null),
        Oe = Me.initAssociatedObject_INTERNAL(
          X,
          o("WebBloksConstants").TEXT_INPUT_ASSOCIATED_OBJECT,
          { ref: Fe, text: null },
        );
      p(
        function () {
          Me.updateAssociatedObject_INTERNAL(
            X,
            o("WebBloksConstants").TEXT_INPUT_ASSOCIATED_OBJECT,
            { ref: Fe },
          );
        },
        [Me, X],
      );
      var Be = c(
          function (e) {
            Me.updateAssociatedObject_INTERNAL(
              X,
              o("WebBloksConstants").TEXT_INPUT_ASSOCIATED_OBJECT,
              { text: e },
            );
          },
          [Me, X],
        ),
        We = o(
          "WebBloksTextInputMaskExtensionHandlerUtils",
        ).getTextInputMaskExtensionProps(X),
        qe = o(
          "WebBloksTextInputDatePickerExtensionHandlerUtils",
        ).useWebBloksTextInputDateProps(X),
        Ue = Me.objectSet.environment.fontFamilyMappings,
        Ve =
          (t = We == null ? void 0 : We.typeOverride) != null
            ? t
            : qe == null
              ? void 0
              : qe.typeOverride,
        He = r("useWebBloksTextInputFormatValue")(X, X.get(P), X.get(R)),
        Ge = o(
          "WebBloksBKSTextInputFormatterHandlerUtils",
        ).useBKSTextInputFormatter(X),
        ze = qe == null ? void 0 : qe.onChange,
        je = o("WebBloksBooleanUtils").isFalse(fe) || Te.disabled === !0,
        Ke = (n = We == null ? void 0 : We.maxLength) != null ? n : pe,
        Qe = o("WebBloksTextInputHelpers").getInputTypeProps(
          Ve != null ? Ve : _e,
        ),
        Xe = qe != null && qe.initialValue ? qe.initialValue : J,
        Ye = Oe.text,
        Je = f((a = Ye != null ? Ye : Xe) != null ? a : ""),
        Ze = Je[0],
        et = Je[1],
        tt = f(Xe),
        nt = tt[0],
        rt = tt[1],
        ot = _(null);
      (p(
        function () {
          Xe !== nt &&
            (Xe !== ot.current &&
              ((Ae.current = !1),
              Be(Xe != null ? Xe : ""),
              et(Xe != null ? Xe : "")),
            rt(Xe));
        },
        [X, nt, Xe, Be],
      ),
        p(
          function () {
            if (ve && Ee.current != null && Ze !== nt) {
              Ee.current.style.height = "0px";
              var e = Ee.current.scrollHeight;
              Ee.current.style.height = e + "px";
            }
          },
          [nt, Ee, ve, Ze],
        ));
      var at = c(
          function (e) {
            var t = Re ? z(e) : e,
              n = !0;
            if (
              (be != null &&
                (n = o("WebBloksBooleanUtils").isTrue(
                  o("WebBloksUtils").cast(we(X, be, [Ze, t])),
                )),
              n)
            ) {
              Ae.current = !1;
              var r = He(Ze, t);
              ((r = Ge(r)), Be(r), et(r));
            }
          },
          [be, we, Ge, He, Re, X, Ze, Be],
        ),
        it = _(!0);
      d(
        function () {
          var e,
            t = (e = Oe.text) != null ? e : Ze;
          if (it.current && ((it.current = !1), Ye == null || Xe === Ye)) {
            ot.current = t;
            return;
          }
          t !== ot.current &&
            ((ot.current = t),
            ge != null && we(X, ge, [X, Me]),
            ze != null && ze(Ze));
        },
        [Ze],
      );
      var lt = function (t) {
          (t.keyCode === o("WebBloksConstants").KEY_RETURN &&
            (he != null && we(X, he, [X, Me]), Re && t.preventDefault()),
            (t.keyCode === o("WebBloksConstants").KEY_RETURN ||
              t.keyCode === o("WebBloksConstants").KEY_SPACE) &&
              t.stopPropagation());
        },
        st = function (t) {
          t.keyCode === o("WebBloksConstants").KEY_SPACE && t.stopPropagation();
        },
        ut =
          ye != null
            ? function () {
                we(X, ye, [X, Me]);
              }
            : void 0,
        ct = r("useQueuedBlurEventForWebBloks")(Ee, function () {
          Ce != null && we(X, Ce, [X, Me]);
        }),
        dt = Ce != null ? ct : void 0,
        mt = g(h, y, C),
        pt = _(mt),
        _t = _(!1);
      d(
        function () {
          if (
            window.wbloks_text_input_adopts_hydrated_value === !0 &&
            !pt.current &&
            !_t.current
          ) {
            _t.current = !0;
            var e = Ee.current;
            (e instanceof HTMLInputElement ||
              e instanceof HTMLTextAreaElement) &&
              (e.value !== Ze && at(e.value),
              document.activeElement === e && ye != null && we(X, ye, [X, Me]));
          }
        },
        [Me, we, X, ye, at, Ee, Ze],
      );
      var ft = babelHelpers.extends(
          {},
          ke,
          o("WebBloksTextStyle").getTextStyle(Z),
          {
            background: $e,
            color: xe != null ? xe : void 0,
            fontFamily:
              (i = o("WebBloksTextStyle").getFontFamily(ae, Ue)) != null
                ? i
                : void 0,
            fontVariationSettings:
              (l = o("WebBloksTextStyle").getFontVariationSettings(
                ae,
                Ue,
                De,
                ke,
              )) != null
                ? l
                : void 0,
            fontSize: o("WebBloksUtils").toPx(te),
            lineHeight: o("WebBloksTextStyle").getLineHeight(),
            outline: "none",
            textAlign: o("WebBloksUtils").toHyphen(ne),
            caretColor: Pe,
          },
        ),
        gt = o("WebBloksStyle").classNames(
          o("WebBloksStyle").WebBloksStyles.container,
          Q.base,
        ),
        ht = babelHelpers.extends(
          {},
          Te,
          Qe,
          (u = qe == null ? void 0 : qe.minmaxProps) != null ? u : {},
          {
            autoCapitalize: ue,
            autoComplete: ce,
            autoCorrect: de,
            disabled: je,
            maxLength: Ke,
            name: me,
            onChange: function (t) {
              var e = t.target;
              (Re && e instanceof HTMLTextAreaElement && j(e), at(e.value));
            },
            onKeyDown: lt,
            onKeyUp: st,
            onFocus: ut,
            onBlur: dt,
            placeholder: se,
            value: Ze,
            onClick: function (t) {
              t.stopPropagation();
            },
          },
        ),
        yt = c(
          function (e) {
            Ae.current ||
              (at(String(e)),
              (Ae.current = !0),
              ge != null && we(X, ge, [X, Me]),
              typeof window.requestIdleCallback == "function"
                ? window.requestIdleCallback(function () {
                    Ae.current = !1;
                  })
                : window.setTimeout(function () {
                    Ae.current = !1;
                  }, 50));
          },
          [Me, we, X, at, ge],
        ),
        Ct = c(
          function () {
            var e = Ee.current;
            if (
              e instanceof HTMLInputElement ||
              e instanceof HTMLTextAreaElement
            )
              return { start: e.selectionStart, end: e.selectionEnd };
          },
          [Ee],
        ),
        bt = c(
          function () {
            var e = Ee.current;
            if (
              e instanceof HTMLInputElement &&
              e.selectionStart != null &&
              e.selectionStart !== 0 &&
              e.selectionEnd != null &&
              e.selectionEnd !== 0
            ) {
              var t = e.selectionStart,
                n = e.selectionEnd;
              window.requestAnimationFrame(function () {
                e.setSelectionRange(t, n);
              });
            }
            e == null || e.focus();
          },
          [Ee],
        ),
        vt = c(
          function () {
            var e;
            return (e = Ee.current) == null ? void 0 : e.blur();
          },
          [Ee],
        );
      return (
        m(
          Fe,
          function () {
            return {
              onExternalUpdate: yt,
              getSelection: Ct,
              requestFocus: bt,
              requestBlur: vt,
            };
          },
          [Ct, yt, vt, bt],
        ),
        Ie(
          Se || ve
            ? s.jsx(
                "textarea",
                babelHelpers.extends({}, ht, ve ? { rows: 1 } : void 0, {
                  className: gt,
                  style: babelHelpers.extends(
                    {},
                    ft,
                    { resize: "none" },
                    Re ? { overflow: "hidden", whiteSpace: "pre" } : void 0,
                  ),
                }),
              )
            : s.jsx(
                "input",
                babelHelpers.extends({ dir: "auto" }, ht, {
                  className: gt,
                  style: ft,
                }),
              ),
        )
      );
    }
    K.displayName = K.name + " [from " + i.id + "]";
    var Q = o("WebBloksStyle").createStyles({
      base: function (t) {
        var e;
        return (
          (e = {}),
          (e[t] = {
            padding: 0,
            margin: 0,
            border: "none",
            boxSizing: "border-box",
            outline: "none",
            width: "100%",
          }),
          (e[t + "::-webkit-date-and-time-value"] = { textAlign: "inherit" }),
          e
        );
      },
    });
    l.default = K;
  },
  98,
);
