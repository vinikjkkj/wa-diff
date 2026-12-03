__d(
  "WAWebContactsAndGroupsRequestPacers",
  ["WAWebGroupAdminRequestPacer"],
  function (t, n, r, o, a, i, l) {
    var e = 20,
      s = 6e3,
      u = 41,
      c = 1e4,
      d = 40,
      m = 6e4,
      p = o("WAWebGroupAdminRequestPacer").createRequestPacer(e, s),
      _ = o("WAWebGroupAdminRequestPacer").createRequestPacer(u, c),
      f = o("WAWebGroupAdminRequestPacer").createRequestPacer(d, m);
    ((l.LEAVES_PER_WINDOW = e),
      (l.BLOCKS_PER_WINDOW = u),
      (l.DELETES_PER_WINDOW = d),
      (l.leaveGroupPacer = p),
      (l.blockContactPacer = _),
      (l.deleteContactPacer = f));
  },
  98,
);
