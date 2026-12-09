__d(
  "MAIBAA2UIv09FormDataContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useContext,
      d = u.useEffect,
      m = s.createContext({
        getFormData: function () {
          return {};
        },
        isDirty: !1,
        removeFieldValue: function () {},
        selectionCount: 0,
        updateFieldValue: function () {},
        updateValidationValue: function () {},
        validationValues: {},
      });
    function p(e, t, n, r) {
      var o = c(m),
        a = o.removeFieldValue,
        i = o.updateFieldValue,
        l = o.updateValidationValue,
        s = (r == null ? void 0 : r.countsAsSelection) === !0;
      d(
        function () {
          i(e, t, { countsAsSelection: s });
          var r = n != null ? n : typeof t == "string" ? t : null;
          return (
            r != null && l(e, r),
            function () {
              a(e);
            }
          );
        },
        [e, t, n, s, a, i, l],
      );
    }
    ((l.A2UIv09FormDataContext = m), (l.useV09FormFieldRegistration = p));
  },
  98,
);
