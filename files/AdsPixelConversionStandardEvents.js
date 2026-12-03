__d(
  "AdsPixelConversionStandardEvents",
  ["fbt", "ImmutableObject"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        ViewContent: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'ViewContent');",
          custom_event_type: "CONTENT_VIEW",
        },
        Search: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'Search');",
          custom_event_type: "SEARCH",
        },
        AddToCart: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'AddToCart');",
          custom_event_type: "ADD_TO_CART",
        },
        AddToWishlist: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'AddToWishlist');",
          custom_event_type: "ADD_TO_WISHLIST",
        },
        InitiateCheckout: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'InitiateCheckout');",
          custom_event_type: "INITIATED_CHECKOUT",
        },
        AddPaymentInfo: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'AddPaymentInfo');",
          custom_event_type: "ADD_PAYMENT_INFO",
        },
        Purchase: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'Purchase', {value: '0.00', currency: 'USD'});",
          custom_event_type: "PURCHASE",
        },
        Lead: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'Lead');",
          custom_event_type: "LEAD",
        },
        CompleteRegistration: {
          name: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          code: "fbq('track', 'CompleteRegistration');",
          custom_event_type: "COMPLETE_REGISTRATION",
        },
      },
      u = new (r("ImmutableObject"))(e),
      c = u;
    l.default = c;
  },
  226,
);
