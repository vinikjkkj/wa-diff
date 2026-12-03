__d(
  "MAWGetMediaByObjectId",
  ["Promise", "WAResultOrError"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (r) {
        return (e || (e = n("Promise"))).resolve(
          o("WAResultOrError").makeError("media-not-found"),
        );
      };
    l.getMediaByObjectId = s;
  },
  98,
);
