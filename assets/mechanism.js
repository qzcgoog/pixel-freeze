const redTarget = 'linked-red';

export const sixthChapter = {
  id: 'linked-gates',
  name: '联动闸门',
  stages: [{
    id: 'linked-gate-learn',
    phase: '学习',
    objective: '向右滑动，看看红色①凝固后发生什么。',
    level: {
      id: 'linked-gate-learn', name: '先开门，再通过', difficulty: '简单',
      width: 5, height: 2, walls: [],
      pigments: [{id:'r',color:'red',x:1,y:0},{id:'b',color:'blue',x:0,y:1}],
      targets: [{id:redTarget,color:'red',x:3,y:0},{id:'b-target',color:'blue',x:4,y:1}],
      linkedGates: [{x:2,y:1,trigger:redTarget}],
      hint: '第一次右滑打开闸门，再右滑一次让蓝色通过。',
    },
  }, {
    id: 'linked-gate-understand',
    phase: '理解',
    objective: '补全两枚像素，让红色①打开同号闸门。',
    level: {
      id: 'linked-gate-understand',
      name: '封一条路，开一条路',
      difficulty: '进阶',
      width: 5,
      height: 5,
      walls: [{x:4,y:0}, {x:3,y:1}, {x:3,y:4}],
      pigments: [
        {id:'red-pigment',color:'red',x:2,y:1},
        {id:'blue-pigment',color:'blue',x:1,y:4},
      ],
      targets: [
        {id:redTarget,color:'red',x:2,y:4},
        {id:'linked-blue',color:'blue',x:4,y:4},
      ],
      linkedGates: [{x:4,y:3,trigger:redTarget}],
      hint: '先别填红。蓝色可以穿过仍然空着的红色①，从底部去到棋盘上方。',
    },
  }, {
    id: 'linked-gate-master',
    phase: '掌握',
    objective: '安排红①、蓝②的凝固顺序，为黄色留出一条路。',
    level: {
      id: 'linked-gate-master', name: '两道门，一条路', difficulty: '挑战',
      width: 5, height: 5,
      walls: [{x:1,y:0},{x:1,y:1},{x:3,y:1},{x:3,y:3}],
      pigments: [{id:'r',color:'red',x:3,y:4},{id:'b',color:'blue',x:4,y:1},{id:'y',color:'yellow',x:0,y:2}],
      targets: [{id:redTarget,color:'red',x:1,y:3},{id:'b-target',color:'blue',x:2,y:4},{id:'y-target',color:'yellow',x:2,y:2}],
      linkedGates:[{x:2,y:1,trigger:redTarget},{x:4,y:2,trigger:'b-target'}],
      hint: '蓝色先走上方，经闸门①从中间落下。留意闸门②会给黄色多一个向上的出口。',
    },
  }],
};

export function closedLinkedGates(level, state) {
  return (level.linkedGates ?? []).filter(gate => !state.filled.includes(gate.trigger));
}

export function validateLinkedGates(level, inspect, errors) {
  for (const gate of level.linkedGates ?? []) {
    inspect(gate, '联动闸门');
    if (!level.targets.some(target => target.id === gate.trigger)) errors.push('联动闸门缺少对应缺口');
  }
}

export function drawLinkedGates(scene, state, palette, settledFilled) {
  if (!scene.level.linkedGates?.length) return;
  const g = scene.tiles;
  const cell = scene.cell;
  const at = (point, label, color, dx = 0, dy = 0, size = .18) => {
    const {x,y} = scene.center(point);
    scene.labels.push(scene.add.text(x+dx*cell,y+dy*cell,label,{
      fontFamily:'Microsoft YaHei,sans-serif',fontSize:cell*size,fontStyle:'bold',color,
    }).setOrigin(.5).setDepth(1));
  };
  scene.level.linkedGates.forEach((gate,index) => {
    const trigger = scene.level.targets.find(target => target.id === gate.trigger);
    const {hex,css} = palette[trigger.color];
    const open = settledFilled.includes(gate.trigger);
    const {x,y} = scene.center(gate);
    const mark = String.fromCharCode(0x2460+index);
    if (!open) {
      g.fillStyle(0x161f27).fillRect(x-cell*.43,y-cell*.43,cell*.86,cell*.86);
      g.fillStyle(hex,.34).fillRect(x-cell*.28,y-cell*.12,cell*.56,cell*.24);
      g.lineStyle(cell*.025,hex,.72);
      for (const dx of [-.19,-.06,.06,.19]) {
        g.lineBetween(x+cell*dx,y-cell*.11,x+cell*dx,y+cell*.11);
      }
      at(gate,'关',css,0,.24,.16);
    }
    g.lineStyle(cell*.035,hex,.9);
    if (open) {
      for (const dx of [-.34,.34]) g.lineBetween(x+dx*cell,y-cell*.33,x+dx*cell,y+cell*.33);
    } else {
      g.strokeRect(x-cell*.36,y-cell*.34,cell*.72,cell*.68);
    }
    at(gate,mark,css,-.24,-.24);
    at(trigger,mark,state.filled.includes(trigger.id)?'#152839':css,-.23,-.23);
  });
}

export function updateLinkedGateStatus(node, level, state) {
  if (!level.linkedGates?.length) return;
  const closed = closedLinkedGates(level,state);
  node.hidden = false;
  node.dataset.occupied = String(closed.length>0);
  node.dataset.linkedGate = closed.length===0 ? 'open' : closed.length===level.linkedGates.length ? 'closed' : 'partial';
  node.textContent = level.linkedGates.length===1
    ? `闸门①已${closed.length?'关闭':'开启'}`
    : level.linkedGates.map((gate,index)=>`${String.fromCharCode(0x2460+index)}${closed.includes(gate)?'关':'开'}`).join(' · ');
}
