__d(
  "ControlledReferer",
  [
    "invariant",
    "ConstUriUtils",
    "XRefererFrameControllerRouteBuilder",
    "getRequestConstUri",
    "isInternalFBURI",
    "isWorkplaceDotComURI",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e, t, n) {
      var a = n;
      function i() {
        var n = "";
        try {
          n = e.contentWindow.location.pathname;
        } catch (e) {
          return;
        }
        (n !== "/intern/common/referer_frame.php" &&
          n !== "/common/referer_frame.php" &&
          n !== "/common/referer_frame.php/") ||
          t();
      }
      var l = r("XRefererFrameControllerRouteBuilder").buildUri({ cb: 1 }),
        u = l;
      if (
        (r("isInternalFBURI")(r("getRequestConstUri")()) &&
          (u = o("ConstUriUtils").getUri("/intern/common/referer_frame.php")),
        a == null &&
          r("isWorkplaceDotComURI")(r("getRequestConstUri")()) &&
          (a = "workplace"),
        a != null && a !== "")
      ) {
        var c;
        u = (c = u) == null ? void 0 : c.addQueryParam("fb_source", a);
      }
      (u != null || s(0, 67317), (e.onload = i), (e.src = u.toString()));
    }
    function u(t, n, r) {
      e(
        t,
        function () {
          t.contentWindow.document.body.innerHTML = n;
        },
        r,
      );
    }
    ((l.shouldUseFacebookReferer = e), (l.useFacebookRefererHtml = u));
  },
  98,
);
