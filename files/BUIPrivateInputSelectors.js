__d(
  "BUIPrivateInputSelectors",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t =
        e.size === "large"
          ? e.atoms.inputPrimitive.size.large
          : e.atoms.inputPrimitive.size.medium;
      return babelHelpers.extends({ height: t }, s(e));
    }
    function l(e) {
      return s(e);
    }
    function s(e) {
      var t = e.atoms,
        n = e.hasError,
        r = e.hasWarning,
        o = e.isDisabled,
        a = e.isEdited,
        i = e.isFocused,
        l = e.isValid,
        s = t.inputs.default.boxShadow,
        u = t.inputs.default.border,
        c = t.colors.layers.background,
        d = t.colors.text.primary;
      return (
        i && ((s = t.inputs.focused.boxShadow), (u = t.inputs.focused.border)),
        n &&
          ((s = i ? t.inputs.focused.error.boxShadow : void 0),
          (u = t.inputs.error.border)),
        r &&
          ((s = i ? t.inputs.focused.warning.boxShadow : void 0),
          (u = t.inputs.warning.border)),
        l === !0 &&
          ((s = i ? t.inputs.focused.valid.boxShadow : void 0),
          (u = t.inputs.valid.border)),
        o &&
          ((u = t.inputs.disabled.border),
          (c = t.inputs.disabled.backgroundColor),
          (d = t.colors.text.secondary)),
        a && (c = t.inputs.edited.backgroundColor),
        {
          backgroundColor: c,
          border: u,
          borderRadius: t.inputs.borderRadius,
          boxShadow: s,
          color: d,
          fontFamily: t.type.fontFamily,
        }
      );
    }
    ((i.getInputStyle = e), (i.getTextAreaStyle = l));
  },
  66,
);
