__d(
  "BrandValidator.brands",
  ["AdsValidator", "AdsValidatorTests", "AdsValidatorTransforms"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new (r("AdsValidator"))({
        id: {
          validators: (e = o("AdsValidatorTests")).isFBIDString,
          transforms: o("AdsValidatorTransforms").toString,
          isNullable: !1,
        },
        name: {
          validators: e.isLengthyString,
          transforms: o("AdsValidatorTransforms").trim,
          isNullable: !1,
        },
        verticalID: {
          validators: e.isLengthyString,
          transforms: o("AdsValidatorTransforms").trim,
          isNullable: !0,
        },
        timezoneID: { validators: e.isValidTimeZoneID, isNullable: !1 },
        picture: { validators: e.isLengthyString, isNullable: !0 },
        link: { validators: e.isLengthyString, isNullable: !0 },
        primaryPage: {
          validators: e.hasProperties.bind(null, ["name", "picture", "link"]),
          isNullable: !0,
        },
        creationTime: { validators: e.isDate, isNullable: !0 },
        createdBy: {
          validators: e.hasProperties.bind(null, ["name"]),
          isNullable: !0,
        },
        updatedTime: { validators: e.isDate, isNullable: !0 },
        updatedBy: {
          validators: e.hasProperties.bind(null, ["name"]),
          isNullable: !0,
        },
        extendedUpdatedTime: { validators: e.isDate, isNullable: !0 },
        twoFactorType: { validators: e.isLengthyString, isNullable: !0 },
      }),
      u = s;
    l.default = u;
  },
  98,
);
