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
      I = o("WebBloksModel").defineWebBloksAttributeKey("&"),
      T = o("WebBloksModel").defineWebBloksAttributeKey("_"),
      D = o("WebBloksModel").defineWebBloksAttributeKey("`"),
      x = o("WebBloksModel").defineWebBloksAttributeKey("a"),
      $ = o("WebBloksModel").defineWebBloksAttributeKey("b"),
      P = o("WebBloksModel").defineWebBloksAttributeKey("("),
      N = o("WebBloksModel").defineWebBloksAttributeKey("B"),
      M = o("WebBloksModel").defineWebBloksAttributeKey("*"),
      w = o("WebBloksModel").defineWebBloksAttributeKey("-"),
      A = o("WebBloksModel").defineWebBloksAttributeKey("."),
      F = o("WebBloksModel").defineWebBloksAttributeKey("0"),
      O = o("WebBloksModel").defineWebBloksAttributeKey("?"),
      B = o("WebBloksModel").defineWebBloksAttributeKey("1"),
      W = o("WebBloksModel").defineWebBloksAttributeKey("2"),
      q = o("WebBloksModel").defineWebBloksAttributeKey("3"),
      U = o("WebBloksModel").defineWebBloksAttributeKey("4"),
      V = o("WebBloksModel").defineWebBloksAttributeKey("5"),
      H = o("WebBloksModel").defineWebBloksAttributeKey("6"),
      G = o("WebBloksModel").defineWebBloksAttributeKey("7"),
      z = o("WebBloksModel").defineWebBloksAttributeKey("8");
    function j(e) {
      return e.replace(/[\r\n]+/g, "");
    }
    function K(e) {
      var t = e.value;
      if (/[\r\n]/.test(t)) {
        var n = e.selectionEnd,
          r = e.selectionStart;
        ((e.value = j(t)),
          e.setSelectionRange(
            j(t.slice(0, r)).length,
            j(t.slice(0, n)).length,
          ));
      }
    }
    function Q(e) {
      var t,
        n,
        a,
        i,
        l,
        u,
        Q = e.externalStyle,
        Y = e.node,
        J = Y.get(B),
        Z = Y.get(W),
        ee = Y.get(H),
        te = Y.get(S),
        ne = Y.get(V),
        re = Y.get(q),
        oe = Y.get(U),
        ae = Y.getSubNode(G),
        ie = Y.get(E),
        le = Y.get(O),
        se = Y.getSubNode(v),
        ue = Y.get(k),
        ce = Y.getSubNode(I),
        de = Y.get(T),
        me = Y.get(D),
        pe = Y.get(x),
        _e = Y.get($),
        fe = Y.get(P),
        ge = Y.get(z),
        he = Y.get(L),
        ye = Y.getExpression(F),
        Ce = Y.getExpression(A),
        be = Y.getExpression(M),
        ve = Y.getExpression(w),
        Se = Y.getExpression(b),
        Re = o("WebBloksBooleanUtils").isTrue(le),
        Le = o("WebBloksBooleanUtils").isFalse(J),
        Ee = Re && o("WebBloksBooleanUtils").isTrue(J),
        ke = o("WebBloksStyle").useStyle(Y, Q, void 0, L),
        Ie = ke.ref,
        Te = ke.style,
        De = ke.wrapper,
        xe = ke.wrapperProps,
        $e = o("WebBloksTheme").useTheme().getTheme(),
        Pe =
          (oe != null &&
            o("WebBloksUtils").convertRGBArrToString(
              o("WebBloksUtils").convertRGBOrHexStringToArr(oe),
            )) ||
          (ae && o("WebBloksUtils").getRGBColorWithTheme(ae, $e)),
        Ne =
          se != null
            ? o("WebBloksUtils").getRGBColorWithTheme(se, $e)
            : "transparent",
        Me =
          te != null ? o("WebBloksUtils").getRGBColorWithTheme(te, $e) : "auto",
        we = o("WebBloksComponentContext").useWebBloksContext(),
        Ae = we.bloksContext,
        Fe = we.executeCatch,
        Oe = _(!1),
        Be = _(null),
        We = Ae.initAssociatedObject_INTERNAL(
          Y,
          o("WebBloksConstants").TEXT_INPUT_ASSOCIATED_OBJECT,
          { ref: Be, text: null },
        );
      p(
        function () {
          Ae.updateAssociatedObject_INTERNAL(
            Y,
            o("WebBloksConstants").TEXT_INPUT_ASSOCIATED_OBJECT,
            { ref: Be },
          );
        },
        [Ae, Y],
      );
      var qe = c(
          function (e) {
            Ae.updateAssociatedObject_INTERNAL(
              Y,
              o("WebBloksConstants").TEXT_INPUT_ASSOCIATED_OBJECT,
              { text: e },
            );
          },
          [Ae, Y],
        ),
        Ue = o(
          "WebBloksTextInputMaskExtensionHandlerUtils",
        ).getTextInputMaskExtensionProps(Y),
        Ve = o(
          "WebBloksTextInputDatePickerExtensionHandlerUtils",
        ).useWebBloksTextInputDateProps(Y),
        He = Ae.objectSet.environment.fontFamilyMappings,
        Ge =
          (t = Ue == null ? void 0 : Ue.typeOverride) != null
            ? t
            : Ve == null
              ? void 0
              : Ve.typeOverride,
        ze = r("useWebBloksTextInputFormatValue")(Y, Y.get(N), Y.get(R)),
        je = o(
          "WebBloksBKSTextInputFormatterHandlerUtils",
        ).useBKSTextInputFormatter(Y),
        Ke = Ve == null ? void 0 : Ve.onChange,
        Qe = o("WebBloksBooleanUtils").isFalse(he) || xe.disabled === !0,
        Xe = (n = Ue == null ? void 0 : Ue.maxLength) != null ? n : fe,
        Ye = o("WebBloksTextInputHelpers").getInputTypeProps(
          Ge != null ? Ge : ge,
        ),
        Je = Ve != null && Ve.initialValue ? Ve.initialValue : Z,
        Ze = We.text,
        et = f((a = Ze != null ? Ze : Je) != null ? a : ""),
        tt = et[0],
        nt = et[1],
        rt = f(Je),
        ot = rt[0],
        at = rt[1],
        it = _(null);
      (p(
        function () {
          Je !== ot &&
            (Je !== it.current &&
              ((Oe.current = !1),
              qe(Je != null ? Je : ""),
              nt(Je != null ? Je : "")),
            at(Je));
        },
        [Y, ot, Je, qe],
      ),
        p(
          function () {
            if (Re && Ie.current != null && tt !== ot) {
              Ie.current.style.height = "0px";
              var e = Ie.current.scrollHeight;
              Ie.current.style.height = e + "px";
            }
          },
          [ot, Ie, Re, tt],
        ));
      var lt = c(
          function (e) {
            var t = Ee ? j(e) : e,
              n = !0;
            if (
              (Se != null &&
                (n = o("WebBloksBooleanUtils").isTrue(
                  o("WebBloksUtils").cast(Fe(Y, Se, [tt, t])),
                )),
              n)
            ) {
              Oe.current = !1;
              var r = ze(tt, t);
              ((r = je(r)), qe(r), nt(r));
            }
          },
          [Se, Fe, je, ze, Ee, Y, tt, qe],
        ),
        st = _(!0);
      d(
        function () {
          var e,
            t = (e = We.text) != null ? e : tt;
          if (st.current && ((st.current = !1), Ze == null || Je === Ze)) {
            it.current = t;
            return;
          }
          t !== it.current &&
            ((it.current = t),
            ye != null && Fe(Y, ye, [Y, Ae]),
            Ke != null && Ke(tt));
        },
        [tt],
      );
      var ut = function (t) {
          (t.keyCode === o("WebBloksConstants").KEY_RETURN &&
            (Ce != null && Fe(Y, Ce, [Y, Ae]), Ee && t.preventDefault()),
            (t.keyCode === o("WebBloksConstants").KEY_RETURN ||
              t.keyCode === o("WebBloksConstants").KEY_SPACE) &&
              t.stopPropagation());
        },
        ct = function (t) {
          t.keyCode === o("WebBloksConstants").KEY_SPACE && t.stopPropagation();
        },
        dt =
          be != null
            ? function () {
                Fe(Y, be, [Y, Ae]);
              }
            : void 0,
        mt = r("useQueuedBlurEventForWebBloks")(Ie, function () {
          ve != null && Fe(Y, ve, [Y, Ae]);
        }),
        pt = ve != null ? mt : void 0,
        _t = g(h, y, C),
        ft = _(_t),
        gt = _(!1);
      d(
        function () {
          if (
            window.wbloks_text_input_adopts_hydrated_value === !0 &&
            !ft.current &&
            !gt.current
          ) {
            var e;
            ((gt.current = !0),
              (e = document.getElementById("wbloks_text_input_label_state")) ==
                null || e.remove());
            var t = Ie.current;
            (t instanceof HTMLInputElement ||
              t instanceof HTMLTextAreaElement) &&
              (t.value !== tt && lt(t.value),
              document.activeElement === t && be != null && Fe(Y, be, [Y, Ae]));
          }
        },
        [Ae, Fe, Y, be, lt, Ie, tt],
      );
      var ht = babelHelpers.extends(
          {},
          Te,
          o("WebBloksTextStyle").getTextStyle(ee),
          {
            background: Ne,
            color: Pe != null ? Pe : void 0,
            fontFamily:
              (i = o("WebBloksTextStyle").getFontFamily(ie, He)) != null
                ? i
                : void 0,
            fontVariationSettings:
              (l = o("WebBloksTextStyle").getFontVariationSettings(
                ie,
                He,
                $e,
                Te,
              )) != null
                ? l
                : void 0,
            fontSize: o("WebBloksUtils").toPx(ne),
            lineHeight: o("WebBloksTextStyle").getLineHeight(),
            outline: "none",
            textAlign: o("WebBloksUtils").toHyphen(re),
            caretColor: Me,
            "--wbloks-text-input-placeholder-color":
              ce != null
                ? o("WebBloksUtils").getRGBColorWithTheme(ce, $e)
                : void 0,
          },
        ),
        yt = o("WebBloksStyle").classNames(
          o("WebBloksStyle").WebBloksStyles.container,
          X.base,
        ),
        Ct = babelHelpers.extends(
          {},
          xe,
          { "data-wbloks-themed-placeholder": ce != null ? !0 : void 0 },
          Ye,
          (u = Ve == null ? void 0 : Ve.minmaxProps) != null ? u : {},
          {
            autoCapitalize: de,
            autoComplete: me,
            autoCorrect: pe,
            disabled: Qe,
            maxLength: Xe,
            name: _e,
            onChange: function (t) {
              var e = t.target;
              (Ee && e instanceof HTMLTextAreaElement && K(e), lt(e.value));
            },
            onKeyDown: ut,
            onKeyUp: ct,
            onFocus: dt,
            onBlur: pt,
            placeholder: ue,
            value: tt,
            onClick: function (t) {
              t.stopPropagation();
            },
          },
        ),
        bt = c(
          function (e) {
            Oe.current ||
              (lt(String(e)),
              (Oe.current = !0),
              ye != null && Fe(Y, ye, [Y, Ae]),
              typeof window.requestIdleCallback == "function"
                ? window.requestIdleCallback(function () {
                    Oe.current = !1;
                  })
                : window.setTimeout(function () {
                    Oe.current = !1;
                  }, 50));
          },
          [Ae, Fe, Y, lt, ye],
        ),
        vt = c(
          function () {
            var e = Ie.current;
            if (
              e instanceof HTMLInputElement ||
              e instanceof HTMLTextAreaElement
            )
              return { start: e.selectionStart, end: e.selectionEnd };
          },
          [Ie],
        ),
        St = c(
          function () {
            var e = Ie.current;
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
          [Ie],
        ),
        Rt = c(
          function () {
            var e;
            return (e = Ie.current) == null ? void 0 : e.blur();
          },
          [Ie],
        );
      return (
        m(
          Be,
          function () {
            return {
              onExternalUpdate: bt,
              getSelection: vt,
              requestFocus: St,
              requestBlur: Rt,
            };
          },
          [vt, bt, Rt, St],
        ),
        De(
          Le || Re
            ? s.jsx(
                "textarea",
                babelHelpers.extends({}, Ct, Re ? { rows: 1 } : void 0, {
                  className: yt,
                  style: babelHelpers.extends(
                    {},
                    ht,
                    { resize: "none" },
                    Ee ? { overflow: "hidden", whiteSpace: "pre" } : void 0,
                  ),
                }),
              )
            : s.jsx(
                "input",
                babelHelpers.extends({ dir: "auto" }, Ct, {
                  className: yt,
                  style: ht,
                }),
              ),
        )
      );
    }
    Q.displayName = Q.name + " [from " + i.id + "]";
    var X = o("WebBloksStyle").createStyles({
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
          (e[t + "[data-wbloks-themed-placeholder]::placeholder"] = {
            color: "var(--wbloks-text-input-placeholder-color)",
            opacity: 1,
          }),
          (e[t + "::-webkit-date-and-time-value"] = { textAlign: "inherit" }),
          e
        );
      },
    });
    l.default = Q;
  },
  98,
);
