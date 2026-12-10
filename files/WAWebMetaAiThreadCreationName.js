__d(
  "WAWebMetaAiThreadCreationName",
  ["WAWebGroupGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.trim();
      if (
        /^[\t-\r \xA0\u1680\u2000-\u200D\u2028\u2029\u202F\u205F\u3000\uFEFF]*$/.test(
          t,
        )
      )
        return null;
      var n = o("WAWebGroupGatingUtils").getGroupMaxSubject();
      return n > 0 && s(t) > n ? null : t;
    }
    function s(e) {
      var t,
        n =
          (t = Object.getOwnPropertyDescriptor(Intl, "Segmenter")) == null
            ? void 0
            : t.value;
      return typeof n == "function"
        ? Array.from(new n(void 0, { granularity: "grapheme" }).segment(e))
            .length
        : Array.from(e).length;
    }
    ((l.getMetaAiThreadCreationName = e),
      (l.countMetaAiThreadNameCharacters = s));
  },
  98,
);
