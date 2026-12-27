__d(
  "PlatformBusinessOauthDialogWhatsAppUtils",
  [
    "errorCode",
    "AdsTimezone",
    "PhoneCodes",
    "PlatformBusinessOauthDialogWhatsAppFbts",
    "Timezone",
    "WhatsAppVertical",
    "getByPath",
    "isEmail",
    "isEmpty",
    "isInternationalPhoneNumber",
    "isStringNotNullAndNotWhitespaceOnly",
    "isValidHttpURL",
    "libphonenumber",
    "memoizeWithArgs",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e;
    function u(t) {
      var n = t != null ? t : "",
        a = n.replace(/[\-\s]+/g, "").replace(/^\+?0{0,2}/, ""),
        i = r("libphonenumber").parse("+" + a);
      if (!(e || (e = r("isEmpty")))(i) && i.country === "US") {
        var l = r("libphonenumber").format(i, "National"),
          s = o("PhoneCodes").PhoneCodes[i.country].phone_code;
        if (l) return s != null ? "+" + s + " " + l.replace(/^0+/, "") : l;
      } else if (r("isInternationalPhoneNumber")(a)) {
        var u = r("libphonenumber").parse("+" + a),
          c = r("libphonenumber").format(u, "International");
        if (c) return c;
      }
      return n;
    }
    var c = r("memoizeWithArgs")(
        function (e) {
          var t = /[\-+]{1}\d{2}:\d{2}$/,
            n = e == null ? void 0 : e.trim().match(t);
          if (n == null || n.length === 0) return null;
          var r = o("AdsTimezone")
            .sortedTimezones.sort(function (e, t) {
              return e.id - t.id;
            })
            .find(function (e) {
              var t = e.offset;
              return t === n[0];
            });
          return r == null ? void 0 : r.id;
        },
        function (e) {
          return e;
        },
      ),
      d = r("memoizeWithArgs")(
        function (e) {
          var t,
            n = ["setup", "business"],
            a = ["setup", "phone"],
            i = r("getByPath")(e, n.concat(["name"])),
            l = r("getByPath")(e, n.concat(["phone", "code"])),
            s = r("getByPath")(e, a.concat(["category"]), void 0),
            u =
              s != null &&
              Object.prototype.hasOwnProperty.call(r("WhatsAppVertical"), s)
                ? r("WhatsAppVertical")[s]
                : void 0,
            d = r("getByPath")(e, n.concat(["website"])),
            m = r("isValidHttpURL")(
              (t = d == null ? void 0 : d.trim()) != null ? t : "",
            )
              ? d
              : void 0,
            p = r("getByPath")(e, n.concat(["email"])),
            _ = r("isEmail")(p == null ? void 0 : p.trim()) ? p : void 0,
            f =
              l != null && !isNaN(l) && isFinite(l) ? parseInt(l, 10) : void 0,
            g = r("getByPath")(e, n.concat(["phone", "number"])),
            h =
              f != null && r("isInternationalPhoneNumber")("" + f + g)
                ? String(g).replace(/\D/g, "")
                : void 0,
            y = c(r("getByPath")(e, n.concat(["timezone"]))),
            C = r("getByPath")(e, n.concat(["address", "streetAddress1"])),
            b = r("getByPath")(e, n.concat(["address", "streetAddress2"])),
            v = r("getByPath")(e, n.concat(["address", "city"])),
            S = r("getByPath")(e, n.concat(["address", "state"])),
            R = r("getByPath")(e, n.concat(["address", "zipPostal"])),
            L = r("getByPath")(e, n.concat(["address", "country"])),
            E = /^[A-Z]{2}$/i.test(L) ? L.toUpperCase() : void 0,
            k = r("getByPath")(e, a.concat(["displayName"])),
            I = r("getByPath")(e, a.concat(["description"]));
          return {
            businessSetup: {
              name: r("isStringNotNullAndNotWhitespaceOnly")(i)
                ? i.trim()
                : void 0,
              email: r("isStringNotNullAndNotWhitespaceOnly")(_)
                ? _.trim()
                : void 0,
              phone: r("isStringNotNullAndNotWhitespaceOnly")(h)
                ? h.trim()
                : void 0,
              phoneCountryCode: f,
              website: r("isStringNotNullAndNotWhitespaceOnly")(m)
                ? m.trim()
                : void 0,
              timezoneID: y != null ? y : o("Timezone").PST8PDT,
              address: {
                streetAddress1: r("isStringNotNullAndNotWhitespaceOnly")(C)
                  ? C.trim()
                  : void 0,
                streetAddress2: r("isStringNotNullAndNotWhitespaceOnly")(b)
                  ? b.trim()
                  : void 0,
                city: r("isStringNotNullAndNotWhitespaceOnly")(v)
                  ? v.trim()
                  : void 0,
                state: r("isStringNotNullAndNotWhitespaceOnly")(S)
                  ? S.trim()
                  : void 0,
                zipPostal: r("isStringNotNullAndNotWhitespaceOnly")(R)
                  ? R.trim()
                  : void 0,
                country: E,
              },
            },
            phoneSetup: {
              displayName: r("isStringNotNullAndNotWhitespaceOnly")(k)
                ? k.trim()
                : void 0,
              category: u,
              description: r("isStringNotNullAndNotWhitespaceOnly")(I)
                ? I.trim()
                : void 0,
            },
            hasPrefillData:
              r("isStringNotNullAndNotWhitespaceOnly")(i) ||
              r("isStringNotNullAndNotWhitespaceOnly")(_) ||
              r("isStringNotNullAndNotWhitespaceOnly")(h) ||
              r("isStringNotNullAndNotWhitespaceOnly")(m) ||
              y != null ||
              r("isStringNotNullAndNotWhitespaceOnly")(C) ||
              r("isStringNotNullAndNotWhitespaceOnly")(b) ||
              r("isStringNotNullAndNotWhitespaceOnly")(v) ||
              r("isStringNotNullAndNotWhitespaceOnly")(S) ||
              r("isStringNotNullAndNotWhitespaceOnly")(R) ||
              E != null ||
              r("isStringNotNullAndNotWhitespaceOnly")(k) ||
              u != null ||
              r("isStringNotNullAndNotWhitespaceOnly")(I),
          };
        },
        function (e) {
          return String(JSON.stringify(e));
        },
      ),
      m = function (t) {
        try {
          return JSON.parse(t);
        } catch (e) {
          return t;
        }
      },
      p = new Set([2494070, 2655003]),
      _ = function (t) {
        return p.has(t);
      },
      f = function (t) {
        return t === 1 || t === 0;
      },
      g = function (t) {
        switch (t) {
          case 3:
            return o("PlatformBusinessOauthDialogWhatsAppFbts")
              .WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_STEP_1_100k_LABEL;
          case 2:
            return o(
              "PlatformBusinessOauthDialogWhatsAppFbts",
            ).getWhatsAppSignUpFinishedStepContentStep1KLabel();
          default:
            return o("PlatformBusinessOauthDialogWhatsAppFbts")
              .WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_STEP_1_250_LABEL;
        }
      },
      h = function (t) {
        switch (t) {
          case 2:
            return o(
              "PlatformBusinessOauthDialogWhatsAppFbts",
            ).getWhatsAppLimitContainerMidTrustMessagingLimitDescription();
          case 3:
            return o(
              "PlatformBusinessOauthDialogWhatsAppFbts",
            ).getWhatsAppLimitContainerHighTrustMessagingLimitDescription();
          default:
            return o(
              "PlatformBusinessOauthDialogWhatsAppFbts",
            ).getWhatsAppLimitContainerLowTrustMessagingLimitDescription();
        }
      };
    ((l.formatPhoneNumber = u),
      (l.getIdFromUtcTimezone = c),
      (l.getFormPrefillData = d),
      (l.getErrorBlob = m),
      (l.isWhatsAppSanctionsScreeningErrorCode = _),
      (l.isLowTrustTierBusiness = f),
      (l.getSignupFinishedViewStep1Label = g),
      (l.getPhoneMessagingLimitFBT = h));
  },
  98,
);
