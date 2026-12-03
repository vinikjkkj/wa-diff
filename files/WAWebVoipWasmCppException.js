__d(
  "WAWebVoipWasmCppException",
  ["err"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (
        typeof e == "object" &&
        e != null &&
        "excPtr" in e &&
        typeof e.excPtr == "number"
      )
        return e.excPtr;
      var t = Reflect.get(WebAssembly, "Exception");
      return typeof t == "function" &&
        typeof e == "object" &&
        e != null &&
        e instanceof t
        ? e
        : null;
    }
    function s(t, n) {
      var r = e(n);
      if (r == null) return null;
      var o = t == null ? void 0 : t.getExceptionMessage;
      if (o == null) return "C++ exception (getExceptionMessage N/A)";
      try {
        var a = o(r),
          i = a[0],
          l = a[1];
        return i + ": " + l;
      } catch (e) {
        return "C++ exception (getExceptionMessage failed)";
      }
    }
    function u(e, t) {
      var n;
      return t instanceof Error
        ? t.message
        : (n = s(e, t)) != null
          ? n
          : String(t);
    }
    function c(e, t) {
      if (t instanceof Error) return t;
      var n = s(e, t);
      if (n == null) return t;
      var o = r("err")(n);
      return ((o.cause = t), o);
    }
    ((l.getCppException = e),
      (l.describeCppException = s),
      (l.getVoipWasmErrorMessage = u),
      (l.toVoipWasmError = c));
  },
  98,
);
