__d(
  "adsUEditorDevicePlatformsSelector",
  ["adsCreateSelector", "adsUEditorAdObjectsForSelectedAdgroupsSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsUEditorAdObjectsForSelectedAdgroupsSelector")],
        function (t) {
          var e = t.map(function (e) {
            return e.campaign.targeting.device_platforms;
          });
          return e.length !== 1 || e[0] == null ? null : e[0].toArray();
        },
        { name: i.id + ".adsUEditorDevicePlatformsSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
