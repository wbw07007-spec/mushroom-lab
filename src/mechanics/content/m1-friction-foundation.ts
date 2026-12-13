import type { MotionQuestion } from './m1-motion-types.ts'

const tex = String.raw

// M1 Knowledge Notes, §4.1, PDF page 15.
export const contactForceQuestions: MotionQuestion[] = [
  {
    id: 'm1-friction-01',
    title: 'Identify the contact force on a smooth plane',
    prompt: tex`A block is in equilibrium on a smooth plane inclined at $30^\circ$ to the horizontal. The plane slopes up to the right. A string pulls the block up the plane.`,
    workedPlanarDiagram: {
      slope: 30,
      forces: [{ angle: 120, label: 'R' }, { angle: 30, label: 'T' }, { angle: 270, label: 'W' }],
    },
    parts: [{
      prompt: 'In which direction does the contact force from the plane act on the block?',
      choices: [
        'Vertically upwards',
        'Perpendicular to the plane, away from it',
        'Up the plane',
        'Down the plane',
      ],
      answer: 1,
      feedback: ['Resolve the contact force perpendicular and parallel to the surface. Which component is zero?', '把接触力分成垂直和沿接触面的两个分量。哪个分量为零？'],
      choiceFeedback: {
        0: ['The normal component is perpendicular to the plane. It points vertically upwards only when the plane is horizontal.', '法向分量垂直于接触面。只有接触面水平时，它才竖直向上。'],
        2: ['The string pulls up the plane. For the contact force, check whether a smooth plane supplies any force along its surface.', '沿斜面向上的是细绳拉力。判断接触力时，检查光滑斜面能否提供沿面的分量。'],
        3: ['A force along the plane from the surface would be friction. What does the smooth-contact model say about friction?', '接触面沿斜面提供的力属于摩擦力。光滑接触模型中，摩擦力是多少？'],
      },
    }],
    hint: ['A smooth contact provides no friction. Look for the direction perpendicular to the plane.', '光滑接触没有摩擦力。找出垂直于斜面的方向。'],
    steps: [
      { math: tex`F=0`, en: 'The smooth-contact model gives zero friction.', zh: '光滑接触模型中，摩擦力为零。' },
      { math: tex`C=R`, en: 'The contact force has only its normal component. It points perpendicular to the plane, away from the surface.', zh: '接触力只剩法向分量，垂直于斜面并指向斜面外侧。' },
    ],
  },
  {
    id: 'm1-friction-02',
    title: 'Determine the direction of static friction',
    prompt: 'A rough plane slopes upwards to the right. A block remains at rest on the plane under its weight and the contact force from the plane only.',
    parts: [{
      prompt: 'In which direction does the frictional force act on the block?',
      choices: [
        'Down the plane',
        'Horizontally to the left',
        'Up the plane',
        'There is no friction because the block is at rest.',
      ],
      answer: 2,
      feedback: ['Identify which way the block would start to slide without friction. Static friction opposes that tendency.', '判断没有摩擦时物块会朝哪个方向滑动。静摩擦力阻碍这一趋势。'],
      choiceFeedback: {
        0: ['The component of weight parallel to the plane already acts down the plane. To keep the block at rest, friction must balance it.', '重力沿斜面的分量已经向下。物块要保持静止，摩擦力需平衡这个分量。'],
        1: ['Friction acts along the contact surface. Find the direction along the plane that opposes sliding.', '摩擦力沿接触面作用。找出沿斜面且阻碍滑动的方向。'],
        3: ['Static friction can act on an object at rest. Check the component of weight along the plane.', '静止的物体也可能受静摩擦力。检查重力沿斜面的分量。'],
      },
    }],
    hint: ['Resolve the weight along the plane before deciding the direction of friction.', '先沿斜面分解重力，再判断摩擦力方向。'],
    steps: [
      { math: tex`W_{\parallel}=W\sin\theta`, en: 'Let $W$ be the weight and $\\theta$ the angle to the horizontal. The component of weight along the plane acts down it.', zh: '记重力大小为 $W$，斜面倾角为 $\\theta$。重力沿斜面的分量指向斜面下方。' },
      { math: tex`F-W\sin\theta=0`, en: 'Take up the plane as positive. Friction acts up the plane to balance the downhill component of weight.', zh: '取沿斜面向上为正。摩擦力沿斜面向上，平衡重力沿斜面向下的分量。' },
    ],
  },
  {
    id: 'm1-friction-03',
    title: 'Find the magnitude of a contact force',
    prompt: tex`A rough horizontal table exerts a normal reaction of $35\,\mathrm{N}$ upwards and a frictional force of $12\,\mathrm{N}$ to the left on a block.`,
    workedPlanarDiagram: {
      slope: 0,
      body: 'Contact force components',
      forces: [
        { angle: 90, label: 'R = 35 N', mathLabel: tex`R=35\,\mathrm{N}` },
        { angle: 180, label: 'F = 12 N', mathLabel: tex`F=12\,\mathrm{N}` },
      ],
    },
    parts: [{
      prompt: 'Find the magnitude of the contact force exerted by the table.',
      answer: 37,
      unit: 'N',
      feedback: ['The normal and frictional components are perpendicular. Use the length of the hypotenuse of their force triangle.', '法向力与摩擦力相互垂直。合力大小等于力的直角三角形中斜边的长度。'],
    }],
    hint: ['Draw the normal and frictional components at right angles. Apply Pythagoras’ theorem.', '把法向力和摩擦力画成直角的两条边，再用勾股定理。'],
    steps: [
      { math: tex`C^2=R^2+F^2`, en: 'The contact force is the resultant of the normal and frictional components. The components are at right angles.', zh: '接触力是法向力和摩擦力的合力。这两个分量相互垂直。' },
      { math: tex`C=\sqrt{35^2+12^2}=\sqrt{1369}=37\,\mathrm{N}`, en: 'Take the positive square root to find the magnitude.', zh: '取正平方根，求得合力大小。' },
    ],
  },
]

