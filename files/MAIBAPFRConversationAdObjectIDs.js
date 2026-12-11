__d(
  "MAIBAPFRConversationAdObjectIDs",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map();
    function l(t, n) {
      t == null ||
        t === "" ||
        n == null ||
        n.length === 0 ||
        e.set(t, [].concat(n));
    }
    function s(t) {
      var n;
      return t == null || t === "" ? [] : (n = e.get(t)) != null ? n : [];
    }
    ((i.recordMAIBAPFRConversationAdObjectIDs = l),
      (i.getMAIBAPFRConversationAdObjectIDs = s));
  },
  66,
);
