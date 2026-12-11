__d(
  "BillingMonthlyInvoicingLinkStyleContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = u.useMemo,
      p = c(null);
    function _() {
      return d(p);
    }
    function f(e) {
      var t = e.children,
        n = m(function () {
          return { emphasized: !1 };
        }, []);
      return s.jsx(p.Provider, { value: n, children: t });
    }
    ((f.displayName = f.name + " [from " + i.id + "]"),
      (l.useBillingMonthlyInvoicingLinkStyle = _),
      (l.BillingMonthlyInvoicingDeemphasizedLinkStyleProvider = f));
  },
  98,
);
