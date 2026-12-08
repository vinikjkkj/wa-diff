__d(
  "WAWebDBStoreMsgsUtils",
  [],
  function (t, n, r, o, a, i) {
    var e = 1e9;
    function l(t, n) {
      return (
        n === void 0 && (n = !1),
        t
          .allKeys({
            reverse: !n,
            limit: 1,
            index: ["rowId"],
            returnKeyType: "keys",
          })
          .then(function (t) {
            var r;
            return s((r = t[0]) != null ? r : e, n);
          })
      );
    }
    function s(t, n) {
      return n ? Math.min(t, e) : t;
    }
    ((i.INLINE_MESSAGE_STARTING_INDEX = e),
      (i.getLastRowId = l),
      (i.getMessageIdAllocationBoundary = s));
  },
  66,
);
