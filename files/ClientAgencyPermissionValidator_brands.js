__d(
  "ClientAgencyPermissionValidator.brands",
  [
    "AdsValidator",
    "AdsValidatorTests",
    "AdsValidatorTransforms",
    "ValidatorTests.brands",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new (r("AdsValidator"))({
        id: {
          isNullable: !1,
          validators: (e = o("AdsValidatorTests")).isFBIDString,
          transforms: o("AdsValidatorTransforms").toString,
        },
        accessRequestedTime: { isNullable: !1, validators: e.isLengthyString },
        accessStatus: {
          isNullable: !1,
          validators: o("ValidatorTests.brands").isValidAccessStatus,
        },
        accessUpdatedTime: { isNullable: !1, validators: e.isLengthyString },
        permittedTasks: { isNullable: !1, validators: e.isValidArray },
      }),
      u = s;
    l.default = u;
  },
  98,
);
