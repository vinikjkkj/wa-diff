__d(
  "WhatsAppBusinessTemplatePhoneUtils",
  [
    "BizMsgPlatformPhoneUtils",
    "PhoneCodes",
    "SearchableEntry",
    "WhatsAppPhoneNumberBannedCountries",
    "isEmpty",
    "isStringNotNullAndNotWhitespaceOnly",
    "objectKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (n) {
        var t = o("PhoneCodes").PhoneCodes.US.phone_code,
          a = "US",
          i = {
            countryCallingCode: t,
            countryCode: a,
            nationalNumber: "",
            number: "",
          };
        if (!r("isStringNotNullAndNotWhitespaceOnly")(n)) return i;
        try {
          var l = o("BizMsgPlatformPhoneUtils").parsePhone(n);
          return {
            countryCallingCode: (e || (e = r("isEmpty")))(l.countryCallingCode)
              ? t
              : l.countryCallingCode,
            countryCode: r("isStringNotNullAndNotWhitespaceOnly")(l.countryCode)
              ? l.countryCode
              : a,
            nationalNumber: l.nationalNumber,
            number: l.number,
          };
        } catch (e) {
          return i;
        }
      },
      u = r("objectKeys")(o("PhoneCodes").PhoneCodes)
        .filter(function (e) {
          return !Object.prototype.hasOwnProperty.call(
            r("WhatsAppPhoneNumberBannedCountries"),
            e,
          );
        })
        .map(function (e) {
          var t = o("PhoneCodes").PhoneCodes[e],
            n = t.phone_code,
            a = t.country_name;
          return new (r("SearchableEntry"))({
            auxiliaryData: n,
            keywordString: e + " +" + n + " " + a,
            subtitle: a,
            title: e + " +" + n,
            uniqueID: e,
          });
        });
    ((l.parseAndProcessPhone = s), (l.SearchableEntries = u));
  },
  98,
);
