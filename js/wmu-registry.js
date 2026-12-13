/**
 * Bear Drive v2.4-pa-statewide — Pennsylvania WMU Registry, Legal Rules Engine & NOAA WMM Declination
 * Authoritative land areas & public-land acreages computed in EPSG:5070 from PASDA:
 *  - PGC BND Wildlife Management Units 2021 & PGC Regions 2020
 *  - PGC State Gamelands 202301, DCNR BOF State Forests 202503, DCNR State Parks 202503, USFS ANF 2026
 * Season matrix reflects 2026-27 PGC approved seasons (always verify current annual PGC Digest).
 */
(function (global) {
  'use strict';

  const PA_DRIVE_LEGAL_RULES = Object.freeze({
    statute: '58 Pa. Code § 141.42',
    maxHunters: 25,
    allowedSpecies: Object.freeze(['bear', 'deer']),
    prohibitedSpecies: Object.freeze(['elk', 'turkey']),
    allowLiveGameAlerts: false,
    orangeRequirementSqIn: 250,
    summary: 'Statewide PA Title 58 § 141.42: Max 25 hunters per Bear or Deer drive; driving Elk or Turkey is unlawful statewide; radios/phones strictly for hunter positions & safety (zero live game alerts).'
  });

  const PA_WMU_REGISTRY = [
  {
    "code": "1A",
    "name": "Mercer / Crawford / Lawrence",
    "pgcRegion": "NW",
    "pgcRegionFull": "Northwest Region",
    "lat": 41.17145,
    "lng": -80.25392,
    "bbox": [
      -80.5193,
      40.6233,
      -79.8311,
      41.7146
    ],
    "landAreaSqMi": 1847.0,
    "publicLandAcres": {
      "stateForest": 258,
      "sgl": 40324,
      "anf": 0,
      "stateParks": 38523,
      "total": 79105
    },
    "bearHarvest": "Low-moderate bear harvest (~20\u201326/yr) \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-1a",
      "url": "./data/packs/wmu-1a.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "1B",
    "name": "Erie / Crawford / Warren W.",
    "pgcRegion": "NW",
    "pgcRegionFull": "Northwest Region",
    "lat": 41.8901,
    "lng": -79.7925,
    "bbox": [
      -80.5193,
      41.3939,
      -79.1365,
      42.2695
    ],
    "landAreaSqMi": 2118.7,
    "publicLandAcres": {
      "stateForest": 121,
      "sgl": 49677,
      "anf": 433,
      "stateParks": 2083,
      "total": 52314
    },
    "bearHarvest": "NW timber & glacial swamp unit \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-1b",
      "url": "./data/packs/wmu-1b.geojson",
      "bundled": false,
      "ring": 1,
      "availableOnServer": true,
      "sizeBytes": 41160,
      "featureCount": 69,
      "updatedAt": "2026-12-13T02:47:17Z",
      "anchorLat": 41.8901,
      "anchorLng": -79.7925
    }
  },
  {
    "code": "2A",
    "name": "Greene / Washington / Fayette W.",
    "pgcRegion": "SW",
    "pgcRegionFull": "Southwest Region",
    "lat": 40.19895,
    "lng": -80.38334,
    "bbox": [
      -80.5191,
      39.7207,
      -79.5541,
      40.6792
    ],
    "landAreaSqMi": 1811.2,
    "publicLandAcres": {
      "stateForest": 0,
      "sgl": 33516,
      "anf": 0,
      "stateParks": 12187,
      "total": 45703
    },
    "bearHarvest": "SW hills & agricultural woodlots \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-2a",
      "url": "./data/packs/wmu-2a.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "2B",
    "name": "Allegheny / Beaver / Pittsburgh",
    "pgcRegion": "SW",
    "pgcRegionFull": "Southwest Region",
    "lat": 40.4704,
    "lng": -79.89828,
    "bbox": [
      -80.3757,
      40.1072,
      -79.5576,
      40.8345
    ],
    "landAreaSqMi": 1362.6,
    "publicLandAcres": {
      "stateForest": 0,
      "sgl": 1277,
      "anf": 0,
      "stateParks": 51,
      "total": 1328
    },
    "bearHarvest": "Special Regs suburban unit \u2022 Extended bear season eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "full",
        "dates2026": "Nov 28\u2013Dec 13, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 13)"
      },
      "archeryBear2026": "Sept 19\u2013Nov 27, 2026",
      "specialRegsArea": true,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-2b",
      "url": "./data/packs/wmu-2b.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "2C",
    "name": "Somerset / Laurel Highlands / Forbes SF",
    "pgcRegion": "SW",
    "pgcRegionFull": "Southwest Region",
    "lat": 40.09835,
    "lng": -79.04309,
    "bbox": [
      -79.9111,
      39.7207,
      -78.4235,
      40.4808
    ],
    "landAreaSqMi": 2928.9,
    "publicLandAcres": {
      "stateForest": 84752,
      "sgl": 108219,
      "anf": 0,
      "stateParks": 52359,
      "total": 245330
    },
    "bearHarvest": "Laurel Ridge oak & laurel flats \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-2c",
      "url": "./data/packs/wmu-2c.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "2D",
    "name": "Indiana / Armstrong / Clarion S.",
    "pgcRegion": "NW",
    "pgcRegionFull": "Northwest Region",
    "lat": 41.096,
    "lng": -79.4536,
    "bbox": [
      -80.0094,
      40.3953,
      -78.7551,
      41.3984
    ],
    "landAreaSqMi": 2487.0,
    "publicLandAcres": {
      "stateForest": 3266,
      "sgl": 39341,
      "anf": 0,
      "stateParks": 12,
      "total": 42619
    },
    "bearHarvest": "Clarion / Mahoning river hills & SGLs \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-2d",
      "url": "./data/packs/wmu-2d.geojson",
      "bundled": false,
      "ring": 1,
      "availableOnServer": true,
      "sizeBytes": 76204,
      "featureCount": 113,
      "updatedAt": "2026-12-13T02:45:06Z",
      "anchorLat": 41.096,
      "anchorLng": -79.4536
    }
  },
  {
    "code": "2E",
    "name": "Clearfield W. / Jefferson / Cambria",
    "pgcRegion": "SW",
    "pgcRegionFull": "Southwest Region",
    "lat": 40.7793,
    "lng": -78.8143,
    "bbox": [
      -79.2195,
      40.4336,
      -78.1687,
      41.1473
    ],
    "landAreaSqMi": 1427.4,
    "publicLandAcres": {
      "stateForest": 16205,
      "sgl": 66356,
      "anf": 0,
      "stateParks": 10059,
      "total": 92620
    },
    "bearHarvest": "Clear Creek SF / SGL 54 mixed oak & benches \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-2e",
      "url": "./data/packs/wmu-2e.geojson",
      "bundled": false,
      "ring": 1,
      "availableOnServer": true,
      "sizeBytes": 47347,
      "featureCount": 81,
      "updatedAt": "2026-12-13T02:43:07Z",
      "anchorLat": 40.7793,
      "anchorLng": -78.8143
    }
  },
  {
    "code": "2F",
    "name": "Queen Creek / East Hickory (Allegheny NF)",
    "pgcRegion": "NW",
    "pgcRegionFull": "Northwest Region",
    "lat": 41.63688,
    "lng": -79.30829,
    "bbox": [
      -79.8258,
      41.1379,
      -78.6189,
      41.9998
    ],
    "landAreaSqMi": 2411.4,
    "publicLandAcres": {
      "stateForest": 14101,
      "sgl": 117906,
      "anf": 740374,
      "stateParks": 21079,
      "total": 893460
    },
    "bearHarvest": "213\u2013258 bears/yr (2022\u201324) \u2022 70% Opening Sat \u2022 No ext. season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": true,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-2f",
      "url": "./data/packs/wmu-2f.geojson",
      "bundled": true,
      "ring": 1,
      "availableOnServer": true,
      "sizeBytes": 183166,
      "featureCount": 110,
      "updatedAt": "2026-12-13T02:41:32Z",
      "anchorLat": 41.63688,
      "anchorLng": -79.30829
    }
  },
  {
    "code": "2G",
    "name": "Sproul SF / Sinnemahoning / Cameron",
    "pgcRegion": "NC",
    "pgcRegionFull": "Northcentral Region",
    "lat": 41.4076,
    "lng": -77.7436,
    "bbox": [
      -78.7076,
      40.9438,
      -77.0408,
      41.8072
    ],
    "landAreaSqMi": 3115.6,
    "publicLandAcres": {
      "stateForest": 996988,
      "sgl": 108481,
      "anf": 0,
      "stateParks": 36841,
      "total": 1142310
    },
    "bearHarvest": "Top PA big-woods bear unit (PGC Sproul study core) \u2022 No ext. season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": true,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-2g",
      "url": "./data/packs/wmu-2g.geojson",
      "bundled": false,
      "ring": 1,
      "availableOnServer": true,
      "sizeBytes": 105785,
      "featureCount": 130,
      "updatedAt": "2026-12-13T02:48:38Z",
      "anchorLat": 41.4076,
      "anchorLng": -77.7436
    }
  },
  {
    "code": "2H",
    "name": "Cameron W. / Clearfield N. / Quehanna Wild",
    "pgcRegion": "NC",
    "pgcRegionFull": "Northcentral Region",
    "lat": 41.4718,
    "lng": -78.3939,
    "bbox": [
      -78.7944,
      41.1298,
      -77.9825,
      41.8292
    ],
    "landAreaSqMi": 998.9,
    "publicLandAcres": {
      "stateForest": 123018,
      "sgl": 78326,
      "anf": 0,
      "stateParks": 6107,
      "total": 207451
    },
    "bearHarvest": "Moshannon & Elk SF plateau (Bear & Deer drives only) \u2022 No ext. season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": true,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-2h",
      "url": "./data/packs/wmu-2h.geojson",
      "bundled": false,
      "ring": 1,
      "availableOnServer": true,
      "sizeBytes": 98986,
      "featureCount": 118,
      "updatedAt": "2026-12-13T02:50:13Z",
      "anchorLat": 41.4718,
      "anchorLng": -78.3939
    }
  },
  {
    "code": "3A",
    "name": "Potter / Tioga / Susquehannock SF",
    "pgcRegion": "NC",
    "pgcRegionFull": "Northcentral Region",
    "lat": 41.85305,
    "lng": -77.74169,
    "bbox": [
      -78.7183,
      41.7049,
      -76.7714,
      42.0025
    ],
    "landAreaSqMi": 1508.7,
    "publicLandAcres": {
      "stateForest": 44257,
      "sgl": 49015,
      "anf": 8121,
      "stateParks": 762,
      "total": 102155
    },
    "bearHarvest": "High-harvest northern tier hardwoods \u2022 9-day ext. bear eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "short",
        "dates2026": "Nov 28\u2013Dec 6, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 6)"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": true,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-3a",
      "url": "./data/packs/wmu-3a.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "3B",
    "name": "Sullivan / Loyalsock SF / Bradford",
    "pgcRegion": "NE",
    "pgcRegionFull": "Northeast Region",
    "lat": 41.50735,
    "lng": -76.42792,
    "bbox": [
      -77.1489,
      41.1998,
      -75.6098,
      41.8098
    ],
    "landAreaSqMi": 2217.5,
    "publicLandAcres": {
      "stateForest": 145134,
      "sgl": 163554,
      "anf": 0,
      "stateParks": 14326,
      "total": 323014
    },
    "bearHarvest": "High-harvest Endless Mountains & swamps \u2022 9-day ext. bear eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "short",
        "dates2026": "Nov 28\u2013Dec 6, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 6)"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-3b",
      "url": "./data/packs/wmu-3b.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "3C",
    "name": "Susquehanna / Wayne N. / Endless Mtns",
    "pgcRegion": "NE",
    "pgcRegionFull": "Northeast Region",
    "lat": 41.7062,
    "lng": -75.69435,
    "bbox": [
      -76.8163,
      41.4189,
      -75.0441,
      42.0016
    ],
    "landAreaSqMi": 2191.0,
    "publicLandAcres": {
      "stateForest": 180,
      "sgl": 40953,
      "anf": 0,
      "stateParks": 5247,
      "total": 46380
    },
    "bearHarvest": "NE wetlands & hardwood ridges \u2022 9-day ext. bear eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "short",
        "dates2026": "Nov 28\u2013Dec 6, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 6)"
      },
      "archeryBear2026": "Oct 3\u2013Nov 20, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-3c",
      "url": "./data/packs/wmu-3c.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "3D",
    "name": "Poconos / Pike / Monroe / Delaware SF",
    "pgcRegion": "NE",
    "pgcRegionFull": "Northeast Region",
    "lat": 41.1901,
    "lng": -75.39806,
    "bbox": [
      -76.0139,
      40.7691,
      -74.6895,
      41.6196
    ],
    "landAreaSqMi": 2102.5,
    "publicLandAcres": {
      "stateForest": 124798,
      "sgl": 136483,
      "anf": 0,
      "stateParks": 26667,
      "total": 287948
    },
    "bearHarvest": "Heavy rhododendron & glacial swamps \u2022 9-day ext. bear eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "short",
        "dates2026": "Nov 28\u2013Dec 6, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 6)"
      },
      "archeryBear2026": "Oct 3\u2013Nov 20, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-3d",
      "url": "./data/packs/wmu-3d.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "4A",
    "name": "Bedford / Fulton / Buchanan SF",
    "pgcRegion": "SC",
    "pgcRegionFull": "Southcentral Region",
    "lat": 40.155,
    "lng": -78.18806,
    "bbox": [
      -78.7121,
      39.7222,
      -77.8614,
      40.5713
    ],
    "landAreaSqMi": 1735.1,
    "publicLandAcres": {
      "stateForest": 70042,
      "sgl": 97610,
      "anf": 0,
      "stateParks": 881,
      "total": 168533
    },
    "bearHarvest": "Ridge-and-valley oak saddles \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-4a",
      "url": "./data/packs/wmu-4a.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "4B",
    "name": "Juniata / Perry / Tuscarora SF",
    "pgcRegion": "SC",
    "pgcRegionFull": "Southcentral Region",
    "lat": 40.3202,
    "lng": -77.39235,
    "bbox": [
      -77.9934,
      39.9029,
      -76.9127,
      40.7305
    ],
    "landAreaSqMi": 1590.4,
    "publicLandAcres": {
      "stateForest": 112272,
      "sgl": 40198,
      "anf": 0,
      "stateParks": 2538,
      "total": 155008
    },
    "bearHarvest": "Long ridge benches & gaps \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-4b",
      "url": "./data/packs/wmu-4b.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "4C",
    "name": "Schuylkill / Carbon / Weiser SF",
    "pgcRegion": "SE",
    "pgcRegionFull": "Southeast Region",
    "lat": 40.68485,
    "lng": -76.07878,
    "bbox": [
      -77.0297,
      40.302,
      -75.6059,
      41.0682
    ],
    "landAreaSqMi": 1716.3,
    "publicLandAcres": {
      "stateForest": 26440,
      "sgl": 143760,
      "anf": 0,
      "stateParks": 24526,
      "total": 194726
    },
    "bearHarvest": "Appalachian mountain laurel ridges \u2022 9-day ext. bear eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "short",
        "dates2026": "Nov 28\u2013Dec 6, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 6)"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-4c",
      "url": "./data/packs/wmu-4c.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "4D",
    "name": "Centre / Huntingdon / Rothrock SF",
    "pgcRegion": "NC",
    "pgcRegionFull": "Northcentral Region",
    "lat": 40.8185,
    "lng": -77.76184,
    "bbox": [
      -78.6013,
      40.39,
      -76.804,
      41.2434
    ],
    "landAreaSqMi": 2742.9,
    "publicLandAcres": {
      "stateForest": 360828,
      "sgl": 135056,
      "anf": 0,
      "stateParks": 6937,
      "total": 502821
    },
    "bearHarvest": "Major central PA bear ridge unit \u2022 No extended bear season",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": false,
        "tier": "none",
        "dates2026": null,
        "label": "No Extended Bear Season"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-4d",
      "url": "./data/packs/wmu-4d.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "4E",
    "name": "Columbia / Montour / Northumberland",
    "pgcRegion": "NE",
    "pgcRegionFull": "Northeast Region",
    "lat": 40.9248,
    "lng": -76.73461,
    "bbox": [
      -77.0584,
      40.5373,
      -75.9054,
      41.3117
    ],
    "landAreaSqMi": 1735.7,
    "publicLandAcres": {
      "stateForest": 17878,
      "sgl": 38476,
      "anf": 0,
      "stateParks": 762,
      "total": 57116
    },
    "bearHarvest": "Susquehanna valley ridges \u2022 9-day ext. bear eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "short",
        "dates2026": "Nov 28\u2013Dec 6, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 6)"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-4e",
      "url": "./data/packs/wmu-4e.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "5A",
    "name": "Adams / Franklin / Michaux SF",
    "pgcRegion": "SC",
    "pgcRegionFull": "Southcentral Region",
    "lat": 40.01965,
    "lng": -77.36624,
    "bbox": [
      -77.9104,
      39.7199,
      -76.9048,
      40.3169
    ],
    "landAreaSqMi": 1299.8,
    "publicLandAcres": {
      "stateForest": 87434,
      "sgl": 4499,
      "anf": 0,
      "stateParks": 4407,
      "total": 96340
    },
    "bearHarvest": "South Mountain forest block \u2022 9-day ext. bear eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "short",
        "dates2026": "Nov 28\u2013Dec 6, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 6)"
      },
      "archeryBear2026": "Oct 17\u201325, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-5a",
      "url": "./data/packs/wmu-5a.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "5B",
    "name": "Lancaster / York / Lebanon",
    "pgcRegion": "SE",
    "pgcRegionFull": "Southeast Region",
    "lat": 40.143,
    "lng": -76.45758,
    "bbox": [
      -77.106,
      39.7207,
      -75.8901,
      40.557
    ],
    "landAreaSqMi": 2639.3,
    "publicLandAcres": {
      "stateForest": 575,
      "sgl": 23824,
      "anf": 0,
      "stateParks": 7449,
      "total": 31848
    },
    "bearHarvest": "South-central woodlots \u2022 Full extended bear season eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "full",
        "dates2026": "Nov 28\u2013Dec 13, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 13)"
      },
      "archeryBear2026": "Oct 3\u2013Nov 20, 2026",
      "specialRegsArea": false,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-5b",
      "url": "./data/packs/wmu-5b.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "5C",
    "name": "Berks / Chester / Lehigh / Bucks",
    "pgcRegion": "SE",
    "pgcRegionFull": "Southeast Region",
    "lat": 40.3211,
    "lng": -75.65668,
    "bbox": [
      -76.1367,
      39.7217,
      -75.0516,
      40.9217
    ],
    "landAreaSqMi": 1982.1,
    "publicLandAcres": {
      "stateForest": 1536,
      "sgl": 11628,
      "anf": 0,
      "stateParks": 20161,
      "total": 33325
    },
    "bearHarvest": "SE regulated unit \u2022 Full extended bear season eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "full",
        "dates2026": "Nov 28\u2013Dec 13, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 13)"
      },
      "archeryBear2026": "Sept 19\u2013Nov 27, 2026",
      "specialRegsArea": true,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-5c",
      "url": "./data/packs/wmu-5c.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  },
  {
    "code": "5D",
    "name": "Philadelphia / Delaware / Montgomery",
    "pgcRegion": "SE",
    "pgcRegionFull": "Southeast Region",
    "lat": 40.14035,
    "lng": -75.12511,
    "bbox": [
      -75.8425,
      39.8018,
      -74.7219,
      40.4779
    ],
    "landAreaSqMi": 1327.7,
    "publicLandAcres": {
      "stateForest": 112,
      "sgl": 0,
      "anf": 0,
      "stateParks": 10659,
      "total": 10771
    },
    "bearHarvest": "SE Special Regs urban-suburban unit \u2022 Full extended bear eligible",
    "seasons": {
      "statewideFirearmsBear": {
        "eligible": true,
        "dates2026": "Nov 21\u201324, 2026"
      },
      "extendedBear": {
        "eligible": true,
        "tier": "full",
        "dates2026": "Nov 28\u2013Dec 13, 2026",
        "label": "Extended Bear (Nov 28\u2013Dec 13)"
      },
      "archeryBear2026": "Sept 19\u2013Nov 27, 2026",
      "specialRegsArea": true,
      "elkRangeWarning": false,
      "digestNotice": "Verify current annual PGC Hunting & Trapping Digest before hunting."
    },
    "pack": {
      "id": "wmu-5d",
      "url": "./data/packs/wmu-5d.geojson",
      "bundled": false,
      "ring": 2,
      "availableOnServer": false,
      "sizeBytes": 0,
      "featureCount": 0,
      "updatedAt": null
    }
  }
];

  const PA_WMU_BY_CODE = Object.freeze(
    PA_WMU_REGISTRY.reduce((acc, item) => {
      acc[item.code] = item;
      return acc;
    }, {})
  );

  /**
   * 2026 NOAA WMM2025 Magnetic Declination Model for Pennsylvania (degrees; negative = West).
   * Fitted to a 9-point NOAA NCEI WMM2025 grid across PA (39.75°N–42.20°N, 80.50°W–75.00°W)
   * for Dec 2026 (max residual < 0.003° across the Commonwealth).
   * Range across PA: ~ -8.8° W (SW/OH border) to ~ -12.2° W (NE/Delaware River).
   */
  function getPADeclination(lat, lon) {
    const clampedLat = Math.max(39.4, Math.min(42.5, Number(lat) || 41.0));
    const clampedLon = Math.max(-80.8, Math.min(-74.6, Number(lon) || -77.75));
    const dLat = clampedLat - 41.0;
    const dLon = clampedLon - (-77.75);
    const dec =
      -10.625601 +
      (-0.158473 * dLat) +
      (-0.553792 * dLon) +
      (-0.004779 * dLat * dLat) +
      (-0.002773 * dLat * dLon) +
      (0.013517 * dLon * dLon);
    return Math.round(dec * 100) / 100;
  }

  function formatDeclination(deg) {
    if (typeof deg !== 'number' || isNaN(deg)) return '--';
    const abs = Math.abs(deg).toFixed(1);
    return `${abs}° ${deg < 0 ? 'W' : 'E'}`;
  }

  function getWMU(code) {
    if (!code) return null;
    return PA_WMU_BY_CODE[String(code).trim().toUpperCase()] || null;
  }

  function validateDriveCompliance({ species = 'bear', totalHunters = 0, wmuCode = '2F' } = {}) {
    const wmu = getWMU(wmuCode);
    const normalizedSpecies = String(species || '').toLowerCase();
    const speciesAllowed = PA_DRIVE_LEGAL_RULES.allowedSpecies.includes(normalizedSpecies);
    const withinCap = totalHunters <= PA_DRIVE_LEGAL_RULES.maxHunters;
    const warnings = [];

    if (!speciesAllowed) {
      warnings.push(`Blocked under ${PA_DRIVE_LEGAL_RULES.statute}: PA drives are lawful for Black Bear and White-Tailed Deer only.`);
    }
    if (!withinCap) {
      warnings.push(`Party size (${totalHunters}) exceeds PA statutory limit of ${PA_DRIVE_LEGAL_RULES.maxHunters} hunters (${PA_DRIVE_LEGAL_RULES.statute}).`);
    }
    if (wmu && wmu.seasons.elkRangeWarning) {
      warnings.push(`WMU ${wmu.code} overlaps PA Elk range — driving Elk or Turkey is strictly unlawful.`);
    }
    if (wmu && wmu.seasons.specialRegsArea) {
      warnings.push(`WMU ${wmu.code} is a PGC Special Regulations Area — verify legal firearm/shotgun/archery restrictions.`);
    }

    return {
      compliant: speciesAllowed && withinCap,
      speciesAllowed,
      withinCap,
      maxHunters: PA_DRIVE_LEGAL_RULES.maxHunters,
      statute: PA_DRIVE_LEGAL_RULES.statute,
      extendedBearEligible: !!(wmu && wmu.seasons.extendedBear.eligible),
      extendedBearLabel: wmu ? wmu.seasons.extendedBear.label : 'Verify PGC Digest',
      warnings
    };
  }

  // Ray-casting point-in-ring helper for GeoJSON Polygon / MultiPolygon WMU detection
  function pointInRing(lng, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      const intersect = ((yi > lat) !== (yj > lat)) &&
        (lng < (xj - xi) * (lat - yi) / ((yj - yi) || 1e-12) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pointInPolygonCoords(lng, lat, polyCoords) {
    if (!polyCoords || !polyCoords.length) return false;
    if (!pointInRing(lng, lat, polyCoords[0])) return false;
    for (let h = 1; h < polyCoords.length; h++) {
      if (pointInRing(lng, lat, polyCoords[h])) return false;
    }
    return true;
  }

  function detectWMUForPoint(lat, lng, boundariesGeoJSON) {
    if (typeof lat !== 'number' || typeof lng !== 'number' || isNaN(lat) || isNaN(lng)) return null;
    if (boundariesGeoJSON && Array.isArray(boundariesGeoJSON.features)) {
      for (const feat of boundariesGeoJSON.features) {
        const geom = feat.geometry;
        if (!geom) continue;
        if (geom.type === 'Polygon' && pointInPolygonCoords(lng, lat, geom.coordinates)) {
          return getWMU(feat.properties?.wmu);
        }
        if (geom.type === 'MultiPolygon') {
          for (const poly of geom.coordinates) {
            if (pointInPolygonCoords(lng, lat, poly)) {
              return getWMU(feat.properties?.wmu);
            }
          }
        }
      }
    }
    // Bounding-box fallback only if boundaries haven't loaded yet
    for (const w of PA_WMU_REGISTRY) {
      const [minLng, minLat, maxLng, maxLat] = w.bbox;
      if (lng >= minLng && lng <= maxLng && lat >= minLat && lat <= maxLat) {
        return w;
      }
    }
    return null;
  }

  global.BearDriveRegistry = Object.freeze({
    PA_DRIVE_LEGAL_RULES,
    PA_WMU_REGISTRY,
    PA_WMU_BY_CODE,
    getWMU,
    getPADeclination,
    formatDeclination,
    validateDriveCompliance,
    detectWMUForPoint
  });
})(window);
