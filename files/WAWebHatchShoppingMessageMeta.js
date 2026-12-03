__d(
  "WAWebHatchShoppingMessageMeta",
  ["WAWebHatchShoppingData", "WAWebHatchShoppingGate.react"],
  function (t, n, r, o, a, i, l) {
    var e = 5;
    function s(t) {
      return t.deliveredCount > e;
    }
    function u(e, t) {
      var n = [];
      for (var r of e.items) {
        var a = r[0],
          i = r[1];
        i.type === "products" &&
          i.shoppingData != null &&
          s(
            o("WAWebHatchShoppingData").decodeShoppingResults(
              i.shoppingData,
              i.fileMetadata,
            ),
          ) &&
          n.push(a);
      }
      return n.length === 1 &&
        o("WAWebHatchShoppingGate.react").isHatchShoppingEnabled(t)
        ? n[0]
        : null;
    }
    ((l.PREVIEW_COUNT = e),
      (l.hasShoppingBubbleAction = s),
      (l.getShoppingMetaFileUrl = u));
  },
  98,
);
