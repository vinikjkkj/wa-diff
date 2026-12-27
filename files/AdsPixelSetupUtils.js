__d(
  "AdsPixelSetupUtils",
  ["fbt", "ix", "AdsPixelEventCodeConstants"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e() {
      return [
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("411295"),
          iconUnselected: u("385932"),
          id: "Automotive",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("379773"),
          iconUnselected: u("379776"),
          id: "Ecommerce",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("412525"),
          iconUnselected: u("412528"),
          id: "Education",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("562485"),
          iconUnselected: u("562488"),
          id: "Entertainment",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("558612"),
          iconUnselected: u("558615"),
          id: "FinancialService",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("562527"),
          iconUnselected: u("562528"),
          id: "ProfessionalService",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("481925"),
          iconUnselected: u("481929"),
          id: "RealEstate",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("394762"),
          iconUnselected: u("406150"),
          id: "Technology",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("513024"),
          iconUnselected: u("360676"),
          id: "Travel",
        },
        {
          friendlyName: s._(/*BTDS*/ ""),
          iconSelected: u("398021"),
          iconUnselected: u("398024"),
          id: "All",
        },
      ];
    }
    function c(e) {
      var t = [];
      switch (e) {
        case "Automotive":
          t = [
            "ViewContent",
            "CompleteRegistration",
            "AddToWishlist",
            "Contact",
            "CustomizeProduct",
            "FindLocation",
            "Lead",
            "Schedule",
            "Search",
            "SubmitApplication",
          ];
          break;
        case "Ecommerce":
          t = [
            "ViewContent",
            "Search",
            "AddToWishlist",
            "AddToCart",
            "InitiateCheckout",
            "AddPaymentInfo",
            "Purchase",
            "Subscribe",
            "StartTrial",
            "CompleteRegistration",
            "Contact",
            "FindLocation",
            "Schedule",
          ];
          break;
        case "Education":
          t = [
            "ViewContent",
            "CompleteRegistration",
            "InitiateCheckout",
            "AddPaymentInfo",
            "Purchase",
            "CustomizeProduct",
            "Search",
            "Contact",
            "Lead",
            "StartTrial",
            "SubmitApplication",
            "FindLocation",
          ];
          break;
        case "Entertainment":
          t = [
            "ViewContent",
            "Search",
            "CompleteRegistration",
            "InitiateCheckout",
            "AddPaymentInfo",
            "Purchase",
            "Subscribe",
            "StartTrial",
            "AddToCart",
            "Contact",
            "FindLocation",
          ];
          break;
        case "FinancialService":
          t = [
            "ViewContent",
            "CompleteRegistration",
            "CustomizeProduct",
            "Search",
            "Contact",
            "Lead",
            "Schedule",
            "SubmitApplication",
            "FindLocation",
          ];
          break;
        case "RealEstate":
          t = [
            "ViewContent",
            "CompleteRegistration",
            "Search",
            "Contact",
            "Lead",
            "Schedule",
            "SubmitApplication",
          ];
          break;
        case "Technology":
          t = [
            "ViewContent",
            "Search",
            "InitiateCheckout",
            "CompleteRegistration",
            "AddPaymentInfo",
            "Purchase",
            "CustomizeProduct",
            "Contact",
            "Lead",
            "Schedule",
            "StartTrial",
            "Subscribe",
          ];
          break;
        case "ProfessionalService":
          t = [
            "ViewContent",
            "CompleteRegistration",
            "AddPaymentInfo",
            "CustomizeProduct",
            "InitiateCheckout",
            "Search",
            "Contact",
            "Lead",
            "Schedule",
            "StartTrial",
            "SubmitApplication",
            "FindLocation",
            "Purchase",
          ];
          break;
        case "Travel":
          t = [
            "ViewContent",
            "Search",
            "InitiateCheckout",
            "CompleteRegistration",
            "AddPaymentInfo",
            "Purchase",
            "Contact",
            "CustomizeProduct",
            "Lead",
          ];
          break;
        default:
          t = [
            "AddPaymentInfo",
            "AddToCart",
            "AddToWishlist",
            "CompleteRegistration",
            "Contact",
            "CustomizeProduct",
            "Donate",
            "FindLocation",
            "InitiateCheckout",
            "Lead",
            "Purchase",
            "Schedule",
            "Search",
            "SubmitApplication",
            "Subscribe",
            "StartTrial",
            "ViewContent",
          ];
          break;
      }
      return t;
    }
    function d(e) {
      var t = c(e);
      return c("All").filter(function (e) {
        return !t.includes(e);
      });
    }
    function m() {
      var e,
        t = (e = o("AdsPixelEventCodeConstants")).EVENTS.findIndex(
          function (e) {
            return e.paramName === "ViewContent";
          },
        );
      return (
        (e.EVENTS[t].description = e.STANDARD_EVENTS_VIEW_CONTENT_DESCRIPTION),
        e.EVENTS.concat(e.NEW_EVENTS).reduce(function (e, t) {
          return ((e[t.paramName] = t), e);
        }, {})
      );
    }
    ((l.getEventCategories = e),
      (l.getStandardEventListByCategory = c),
      (l.getOtherStandardEventListByCategory = d),
      (l.getEventSetupDetails = m));
  },
  226,
);
