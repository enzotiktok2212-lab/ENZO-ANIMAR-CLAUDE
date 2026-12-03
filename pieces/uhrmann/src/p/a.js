shot(0, 'Z', null, L => { day(); use('ST'); put(ich, 2, 0, -4, 0); put(papa, -2, 0, -4, 0); nein(ich, 10); nein(papa, 3); put(uhr, 8, 0, 3, -.5); nein(uhr, 10); cam([0, 6, 10], [0, 7, -12], 60); });
shot(1, 'W', null, L => { night(); use('ST'); put(ich, 2, 0, -4, 0); put(albers, -11, 0, -6, 0); alt(albers, true); put(uhr, 9, 0, 6, PI); show(SOCKE, 0, 0, -3, .4); cam([18, 7, 9], [0, 7, -8], 55); });
shot(2, 'S', null, L => { day(); use('MK'); cam([MX, 12, 60], [MX, 14, -30], 50); });
shot(3, 'S', null, L => { day('residential_garden'); use('GA'); cam([GX, 8, 30], [GX, 4, 0], 50); });
shot(4, 'S', null, L => { inside(); use('AH'); cam([AX + 10, 7, 20], [AX, 2, -6], 50); });
shot(5, 'S', null, L => { night(); use('ST'); put(uhr, 0, 0, -5, 0); attach(UHR, uhr.aR.hand, [0, -.6, .4], [0, 0, 0], 1); grin(uhr, L.T); onFace(uhr, 6, 0, 0, 40); });
shot(6, 'S', null, L => { day(); use('ST'); cam([-60, 14, 10], [-10, 9, -11], 50); });
shot(7, 'S', null, L => { night(); use('ST'); cam([30, 3, 10], [-20, 8, -6], 50); });
