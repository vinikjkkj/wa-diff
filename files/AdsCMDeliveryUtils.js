__d(
  "AdsCMDeliveryUtils",
  ["fbt", "AdsCMFilterValues", "AdsObjectTypes", "err"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      switch (t) {
        case r("AdsObjectTypes").ACCOUNT:
          switch (e) {
            case "active":
            case "limited":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_COMPLETED:
              return s._(/*BTDS*/ "");
            case "inactive":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_NOT_DELIVERING:
              return s._(/*BTDS*/ "");
            case "scheduled":
              return s._(/*BTDS*/ "");
            case "pending_review":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_REJECTED:
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_DELETED:
            case "archived_in_draft":
              return s._(/*BTDS*/ "");
            case "not_published":
              return s._(/*BTDS*/ "");
          }
          break;
        case r("AdsObjectTypes").CAMPAIGN_GROUP:
          switch (e) {
            case "limited":
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_ACTIVE:
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_COMPLETED:
              return s._(/*BTDS*/ "");
            case "inactive":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_NOT_DELIVERING:
              return s._(/*BTDS*/ "");
            case "scheduled":
              return s._(/*BTDS*/ "");
            case "pending_review":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_REJECTED:
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_DELETED:
            case "archived_in_draft":
              return s._(/*BTDS*/ "");
            case "not_published":
              return s._(/*BTDS*/ "");
          }
          break;
        case r("AdsObjectTypes").CAMPAIGN:
          switch (e) {
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_ACTIVE:
            case "limited":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_COMPLETED:
              return s._(/*BTDS*/ "");
            case "inactive":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_NOT_DELIVERING:
              return s._(/*BTDS*/ "");
            case "scheduled":
              return s._(/*BTDS*/ "");
            case "pending_review":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_REJECTED:
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_DELETED:
            case "archived_in_draft":
              return s._(/*BTDS*/ "");
            case "not_published":
              return s._(/*BTDS*/ "");
          }
          break;
        case r("AdsObjectTypes").ADGROUP:
          switch (e) {
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_ACTIVE:
            case "limited":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_COMPLETED:
              return s._(/*BTDS*/ "");
            case "inactive":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_NOT_DELIVERING:
              return s._(/*BTDS*/ "");
            case "scheduled":
              return s._(/*BTDS*/ "");
            case "pending_review":
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_REJECTED:
              return s._(/*BTDS*/ "");
            case o("AdsCMFilterValues").AdsCMFilterValues.STATUS_DELETED:
            case "archived_in_draft":
              return s._(/*BTDS*/ "");
            case "not_published":
              return s._(/*BTDS*/ "");
          }
          break;
        default:
          throw r("err")("Invalid object type %s", t);
      }
      throw r("err")("Invalid delivery status for filtering %s", e);
    }
    l.getStatusTextForFilter = e;
  },
  226,
);
