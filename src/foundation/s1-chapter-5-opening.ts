import type { FoundationSection } from './types.ts'

const tex = String.raw

export const s1Chapter5OpeningSections: readonly FoundationSection[] = [
  {
    id: 'factorials-and-counting',
    title: ['Factorials and the multiplication principle', '阶乘与乘法原理'],
    questions: [
      {
        id: 's1-foundation-5-zero-factorial-in-a-quotient',
        number: 1,
        skill: ['Evaluate a quotient involving zero factorial', '化简含零阶乘的商'],
        prompt: tex`Find the value of $\dfrac{4!}{3!\times0!}$.`,
        answer: {
          type: 'choice',
          options: ['Undefined', '$4$', '$1$', '$24$'],
          correct: 1,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`Use $0!=1$ and write $4!=4\times3!$.
Then $\dfrac{4!}{3!\times0!}=\dfrac{4\times3!}{3!\times1}=4$.`,
          tex`使用 $0!=1$，再把 $4!$ 写成 $4\times3!$。
于是 $\dfrac{4!}{3!\times0!}=\dfrac{4\times3!}{3!\times1}=4$。`,
        ],
        retry: ['Evaluate zero factorial first. Then write the numerator using the factorial in the denominator.',
          '先确定零的阶乘，再用分母中的阶乘表示分子。'],
        optionRetry: [
          [tex`The definition gives $0!=1$, so the denominator is non-zero. Simplify the quotient.`,
            tex`由定义 $0!=1$，所以分母非零。继续化简这个商。`],
          null,
          [tex`The factor $0!$ equals $1$. Keep the factor left over when you cancel $3!$.`,
            tex`$0!$ 等于 $1$。约去 $3!$ 时，保留剩下的因数。`],
          [tex`$24$ is the numerator. Simplify the denominator and divide by it.`,
            tex`$24$ 是分子的值。还要化简分母并作除法。`],
        ],
      },
      {
        id: 's1-foundation-5-pair-one-route-with-one-slot',
        number: 2,
        skill: ['Combine two consecutive choices', '用乘法原理计算两个阶段的选择'],
        context: tex`A visitor books one of $6$ guided routes and one of $4$ start times. All four times are available for every route.`,
        prompt: 'Which expression gives the number of possible bookings?',
        answer: {
          type: 'choice',
          options: [tex`$6+4$`, '$6^4$', '$4^6$', tex`$6\times4$`],
          correct: 3,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`Choose a route in $6$ ways. For each route, choose a start time in $4$ ways.
The number of bookings is $6\times4=24$.`,
          tex`有 $6$ 种路线可选。对于每条路线，都有 $4$ 个出发时间可选。
因此共有 $6\times4=24$ 种预订方式。`,
        ],
        retry: ['Fix one route and count its possible bookings. Apply the same count to each route.',
          '先固定一条路线，计算它对应的预订方式，再计入每条路线。'],
        optionRetry: [
          ['A complete booking contains both a route and a time. Pair each route with each available time.',
            '一次完整预订同时包括路线和时间。把每条路线与每个可用时间配对。'],
          ['This gives a separate route choice for every time. The visitor chooses a single time and a single route.',
            '这个式子会为每个时间分别安排一条路线。游客只选一个时间和一条路线。'],
          ['This gives a separate time choice for every route. Count the ways to choose just one route and one time.',
            '这个式子会为每条路线分别安排一个时间。只需选择一条路线与一个时间。'],
          null,
        ],
      },
      {
        id: 's1-foundation-5-cancel-a-factorial-quotient',
        number: 3,
        skill: ['Cancel the common factorial before calculating', '先约去公因式再计算阶乘商'],
        prompt: tex`Find the value of $\dfrac{9!}{6!}$.`,
        answer: { type: 'exact', expected: '504' },
        marks: 2,
        seconds: 45,
        solution: [
          tex`Write $9!=9\times8\times7\times6!$.
Cancel $6!$ to get $\dfrac{9!}{6!}=9\times8\times7=504$.`,
          tex`把 $9!$ 写成 $9\times8\times7\times6!$。
约去 $6!$，得到 $\dfrac{9!}{6!}=9\times8\times7=504$。`,
        ],
        retry: ['Expand the numerator until the denominator appears as a factor. Identify the factors that remain.',
          '展开分子，直到出现与分母相同的因式。约分后检查剩下的因数。'],
      },
    ],
  },
  {
    id: 'distinct-and-repeated-arrangements',
    title: ['Distinct and repeated objects', '不同对象与重复对象的排列'],
    questions: [
      {
        id: 's1-foundation-5-arrange-distinct-cards-of-shared-colours',
        number: 4,
        skill: ['Recognise distinct objects within the same category', '识别同类但可区分的对象'],
        context: 'There are five cards with different pictures. Three have green borders and two have gold borders.',
        prompt: 'Which expression counts the ways to arrange all the cards in a row?',
        answer: {
          type: 'choice',
          options: [tex`$3!\times2!$`, tex`$\dfrac{5!}{3!}$`, '$5!$', tex`$\dfrac{5!}{3!\times2!}$`],
          correct: 2,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`Every card has a different picture, so the five cards are distinguishable.
The numbers of choices from left to right are $5,4,3,2,1$, giving $5!=120$.`,
          tex`每张卡片的图案都不同，因此五张卡片都可以区分。
从左到右的放置方式依次有 $5,4,3,2,1$ 种，所以共有 $5!=120$ 种排列。`,
        ],
        retry: ['Decide whether the pictures still distinguish two cards with the same border colour.',
          '想一想，两张边框颜色相同的卡片能否用图案区分。'],
        optionRetry: [
          ['This counts swaps within two fixed sets of positions. The colours can be interleaved in the row.',
            '这个式子只计算两组卡片各自在固定位置内的调换。实际排列可以交错放置两种颜色的卡片。'],
          ['Swapping two green-bordered cards changes the sequence of pictures. Count those sequences separately.',
            '交换两张绿边卡片会改变图案的顺序，因此要把这两种排列分别计数。'],
          null,
          ['Dividing by both factorials would count only border-colour patterns. The pictures identify individual cards.',
            '同时除以两个阶乘只会数出边框颜色的排列。图案还能区分每一张卡片。'],
        ],
      },
      {
        id: 's1-foundation-5-correct-overcount-for-two-repeated-groups',
        number: 5,
        skill: ['Identify the factors for two groups of identical letters', '识别两类重复字母对应的除数'],
        context: tex`Seven tiles show $\mathrm{C},\mathrm{C},\mathrm{E},\mathrm{E},\mathrm{E},\mathrm{L},\mathrm{S}$. Tiles with the same letter are indistinguishable.`,
        prompt: 'Which expression counts the distinct strings formed using all seven tiles?',
        answer: {
          type: 'choice',
          options: [
            '$7!$', tex`$\dfrac{7!}{2!\times3!}$`, tex`$\dfrac{7!}{5!}$`, tex`$\dfrac{7!}{2!+3!}$`,
          ],
          correct: 1,
        },
        marks: 2,
        seconds: 55,
        solution: [
          tex`Start with $7!$ orders of separately labelled tiles.
Each visible string has $2!$ relabellings for the $\mathrm{C}$ tiles and $3!$ for the $\mathrm{E}$ tiles.
Divide by their product to get $\dfrac{7!}{2!\times3!}=420$.`,
          tex`先为七张字母牌分别加上临时标记，得到 $7!$ 种排列。
在同一个字母串内，$\mathrm{C}$ 的标记有 $2!$ 种交换方式，$\mathrm{E}$ 的标记有 $3!$ 种交换方式。
因此要除以两者的乘积，得到 $\dfrac{7!}{2!\times3!}=420$。`,
        ],
        retry: ['Count the possible relabellings within each repeated letter separately. Combine the two counts.',
          '先分别计算每种重复字母内部的标记交换数，再合并这两个计数。'],
        optionRetry: [
          ['This counts every tile as distinct. Two tiles with the same letter can be swapped without changing the string.',
            '这个式子把每张字母牌都当成不同对象。调换同一字母的两张牌后，读到的字母串仍相同。'],
          null,
          [tex`The five repeated tiles consist of two different letters. A $\mathrm{C}$ and an $\mathrm{E}$ cannot be interchanged while retaining the string.`,
            tex`五张重复牌分属两种字母。交换 $\mathrm{C}$ 和 $\mathrm{E}$ 会改变字母串。`],
          ['For each relabelling of the C tiles, all E relabellings can also occur within the same string.',
            '每一种 C 牌的标记排法都能与 E 牌的每一种标记排法配对，字母串不变。'],
        ],
      },
      {
        id: 's1-foundation-5-count-a-row-of-identical-markers',
        number: 6,
        skill: ['Count arrangements when only colour distinguishes markers', '计算只以颜色区分的标记排列'],
        context: 'A display uses six markers in a row. Three are amber, two are violet and one is green. Markers of the same colour are identical.',
        prompt: 'Find the number of different arrangements of all six markers.',
        answer: { type: 'exact', expected: '60' },
        marks: 2,
        seconds: 55,
        solution: [
          tex`There are $6!$ orders if all six markers have separate labels.
Each colour pattern is counted $3!\times2!$ times, from swaps within the amber and violet groups.
The number of arrangements is $\dfrac{6!}{3!\times2!}=60$.`,
          tex`若六个标记各有独立标签，则有 $6!$ 种排列。
只交换同色标记的标签不改变颜色顺序。同一颜色顺序被计入 $3!\times2!$ 次。
所以共有 $\dfrac{6!}{3!\times2!}=60$ 种排列。`,
        ],
        retry: ['Start with six separately labelled markers. Count how many swaps of labels keep one colour pattern unchanged.',
          '先设六个标记各有标签。再数有多少种标签交换能保留同一颜色顺序。'],
      },
    ],
  },
  {
    id: 'restricted-linear-arrangements',
    title: ['Position restrictions, blocks and complements', '位置限制、捆绑法与补集'],
    questions: [
      {
        id: 's1-foundation-5-place-one-object-at-either-end',
        number: 7,
        skill: ['Count both choices of an end position', '分两种端点位置计数'],
        context: 'Seven distinct ornaments are arranged in a row. A specified ornament must be at one end.',
        prompt: 'Which expression counts the allowed arrangements?',
        answer: {
          type: 'choice',
          options: [tex`$7!-2\times6!$`, '$6!$', tex`$2\times7!$`, tex`$2\times6!$`],
          correct: 3,
        },
        marks: 2,
        seconds: 50,
        solution: [
          tex`Choose the left or right end for the specified ornament. These two cases are disjoint.
In each case the other six ornaments can be arranged in $6!$ ways, giving $2\times6!=1440$.`,
          tex`把指定饰品放在左端或右端。这两种情况互不重叠。
每种情况都可将其余六个饰品排列成 $6!$ 种，共有 $2\times6!=1440$ 种。`,
        ],
        retry: ['Place the specified ornament first. Count the remaining orders for each of its possible positions.',
          '先放指定饰品，再分别计算它处于每个允许位置时其余饰品的排法。'],
        optionRetry: [
          ['This removes the arrangements with the ornament at an end. Keep the two end cases.',
            '这个式子减去了指定饰品在两端的排法。题目需要保留这两种情况。'],
          ['This counts one chosen end. Include the other end as well.',
            '这个式子只数了一个指定端点。把另一端也计入。'],
          ['After choosing an end, its ornament already has a fixed position. Count the objects still free to arrange.',
            '选定一端后，指定饰品的位置已经固定。数一数还有几个饰品要排列。'],
          null,
        ],
      },
      {
        id: 's1-foundation-5-count-the-internal-orders-of-a-block',
        number: 8,
        skill: ['Count the available orders inside an adjacent pair', '计入相邻两对象在组合块内的顺序'],
        context: tex`Six different posters are arranged in a row. Posters $\mathrm{F}$ and $\mathrm{G}$ must be next to each other.`,
        prompt: 'Which expression counts the allowed arrangements?',
        answer: {
          type: 'choice',
          options: [tex`$2\times5!$`, '$5!$', '$6!$', tex`$2\times4!$`],
          correct: 0,
        },
        marks: 2,
        seconds: 50,
        solution: [
          tex`Treat $\mathrm{F}$ and $\mathrm{G}$ as one block. The block and the four other posters make five units.
Each of the $5!$ unit orders has two orders inside the block. The count is $2\times5!=240$.`,
          tex`把 $\mathrm{F}$ 和 $\mathrm{G}$ 捆绑成一块。该块和另外四张海报一共是五个单位。
每种单位排列都有两种块内顺序，因此共有 $2\times5!=240$ 种。`,
        ],
        retry: ['Count the units after making the block. Then check how many orders are possible inside it.',
          '先数捆绑后的排列单位，再检查块内有几种顺序。'],
        optionRetry: [
          null,
          [tex`The five units are right. Include the two orders $\mathrm{FG}$ and $\mathrm{GF}$ inside the block.`,
            tex`五个单位数对了。还要计入块内的两种顺序 $\mathrm{FG}$ 和 $\mathrm{GF}$。`],
          ['This counts every order of the six posters. Group the required adjacent pair before counting.',
            '这个式子把六张海报的所有顺序都算了进去。先把必须相邻的两张合成一块。'],
          ['The four other posters can be permuted. The block itself also has a position among them.',
            '另外四张海报可以排列。组合块本身在这些单位之间也有可选的位置。'],
        ],
      },
      {
        id: 's1-foundation-5-exclude-one-block-of-three',
        number: 9,
        skill: ['Use a complement to exclude an entire consecutive group', '用补集排除整个小组连续相邻的情况'],
        context: 'Six distinct performers line up. Three specified performers must not occupy three consecutive positions.',
        prompt: 'Find the number of allowed line-ups.',
        answer: { type: 'exact', expected: '576' },
        marks: 3,
        seconds: 80,
        solution: [
          tex`There are $6!=720$ unrestricted line-ups.
The excluded case has the three specified performers together as one block. The block and the other three people have $4!$ unit orders.
The three people inside the block have $3!$ orders, so the count is $720-4!\times3!=576$.`,
          tex`不限位置的排法有 $6!=720$ 种。
要排除的情况是三位指定表演者占据三个连续位置。把他们视为一块，再和其余三人一起排列，有 $4!$ 种单位顺序。
块内三个人还有 $3!$ 种顺序，因此所求为 $720-4!\times3!=576$。`,
        ],
        retry: ['Count all line-ups, then remove the case in which the specified three form one block.',
          '先计算所有排法，再减去三位指定表演者合成一个组合块的排法。'],
      },
    ],
  },
]
