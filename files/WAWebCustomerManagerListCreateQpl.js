__d(
  "WAWebCustomerManagerListCreateQpl",
  ["WAWebCustomerManagerQplAttempt", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e = 6e4;
    function s(t) {
      var n = o(
        "WAWebCustomerManagerQplAttempt",
      ).startCustomerManagerQplAttempt(
        r("qpl")._(450237248, "3837"),
        { action: "save", scope: "local_commit" },
        e,
      );
      n != null &&
        t.then(
          function (e) {
            return n.end(e == null ? "failure" : "success");
          },
          function () {
            return n.end("failure");
          },
        );
    }
    l.observeCustomerManagerListCreate = s;
  },
  98,
);
