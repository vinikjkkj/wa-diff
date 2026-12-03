__d(
  "findMAIBAContextAtMentionMatch",
  ["LexicalTypeaheadMenuPlugin"],
  function (t, n, r, o, a, i, l) {
    var e = "@\\uff20",
      s = o("LexicalTypeaheadMenuPlugin").PUNCTUATION.replace("\\@", ""),
      u = "[^" + e + o("LexicalTypeaheadMenuPlugin").PUNCTUATION + "\\s]",
      c = "(?:\\.[ |$]| [" + s + "] ?| |[" + s + "] ?|)",
      d = 75,
      m = new RegExp("(^|\\s)([" + e + "]((?:" + u + c + "){0," + d + "}))$");
    function p(e) {
      var t = m.exec(e);
      return t == null
        ? null
        : {
            leadOffset: t.index + t[1].length,
            matchingString: t[3],
            replaceableString: t[2],
          };
    }
    l.default = p;
  },
  98,
);
