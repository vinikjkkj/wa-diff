__d(
  "WAWebGroupMembershipFormSameRequest",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      return e.requestId != null || t.requestId != null
        ? e.requestId === t.requestId
        : e.keyId === t.keyId && l(e.payload, t.payload);
    }
    function l(e, t) {
      if (e == null || t == null) return !1;
      var n = new Uint8Array(e),
        r = new Uint8Array(t);
      return (
        n.length === r.length &&
        n.every(function (e, t) {
          return e === r[t];
        })
      );
    }
    i.isSameGroupMembershipFormRequest = e;
  },
  66,
);
