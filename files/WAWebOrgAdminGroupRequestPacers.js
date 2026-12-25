__d(
  "WAWebOrgAdminGroupRequestPacers",
  ["WAWebGroupAdminRequestPacer"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1,
      u = 3e3,
      c = 5,
      d = 5e3,
      m = 1,
      p = 3e3,
      _ = 15,
      f = 1e4,
      g = (e = o("WAWebGroupAdminRequestPacer")).createRequestPacer(s, u),
      h = e.createRequestPacer(c, d),
      y = e.createRequestPacer(m, p),
      C = e.createRequestPacer(_, f);
    ((l.addPeoplePacer = g),
      (l.changeAdminPacer = h),
      (l.createGroupPacer = y),
      (l.setPhotoPacer = C));
  },
  98,
);
