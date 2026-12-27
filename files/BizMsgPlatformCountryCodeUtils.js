__d(
  "BizMsgPlatformCountryCodeUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 127397,
      l = function (n) {
        var t = n.toUpperCase();
        return String.fromCodePoint(e + t.charCodeAt(0), e + t.charCodeAt(1));
      },
      s = function (t) {
        var e = l(t);
        return (
          "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%22100%22>" +
          e +
          "</text></svg>"
        );
      };
    ((i.getFlagEmojiFromCountryCode = l),
      (i.getFlagEmojiURIFromCountryCode = s));
  },
  66,
);
