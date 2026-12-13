import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, PDF pages 60–61, section 10.1.
export const p3Chapter10: FoundationChapter = {
  number: 10,
  title: ['Differential equations', '微分方程'],
  sections: [
    {
      id: 'separating-the-variables',
      title: ['Separating the variables', '分离变量'],
      questions: [
        {
          id: 'p3-foundation-10-separate-product',
          number: 1,
          skill: ['Put each variable with its own differential', '将每个变量与对应的微分放在同一边'],
          context: tex`Consider $\dfrac{\mathrm{d}y}{\mathrm{d}x}=(3x-1)(y+2)$ on a branch with $y>-2$.`,
          prompt: 'Which equation has the variables separated?',
          answer: {
            type: 'choice',
            options: [
              tex`$(y+2)\,\mathrm{d}y=(3x-1)\,\mathrm{d}x$`,
              tex`$\dfrac{\mathrm{d}y}{y+2}=(3x-1)\,\mathrm{d}x$`,
              tex`$\dfrac{\mathrm{d}x}{y+2}=(3x-1)\,\mathrm{d}y$`,
              tex`$\mathrm{d}y=(3x-1)(y+2)\,\mathrm{d}x$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The factor $y+2$ is positive on this branch, so divide by it.
This gives $\dfrac{\mathrm{d}y}{y+2}=(3x-1)\,\mathrm{d}x$. Each side now involves just one variable and its differential.`,
            tex`在这个分支上，$y+2$ 为正，可以两边同除以 $y+2$。
得到 $\dfrac{\mathrm{d}y}{y+2}=(3x-1)\,\mathrm{d}x$。等式每边只含一个变量及其对应的微分。`,
          ],
          retry: [
            tex`Isolate the factors in $y$ with $\mathrm{d}y$. What operation removes $y+2$ from the right-hand side?`,
            tex`把含 $y$ 的因子移到 $\mathrm{d}y$ 一边。要从右边消去 $y+2$，应做什么运算？`,
          ],
          optionRetry: [
            [tex`$y+2$ multiplies $3x-1$ in the original equation. Divide by $y+2$ to move the factor to the other side.`,
              tex`原式中 $y+2$ 与 $3x-1$ 相乘。两边同除以 $y+2$，就能把这个因子移到另一边。`],
            null,
            [tex`Pair the terms in $y$ with $\mathrm{d}y$ and the terms in $x$ with $\mathrm{d}x$.`,
              tex`含 $y$ 的项应与 $\mathrm{d}y$ 放在一起，含 $x$ 的项应与 $\mathrm{d}x$ 放在一起。`],
            [tex`The rearrangement is equivalent to the original equation. Separate the remaining factor $y+2$ from the terms in $x$.`,
              tex`这个式子与原方程等价。下一步还需要把 $y+2$ 与含 $x$ 的项分到不同的两边。`],
          ],
        },
        {
          id: 'p3-foundation-10-find-constant-solutions',
          number: 2,
          skill: ['Find constant solutions before dividing by a factor', '除以含因变量的因子前检查常数解'],
          prompt: tex`Which option gives all constant solutions of $\dfrac{\mathrm{d}y}{\mathrm{d}x}=x(y^2-9)$?`,
          answer: {
            type: 'choice',
            options: [tex`$y=3$ only`, tex`$y=0$ only`, 'There are no constant solutions.', tex`$y=-3$ and $y=3$`],
            correct: 3,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`A constant $y$ has derivative zero for every $x$. For $x(y^2-9)$ to vanish for every $x$, require $y^2-9=0$.
Both $y=-3$ and $y=3$ make the original right-hand side zero for all $x$.`,
            tex`若 $y$ 为常数，则导数对所有 $x$ 都等于零。要让 $x(y^2-9)$ 恒为零，需满足 $y^2-9=0$。
$y=-3$ 和 $y=3$ 都使原方程右边恒为零。`,
          ],
          retry: [
            tex`Set the derivative equal to zero. Which values of $y$ make the right-hand side zero even when $x\ne 0$?`,
            tex`令导数等于零。即使 $x\ne 0$，哪些 $y$ 值仍能使方程右边等于零？`,
          ],
          optionRetry: [
            [tex`$3$ is one square root of $9$. Check the other square root in $y^2-9$.`,
              tex`$3$ 是 $9$ 的一个平方根。把另一个平方根代入 $y^2-9$ 检查一下。`],
            [tex`When $y=0$, the right-hand side equals $-9x$. Check whether it stays zero for all $x$.`,
              tex`当 $y=0$ 时，右边等于 $-9x$。检查它是否对所有 $x$ 都等于零。`],
            [tex`Before dividing by $y^2-9$, check which constant values of $y$ make that factor zero.`,
              tex`除以 $y^2-9$ 之前，先找出使这个因子等于零的 $y$ 值。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-10-evaluate-particular-solution',
          number: 3,
          skill: ['Use the initial condition to evaluate a particular solution', '用初始条件求特解在指定点的值'],
          context: tex`A solution of $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{4x}{2y+1}$ satisfies $y(1)=2$ and remains on the branch $y>-\dfrac{1}{2}$.`,
          prompt: tex`Find the value of $y(2)$.`,
          answer: { type: 'exact', expected: '3' },
          marks: 4,
          seconds: 95,
          solution: [
            tex`Separate the variables and integrate $(2y+1)\,\mathrm{d}y=4x\,\mathrm{d}x$ to get $y^2+y=2x^2+C$.
At $x=1$, $y=2$, so $4+2=2+C$ and $C=4$.
At $x=2$, $y^2+y=12$. Thus $(y-3)(y+4)=0$.
Only $y=3$ satisfies the stated condition $y>-\dfrac{1}{2}$, so $y(2)=3$.`,
            tex`分离变量得 $(2y+1)\,\mathrm{d}y=4x\,\mathrm{d}x$。两边积分得 $y^2+y=2x^2+C$。
把 $x=1$、$y=2$ 代入，得 $4+2=2+C$，所以 $C=4$。
当 $x=2$ 时，$y^2+y=12$，即 $(y-3)(y+4)=0$。
只有 $y=3$ 满足给定条件 $y>-\dfrac{1}{2}$，所以 $y(2)=3$。`,
          ],
          retry: [
            tex`Use $y(1)=2$ after integrating. After substituting $x=2$, check each root against the stated branch.`,
            tex`积分后用 $y(1)=2$ 确定常数。代入 $x=2$ 解出根后，逐一检查它们是否满足题给的分支条件。`,
          ],
        },
      ],
    },
    {
      // P3 Knowledge Notes, §10.2, PDF page 62.
      id: 'differential-equation-models',
      title: ['Differential equation models', '微分方程建模'],
      questions: [
        {
          id: 'p3-foundation-10-model-cooling-rate',
          number: 4,
          skill: ['Form a differential equation from a cooling rate', '根据冷却速率列微分方程'],
          context: tex`A liquid has temperature $T$ in degrees Celsius, in a room kept at $18^\circ\mathrm{C}$. While $T>18$, the temperature decreases at a rate proportional to the difference between $T$ and $18$. The time is $t$ minutes and $k$ is a positive constant.`,
          prompt: 'Which differential equation models the temperature?',
          answer: {
            type: 'choice',
            options: [
              tex`$\dfrac{\mathrm{d}T}{\mathrm{d}t}=k(T-18)$`,
              tex`$\dfrac{\mathrm{d}T}{\mathrm{d}t}=-kT$`,
              tex`$\dfrac{\mathrm{d}T}{\mathrm{d}t}=-k(T-18)$`,
              tex`$\dfrac{\mathrm{d}T}{\mathrm{d}t}=-k(T+18)$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The temperature difference is $T-18$, which is positive on the stated range.
The rate has magnitude $k(T-18)$. Since the temperature decreases, $\dfrac{\mathrm{d}T}{\mathrm{d}t}=-k(T-18)$.`,
            tex`温差为 $T-18$，在给定范围内为正。
变化率的大小为 $k(T-18)$。因为温度在下降，所以 $\dfrac{\mathrm{d}T}{\mathrm{d}t}=-k(T-18)$。`,
          ],
          retry: [
            tex`Write the temperature difference first. Then decide the sign of the rate while the liquid is warmer than the room.`,
            tex`先写出温差。再判断液体温度高于室温时，温度变化率的正负。`,
          ],
          optionRetry: [
            [tex`The temperature difference is positive, so this rate would make the liquid warmer. What sign gives cooling?`,
              tex`温差为正，这个变化率会使液体升温。要让液体降温，变化率应取什么符号？`],
            [tex`This uses the liquid temperature itself. Write its difference from the room temperature.`,
              tex`这里用的是液体温度本身。请写出它与室温的差。`],
            null,
            [tex`The rate depends on a temperature difference. What should the bracket give when $T=18$?`,
              tex`变化率取决于温差。当 $T=18$ 时，括号内应等于多少？`],
          ],
        },
        {
          id: 'p3-foundation-10-initial-mass-sets-multiplier',
          number: 5,
          skill: ['Use an initial value to find an exponential multiplier', '用初始值求指数模型的常数因子'],
          context: tex`A substance has mass $M=Ae^{-kt}$ grams after $t$ hours, where $A$ and $k$ are positive constants. Initially its mass is $72$ grams.`,
          prompt: tex`Find $A$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$0$`,
              tex`$72$`,
              tex`$72e^k$`,
              tex`$\dfrac{72}{k}$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 30,
          solution: [
            tex`Initially $t=0$, so $72=Ae^{-k(0)}=A$.
Therefore $A=72$.`,
            tex`初始时刻 $t=0$，所以 $72=Ae^{-k(0)}=A$。
因此 $A=72$。`,
          ],
          retry: [
            tex`Substitute the initial time and its corresponding mass into the model.`,
            tex`把初始时刻及其对应的质量代入模型。`,
          ],
          optionRetry: [
            [tex`At the initial time the exponent is zero. Evaluate $e^0$ before solving for $A$.`,
              tex`初始时刻的指数为零。先算出 $e^0$，再求 $A$。`],
            null,
            [tex`This would follow from a mass of $72$ at $t=1$. Which time does “initially” refer to?`,
              tex`若 $t=1$ 时质量为 $72$，会得到这个结果。题目中的“初始时刻”对应哪个 $t$ 值？`],
            [tex`The given value is the mass. Apply it to $M$ at $t=0$.`,
              tex`题目给出的是质量。把它作为 $t=0$ 时的 $M$ 代入。`],
          ],
        },
        {
          id: 'p3-foundation-10-predict-temperature-from-cooling-model',
          number: 6,
          skill: ['Predict a temperature from an exponential cooling model', '用指数冷却模型预测温度'],
          context: tex`An object cools in a room kept at $16^\circ\mathrm{C}$. Its temperature $T$ is modelled by $T=16+Ae^{-kt}$, where $A,k>0$ and $t$ is time in minutes. Its temperature is $64^\circ\mathrm{C}$ at $t=0$ and $28^\circ\mathrm{C}$ at $t=6$.`,
          prompt: 'Find the temperature after 9 minutes. Enter its numerical value in degrees Celsius.',
          answer: { type: 'exact', expected: '22' },
          marks: 3,
          seconds: 80,
          solution: [
            tex`At $t=0$, $64=16+A$, so $A=48$.
At $t=6$, $28=16+48e^{-6k}$, giving $e^{-6k}=\dfrac{12}{48}=\dfrac{1}{4}$.
Taking the positive square root gives $e^{-3k}=\dfrac{1}{2}$, so $e^{-9k}=(e^{-3k})^3=\dfrac{1}{8}$.
At $t=9$, the temperature is $16+48\left(\dfrac{1}{8}\right)=22^\circ\mathrm{C}$.`,
            tex`当 $t=0$ 时，$64=16+A$，所以 $A=48$。
当 $t=6$ 时，$28=16+48e^{-6k}$，从而 $e^{-6k}=\dfrac{12}{48}=\dfrac{1}{4}$。
取正平方根，得 $e^{-3k}=\dfrac{1}{2}$，所以 $e^{-9k}=(e^{-3k})^3=\dfrac{1}{8}$。
当 $t=9$ 时，温度为 $16+48\left(\dfrac{1}{8}\right)=22^\circ\mathrm{C}$。`,
          ],
          retry: [
            tex`Find the factor by which the temperature difference above $16^\circ\mathrm{C}$ changes in six minutes. What is the factor for three minutes?`,
            tex`求六分钟里物体与 $16^\circ\mathrm{C}$ 室温之差缩小为原来的几分之几。再想一想三分钟对应的比例。`,
          ],
        },
      ],
    },
  ],
}
