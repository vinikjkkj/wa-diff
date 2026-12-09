__d(
  "LSClearCommunityDirectInvitePresetsStoredProcedure",
  [
    "LSClearCommunityDirectInvitePresets",
    "LSSynchronousPromise",
    "Promise",
    "cr:8709",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      var a = t.storedProcedure(r("LSClearCommunityDirectInvitePresets"));
      return (e || (e = n("Promise"))).resolve(
        o("LSSynchronousPromise").maybeExtractValueIfSynchronousPromise(a),
      );
    }
    l.default = s;
  },
  98,
);
