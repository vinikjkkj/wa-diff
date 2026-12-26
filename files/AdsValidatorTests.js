__d(
  "AdsValidatorTests",
  [
    "AdmanagerAccountStatuses",
    "ClientIDs",
    "DirectDebitCredentialStatus",
    "getObjectValues",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "CONFIRMED",
      s = "PENDING",
      u = /^-?\d+$/,
      c = /^[1-9]\d*$/,
      d = Date.parse("Jan 1, 1970"),
      m = Date.parse("March 21, 2100"),
      p = 143,
      _ = new RegExp("[^@]+@[^@]+$"),
      f = r("getObjectValues")(r("DirectDebitCredentialStatus")),
      g = r("getObjectValues")(r("AdmanagerAccountStatuses"));
    function h(e) {
      return { isValid: !!e, text: "must have non-zero length" };
    }
    function y(e) {
      return {
        isValid: typeof e == "boolean",
        text: "must represent a boolean value",
      };
    }
    function C(e) {
      return {
        isValid: e instanceof Array,
        text: "must represent a array value",
      };
    }
    function b(e) {
      return {
        isValid: e instanceof Object,
        text: "must represent a object value",
      };
    }
    function v(e, t) {
      return {
        isValid: t.length === e,
        text: "string should be exactly " + e + " characters",
      };
    }
    function S(e, t) {
      return {
        isValid: t.length >= e,
        text: "must be at least " + e + " characters",
      };
    }
    function R(e, t) {
      return {
        isValid: t.length <= e,
        text: "must be at most " + e + " characters",
      };
    }
    function L(e, t) {
      return {
        isValid: e.test(t),
        text: "must not contain invalid characters",
      };
    }
    function E(e) {
      var t = parseFloat(e);
      return {
        isValid: !isNaN(t) && t === Number(e),
        text: "must represent a floating point number",
      };
    }
    function k(e) {
      var t = L(u, e);
      return ((t.text = "must represent an integer"), t);
    }
    function I(e) {
      return {
        isValid: e % 1 === 0 && e >= 0,
        text: "must be a positive integer or zero",
      };
    }
    function T(e) {
      return {
        isValid: e % 1 === 0 && e > 0,
        text: "must be a positive integer",
      };
    }
    function D(e) {
      return {
        isValid: e > d && e < m,
        text: "must be in the valid timestamp range,",
      };
    }
    function x(e) {
      return {
        isValid: {}.toString.call(e) === "[object Date]",
        text: "must be a valid date",
      };
    }
    function $(e, t) {
      var n = t && t.endTime;
      return {
        isValid: D(e).isValid && typeof n == "number" && e <= n,
        text: "need valid end time and start time cannot be later than end time",
      };
    }
    function P(e, t) {
      var n = t.startTime;
      return {
        isValid: D(e).isValid && typeof n == "number" && n <= e,
        text: "need valid start time and end time cannot be earlier than start time",
      };
    }
    function N(e) {
      return { isValid: c.test(e), text: "must be a valid FBID" };
    }
    function M(e) {
      return { isValid: e >= 0 && e <= p, text: "must be a valid timezone id" };
    }
    function w(e, t) {
      return {
        isValid: !e.validateProperties(t),
        text: "must be a valid object",
      };
    }
    function A(e, t) {
      return {
        isValid: e.every(function (e) {
          return Object.prototype.hasOwnProperty.call(t, e);
        }),
        text: "object must contain all given props",
      };
    }
    function F(e) {
      return {
        isValid: N(e).isValid || !!o("ClientIDs").isExistingClientID(e),
        text: "must be a valid FBID or ClientID",
      };
    }
    function O(e, t) {
      for (var n = !0, r = "", o = 0; o < t.length; o++) {
        var a = t[o],
          i = e(a).text;
        if (
          ((r = "each item " + typeof i == "string" ? i : ""), !e(a).isValid)
        ) {
          n = !1;
          break;
        }
      }
      return { isValid: n, text: r };
    }
    function B(t) {
      return {
        isValid: t === e || t === s,
        text: "must be a CONFIRMED or PENDING status",
      };
    }
    function W(e) {
      return {
        isValid: g.indexOf(e) >= 0,
        text: "must be a valid ad account status",
      };
    }
    function q(e) {
      return {
        isValid: f.indexOf(e) >= 0,
        text: "must be a valid direct debit credential status",
      };
    }
    function U(e, t) {
      return {
        isValid: e.indexOf(t) >= 0,
        text: "must be one of values in array",
      };
    }
    function V(e) {
      var t = !1;
      return (
        e.match(_) && (t = !0),
        { isValid: t, text: "must be a valid email address" }
      );
    }
    ((l.isLengthyString = h),
      (l.isBoolean = y),
      (l.isValidArray = C),
      (l.isValidJson = b),
      (l.isExactLengthString = v),
      (l.isMinLengthString = S),
      (l.isMaxLengthString = R),
      (l.isAllValidCharacters = L),
      (l.isFloatString = E),
      (l.isIntegerString = k),
      (l.isPositiveOrZeroInteger = I),
      (l.isPositiveInteger = T),
      (l.isUnixTimestamp = D),
      (l.isDate = x),
      (l.isValidStartTime = $),
      (l.isValidEndTime = P),
      (l.isFBIDString = N),
      (l.isValidTimeZoneID = M),
      (l.isValidObject = w),
      (l.hasProperties = A),
      (l.isFBIDOrClientIDString = F),
      (l.isValidCollection = O),
      (l.isValidAssetStatus = B),
      (l.isValidAccountStatus = W),
      (l.isValidDirectDebitStatus = q),
      (l.isInArray = U),
      (l.isValidEmail = V));
  },
  98,
);
