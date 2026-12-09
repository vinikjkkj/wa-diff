__d(
  "WAWebMultiStepFormPayloadParser",
  [
    "WAWebABProps",
    "WAWebMultiStepFormChoiceParser",
    "WAWebMultiStepFormData",
    "WAWebMultiStepFormInputFieldsParser",
    "WAWebMultiStepFormPillParser",
    "WAWebMultiStepFormTypes",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebMultiStepFormData").readMultiStepFormData(e);
      if (t == null) return null;
      try {
        return s(
          o("WAWebMultiStepFormTypes").A2UI_FORM_VERSION,
          t.root,
          t.components,
        );
      } catch (e) {
        return null;
      }
    }
    function s(e, t, n) {
      if (!Array.isArray(n) || n.length === 0) return null;
      var r = [],
        a = new Map(),
        i = null;
      for (var l of n) {
        var s = c(l);
        if (s == null) return null;
        (r.push(s),
          s.component === "form"
            ? s.id === t && (i = s.children)
            : a.set(s.id, s));
      }
      if (i == null) return null;
      var d = u(i, a);
      return d == null || !m(d)
        ? null
        : {
            version: e,
            steps: d,
            payload: {
              type: o("WAWebMultiStepFormTypes").A2UI_FORM_PAYLOAD_TYPE,
              data: { root: t, components: r },
            },
          };
    }
    function u(e, t) {
      var n = [];
      for (var r of e) {
        var o = t.get(r);
        if (o == null) return null;
        n.push(o);
      }
      return n;
    }
    function c(e) {
      if (e == null || typeof e != "object") return null;
      var t = o("WAWebMultiStepFormTypes").parseAnswerKey(e.id);
      return t == null
        ? null
        : e.component === "form"
          ? d(t, e)
          : e.component === "ChoicePicker"
            ? o("WAWebMultiStepFormChoiceParser").parseChoicePicker(t, e, !0)
            : e.component === "CompositePillWithChoicePicker"
              ? o("WAWebABProps").getABPropConfigValue("im_a2ui_appt_web")
                ? o("WAWebMultiStepFormPillParser").parseCompositePill(t, e)
                : null
              : e.component === "InputFields" &&
                  o("WAWebABProps").getABPropConfigValue("im_a2ui_appt_web")
                ? o("WAWebMultiStepFormInputFieldsParser").parseInputFields(
                    t,
                    e,
                  )
                : null;
    }
    function d(e, t) {
      var n = o("WAWebMultiStepFormTypes").parseStringArray(t.children);
      return n == null ||
        n.length === 0 ||
        n.length > o("WAWebMultiStepFormTypes").MAX_FORM_CHILDREN
        ? null
        : { id: e, component: "form", children: n };
    }
    function m(e) {
      var t = new Map();
      for (var n of e)
        for (var r of p(n)) {
          var o = t.get(r);
          if (o != null && o !== n.id) return !1;
          t.set(r, n.id);
        }
      var a = new Set();
      for (var i of e)
        for (var l of _(i)) {
          if (t.has(l) || a.has(l)) return !1;
          a.add(l);
        }
      return !0;
    }
    function p(e) {
      return e.component === "CompositePillWithChoicePicker"
        ? e.options.flatMap(function (e) {
            return e.children.map(function (e) {
              return e.id;
            });
          })
        : [];
    }
    function _(e) {
      return e.component === "InputFields"
        ? e.fields.map(function (e) {
            return e.id;
          })
        : [e.id];
    }
    l.parseMultiStepFormPayload = e;
  },
  98,
);
