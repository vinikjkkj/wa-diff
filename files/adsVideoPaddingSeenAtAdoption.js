__d(
  "adsVideoPaddingSeenAtAdoption",
  ["WebStorage"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "ads_pac_video_padding_seen_at_adoption:";
    function u(e) {
      return s + String(e);
    }
    function c(t, n) {
      var o = (e || (e = r("WebStorage"))).getLocalStorage();
      if (o != null)
        for (var a of t) n ? o.setItem(u(a), "1") : o.removeItem(u(a));
    }
    function d(t) {
      var n;
      return (
        ((n = (e || (e = r("WebStorage"))).getLocalStorageForRead()) == null
          ? void 0
          : n.getItem(u(t))) === "1"
      );
    }
    ((l.recordVideoPaddingSeenAtAdoption = c),
      (l.wasVideoPaddingSeenAtAdoption = d));
  },
  98,
);
