shot(0, '', '', L => { kirche({ auf: [0, 4, -7] }); spielt(hen, L, () => haupt(L.T), { bahn: steh(0, -7, 0, 1.2) }); mimik(hen, L.T, L.lt, 'panik'); cam([1.5, 5.5, 8], [0, 4.6, -9], 40); sh([0, 3, -6], 26, 90); });
shot(2, '', '', L => { strasse(); fahr(L, 0, 'ruhe', {}); mimik(mar, L.T, L.lt, 'lach'); cam([7, 5.6, 14], [0, 2.6, 0], 42); sh([0, 2, 0], 22, 120); });
shot(4, '', '', L => { kirche(); cam([0, 7, 52], [0, 7, -20], 60); sh([0, 3, 15], 48, 120); });
shot(6, '', '', L => { strasse(); fahr(L, 200, 'ruhe', {}); mimik(mar, L.T, L.lt, 'lach'); cam([-5, 8, 176], [2, 8, 250], 50); sh([0, 2, 200], 32, 120); });
shot(8, '', '', L => { dorf(); [hen, mar].forEach((c, i) => { spielt(c, L, 'huefte', { bahn: steh((i - .5) * 3.4, -2, 0, 0) }); mimik(c, L.T, L.lt, ['wut', 'skep', 'schock', 'froh'][i]); }); cam([0, 5, 14], [0, 5.2, -9], 50); sh([0, 3, -6], 30, 90); });
shot(10, '', '', L => { strasse(); fahr(L, 0, 'ruhe', {}); mimik(mar, L.T, L.lt, 'lach'); cam([-10, 3.6, 1], [0, 2.9, 0], 42); sh([0, 2, 0], 22, 120); });
shot(12, '', '', L => { strasse(); fahr(L, 0, 'ruhe', {}); cam([30, 24, 40], [0, 3, 10], 50); sh([0, 2, 0], 52, 160); });
