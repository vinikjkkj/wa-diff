__d(
  "SalesforceAppExchangeInstallURL",
  ["justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e =
        "https://appexchange.salesforce.com/appxListingDetail?listingId=c5417a99-6ce3-49c3-b3e4-100b0eec23f5",
      s =
        "https://login.salesforce.com/packaging/installPackage.apexp?p0=04tPe000000uST3IAM";
    function u() {
      return r("justknobx")._("7747") ? s : e;
    }
    l.getSalesforceAppExchangeInstallURL = u;
  },
  98,
);
