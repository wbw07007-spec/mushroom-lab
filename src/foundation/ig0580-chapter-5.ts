import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const ig0580Chapter5: FoundationChapter = {
  number: 5,
  title: ["Mensuration", "度量"],
  sections: [
    {
      id: "metric-units",
      title: ["Metric units and conversions", "公制单位与换算"],
      notePage: 1,
      questions: [
        {
          id: "ig0580-foundation-5-convert-square-centimetres-to-square-metres",
          number: 1,
          skill: ["Convert areas using the squared length conversion", "用长度换算倍数的平方换算面积"],
          prompt: tex`Convert $38\,000\,\mathrm{cm^2}$ to square metres.`,
          answer: {
            type: 'choice',
            options: [
              tex`$380\,\mathrm{m^2}$`,
              tex`$38\,\mathrm{m^2}$`,
              tex`$3.8\,\mathrm{m^2}$`,
              tex`$0.38\,\mathrm{m^2}$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`$1\,\mathrm m=100\,\mathrm{cm}$, so $1\,\mathrm{m^2}=100^2\,\mathrm{cm^2}=10\,000\,\mathrm{cm^2}$.
Therefore $38\,000\div10\,000=3.8\,\mathrm{m^2}$.`,
            tex`$1\,\mathrm m=100\,\mathrm{cm}$，所以 $1\,\mathrm{m^2}=100^2\,\mathrm{cm^2}=10\,000\,\mathrm{cm^2}$。
因此 $38\,000\div10\,000=3.8\,\mathrm{m^2}$。`,
          ],
          retry: [
            "Write the number of square centimetres in one square metre before converting.",
            "先写出 1 平方米等于多少平方厘米，再换算。",
          ],
          optionRetry: [
            ["Dividing by 100 converts centimetres to metres in one dimension. An area has two dimensions.", "除以 100 是把一维长度从厘米换成米。面积有两个方向。"],
            ["Dividing by 1000 would move three places. Square the length factor of 100 to find how many places to move.", "除以 1000 会移动三位。把长度换算倍数 100 平方，判断该移动几位。"],
            null,
            ["Use a square that is 1 metre by 1 metre to count the square centimetres in a square metre.", "用边长为 1 米的正方形，计算 1 平方米等于多少平方厘米。"],
          ],
        },
        {
          id: "ig0580-foundation-5-convert-cubic-metres-to-litres",
          number: 2,
          skill: ["Convert cubic metres to litres", "将立方米换算成升"],
          prompt: tex`A tank holds $0.64\,\mathrm{m^3}$. What is the capacity in litres?`,
          answer: {
            type: 'choice',
            options: [
              "64 litres",
              "640 litres",
              "6400 litres",
              "640 000 litres",
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`$1\,\mathrm{m^3}=1000$ litres. Therefore $0.64\times1000=640$ litres.`,
            tex`$1\,\mathrm{m^3}$ 等于 $1000$ 升。所以容量为 $0.64\times1000=640$ 升。`,
          ],
          retry: [
            "A cubic metre contains 1000 litres. Work out the stated fraction of that amount.",
            "一立方米是 1000 升。算出题目所给的体积占它的多少。",
          ],
          optionRetry: [
            ["Using 100 would convert a length in metres to centimetres. Use the capacity in litres of a cubic metre.", "乘 100 是把长度从米换成厘米。这里需要使用 1 立方米等于多少升。"],
            null,
            ["Check the factor using the volume of a cube that is one metre on each edge.", "用棱长为 1 米的正方体来核对换算倍数。"],
            ["That value is the volume in cubic centimetres. One litre is 1000 cubic centimetres.", "这个数是以立方厘米为单位的体积。1 升等于 1000 立方厘米。"],
          ],
        },
        {
          id: "ig0580-foundation-5-convert-grams-to-kilograms",
          number: 3,
          skill: ["Convert grams to kilograms", "把克换算成千克"],
          prompt: tex`Convert $2475\,\mathrm g$ to kilograms. Enter the number of kilograms.`,
          answer: { type: "exact", expected: "2.475" },
          marks: 1,
          seconds: 32,
          solution: [
            tex`There are $1000$ grams in one kilogram. The mass is $2475\div1000=2.475\,\mathrm{kg}$.`,
            tex`$1$ 千克等于 $1000$ 克，所以质量为 $2475\div1000=2.475\,\mathrm{kg}$。`,
          ],
          retry: [
            "The number gets smaller when the same mass is measured in a larger unit.",
            "把同一质量换成更大的单位，数值会变小。",
          ],
        },
      ],
    },
    {
      id: "areas-of-basic-shapes",
      title: ["Area and perpendicular height", "面积与垂直高度"],
      notePage: 1,
      questions: [
        {
          id: "ig0580-foundation-5-use-perpendicular-height-in-triangle",
          number: 4,
          skill: ["Distinguish a sloping side from the perpendicular height", "区分斜边与垂直高"],
          prompt: tex`A triangle has a base of $14\,\mathrm{cm}$ and a perpendicular height of $12\,\mathrm{cm}$. One sloping side is $13\,\mathrm{cm}$. Find its area.`,
          answer: {
            type: 'choice',
            options: [
              tex`$91\,\mathrm{cm^2}$`,
              tex`$84\,\mathrm{cm^2}$`,
              tex`$168\,\mathrm{cm^2}$`,
              tex`$78\,\mathrm{cm^2}$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`$\dfrac12\times14\times12=84\,\mathrm{cm^2}$. The height is measured perpendicular to the $14\,\mathrm{cm}$ side.`,
            tex`$\dfrac12\times14\times12=84\,\mathrm{cm^2}$。这里的高垂直于 $14\,\mathrm{cm}$ 的底边。`,
          ],
          retry: [
            "Use the height that makes a right angle with the selected base.",
            "选用与指定底边成直角的高。",
          ],
          optionRetry: [
            ["That uses the sloping side as a height. Find the distance perpendicular to your chosen base.", "这个结果用了斜边作高。应使用与所选底边垂直的距离。"],
            null,
            ["Base times height gives the area of a parallelogram with those dimensions. A triangle has half that area.", "底乘高得到相同底和高的平行四边形面积。三角形面积是它的一半。"],
            ["The given height is perpendicular to the 14 cm base. Pair the base with the matching height.", "已知高垂直于 14 厘米的底边。用这条底边与对应的高配对。"],
          ],
        },
        {
          id: "ig0580-foundation-5-find-parallelogram-area",
          number: 5,
          skill: ["Choose base times perpendicular height for a parallelogram", "用底乘垂直高求平行四边形面积"],
          prompt: tex`A parallelogram has base $13\,\mathrm{cm}$, adjacent side $10\,\mathrm{cm}$ and perpendicular height $8\,\mathrm{cm}$. Find its area.`,
          answer: {
            type: 'choice',
            options: [
              tex`$130\,\mathrm{cm^2}$`,
              tex`$52\,\mathrm{cm^2}$`,
              tex`$104\,\mathrm{cm^2}$`,
              tex`$80\,\mathrm{cm^2}$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The area is base times perpendicular height, $13\times8=104\,\mathrm{cm^2}$.`,
            tex`面积等于底乘垂直高，为 $13\times8=104\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Imagine moving one triangular end to the other end to form a rectangle with the same base and height.",
            "想象把一端的三角形移到另一端，拼成具有相同底和高的长方形。",
          ],
          optionRetry: [
            ["The adjacent side is sloping. Use the perpendicular height.", "相邻边是斜的。应使用垂直高。"],
            ["Halving base times height gives a triangle. The full parallelogram needs both halves.", "底乘高再除以 2 得到三角形的面积。完整平行四边形包含两个这样的部分。"],
            null,
            ["The given height is relative to the 13 cm base. Check which side is paired with it.", "已知高对应 13 厘米的底边。检查哪条边要与这个高相乘。"],
          ],
        },
        {
          id: "ig0580-foundation-5-find-trapezium-area",
          number: 6,
          skill: ["Average the parallel sides before multiplying by the height", "用两条平行边的平均长乘以高"],
          prompt: tex`The parallel sides of a trapezium are $6\,\mathrm{cm}$ and $12\,\mathrm{cm}$. Their perpendicular distance is $5\,\mathrm{cm}$. Find its area.`,
          answer: { type: "exact", expected: "45", unit: "cm2" },
          marks: 2,
          seconds: 60,
          solution: [
            tex`The mean of the two parallel sides is $\dfrac{6+12}{2}=9\,\mathrm{cm}$.
The area is $9\times5=45\,\mathrm{cm^2}$.`,
            tex`两条平行边的平均长度为 $\dfrac{6+12}{2}=9\,\mathrm{cm}$。
所以面积为 $9\times5=45\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Average the two parallel lengths. Multiply by the perpendicular distance between them.",
            "先求两条平行边的平均长度，再乘两平行边之间的垂直距离。",
          ],
        },
      ],
    },
    {
      id: "compound-plane-shapes",
      title: ["Compound area and outer perimeter", "组合图形的面积与外周长"],
      notePage: 1,
      questions: [
        {
          id: "ig0580-foundation-5-choose-notched-area-calculation",
          number: 7,
          skill: ["Subtract a rectangular notch to obtain the remaining area", "减去长方形缺口求剩余面积"],
          prompt: "The outline encloses the part that remains. Which expression gives its area in square centimetres?",
          answer: {
            type: 'choice',
            options: [
              tex`$12\times9+3\times4$`,
              tex`$12\times9-4\times9$`,
              "$(12-3)(9-4)$",
              tex`$12\times9-3\times4$`,
            ],
            correct: 3,
          },
          figure: {
            type: "geometry-diagram",
            label: ["A rectangular outline with a rectangular notch cut from the top. Full width 12 cm, full height 9 cm, notch width 3 cm and depth 4 cm.", "长方形上方挖掉一个长方形缺口。原宽 12 厘米，原高 9 厘米，缺口宽 3 厘米、深 4 厘米。"],
            bounds: [-2, 14, -1.5, 10.3],
            segments: [
              { from: [0, 0], to: [12, 0] },
              { from: [12, 0], to: [12, 9] },
              { from: [12, 9], to: [8, 9] },
              { from: [8, 9], to: [8, 5] },
              { from: [8, 5], to: [5, 5] },
              { from: [5, 5], to: [5, 9] },
              { from: [5, 9], to: [0, 9] },
              { from: [0, 9], to: [0, 0] },
            ],
            labels: [
              { at: [6, -0.82], text: "12 cm" },
              { at: [-1.13, 4.5], text: "9 cm" },
              { at: [6.5, 5.6], text: "3 cm" },
              { at: [9.3, 7], text: "4 cm" },
            ],
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Complete the large rectangle, then subtract the notch. The area is $12\times9-3\times4=96\,\mathrm{cm^2}$.`,
            tex`先补成大长方形，再减去缺口面积。剩余面积为 $12\times9-3\times4=96\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Use a large rectangle and a single rectangular piece to represent the shape.",
            "把图形看成一个大长方形和一个长方形缺口。",
          ],
          optionRetry: [
            ["The notch is cut away. Decide whether its area should increase or decrease the large rectangle’s area.", "缺口被挖掉了。想一想它应使大长方形的面积增加还是减少。"],
            ["The removed rectangle has depth 4 and width 3. It does not extend the full height.", "挖掉的长方形深 4、宽 3，并没有贯穿整个高度。"],
            ["This shortens two entire sides. Only the small rectangle corresponding to the notch is removed.", "这个算式同时把两个整边缩短了。实际只挖掉缺口小长方形。"],
            null,
          ],
        },
        {
          id: "ig0580-foundation-5-exclude-a-shared-edge",
          number: 8,
          skill: ["Remove both copies of an internal shared edge from a perimeter sum", "从周长和中去掉两次计入的拼接边"],
          prompt: tex`Two rectangles have perimeters $22\,\mathrm{cm}$ and $18\,\mathrm{cm}$. They are joined along a shared edge segment of length $4\,\mathrm{cm}$. They do not overlap. Find the perimeter of the resulting shape.`,
          answer: {
            type: 'choice',
            options: [
              tex`$40\,\mathrm{cm}$`,
              tex`$36\,\mathrm{cm}$`,
              tex`$32\,\mathrm{cm}$`,
              tex`$44\,\mathrm{cm}$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Each original rectangle counted the $4\,\mathrm{cm}$ segment. It contributes nothing to the new outer boundary.
The perimeter is $22+18-2(4)=32\,\mathrm{cm}$.`,
            tex`两个原图形都计入了 $4\,\mathrm{cm}$ 的拼接边。它不属于新的外边界。
因此周长为 $22+18-2(4)=32\,\mathrm{cm}$。`,
          ],
          retry: [
            "When adding the two original perimeters, check how many times the joining edge was counted.",
            "检查把原来的两个周长相加时，拼接边被算了几次。",
          ],
          optionRetry: [
            ["Adding the two perimeters counts the joining edge twice. It is internal after joining.", "把两个周长相加会把拼接边计入两次。拼接后它在图形内部。"],
            ["This removes only one copy. The original two perimeters each contain that segment.", "这里仅去掉一次。原来两个图形的周长各自都计入了这条线段。"],
            null,
            ["The joining edge disappears from the boundary. The sum of the original perimeters should decrease.", "拼接边不再属于外边界。原周长之和应当减小。"],
          ],
        },
        {
          id: "ig0580-foundation-5-trace-notched-perimeter",
          number: 9,
          skill: ["Trace the full boundary, including the sides of a notch", "沿外边界计入缺口的两条边"],
          prompt: "Find the perimeter of the outlined shape.",
          answer: { type: "exact", expected: "50", unit: "cm" },
          figure: {
            type: "geometry-diagram",
            label: ["A rectangular outline with a rectangular notch cut from the top. Full width 12 cm, full height 9 cm, notch width 3 cm and depth 4 cm.", "长方形上方挖掉一个长方形缺口。原宽 12 厘米，原高 9 厘米，缺口宽 3 厘米、深 4 厘米。"],
            bounds: [-2, 14, -1.5, 10.3],
            segments: [
              { from: [0, 0], to: [12, 0] },
              { from: [12, 0], to: [12, 9] },
              { from: [12, 9], to: [8, 9] },
              { from: [8, 9], to: [8, 5] },
              { from: [8, 5], to: [5, 5] },
              { from: [5, 5], to: [5, 9] },
              { from: [5, 9], to: [0, 9] },
              { from: [0, 9], to: [0, 0] },
            ],
            labels: [
              { at: [6, -0.82], text: "12 cm" },
              { at: [-1.13, 4.5], text: "9 cm" },
              { at: [6.5, 5.6], text: "3 cm" },
              { at: [9.3, 7], text: "4 cm" },
            ],
          },
          marks: 3,
          seconds: 75,
          solution: [
            tex`The three horizontal edges across the top and notch total $12\,\mathrm{cm}$, the same as the lower edge.
Trace the vertical edges as well: $P=2(12)+2(9)+2(4)=50\,\mathrm{cm}$.`,
            tex`上方两段水平边与缺口的水平底边合计 $12\,\mathrm{cm}$，等于最下面一条边的长度。
再计入竖直边，周长为 $P=2(12)+2(9)+2(4)=50\,\mathrm{cm}$。`,
          ],
          retry: [
            "Trace the boundary with a finger. The notch adds two vertical segments to the outside of the original rectangle.",
            "沿边界描一圈。缺口在原大长方形周界上增加了两段竖直边。",
          ],
        },
      ],
    },
    {
      id: "circles-arcs-and-sectors",
      title: ["Circumference, arc length and sector area", "圆周长、弧长与扇形面积"],
      notePage: 2,
      questions: [
        {
          id: "ig0580-foundation-5-find-circumference-from-diameter",
          number: 10,
          skill: ["Use the diameter directly to find circumference", "用直径直接求圆周长"],
          prompt: tex`A circle has diameter $14\,\mathrm{cm}$. Find its circumference.`,
          answer: {
            type: 'choice',
            options: [
              tex`$28\pi\,\mathrm{cm}$`,
              tex`$14\pi\,\mathrm{cm}$`,
              tex`$49\pi\,\mathrm{cm}$`,
              tex`$7\pi\,\mathrm{cm}$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The circumference is $C=\pi d=14\pi\,\mathrm{cm}$.`,
            tex`圆周长为 $C=\pi d=14\pi\,\mathrm{cm}$。`,
          ],
          retry: [
            "Decide whether the given length is a radius or a diameter before substituting.",
            "代入前先判断题中给出的是半径还是直径。",
          ],
          optionRetry: [
            ["The given 14 cm is the diameter. The formula with a factor of 2 uses the radius.", "已知 14 厘米是直径。带有系数 2 的周长公式使用的是半径。"],
            null,
            ["The squared radius belongs in the area formula. Circumference measures a length.", "半径的平方用于面积公式。圆周长是长度。"],
            ["The radius is 7 cm. The circumference is 2 times pi times the radius.", "半径为 7 厘米。圆周长等于半径的 2 倍乘圆周率。"],
          ],
        },
        {
          id: "ig0580-foundation-5-find-major-arc-length",
          number: 11,
          skill: ["Use the reflex angle to calculate the major arc length", "用优角求优弧长"],
          prompt: tex`A circle has radius $9\,\mathrm{cm}$. The minor angle at the centre between two radii is $80^\circ$. Find the length of the major arc between these radii.`,
          answer: {
            type: 'choice',
            options: [
              tex`$4\pi\,\mathrm{cm}$`,
              tex`$18\pi\,\mathrm{cm}$`,
              tex`$14\pi\,\mathrm{cm}$`,
              tex`$7\pi\,\mathrm{cm}$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The major angle is $360^\circ-80^\circ=280^\circ$.
The major arc length is $\dfrac{280}{360}\times2\pi(9)=14\pi\,\mathrm{cm}$.`,
            tex`优弧所对的圆心角是 $360^\circ-80^\circ=280^\circ$。
优弧长为 $\dfrac{280}{360}\times2\pi(9)=14\pi\,\mathrm{cm}$。`,
          ],
          retry: [
            "Use the portion of a full turn that belongs to the major arc.",
            "用优弧所对的圆心角占一周的比例。",
          ],
          optionRetry: [
            ["That is the shorter arc, based on the given 80-degree angle. Find the angle used by the longer arc.", "这是较短的弧，对应已知的 80 度角。找出较长的弧所对的角。"],
            ["That is the complete circumference. The major arc leaves out the minor arc.", "这是整个圆周长。优弧不包含劣弧。"],
            null,
            ["The circle circumference uses twice the radius. Check whether you used the diameter in the formula.", "圆周长用到半径的两倍。检查公式里是否用的是直径。"],
          ],
        },
        {
          id: "ig0580-foundation-5-find-exact-sector-area",
          number: 12,
          skill: ["Take the correct fraction of a circle’s area", "按圆心角所占比例求扇形面积"],
          prompt: tex`A sector has radius $12\,\mathrm{cm}$ and angle $75^\circ$ at the centre. Find its area in terms of $\pi$.`,
          answer: { type: "exact", expected: "30*pi", unit: "cm2" },
          marks: 2,
          seconds: 60,
          solution: [
            tex`The full circle has area $\pi(12)^2=144\pi\,\mathrm{cm^2}$.
The sector is $\dfrac{75}{360}=\dfrac5{24}$ of the circle, giving $30\pi\,\mathrm{cm^2}$.`,
            tex`整圆面积为 $\pi(12)^2=144\pi\,\mathrm{cm^2}$。
扇形占整圆的 $\dfrac{75}{360}=\dfrac5{24}$，所以面积为 $30\pi\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Find the area for a complete circle, then multiply by the fraction of a full turn. Keep pi exact.",
            "先求整圆面积，再乘圆心角占一周的比例。保留圆周率的精确形式。",
          ],
        },
      ],
    },
    {
      id: "circular-parts",
      title: ["Semicircles, annuli and segments", "半圆、圆环与弓形"],
      notePage: 2,
      questions: [
        {
          id: "ig0580-foundation-5-include-the-diameter-of-a-semicircle",
          number: 13,
          skill: ["Include the straight diameter in a semicircle’s perimeter", "计算半圆周长时计入直径"],
          prompt: tex`Find the exact perimeter of a semicircle with diameter $18\,\mathrm{cm}$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$9\pi\,\mathrm{cm}$`,
              tex`$(18\pi+18)\,\mathrm{cm}$`,
              tex`$(9\pi+18)\,\mathrm{cm}$`,
              tex`$(9\pi+9)\,\mathrm{cm}$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Half the circumference is $\dfrac12\pi(18)=9\pi\,\mathrm{cm}$.
Adding its diameter gives $(9\pi+18)\,\mathrm{cm}$.`,
            tex`半圆弧长为 $\dfrac12\pi(18)=9\pi\,\mathrm{cm}$。
再加上直径，得半圆周长 $(9\pi+18)\,\mathrm{cm}$。`,
          ],
          retry: [
            "Trace both pieces of the outline: the curved edge and the straight edge.",
            "沿边界检查两部分：曲线边和直线边。",
          ],
          optionRetry: [
            ["That is the curved arc only. The outline also includes a straight edge.", "这只算了曲线弧长。半圆的边界还包括一条直线边。"],
            ["The straight edge is right. A semicircle uses half the circumference for its curved edge.", "直线边的长度正确。半圆的曲线边长是整圆周长的一半。"],
            null,
            ["The straight edge spans the entire width of the circle. It is a diameter.", "直线边横跨圆的全宽，因此它是直径。"],
          ],
        },
        {
          id: "ig0580-foundation-5-subtract-inner-circle-area",
          number: 14,
          skill: ["Subtract circular areas to find an annulus area", "用外圆面积减去内圆面积求圆环面积"],
          prompt: tex`An annulus has outer radius $7\,\mathrm{cm}$ and inner radius $4\,\mathrm{cm}$. Find its area.`,
          answer: {
            type: 'choice',
            options: [
              tex`$33\pi\,\mathrm{cm^2}$`,
              tex`$9\pi\,\mathrm{cm^2}$`,
              tex`$65\pi\,\mathrm{cm^2}$`,
              tex`$3\pi\,\mathrm{cm^2}$`,
            ],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Subtract the inner disk from the outer disk: $\pi(7^2-4^2)=\pi(49-16)=33\pi\,\mathrm{cm^2}$.`,
            tex`用外圆面积减去内圆面积：$\pi(7^2-4^2)=\pi(49-16)=33\pi\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Calculate the area of each disk first and then subtract.",
            "先分别求两个圆的面积，再相减。",
          ],
          optionRetry: [
            null,
            ["Squaring the width of the ring treats it like a new disk. Subtract the two actual disk areas.", "把环宽平方相当于另求一个圆面的面积。应将实际两个圆面的面积相减。"],
            ["The inner disk is missing. Its area should be removed from the outer disk.", "内圆区域被挖去。它的面积应从外圆面积中减去。"],
            ["This uses the difference of the radii. Square the two radii separately when calculating their areas.", "这里用了半径之差。计算两个圆的面积时，应先分别将半径平方。"],
          ],
        },
        {
          id: "ig0580-foundation-5-remove-triangle-to-find-minor-segment",
          number: 15,
          skill: ["Find a circular segment by subtracting a triangle", "用扇形减三角形求弓形面积"],
          prompt: tex`The circle has centre $O$ and radius $6\,\mathrm{cm}$. The angle $AOB$ is $90^\circ$. Find the shaded area in terms of $\pi$.`,
          answer: { type: "exact", expected: "9*pi-18", unit: "cm2" },
          figure: {
            type: "circle",
            centralAngle: Math.PI / 2,
            highlight: "minor-segment",
          },
          marks: 3,
          seconds: 70,
          solution: [
            tex`Sector $AOB$ occupies a quarter of the circle, so its area is $\dfrac14\pi(6)^2=9\pi\,\mathrm{cm^2}$.
The right triangle $AOB$ has area $\dfrac12\times6\times6=18\,\mathrm{cm^2}$.
The shaded segment has area $(9\pi-18)\,\mathrm{cm^2}$.`,
            tex`扇形 $AOB$ 占整圆的四分之一，面积为 $\dfrac14\pi(6)^2=9\pi\,\mathrm{cm^2}$。
直角三角形 $AOB$ 的面积为 $\dfrac12\times6\times6=18\,\mathrm{cm^2}$。
阴影弓形面积为 $(9\pi-18)\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Find which region you must remove from the sector to leave the shading.",
            "找出扇形中需要减去哪一块，才能只剩下阴影。",
          ],
        },
      ],
    },
    {
      id: "volumes-of-solids",
      title: ["Volumes of prisms, spheres, pyramids and cones", "棱柱、球、棱锥与圆锥的体积"],
      notePage: 3,
      questions: [
        {
          id: "ig0580-foundation-5-find-sphere-volume",
          number: 16,
          skill: ["Use the volume formula for a sphere", "用球的体积公式计算"],
          prompt: tex`A sphere has radius $6\,\mathrm{cm}$. Find its volume.`,
          answer: {
            type: 'choice',
            options: [
              tex`$144\pi\,\mathrm{cm^3}$`,
              tex`$216\pi\,\mathrm{cm^3}$`,
              tex`$288\pi\,\mathrm{cm^3}$`,
              tex`$864\pi\,\mathrm{cm^3}$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The volume is $\dfrac43\pi r^3=\dfrac43\pi(6)^3=288\pi\,\mathrm{cm^3}$.`,
            tex`球的体积为 $\dfrac43\pi r^3=\dfrac43\pi(6)^3=288\pi\,\mathrm{cm^3}$。`,
          ],
          retry: [
            "Select the formula that uses the cube of the radius.",
            "选择用到半径三次方的公式。",
          ],
          optionRetry: [
            ["That number also comes from the surface area formula. For volume use the cube of the radius.", "这个数也可以由球的表面积公式得到。求体积要用半径的三次方。"],
            ["The cubed radius is right. Include the coefficient from the sphere volume formula.", "半径的三次方正确。还要乘球体积公式中的系数。"],
            null,
            ["The multiplication by 4 is right. Check the denominator of the coefficient as well.", "乘 4 这一步正确。别忘了公式系数中的分母。"],
          ],
        },
        {
          id: "ig0580-foundation-5-use-perpendicular-height-in-cone",
          number: 17,
          skill: ["Choose the perpendicular height in the cone volume formula", "在圆锥体积公式中选用垂直高"],
          prompt: tex`A right circular cone has radius $5\,\mathrm{cm}$, perpendicular height $12\,\mathrm{cm}$ and slant height $13\,\mathrm{cm}$. Which expression gives its volume in cubic centimetres?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\dfrac13\pi(5)^2(13)$`,
              tex`$\pi(5)^2(12)$`,
              tex`$\pi(5)(13)$`,
              tex`$\dfrac13\pi(5)^2(12)$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Cone volume is one third of the base area times the perpendicular height:
$V=\dfrac13\pi(5)^2(12)=100\pi\,\mathrm{cm^3}$.`,
            tex`圆锥体积等于底面积乘垂直高的三分之一：
$V=\dfrac13\pi(5)^2(12)=100\pi\,\mathrm{cm^3}$。`,
          ],
          retry: [
            "Identify the height measured at right angles to the base.",
            "确认哪一条高与底面垂直。",
          ],
          optionRetry: [
            ["The base area and coefficient are right. Volume uses the perpendicular height, measured from the base plane to the apex.", "底面积与系数正确。体积公式用的是底面到顶点的垂直高。"],
            ["This is the volume of a cylinder with the same base and height. A cone uses one third of it.", "这个算式求出同底等高圆柱的体积。圆锥体积是它的三分之一。"],
            ["This gives curved surface area, which uses the slant height. For volume use the area of the base and perpendicular height.", "这个算式用斜高求圆锥的侧面积。求体积应使用底面积和垂直高。"],
            null,
          ],
        },
        {
          id: "ig0580-foundation-5-find-volume-of-triangular-prism",
          number: 18,
          skill: ["Multiply cross-sectional area by prism length", "用横截面积乘棱柱长度求体积"],
          prompt: tex`A prism of length $13\,\mathrm{cm}$ has a right-angled triangular cross-section with perpendicular sides $6\,\mathrm{cm}$ and $8\,\mathrm{cm}$. Find its volume.`,
          answer: { type: "exact", expected: "312", unit: "cm3" },
          marks: 2,
          seconds: 60,
          solution: [
            tex`The triangular cross-section has area $\dfrac12\times6\times8=24\,\mathrm{cm^2}$.
This area is constant along the prism, so $V=24\times13=312\,\mathrm{cm^3}$.`,
            tex`直角三角形横截面积为 $\dfrac12\times6\times8=24\,\mathrm{cm^2}$。
沿棱柱长度方向横截面积不变，所以 $V=24\times13=312\,\mathrm{cm^3}$。`,
          ],
          retry: [
            "Find the area of the triangular end first. Then use the prism’s length.",
            "先求三角形底面的面积，再用棱柱的长度。",
          ],
        },
        {
          id: "ig0580-foundation-5-find-square-pyramid-volume",
          number: 19,
          skill: ["Use one third of base area times height for a pyramid", "用底面积乘垂直高的三分之一求棱锥体积"],
          prompt: tex`A square-based pyramid has base edges of length $7\,\mathrm{cm}$ and perpendicular height $9\,\mathrm{cm}$. Find its volume.`,
          answer: { type: "exact", expected: "147", unit: "cm3" },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Its base is a square, with area $7^2=49\,\mathrm{cm^2}$.
Then $V=\dfrac13\times49\times9=147\,\mathrm{cm^3}$.`,
            tex`底面是正方形，面积为 $7^2=49\,\mathrm{cm^2}$。
所以 $V=\dfrac13\times49\times9=147\,\mathrm{cm^3}$。`,
          ],
          retry: [
            "Square the side length to obtain the base area. Then compare the pyramid with a prism of the same base and height.",
            "先把边长平方得到底面积，再与同底等高的棱柱体积比较。",
          ],
        },
      ],
    },
    {
      id: "surface-areas-of-solids",
      title: ["Surface area of open and closed solids", "开口与封闭立体的表面积"],
      notePage: 3,
      questions: [
        {
          id: "ig0580-foundation-5-choose-open-cylinder-surfaces",
          number: 20,
          skill: ["Count the curved wall and the single circular base", "只计开口圆柱的侧面和一个圆形底面"],
          prompt: tex`A cylindrical container has radius $3\,\mathrm{cm}$ and height $10\,\mathrm{cm}$. The top is open and the base is closed. Find the area of the curved wall and the base in total.`,
          answer: {
            type: 'choice',
            options: [
              tex`$60\pi\,\mathrm{cm^2}$`,
              tex`$78\pi\,\mathrm{cm^2}$`,
              tex`$99\pi\,\mathrm{cm^2}$`,
              tex`$69\pi\,\mathrm{cm^2}$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Curved wall area: $2\pi(3)(10)=60\pi\,\mathrm{cm^2}$.
The single base adds $\pi(3)^2=9\pi\,\mathrm{cm^2}$, for a total of $69\pi\,\mathrm{cm^2}$.`,
            tex`侧面积为 $2\pi(3)(10)=60\pi\,\mathrm{cm^2}$。
一个底面的面积是 $\pi(3)^2=9\pi\,\mathrm{cm^2}$，所以总面积为 $69\pi\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "List the surfaces actually present before choosing a formula.",
            "先列出容器实际有的面，再选公式。",
          ],
          optionRetry: [
            ["This is the wall only. The container still has a circular base.", "这个结果只算了侧面。容器还有一个圆形底面。"],
            ["This would include two circular ends. The upper end is open.", "这个结果计入了两个圆面。容器上端开口。"],
            ["The curved wall uses circumference times height. The square of the radius belongs in the area of the circular base.", "侧面积是圆周长乘高。半径的平方用于计算圆形底面的面积。"],
            null,
          ],
        },
        {
          id: "ig0580-foundation-5-count-flat-face-on-hemisphere",
          number: 21,
          skill: ["Add the flat circular face to a hemisphere’s curved area", "在半球曲面面积外加上圆形平面"],
          prompt: tex`A solid hemisphere has radius $4\,\mathrm{cm}$. Find its total surface area, including the flat circular face.`,
          answer: {
            type: 'choice',
            options: [
              tex`$32\pi\,\mathrm{cm^2}$`,
              tex`$48\pi\,\mathrm{cm^2}$`,
              tex`$64\pi\,\mathrm{cm^2}$`,
              tex`$80\pi\,\mathrm{cm^2}$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The curved area is $\dfrac12(4\pi r^2)=2\pi r^2$.
The circle adds $\pi r^2$, so $A=3\pi(4)^2=48\pi\,\mathrm{cm^2}$.`,
            tex`曲面面积为 $\dfrac12(4\pi r^2)=2\pi r^2$。
再加圆形平面 $\pi r^2$，所以 $A=3\pi(4)^2=48\pi\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Start with half the curved area of a sphere. Then account for the exposed cut face.",
            "先取整球曲面面积的一半，再计入外露的切面。",
          ],
          optionRetry: [
            ["That is the curved half of the sphere. The circular face is also exposed.", "这是整球表面积的一半。半球的圆形平面也露在外面。"],
            null,
            ["That is the curved area of a whole sphere. Halve it before adding the flat circle.", "这是整球的曲面面积。先取一半，再加上圆形平面。"],
            ["This adds a circle to the whole sphere area. Use half the sphere’s surface first.", "这个算式在整球面积上加了一个圆。应先取球表面积的一半。"],
          ],
        },
        {
          id: "ig0580-foundation-5-add-cuboid-face-pairs",
          number: 22,
          skill: ["Add the areas of the three pairs of cuboid faces", "把长方体三对相对面的面积相加"],
          prompt: tex`A closed cuboid has length $9\,\mathrm{cm}$, width $5\,\mathrm{cm}$ and height $4\,\mathrm{cm}$. Find its surface area.`,
          answer: { type: "exact", expected: "202", unit: "cm2" },
          marks: 2,
          seconds: 60,
          solution: [
            tex`The three distinct face areas are $9\times5=45$, $9\times4=36$ and $5\times4=20$, in square centimetres.
Each occurs twice, so the surface area is $2(45+36+20)=202\,\mathrm{cm^2}$.`,
            tex`三种面的面积分别是 $9\times5=45$、$9\times4=36$ 和 $5\times4=20$，单位为平方厘米。
每种面积各出现两次，所以表面积为 $2(45+36+20)=202\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Pair each face with the one opposite. Check that all six faces have been counted.",
            "把各面与其相对面配成一对。检查六个面是否都已计入。",
          ],
        },
      ],
    },
    {
      id: "compound-solids-and-frustums",
      title: ["Compound solids and frustums", "组合立体与圆台"],
      notePage: 3,
      questions: [
        {
          id: "ig0580-foundation-5-exclude-a-joint-from-solid-surface-area",
          number: 23,
          skill: ["Keep only exposed surfaces of a joined cone and cylinder", "组合圆锥与圆柱时只计外露表面"],
          prompt: "A cone is joined base-to-top to a cylinder of the same radius. Which surfaces contribute to the outside surface area of the joined solid?",
          answer: {
            type: 'choice',
            options: [
              "Both curved surfaces and the bottom of the cylinder",
              "Both curved surfaces and both ends of the cylinder",
              "Both curved surfaces only",
              "Both curved surfaces and the two faces at the join",
            ],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "Both curved surfaces and the cylinder’s bottom are exposed. The joined circular faces are internal.",
            "两个曲面和圆柱底面都露在外面。拼接处的两个圆面在立体内部。",
          ],
          retry: [
            "Imagine painting the joined solid from outside. Which flat faces could the paint reach?",
            "想象从外面给组合立体涂色，想一想哪些平面能被涂到。",
          ],
          optionRetry: [
            null,
            ["The upper circular end of the cylinder touches the cone. Count only exposed circular faces.", "圆柱上圆面与圆锥接触。只计算露在外面的圆面。"],
            ["The bottom is still an exposed surface of the solid.", "圆柱底面仍是外露的表面。"],
            ["The two faces at the join coincide internally. The cylinder’s bottom remains exposed.", "拼接处的两个圆面重合在内部。圆柱底面仍露在外面。"],
          ],
        },
        {
          id: "ig0580-foundation-5-compute-open-frustum-curved-area",
          number: 24,
          skill: ["Find frustum curved area by subtracting curved cone surfaces", "用完整圆锥侧面积减去小圆锥侧面积"],
          prompt: tex`The original cone has radius $9\,\mathrm{cm}$ and slant height $15\,\mathrm{cm}$. A similar cone of radius $3\,\mathrm{cm}$ and slant height $5\,\mathrm{cm}$ is cut off at the tip. Find the curved surface area of the resulting frustum.`,
          answer: {
            type: 'choice',
            options: [
              tex`$135\pi\,\mathrm{cm^2}$`,
              tex`$120\pi\,\mathrm{cm^2}$`,
              tex`$60\pi\,\mathrm{cm^2}$`,
              tex`$210\pi\,\mathrm{cm^2}$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The remaining curved surface is the difference of the two cone surfaces:
$\pi(9)(15)-\pi(3)(5)=(135-15)\pi=120\pi\,\mathrm{cm^2}$.`,
            tex`圆台的曲面是原圆锥与小圆锥侧面积之差：
$\pi(9)(15)-\pi(3)(5)=(135-15)\pi=120\pi\,\mathrm{cm^2}$。`,
          ],
          retry: [
            "Use the curved area formula once for each cone, then subtract.",
            "分别用公式求两个圆锥的侧面积，再相减。",
          ],
          optionRetry: [
            ["That is the entire original curved surface. The removed cone includes a curved part as well.", "这是原圆锥的整个侧面积。切掉的小圆锥也带走了一部分曲面。"],
            null,
            ["Multiplying the differences of radius and slant height does not subtract areas. Compute each cone’s curved area first.", "用半径之差乘斜高之差不能得到剩余侧面积。应先分别求两个圆锥的侧面积。"],
            ["The requested area is curved only. Leave out both circular faces.", "题目只求侧面积，排除两个圆面。"],
          ],
        },
        {
          id: "ig0580-foundation-5-find-frustum-volume",
          number: 25,
          skill: ["Find the difference between the two full cone volumes", "用两个完整圆锥的体积差求圆台体积"],
          prompt: tex`A right circular cone has radius $8\,\mathrm{cm}$ and perpendicular height $12\,\mathrm{cm}$. A parallel cut removes the tip, a smaller cone of radius $2\,\mathrm{cm}$ and perpendicular height $3\,\mathrm{cm}$. Find the exact volume of the frustum.`,
          answer: { type: "exact", expected: "252*pi", unit: "cm3" },
          solutionFigure: {
            type: "geometry-diagram",
            label: ["Axial cross-section of the original cone. The frustum is below the horizontal cut. Dashed edges show the removed small cone.", "原圆锥的轴截面。水平切线下方是圆台。虚线表示被切掉的小圆锥。"],
            bounds: [-9.8, 9.8, -1.8, 13.9],
            segments: [
              { from: [-8, 0], to: [8, 0] },
              { from: [-8, 0], to: [-2, 9] },
              { from: [8, 0], to: [2, 9] },
              { from: [-2, 9], to: [2, 9] },
              { from: [-2, 9], to: [0, 12], dashed: true },
              { from: [2, 9], to: [0, 12], dashed: true },
              { from: [0, 0], to: [0, 12], dashed: true },
            ],
            labels: [
              { at: [4, -0.9], text: "8 cm" },
              { at: [1, 8.15], text: "2 cm" },
              { at: [1.85, 10.2], text: "3 cm" },
              { at: [-2.1, 4.4], text: "9 cm" },
            ],
          },
          marks: 3,
          seconds: 75,
          solution: [
            tex`Original cone: $\dfrac13\pi(8)^2(12)=256\pi\,\mathrm{cm^3}$.
Removed cone: $\dfrac13\pi(2)^2(3)=4\pi\,\mathrm{cm^3}$.
Frustum: $256\pi-4\pi=252\pi\,\mathrm{cm^3}$.`,
            tex`原圆锥的体积为 $\dfrac13\pi(8)^2(12)=256\pi\,\mathrm{cm^3}$。
挖去的小圆锥体积为 $\dfrac13\pi(2)^2(3)=4\pi\,\mathrm{cm^3}$。
圆台体积为 $256\pi-4\pi=252\pi\,\mathrm{cm^3}$。`,
          ],
          retry: [
            "Calculate two cone volumes independently. Use the original cone’s height in the first calculation.",
            "分别求两个圆锥体积。第一个算式中的高度应是原圆锥的完整高度。",
          ],
        },
      ],
    },
  ],
}
