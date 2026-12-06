__d(
  "WAWebVoipBundledBackgroundPreviews",
  ["WAWebNoop", "bx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Map([
        [
          "3435675683389134",
          {
            packageHash: "a7a4bdbacd4ccc815685f8dee3601637",
            url: (e = r("bx")).getURL(e("111784")),
          },
        ],
        [
          "409494442043467",
          {
            packageHash: "7801f63ec8451e45aeed91e3041f4cf6",
            url: e.getURL(e("111781")),
          },
        ],
        [
          "1370752513634804",
          {
            packageHash: "359c861548f0268f1e2f93199425c0b7",
            url: e.getURL(e("111785")),
          },
        ],
        [
          "1252848746100165",
          {
            packageHash: "d6d2eb77407b98b04e49c5bc98ec150d",
            url: e.getURL(e("111788")),
          },
        ],
        [
          "1168828220797480",
          {
            packageHash: "9f4668f2d59b82fb9f1bf2de80d944dd",
            url: e.getURL(e("111780")),
          },
        ],
        [
          "901393035331241",
          {
            packageHash: "009c4b1d7aef18ccb2762dc57d703769",
            url: e.getURL(e("111782")),
          },
        ],
        [
          "1149122139459843",
          {
            packageHash: "0deed784c0b80efeb2695b3a487f86c1",
            url: e.getURL(e("111783")),
          },
        ],
        [
          "408756775364427",
          {
            packageHash: "6c0c90e95fd4f768270d764cf66ae030",
            url: e.getURL(e("111787")),
          },
        ],
        [
          "1141909596958600",
          {
            packageHash: "a8df728f06630e328fdc2ee78597af22",
            url: e.getURL(e("111786")),
          },
        ],
      ]);
    function u(e) {
      var t = s.get(e.id);
      return t != null && t.packageHash === e.packageHash ? t.url : null;
    }
    var c = new Map();
    function d(e) {
      var t = function () {
        var e = u(n);
        if (e == null || c.has(e)) return 1;
        var t = new Image();
        (c.set(e, t),
          (t.onerror = function () {
            c.delete(e);
          }),
          (t.src = e),
          t.decode().catch(r("WAWebNoop")));
      };
      for (var n of e) t();
    }
    function m(e, t) {
      var n;
      return ((n = s.get(e)) == null ? void 0 : n.url) === t;
    }
    ((l.getBundledBackgroundPreviewUrl = u),
      (l.preloadBundledBackgroundPreviews = d),
      (l.isBundledBackgroundPreviewUrl = m));
  },
  98,
);
