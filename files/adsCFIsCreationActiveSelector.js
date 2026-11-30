__d(
  "adsCFIsCreationActiveSelector",
  ["AdsCFApplicationStore", "adsCreateStoreSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreSelector")(
        [r("AdsCFApplicationStore")],
        function () {
          return r("AdsCFApplicationStore").getState().isCFActive;
        },
        { name: i.id },
      ),
      s = e;
    l.default = s;
  },
  98,
);
