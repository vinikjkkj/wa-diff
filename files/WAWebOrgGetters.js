__d(
  "WAWebOrgGetters",
  ["WAWebGetters", "WAWebGettersCaches"],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebGetters").createGetterFactories({
        createCache: o("WAWebGettersCaches").createOrgCache,
      }),
      s = e.clearCacheFor,
      u = e.field,
      c = s,
      d = u("name"),
      m = u("iconThumbUrl"),
      p = u("coverPhotoUrl"),
      _ = u("memberCount"),
      f = u("memberTagOptions"),
      g = u("isMemberDirectoryEnabled"),
      h = u("viewerRole");
    ((l.clearOrgGetterCacheFor = c),
      (l.getOrgName = d),
      (l.getOrgIconThumbUrl = m),
      (l.getOrgCoverPhotoUrl = p),
      (l.getOrgMemberCount = _),
      (l.getOrgMemberTagOptions = f),
      (l.getOrgIsMemberDirectoryEnabled = g),
      (l.getOrgViewerRole = h));
  },
  98,
);
