__d(
  "WAWebHatchWorkspaceFileName",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = e.replace(/\/+$/, ""),
        n = t.slice(t.lastIndexOf("/") + 1);
      return n === "" ? e : n;
    }
    i.hatchWorkspaceFileName = e;
  },
  66,
);
