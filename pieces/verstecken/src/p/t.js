
shot(0,'C',null,L=>{st('night',{c:V(0,0,10)});mond(-150,300,-900);cx(0,[7,16,52,0,8,-20,56],[7,16,50,0,8,-20,56],L.k);rennt(till,L,V(-2,0,18),V(-2,0,28));rennt(nele,L,V(3,0,20),V(3,0,28));geht(such,L,V(1,0,0),V(1,0,6),0,LP);lat(such,1);});
shot(1,'C',null,L=>{st('day',{c:V(0,0,0)});cx(0,[-6,7,34,2,5,0,54],[-6,7,34,2,5,0,54],L.k);geht(mama,L,V(3,0,10),V(3,0,12));geht(oskar,L,V(0,0,10),V(0,0,12));geht(jonas,L,V(-3,0,14),V(-3,0,16));});
shot(2,'C',null,L=>{sp('night',{});cx(SPX,[10,9,46,0,8,0,54],[10,9,46,0,8,0,54],L.k);SP.zu(1);geht(papa,L,S_(0,12),S_(0,14));lat(papa,0);});
shot(3,'C',null,L=>{sp('dusk',{});cx(SPX,[-16,7,34,0,8,0,54],[-16,7,34,0,8,0,54],L.k);show(TONNE,SPX-9,0,16);put(tillK,SPX-4,0,18,0);put(frieda,SPX,0,18,0);put(tillM,SPX+3,0,18,0);});
shot(4,'C',null,L=>{vs({});cx(VSX,[0,4,14,0,2.6,0,50],[0,4,14,0,2.6,0,50],L.k);boden_(till,L,VSX-1.8,-.8,.3);boden_(nele,L,VSX+1.8,-.6,-.3);});
shot(5,'C',null,L=>{vs({vorn:1});VS.zu(.8);cx(VSX,[0,3,-4,0,2.4,6,58],[0,3,-4,0,2.4,6,58],L.k);put(papa,VSX+.4,-1,8.6,Math.PI);A(papa,L,{...LP,lean:.3});lat(papa,0);});
shot(6,'C',null,L=>{hm({});cx(HMX,[-2,8,26,0,6,-4,60],[-2,8,26,0,6,-4,60],L.k);put(mama,HMX-9.6,0,-7,0);show(KART,HMX-9.6,3.6,-3.4);sit(frieda,HMX+3,2.35,-6.4,0,L);show(PUZ,HMX+4,3.2,-2,0);});
shot(7,'C',null,L=>{hm({});cx(HMX,[4,7,14,16,6,-6,60],[4,7,14,16,6,-6,60],L.k);put(till,HMX+12,0,2,-.4);});
shot(8,'C',null,L=>{zi({});cx(ZIX,[0,7,18,0,5.4,-6,60],[0,7,18,0,5.4,-6,60],L.k);put(till,ZIX,0,0,0);show(KIST[0],ZIX-3,0,1,.2);show(POKALE[0],ZIX+3,0,2);show(ZEIT[0],ZIX+5,1,2);show(ZAHN,ZIX-5,0,4);});
shot(9,'C',null,L=>{sc({});cx(SHX,[0,8,34,0,8,-10,56],[0,8,34,0,8,-10,56],L.k);volk(L,SHX,2,10,6,14,'talk');till.props.ranzen.visible=true;put(till,SHX,0,16,0);});
shot(10,'C',null,L=>{th({});cx(THX,[-4,6,24,-4,6,-8,54],[-4,6,24,-4,6,-8,54],L.k);put(till,THX-10,0,2,.4);put(nele,THX-6,0,2,-.4);show(SEITEK,THX-8,3,3,0);});
shot(11,'C',null,L=>{gt({});cx(GTX,[0,10,30,2,3,-8,56],[0,10,30,2,3,-8,56],L.k);show(HUHN[0],GTX+20,0,2,1);show(HUHN[1],GTX+22,0,4,-1);});
shot(12,'C',null,L=>{gt({});cx(GTX,[-20,6,22,-28,5,-6,54],[-20,6,22,-28,5,-6,54],L.k);put(frieda,GTX-26,0,4,.3);});
shot(13,'C',null,L=>{om({});OM.tuer(.8);cx(OMX,[0,7,18,0,6.4,-8,60],[0,7,18,0,6.4,-8,60],L.k);put(KIDS[1],OMX-7,1.2,-9.4,0);show(BUCH,OMX+12.6,3.7,-8,0,.8);put(nele,OMX+12,0,-4,Math.PI);});
shot(14,'C',null,L=>{pa({});cx(PAX,[0,17,6,0,0,.3,50],[0,17,6,0,0,.3,50],L.k);});
shot(15,'C',null,L=>{pa({});SEITE.visible=false;[AUSF,KARTE,ZEUG].forEach((o,i)=>{show(o,PAX-6+i*6,.1,0).rotation.x=-Math.PI/2;});cx(PAX,[0,17,6,0,0,.3,56],[0,17,6,0,0,.3,56],L.k);});
shot(16,'C',null,L=>{st('day',{c:V(0,0,10)});[till,tillK,frieda,mama,oskar,nele].forEach((c,i)=>{put(c,-8+i*3.2,0,10,0);A(c,L,{},'happy');});cx(0,[0,5,30,0,3.4,10,42],[0,5,30,0,3.4,10,42],L.k);});
shot(17,'C',null,L=>{st('day',{c:V(0,0,10)});[jonas,papa,such,such2,KIDS[0],KIDS[1]].forEach((c,i)=>{put(c,-8+i*3.2,0,10,0);A(c,L,{},'neutral');});maskOff(papa);cx(0,[0,5,30,0,3.4,10,42],[0,5,30,0,3.4,10,42],L.k);});

shot(18,'C',null,L=>{st('night',{c:V(0,0,10)});cx(0,[0,2.4,26,0,5,6,40],[0,2.4,26,0,5,6,40],L.k);geht(such,L,V(0,0,6),V(0,0,8),0,LP);lat(such,1);put(nele,-4.4,0,9,.4);put(till,4.6,0,9,-.4);});
shot(19,'C',null,L=>{st('night',{c:V(0,0,10)});onFace&&0;cx(0,[1.5,6.4,17,0,8,7,36],[1.5,6.4,17,0,8,7,36],L.k);geht(papa,L,V(0,0,6),V(0,0,8),0,LP);lat(papa,0);});

shot(20,'C',null,L=>{st('night',{c:V(0,0,10)});mond(120,260,-900,.055);cx(0,[0,3.4,37,0,7.6,8,50],[0,3.4,37,0,7.6,8,50],L.k);geht(such,L,V(0,0,10),V(0,0,12),0,LP);lat(such,1);rennt(till,L,V(-2.6,0,18),V(-2.4,0,22));A(till,L,{},'terror');rennt(nele,L,V(2.4,0,19),V(2.4,0,23));A(nele,L,{},'terror');});
shot(21,'C',null,L=>{sp('dusk',{});cx(SPX,[0,6,46,0,13,0,58],[0,6,46,0,13,0,58],L.k);SP.zu(1);put(tillM,SPX-1.6,0,18,.3);put(nele,SPX+1.6,0,18,-.3);});
