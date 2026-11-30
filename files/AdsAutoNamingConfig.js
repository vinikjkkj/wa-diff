__d(
  "AdsAutoNamingConfig",
  ["fbt", "invariant", "AdsAutoNamingTemplate"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = Object.freeze({
        ADGROUP_ID: "adgroupid",
        ADGROUP_NAME: "name",
        ADGROUP_UPDATED_TIME: "adgroupupdatedtime",
        AGE: "age",
        BID_TYPE: "bidtype",
        CALL_TO_ACTION: "calltoaction",
        CAMPAIGN_ID: "campaignid",
        CAMPAIGN_NAME: "campaignname",
        CAMPAIGN_GROUP_ID: "campaigngroupid",
        CAMPAIGN_GROUP_NAME: "campaigngroupname",
        CAMPAIGN_UPDATED_TIME: "campaignupdatedtime",
        CITY: "city",
        CUSTOM_AUDIENCE_EXCLUDED: "customaudienceexcluded",
        CUSTOM_AUDIENCE_INCLUDED: "customaudienceincluded",
        DISPLAY_SEQUENCE: "displaysequence",
        COUNTRY: "country",
        GENDER: "gender",
        HEADLINE: "headline",
        IMAGE_HASH: "imagehash",
        INSTAGRAM_ACCOUNT_ID: "instagramaccountid",
        INTERESTS: "interests",
        MOBILE_DEVICE: "mobiledevice",
        OBJECTIVE: "objective",
        OPERATING_SYSTEM: "operatingsystem",
        PAGE_ID: "pageid",
        ZIPCODE: "zipcode",
      }),
      c = {
        ADGROUP: "ADGROUP",
        CAMPAIGN: "CAMPAIGN",
        CAMPAIGN_GROUP: "CAMPAIGN_GROUP",
        CUSTOM_TEXT: "CUSTOM_TEXT",
      },
      d = {
        ADGROUP: s._(/*BTDS*/ ""),
        CAMPAIGN: s._(/*BTDS*/ ""),
        CAMPAIGN_GROUP: s._(/*BTDS*/ ""),
        CUSTOM_TEXT: s._(/*BTDS*/ ""),
      };
    function m() {
      return new (r("AdsAutoNamingTemplate"))({
        fields: [],
        fieldSeparator: "_",
        listSeparator: ",",
      });
    }
    function p(e) {
      return (c[e] || u(0, 3061), d[e]);
    }
    ((l.AUTO_NAMING_FIELD_NAMES = e),
      (l.CATEGORIES = c),
      (l.getDefaultTemplate = m),
      (l.getCategoryLabel = p));
  },
  226,
);
