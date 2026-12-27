__d(
  "unmountConcurrentComponentOnTransition",
  ["Arbiter", "PageEvents"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = r("Arbiter").subscribe(
        r("PageEvents").AJAXPIPE_ONBEFORECLEARCANVAS,
        function (r, o) {
          var a = o.canvasID;
          (a !== "content" && a !== "content_container") ||
            (e.unmount(t), n.unsubscribe());
        },
      );
    }
    l.default = e;
  },
  98,
);
