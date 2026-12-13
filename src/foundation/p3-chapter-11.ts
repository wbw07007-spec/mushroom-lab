import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, §§11.1–11.2, PDF pages 63–64.
export const p3Chapter11: FoundationChapter = {
  number: 11,
  title: ['Complex numbers', '复数'],
  sections: [
    {
      id: 'cartesian-form-and-complex-arithmetic',
      title: ['Cartesian form and complex arithmetic', '直角坐标形式与复数运算'],
      questions: [
        {
          id: 'p3-foundation-11-imaginary-part-is-coefficient',
          number: 1,
          skill: ['Read the imaginary part of a complex number', '读出复数的虚部'],
          context: tex`Let $z=4-3i$.`,
          prompt: tex`Find $\operatorname{Im}z$.`,
          answer: {
            type: 'choice',
            options: [tex`$-3i$`, tex`$3$`, tex`$-3$`, tex`$4$`],
            correct: 2,
          },
          marks: 1,
          seconds: 25,
          solution: [
            tex`In the form $z=a+bi$, the real part is $a$ and the imaginary part is $b$.
Here $z=4+(-3)i$, so $\operatorname{Im}z=-3$.`,
            tex`在 $z=a+bi$ 中，实部是 $a$，虚部是 $b$。
本题 $z=4+(-3)i$，所以 $\operatorname{Im}z=-3$。`,
          ],
          retry: [
            tex`Write the number as $a+bi$ and read the signed coefficient of $i$.`,
            tex`把复数写成 $a+bi$，读出 $i$ 前带符号的系数。`,
          ],
          optionRetry: [
            [tex`Read the coefficient of $i$. The imaginary part itself is a real number.`,
              tex`虚部是 $i$ 前的系数，本身是一个实数。`],
            [tex`Keep the minus sign when reading the coefficient of $i$.`,
              tex`读 $i$ 前的系数时要保留负号。`],
            null,
            [tex`The term without $i$ gives the real part. Look at the signed coefficient of $i$.`,
              tex`不含 $i$ 的项给出实部。虚部要看 $i$ 前带符号的系数。`],
          ],
        },
        {
          id: 'p3-foundation-11-choose-conjugate-for-division',
          number: 2,
          skill: ['Choose a conjugate to make the denominator real', '选择使分母实数化的共轭复数'],
          context: tex`Consider $\dfrac{5-i}{-2+3i}$.`,
          prompt: 'Which multiplier, applied to both numerator and denominator, gives a positive real denominator?',
          answer: {
            type: 'choice',
            options: [tex`$-2-3i$`, tex`$2+3i$`, tex`$-2+3i$`, tex`$2-3i$`],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Use the conjugate of $-2+3i$, which is $-2-3i$.
The new denominator is $(-2+3i)(-2-3i)=(-2)^2+3^2=13$.`,
            tex`同乘 $-2+3i$ 的共轭复数 $-2-3i$。
新分母为 $(-2+3i)(-2-3i)=(-2)^2+3^2=13$。`,
          ],
          retry: [
            tex`Try the product of the denominator and its conjugate. Check the sign of the resulting real number.`,
            tex`试算分母与其共轭复数的乘积，再核对所得实数的符号。`,
          ],
          optionRetry: [
            null,
            [tex`This is the negative of the conjugate. It gives a real denominator of $-13$.`,
              tex`这项是共轭复数的相反数，会得到实数分母 $-13$。`],
            [tex`Squaring $-2+3i$ leaves an imaginary term. Change the sign of the imaginary part of the multiplier.`,
              tex`直接平方 $-2+3i$ 会保留含 $i$ 的项。把所乘复数的虚部变号。`],
            [tex`This is the negative of the original denominator. Its product with the denominator still has an imaginary term.`,
              tex`这是原分母的相反数。它与分母相乘后仍有含 $i$ 的项。`],
          ],
        },
        {
          id: 'p3-foundation-11-divide-in-cartesian-form',
          number: 3,
          skill: ['Divide complex numbers in Cartesian form', '用直角坐标形式求复数的商'],
          prompt: tex`Express $\dfrac{1+4i}{3-2i}$ in the form $a+bi$, where $a$ and $b$ are real.`,
          answer: {
            type: 'ordered',
            labels: [
              [tex`Real part $a$`, tex`实部 $a$`],
              [tex`Coefficient $b$ of $i$`, tex`$i$ 的系数 $b$`],
            ],
            expected: ['-5/13', '14/13'],
          },
          marks: 3,
          seconds: 75,
          solution: [
            tex`Multiply the top and bottom by the conjugate $3+2i$.
The denominator becomes $(3-2i)(3+2i)=9+4=13$.
The numerator is $(1+4i)(3+2i)=3+14i+8i^2=-5+14i$.
Hence the quotient is $-\dfrac{5}{13}+\dfrac{14}{13}i$.`,
            tex`分子和分母同乘分母的共轭复数 $3+2i$。
分母变为 $(3-2i)(3+2i)=9+4=13$。
分子为 $(1+4i)(3+2i)=3+14i+8i^2=-5+14i$。
所以商为 $-\dfrac{5}{13}+\dfrac{14}{13}i$。`,
          ],
          retry: [
            tex`Multiply top and bottom by the conjugate of the denominator. Use $i^2=-1$ in the numerator before separating the real and imaginary parts.`,
            tex`分子和分母同乘分母的共轭复数。先在分子中用 $i^2=-1$ 化简，再分开写实部和虚部。`,
          ],
        },
      ],
    },
    {
      // P3 Knowledge Notes, §11.3, PDF page 65.
      id: 'argand-diagram-modulus-and-argument',
      title: ['Argand diagram, modulus and argument', '复平面、模与辐角'],
      questions: [
        {
          id: 'p3-foundation-11-argand-real-and-imaginary-coordinates',
          number: 4,
          skill: ['Locate a complex number on an Argand diagram', '确定复数在复平面上的位置'],
          context: tex`The point representing $z=-2+5i$ is plotted on an Argand diagram.`,
          prompt: 'What are its coordinates?',
          answer: {
            type: 'choice',
            options: [tex`$(5,-2)$`, tex`$(2,5)$`, tex`$(-2,-5)$`, tex`$(-2,5)$`],
            correct: 3,
          },
          marks: 1,
          seconds: 25,
          solution: [
            tex`The horizontal coordinate is $\operatorname{Re}z=-2$. The vertical coordinate is $\operatorname{Im}z=5$.
The point is $(-2,5)$, in the second quadrant.`,
            tex`横坐标是实部 $\operatorname{Re}z=-2$，纵坐标是虚部 $\operatorname{Im}z=5$。
对应点是 $(-2,5)$，位于第二象限。`,
          ],
          retry: [
            tex`Read the real part along the horizontal axis and the coefficient of $i$ along the vertical axis.`,
            tex`横轴读实部，纵轴读 $i$ 的系数。`,
          ],
          optionRetry: [
            [tex`The horizontal coordinate comes first. Use the real part for this coordinate.`,
              tex`先写横坐标。横坐标对应实部。`],
            [tex`The real part is negative, so the point is to the left of the imaginary axis.`,
              tex`实部为负，所以点位于虚轴左侧。`],
            [tex`The imaginary part is positive, so the point is above the real axis.`,
              tex`虚部为正，所以点位于实轴上方。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-11-modulus-as-distance-from-origin',
          number: 5,
          skill: ['Calculate the modulus as a distance', '用到原点的距离求复数的模'],
          context: tex`Let $z=4-7i$.`,
          prompt: tex`Find $\lvert z\rvert$.`,
          answer: {
            type: 'choice',
            options: [tex`$\sqrt{65}$`, tex`$65$`, tex`$11$`, tex`$\sqrt{33}$`],
            correct: 0,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The point $(4,-7)$ is $\sqrt{4^2+(-7)^2}$ units from the origin.
Therefore $\lvert z\rvert=\sqrt{16+49}=\sqrt{65}$.`,
            tex`点 $(4,-7)$ 到原点的距离是 $\sqrt{4^2+(-7)^2}$。
因此 $\lvert z\rvert=\sqrt{16+49}=\sqrt{65}$。`,
          ],
          retry: [
            tex`Use Pythagoras' theorem for the distance from $(0,0)$ to $(4,-7)$.`,
            tex`用勾股定理求点 $(0,0)$ 到 $(4,-7)$ 的距离。`,
          ],
          optionRetry: [
            null,
            [tex`This gives the square of the distance. Take the positive square root to obtain the modulus.`,
              tex`这是距离的平方。取其正平方根得到模。`],
            [tex`Add the squares of the two components and then take the square root.`,
              tex`把两个坐标的平方相加，再开平方。`],
            [tex`Square the entire signed coordinate: $(-7)^2=49$.`,
              tex`把带符号的整个坐标平方，$(-7)^2=49$。`],
          ],
        },
        {
          id: 'p3-foundation-11-principal-argument-in-third-quadrant',
          number: 6,
          skill: ['Find the principal argument in the third quadrant', '求第三象限复数的主辐角'],
          context: tex`Let $z=-\sqrt{3}-i$. Use the range $-\pi<\operatorname{arg}z\leq\pi$.`,
          prompt: 'Find the exact value of the argument in radians.',
          answer: { type: 'exact', expected: '-5*pi/6', unit: 'radian' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Both coordinates of $(-\sqrt{3},-1)$ are negative, so the point is in the third quadrant.
The angle $\alpha$ to the negative real axis satisfies $\tan\alpha=\dfrac{1}{\sqrt{3}}$, giving $\alpha=\dfrac{\pi}{6}$.
From the positive real axis, the anticlockwise angle is $\pi+\dfrac{\pi}{6}=\dfrac{7\pi}{6}$.
Subtract $2\pi$ to obtain the principal argument $-\dfrac{5\pi}{6}$.`,
            tex`点 $(-\sqrt{3},-1)$ 的两个坐标均为负，因此它位于第三象限。
它与负实轴的锐角 $\alpha$ 满足 $\tan\alpha=\dfrac{1}{\sqrt{3}}$，所以 $\alpha=\dfrac{\pi}{6}$。
从正实轴逆时针量得 $\pi+\dfrac{\pi}{6}=\dfrac{7\pi}{6}$。
减去 $2\pi$ 后得到主辐角 $-\dfrac{5\pi}{6}$。`,
          ],
          retry: [
            tex`Locate the point before using the tangent ratio. Choose the angle from the positive real axis that belongs to $(-\pi,\pi]$.`,
            tex`先定象限，再用正切比求参考角。选择从正实轴量起、落在 $(-\pi,\pi]$ 内的角。`,
          ],
        },
      ],
    },
  ],
}