// M1 Knowledge Notes, §4.2, PDF page 16.
export const limitingEquilibriumQuestions: MotionQuestion[] = [
  {
    id: 'm1-friction-04',
    title: 'Distinguish actual friction from its maximum',
    prompt: tex`A box remains at rest on a rough horizontal table while it is pulled horizontally to the right by a force of $7\,\mathrm{N}$. Apart from the pull and friction, no horizontal forces act. The normal reaction is $30\,\mathrm{N}$ and the coefficient of friction is $\dfrac{1}{3}$.`,
    parts: [{
      prompt: 'What is the magnitude of the frictional force?',
      choices: [tex`$10\,\mathrm{N}$`, tex`$7\,\mathrm{N}$`, tex`$0\,\mathrm{N}$`, tex`$3\,\mathrm{N}$`],
      answer: 1,
      feedback: ['Use horizontal equilibrium to find how much friction is needed, then check the maximum.', '先用水平方向平衡求所需的静摩擦力，再与上限比较。'],
      choiceFeedback: {
        0: ['This is the maximum possible static friction. How much friction is needed to balance the actual pull?', '这是静摩擦力可以达到的上限。平衡实际拉力需要多大的摩擦力？'],
        2: ['A box at rest has zero resultant force. Friction balances the horizontal pull.', '物块静止时合力为零。需要摩擦力平衡水平拉力。'],
        3: ['This is how much the pull could increase before the box starts to slip. Balance the current pull to find the actual friction.', '这是物块滑动前拉力还能增加的量。求实际摩擦力时，应平衡当前的拉力。'],
      },
    }],
    hint: ['Take rightwards as positive. The only two horizontal forces must balance.', '取向右为正。水平方向只有两个力，它们必须平衡。'],
    steps: [
      { math: tex`7-F=0\quad\Rightarrow\quad F=7\,\mathrm{N}`, en: 'Friction acts to the left and balances the pull.', zh: '摩擦力向左，与向右的拉力平衡。' },
      { math: tex`F_{\max}=\mu R=\dfrac{1}{3}\cdot30=10\,\mathrm{N}`, en: 'The required $7\\,\\mathrm{N}$ is below this limit, so the box is in equilibrium below the point of slipping.', zh: '所需的 $7\\,\\mathrm{N}$ 小于这个上限，因此物块处于平衡，尚未达到滑动临界状态。' },
    ],
  },
  {
    id: 'm1-friction-05',
    title: 'Recognise when limiting friction applies',
    prompt: tex`A crate on a rough floor is about to slip. Write $F$ for the friction magnitude, $R$ for the positive normal reaction, and $\mu$ for the positive coefficient of friction.`,
    parts: [{
      prompt: 'Which relationship holds at this instant?',
      choices: [tex`$F=0$`, tex`$0<F<\mu R$`, tex`$F>\mu R$`, tex`$F=\mu R$`],
      answer: 3,
      feedback: ['“About to slip” describes a body still in equilibrium at the limit of static friction.', '“恰要滑动”表示物体仍处于平衡，但静摩擦力已达到上限。'],
      choiceFeedback: {
        0: ['A positive coefficient of friction and a positive normal reaction give a positive limiting friction.', '摩擦系数和支持力都为正，因此临界摩擦力也为正。'],
        1: ['Below the limit, more static friction is available. Does “about to slip” describe a value below the limit or at it?', '低于上限时，静摩擦力还可以增大。“恰要滑动”对应低于上限，还是正好达到上限？'],
        2: ['If equilibrium requires more than the limiting friction, static friction cannot maintain equilibrium.', '如果平衡所需的摩擦力超过上限，静摩擦力就无法维持平衡。'],
      },
    }],
    hint: ['“About to slip” is the wording for limiting equilibrium.', '“恰要滑动”是临界平衡的题干用语。'],
    steps: [
      { math: tex`0\leq F\leq\mu R`, en: 'In static equilibrium, the friction magnitude can take any required value within its limit.', zh: '在静止平衡时，静摩擦力可按平衡需要取上限以内的大小。' },
      { math: tex`F=F_{\max}=\mu R`, en: 'At the point of slipping, the friction magnitude reaches the upper limit.', zh: '恰要滑动时，摩擦力大小达到上限。' },
    ],
  },
  {
    id: 'm1-friction-06',
    title: 'Calculate the coefficient of friction at the point of slipping',
    prompt: tex`A crate of weight $36\,\mathrm{N}$ rests on a rough horizontal floor. An additional vertical force of $4\,\mathrm{N}$ acts downwards. A horizontal pull of $12\,\mathrm{N}$ to the left brings the crate to the point of slipping.`,
    workedForceDiagram: {
      positive: 'right',
      surface: 'floor',
      body: 'Crate',
      arrows: [
        { direction: 'up', label: 'R' },
        { direction: 'down', label: '36 N' },
        { direction: 'down', label: '4 N' },
        { direction: 'left', label: '12 N' },
        { direction: 'right', label: 'F' },
      ],
    },
    parts: [{
      prompt: 'Find the coefficient of friction between the crate and the floor.',
      answer: 0.3,
      feedback: ['Balance both downward forces to find the normal reaction. At the point of slipping, divide the required friction by the normal reaction.', '求支持力时要平衡两个向下的力。恰要滑动时，用所需摩擦力除以支持力。'],
    }],
    hint: ['Use vertical equilibrium to find $R$. Use horizontal equilibrium to find $F$ before applying limiting friction.', '用竖直方向平衡求 $R$，用水平方向平衡求 $F$，再代入临界摩擦力公式。'],
    steps: [
      { math: tex`R-36-4=0\quad\Rightarrow\quad R=40\,\mathrm{N}`, en: 'The normal reaction balances both downward forces.', zh: '支持力平衡两个向下的力。' },
      { math: tex`F-12=0\quad\Rightarrow\quad F=12\,\mathrm{N}`, en: 'At the point of slipping, the crate is still in equilibrium. Friction acts rightwards and balances the leftward pull.', zh: '恰要滑动时，物块仍处于平衡。摩擦力向右，平衡向左的拉力。' },
      { math: tex`\mu=\dfrac{F}{R}=\dfrac{12}{40}=\dfrac{3}{10}`, en: 'The friction is limiting, so use $F=\mu R$. The coefficient is dimensionless.', zh: '摩擦力达到上限，所以用 $F=\mu R$。摩擦系数无单位。' },
    ],
  },
]
