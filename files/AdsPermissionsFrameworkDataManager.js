__d(
  "AdsPermissionsFrameworkDataManager",
  [
    "AsyncTypedRequest",
    "Promise",
    "XAdPermissionNotificationLastDeliveryDateControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      return new (e || (e = n("Promise")))(function (e, n) {
        var o = r(
          "XAdPermissionNotificationLastDeliveryDateControllerRouteBuilder",
        )
          .buildUri(t)
          .toString();
        return new (r("AsyncTypedRequest"))(o)
          .setPayloadHandler(function (t) {
            e(t);
          })
          .setErrorHandler(function (e) {
            n(e);
          })
          .send();
      });
    }
    l.fetchPermissionStatus = s;
  },
  98,
);
