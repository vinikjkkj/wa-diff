__d(
  "WhatsAppBusinessProfileNameUtils",
  ["fbt", "$InternalEnum", "BusinessProfileNameLanguageTerms", "EmojiRenderer"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = n("$InternalEnum").Mirrored([
        "ALL_CAPS",
        "EMOJIS",
        "PUNCTUATIONS",
        "SPECIAL_CHARACTERS",
        "MIN_LENGTH",
        "URL_FORMAT",
        "OFFICIAL",
        "VERIFIED",
        "META_APPS",
      ]),
      c = /^[A-Z]+$/,
      d = /[.,\/#@\+!$%\^&\*;:{}=`~]/,
      m = /(\u2122|\u00AE|\u00A9|&trade;|&reg;|&copy;|&#8482;|&#174;|&#169;)/,
      p = /\b\w+\.\w{2,4}(\.\w{1,3})?\b/,
      _ = (e = o("BusinessProfileNameLanguageTerms")).createTermsRegex(
        e.OFFICIAL_TERMS,
      ),
      f = e.createTermsRegex(e.VERIFIED_TERMS),
      g = /\b(FB|WA|IG|IGM|META|MESSENGER|INSTA|FACEBOOK|WHATSAPP)\b/i,
      h = 3,
      y = function (t) {
        return o("EmojiRenderer")
          .render(t, function (e) {
            return "";
          })
          .join("");
      },
      C = function (t) {
        return t.replace(/\W/g, "");
      },
      b = function (t) {
        var e = [];
        return (
          c.test(C(t.trim())) && e.push(u.ALL_CAPS),
          y(t).localeCompare(t) !== 0 && e.push(u.EMOJIS),
          d.test(t) && e.push(u.PUNCTUATIONS),
          m.test(t) && e.push(u.SPECIAL_CHARACTERS),
          t.trim().length < h && e.push(u.MIN_LENGTH),
          p.test(t) && e.push(u.URL_FORMAT),
          _.test(t) && e.push(u.OFFICIAL),
          f.test(t) && e.push(u.VERIFIED),
          g.test(t) && e.push(u.META_APPS),
          e
        );
      },
      v = function (t) {
        switch (t) {
          case u.ALL_CAPS:
            return s._(/*BTDS*/ "");
          case u.EMOJIS:
          case u.PUNCTUATIONS:
          case u.SPECIAL_CHARACTERS:
            return s._(/*BTDS*/ "");
          case u.MIN_LENGTH:
            return s._(/*BTDS*/ "");
          case u.URL_FORMAT:
            return s._(/*BTDS*/ "");
          case u.OFFICIAL:
          case u.VERIFIED:
            return s._(/*BTDS*/ "");
          case u.META_APPS:
            return s._(/*BTDS*/ "");
        }
      };
    ((l.BusinessProfileNameViolationCode = u),
      (l.getBusinessProfileNameViolations = b),
      (l.getBusinessProfileNameViolationFbt = v));
  },
  226,
);
