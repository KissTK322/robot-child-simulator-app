var e=`#include <Robot.h>

void setup() {
  Robot.begin();
}

void loop() {
  // อ่านเซนเซอร์เส้นด้วย Robot.onBlack(LINE_LEFT) และ Robot.onBlack(LINE_RIGHT)
}
`,t=`#include <Robot.h>

void setup() {
  Robot.begin();
  // ก้ามหนีบ: Robot.clawOpen(), Robot.clawClose()
  // แขน: Robot.armDown(), Robot.armUp()
  // ระยะข้างหน้า: Robot.distance() เป็นเซนติเมตร
}

void loop() {
}
`,n=`#include <Robot.h>

void setup() {
  Robot.begin();
}

void loop() {
  // เวทีสีดำ ขอบสีขาว: ถ้า !Robot.onBlack(LINE_CENTER) แปลว่าถึงขอบแล้ว
  // หาคู่แข่งด้วย Robot.distance()
}
`,r=`#include <Robot.h>

void setup() {
  Robot.begin();
}

void loop() {
  if (Gamepad.update()) {
    // Gamepad.axisY() ขึ้นลง, Gamepad.axisX() ซ้ายขวา ค่า -511 ถึง 512
  }
  delay(20);
}
`,i=`#include <Space01.h>

void setup() {
  Initial();
  OK();
  // Forward(ความเร็ว, มิลลิวินาที) เดินหน้าตามเวลาแล้วหยุด
  // SpinLeft / SpinRight หมุนตัวอยู่กับที่, TurnLeft / TurnRight เลี้ยวโดยล้อหนึ่งหยุด
}

void loop() {
}
`,a={x:-.65,y:-.2,heading:0};function o(e,t,n=!0){return{kind:`free`,start:{x:e[0],y:e[1],heading:e[2]*Math.PI/180},checkpoints:t.map(([e,t,n])=>({x:e,y:t,radius:n??.07})),stopAtEnd:n}}function s(e,t,n=0,r=0){let i=t*Math.PI/180,a=(e,t)=>({x:e*Math.cos(i)-t*Math.sin(i)+n,y:e*Math.sin(i)+t*Math.cos(i)+r}),o=e.start;return{start:{...a(o.x,o.y),heading:o.heading+i},checkpoints:e.checkpoints.map(e=>({...a(e.x,e.y),radius:e.radius}))}}function c(e,t,n,r,a,o,c,l){return{id:e,topic:`move`,robot:`space01`,level:t,title:n,goal:r,hint:a,setup:o,variants:[s(o,90,.05,.05),s(o,180,-.05,0)],timeLimit:c,fastTime:l,mode:`auto`,starter:i}}var l=[c(`move-1`,1,`เดินหน้าเข้าวง`,`เดินหน้าไป 50 ซม. แล้วหยุดในวงสีส้ม`,`Forward(ความเร็ว, มิลลิวินาที) เดินแล้วหยุดเอง ลองความเร็ว 150 แล้วปรับเวลาจนหยุดตรงวง`,o([-.5,0,0],[[0,0]]),15,3),c(`move-2`,2,`ถอยเข้าจอด`,`ถอยหลัง 40 ซม. ไปจอดในวง`,`ใช้ Backward(ความเร็ว, มิลลิวินาที) หรือ Motor(-150, -150) แล้ว delay และ Stop()`,o([.2,0,0],[[-.2,0]]),15,3),c(`move-3`,3,`หมุนตัวเลี้ยวมุมฉาก`,`เดินหน้าผ่านวง 1 หมุนตัวซ้าย 90 องศา แล้วเดินไปหยุดที่วง 2`,`SpinLeft หมุนล้อสองข้างสวนกันจึงหมุนอยู่กับที่ หาเวลาที่หมุนได้ 90 องศาพอดี`,o([-.5,-.3,0],[[-.1,-.3],[-.1,.05]]),20,4),c(`move-4`,4,`เลี้ยวล้อเดียว`,`เดินหน้าผ่านวง 1 เลี้ยวขวาแบบล้อขวาหยุด 90 องศา แล้วเดินไปหยุดที่วง 2`,`TurnRight หมุนเฉพาะล้อซ้าย หุ่นจะเลี้ยวรอบล้อขวา จุดหมุนจึงไม่ใช่กลางตัว`,o([-.5,.25,0],[[-.2,.25],[-.16,-.1]]),20,4),c(`move-5`,5,`สามเหลี่ยม`,`เดินเป็นสามเหลี่ยมด้านละ 40 ซม. ผ่านวง 1 และ 2 แล้วกลับมาหยุดที่จุดเริ่ม`,`สามเหลี่ยมด้านเท่าต้องหมุน 120 องศาทุกมุม ใช้การทำซ้ำ 3 ครั้งจะเขียนสั้นลง`,o([-.3,-.3,0],[[.1,-.3],[-.1,.046],[-.3,-.3,.08]]),25,6),c(`move-6`,6,`สี่เหลี่ยม`,`เดินเป็นสี่เหลี่ยมด้านละ 40 ซม. ผ่านวงทั้ง 3 แล้วกลับมาหยุดที่จุดเริ่ม`,`เดินหน้าแล้วหมุน 90 องศา ทำซ้ำ 4 ครั้ง`,o([-.3,-.3,0],[[.1,-.3],[.1,.1],[-.3,.1],[-.3,-.3,.08]]),25,7),c(`move-7`,7,`วงกลม`,`ขับเป็นวงกลมรัศมีประมาณ 25 ซม. ผ่านวงทั้ง 4 ตามลำดับจนครบรอบ`,`ให้ล้อสองข้างหมุนไม่เท่ากัน เช่น Motor(80, 150) ล้อที่ช้ากว่าอยู่ด้านในวง ยิ่งต่างกันมาก วงยิ่งเล็ก`,o([0,-.3,0],[[.25,-.05,.09],[0,.2,.09],[-.25,-.05,.09],[0,-.3,.09]],!1),25,6),{id:`line-1`,topic:`line`,level:1,title:`วงรีเส้นเรียบ`,goal:`เดินตามเส้นครบ 1 รอบ`,hint:`ถ้าเซนเซอร์ซ้ายเจอเส้น ให้เลี้ยวซ้าย ถ้าขวาเจอ ให้เลี้ยวขวา นอกนั้นเดินหน้า`,setup:{kind:`line`,track:`oval`},variants:[{startAt:.3},{startAt:.6,reverse:!0}],timeLimit:60,fastTime:18,mode:`auto`,starter:e},{id:`line-2`,topic:`line`,level:2,title:`สนามโค้ง`,goal:`เดินตามเส้นที่มีโค้งแคบครบ 1 รอบ`,hint:`โค้งแคบต้องเลี้ยวแรงขึ้น ลองให้ล้อด้านในถอยหลังเล็กน้อย`,setup:{kind:`line`,track:`curvy`},variants:[{startAt:.35},{startAt:.7,reverse:!0}],timeLimit:70,fastTime:25,mode:`auto`,starter:e},{id:`line-3`,topic:`line`,level:3,title:`เลขแปดมีทางตัด`,goal:`วิ่งเลขแปดครบ 1 รอบ ตรงทางตัดต้องวิ่งตรงไป ห้ามเลี้ยวเข้าเส้นอื่น`,hint:`ตอนผ่านทางตัด เซนเซอร์ทั้งซ้ายและขวาเจอสีดำพร้อมกัน ให้เดินหน้าตรง`,setup:{kind:`line`,track:`eight`},variants:[{startAt:.5},{startAt:.2,reverse:!0}],timeLimit:70,fastTime:25,mode:`auto`,starter:e},{id:`line-4`,topic:`line`,level:4,title:`เส้นขาด`,goal:`วิ่งครบรอบบนเส้นที่ขาดเป็นช่วงๆ`,hint:`ตอนเซนเซอร์ทุกตัวไม่เจอเส้น ให้เดินหน้าต่อสักครู่ ไม่ต้องหยุดหรือหมุนหา`,setup:{kind:`line`,track:`curvy`,gaps:!0},variants:[{startAt:.4},{startAt:.75,reverse:!0}],timeLimit:80,fastTime:28,mode:`auto`,starter:e},{id:`line-5`,topic:`line`,level:5,title:`จับเวลา`,goal:`วิ่งครบรอบสนามโค้งให้เร็วที่สุด ต้องไม่เกิน 22 วินาที`,hint:`เพิ่มความเร็วตอนเส้นตรง และลดเฉพาะตอนเลี้ยว ลองใช้เซนเซอร์กลางช่วยดูว่าอยู่บนเส้นไหม`,setup:{kind:`line`,track:`curvy`},variants:[{startAt:.5}],timeLimit:22,fastTime:17,mode:`auto`,starter:e},{id:`grip-1`,topic:`gripper`,level:1,title:`คีบกระป๋องตรงหน้า`,goal:`คีบกระป๋องข้างหน้า แล้วไปวางในวงสีเหลือง`,hint:`เปิดก้าม วางแขนลง เดินจนระยะข้างหน้าเหลือไม่กี่เซนติเมตร แล้วหนีบ ใช้ระยะถึงกำแพงบอกว่าถึงวงแล้ว`,setup:{kind:`gripper`,start:a,cans:[[-.15,-.2]],goals:[{x:.55,y:-.2,radius:.13}]},variants:[{cans:[[-.3,-.2]]},{cans:[[0,-.2]]}],timeLimit:40,fastTime:14,mode:`auto`,starter:t},{id:`grip-2`,topic:`gripper`,level:2,title:`เลี้ยวไปวาง`,goal:`คีบกระป๋อง แล้วเลี้ยวซ้ายไปวางในวงที่อยู่ด้านข้าง`,hint:`ลองหาว่าต้องหมุนกี่มิลลิวินาทีถึงได้ 90 องศา แล้วใช้ระยะถึงกำแพงบอกตำแหน่ง`,setup:{kind:`gripper`,start:a,cans:[[-.15,-.2]],goals:[{x:-.25,y:.3,radius:.2}]},variants:[{cans:[[-.25,-.2]]},{cans:[[-.05,-.2]]}],timeLimit:45,fastTime:16,mode:`auto`,starter:t},{id:`grip-3`,topic:`gripper`,level:3,title:`สองกระป๋อง`,goal:`นำกระป๋องทั้ง 2 ใบเข้าวงสีเหลือง`,hint:`หุ่นดันของได้ ไม่จำเป็นต้องคีบทุกใบ`,setup:{kind:`gripper`,start:a,cans:[[-.25,-.2],[.15,-.2]],goals:[{x:.72,y:-.2,radius:.18}]},variants:[{cans:[[-.3,-.2],[.05,-.2]]},{cans:[[-.15,-.2],[.25,-.2]]}],timeLimit:50,fastTime:18,mode:`auto`,starter:t},{id:`grip-4`,topic:`gripper`,level:4,title:`อ้อมสิ่งกีดขวาง`,goal:`คีบกระป๋อง แล้วอ้อมกล่องไม้ไปวางในวงสีเหลือง`,hint:`เลี้ยวซ้ายออกไปก่อน เดินขนาน แล้วเลี้ยวขวากลับเข้าหาวง ใช้ระยะข้างหน้าช่วยกะ`,setup:{kind:`gripper`,start:a,cans:[[-.25,-.2]],goals:[{x:.55,y:.2,radius:.15}],obstacles:[{x:.15,y:-.2,w:.08,h:.5}]},variants:[{cans:[[-.32,-.2]]},{cans:[[-.18,-.2]]}],timeLimit:60,fastTime:22,mode:`auto`,starter:t},{id:`grip-5`,topic:`gripper`,level:5,title:`บังคับจอยเก็บ 3 ใบ`,goal:`ใช้จอยเก็บกระป๋องทั้ง 3 ใบเข้าวงสีเหลือง ภายใน 90 วินาที`,hint:`ปุ่ม A หนีบ ปุ่ม B ปล่อย ปุ่ม Y ยกแขน ปุ่ม X วางแขน ลองเขียนโค้ดคุมจอยเองก่อน`,setup:{kind:`gripper`,start:a,cans:[[-.2,.3],[.1,-.35],[.3,.25]],goals:[{x:.6,y:0,radius:.18}]},variants:[],timeLimit:90,fastTime:45,mode:`live`,starter:r},{id:`sumo-1`,topic:`sumo`,level:1,title:`ดันคู่แข่งที่ยืนนิ่ง`,goal:`ดันคู่แข่งออกจากเวที โดยหุ่นของเราไม่ตก`,hint:`เดินหน้าไปเรื่อยๆ ก่อน แล้วค่อยเพิ่มการเช็กขอบเวที`,setup:{kind:`sumo`,start:{x:-.2,y:0,heading:0},opponent:`idle`,opponentStart:{x:.2,y:0,heading:Math.PI}},variants:[{opponentStart:{x:.18,y:.12,heading:Math.PI}},{opponentStart:{x:.22,y:-.12,heading:2.5}}],timeLimit:30,fastTime:6,mode:`auto`,starter:n},{id:`sumo-2`,topic:`sumo`,level:2,title:`คู่แข่งเดินไปมา`,goal:`ชนะคู่แข่งที่เดินสุ่มไปมาบนเวที`,hint:`หมุนหาคู่แข่งด้วยเซนเซอร์ระยะ เห็นแล้วพุ่ง และถอยเมื่อเจอขอบขาว`,setup:{kind:`sumo`,start:{x:-.2,y:0,heading:0},opponent:`patrol`,opponentStart:{x:.2,y:0,heading:Math.PI}},variants:[{opponentStart:{x:.15,y:.15,heading:2}},{opponentStart:{x:.2,y:-.1,heading:4}}],timeLimit:40,fastTime:12,mode:`auto`,starter:n},{id:`sumo-3`,topic:`sumo`,level:3,title:`คู่แข่งไล่ล่า`,goal:`ชนะคู่แข่งที่วิ่งเข้าหาเรา`,hint:`อย่าให้คู่แข่งดันเราจากด้านข้าง หันเข้าหาให้เร็วที่สุด`,setup:{kind:`sumo`,start:{x:-.2,y:0,heading:0},opponent:`hunter`,opponentStart:{x:.2,y:0,heading:Math.PI}},variants:[{opponentStart:{x:.1,y:.2,heading:3.5}},{opponentStart:{x:.2,y:-.15,heading:2.2}}],timeLimit:40,fastTime:8,mode:`auto`,starter:n},{id:`sumo-4`,topic:`sumo`,level:4,title:`บังคับจอยสู้ไล่ล่า`,goal:`ใช้จอยบังคับหุ่นสู้คู่แข่งไล่ล่าให้ชนะ`,hint:`เขียนโค้ดคุมจอยเอง ให้หุ่นหมุนได้เร็วและพุ่งได้แรง`,setup:{kind:`sumo`,start:{x:-.2,y:0,heading:0},opponent:`hunter`,opponentStart:{x:.2,y:0,heading:Math.PI}},variants:[],timeLimit:60,fastTime:10,mode:`live`,starter:r}],u={move:i,line:e,gripper:t,sumo:n},d=[];function f(e){return l.find(t=>t.id===e)??d.find(t=>t.id===e)}var p={move:[],line:[],gripper:[],sumo:[]};function m(e,t){let[n,...r]=e.fields;return{id:`custom-${e.id}`,topic:e.topic,level:t,title:e.title,goal:e.goal,hint:e.hint,setup:n,variants:r,timeLimit:e.time_limit,fastTime:e.fast_time,mode:`auto`,starter:u[e.topic],robot:e.topic===`move`?`space01`:void 0}}function h(e){d=[];for(let t of[`move`,`line`,`gripper`,`sumo`]){let n=l.filter(e=>e.topic===t),r=e.filter(e=>e.topic===t).sort((e,t)=>e.id-t.id),i=r.filter(e=>!e.archived).map((e,t)=>m(e,n.length+t+1));d.push(...i,...r.filter(e=>e.archived).map(e=>m(e,0))),p[t].splice(0,1/0,...n,...i)}}h([]);function g(){return[...l,...d]}function _(e){return[e.setup,...e.variants.map(t=>({...e.setup,...t}))]}function v(e,t){return t[0]?.passed?t.every(e=>e.passed)?t.every(t=>t.time<=e.fastTime)?3:2:1:0}var y=`robot-sim-theme`,b=new Set,x=matchMedia(`(prefers-color-scheme: dark)`);function S(){try{let e=localStorage.getItem(y);return e===`light`||e===`dark`?e:null}catch{return null}}function C(){return S()??(x.matches?`dark`:`light`)}function w(){let e=C();document.documentElement.dataset.theme=e;for(let t of b)t(e)}function T(){try{localStorage.setItem(y,C()===`dark`?`light`:`dark`)}catch{document.documentElement.dataset.theme=C()===`dark`?`light`:`dark`;return}w()}function E(e){return b.add(e),()=>b.delete(e)}x.addEventListener(`change`,w),w();export{g as a,h as c,p as i,v as l,E as n,_ as o,T as r,f as s,C as t};