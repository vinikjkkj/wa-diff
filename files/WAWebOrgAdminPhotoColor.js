__d(
  "WAWebOrgAdminPhotoColor",
  [
    "WAJids",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "green",
      s = "skyBlue",
      u = [
        "pink",
        "skyBlue",
        "yellow",
        "purple",
        "teal",
        "orange",
        "cobalt",
        "brown",
        "red",
        "green",
      ];
    function c(t) {
      var n = o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(t);
      return r("WAWebWid").isGroup(n) ? p(n) : e;
    }
    function d(e) {
      return e == null ? s : p(e + "@lid");
    }
    function m(e) {
      return p(o("WAJids").toNewsletterJid(e));
    }
    function p(t) {
      return r("WAWebWid").isWid(t)
        ? u[Number(o("WAWebWidFactory").createWid(t).user.slice(-1))]
        : e;
    }
    ((l.getOrgAdminGroupPhotoColor = c),
      (l.getOrgAdminPersonPhotoColor = d),
      (l.getOrgAdminChannelPhotoColor = m));
  },
  98,
);
