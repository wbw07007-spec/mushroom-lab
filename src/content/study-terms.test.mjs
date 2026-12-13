import test from 'node:test'
import assert from 'node:assert/strict'
import { studySubject, studyTokens } from './study-terms.ts'
import { p1LearningGroups, p1QuestionTranslations } from '../foundation/p1-study.ts'

const terms = (text, route = '') =>
  studyTokens(text, studySubject(route)).filter(part => typeof part !== 'string').map(part => part.en)

test('Chinese lessons preserve prose and prefer complete mathematical terms', () => {
  assert.deepEqual(studyTokens('每个输入只有一个输出', 'functions'), [
    '每个', { zh: '输入', en: 'input' }, '只有一个', { zh: '输出', en: 'output' },
  ])
  assert.deepEqual(terms('反函数的定义域来自原函数的值域。', 'learn/p1/2/inverse'),
    ['inverse function', 'domain', 'original function', 'range'])
  assert.deepEqual(terms('原函数与积分上下限', 'learn/p1/9'),
    ['antiderivative', 'limits of integration'])
  assert.deepEqual(terms('原函数', 'foundation/p3/8'), ['antiderivative'])
  assert.deepEqual(terms('微分方程及对应的微分', 'foundation/p3/10'), ['differential equation', 'differential'])
  assert.deepEqual(terms('角度与弧度'), ['degrees', 'radians'])
  assert.deepEqual(terms('夹角的角度'), ['included angle', 'angle'])
})

test('word boundaries exclude instructions and parts of unrelated phrases', () => {
  assert.deepEqual(terms('根据水平方向伸缩选择图像。'), ['horizontal stretch', 'graph'])
  assert.deepEqual(terms('整圆面积与半圆面积'), ['area of a circle', 'area of a semicircle'])
  assert.deepEqual(terms('确定积分常数，再展开图像。'), ['constant of integration', 'graph'])
  assert.deepEqual(terms('先求导函数，再求导数。'), ['gradient function', 'derivative'])
  assert.deepEqual(terms('根据对数的定义，核对数据。'), ['logarithm', 'data'])
  assert.deepEqual(terms('请输入数值，再点击输入框。', 'learn/p1/2/function-mapping'), [])
  assert.deepEqual(terms('考试分数、足球、视角、角落、输入格式。'), [])
  assert.deepEqual(terms('Enter the input and output.'), [])
})

test('vocabulary follows students between courses and labs', () => {
  assert.deepEqual(terms('分数', 'foundation/ig0580/1'), ['fraction'])
  assert.deepEqual(terms('分数的平均数和标准差', 'foundation/s1/3'), ['score', 'mean', 'standard deviation'])
  assert.deepEqual(terms('输入数值或分数。', 'foundation/s1/3'), ['fraction'])
  assert.deepEqual(terms('条件概率', 'foundation/ig0580/8'), ['conditional probability'])
  assert.deepEqual(terms('位置向量与位移向量的分量', 'vector-lab/line'),
    ['position vector', 'displacement vector', 'component'])
  assert.deepEqual(terms('根据斜率求加速度、平均速率与平均速度。', 'm1-motion'),
    ['gradient', 'acceleration', 'average speed', 'average velocity'])
})

test('every P1 lesson, example and translated question round-trips without changing any source text', () => {
  function check(data, subject) {
    if (typeof data === 'string') {
      for (const [index, part] of data.split('$').entries()) {
        if (index % 2) continue
        const tokens = studyTokens(part, subject)
        assert.equal(tokens.map(token => token.zh ?? token).join(''), part)
        for (const token of tokens) if (typeof token !== 'string') assert.match(token.en, /[A-Za-z]/)
      }
    } else if (data && typeof data === 'object') {
      for (const child of Object.values(data)) check(child, subject)
    }
  }
  for (const group of p1LearningGroups) {
    const subject = studySubject('learn/p1/' + group.chapter)
    check(group, subject)
    for (const lesson of group.lessons) {
      for (const task of lesson.practice) check(p1QuestionTranslations[typeof task === 'string' ? task : task.id], subject)
    }
  }
})
