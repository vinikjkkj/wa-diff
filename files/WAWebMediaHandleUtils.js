__d(
  "WAWebMediaHandleUtils",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      return e == null || e === ""
        ? t == null || t === ""
          ? t
          : "&" + t
        : t == null || t === ""
          ? e
          : e + "&" + t;
    }
    function l(e) {
      if (e != null) {
        var t = e.indexOf("&");
        return t < 0 ? void 0 : e.slice(t + 1);
      }
    }
    ((i.combineMediaHandles = e), (i.getAdditionalMediaHandle = l));
  },
  66,
);
