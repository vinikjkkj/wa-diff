__d(
  "applyEntityToContentBlock",
  ["CharacterMetadata"],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, r, o) {
      for (var a = t, i = e.getCharacterList(); a < r; )
        ((i = i.set(a, n("CharacterMetadata").applyEntity(i.get(a), o))), a++);
      return e.set("characterList", i);
    }
    a.exports = e;
  },
  null,
);
