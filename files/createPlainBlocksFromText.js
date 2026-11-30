__d(
  "createPlainBlocksFromText",
  [
    "CharacterMetadata",
    "ContentBlock",
    "generateRandomKey",
    "immutable",
    "sanitizeDraftText",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.map(function (e) {
        var t = r("sanitizeDraftText")(e),
          n = t.length;
        return new (r("ContentBlock"))({
          key: r("generateRandomKey")(),
          text: t,
          type: "unstyled",
          characterList: r("immutable").List(
            r("immutable").Repeat(r("CharacterMetadata").EMPTY, n),
          ),
        });
      });
    }
    l.default = e;
  },
  98,
);
