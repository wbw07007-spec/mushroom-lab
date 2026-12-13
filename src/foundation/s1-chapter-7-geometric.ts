import type { FoundationSection } from './types.ts'

const tex = String.raw

export const s1GeometricSections: readonly FoundationSection[] = [
  {
    id: 'geometric-first-success',
    title: ['First success in a geometric model', '几何模型与首次成功'],
    questions: [
      {
        id: 's1-foundation-7-geometric-support-starts-at-one',
        number: 13,
        skill: ['Identify the possible first-success trial numbers', '确定首次成功的试验次数可以取哪些值'],
        context: tex`A test rig repeatedly attempts to read a tag until it gets a valid reading. The attempts are independent and each has the same probability $\dfrac{1}{5}$ of a valid reading. Let $T$ be the number of attempts up to and including the first valid reading.`,
        prompt: tex`Which list contains all possible values of $T$?`,
        answer: {
          type: 'choice',
          options: [tex`$0,1,2,\ldots$`, tex`$1,2,3,\ldots$`, tex`$1,2,3,4,5$`, tex`$0,1$`],
          correct: 1,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`If the first attempt succeeds, then $T=1$ because the successful attempt is included.
For any positive integer $t$, the first $t-1$ attempts can fail and the $t$th can succeed. The possible values are $1,2,3,\ldots$.`,
          tex`如果第一次就成功，则 $T=1$，因为成功的那一次也要计入。
对于任意正整数 $t$，前 $t-1$ 次都可能失败，第 $t$ 次才成功。因此 $T$ 可取 $1,2,3,\ldots$。`,
        ],
        retry: ['Count the attempts in a run that succeeds immediately. Then ask whether the process has a fixed upper limit.',
          '先数一数一次就成功时一共试了几次，再判断试验次数是否有固定上限。'],
        optionRetry: [
          ['Zero would be possible when counting failures. The variable includes the attempt that succeeds.',
            '如果数的是失败次数，才可能取零。这里也计入成功的那一次。'],
          null,
          [tex`A success probability of $\dfrac{1}{5}$ does not cap the number of attempts at five. Any finite number of initial failures is possible.`,
            tex`成功概率为 $\dfrac{1}{5}$ 并不意味着最多试五次。开始时可能连续失败任意有限次数。`],
          ['Zero and one can code a single outcome. This variable counts how many attempts the whole process takes.',
            '零和一可以表示单次试验的两种结果。这里的变量记录整个过程试了几次。'],
        ],
      },
      {
        id: 's1-foundation-7-geometric-first-success-point-expression',
        number: 14,
        skill: ['Select the probability of a first success on a specified trial', '选出恰在指定次数首次成功的概率'],
        context: tex`A player attempts a target challenge repeatedly. The attempts are independent and the probability of hitting the target is $\dfrac{1}{4}$ each time.`,
        prompt: 'Which expression gives the probability that the first hit is on the fifth attempt?',
        answer: {
          type: 'choice',
          options: [
            tex`$\left(\dfrac{3}{4}\right)^5$`,
            tex`$5\left(\dfrac{3}{4}\right)^4\left(\dfrac{1}{4}\right)$`,
            tex`$\left(\dfrac{3}{4}\right)^4\left(\dfrac{1}{4}\right)$`,
            tex`$\left(\dfrac{3}{4}\right)^4$`,
          ],
          correct: 2,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`The attempts must be four misses followed by one hit.
By independence, the probability of that ordered sequence is $\left(\dfrac{3}{4}\right)^4\left(\dfrac{1}{4}\right)$.`,
          tex`前四次必须未击中，第五次必须击中。
各次试验相互独立，所以这个固定顺序的概率为 $\left(\dfrac{3}{4}\right)^4\left(\dfrac{1}{4}\right)$。`,
        ],
        retry: ['Write the outcomes of attempts one to five in order. Multiply their probabilities.',
          '按顺序写出第一次到第五次的结果，再把各自的概率相乘。'],
        optionRetry: [
          ['This makes all five attempts misses. A first hit on the fifth attempt requires that attempt to succeed.',
            '这表示五次都未击中。第五次首次击中时，第五次必须成功。'],
          ['Multiplying by five treats all five hit positions as possible. Here the hit is fixed in the last position.',
            '乘五相当于允许击中出现在五个位置中的任何一个。本题已固定击中发生在最后一次。'],
          null,
          ['This counts four initial misses and leaves the fifth attempt unspecified. Include the probability of a hit on the fifth.',
            '这里只计了前四次未击中，第五次的结果还未限定。应乘上第五次击中的概率。'],
        ],
      },
      {
        id: 's1-foundation-7-geometric-no-success-through-four',
        number: 15,
        skill: ['Find a geometric upper-tail probability', '计算几何分布的上尾概率'],
        context: tex`A signal checker sends short pulses until it receives the first reply. The pulses give independent outcomes, each with probability $\dfrac{1}{3}$ of receiving a reply. Let $T$ count pulses up to and including the first reply.`,
        prompt: tex`Find $P(T>4)$. Give your answer exactly.`,
        answer: { type: 'exact', expected: '16/81' },
        marks: 2,
        seconds: 55,
        solution: [
          tex`$T>4$ means the first four pulses all receive no reply. The outcome of pulse five is unrestricted.
By independence, $P(T>4)=\left(\dfrac{2}{3}\right)^4=\dfrac{16}{81}$.`,
          tex`$T>4$ 表示前四次发送都没有收到回复。第五次的结果不受限制。
各次结果独立，所以 $P(T>4)=\left(\dfrac{2}{3}\right)^4=\dfrac{16}{81}$。`,
        ],
        retry: ['Determine which pulses must receive no reply. Multiply only the probabilities of those required outcomes.',
          '先确定哪些次发送必须没有回复，只把这些必要结果的概率相乘。'],
      },
    ],
  },
  {
    id: 'geometric-boundaries-and-assumptions',
    title: ['Geometric boundaries and model assumptions', '几何分布边界与模型检验'],
    questions: [
      {
        id: 's1-foundation-7-geometric-strict-lower-tail',
        number: 16,
        skill: ['Translate a strict lower tail into a complement', '用补事件处理严格小于的边界'],
        context: tex`An operator checks separate sensor readings until the first usable one. On each independent check the probability of an unusable reading is $q$, where $0<q<1$. The random variable $T$ counts checks up to and including the first usable reading.`,
        prompt: tex`Which formula gives $P(T<6)$ for all $q$ in this model?`,
        answer: {
          type: 'choice',
          options: [tex`$1-q^6$`, tex`$q^5$`, tex`$q^5(1-q)$`, tex`$1-q^5$`],
          correct: 3,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`$T<6$ means a usable reading occurs within the first five checks.
The complement is that all five are unusable. Thus $P(T<6)=1-q^5$.`,
          tex`$T<6$ 表示前五次检查内已经出现可用读数。
补事件为前五次全部不可用。因此 $P(T<6)=1-q^5$。`,
        ],
        retry: ['Identify the last check included by “fewer than six”. Then express the event that every included check fails.',
          '先确定「少于六次」包含到第几次，再写出这些检查全部失败的事件。'],
        optionRetry: [
          ['This includes a first usable reading on the sixth check. The inequality is strict.',
            '这个式子将第六次才出现可用读数的情况也计入了。题目用的是严格不等号。'],
          ['This is the probability that all of the first five checks fail. The question asks for its complement.',
            '这是前五次都失败的概率。题目所求是它的补事件。'],
          ['This is a first usable reading on the sixth check. Which exact check numbers are included by the question?',
            '这是第六次才出现可用读数的概率。请重新判断题目包含哪些具体的检查次数。'],
          null,
        ],
      },
      {
        id: 's1-foundation-7-geometric-changing-chance-without-replacement',
        number: 17,
        skill: ['Check the constant-probability assumption when sampling', '检验抽取时的成功概率是否恒定'],
        context: 'A tray contains four marked tiles and six unmarked tiles. A tile is drawn at random from those remaining. After an unmarked tile is drawn it is set aside, and the next draw is made. The process stops at the first marked tile.',
        prompt: 'Why is a geometric distribution unsuitable for the number of draws?',
        answer: {
          type: 'choice',
          options: [
            'An unmarked draw decreases the chance of a marked tile on the next draw.',
            'The chance stays constant because all four marked tiles are still present.',
            'After an unmarked draw there are fewer tiles and the next chance of a marked tile increases.',
            'A variable that counts draws including the first success cannot take the value one.',
          ],
          correct: 2,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`On draw one, the probability of a marked tile is $\dfrac{4}{10}$.
After an unmarked draw it is $\dfrac{4}{9}$. Because the success probability changes, the geometric model does not apply.`,
          tex`第一次抽到有标记牌的概率为 $\dfrac{4}{10}$。
抽到无标记牌后，该概率变为 $\dfrac{4}{9}$。成功概率发生变化，所以不适用几何模型。`,
        ],
        retry: ['After an unmarked tile is removed, count the marked tiles and the total number of tiles again.',
          '取走一块无标记牌后，重新数一数有标记牌的数量和牌的总数。'],
        optionRetry: [
          ['All marked tiles remain and the total decreases. Compare the chance before and after an unmarked draw.',
            '有标记牌的数量不变，总数减少。比较抽到无标记牌之前和之后的成功概率。'],
          ['The marked count stays the same, but its proportion depends on the new total.',
            '有标记牌的数量确实没变，但它所占的比例取决于新的总数。'],
          null,
          ['Drawing a marked tile immediately gives a count of one. Check whether the chance on later draws is unchanged.',
            '第一次就抽到有标记牌时次数为一。应检查之后的每次抽取中成功概率是否不变。'],
        ],
      },
      {
        id: 's1-foundation-7-geometric-minimum-trials-strict-bound',
        number: 18,
        skill: ['Find the minimum trial limit for a strict probability target', '在严格概率条件下求最少试验次数'],
        context: tex`A controller sends independent pulses. Each pulse has probability $\dfrac{1}{4}$ of receiving a reply. Let $T$ count the pulses up to and including the first reply.`,
        prompt: tex`Find the least positive integer $n$ for which $P(T>n)<\dfrac{81}{256}$.`,
        answer: { type: 'number', expected: 5 },
        marks: 3,
        seconds: 70,
        solution: [
          tex`The event $T>n$ means no reply on the first $n$ pulses. Thus $P(T>n)=\left(\dfrac{3}{4}\right)^n$, which decreases as $n$ increases.
At $n=4$ the probability is exactly $\left(\dfrac{3}{4}\right)^4=\dfrac{81}{256}$.
At $n=5$ it falls to $\dfrac{243}{1024}<\dfrac{81}{256}$, so the least $n$ is $5$.`,
          tex`$T>n$ 表示前 $n$ 次脉冲都没有收到回复。因此 $P(T>n)=\left(\dfrac{3}{4}\right)^n$，且随 $n$ 增大而减小。
当 $n=4$ 时，概率恰为 $\left(\dfrac{3}{4}\right)^4=\dfrac{81}{256}$。
当 $n=5$ 时，概率降为 $\dfrac{243}{1024}<\dfrac{81}{256}$，所以最小的 $n$ 为 $5$。`,
        ],
        retry: [tex`Write the probability of receiving no reply on the first $n$ pulses. Check the adjacent integers at the boundary and whether equality is allowed.`,
          tex`写出前 $n$ 次脉冲均未收到回复的概率。核对分界处的相邻整数，并判断是否允许取等号。`],
      },
    ],
  },
  {
    id: 'geometric-expectation-and-mode',
    title: ['Geometric expectation and mode', '几何分布的期望与众数'],
    questions: [
      {
        id: 's1-foundation-7-geometric-interpret-a-mean',
        number: 19,
        skill: ['Interpret a geometric mean as a long-run average', '把几何分布的均值解释为长期平均次数'],
        context: tex`A model checks batches one by one until the first defective batch. Checks are independent and each batch is defective with probability $\dfrac{2}{7}$. Let $T$ count the batches checked, including the first defective batch.`,
        prompt: tex`Which statement correctly interprets $E(T)=3.5$?`,
        answer: {
          type: 'choice',
          options: [
            'The fourth batch is always the first defective one.',
            'Across many repetitions, the average number of batches checked approaches 3.5.',
            'A completed run must have exactly three or four checks.',
            'Over repeated runs the first defective batch always occurs at the most likely check number, which is 3.5.',
          ],
          correct: 1,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`For this geometric model, $E(T)=\dfrac{1}{p}=\dfrac{7}{2}=3.5$.
Each completed run has an integer check count. The average of the counts over many repetitions approaches $3.5$.`,
          tex`在这个几何模型中，$E(T)=\dfrac{1}{p}=\dfrac{7}{2}=3.5$。
每轮完成时的检查次数都是整数。重复许多轮后，检查次数的平均值趋近于 $3.5$。`,
        ],
        retry: ['Think about the average of the check counts from many completed runs.',
          '想一想对许多轮已经完成的检查次数取平均，结果代表什么。'],
        optionRetry: [
          ['Rounding the mean gives an integer, but it cannot tell you the outcome of an individual run.',
            '把均值取整可以得到一个整数，但它不能预测某一轮必然出现的结果。'],
          null,
          ['Other positive check counts are possible. The mean describes the results across repetitions.',
            '检查次数也可能是其他正整数。均值描述的是多次重复试验的总体情况。'],
          ['A most likely value must be a possible integer check count. Expected value and mode answer different questions.',
            '最可能的次数必须是可以出现的整数。期望和众数回答的问题不同。'],
        ],
      },
      {
        id: 's1-foundation-7-geometric-mode-of-first-success',
        number: 20,
        skill: ['Identify the mode of a geometric waiting time', '确定几何分布等待次数的众数'],
        context: tex`A prototype is tested independently on repeated runs. Its probability of passing each run is $\dfrac{3}{10}$. Let $T$ be the run number of the first pass.`,
        prompt: tex`Find the mode of $T$.`,
        answer: { type: 'choice', options: [tex`$0$`, tex`$3$`, tex`$\dfrac{10}{3}$`, tex`$1$`], correct: 3 },
        marks: 1,
        seconds: 45,
        solution: [
          tex`$P(T=1)=\dfrac{3}{10}$.
Moving the first pass one run later introduces an extra failure factor of $\dfrac{7}{10}$. The probabilities therefore decrease from $T=1$, so the mode is $1$.`,
          tex`$P(T=1)=\dfrac{3}{10}$。
首次通过每晚一次，就多乘一个失败概率 $\dfrac{7}{10}$。所以概率从 $T=1$ 起递减，众数为 $1$。`,
        ],
        retry: ['Compare the first two point probabilities. Ask what changes when a first pass is delayed by another run.',
          '比较前两个点概率。想一想首次通过每推迟一次，概率会怎样变化。'],
        optionRetry: [
          ['A pass cannot occur before the first run. Compare the probabilities for the positive run numbers.',
            '通过不可能发生在第一次试验之前。应比较正整数试验次数的概率。'],
          ['A rounded expectation need not be the most likely outcome. Compare the point probabilities.',
            '将期望取整不一定得到最可能的值。请比较各个点概率。'],
          ['This is the expectation. The mode is the run number with the highest probability.',
            '这是期望。众数是概率最大的试验次数。'],
          null,
        ],
      },
      {
        id: 's1-foundation-7-geometric-recover-probability-from-mean',
        number: 21,
        skill: ['Find the success probability from a geometric mean', '由几何分布的均值求单次成功概率'],
        context: tex`A drone independently attempts to register a marker on each pass, with the same probability $p$ on each attempt. It keeps trying until the first registration. The expected number of attempts, including the successful one, is $4.5$.`,
        prompt: tex`Find $p$. Give your answer exactly.`,
        answer: { type: 'exact', expected: '2/9' },
        marks: 2,
        seconds: 50,
        solution: [
          tex`Let $T$ count attempts up to and including the first success. Then $E(T)=\dfrac{1}{p}$.
Hence $\dfrac{1}{p}=4.5=\dfrac{9}{2}$, so $p=\dfrac{2}{9}$.`,
          tex`设 $T$ 为截至首次成功的试验次数，包含成功的那次。则 $E(T)=\dfrac{1}{p}$。
因此 $\dfrac{1}{p}=4.5=\dfrac{9}{2}$，所以 $p=\dfrac{2}{9}$。`,
        ],
        retry: ['Write the expression for the mean in terms of the success probability. Then solve the resulting equation.',
          '先用单次成功概率写出期望，再解所得方程。'],
      },
    ],
  },
]
